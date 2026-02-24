import { useRef, useEffect, useCallback, useState } from 'react';
import type { Grid } from '../../lib/gol';
import styles from './GameCanvas.module.css';

type Transform = { zoom: number; panX: number; panY: number };

interface Props {
  grid: Grid;
  onCellToggle: (col: number, row: number) => void;
  showGrid: boolean;
  cellSize: number;
  transform: Transform;
  onTransformChange: (t: Transform) => void;
  onPrepend: (leftCols: number, topRows: number) => void;
  running: boolean;
}

function bresenhamCells(
  c0: number,
  r0: number,
  c1: number,
  r1: number
): Array<{ col: number; row: number }> {
  const cells: Array<{ col: number; row: number }> = [];
  const dc = Math.abs(c1 - c0);
  const dr = Math.abs(r1 - r0);
  const sc = c0 < c1 ? 1 : -1;
  const sr = r0 < r1 ? 1 : -1;
  let err = dc - dr;
  let c = c0,
    r = r0;
  for (;;) {
    cells.push({ col: c, row: r });
    if (c === c1 && r === r1) break;
    const e2 = 2 * err;
    if (e2 > -dr) {
      err -= dr;
      c += sc;
    }
    if (e2 < dc) {
      err += dc;
      r += sr;
    }
  }
  return cells;
}

const CELL_COLOR = '#00ff88';
const BG_COLOR = '#0a0a0a';
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 8;

export function GameCanvas({
  grid,
  onCellToggle,
  showGrid,
  cellSize,
  transform,
  onTransformChange,
  onPrepend,
  running,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const isPanningRef = useRef(false);
  const panStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastCellRef = useRef<{ col: number; row: number } | null>(null);
  const visitedCellsRef = useRef<Set<string>>(new Set());
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    startMidX: number;
    startMidY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);
  const [hoveredCell, setHoveredCell] = useState<{ col: number; row: number } | null>(null);

  // Touch gesture state
  const isPinchingRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchStartTimeRef = useRef<number>(0);
  const isTouchDrawingRef = useRef(false);

  const transformRef = useRef<Transform>(transform);

  // Keep ref in sync with prop so external pan (e.g. WASD) is reflected
  // in synchronous reads inside event handlers like getCellFromCoords.
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const applyTransform = useCallback(
    (t: Transform) => {
      const { zoom } = t;
      let { panX, panY } = t;
      // If pan would reveal world coords < 0, grow the grid leftward/upward and
      // shift pan back so existing cells don't visually move.
      // Skip grid expansion during an active pinch — the React state update from
      // onPrepend causes coordinate misalignment and visual jitter at ~60Hz.
      // Grid expansion is deferred until the pinch ends.
      if (!isPinchingRef.current) {
        const growCols = panX > 0 ? Math.ceil(panX / (zoom * cellSize)) : 0;
        const growRows = panY > 0 ? Math.ceil(panY / (zoom * cellSize)) : 0;
        if (growCols > 0 || growRows > 0) {
          panX -= growCols * cellSize * zoom;
          panY -= growRows * cellSize * zoom;
          onPrepend(growCols, growRows);
        }
      }
      const adjusted = { zoom, panX, panY };
      transformRef.current = adjusted;
      onTransformChange(adjusted);
    },
    [onTransformChange, onPrepend, cellSize]
  );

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

  // Non-passive wheel listener — React's synthetic onWheel is passive and
  // can't call preventDefault(), which would allow browser page zoom to fire.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { zoom, panX, panY } = transformRef.current;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const worldX = (cx - panX) / zoom;
      const worldY = (cy - panY) / zoom;
      const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom * factor));
      applyTransform({
        zoom: newZoom,
        panX: cx - worldX * newZoom,
        panY: cy - worldY * newZoom,
      });
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [applyTransform]);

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
    const { zoom, panX, panY } = transform;

    // Reset to identity and fill background in screen space
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, w, h);

    // Apply zoom/pan; all subsequent draws are in world space
    ctx.setTransform(zoom, 0, 0, zoom, panX, panY);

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
      // Draw lines across the full visible viewport extent (not just the game
      // grid bounds) so the grid appears infinite — no visible edge anywhere.
      const startCol = Math.floor(-panX / (zoom * cellSize));
      const endCol = Math.ceil((w - panX) / (zoom * cellSize));
      const startRow = Math.floor(-panY / (zoom * cellSize));
      const endRow = Math.ceil((h - panY) / (zoom * cellSize));
      ctx.beginPath();
      for (let c = startCol; c <= endCol; c++) {
        ctx.moveTo(c * cellSize, startRow * cellSize);
        ctx.lineTo(c * cellSize, endRow * cellSize);
      }
      for (let r = startRow; r <= endRow; r++) {
        ctx.moveTo(startCol * cellSize, r * cellSize);
        ctx.lineTo(endCol * cellSize, r * cellSize);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Hover highlight — only when paused and cursor is over a valid cell
    if (!running && hoveredCell) {
      ctx.fillStyle = 'rgba(200, 200, 200, 0.25)';
      ctx.fillRect(
        hoveredCell.col * cellSize + 0.5,
        hoveredCell.row * cellSize + 0.5,
        cellSize - 1,
        cellSize - 1
      );
    }
  }, [grid, showGrid, cellSize, transform, hoveredCell, running]);

  const getCellFromCoords = useCallback(
    (clientX: number, clientY: number): { col: number; row: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const rows = grid.length;
      const cols = grid[0]?.length ?? 0;
      const { zoom, panX, panY } = transformRef.current;
      const worldX = (clientX - rect.left - panX) / zoom;
      const worldY = (clientY - rect.top - panY) / zoom;
      const col = Math.floor(worldX / cellSize);
      const row = Math.floor(worldY / cellSize);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
      return { col, row };
    },
    [grid, cellSize]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (e.button === 2) {
        isPanningRef.current = true;
        panStartRef.current = { x: e.clientX, y: e.clientY };
        return;
      }
      isDrawingRef.current = true;
      visitedCellsRef.current = new Set();
      const cell = getCellFromCoords(e.clientX, e.clientY);
      if (cell) {
        const key = `${cell.col},${cell.row}`;
        visitedCellsRef.current.add(key);
        lastCellRef.current = cell;
        onCellToggle(cell.col, cell.row);
      }
    },
    [getCellFromCoords, onCellToggle]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isPanningRef.current && panStartRef.current) {
        const { x, y } = panStartRef.current;
        // Incremental pan: apply delta from last position so the prepend
        // adjustment in applyTransform always works from the correct baseline.
        panStartRef.current = { x: e.clientX, y: e.clientY };
        applyTransform({
          ...transformRef.current,
          panX: transformRef.current.panX + (e.clientX - x),
          panY: transformRef.current.panY + (e.clientY - y),
        });
        return;
      }
      if (isDrawingRef.current) {
        const cell = getCellFromCoords(e.clientX, e.clientY);
        if (!cell) return;
        const last = lastCellRef.current;
        const cells = last ? bresenhamCells(last.col, last.row, cell.col, cell.row) : [cell];
        for (const c of cells) {
          const key = `${c.col},${c.row}`;
          if (!visitedCellsRef.current.has(key)) {
            visitedCellsRef.current.add(key);
            onCellToggle(c.col, c.row);
          }
        }
        lastCellRef.current = cell;
      } else {
        // Update hover highlight when paused; clear it when running
        if (running) {
          setHoveredCell(null);
        } else {
          setHoveredCell(getCellFromCoords(e.clientX, e.clientY));
        }
      }
    },
    [getCellFromCoords, onCellToggle, applyTransform, running]
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredCell(null);
  }, []);

  const handleMouseUp = useCallback(() => {
    isDrawingRef.current = false;
    isPanningRef.current = false;
    panStartRef.current = null;
    lastCellRef.current = null;
    visitedCellsRef.current = new Set();
  }, []);

  const handleContextMenu = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    e.preventDefault();
    if (e.touches.length === 2) {
      isPinchingRef.current = true;
      isTouchDrawingRef.current = false;
      touchStartRef.current = null;
      panStartRef.current = null;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const { zoom, panX, panY } = transformRef.current;
      pinchRef.current = {
        startDist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
        startZoom: zoom,
        startMidX: (t1.clientX + t2.clientX) / 2 - rect.left,
        startMidY: (t1.clientY + t2.clientY) / 2 - rect.top,
        startPanX: panX,
        startPanY: panY,
      };
      return;
    }
    // Single finger: record start position and time; do NOT toggle yet.
    // Intent (tap vs drag-draw) is resolved in touchmove / touchend.
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    touchStartTimeRef.current = Date.now();
    isTouchDrawingRef.current = false;
    visitedCellsRef.current = new Set();
    lastCellRef.current = null;
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 2 && pinchRef.current) {
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const { startDist, startZoom, startMidX, startMidY, startPanX, startPanY } =
          pinchRef.current;
        const newDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
        const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, (startZoom * newDist) / startDist));
        const midX = (t1.clientX + t2.clientX) / 2 - rect.left;
        const midY = (t1.clientY + t2.clientY) / 2 - rect.top;
        // Keep world point under initial midpoint fixed, track midpoint movement for pan
        const worldMidX = (startMidX - startPanX) / startZoom;
        const worldMidY = (startMidY - startPanY) / startZoom;
        applyTransform({
          zoom: newZoom,
          panX: midX - worldMidX * newZoom,
          panY: midY - worldMidY * newZoom,
        });
        return;
      }
      // Single finger: detect tap vs drag-draw.
      // Two-finger pan is handled above via midpoint tracking in the pinch path.
      if (!touchStartRef.current) return;
      const touch = e.touches[0];
      if (isTouchDrawingRef.current) {
        // Continue painting cells along the drag path.
        const cell = getCellFromCoords(touch.clientX, touch.clientY);
        if (!cell) return;
        const last = lastCellRef.current;
        const cells = last ? bresenhamCells(last.col, last.row, cell.col, cell.row) : [cell];
        for (const c of cells) {
          const key = `${c.col},${c.row}`;
          if (!visitedCellsRef.current.has(key)) {
            visitedCellsRef.current.add(key);
            onCellToggle(c.col, c.row);
          }
        }
        lastCellRef.current = cell;
      } else {
        // Not yet drawing — check if finger has moved enough to start.
        // 20px threshold absorbs iOS Chrome touch jitter on stationary presses.
        const dx = touch.clientX - touchStartRef.current.x;
        const dy = touch.clientY - touchStartRef.current.y;
        if (Math.hypot(dx, dy) > 20) {
          isTouchDrawingRef.current = true;
          // Paint the cell at the original touch point (start of the stroke).
          const startCell = getCellFromCoords(touchStartRef.current.x, touchStartRef.current.y);
          if (startCell) {
            const key = `${startCell.col},${startCell.row}`;
            visitedCellsRef.current.add(key);
            onCellToggle(startCell.col, startCell.row);
            lastCellRef.current = startCell;
          }
          // Paint from start to current position.
          const cell = getCellFromCoords(touch.clientX, touch.clientY);
          if (cell && lastCellRef.current) {
            const { col: c0, row: r0 } = lastCellRef.current;
            for (const c of bresenhamCells(c0, r0, cell.col, cell.row)) {
              const key = `${c.col},${c.row}`;
              if (!visitedCellsRef.current.has(key)) {
                visitedCellsRef.current.add(key);
                onCellToggle(c.col, c.row);
              }
            }
            lastCellRef.current = cell;
          }
        }
      }
    },
    [applyTransform, getCellFromCoords, onCellToggle]
  );

  const handleTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (e.touches.length === 0) {
        // All fingers lifted
        const wasPinching = isPinchingRef.current;
        isPinchingRef.current = false;
        pinchRef.current = null;
        if (wasPinching) {
          // Flush: trigger grid expansion now that the pinch gesture is complete
          applyTransform(transformRef.current);
        } else if (touchStartRef.current && !isTouchDrawingRef.current) {
          // Tap: finger never crossed the draw threshold — toggle the cell.
          const cell = getCellFromCoords(touchStartRef.current.x, touchStartRef.current.y);
          if (cell) onCellToggle(cell.col, cell.row);
        }
        touchStartRef.current = null;
        isTouchDrawingRef.current = false;
        visitedCellsRef.current = new Set();
        lastCellRef.current = null;
      } else if (e.touches.length < 2) {
        // Dropped from 2→1 finger: end pinch but don't start drawing.
        isPinchingRef.current = false;
        pinchRef.current = null;
        applyTransform(transformRef.current); // flush deferred grid expansion
        touchStartRef.current = null;
        isTouchDrawingRef.current = false;
      }
    },
    [applyTransform, getCellFromCoords, onCellToggle]
  );

  // Keep stable refs to touch handlers so the addEventListener effect below
  // only runs once (on mount/unmount) while always calling the latest handler.
  const touchStartRef_ = useRef(handleTouchStart);
  const touchMoveRef_ = useRef(handleTouchMove);
  const touchEndRef_ = useRef(handleTouchEnd);
  useEffect(() => {
    touchStartRef_.current = handleTouchStart;
  }, [handleTouchStart]);
  useEffect(() => {
    touchMoveRef_.current = handleTouchMove;
  }, [handleTouchMove]);
  useEffect(() => {
    touchEndRef_.current = handleTouchEnd;
  }, [handleTouchEnd]);

  // Register touch listeners as non-passive so e.preventDefault() works.
  // React registers synthetic touch events as passive at the root, which makes
  // e.preventDefault() a no-op — identical to the existing wheel workaround.
  // Non-passive listeners on the canvas element suppress iOS Chrome's synthetic
  // mousedown events that would otherwise cause a double-toggle on single tap.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onStart = (e: TouchEvent) => touchStartRef_.current(e);
    const onMove = (e: TouchEvent) => touchMoveRef_.current(e);
    const onEnd = (e: TouchEvent) => touchEndRef_.current(e);
    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onEnd, { passive: false });
    canvas.addEventListener('touchcancel', onEnd, { passive: false });
    return () => {
      canvas.removeEventListener('touchstart', onStart);
      canvas.removeEventListener('touchmove', onMove);
      canvas.removeEventListener('touchend', onEnd);
      canvas.removeEventListener('touchcancel', onEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onContextMenu={handleContextMenu}
    />
  );
}
