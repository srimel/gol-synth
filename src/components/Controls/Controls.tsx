import { useState, useRef, useEffect } from 'react';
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
  const containerRef = useRef<HTMLDivElement>(null);

  // Collapse when clicking outside the controls panel
  useEffect(() => {
    if (!expanded) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [expanded]);

  return (
    <div ref={containerRef} className={`${styles.controls}${expanded ? ` ${styles.expanded}` : ''}`}>
      <Tooltip label={running ? 'Pause' : 'Play'} shortcut="Space">
        <button className={styles.playButton} onClick={onToggleRunning}>
          {running ? '⏸' : '▶'}
        </button>
      </Tooltip>

      <button
        className={styles.menuToggle}
        onClick={() => setExpanded(true)}
        aria-label="Expand controls"
      >
        ☰
      </button>

      {expanded && (
        <button
          className={styles.minimizeButton}
          onClick={() => setExpanded(false)}
          aria-label="Collapse controls"
        >
          ✕
        </button>
      )}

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
          className={muted ? styles.mutedButton : ''}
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
