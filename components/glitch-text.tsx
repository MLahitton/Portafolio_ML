"use client"

import { useState, useEffect } from "react"

interface GlitchTextProps {
  text: string
  className?: string
  glitchIntensity?: "low" | "medium" | "high"
}

const glitchChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?`~0123456789"

export function GlitchText({ text, className = "", glitchIntensity = "medium" }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isGlitching, setIsGlitching] = useState(false)

  const intensityMap = {
    low: { interval: 5000, duration: 100, charCount: 1 },
    medium: { interval: 3000, duration: 150, charCount: 2 },
    high: { interval: 1500, duration: 200, charCount: 3 },
  }

  const { interval, duration, charCount } = intensityMap[glitchIntensity]

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setIsGlitching(true)

      const glitchTimeout = setTimeout(() => {
        const textArray = text.split("")
        const indices: number[] = []

        for (let i = 0; i < charCount; i++) {
          indices.push(Math.floor(Math.random() * text.length))
        }

        indices.forEach((index) => {
          textArray[index] = glitchChars[Math.floor(Math.random() * glitchChars.length)]
        })

        setDisplayText(textArray.join(""))

        setTimeout(() => {
          setDisplayText(text)
          setIsGlitching(false)
        }, duration)
      }, 50)

      return () => clearTimeout(glitchTimeout)
    }, interval)

    return () => clearInterval(glitchInterval)
  }, [text, interval, duration, charCount])

  return (
    <span
      className={`${className} ${isGlitching ? "text-primary/80" : ""}`}
      style={{
        textShadow: isGlitching
          ? "2px 0 var(--terminal-glow), -2px 0 var(--terminal-dim)"
          : undefined,
      }}
    >
      {displayText}
    </span>
  )
}
