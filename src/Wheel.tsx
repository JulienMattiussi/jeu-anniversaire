import { cycleLetter } from '@/lib/secret'

interface WheelProps {
  index: number
  letter: string
  matched: boolean
  accent: string
  onChange: (letter: string) => void
}

export default function Wheel({ index, letter, matched, accent, onChange }: WheelProps) {
  const above = cycleLetter(letter, -1)
  const below = cycleLetter(letter, 1)

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        aria-label={`Molette ${index + 1} vers le haut`}
        onClick={() => onChange(cycleLetter(letter, -1))}
        className="text-slate-400 transition hover:text-slate-100"
      >
        ▲
      </button>
      <div
        className={`flex h-20 w-12 flex-col items-center justify-center rounded-lg border-2 font-mono ${
          matched ? 'border-emerald-400 bg-emerald-950/60' : 'border-slate-600 bg-slate-900'
        }`}
        style={{ boxShadow: matched ? `0 0 12px ${accent}` : undefined }}
      >
        <span className="text-[10px] text-slate-600">{above}</span>
        <span
          aria-label={`Lettre molette ${index + 1}`}
          className="text-2xl font-bold"
          style={{ color: accent }}
        >
          {letter}
        </span>
        <span className="text-[10px] text-slate-600">{below}</span>
      </div>
      <button
        type="button"
        aria-label={`Molette ${index + 1} vers le bas`}
        onClick={() => onChange(cycleLetter(letter, 1))}
        className="text-slate-400 transition hover:text-slate-100"
      >
        ▼
      </button>
    </div>
  )
}
