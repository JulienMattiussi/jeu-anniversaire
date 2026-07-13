import { useState } from 'react'
import type { GameProps } from '@/games/types'

const TOLERANCE = 3

function pick() {
  return 5 + Math.floor(Math.random() * 91)
}

export default function Equilibre({ solved, onSolve }: GameProps) {
  const [target, setTarget] = useState(pick)
  const [value, setValue] = useState(50)

  const distance = Math.abs(value - target)
  const within = distance <= TOLERANCE

  function lock() {
    if (within) onSolve()
  }

  const feedback = solved
    ? 'Reussi'
    : distance <= TOLERANCE
      ? 'Brulant, verrouille !'
      : distance <= 10
        ? 'Tres chaud'
        : distance <= 25
          ? 'Chaud'
          : distance <= 40
            ? 'Tiede'
            : 'Froid'

  return (
    <div className="flex flex-col items-center gap-2">
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        disabled={solved}
        aria-label="Curseur d'equilibre"
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-amber-500"
      />
      <p className="text-xs text-slate-400">Trouve le point cache. {feedback}</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={lock}
          disabled={solved || !within}
          className="rounded-md bg-amber-600 px-3 py-1 text-sm font-medium text-white disabled:opacity-50"
        >
          Verrouiller
        </button>
        {!solved && (
          <button
            type="button"
            onClick={() => setTarget(pick())}
            className="text-xs text-slate-500 underline"
          >
            Melanger
          </button>
        )}
      </div>
    </div>
  )
}
