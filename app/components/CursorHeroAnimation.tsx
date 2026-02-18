'use client'

import useFluidCursor from '../hooks/useFluidCursor'

/**
 * CursorHeroAnimation
 * 
 * Re-extracted and simplified for maximum visibility and performance.
 * 
 * • z-index: 100 — sits above backgrounds but below key interaction layers
 * • mixBlendMode: 'screen' — makes fluid trails glow on dark backgrounds
 * • pointer-events: none — permits clicks to pass through to the UI
 */
export default function CursorHeroAnimation() {
  useFluidCursor()

  return (
    <canvas
      id="fluid"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 5, // Above backgrounds, but below interactive content usually
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity: 0.8, // Slightly lower opacity for a more subtle premium feel
      }}
      aria-hidden="true"
    />
  )
}
