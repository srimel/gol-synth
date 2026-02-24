import { useState, useCallback, useEffect, useRef } from 'react';
import type { Grid, StepResult } from '../lib/gol';
import { createGrid, seedGrid, step } from '../lib/gol';

export function useGameOfLife(initialCols: number, initialRows: number) {
  const [grid, setGrid] = useState<Grid>(() => createGrid(initialCols, initialRows));
  const gridRef = useRef(grid);
  // Snapshot of the last seeded grid — reset() restores to this state
  const seedSnapshotRef = useRef<Grid>(grid);

  // Update ref when grid changes
  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);

  const tick = useCallback((): StepResult => {
    const result = step(gridRef.current);
    setGrid(result.grid);
    return result;
  }, []);

  const seed = useCallback(() => {
    setGrid((prev) => {
      const next = seedGrid(prev[0]?.length ?? 1, prev.length);
      seedSnapshotRef.current = next;
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setGrid(seedSnapshotRef.current.map((r) => [...r]));
  }, []);

  const clear = useCallback(() => {
    setGrid((prev) => createGrid(prev[0]?.length ?? 1, prev.length));
  }, []);

  const toggleCell = useCallback((col: number, row: number) => {
    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      if (next[row]) next[row][col] = !next[row][col];
      return next;
    });
  }, []);

  // Prepend dead columns to the left and/or dead rows to the top of the grid,
  // preserving all existing cell state. Called when pan reveals negative world coords.
  const prependCells = useCallback((leftCols: number, topRows: number) => {
    if (leftCols === 0 && topRows === 0) return;
    setGrid((prev) => {
      const currentCols = prev[0]?.length ?? 0;
      const newCols = currentCols + leftCols;
      const withCols = leftCols > 0
        ? prev.map((row) => [...Array<boolean>(leftCols).fill(false), ...row])
        : prev;
      if (topRows > 0) {
        const emptyRows = Array.from({ length: topRows }, () => Array<boolean>(newCols).fill(false));
        return [...emptyRows, ...withCols];
      }
      return withCols;
    });
  }, []);

  // Expand grid rightward/downward to at least newCols×newRows. No-op if already large enough.
  // Call this directly instead of updating cols/rows state to avoid a two-render cascade.
  const expandGrid = useCallback((newCols: number, newRows: number) => {
    setGrid((prev) => {
      const currentRows = prev.length;
      const currentCols = prev[0]?.length ?? 0;
      if (newCols <= currentCols && newRows <= currentRows) return prev;
      const expandedCols = Math.max(newCols, currentCols);
      const expandedRows = Math.max(newRows, currentRows);
      const expanded = prev.map((row) =>
        expandedCols > currentCols ? [...row, ...Array<boolean>(expandedCols - currentCols).fill(false)] : row
      );
      while (expanded.length < expandedRows) {
        expanded.push(Array<boolean>(expandedCols).fill(false));
      }
      return expanded;
    });
  }, []);

  return { grid, tick, seed, reset, clear, toggleCell, prependCells, expandGrid };
}
