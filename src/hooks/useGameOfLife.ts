import { useState, useCallback, useEffect, useRef } from 'react';
import type { Grid, StepResult } from '../lib/gol';
import { createGrid, seedGrid, step } from '../lib/gol';

export function useGameOfLife(cols: number, rows: number) {
  const [grid, setGrid] = useState<Grid>(() => createGrid(cols, rows));
  const gridRef = useRef(grid);

  // Update ref when grid changes
  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);

  // Reset grid when dimensions change
  useEffect(() => {
    setGrid(createGrid(cols, rows));
  }, [cols, rows]);

  const tick = useCallback((): StepResult => {
    const result = step(gridRef.current);
    setGrid(result.grid);
    return result;
  }, []);

  const seed = useCallback(() => {
    setGrid(seedGrid(cols, rows));
  }, [cols, rows]);

  const clear = useCallback(() => {
    setGrid(createGrid(cols, rows));
  }, [cols, rows]);

  const toggleCell = useCallback((col: number, row: number) => {
    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      if (next[row]) next[row][col] = !next[row][col];
      return next;
    });
  }, []);

  return { grid, tick, seed, clear, toggleCell };
}
