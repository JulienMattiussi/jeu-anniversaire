export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export const SECRET = ['C', 'A', 'D', 'E', 'A', 'U'] as const

export const WHEEL_COUNT = SECRET.length

export function cycleLetter(letter: string, direction: 1 | -1): string {
  const index = ALPHABET.indexOf(letter)
  const base = index < 0 ? 0 : index
  const next = (base + direction + ALPHABET.length) % ALPHABET.length
  return ALPHABET[next]!
}

export function isSolved(current: readonly string[]): boolean {
  return current.length === SECRET.length && current.every((letter, i) => letter === SECRET[i])
}
