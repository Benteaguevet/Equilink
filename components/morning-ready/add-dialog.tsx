"use client"

import { useState, useEffect, useRef } from "react"

interface AddDialogProps {
  type: "child" | "task" | null
  onClose: () => void
  onAddChild: (name: string) => void
  onAddTask: (label: string, emoji: string) => void
}

export function AddDialog({ type, onClose, onAddChild, onAddTask }: AddDialogProps) {
  const [name, setName] = useState("")
  const [emoji, setEmoji] = useState("✅")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (type) {
      setName("")
      setEmoji("✅")
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [type])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    if (type === "child") {
      onAddChild(name.trim())
    } else if (type === "task") {
      onAddTask(name.trim(), emoji.trim() || "✅")
    }
    onClose()
  }

  if (!type) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-sm animate-pop rounded-[20px] bg-card p-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
      >
        <h3 className="mb-4 text-xl font-black text-foreground">
          {type === "child" ? "Add a child" : "Add a task"}
        </h3>
        
        <div className="mb-4">
          <label className="mb-2 block text-sm font-bold text-muted-foreground">
            {type === "child" ? "Child's name" : "Task name"}
          </label>
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={type === "child" ? "e.g. Emma" : "e.g. Drink water"}
            className="w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base font-semibold text-foreground outline-none transition-colors focus:border-[var(--purple)]"
          />
        </div>

        {type === "task" && (
          <div className="mb-4">
            <label className="mb-2 block text-sm font-bold text-muted-foreground">
              Emoji
            </label>
            <input
              type="text"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              placeholder="✅"
              className="w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-base font-semibold text-foreground outline-none transition-colors focus:border-[var(--purple)]"
            />
          </div>
        )}

        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl bg-secondary px-4 py-3 text-[15px] font-extrabold text-foreground transition-transform active:scale-[0.96]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[var(--purple)] px-4 py-3 text-[15px] font-extrabold text-white shadow-[0_4px_14px_rgba(151,117,250,0.4)] transition-transform active:scale-[0.96]"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  )
}
