import { describe, expect, it } from 'vitest'
import { ALPHABET, SECRET, WHEEL_COUNT, cycleLetter, isSolved } from '@/lib/secret'

describe('secret', () => {
  it('exposes a five-letter secret drawn from the alphabet', () => {
    expect(WHEEL_COUNT).toBe(5)
    expect(SECRET).toHaveLength(5)
    for (const letter of SECRET) {
      expect(ALPHABET).toContain(letter)
    }
  })

  it('cycles forward and wraps at the end', () => {
    expect(cycleLetter('A', 1)).toBe('B')
    expect(cycleLetter('Z', 1)).toBe('A')
  })

  it('cycles backward and wraps at the start', () => {
    expect(cycleLetter('B', -1)).toBe('A')
    expect(cycleLetter('A', -1)).toBe('Z')
  })

  it('falls back to A for an unknown letter', () => {
    expect(cycleLetter('?', 1)).toBe('B')
  })

  it('detects only the exact secret combination', () => {
    expect(isSolved([...SECRET])).toBe(true)
    expect(isSolved(Array.from({ length: WHEEL_COUNT }, () => 'A'))).toBe(false)
    expect(isSolved(['C', 'A', 'D'])).toBe(false)
  })
})
