import Wheel from '@/Wheel'
import Emblem from '@/Emblem'

interface CryptexProps {
  combination: string[]
  accents: string[]
  solved: boolean
  onChangeWheel: (index: number, letter: string) => void
}

export default function Cryptex({ combination, accents, solved, onChangeWheel }: CryptexProps) {
  return (
    <div className="jm-pop flex flex-col items-center">
      <div className="jm-cryptex" data-solved={solved}>
        <div className="jm-cryptex-cap jm-cryptex-cap-top" />
        <div className="jm-cryptex-core">
          <div className="jm-cryptex-rail jm-cryptex-rail-left">
            {accents.map((accent, i) => (
              <span
                key={i}
                className="jm-rail-dot"
                style={{
                  top: `${((i + 0.5) / accents.length) * 100}%`,
                  backgroundColor: accent,
                  boxShadow: `0 0 6px ${accent}`,
                }}
              />
            ))}
          </div>
          <div className="jm-cryptex-rings">
            {combination.map((letter, i) => (
              <Wheel key={i} index={i} letter={letter} onChange={(next) => onChangeWheel(i, next)} />
            ))}
          </div>
          <div className="jm-cryptex-rail jm-cryptex-rail-right">
            {accents.map((accent, i) => (
              <span
                key={i}
                className="jm-rail-dot"
                style={{
                  top: `${((i + 0.5) / accents.length) * 100}%`,
                  backgroundColor: accent,
                  boxShadow: `0 0 6px ${accent}`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="jm-cryptex-cap jm-cryptex-cap-bottom" />
        <div className="jm-compartment" data-open={solved}>
          <div className="jm-compartment-glow" />
          <div
            className="jm-compartment-lid"
            role="img"
            aria-label={solved ? 'Compartiment ouvert' : 'Compartiment ferme'}
          >
            <Emblem className="jm-lid-emblem" />
          </div>
        </div>
      </div>
    </div>
  )
}
