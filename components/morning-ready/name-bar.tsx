"use client"

import { cn } from "@/lib/utils"

interface Child {
  name: string
  state: boolean[]
}

interface NameBarProps {
  children: Child[]
  activeIndex: number
  onSelectChild: (index: number) => void
  onAddChild: () => void
  onAddTask: () => void
}

export function NameBar({ children, activeIndex, onSelectChild, onAddChild, onAddTask }: NameBarProps) {
  return (
    <div className="mb-4 flex flex-wrap gap-2 pb-1">
      {children.map((child, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelectChild(i)}
          className={cn(
            "whitespace-nowrap rounded-full border-2 border-[#E0E0E0] bg-white px-[18px] py-2 text-sm font-bold text-muted-foreground transition-all duration-150",
            activeIndex === i && "border-[var(--purple)] bg-[var(--purple)] text-white"
          )}
        >
          {i === 0 ? "⭐ " : "👶 "}{child.name}
        </button>
      ))}
      <button
        type="button"
        onClick={onAddChild}
        className="whitespace-nowrap rounded-full border-2 border-dashed border-[#CCC] bg-transparent px-3.5 py-2 text-sm font-bold text-muted-foreground transition-colors hover:border-[var(--purple)] hover:text-[var(--purple)]"
      >
        + Add child
      </button>
      <button
        type="button"
        onClick={onAddTask}
        className="whitespace-nowrap rounded-full border-2 border-dashed border-[#CCC] bg-transparent px-3.5 py-2 text-sm font-bold text-muted-foreground transition-colors hover:border-[var(--purple)] hover:text-[var(--purple)]"
      >
        + Add task
      </button>
    </div>
  )
}
