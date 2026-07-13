import { useMemo } from 'react'
import { SECRET } from '@/lib/secret'

const COLORS = ['#38bdf8', '#f59e0b', '#f43f5e', '#22c55e', '#a855f7', '#eab308']

interface EndingProps {
  onReplay: () => void
}

export default function Ending({ onReplay }: EndingProps) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i % 20) * 0.15}s`,
        duration: `${2.4 + (i % 5) * 0.6}s`,
        color: COLORS[i % COLORS.length]!,
      })),
    [],
  )

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {confetti.map((c, i) => (
          <span
            key={i}
            className="jm-confetti absolute top-0 h-3 w-2 rounded-sm"
            style={{
              left: c.left,
              backgroundColor: c.color,
              animationDelay: c.delay,
              animationDuration: c.duration,
            }}
          />
        ))}
      </div>
      <div className="jm-pop z-10 flex flex-col items-center gap-6 text-center">
        <p className="font-mono text-4xl font-bold tracking-[0.3em] text-emerald-300">
          {SECRET.join('')}
        </p>
        <h1 className="text-5xl font-black text-white sm:text-6xl">Merci !</h1>
        <p className="max-w-md text-slate-300">
          Cryptex ouvert. Les six molettes affichent la bonne combinaison, le cadeau est a toi.
        </p>
        <button
          type="button"
          onClick={onReplay}
          className="rounded-full bg-emerald-500 px-6 py-2 font-semibold text-emerald-950 transition hover:bg-emerald-400"
        >
          Rejouer
        </button>
      </div>
    </div>
  )
}
