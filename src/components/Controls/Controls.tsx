import { useState } from 'react';
import styles from './Controls.module.css';

interface Props {
  running: boolean;
  generation: number;
  speed: number; // ticks per second
  volume: number; // 0-100
  muted: boolean;
  showGrid: boolean;
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onSpeedChange: (speed: number) => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  onGridToggle: () => void;
}

export function Controls({
  running,
  generation,
  speed,
  volume,
  muted,
  showGrid,
  onToggleRunning,
  onSeed,
  onClear,
  onSpeedChange,
  onVolumeChange,
  onMuteToggle,
  onGridToggle,
}: Props) {
  const [expanded, setExpanded] = useState(false);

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

      <span className={`${styles.generation} ${styles.mobileHidden}`}>Gen {generation}</span>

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
        className={`${showGrid ? styles.activeButton : ''} ${styles.mobileHidden}`}
        onClick={onGridToggle}
        title={showGrid ? 'Hide grid lines' : 'Show grid lines'}
      >
        Grid
      </button>

      <button
        className={`${muted ? styles.mutedButton : ''} ${styles.mobileHidden}`}
        onClick={onMuteToggle}
        title={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? '🔇' : '🔊'}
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

    </div>
  );
}
