import type { CSSProperties, ReactNode } from 'react'
import Emblem from '@/Emblem'

interface EncartProps {
  title: string
  accent: string
  letter: string
  solved: boolean
  tilt?: string
  children: ReactNode
}

export default function Encart({ title, accent, letter, solved, tilt, children }: EncartProps) {
  return (
    <section className="jm-encart w-full p-4" style={tilt ? { transform: tilt } : undefined}>
      <div className="jm-parchment-bg" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-3">
        <header className="flex items-center justify-between">
        <h2 className="jm-title flex items-center gap-2 text-amber-950">
          <span className="jm-seal" style={{ '--seal': accent } as CSSProperties}>
            <Emblem className="jm-seal-emblem" />
          </span>
          {title}
        </h2>
        {solved ? (
          <span
            className="jm-seal jm-stamp"
            style={{ '--seal': accent } as CSSProperties}
            aria-label={`Lettre revelee ${letter}`}
          >
            <span className="jm-seal-num jm-seal-letter">{letter}</span>
          </span>
        ) : (
          <span
            aria-label="Lettre a decouvrir"
            className="inline-block h-8 w-8 rounded-full border-2 border-dashed border-amber-900/40"
          />
        )}
        </header>
        {children}
      </div>
      {solved && (
        <div className="jm-check" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            <path className="jm-check-path" pathLength={1} d="M9 54 Q20 64 38 84 Q46 68 93 15" />
          </svg>
        </div>
      )}
    </section>
  )
}
