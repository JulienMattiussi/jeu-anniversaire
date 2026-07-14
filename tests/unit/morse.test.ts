import { describe, expect, it } from 'vitest'
import { MORSE, normalizeLetter, toMorse } from '@/lib/morse'

describe('morse', () => {
  it('maps every letter of the alphabet', () => {
    expect(Object.keys(MORSE)).toHaveLength(26)
    expect(MORSE.M).toBe('--')
    expect(MORSE.E).toBe('.')
  })

  it('normalizes accents and drops non-letters', () => {
    expect(normalizeLetter('é')).toBe('E')
    expect(normalizeLetter('Amitié')).toBe('AMITIE')
    expect(normalizeLetter('a1 b!')).toBe('AB')
  })

  it('encodes a word into per-letter codes', () => {
    expect(toMorse('amitié')).toEqual(['.-', '--', '..', '-', '..', '.'])
  })
})
