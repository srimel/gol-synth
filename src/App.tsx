import { useState, useCallback, useRef, useEffect } from 'react';
import { GameCanvas } from './components/GameCanvas/GameCanvas';
import { Controls } from './components/Controls/Controls';
import { useGameOfLife } from './hooks/useGameOfLife';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useAnimationLoop } from './hooks/useAnimationLoop';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { CELL_SIZE } from './hooks/useGridDimensions';
import styles from './App.module.css';

type Transform = { zoom: number; panX: number; panY: number };

const DEFAULT_SPEED = 5; // ticks per second

const DEFAULT_VOLUME = 80; // 0-100 slider value

function volumeToDb(v: number): number {
  // 0 → -40 dB, 100 → 0 dB
  return (v / 100) * 40 - 40;
}

export default function App() {
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [transform, setTransform] = useState<Transform>({ zoom: 1, panX: 0, panY: 0 });
  const transformRef = useRef<Transform>({ zoom: 1, panX: 0, panY: 0 });

  const [cols, setCols] = useState(() => Math.ceil(window.innerWidth / CELL_SIZE));
  const [rows, setRows] = useState(() => Math.ceil(window.innerHeight / CELL_SIZE));

  useEffect(() => {
    const update = () => {
      const { zoom, panX, panY } = transformRef.current;
      // Account for pan: the visible right/bottom world edge extends further when
      // panX/panY are negative (user has scrolled right/down).
      const neededCols = Math.ceil((window.innerWidth - panX) / (zoom * CELL_SIZE));
      const neededRows = Math.ceil((window.innerHeight - panY) / (zoom * CELL_SIZE));
      setCols((prev) => Math.max(prev, neededCols));
      setRows((prev) => Math.max(prev, neededRows));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [transform.zoom, transform.panX, transform.panY]);

  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const { grid, tick, seed, clear, toggleCell, prependCells } = useGameOfLife(cols, rows);
  const { initialize, playEvents, setVolume: setEngineVolume, setMuted: setEngineMuted } = useAudioEngine(cols, rows);

  const applyTransform = useCallback((t: Transform) => {
    transformRef.current = t;
    setTransform(t);
  }, []);

  const handlePan = useCallback((dx: number, dy: number) => {
    const { zoom, panX: curPanX, panY: curPanY } = transformRef.current;
    let panX = curPanX + dx;
    let panY = curPanY + dy;
    // Same prepend logic as GameCanvas.applyTransform so WASD pan also grows
    // the grid when it would reveal negative world coords.
    const growCols = panX > 0 ? Math.ceil(panX / (zoom * CELL_SIZE)) : 0;
    const growRows = panY > 0 ? Math.ceil(panY / (zoom * CELL_SIZE)) : 0;
    if (growCols > 0 || growRows > 0) {
      panX -= growCols * CELL_SIZE * zoom;
      panY -= growRows * CELL_SIZE * zoom;
      prependCells(growCols, growRows);
      setCols((prev) => prev + growCols);
      setRows((prev) => prev + growRows);
    }
    applyTransform({ zoom, panX, panY });
  }, [applyTransform, prependCells]);

  // Called by GameCanvas when it prepends cells leftward/upward so App's cols/rows
  // state stays in sync with the actual grid dimensions.
  const handlePrepend = useCallback((leftCols: number, topRows: number) => {
    prependCells(leftCols, topRows);
    if (leftCols > 0) setCols((prev) => prev + leftCols);
    if (topRows > 0) setRows((prev) => prev + topRows);
  }, [prependCells]);

  const handleVolumeChange = useCallback((v: number) => {
    setVolume(v);
    setEngineVolume(volumeToDb(v));
  }, [setEngineVolume]);

  const handleMuteToggle = useCallback(() => {
    setMuted((m) => {
      setEngineMuted(!m);
      return !m;
    });
  }, [setEngineMuted]);

  const handleGridToggle = useCallback(() => {
    setShowGrid((s) => !s);
  }, []);

  const intervalMs = Math.round(1000 / speed);

  const handleToggleRunning = useCallback(async () => {
    await initialize();
    setRunning((r) => !r);
  }, [initialize]);

  useKeyboardShortcuts({
    onToggleRunning: handleToggleRunning,
    onSeed: seed,
    onClear: clear,
    onSpeedChange: setSpeed,
    onPan: handlePan,
    speed,
  });

  useAnimationLoop(() => {
    const { births, deaths } = tick();
    if (births.length > 0 || deaths.length > 0) {
      playEvents(births, deaths);
    }
  }, intervalMs, running);

  return (
    <div className={styles.app}>
      <GameCanvas grid={grid} onCellToggle={toggleCell} showGrid={showGrid} cellSize={CELL_SIZE} transform={transform} onTransformChange={applyTransform} onPrepend={handlePrepend} />
      <Controls
        running={running}
        speed={speed}
        volume={volume}
        muted={muted}
        showGrid={showGrid}
        onToggleRunning={handleToggleRunning}
        onSeed={seed}
        onClear={clear}
        onSpeedChange={setSpeed}
        onVolumeChange={handleVolumeChange}
        onMuteToggle={handleMuteToggle}
        onGridToggle={handleGridToggle}
      />
    </div>
  );
}
