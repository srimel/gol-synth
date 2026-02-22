import { useRef, useEffect, useCallback } from 'react';
import type { Grid } from '../../lib/gol';
import styles from './GameCanvas.module.css';

interface Props {
  grid: Grid;
  onCellToggle: (col: number, row: number) => void;
  showGrid: boolean;
  cellSize: number;
}

const CELL_COLOR = '#00ff88';
const BG_COLOR = '#0a0a0a';

export function GameCanvas({ grid, onCellToggle, showGrid, cellSize }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  // Resize canvas to fill viewport
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  // Draw grid every time it changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rows = grid.length;
    const cols = grid[0]?.length ?? 0;
    if (rows === 0 || cols === 0) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, w, h);

    // Batch all alive cells into a single path → one GPU fill call instead of
    // one fillRect per cell. Significant speedup at large grid sizes.
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const y = r * cellSize + 0.5;
      for (let c = 0; c < cols; c++) {
        if (grid[r][c]) {
          ctx.rect(c * cellSize + 0.5, y, cellSize - 1, cellSize - 1);
        }
      }
    }
    ctx.fillStyle = CELL_COLOR;
    ctx.fill();

    if (showGrid) {
      ctx.beginPath();
      for (let c = 1; c < cols; c++) {
        ctx.moveTo(c * cellSize, 0);
        ctx.lineTo(c * cellSize, rows * cellSize);
      }
      for (let r = 1; r < rows; r++) {
        ctx.moveTo(0, r * cellSize);
        ctx.lineTo(cols * cellSize, r * cellSize);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }, [grid, showGrid, cellSize]);

  const getCellFromCoords = useCallback(
    (clientX: number, clientY: number): { col: number; row: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const rows = grid.length;
      const cols = grid[0]?.length ?? 0;
      const col = Math.floor((clientX - rect.left) / cellSize);
      const row = Math.floor((clientY - rect.top) / cellSize);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
      return { col, row };
    },
    [grid, cellSize]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      isDrawingRef.current = true;
      const cell = getCellFromCoords(e.clientX, e.clientY);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromCoords, onCellToggle]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current) return;
      const cell = getCellFromCoords(e.clientX, e.clientY);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromCoords, onCellToggle]
  );

  const handleMouseUp = useCallback(() => {
    isDrawingRef.current = false;
  }, []);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLCanvasElement>) => {
      e.preventDefault(); // prevent scroll/zoom during drawing
      isDrawingRef.current = true;
      const touch = e.touches[0];
      const cell = getCellFromCoords(touch.clientX, touch.clientY);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromCoords, onCellToggle]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLCanvasElement>) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      const touch = e.touches[0];
      const cell = getCellFromCoords(touch.clientX, touch.clientY);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromCoords, onCellToggle]
  );

  const handleTouchEnd = useCallback(() => {
    isDrawingRef.current = false;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    />
  );
}
