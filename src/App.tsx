import { useState } from 'react'
import Cryptex from '@/Cryptex'
import Encart from '@/Encart'
import Ending from '@/Ending'
import Reflexe from '@/games/Reflexe'
import Memoire from '@/games/Memoire'
import Devinette from '@/games/Devinette'
import Equilibre from '@/games/Equilibre'
import Chifoumi from '@/games/Chifoumi'
import Cible from '@/games/Cible'
import type { GameProps } from '@/games/types'
import { SECRET, WHEEL_COUNT, isSolved } from '@/lib/secret'

interface GameConfig {
  title: string
  accent: string
  cell: string
  Component: (props: GameProps) => React.ReactElement
}

const GAMES: GameConfig[] = [
  { title: 'Reflexe', accent: '#38bdf8', cell: 'lg:col-start-1 lg:row-start-1', Component: Reflexe },
  { title: 'Memoire', accent: '#f59e0b', cell: 'lg:col-start-3 lg:row-start-1', Component: Memoire },
  {
    title: 'Devinette',
    accent: '#f43f5e',
    cell: 'lg:col-start-1 lg:row-start-2',
    Component: Devinette,
  },
  {
    title: 'Equilibre',
    accent: '#a855f7',
    cell: 'lg:col-start-3 lg:row-start-2',
    Component: Equilibre,
  },
  {
    title: 'Chifoumi',
    accent: '#84cc16',
    cell: 'lg:col-start-1 lg:row-start-3',
    Component: Chifoumi,
  },
  { title: 'Cible', accent: '#06b6d4', cell: 'lg:col-start-3 lg:row-start-3', Component: Cible },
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

  const found = solvedGames.filter(Boolean).length

  return (
    <main className="min-h-dvh bg-slate-950 px-4 py-8 text-slate-100">
      <header className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">jeu-merci</h1>
        <p className="mt-2 text-sm text-slate-400">
          Resous les six mini-jeux pour reveler chaque lettre, puis compose la combinaison du
          cryptex. Indices trouves: {found}/{WHEEL_COUNT}.
        </p>
      </header>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-3 lg:items-center">
        <div className="lg:col-start-2 lg:row-start-2">
          <Cryptex
            combination={combination}
            accents={ACCENTS}
            solved={solved}
            onChangeWheel={changeWheel}
          />
        </div>

        {GAMES.map((game, i) => {
          const Game = game.Component
          return (
            <div key={i} className={`w-full max-w-xs ${game.cell}`}>
              <Encart
                index={i}
                title={game.title}
                accent={game.accent}
                letter={SECRET[i]!}
                solved={solvedGames[i]!}
              >
                <Game
                  key={`${i}-${round}`}
                  solved={solvedGames[i]!}
                  onSolve={() => solveGame(i)}
                />
              </Encart>
            </div>
          )
        })}
      </div>

      {solved && <Ending onReplay={replay} />}
    </main>
  )
}
