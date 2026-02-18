'use client'

import useFluidCursor from '../hooks/useFluidCursor'

export default function FluidCanvas() {
  useFluidCursor()

  return (
    <canvas
      id="fluid"
      className="fixed inset-0 w-full h-full z-0"
      style={{ 
        pointerEvents: 'none',
        mixBlendMode: 'screen'
      }}
    />
  )
}
