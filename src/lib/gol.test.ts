import { describe, it, expect } from 'vitest';
import { createGrid, seedGrid, step } from './gol';

describe('createGrid', () => {
  it('produces correct dimensions', () => {
    const g = createGrid(5, 3);
    expect(g.length).toBe(3);
    expect(g[0].length).toBe(5);
  });

  it('initializes all cells to false', () => {
    const g = createGrid(4, 4);
    expect(g.every((row) => row.every((cell) => cell === false))).toBe(true);
  });
});

describe('seedGrid', () => {
  it('produces correct dimensions', () => {
    const g = seedGrid(6, 4);
    expect(g.length).toBe(4);
    expect(g[0].length).toBe(6);
  });

  it('contains only boolean values', () => {
    const g = seedGrid(10, 10);
    expect(g.every((row) => row.every((c) => typeof c === 'boolean'))).toBe(true);
  });

  it('density=0 yields all dead cells', () => {
    const g = seedGrid(10, 10, 0);
    expect(g.every((row) => row.every((c) => c === false))).toBe(true);
  });

  it('density=1 yields all live cells', () => {
    const g = seedGrid(10, 10, 1);
    expect(g.every((row) => row.every((c) => c === true))).toBe(true);
  });
});

// Helper: build a grid from a 2-D array of 0/1
function gridFrom(pattern: number[][]): boolean[][] {
  return pattern.map((row) => row.map(Boolean));
}

describe('step — GOL rules', () => {
  it('underpopulation: live cell with <2 neighbors dies', () => {
    // Single live cell in a 3×3 grid — 0 neighbors
    const g = gridFrom([
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ]);
    const { grid, deaths } = step(g);
    expect(grid[1][1]).toBe(false);
    expect(deaths).toContainEqual([1, 1]);
  });

  it('survival: live cell with 2 neighbors survives', () => {
    // Blinker (horizontal) — center cell has 2 neighbors
    const g = gridFrom([
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
    const { grid } = step(g);
    // Center cell (col 2, row 2) survives; ends become live in col 2 rows 1 & 3
    expect(grid[2][2]).toBe(true);
  });

  it('survival: live cell with 3 neighbors survives', () => {
    // Block (2×2 still life) — each cell has exactly 3 live neighbors
    const g = gridFrom([
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ]);
    const { grid, births, deaths } = step(g);
    expect(grid[1][1]).toBe(true);
    expect(grid[1][2]).toBe(true);
    expect(grid[2][1]).toBe(true);
    expect(grid[2][2]).toBe(true);
    expect(births.length).toBe(0);
    expect(deaths.length).toBe(0);
  });

  it('overpopulation: live cell with >3 neighbors dies', () => {
    // Center surrounded by 4+ neighbors
    const g = gridFrom([
      [0, 1, 0],
      [1, 1, 1],
      [0, 1, 0],
    ]);
    const { grid, deaths } = step(g);
    // Center (col 1, row 1) has 4 neighbors — dies
    expect(grid[1][1]).toBe(false);
    expect(deaths).toContainEqual([1, 1]);
  });

  it('reproduction: dead cell with exactly 3 neighbors becomes alive', () => {
    // Blinker step: vertical → horizontal
    const g = gridFrom([
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ]);
    const { grid, births } = step(g);
    // col 0 row 1 and col 2 row 1 should be born
    expect(grid[1][0]).toBe(true);
    expect(grid[1][2]).toBe(true);
    expect(births).toContainEqual([0, 1]);
    expect(births).toContainEqual([2, 1]);
  });

  it('block is a still life (no births or deaths)', () => {
    const g = gridFrom([
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ]);
    const { births, deaths } = step(g);
    expect(births.length).toBe(0);
    expect(deaths.length).toBe(0);
  });

  it('blinker oscillates back to original after two steps', () => {
    const initial = gridFrom([
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
    const { grid: step1 } = step(initial);
    const { grid: step2 } = step(step1);
    expect(step2).toEqual(initial);
  });

  it('births are reported as [col, row] pairs', () => {
    // Single birth: dead cell at col=1,row=1 with 3 live neighbors above
    const g = gridFrom([
      [1, 1, 1],
      [0, 0, 0],
      [0, 0, 0],
    ]);
    const { births } = step(g);
    expect(births).toContainEqual([1, 1]);
  });

  it('deaths are reported as [col, row] pairs', () => {
    // Single live cell, no neighbors — dies
    const g = gridFrom([
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ]);
    const { deaths } = step(g);
    expect(deaths).toContainEqual([1, 1]);
  });
});
