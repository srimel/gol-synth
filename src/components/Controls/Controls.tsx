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
  onReset: () => void;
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
  onReset,
  onSpeedChange,
  onVolumeChange,
  onMuteToggle,
  onGridToggle,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Collapse sliders panel when clicking outside the controls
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
    <div ref={containerRef} className={styles.controls}>
      <Tooltip label={running ? 'Pause' : 'Play'} shortcut="Space">
        <button className={styles.playButton} onClick={onToggleRunning}>
          {running ? '⏸' : '▶'}
        </button>
      </Tooltip>

      <Tooltip label="Reset to gen 0" shortcut="R">
        <button onClick={onReset}>Reset</button>
      </Tooltip>
      <Tooltip label="Random" >
        <button onClick={onSeed}>Random</button>
      </Tooltip>
      <Tooltip label="Clear" shortcut="C">
        <button onClick={onClear}>Clear</button>
      </Tooltip>

      <Tooltip label={showGrid ? 'Hide grid' : 'Show grid'} shortcut="G">
        <button
          className={showGrid ? styles.activeButton : ''}
          onClick={onGridToggle}
        >
          Grid
        </button>
      </Tooltip>

      <Tooltip label={muted ? 'Unmute' : 'Mute'} shortcut="M">
        <button
          className={`${styles.muteButton}${muted ? ` ${styles.mutedButton}` : ''}`}
          onClick={onMuteToggle}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </Tooltip>

      {/* Sliders: inline on desktop; floating panel above bar on mobile */}
      <div className={`${styles.slidersPanel}${expanded ? ` ${styles.slidersOpen}` : ''}`}>
        <label className={styles.label}>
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

        <label className={styles.label}>
          <span>Vol</span>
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

      {/* Hamburger — mobile only, toggles sliders panel */}
      <button
        className={`${styles.menuToggle}${expanded ? ` ${styles.activeButton}` : ''}`}
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? 'Collapse sliders' : 'Expand sliders'}
      >
        ☰
      </button>
    </div>
  );
}
