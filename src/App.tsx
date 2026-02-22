import { useState, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas/GameCanvas';
import { Controls } from './components/Controls/Controls';
import { useGameOfLife } from './hooks/useGameOfLife';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useAnimationLoop } from './hooks/useAnimationLoop';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useGridDimensions, CELL_SIZE } from './hooks/useGridDimensions';
import styles from './App.module.css';

const DEFAULT_SPEED = 5; // ticks per second

const DEFAULT_VOLUME = 80; // 0-100 slider value

function volumeToDb(v: number): number {
  // 0 → -40 dB, 100 → 0 dB
  return (v / 100) * 40 - 40;
}

export default function App() {
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const { cols, rows } = useGridDimensions(CELL_SIZE);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const { grid, tick, seed, clear, toggleCell } = useGameOfLife(cols, rows);
  const { initialize, playEvents, setVolume: setEngineVolume, setMuted: setEngineMuted } = useAudioEngine(cols, rows);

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
      <GameCanvas grid={grid} onCellToggle={toggleCell} showGrid={showGrid} cellSize={CELL_SIZE} />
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
