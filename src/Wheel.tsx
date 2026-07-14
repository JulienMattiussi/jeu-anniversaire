import { useState } from 'react'
import { cycleLetter } from '@/lib/secret'

interface WheelProps {
  index: number
  letter: string
  onChange: (letter: string) => void
}

export default function Wheel({ index, letter, onChange }: WheelProps) {
  const [roll, setRoll] = useState({ dir: 1, tick: 0 })

  const left1 = cycleLetter(letter, -1)
  const left2 = cycleLetter(left1, -1)
  const right1 = cycleLetter(letter, 1)
  const right2 = cycleLetter(right1, 1)

  function spin(direction: 1 | -1) {
    setRoll((prev) => ({ dir: direction, tick: prev.tick + 1 }))
    onChange(cycleLetter(letter, direction))
  }

  return (
    <div
      className="jm-ring relative h-12 w-44 select-none overflow-hidden first:rounded-t-md last:rounded-b-md"
      onWheel={(e) => spin(e.deltaY > 0 ? 1 : -1)}
    >
      <div
        key={roll.tick}
        className={`jm-ring-face pointer-events-none absolute inset-0 flex items-center justify-center gap-1 ${
          roll.dir === 1 ? 'jm-roll-next' : 'jm-roll-prev'
        }`}
      >
        <span className="w-6 text-center text-xs font-semibold text-black/25">{left2}</span>
        <span className="w-7 text-center text-lg font-bold text-black/45">{left1}</span>
        <span
          aria-label={`Lettre molette ${index + 1}`}
          className="jm-ring-current z-10 w-9 text-center text-3xl font-black"
        >
          {letter}
        </span>
        <span className="w-7 text-center text-lg font-bold text-black/45">{right1}</span>
        <span className="w-6 text-center text-xs font-semibold text-black/25">{right2}</span>
      </div>

      <div className="jm-ring-shade pointer-events-none absolute inset-0" />

      <button
        type="button"
        aria-label={`Molette ${index + 1} vers le haut`}
        onClick={() => spin(-1)}
        className="jm-ring-grip absolute inset-y-0 left-0 w-1/2"
      />
      <button
        type="button"
        aria-label={`Molette ${index + 1} vers le bas`}
        onClick={() => spin(1)}
        className="jm-ring-grip absolute inset-y-0 right-0 w-1/2"
      />
    </div>
  )
}
