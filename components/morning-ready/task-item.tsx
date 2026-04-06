"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface TaskItemProps {
  emoji: string
  label: string
  done: boolean
  onToggle: () => void
}

export function TaskItem({ emoji, label, done, onToggle }: TaskItemProps) {
  const [justDone, setJustDone] = useState(false)

  const handleClick = () => {
    if (!done) {
      setJustDone(true)
      setTimeout(() => setJustDone(false), 350)
    }
    onToggle()
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "flex w-full cursor-pointer select-none items-center gap-3.5 rounded-2xl border-[2.5px] border-transparent bg-card p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-150",
        "active:scale-[0.97]",
        done && "border-[var(--green)] bg-[var(--green-light)] opacity-60",
        justDone && "animate-pop"
      )}
    >
      <span className="w-10 flex-shrink-0 text-center text-[30px]">{emoji}</span>
      <span 
        className={cn(
          "flex-1 text-left text-[17px] font-bold text-foreground",
          done && "text-muted-foreground line-through"
        )}
      >
        {label}
      </span>
      <div 
        className={cn(
          "flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-full border-[2.5px] border-[#DDD] bg-white transition-all duration-250",
          done && "scale-110 border-[var(--green)] bg-[var(--green)]"
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      >
        {done && <span className="text-base font-black text-white">✓</span>}
      </div>
    </button>
  )
}
