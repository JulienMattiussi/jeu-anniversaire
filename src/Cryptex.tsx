import Wheel from '@/Wheel'
import { SECRET } from '@/lib/secret'

interface CryptexProps {
  combination: string[]
  accents: string[]
  solved: boolean
  onChangeWheel: (index: number, letter: string) => void
}

export default function Cryptex({ combination, accents, solved, onChangeWheel }: CryptexProps) {
  return (
    <div
      className={`jm-pop rounded-2xl border-2 p-4 transition ${
        solved ? 'border-emerald-400 bg-emerald-950/40' : 'border-slate-700 bg-slate-950/80'
      }`}
    >
      <p className="mb-3 text-center text-xs uppercase tracking-widest text-slate-500">Cryptex</p>
      <div className="flex items-center justify-center gap-2">
        {combination.map((letter, i) => (
          <Wheel
            key={i}
            index={i}
            letter={letter}
            matched={letter === SECRET[i]}
            accent={accents[i] ?? '#38bdf8'}
            onChange={(next) => onChangeWheel(i, next)}
          />
        ))}
      </div>
    </div>
  )
}
