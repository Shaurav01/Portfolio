// @ts-nocheck
'use client'

import { useEffect } from 'react'

/**
 * useFluidCursor — Final version with strict safety and high visibility.
 */
const useFluidCursor = () => {
  useEffect(() => {
    // 1. Determine if we should start (Desktop only for performance)
    const isTouchOnly =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none) and (pointer: coarse)').matches

    if (isTouchOnly) return

    const canvas = document.getElementById('fluid') as HTMLCanvasElement | null
    if (!canvas) return

    // 2. Initial Config
    const config = {
      SIM_RESOLUTION: 128,
      DYE_RESOLUTION: 1024,
      DENSITY_DISSIPATION: 0.96,
      VELOCITY_DISSIPATION: 0.98,
      PRESSURE: 0.8,
      PRESSURE_ITERATIONS: 20,
      CURL: 30,
      SPLAT_RADIUS: 0.25,
      SPLAT_FORCE: 6000,
      SHADING: true,
      PAUSED: false,
    }

    function pointerPrototype() {
      this.id = -1
      this.x = 0
      this.y = 0
      this.dx = 0
      this.dy = 0
      this.down = false
      this.color = { r: 0, g: 0, b: 0 }
    }
    const pointer = new pointerPrototype()

    // 3. WebGL Init
    function getWebGLContext(canvas) {
      const p = { alpha: true, depth: false, antialias: false }
      let gl = canvas.getContext('webgl2', p)
      const isW2 = !!gl
      if (!gl) gl = canvas.getContext('webgl', p) || canvas.getContext('experimental-webgl', p)
      if (!gl) return null

      const halfFloat = isW2 ? gl.getExtension('EXT_color_buffer_float') : gl.getExtension('OES_texture_half_float')
      const supportLinear = isW2 ? gl.getExtension('OES_texture_float_linear') : gl.getExtension('OES_texture_half_float_linear')
      const halfFloatTexType = isW2 ? gl.HALF_FLOAT : (gl.getExtension('OES_texture_half_float')?.HALF_FLOAT_OES)

      const getFmt = (inf, f, t) => {
        const tex = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, inf, 4, 4, 0, f, t, null)
        const fbo = gl.createFramebuffer()
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
        const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
        return ok ? { internalFormat: inf, format: f } : null
      }

      let rgba = isW2 ? getFmt(gl.RGBA16F, gl.RGBA, halfFloatTexType) : getFmt(gl.RGBA, gl.RGBA, halfFloatTexType)
      let rg   = isW2 ? getFmt(gl.RG16F, gl.RG, halfFloatTexType) : getFmt(gl.RGBA, gl.RGBA, halfFloatTexType)
      let r    = isW2 ? getFmt(gl.R16F, gl.RED, halfFloatTexType) : getFmt(gl.RGBA, gl.RGBA, halfFloatTexType)

      return { gl, ext: { rgba, rg, r, halfFloatTexType, supportLinear } }
    }

    const ctx = getWebGLContext(canvas)
    if (!ctx) {
      console.error('[FluidCursor] WebGL Context could not be created.')
      return
    }
    console.log('[FluidCursor] WebGL Initialized Successfully.')
    const { gl, ext } = ctx

    // 4. Shaders
    function createProg(vsSource, fsSource, kw = []) {
      const vs = gl.createShader(gl.VERTEX_SHADER)
      gl.shaderSource(vs, vsSource)
      gl.compileShader(vs)
      const fs = gl.createShader(gl.FRAGMENT_SHADER)
      gl.shaderSource(fs, kw.map(k => `#define ${k}\n`).join('') + fsSource)
      gl.compileShader(fs)
      const p = gl.createProgram()
      gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p)
      const u = {}
      const c = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
      for (let i = 0; i < c; i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
      return { p, u }
    }

    const baseVS = `precision highp float; attribute vec2 aPosition; varying vec2 vUv, vL, vR, vT, vB; uniform vec2 texelSize; void main () { vUv = aPosition * 0.5 + 0.5; vL = vUv - vec2(texelSize.x, 0.0); vR = vUv + vec2(texelSize.x, 0.0); vT = vUv + vec2(0.0, texelSize.y); vB = vUv - vec2(0.0, texelSize.y); gl_Position = vec4(aPosition, 0.0, 1.0); }`
    const copyFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv; uniform sampler2D uTexture; void main () { gl_FragColor = texture2D(uTexture, vUv); }`
    const clearFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv; uniform sampler2D uTexture; uniform float value; void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`
    const splatFS = `precision highp float; precision highp sampler2D; varying vec2 vUv; uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius; void main () { vec2 p = vUv - point.xy; p.x *= aspectRatio; vec3 splat = exp(-dot(p, p) / radius) * color; vec3 base = texture2D(uTarget, vUv).xyz; gl_FragColor = vec4(base + splat, 1.0); }`
    const advectFS = `precision highp float; precision highp sampler2D; varying vec2 vUv; uniform sampler2D uVelocity, uSource; uniform vec2 texelSize, dyeTexelSize; uniform float dt, dissipation; vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) { vec2 st = uv / tsize - 0.5; vec2 iuv = floor(st); vec2 fuv = fract(st); vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize); vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize); vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize); vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize); return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y); } void main () { #ifdef MANUAL_FILTERING\n vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize; vec4 result = bilerp(uSource, coord, dyeTexelSize); #else\n vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize; vec4 result = texture2D(uSource, coord); #endif\n float decay = 1.0 + dissipation * dt; gl_FragColor = result / decay; }`
    const divFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv, vL, vR, vT, vB; uniform sampler2D uVelocity; void main () { float L = texture2D(uVelocity, vL).x; float R = texture2D(uVelocity, vR).x; float T = texture2D(uVelocity, vT).y; float B = texture2D(uVelocity, vB).y; vec2 C = texture2D(uVelocity, vUv).xy; if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x; if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y; float div = 0.5 * (R - L + T - B); gl_FragColor = vec4(div, 0.0, 0.0, 1.0); }`
    const curlFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv, vL, vR, vT, vB; uniform sampler2D uVelocity; void main () { float L = texture2D(uVelocity, vL).y; float R = texture2D(uVelocity, vR).y; float T = texture2D(uVelocity, vT).x; float B = texture2D(uVelocity, vB).x; float vorticity = R - L - T + B; gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0); }`
    const vortFS = `precision highp float; precision highp sampler2D; varying vec2 vUv, vL, vR, vT, vB; uniform sampler2D uVelocity, uCurl; uniform float curl, dt; void main () { float L = texture2D(uCurl, vL).x; float R = texture2D(uCurl, vR).x; float T = texture2D(uCurl, vT).x; float B = texture2D(uCurl, vB).x; float C = texture2D(uCurl, vUv).x; vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L)); force /= length(force) + 0.0001; force *= curl * C; force.y *= -1.0; vec2 velocity = texture2D(uVelocity, vUv).xy; velocity += force * dt; velocity = min(max(velocity, -1000.0), 1000.0); gl_FragColor = vec4(velocity, 0.0, 1.0); }`
    const presFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv, vL, vR, vT, vB; uniform sampler2D uPressure, uDivergence; void main () { float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x; float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x; float divergence = texture2D(uDivergence, vUv).x; float pressure = (L + R + B + T - divergence) * 0.25; gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0); }`
    const gradFS = `precision mediump float; precision mediump sampler2D; varying highp vec2 vUv, vL, vR, vT, vB; uniform sampler2D uPressure, uVelocity; void main () { float L = texture2D(uPressure, vL).x; float R = texture2D(uPressure, vR).x; float T = texture2D(uPressure, vT).x; float B = texture2D(uPressure, vB).x; vec2 velocity = texture2D(uVelocity, vUv).xy; velocity.xy -= vec2(R - L, T - B); gl_FragColor = vec4(velocity, 0.0, 1.0); }`
    const dispFS = `precision highp float; precision highp sampler2D; varying vec2 vUv, vL, vR, vT, vB; uniform sampler2D uTexture; uniform vec2 texelSize; void main () { vec3 c = texture2D(uTexture, vUv).rgb; #ifdef SHADING\n vec3 lc = texture2D(uTexture, vL).rgb; vec3 rc = texture2D(uTexture, vR).rgb; vec3 tc = texture2D(uTexture, vT).rgb; vec3 bc = texture2D(uTexture, vB).rgb; float dx = length(rc) - length(lc); float dy = length(tc) - length(bc); vec3 n = normalize(vec3(dx, dy, length(texelSize))); vec3 l = vec3(0.0, 0.0, 1.0); float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0); c *= diffuse; #endif\n float a = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c, a); }`

    const copy = createProg(baseVS, copyFS)
    const clear = createProg(baseVS, clearFS)
    const splatP = createProg(baseVS, splatFS)
    const advect = createProg(baseVS, advectFS, ext.supportLinear ? [] : ['MANUAL_FILTERING'])
    const div = createProg(baseVS, divFS)
    const curlP = createProg(baseVS, curlFS)
    const vort = createProg(baseVS, vortFS)
    const pres = createProg(baseVS, presFS)
    const grad = createProg(baseVS, gradFS)
    const disp = createProg(baseVS, dispFS, ['SHADING'])

    // 5. Quad & Buffers
    const blit = (() => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,-1,1,1,1,1,-1]), gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0,1,2,0,2,3]), gl.STATIC_DRAW)
      return (target) => {
        if (!target) { gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight); gl.bindFramebuffer(gl.FRAMEBUFFER, null) }
        else { gl.viewport(0,0,target.w,target.h); gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo) }
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(0); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0)
      }
    })()

    function createFBO(w, h, inf, f, t, p) {
      gl.activeTexture(gl.TEXTURE0); const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, p); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, p); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, inf, w, h, 0, f, t, null)
      const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
      return { tex, fbo, w, h, texelSizeX: 1.0/w, texelSizeY: 1.0/h, attach(i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex); return i } }
    }
    function createDoubleFBO(w, h, inf, f, t, p) {
      let f1 = createFBO(w, h, inf, f, t, p), f2 = createFBO(w, h, inf, f, t, p)
      return { w, h, texelSizeX: f1.texelSizeX, texelSizeY: f1.texelSizeY, get read() { return f1 }, set read(v) { f1 = v }, get write() { return f2 }, set write(v) { f2 = v }, swap() { let t = f1; f1 = f2; f2 = t } }
    }

    let dye, velocity, divergence, curlC, pressure
    function initFBOs() {
      const d = (res) => { let ar = gl.drawingBufferWidth/gl.drawingBufferHeight; if(ar<1) ar=1/ar; const m=Math.round(res), M=Math.round(res*ar); return gl.drawingBufferWidth>gl.drawingBufferHeight?{w:M,h:m}:{w:m,h:M} }
      const sr = d(config.SIM_RESOLUTION), dr = d(config.DYE_RESOLUTION), t = ext.halfFloatTexType, filter = ext.supportLinear ? gl.LINEAR : gl.NEAREST
      dye = createDoubleFBO(dr.w, dr.h, ext.rgba.internalFormat, ext.rgba.format, t, filter)
      velocity = createDoubleFBO(sr.w, sr.h, ext.rg.internalFormat, ext.rg.format, t, filter)
      divergence = createFBO(sr.w, sr.h, ext.r.internalFormat, ext.r.format, t, gl.NEAREST)
      curlC = createFBO(sr.w, sr.h, ext.r.internalFormat, ext.r.format, t, gl.NEAREST)
      pressure = createDoubleFBO(sr.w, sr.h, ext.r.internalFormat, ext.r.format, t, gl.NEAREST)
    }

    // 6. Interaction logic
    function HSVtoRGB(h, s, v) { let r, g, b, i, f, p, q, t; i=Math.floor(h*6); f=h*6-i; p=v*(1-s); q=v*(1-f*s); t=v*(1-(1-f)*s); switch(i%6){case 0:r=v,g=t,b=p;break;case 1:r=q,g=v,b=p;break;case 2:r=p,g=v,b=t;break;case 3:r=p,g=q,b=v;break;case 4:r=t,g=p,b=v;break;case 5:r=v,g=p,b=q;break;} return {r,g,b} }
    const genColor = () => { let c = HSVtoRGB(Math.random(), 1.0, 1.0); c.r *= 0.15; c.g *= 0.15; c.b *= 0.15; return c }

    function splat(x, y, dx, dy, color) {
      if (!velocity || !dye) return
      gl.useProgram(splatP.p); gl.uniform1i(splatP.u.uTarget, velocity.read.attach(0)); gl.uniform1f(splatP.u.aspectRatio, canvas.width/canvas.height); gl.uniform2f(splatP.u.point, x, y); gl.uniform3f(splatP.u.color, dx, dy, 0.0); gl.uniform1f(splatP.u.radius, (config.SPLAT_RADIUS/100.0) * Math.max(canvas.width/canvas.height, 1.0)); blit(velocity.write); velocity.swap()
      gl.uniform1i(splatP.u.uTarget, dye.read.attach(0)); gl.uniform3f(splatP.u.color, color.r, color.g, color.b); blit(dye.write); dye.swap()
    }

    // 7. Loop
    let lastTime = Date.now()
    function update() {
      const now = Date.now(), dt = Math.min((now - lastTime)/1000, 0.016); lastTime = now
      const w = Math.floor(canvas.clientWidth * (window.devicePixelRatio || 1)), h = Math.floor(canvas.clientHeight * (window.devicePixelRatio || 1))
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; initFBOs() }
      if (dye && velocity) {
        gl.disable(gl.BLEND)
        gl.useProgram(curlP.p); gl.uniform2f(curlP.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); gl.uniform1i(curlP.u.uVelocity, velocity.read.attach(0)); blit(curlC)
        gl.useProgram(vort.p); gl.uniform2f(vort.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); gl.uniform1i(vort.u.uVelocity, velocity.read.attach(0)); gl.uniform1i(vort.u.uCurl, curlC.attach(1)); gl.uniform1f(vort.u.curl, config.CURL); gl.uniform1f(vort.u.dt, dt); blit(velocity.write); velocity.swap()
        gl.useProgram(div.p); gl.uniform2f(div.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); gl.uniform1i(div.u.uVelocity, velocity.read.attach(0)); blit(divergence)
        gl.useProgram(clear.p); gl.uniform1i(clear.u.uTexture, pressure.read.attach(0)); gl.uniform1f(clear.u.value, config.PRESSURE); blit(pressure.write); pressure.swap()
        gl.useProgram(pres.p); gl.uniform2f(pres.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); gl.uniform1i(pres.u.uDivergence, divergence.attach(0))
        for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) { gl.uniform1i(pres.u.uPressure, pressure.read.attach(1)); blit(pressure.write); pressure.swap() }
        gl.useProgram(grad.p); gl.uniform2f(grad.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); gl.uniform1i(grad.u.uPressure, pressure.read.attach(0)); gl.uniform1i(grad.u.uVelocity, velocity.read.attach(1)); blit(velocity.write); velocity.swap()
        gl.useProgram(advect.p); gl.uniform2f(advect.u.texelSize, velocity.texelSizeX, velocity.texelSizeY); if(!ext.supportLinear) gl.uniform2f(advect.u.dyeTexelSize, velocity.texelSizeX, velocity.texelSizeY)
        let vId = velocity.read.attach(0); gl.uniform1i(advect.u.uVelocity, vId); gl.uniform1i(advect.u.uSource, vId); gl.uniform1f(advect.u.dt, dt); gl.uniform1f(advect.u.dissipation, config.VELOCITY_DISSIPATION); blit(velocity.write); velocity.swap()
        if(!ext.supportLinear) gl.uniform2f(advect.u.dyeTexelSize, dye.texelSizeX, dye.texelSizeY)
        gl.uniform1i(advect.u.uVelocity, velocity.read.attach(0)); gl.uniform1i(advect.u.uSource, dye.read.attach(1)); gl.uniform1f(advect.u.dissipation, config.DENSITY_DISSIPATION); blit(dye.write); dye.swap()
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(disp.p); gl.uniform2f(disp.u.texelSize, 1.0/canvas.width, 1.0/canvas.height); gl.uniform1i(disp.u.uTexture, dye.read.attach(0)); blit(null)
      }
      rafId = requestAnimationFrame(update)
    }

    let rafId = requestAnimationFrame(update)

    // 8. Event wiring
    const move = (e) => {
      if (canvas.width === 0) return
      const cx = e.clientX * (window.devicePixelRatio || 1), cy = e.clientY * (window.devicePixelRatio || 1)
      const nx = cx / canvas.width, ny = 1.0 - cy / canvas.height
      if (pointer.down) { splat(nx, ny, (nx - pointer.x)*6000, (ny - pointer.y)*6000, pointer.color) }
      pointer.x = nx; pointer.y = ny; pointer.down = true; pointer.color = genColor()
      splat(nx, ny, 0, 0, pointer.color) // small splat even for tiny moves
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', () => { pointer.down = true })
    window.addEventListener('mouseup', () => { pointer.down = false })

    return () => { cancelAnimationFrame(rafId); window.removeEventListener('mousemove', move) }
  }, [])
}

export default useFluidCursor