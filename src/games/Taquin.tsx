import { useState } from 'react'
import type { GameProps } from '@/games/types'

const N = 3
const COUNT = N * N
const EMPTY = COUNT - 1
const TILE = 46
const SIZE = N * TILE

function solved(tiles: number[]) {
  return tiles.every((v, i) => v === i)
}

function shuffle(): number[] {
  const tiles = Array.from({ length: COUNT }, (_, i) => i)
  for (let k = 0; k < 100; k++) {
    const empty = tiles.indexOf(EMPTY)
    const r = Math.floor(empty / N)
    const c = empty % N
    const moves: number[] = []
    if (r > 0) moves.push(empty - N)
    if (r < N - 1) moves.push(empty + N)
    if (c > 0) moves.push(empty - 1)
    if (c < N - 1) moves.push(empty + 1)
    const target = moves[Math.floor(Math.random() * moves.length)]!
    ;[tiles[empty], tiles[target]] = [tiles[target]!, tiles[empty]!]
  }
  return solved(tiles) ? shuffle() : tiles
}

function Cherub({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#7c5a1e" strokeWidth="0.8">
      <path d="M-4 0 Q-13 -8 -12 3 Q-9 6 -4 3 Z" fill="#efe1b9" />
      <path d="M4 0 Q13 -8 12 3 Q9 6 4 3 Z" fill="#efe1b9" />
      <ellipse cx="0" cy="6.5" rx="4.5" ry="3.2" fill="#f3e7c4" />
      <circle cx="0" cy="0" r="5.2" fill="#f5ecce" />
      <ellipse cx="0" cy="-7.5" rx="4.2" ry="1.4" fill="none" stroke="#d9b24a" strokeWidth="1" />
    </g>
  )
}

function Drawing() {
  return (
    <g>
      <text
        x={SIZE / 2}
        y={SIZE / 2 + 4}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Cloister Black', serif"
        fontSize={SIZE * 1.15}
        fill="#161009"
      >
        C
      </text>
      <Cherub x={SIZE * 0.73} y={SIZE * 0.27} s={1.15} />
      <Cherub x={SIZE * 0.73} y={SIZE * 0.56} s={1.15} />
    </g>
  )
}

export default function Taquin({ solved: isSolved, onSolve }: GameProps) {
  const [tiles, setTiles] = useState(shuffle)

  function move(pos: number) {
    if (isSolved) return
    const empty = tiles.indexOf(EMPTY)
    const r = Math.floor(pos / N)
    const c = pos % N
    const er = Math.floor(empty / N)
    const ec = empty % N
    if (Math.abs(r - er) + Math.abs(c - ec) !== 1) return
    const next = [...tiles]
    ;[next[pos], next[empty]] = [next[empty]!, next[pos]!]
    setTiles(next)
    if (solved(next)) onSolve()
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="grid gap-0.5 rounded-sm bg-amber-950/30 p-0.5"
        style={{ gridTemplateColumns: `repeat(${N}, ${TILE}px)` }}
      >
        {tiles.map((piece, pos) => {
          if (piece === EMPTY && !isSolved)
            return <div key={pos} style={{ width: TILE, height: TILE }} />
          const pr = Math.floor(piece / N)
          const pc = piece % N
          return (
            <button
              key={pos}
              type="button"
              aria-label={`Tuile case ${pos + 1}`}
              onClick={() => move(pos)}
              className="overflow-hidden rounded-sm ring-1 ring-amber-950/20"
              style={{ width: TILE, height: TILE, backgroundColor: '#efe1b9' }}
            >
              <svg
                width={TILE}
                height={TILE}
                viewBox={`${pc * TILE} ${pr * TILE} ${TILE} ${TILE}`}
                aria-hidden="true"
              >
                <Drawing />
              </svg>
            </button>
          )
        })}
      </div>
      <p className="text-lg italic text-amber-950">Remets les tuiles dans l'ordre.</p>
    </div>
  )
}
