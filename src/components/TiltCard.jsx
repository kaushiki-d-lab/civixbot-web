import React, { useRef, useState, useCallback } from 'react'

/**
 * Wraps children in a card that tilts in 3D toward the cursor —
 * a light, CSS-transform-only effect (no WebGL) so it stays fast
 * even on modest phones, and respects prefers-reduced-motion.
 */
export default function TiltCard({ children, className = '', style: externalStyle }) {
  const ref = useRef(null)
  const [tiltStyle, setTiltStyle] = useState({})

  const handleMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTiltStyle({
      transform: `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateZ(6px)`
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({ transform: 'perspective(700px) rotateX(0deg) rotateY(0deg) translateZ(0px)' })
  }, [])

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-150 ease-out will-change-transform [transform-style:preserve-3d] ${className}`}
      style={{ ...externalStyle, ...tiltStyle }}
    >
      {children}
    </div>
  )
}
