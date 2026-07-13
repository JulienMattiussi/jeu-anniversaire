import { useEffect, useRef, useState } from 'react'
import type { GameProps } from '@/games/types'

const PADS = [
  { id: 0, label: 'Bleu', tone: 'bg-sky-500' },
  { id: 1, label: 'Ambre', tone: 'bg-amber-500' },
  { id: 2, label: 'Rose', tone: 'bg-rose-500' },
  { id: 3, label: 'Vert', tone: 'bg-emerald-500' },
]

const TARGET_LENGTH = 4

function randomPad() {
  return Math.floor(Math.random() * PADS.length)
}

export default function Memoire({ solved, onSolve }: GameProps) {
  const [sequence, setSequence] = useState<number[]>([])
  const [step, setStep] = useState(0)
  const [flash, setFlash] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const list = timers.current
    return () => list.forEach((id) => window.clearTimeout(id))
  }, [])

  function start() {
    const seq = Array.from({ length: TARGET_LENGTH }, randomPad)
    setSequence(seq)
    setStep(0)
    setPlaying(true)
    seq.forEach((pad, i) => {
      timers.current.push(window.setTimeout(() => setFlash(pad), 500 * (i + 1)))
      timers.current.push(window.setTimeout(() => setFlash(null), 500 * (i + 1) + 300))
    })
    timers.current.push(window.setTimeout(() => setPlaying(false), 500 * (seq.length + 1)))
  }

  function press(pad: number) {
    if (playing || sequence.length === 0) return
    if (sequence[step] !== pad) {
      setSequence([])
      setStep(0)
      return
    }
    const next = step + 1
    if (next === sequence.length) {
      setSequence([])
      setStep(0)
      onSolve()
    } else {
      setStep(next)
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid grid-cols-2 gap-2">
        {PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            aria-label={pad.label}
            disabled={solved || playing}
            onClick={() => press(pad.id)}
            className={`h-10 w-14 rounded-md ${pad.tone} transition disabled:cursor-not-allowed ${
              flash === pad.id ? 'ring-4 ring-white' : 'opacity-80'
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={start}
        disabled={solved || playing}
        className="rounded-md bg-slate-700 px-3 py-1 text-xs font-medium text-slate-100 disabled:opacity-60"
      >
        {solved ? 'Reussi' : playing ? 'Observe...' : 'Rejouer la sequence'}
      </button>
    </div>
  )
}
