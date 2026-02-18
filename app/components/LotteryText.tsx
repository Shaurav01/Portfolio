'use client'

import { useState, useEffect } from 'react'

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

interface LotteryTextProps {
  text: string
  className?: string
  scrambleDuration?: number
  lockDelay?: number
  intervalTime?: number
  onComplete?: () => void
}

export default function LotteryText({ 
  text, 
  className = '',
  scrambleDuration = 1000,
  lockDelay = 200,
  intervalTime = 50,
  onComplete
}: LotteryTextProps) {
  const target = text.split('')
  const [display, setDisplay] = useState(Array(target.length).fill(''))

  useEffect(() => {
    const intervals: NodeJS.Timeout[] = []
    let completedCount = 0

    target.forEach((char, idx) => {
      let elapsed = 0
      const stopTime = scrambleDuration + idx * lockDelay

      const iv = setInterval(() => {
        elapsed += intervalTime

        if (elapsed < stopTime) {
          // Still scrambling
          setDisplay(disp => {
            const newDisp = [...disp]
            newDisp[idx] = char === ' ' 
              ? ' ' 
              : letters.charAt(Math.floor(Math.random() * letters.length))
            return newDisp
          })
        } else {
          // Time's up, lock the real character
          clearInterval(iv)
          setDisplay(disp => {
            const newDisp = [...disp]
            newDisp[idx] = char
            return newDisp
          })
          
          completedCount++
          if (completedCount === target.length && onComplete) {
            onComplete()
          }
        }
      }, intervalTime)

      intervals.push(iv)
    })

    return () => {
      intervals.forEach(iv => clearInterval(iv))
    }
  }, [text])

  return (
    <div className={className}>
      {display.map((c, i) => (
        <span 
          key={i} 
          className="inline-block mx-1"
          style={{
            transition: 'color 0.3s ease',
            width: c === ' ' ? '0.5ch' : '1ch',
            textAlign: 'center',
          }}
        >
          {c || '_'}
        </span>
      ))}
    </div>
  )
}
