"use client"

import { useState, useEffect } from "react"
import { SkyHeader } from "@/components/morning-ready/sky-header"
import { ProgressCard } from "@/components/morning-ready/progress-card"
import { TaskItem } from "@/components/morning-ready/task-item"
import { NameBar } from "@/components/morning-ready/name-bar"
import { CelebrateScreen } from "@/components/morning-ready/celebrate-screen"
import { Confetti } from "@/components/morning-ready/confetti"
import { AddDialog } from "@/components/morning-ready/add-dialog"

interface Task {
  emoji: string
  label: string
}

interface Child {
  name: string
  state: boolean[]
}

const DEFAULT_TASKS: Task[] = [
  { emoji: "🚽", label: "Use the toilet" },
  { emoji: "👕", label: "Get dressed" },
  { emoji: "🪥", label: "Brush teeth" },
  { emoji: "💆", label: "Brush hair" },
  { emoji: "🍳", label: "Eat breakfast" },
  { emoji: "👟", label: "Put on shoes" },
  { emoji: "🎒", label: "Pack your bag" },
  { emoji: "😊", label: "Give a hug!" },
]

const ENCOURAGEMENT_MSGS = [
  "Great start! Keep going! 🌟",
  "You're on fire! ⭐",
  "Halfway there, superstar! 🚀",
  "Nearly there! Almost done! 💪",
  "One more to go! You've got this! 🎉",
]

export default function MorningReadyPage() {
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS)
  const [children, setChildren] = useState<Child[]>([
    { name: "Everyone", state: DEFAULT_TASKS.map(() => false) }
  ])
  const [activeIndex, setActiveIndex] = useState(0)
  const [dialogType, setDialogType] = useState<"child" | "task" | null>(null)
  const [confettiKey, setConfettiKey] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)

  const currentChild = children[activeIndex]
  const done = currentChild.state.filter(Boolean).length
  const total = tasks.length
  const allDone = done === total

  // Trigger confetti when all done
  useEffect(() => {
    if (allDone) {
      setConfettiKey(prev => prev + 1)
      setShowConfetti(true)
    } else {
      setShowConfetti(false)
    }
  }, [allDone])

  const getEncouragementMessage = () => {
    if (done === 0) return "Tap each task when you finish it! 👆"
    if (allDone) return ""
    const idx = Math.min(
      Math.floor((done / total) * ENCOURAGEMENT_MSGS.length),
      ENCOURAGEMENT_MSGS.length - 1
    )
    return ENCOURAGEMENT_MSGS[idx]
  }

  const toggleTask = (taskIndex: number) => {
    setChildren(prev => prev.map((child, i) => {
      if (i !== activeIndex) return child
      const newState = [...child.state]
      newState[taskIndex] = !newState[taskIndex]
      return { ...child, state: newState }
    }))
  }

  const resetAll = () => {
    setChildren(prev => prev.map((child, i) => {
      if (i !== activeIndex) return child
      return { ...child, state: tasks.map(() => false) }
    }))
  }

  const addChild = (name: string) => {
    setChildren(prev => [...prev, { name, state: tasks.map(() => false) }])
    setActiveIndex(children.length)
  }

  const addTask = (label: string, emoji: string) => {
    setTasks(prev => [...prev, { emoji, label }])
    setChildren(prev => prev.map(child => ({
      ...child,
      state: [...child.state, false]
    })))
  }

  return (
    <div className="flex min-h-screen flex-col items-center">
      <SkyHeader />
      
      <main className="w-full max-w-[460px] px-4 py-4 pb-10">
        <NameBar
          children={children}
          activeIndex={activeIndex}
          onSelectChild={setActiveIndex}
          onAddChild={() => setDialogType("child")}
          onAddTask={() => setDialogType("task")}
        />

        <ProgressCard done={done} total={total} />

        <div className="my-4 min-h-9 text-center text-base font-bold text-[var(--purple)] transition-opacity duration-300">
          {getEncouragementMessage()}
        </div>

        <div className="flex flex-col gap-2.5">
          {tasks.map((task, i) => (
            <TaskItem
              key={`${task.label}-${i}`}
              emoji={task.emoji}
              label={task.label}
              done={currentChild.state[i]}
              onToggle={() => toggleTask(i)}
            />
          ))}
        </div>

        <CelebrateScreen show={allDone} onReset={resetAll} />

        {!allDone && (
          <div className="mt-5 flex justify-center gap-2.5">
            <button
              type="button"
              onClick={resetAll}
              className="rounded-xl bg-secondary px-6 py-3 text-[15px] font-extrabold text-foreground transition-transform active:scale-[0.96]"
            >
              Start over
            </button>
          </div>
        )}
      </main>

      <Confetti key={confettiKey} trigger={showConfetti} />
      
      <AddDialog
        type={dialogType}
        onClose={() => setDialogType(null)}
        onAddChild={addChild}
        onAddTask={addTask}
      />
    </div>
  )
}
