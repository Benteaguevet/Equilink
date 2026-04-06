"use client"

import { useEffect, useState } from "react"

const CONFETTI_COLORS = ["#FFB830", "#40C057", "#9775FA", "#F783AC", "#74C0FC", "#FF6B6B"]

interface ConfettiPiece {
  id: number
  left: string
  color: string
  width: string
  height: string
  borderRadius: string
  duration: string
  delay: string
}

interface ConfettiProps {
  trigger: boolean
}

export function Confetti({ trigger }: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    if (!trigger) {
      setPieces([])
      return
    }

    const newPieces: ConfettiPiece[] = []
    for (let i = 0; i < 60; i++) {
      newPieces.push({
        id: i,
        left: `${Math.random() * 100}vw`,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        width: `${Math.random() * 8 + 6}px`,
        height: `${Math.random() * 8 + 6}px`,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        duration: `${Math.random() * 2 + 1.5}s`,
        delay: `${i * 0.03}s`,
      })
    }
    setPieces(newPieces)

    const timer = setTimeout(() => setPieces([]), 4000)
    return () => clearTimeout(timer)
  }, [trigger])

  return (
    <>
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="pointer-events-none fixed animate-confetti-fall"
          style={{
            left: piece.left,
            top: "-10px",
            backgroundColor: piece.color,
            width: piece.width,
            height: piece.height,
            borderRadius: piece.borderRadius,
            animationDuration: piece.duration,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </>
  )
}
