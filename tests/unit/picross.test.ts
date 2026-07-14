import { describe, expect, it } from 'vitest'
import {
  PICROSS_SOLUTION,
  colClues,
  emptyGrid,
  gridsEqual,
  lineClue,
  rowClues,
} from '@/lib/picross'

describe('picross', () => {
  it('computes consecutive runs as clues', () => {
    expect(lineClue([true, true, true, true, true])).toEqual([5])
    expect(lineClue([true, false, true, false, true])).toEqual([1, 1, 1])
    expect(lineClue([false, false, false, false, false])).toEqual([0])
  })

  it('derives the clues of the E solution', () => {
    expect(rowClues(PICROSS_SOLUTION)).toEqual([[5], [1], [4], [1], [5]])
    expect(colClues(PICROSS_SOLUTION)).toEqual([[5], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1]])
  })

  it('compares grids by value', () => {
    expect(gridsEqual(PICROSS_SOLUTION, PICROSS_SOLUTION)).toBe(true)
    expect(gridsEqual(PICROSS_SOLUTION, emptyGrid(5, 5))).toBe(false)
  })
})
