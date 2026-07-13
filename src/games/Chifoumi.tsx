import { useState } from 'react'
import type { GameProps } from '@/games/types'

const MOVES = [
  { id: 'pierre', label: 'Pierre', icon: '\u{1FAA8}' },
  { id: 'feuille', label: 'Feuille', icon: '\u{1F4C4}' },
  { id: 'ciseaux', label: 'Ciseaux', icon: '✂️' },
] as const

type MoveId = (typeof MOVES)[number]['id']

const BEATS: Record<MoveId, MoveId> = {
  pierre: 'ciseaux',
  feuille: 'pierre',
  ciseaux: 'feuille',
}

const WINS_NEEDED = 2

function randomMove(): MoveId {
  return MOVES[Math.floor(Math.random() * MOVES.length)]!.id
}

export default function Chifoumi({ solved, onSolve }: GameProps) {
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState(`Gagne ${WINS_NEEDED} manches.`)

  function play(move: MoveId) {
    const cpu = randomMove()
    if (cpu === move) {
      setMessage(`Egalite (${labelOf(cpu)}).`)
      return
    }
    if (BEATS[move] === cpu) {
      const next = score + 1
      setScore(next)
      if (next >= WINS_NEEDED) {
        setMessage('Manche gagnee, bravo !')
        onSolve()
      } else {
        setMessage(`Gagne contre ${labelOf(cpu)}. Encore une.`)
      }
    } else {
      setScore(0)
      setMessage(`Perdu contre ${labelOf(cpu)}. Score remis a zero.`)
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-2">
        {MOVES.map((move) => (
          <button
            key={move.id}
            type="button"
            aria-label={move.label}
            disabled={solved}
            onClick={() => play(move.id)}
            className="h-12 w-12 rounded-md bg-slate-700 text-2xl transition hover:bg-slate-600 disabled:opacity-60"
          >
            {move.icon}
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-400">
        {solved ? 'Reussi' : message} ({score}/{WINS_NEEDED})
      </p>
    </div>
  )
}

function labelOf(id: MoveId) {
  return MOVES.find((m) => m.id === id)!.label
}
