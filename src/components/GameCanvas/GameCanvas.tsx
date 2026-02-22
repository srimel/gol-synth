import { useRef, useEffect, useCallback } from 'react';
import type { Grid } from '../../lib/gol';
import styles from './GameCanvas.module.css';

interface Props {
  grid: Grid;
  onCellToggle: (col: number, row: number) => void;
  births?: [number, number][];
  deaths?: [number, number][];
}

const CELL_COLOR = '#00ff88';
const BG_COLOR = '#0a0a0a';
const BIRTH_FLASH_COLOR = 'rgba(255, 255, 255, 0.85)';
const DEATH_FLASH_COLOR = 'rgba(255, 50, 50, 0.7)';

export function GameCanvas({ grid, onCellToggle, births = [], deaths = [] }: Props) {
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

    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;

    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = CELL_COLOR;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c]) {
          ctx.fillRect(
            c * cellW + 0.5,
            r * cellH + 0.5,
            cellW - 1,
            cellH - 1
          );
        }
      }
    }

    // Flash overlay — births (white pop) and deaths (red) for this tick
    ctx.fillStyle = BIRTH_FLASH_COLOR;
    for (const [c, r] of births) {
      ctx.fillRect(c * cellW + 0.5, r * cellH + 0.5, cellW - 1, cellH - 1);
    }

    ctx.fillStyle = DEATH_FLASH_COLOR;
    for (const [c, r] of deaths) {
      ctx.fillRect(c * cellW + 0.5, r * cellH + 0.5, cellW - 1, cellH - 1);
    }
  }, [grid, births, deaths]);

  const getCellFromEvent = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>): { col: number; row: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const rows = grid.length;
      const cols = grid[0]?.length ?? 0;
      const col = Math.floor(((e.clientX - rect.left) / rect.width) * cols);
      const row = Math.floor(((e.clientY - rect.top) / rect.height) * rows);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
      return { col, row };
    },
    [grid]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      isDrawingRef.current = true;
      const cell = getCellFromEvent(e);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromEvent, onCellToggle]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current) return;
      const cell = getCellFromEvent(e);
      if (cell) onCellToggle(cell.col, cell.row);
    },
    [getCellFromEvent, onCellToggle]
  );

  const handleMouseUp = useCallback(() => {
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
    />
  );
}
