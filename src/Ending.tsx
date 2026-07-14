import { useMemo } from 'react'

const COLORS = ['#38bdf8', '#f59e0b', '#f43f5e', '#22c55e', '#a855f7', '#eab308']

interface EndingProps {
  onReplay: () => void
}

export default function Ending({ onReplay }: EndingProps) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i % 24) * 0.14}s`,
        duration: `${2.4 + (i % 5) * 0.6}s`,
        color: COLORS[i % COLORS.length]!,
      })),
    [],
  )

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4">
      <div className="jm-ending-veil absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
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

      <div className="jm-encart jm-ending-scroll relative z-10 w-[min(90vw,26rem)] p-2">
        <div className="jm-parchment-bg" aria-hidden="true" />
        <div className="jm-scroll-text relative z-10 px-8 py-12 text-center text-amber-950">
          <p className="jm-cloister text-5xl leading-tight">Merci à vous.</p>
          <p className="mt-4 text-2xl italic">Je vous adore trop.</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onReplay}
        className="jm-cloister jm-ending-replay relative z-10 mt-8 rounded-full bg-amber-800 px-6 py-2 text-xl text-amber-50 ring-1 ring-amber-950/40 transition hover:bg-amber-700"
      >
        Rejouer
      </button>
    </div>
  )
}
