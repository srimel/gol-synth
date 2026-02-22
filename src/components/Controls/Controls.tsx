import { useState } from 'react';
import styles from './Controls.module.css';

const GRID_SIZES = [
  { label: '50×30', cols: 50, rows: 30 },
  { label: '100×60', cols: 100, rows: 60 },
  { label: '150×90', cols: 150, rows: 90 },
  { label: '200×120', cols: 200, rows: 120 },
];

interface Props {
  running: boolean;
  speed: number; // ticks per second
  cols: number;
  rows: number;
  volume: number; // 0-100
  muted: boolean;
  showGrid: boolean;
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onSpeedChange: (speed: number) => void;
  onGridSizeChange: (cols: number, rows: number) => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  onGridToggle: () => void;
}

export function Controls({
  running,
  speed,
  cols,
  rows,
  volume,
  muted,
  showGrid,
  onToggleRunning,
  onSeed,
  onClear,
  onSpeedChange,
  onGridSizeChange,
  onVolumeChange,
  onMuteToggle,
  onGridToggle,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const currentSize = GRID_SIZES.find((s) => s.cols === cols && s.rows === rows);

  return (
    <div className={`${styles.controls}${expanded ? ` ${styles.expanded}` : ''}`}>
      <button className={styles.playButton} onClick={onToggleRunning}>
        {running ? '⏸' : '▶'}
      </button>

      <button
        className={styles.menuToggle}
        onClick={() => setExpanded((v) => !v)}
        title={expanded ? 'Collapse' : 'Expand'}
        aria-label={expanded ? 'Collapse controls' : 'Expand controls'}
      >
        {expanded ? '✕' : '☰'}
      </button>

      <button className={styles.mobileHidden} onClick={onSeed}>Random</button>
      <button className={styles.mobileHidden} onClick={onClear}>Clear</button>

      <label className={`${styles.label} ${styles.mobileHidden}`}>
        <span>Speed</span>
        <input
          type="range"
          min={1}
          max={20}
          step={1}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          title={`${speed} ticks/s`}
        />
        <span className={styles.value}>{speed}/s</span>
      </label>

      <button
        className={`${muted ? styles.mutedButton : ''} ${styles.mobileHidden}`}
        onClick={onMuteToggle}
        title={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? '🔇' : '🔊'}
      </button>

      <button
        className={`${showGrid ? styles.activeButton : ''} ${styles.mobileHidden}`}
        onClick={onGridToggle}
        title={showGrid ? 'Hide grid lines' : 'Show grid lines'}
      >
        Grid
      </button>

      <label className={`${styles.label} ${styles.mobileHidden}`}>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={volume}
          disabled={muted}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          title={`Volume ${volume}%`}
        />
        <span className={styles.value}>{volume}%</span>
      </label>

      <label className={`${styles.label} ${styles.mobileHidden}`}>
        <span>Grid</span>
        <select
          value={currentSize?.label ?? ''}
          onChange={(e) => {
            const size = GRID_SIZES.find((s) => s.label === e.target.value);
            if (size) onGridSizeChange(size.cols, size.rows);
          }}
        >
          {GRID_SIZES.map((s) => (
            <option key={s.label} value={s.label}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
