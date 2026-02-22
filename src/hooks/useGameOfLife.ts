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

  // Expand grid when dimensions grow; never shrink or reset existing cells
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: expand-only grid sync
    setGrid((prev) => {
      const currentRows = prev.length;
      const currentCols = prev[0]?.length ?? 0;
      if (cols <= currentCols && rows <= currentRows) return prev;
      const newCols = Math.max(cols, currentCols);
      const newRows = Math.max(rows, currentRows);
      const expanded = prev.map((row) =>
        newCols > currentCols ? [...row, ...Array<boolean>(newCols - currentCols).fill(false)] : row
      );
      while (expanded.length < newRows) {
        expanded.push(Array<boolean>(newCols).fill(false));
      }
      return expanded;
    });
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

  return { grid, tick, seed, clear, toggleCell, prependCells };
}
