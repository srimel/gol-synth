import { useState, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas/GameCanvas';
import { Controls } from './components/Controls/Controls';
import { useGameOfLife } from './hooks/useGameOfLife';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useAnimationLoop } from './hooks/useAnimationLoop';
import styles from './App.module.css';

const DEFAULT_COLS = 100;
const DEFAULT_ROWS = 60;
const DEFAULT_SPEED = 5; // ticks per second

export default function App() {
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [cols, setCols] = useState(DEFAULT_COLS);
  const [rows, setRows] = useState(DEFAULT_ROWS);

  const { grid, tick, seed, clear, toggleCell } = useGameOfLife(cols, rows);
  const { initialize, playEvents } = useAudioEngine(cols, rows);

  const intervalMs = Math.round(1000 / speed);

  const handleToggleRunning = useCallback(async () => {
    await initialize();
    setRunning((r) => !r);
  }, [initialize]);

  const handleGridSizeChange = useCallback((newCols: number, newRows: number) => {
    setRunning(false);
    setCols(newCols);
    setRows(newRows);
  }, []);

  useAnimationLoop(() => {
    const { births, deaths } = tick();
    if (births.length > 0 || deaths.length > 0) {
      playEvents(births, deaths);
    }
  }, intervalMs, running);

  return (
    <div className={styles.app}>
      <GameCanvas grid={grid} onCellToggle={toggleCell} />
      <Controls
        running={running}
        speed={speed}
        cols={cols}
        rows={rows}
        onToggleRunning={handleToggleRunning}
        onSeed={seed}
        onClear={clear}
        onSpeedChange={setSpeed}
        onGridSizeChange={handleGridSizeChange}
      />
    </div>
  );
}
