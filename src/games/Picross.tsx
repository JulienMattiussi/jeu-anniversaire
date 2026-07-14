import { useState } from 'react'
import type { GameProps } from '@/games/types'
import { PICROSS_SOLUTION, colClues, emptyGrid, gridsEqual, rowClues } from '@/lib/picross'

const ROWS = PICROSS_SOLUTION.length
const COLS = PICROSS_SOLUTION[0]!.length
const ROW_CLUES = rowClues(PICROSS_SOLUTION)
const COL_CLUES = colClues(PICROSS_SOLUTION)

export default function Picross({ solved, onSolve }: GameProps) {
  const [grid, setGrid] = useState(() => emptyGrid(ROWS, COLS))

  function toggle(r: number, c: number) {
    if (solved) return
    const next = grid.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? !cell : cell)))
    setGrid(next)
    if (gridsEqual(next, PICROSS_SOLUTION)) onSolve()
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="inline-grid grid-cols-[auto_repeat(5,1.75rem)] gap-0.5">
        <div />
        {COL_CLUES.map((clue, c) => (
          <div key={c} className="flex flex-col items-center justify-end text-[9px] leading-tight text-amber-950">
            {clue.map((n, i) => (
              <span key={i}>{n}</span>
            ))}
          </div>
        ))}
        {grid.map((row, r) => (
          <Row key={r} clue={ROW_CLUES[r]!} row={row} r={r} solved={solved} onToggle={toggle} />
        ))}
      </div>
      <p className="text-lg italic text-amber-950">Noircis les cases selon les indices.</p>
    </div>
  )
}

interface RowProps {
  clue: number[]
  row: boolean[]
  r: number
  solved: boolean
  onToggle: (r: number, c: number) => void
}

function Row({ clue, row, r, solved, onToggle }: RowProps) {
  return (
    <>
      <div className="flex items-center justify-end gap-1 pr-1 text-[10px] text-amber-950">
        {clue.map((n, i) => (
          <span key={i}>{n}</span>
        ))}
      </div>
      {row.map((cell, c) => (
        <button
          key={c}
          type="button"
          aria-label={`Ligne ${r + 1} colonne ${c + 1} ${cell ? 'remplie' : 'vide'}`}
          aria-pressed={cell}
          disabled={solved}
          onClick={() => onToggle(r, c)}
          className={`h-7 w-7 rounded-sm border transition ${
            cell
              ? 'border-amber-950 bg-amber-950'
              : 'border-amber-900/40 bg-amber-100/30 hover:bg-amber-200/50'
          }`}
        />
      ))}
    </>
  )
}
