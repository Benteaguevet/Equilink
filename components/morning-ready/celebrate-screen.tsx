"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const CELEBRATE_MSGS = ["You're READY! 🎉", "Let's go champ! 🏆", "Amazing job! ⭐"]

interface CelebrateScreenProps {
  show: boolean
  onReset: () => void
}

export function CelebrateScreen({ show, onReset }: CelebrateScreenProps) {
  const [message, setMessage] = useState(CELEBRATE_MSGS[0])

  useEffect(() => {
    if (show) {
      setMessage(CELEBRATE_MSGS[Math.floor(Math.random() * CELEBRATE_MSGS.length)])
    }
  }, [show])

  if (!show) return null

  return (
    <div 
      className={cn(
        "mt-4 rounded-[20px] bg-card p-[30px] text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)]",
        show && "animate-pop"
      )}
    >
      <span className="mb-3 block text-[64px]">🏆</span>
      <h2 className="mb-2 text-[28px] font-black text-[var(--purple)]">
        {message}
      </h2>
      <p className="text-base font-semibold text-muted-foreground">
        Amazing job! Have a great day!
      </p>
      <div className="mt-5 flex justify-center gap-2.5">
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl bg-[var(--purple)] px-6 py-3 text-[15px] font-extrabold text-white shadow-[0_4px_14px_rgba(151,117,250,0.4)] transition-transform active:scale-[0.96]"
        >
          🔄 Start over
        </button>
      </div>
    </div>
  )
}
