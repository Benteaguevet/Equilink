interface ProgressCardProps {
  done: number
  total: number
}

export function ProgressCard({ done, total }: ProgressCardProps) {
  const pct = Math.round((done / total) * 100)

  return (
    <div className="rounded-[20px] bg-card p-5 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[15px] font-bold text-foreground">Tasks done</span>
        <span className="text-[22px] font-black text-[var(--green)]">
          {done} / {total}
        </span>
      </div>
      <div className="h-3.5 overflow-hidden rounded-full bg-[#F0F0F0]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#40C057] to-[#69DB7C] transition-all duration-500"
          style={{ 
            width: `${pct}%`,
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)"
          }}
        />
      </div>
    </div>
  )
}
