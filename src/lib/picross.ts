export const PICROSS_SOLUTION: boolean[][] = [
  [true, true, true, true, true],
  [true, false, false, false, false],
  [true, true, true, true, false],
  [true, false, false, false, false],
  [true, true, true, true, true],
]

export function lineClue(cells: boolean[]): number[] {
  const groups: number[] = []
  let run = 0
  for (const filled of cells) {
    if (filled) {
      run += 1
    } else if (run > 0) {
      groups.push(run)
      run = 0
    }
  }
  if (run > 0) groups.push(run)
  return groups.length > 0 ? groups : [0]
}

export function rowClues(grid: boolean[][]): number[][] {
  return grid.map((row) => lineClue(row))
}

export function colClues(grid: boolean[][]): number[][] {
  const size = grid[0]?.length ?? 0
  const clues: number[][] = []
  for (let c = 0; c < size; c++) {
    clues.push(lineClue(grid.map((row) => row[c] ?? false)))
  }
  return clues
}

export function gridsEqual(a: boolean[][], b: boolean[][]): boolean {
  return (
    a.length === b.length &&
    a.every((row, r) => row.length === b[r]!.length && row.every((cell, c) => cell === b[r]![c]))
  )
}

export function emptyGrid(rows: number, cols: number): boolean[][] {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => false))
}
