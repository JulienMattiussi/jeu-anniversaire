import { useState } from 'react'
import type { GameProps } from '@/games/types'
import { normalizeLetter } from '@/lib/morse'

const CLUES = [
  'Je mesure une surface',
  'Je définis une époque',
  "Je n'ai nulle part où aller",
  'Je suis une lettre',
]
const TARGET = 'R'

export default function Devinette({ solved, onSolve }: GameProps) {
  const [value, setValue] = useState('')

  function submit() {
    if (normalizeLetter(value) === TARGET) onSolve()
    setValue('')
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <ul className="space-y-0.5 text-center text-2xl italic text-amber-950">
        {CLUES.map((clue, i) => (
          <li key={i}>{clue}</li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2">
        <input
          type="text"
          maxLength={1}
          value={value}
          disabled={solved}
          aria-label="Lettre reponse"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          className="h-9 w-11 rounded-md bg-amber-950/85 text-center text-lg uppercase text-amber-50 outline-none ring-1 ring-amber-900/50 focus:ring-amber-400"
        />
        <button
          type="button"
          onClick={submit}
          disabled={solved}
          className="jm-cloister rounded-md bg-amber-800 px-3.5 py-1 text-xl text-amber-50 ring-1 ring-amber-950/40 transition hover:bg-amber-700 disabled:opacity-60"
        >
          Ok
        </button>
      </div>
    </div>
  )
}
