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
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onSpeedChange: (speed: number) => void;
  onGridSizeChange: (cols: number, rows: number) => void;
}

export function Controls({
  running,
  speed,
  cols,
  rows,
  onToggleRunning,
  onSeed,
  onClear,
  onSpeedChange,
  onGridSizeChange,
}: Props) {
  const currentSize = GRID_SIZES.find((s) => s.cols === cols && s.rows === rows);

  return (
    <div className={styles.controls}>
      <button className={styles.playButton} onClick={onToggleRunning}>
        {running ? '⏸' : '▶'}
      </button>

      <button onClick={onSeed}>Random</button>
      <button onClick={onClear}>Clear</button>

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
