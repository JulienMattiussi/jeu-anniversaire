import { useState } from 'react'
import type { GameProps } from '@/games/types'

const MAX = 50

function pick() {
  return 1 + Math.floor(Math.random() * MAX)
}

export default function Devinette({ solved, onSolve }: GameProps) {
  const [target, setTarget] = useState(pick)
  const [value, setValue] = useState('')
  const [hint, setHint] = useState('Devine un nombre entre 1 et 50.')
  const [tries, setTries] = useState(0)

  function guess() {
    const n = Number(value)
    if (!Number.isInteger(n) || n < 1 || n > MAX) {
      setHint('Entre un entier entre 1 et 50.')
      return
    }
    setTries((t) => t + 1)
    if (n === target) {
      setHint('Trouve !')
      onSolve()
    } else {
      setHint(n < target ? 'Plus haut.' : 'Plus bas.')
    }
    setValue('')
  }

  function reset() {
    setTarget(pick())
    setTries(0)
    setValue('')
    setHint('Nouveau nombre. Entre 1 et 50.')
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full items-center gap-2">
        <input
          type="number"
          min={1}
          max={MAX}
          value={value}
          disabled={solved}
          aria-label="Proposition"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && guess()}
          className="w-full rounded-md bg-slate-900 px-2 py-1 text-slate-100 outline-none ring-1 ring-slate-600 focus:ring-sky-400"
        />
        <button
          type="button"
          onClick={guess}
          disabled={solved}
          className="rounded-md bg-sky-600 px-3 py-1 text-sm font-medium text-white disabled:opacity-60"
        >
          Ok
        </button>
      </div>
      <p className="text-xs text-slate-400">
        {solved ? 'Reussi' : hint} {tries > 0 && !solved && `(${tries} essais)`}
      </p>
      {!solved && (
        <button type="button" onClick={reset} className="text-xs text-slate-500 underline">
          Nouveau nombre
        </button>
      )}
    </div>
  )
}
