import { useState } from 'react'
import type { GameProps } from '@/games/types'
import { normalizeLetter } from '@/lib/morse'

const TEXT =
  'Les années apprennent beaucoup de choses que les jours ignorent. ' +
  'La jeunesse n’est pas une période de la vie, c’est un état d’esprit. ' +
  'Vieillir, c’est encore le seul moyen qu’on ait trouvé de vivre longtemps. ' +
  'L’avenir appartient à ceux qui croient à la beauté de leurs rêves.'

const ANSWER = 'I'
const COUNT = normalizeLetter(TEXT)
  .split('')
  .filter((letter) => letter === ANSWER).length

export default function Comptage({ solved, onSolve }: GameProps) {
  const [value, setValue] = useState('')

  function submit() {
    if (normalizeLetter(value) === ANSWER) onSolve()
    setValue('')
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-center text-base italic leading-snug text-amber-950">{TEXT}</p>
      <p className="text-center text-lg italic font-semibold text-amber-950">
        J'apparais précisément {COUNT} fois dans ces aphorismes
      </p>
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
