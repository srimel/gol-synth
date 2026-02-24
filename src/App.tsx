import { useState, useCallback, useRef, useEffect } from 'react';
import { GameCanvas } from './components/GameCanvas/GameCanvas';
import { Controls } from './components/Controls/Controls';
import { ShortcutLegend } from './components/ShortcutLegend/ShortcutLegend';
import { AboutModal } from './components/AboutModal/AboutModal';
import { Header } from './components/Header/Header';
import { useGameOfLife } from './hooks/useGameOfLife';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useAnimationLoop } from './hooks/useAnimationLoop';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { CELL_SIZE } from './hooks/useGridDimensions';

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

  const { grid, tick, seed, clear, toggleCell, prependCells, expandGrid } = useGameOfLife(
    Math.ceil(window.innerWidth / CELL_SIZE),
    Math.ceil(window.innerHeight / CELL_SIZE)
  );

  const applyTransform = useCallback(
    (t: Transform) => {
      transformRef.current = t;
      setTransform(t);
      const { zoom, panX, panY } = t;
      const neededCols = Math.ceil((window.innerWidth - panX) / (zoom * CELL_SIZE));
      const neededRows = Math.ceil((window.innerHeight - panY) / (zoom * CELL_SIZE));
      expandGrid(neededCols, neededRows);
    },
    [expandGrid]
  );

  // Expand grid to fill viewport on window resize
  useEffect(() => {
    const update = () => {
      const { zoom, panX, panY } = transformRef.current;
      const neededCols = Math.ceil((window.innerWidth - panX) / (zoom * CELL_SIZE));
      const neededRows = Math.ceil((window.innerHeight - panY) / (zoom * CELL_SIZE));
      expandGrid(neededCols, neededRows);
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [expandGrid]);

  const [generation, setGeneration] = useState(0);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showLegend, setShowLegend] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const gridCols = grid[0]?.length ?? 0;
  const gridRows = grid.length;
  const {
    initialize,
    playEvents,
    setVolume: setEngineVolume,
    setMuted: setEngineMuted,
  } = useAudioEngine(gridCols, gridRows);

  const handlePan = useCallback(
    (dx: number, dy: number) => {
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
      }
      applyTransform({ zoom, panX, panY });
    },
    [applyTransform, prependCells]
  );

  // Called by GameCanvas when it prepends cells leftward/upward.
  const handlePrepend = useCallback(
    (leftCols: number, topRows: number) => {
      prependCells(leftCols, topRows);
    },
    [prependCells]
  );

  const handleVolumeChange = useCallback(
    (v: number) => {
      setVolume(v);
      setEngineVolume(volumeToDb(v));
    },
    [setEngineVolume]
  );

  const handleMuteToggle = useCallback(() => {
    setMuted((m) => {
      setEngineMuted(!m);
      return !m;
    });
  }, [setEngineMuted]);

  const handleGridToggle = useCallback(() => {
    setShowGrid((s) => !s);
  }, []);

  const handleLegendToggle = useCallback(() => {
    setShowLegend((s) => !s);
  }, []);

  const intervalMs = Math.round(1000 / speed);

  const handleToggleRunning = useCallback(async () => {
    await initialize();
    setRunning((r) => !r);
  }, [initialize]);

  const handleSeed = useCallback(() => {
    setGeneration(0);
    seed();
  }, [seed]);
  const handleClear = useCallback(() => {
    setGeneration(0);
    clear();
  }, [clear]);

  useKeyboardShortcuts({
    onToggleRunning: handleToggleRunning,
    onSeed: handleSeed,
    onClear: handleClear,
    onMuteToggle: handleMuteToggle,
    onGridToggle: handleGridToggle,
    onLegendToggle: handleLegendToggle,
    onSpeedChange: setSpeed,
    onPan: handlePan,
    speed,
  });

  useAnimationLoop(
    () => {
      const { births, deaths } = tick();
      setGeneration((g) => g + 1);
      if (births.length > 0 || deaths.length > 0) {
        playEvents(births, deaths);
      }
    },
    intervalMs,
    running
  );

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0a]">
      <GameCanvas
        grid={grid}
        onCellToggle={toggleCell}
        showGrid={showGrid}
        cellSize={CELL_SIZE}
        transform={transform}
        onTransformChange={applyTransform}
        onPrepend={handlePrepend}
        running={running}
      />
      <span className="fixed top-4 left-4 text-white font-mono text-[13px] pointer-events-none select-none z-[100]">
        Gen: {generation}
      </span>
      <Controls
        running={running}
        speed={speed}
        volume={volume}
        muted={muted}
        showGrid={showGrid}
        onToggleRunning={handleToggleRunning}
        onSeed={handleSeed}
        onClear={handleClear}
        onSpeedChange={setSpeed}
        onVolumeChange={handleVolumeChange}
        onMuteToggle={handleMuteToggle}
        onGridToggle={handleGridToggle}
      />
      <Header onAbout={() => setShowAbout(true)} />
      <span className="fixed bottom-1.5 left-1/2 -translate-x-1/2 text-white/35 font-mono text-[11px] pointer-events-none select-none whitespace-nowrap z-[100]">
        Press ? for keyboard shortcuts
      </span>
      {showLegend && <ShortcutLegend onClose={() => setShowLegend(false)} />}
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </div>
  );
}
