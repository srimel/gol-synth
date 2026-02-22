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
  const nextGrid: Grid = createGrid(cols, rows);
  const births: [number, number][] = [];
  const deaths: [number, number][] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const alive = grid[r][c];
      const neighbors = countNeighbors(grid, r, c, rows, cols);

      if (alive && (neighbors === 2 || neighbors === 3)) {
        nextGrid[r][c] = true;
      } else if (!alive && neighbors === 3) {
        nextGrid[r][c] = true;
        births.push([c, r]);
      } else if (alive) {
        nextGrid[r][c] = false;
        deaths.push([c, r]);
      }
    }
  }

  return { grid: nextGrid, births, deaths };
}

function countNeighbors(
  grid: Grid,
  r: number,
  c: number,
  rows: number,
  cols: number
): number {
  let count = 0;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = (r + dr + rows) % rows;
      const nc = (c + dc + cols) % cols;
      if (grid[nr][nc]) count++;
    }
  }
  return count;
}
