import { useEffect, useRef, useState } from 'react'
import type { GameProps } from '@/games/types'

const CELLS = 9
const GOAL = 5
const DURATION = 8

function otherCell(current: number) {
  let next = Math.floor(Math.random() * CELLS)
  if (next === current) next = (next + 1) % CELLS
  return next
}

export default function Cible({ solved, onSolve }: GameProps) {
  const [active, setActive] = useState(-1)
  const [hits, setHits] = useState(0)
  const [time, setTime] = useState(DURATION)
  const [running, setRunning] = useState(false)
  const moveTimer = useRef<number | undefined>(undefined)
  const tickTimer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      window.clearInterval(moveTimer.current)
      window.clearInterval(tickTimer.current)
    },
    [],
  )

  function stop() {
    window.clearInterval(moveTimer.current)
    window.clearInterval(tickTimer.current)
    setRunning(false)
    setActive(-1)
  }

  function start() {
    setHits(0)
    setTime(DURATION)
    setRunning(true)
    setActive(Math.floor(Math.random() * CELLS))
    moveTimer.current = window.setInterval(() => setActive((c) => otherCell(c)), 700)
    tickTimer.current = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          stop()
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  function hit(index: number) {
    if (!running || index !== active) return
    const next = hits + 1
    setHits(next)
    setActive((c) => otherCell(c))
    if (next >= GOAL) {
      stop()
      onSolve()
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: CELLS }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={i === active ? 'Cible active' : 'Case vide'}
            disabled={solved}
            onClick={() => hit(i)}
            className={`h-9 w-9 rounded-md transition ${
              i === active ? 'bg-rose-500 ring-2 ring-white' : 'bg-slate-700'
            } disabled:opacity-60`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={start}
        disabled={solved || running}
        className="rounded-md bg-slate-700 px-3 py-1 text-xs font-medium text-slate-100 disabled:opacity-60"
      >
        {solved ? 'Reussi' : running ? `${hits}/${GOAL} - ${time}s` : 'Demarrer'}
      </button>
    </div>
  )
}
