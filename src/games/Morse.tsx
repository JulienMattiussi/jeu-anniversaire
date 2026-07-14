import { useState } from 'react'
import type { GameProps } from '@/games/types'
import { normalizeLetter, toMorse } from '@/lib/morse'

const WORD = 'AMITIÉ'
const ANSWER_POS = 1
const CODES = toMorse(WORD)
const TARGET = normalizeLetter(WORD)[ANSWER_POS]!

export default function Morse({ solved, onSolve }: GameProps) {
  const [value, setValue] = useState('')

  function submit() {
    if (normalizeLetter(value) === TARGET) onSolve()
    setValue('')
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="flex flex-wrap justify-center gap-x-5 gap-y-2"
        aria-label={`Message morse : ${CODES.join(' ')}`}
      >
        {CODES.map((code, i) => (
          <span key={i} className="flex items-center gap-1">
            {code.split('').map((symbol, j) =>
              symbol === '-' ? (
                <span key={j} className="h-1.5 w-3.5 rounded-sm bg-amber-950/80" />
              ) : (
                <span key={j} className="h-1.5 w-1.5 rounded-full bg-amber-950/80" />
              ),
            )}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2">
        <input
          type="text"
          maxLength={1}
          value={value}
          disabled={solved}
          aria-label="Lettre decodee"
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
      <p className="text-lg italic text-amber-950">Decode le mot, puis saisis sa 2e lettre.</p>
    </div>
  )
}
