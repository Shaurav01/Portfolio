'use client'

import { useEffect, useRef, useState } from 'react'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const TARGET = 'WELCOME'

interface Props {
  onComplete: () => void
}

export default function WelcomeScreen({ onComplete }: Props) {
  const [mounted, setMounted] = useState(false)
  const [chars, setChars] = useState<string[]>(Array(TARGET.length).fill(' '))
  const [lockedIdx, setLockedIdx] = useState(-1) // index up to which letters are locked
  const [done, setDone] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)
  const rafRef = useRef<number>(0)
  const frameRef = useRef(0)

  // Mount guard — prevents SSR mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const SHUFFLE_DURATION = 60  // frames of shuffling before first letter locks
    const LOCK_EVERY = 8         // lock one new letter every N frames

    const tick = () => {
      frameRef.current++
      const f = frameRef.current

      // How many letters should be locked by now
      const shouldLock = Math.min(
        Math.floor(Math.max(0, f - SHUFFLE_DURATION) / LOCK_EVERY),
        TARGET.length
      )

      setLockedIdx(shouldLock - 1)

      setChars(prev => {
        const next = [...prev]
        for (let i = 0; i < TARGET.length; i++) {
          if (i < shouldLock) {
            next[i] = TARGET[i]
          } else {
            next[i] = ALPHABET[Math.floor(Math.random() * 26)]
          }
        }
        return next
      })

      if (shouldLock < TARGET.length) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        // All locked — hold for 1.4s then fade out
        setDone(true)
        setTimeout(() => {
          setFadeOut(true)
          setTimeout(() => onComplete(), 800)
        }, 1400)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [mounted, onComplete])

  if (!mounted) {
    // Server render: invisible placeholder so hydration matches
    return (
      <div style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#000', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ display: 'flex', gap: 12 }}>
          {Array(TARGET.length).fill(null).map((_, i) => (
            <span key={i} style={{
              display: 'inline-block',
              width: 48, textAlign: 'center',
              fontSize: 20, fontWeight: 700,
              color: 'transparent',
              fontFamily: 'monospace',
            }}>
              {TARGET[i]}
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#000000',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'opacity 0.8s ease',
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? 'none' : 'all',
      }}
    >
      <style>{`
        @keyframes glowPulse {
          0%, 100% { text-shadow: 0 0 6px rgba(180,180,180,0.4); }
          50%       { text-shadow: 0 0 12px rgba(180,180,180,0.6); }
        }
        @keyframes lockIn {
          0%   { opacity: 0.3; transform: translateY(-8px) scale(0.9); }
          60%  { opacity: 1;   transform: translateY(2px)  scale(1.05); }
          100% { opacity: 1;   transform: translateY(0px)  scale(1); }
        }
      `}</style>

      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {chars.map((char, i) => {
          const isLocked = i <= lockedIdx
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: 14,
                textAlign: 'center',
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.05em',
                fontFamily: '"Courier New", Courier, monospace',
                color: isLocked ? '#888888' : '#1e1e1e',
                animation: isLocked
                  ? 'lockIn 0.3s ease forwards, glowPulse 2s ease-in-out infinite'
                  : 'none',
                transition: 'color 0.1s ease',
                userSelect: 'none',
              }}
            >
              {char}
            </span>
          )
        })}
      </div>
    </div>
  )
}
