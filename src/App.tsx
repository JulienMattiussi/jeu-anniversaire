import { useState } from 'react'
import Cryptex from '@/Cryptex'
import Encart from '@/Encart'
import Ending from '@/Ending'
import Morse from '@/games/Morse'
import Picross from '@/games/Picross'
import Devinette from '@/games/Devinette'
import Taquin from '@/games/Taquin'
import Comptage from '@/games/Comptage'
import type { GameProps } from '@/games/types'
import { SECRET, WHEEL_COUNT, isSolved } from '@/lib/secret'

interface GameConfig {
  title: string
  accent: string
  Component: (props: GameProps) => React.ReactElement
}

const GAMES: GameConfig[] = [
  { title: 'Morse', accent: '#38bdf8', Component: Morse },
  { title: 'Picross', accent: '#f59e0b', Component: Picross },
  { title: 'Devinette', accent: '#f43f5e', Component: Devinette },
  { title: 'Taquin', accent: '#a855f7', Component: Taquin },
  { title: 'Comptage', accent: '#84cc16', Component: Comptage },
]

const LEFT = [3, 2, 0]
const RIGHT = [1, 4]

const TILTS = [
  { rot: -2.6, dx: -5, dy: 4 },
  { rot: 2.1, dx: 4, dy: -6 },
  { rot: -1.4, dx: 6, dy: 7 },
  { rot: 2.7, dx: -4, dy: -3 },
  { rot: -2.2, dx: 5, dy: 6 },
]

const ACCENTS = GAMES.map((g) => g.accent)

function freshCombination() {
  return Array.from({ length: WHEEL_COUNT }, () => 'A')
}

export default function App() {
  const [round, setRound] = useState(0)
  const [combination, setCombination] = useState(freshCombination)
  const [solvedGames, setSolvedGames] = useState<boolean[]>(() => GAMES.map(() => false))

  const solved = isSolved(combination)

  function changeWheel(index: number, letter: string) {
    setCombination((prev) => prev.map((current, i) => (i === index ? letter : current)))
  }

  function solveGame(index: number) {
    setSolvedGames((prev) => prev.map((done, i) => (i === index ? true : done)))
  }

  function replay() {
    setCombination(freshCombination())
    setSolvedGames(GAMES.map(() => false))
    setRound((r) => r + 1)
  }

  function renderGame(i: number) {
    const game = GAMES[i]!
    const Game = game.Component
    const t = TILTS[i]!
    return (
      <Encart
        key={i}
        title={game.title}
        accent={game.accent}
        letter={SECRET[i]!}
        solved={solvedGames[i]!}
        tilt={`rotate(${t.rot}deg) translate(${t.dx}px, ${t.dy}px)`}
      >
        <Game key={`${i}-${round}`} solved={solvedGames[i]!} onSolve={() => solveGame(i)} />
      </Encart>
    )
  }

  return (
    <main className="jm-wood flex min-h-dvh flex-col justify-center px-4 py-8 text-amber-50">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="jm-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="jm-seal">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-center lg:gap-8">
        <div className="flex w-full max-w-xs flex-col gap-6">{LEFT.map(renderGame)}</div>
        <div className="order-first shrink-0 lg:order-0">
          <Cryptex
            combination={combination}
            accents={ACCENTS}
            solved={solved}
            onChangeWheel={changeWheel}
          />
        </div>
        <div className="flex w-full max-w-xs flex-col gap-6">{RIGHT.map(renderGame)}</div>
      </div>

      {solved && <Ending onReplay={replay} />}
    </main>
  )
}
