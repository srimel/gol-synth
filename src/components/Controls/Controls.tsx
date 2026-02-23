import { useState } from 'react';
import { Tooltip } from '../Tooltip/Tooltip';
import styles from './Controls.module.css';

interface Props {
  running: boolean;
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
      <Tooltip label={running ? 'Pause' : 'Play'} shortcut="Space">
        <button className={styles.playButton} onClick={onToggleRunning}>
          {running ? '⏸' : '▶'}
        </button>
      </Tooltip>

      <button
        className={styles.menuToggle}
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? 'Collapse controls' : 'Expand controls'}
      >
        {expanded ? '✕' : '☰'}
      </button>

      <Tooltip label="Random" shortcut="R">
        <button className={styles.mobileHidden} onClick={onSeed}>Random</button>
      </Tooltip>
      <Tooltip label="Clear" shortcut="C">
        <button className={styles.mobileHidden} onClick={onClear}>Clear</button>
      </Tooltip>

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

      <Tooltip label={showGrid ? 'Hide grid' : 'Show grid'} shortcut="G">
        <button
          className={`${showGrid ? styles.activeButton : ''} ${styles.mobileHidden}`}
          onClick={onGridToggle}
        >
          Grid
        </button>
      </Tooltip>

      <Tooltip label={muted ? 'Unmute' : 'Mute'} shortcut="M">
        <button
          className={`${muted ? styles.mutedButton : ''} ${styles.mobileHidden}`}
          onClick={onMuteToggle}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </Tooltip>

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
