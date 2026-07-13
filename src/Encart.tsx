import type { ReactNode } from 'react'

interface EncartProps {
  index: number
  title: string
  accent: string
  letter: string
  solved: boolean
  children: ReactNode
}

export default function Encart({ index, title, accent, letter, solved, children }: EncartProps) {
  return (
    <section
      className={`flex w-full flex-col gap-3 rounded-xl border bg-slate-900/70 p-4 transition ${
        solved ? 'border-emerald-500/70' : 'border-slate-700'
      }`}
    >
      <header className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-slate-950"
            style={{ backgroundColor: accent }}
          >
            {index + 1}
          </span>
          {title}
        </h2>
        <span
          aria-label={solved ? `Lettre revelee ${letter}` : 'Lettre a decouvrir'}
          className={`flex h-8 w-8 items-center justify-center rounded-md border font-mono text-lg font-bold ${
            solved ? 'border-emerald-400 text-emerald-300' : 'border-slate-600 text-slate-600'
          }`}
        >
          {solved ? letter : '?'}
        </span>
      </header>
      {children}
    </section>
  )
}
