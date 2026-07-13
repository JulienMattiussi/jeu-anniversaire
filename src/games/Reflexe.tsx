import { useEffect, useRef, useState } from 'react'
import type { GameProps } from '@/games/types'

type Phase = 'idle' | 'waiting' | 'go' | 'early'

export default function Reflexe({ solved, onSolve }: GameProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [best, setBest] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const startedAt = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function arm() {
    setPhase('waiting')
    timer.current = window.setTimeout(
      () => {
        startedAt.current = performance.now()
        setPhase('go')
      },
      800 + Math.random() * 2200,
    )
  }

  function handleClick() {
    if (phase === 'idle' || phase === 'early') {
      arm()
      return
    }
    if (phase === 'waiting') {
      window.clearTimeout(timer.current)
      setPhase('early')
      return
    }
    const ms = Math.round(performance.now() - startedAt.current)
    setBest((prev) => (prev === null ? ms : Math.min(prev, ms)))
    setPhase('idle')
    if (ms <= 400) onSolve()
  }

  const label =
    phase === 'idle'
      ? 'Demarrer'
      : phase === 'waiting'
        ? 'Attends le vert...'
        : phase === 'go'
          ? 'Clique !'
          : 'Trop tot, recommence'

  const tone =
    phase === 'go'
      ? 'bg-emerald-500 text-emerald-950'
      : phase === 'waiting'
        ? 'bg-rose-600 text-white'
        : 'bg-slate-700 text-slate-100'

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={solved}
        className={`h-20 w-full rounded-lg font-semibold transition ${tone} disabled:opacity-60`}
      >
        {solved ? 'Reussi' : label}
      </button>
      <p className="text-xs text-slate-400">
        Clique en moins de 400 ms. {best !== null && `Meilleur: ${best} ms`}
      </p>
    </div>
  )
}
