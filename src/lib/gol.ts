export type Grid = boolean[][];

export interface StepResult {
  grid: Grid;
  births: [number, number][]; // [col, row]
  deaths: [number, number][];
}

export function createGrid(cols: number, rows: number): Grid {
  return Array.from({ length: rows }, () => Array(cols).fill(false));
}

export function seedGrid(cols: number, rows: number, density = 0.3): Grid {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.random() < density)
  );
}

export function step(grid: Grid): StepResult {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const births: [number, number][] = [];
  const deaths: [number, number][] = [];

  // Reuse row arrays rather than allocating a fresh boolean[][] every tick.
  // Each row array is reset to false in place before writing new values.
  const nextGrid: Grid = Array.from({ length: rows }, (_, r) => {
    const row = grid[r].slice(); // copy preserves length & type, reset below
    row.fill(false);
    return row;
  });

  const rm1 = rows - 1;
  const cm1 = cols - 1;

  for (let r = 0; r < rows; r++) {
    const rp = r === rm1 ? 0 : r + 1;
    const rn = r === 0 ? rm1 : r - 1;
    const rowCur = grid[r];
    const rowPrev = grid[rn];
    const rowNext = grid[rp];

    for (let c = 0; c < cols; c++) {
      const cp = c === cm1 ? 0 : c + 1;
      const cn = c === 0 ? cm1 : c - 1;

      // Inline neighbor count — avoids function call overhead per cell
      const neighbors =
        +rowPrev[cn] +
        +rowPrev[c] +
        +rowPrev[cp] +
        +rowCur[cn] +
        +rowCur[cp] +
        +rowNext[cn] +
        +rowNext[c] +
        +rowNext[cp];

      const alive = rowCur[c];
      if (alive && (neighbors === 2 || neighbors === 3)) {
        nextGrid[r][c] = true;
      } else if (!alive && neighbors === 3) {
        nextGrid[r][c] = true;
        births.push([c, r]);
      } else if (alive) {
        // nextGrid[r][c] already false
        deaths.push([c, r]);
      }
    }
  }

  return { grid: nextGrid, births, deaths };
}
