"use client"

import { useEffect, useState } from "react"

export function SkyHeader() {
  const [dateLabel, setDateLabel] = useState("")

  useEffect(() => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const now = new Date()
    setDateLabel(`${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`)
  }, [])

  return (
    <header className="w-full bg-gradient-to-b from-[#B8E0FF] to-[#E8F4FF] px-5 pt-6 pb-8 text-center">
      <div 
        className="mx-auto mb-3 h-[70px] w-[70px] rounded-full bg-[var(--sun)] animate-pulse-sun"
        style={{
          boxShadow: "0 0 0 12px rgba(255,184,48,0.2), 0 0 0 24px rgba(255,184,48,0.1)"
        }}
      />
      <h1 className="text-4xl font-black text-[#1A3A5C] leading-tight" style={{ textShadow: "0 1px 0 rgba(255,255,255,0.6)" }}>
        {"Morning Ready! ☀️"}
      </h1>
      <p className="mt-1.5 text-base font-bold text-[#1A5276]">
        {dateLabel || "Today's morning checklist"}
      </p>
    </header>
  )
}
