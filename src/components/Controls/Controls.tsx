import { useState, useRef, useEffect } from 'react';
import { Tooltip } from '../Tooltip/Tooltip';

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

  const btnBase =
    'btn btn-sm btn-outline btn-primary font-mono max-md:flex-1 max-md:min-w-0 max-md:min-h-[44px] max-md:px-1.5';
  const btnFilled =
    'btn btn-sm btn-primary font-mono max-md:flex-1 max-md:min-w-0 max-md:min-h-[44px] max-md:px-1.5';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-[rgba(8,8,8,0.88)] border border-primary/20 rounded-[10px] px-[18px] py-2.5 backdrop-blur-[10px] text-neutral-content font-mono text-[13px] select-none z-[100] whitespace-nowrap max-md:max-w-[calc(100vw-32px)] max-md:px-3 max-md:py-2 max-md:gap-2"
    >
      <Tooltip label={running ? 'Pause' : 'Play'} shortcut="Space">
        <button
          className={`${btnBase} text-base min-w-[38px] max-md:flex-[1.5]`}
          onClick={onToggleRunning}
        >
          {running ? '⏸' : '▶'}
        </button>
      </Tooltip>

      <Tooltip label="Random" shortcut="R">
        <button className={btnBase} onClick={onSeed}>
          Random
        </button>
      </Tooltip>

      <Tooltip label="Clear" shortcut="C">
        <button className={btnBase} onClick={onClear}>
          Clear
        </button>
      </Tooltip>

      <Tooltip label={showGrid ? 'Hide grid' : 'Show grid'} shortcut="G">
        <button className={showGrid ? btnFilled : btnBase} onClick={onGridToggle}>
          Grid
        </button>
      </Tooltip>

      <Tooltip label={muted ? 'Unmute' : 'Mute'} shortcut="M" className="md:order-6">
        <button
          className={`${muted ? 'btn btn-sm btn-outline btn-error font-mono' : btnBase} max-md:flex-[1.5] max-md:min-w-0 max-md:min-h-[44px] max-md:px-1.5`}
          onClick={onMuteToggle}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </Tooltip>

      {/* Sliders: display:contents on desktop (inline in flex row); floating panel on mobile */}
      <div
        className={[
          'md:[display:contents]',
          expanded
            ? 'flex flex-col gap-3 absolute bottom-[calc(100%+8px)] left-0 right-0 bg-[rgba(8,8,8,0.95)] border border-primary/20 rounded-[10px] p-4 backdrop-blur-[10px]'
            : 'hidden',
        ].join(' ')}
      >
        <label className="flex items-center gap-[7px] md:order-5 max-md:justify-center max-md:gap-2.5">
          <span>Speed</span>
          <input
            type="range"
            className="range range-primary range-xs w-[90px] max-md:flex-1 max-md:w-auto"
            min={1}
            max={20}
            step={1}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            title={`${speed} ticks/s`}
          />
          <span className="text-primary min-w-[34px] text-right">{speed}/s</span>
        </label>

        <label className="flex items-center gap-[7px] md:order-7 max-md:justify-center max-md:gap-2.5">
          <span>Vol</span>
          <input
            type="range"
            className="range range-primary range-xs w-[90px] max-md:flex-1 max-md:w-auto disabled:opacity-35 disabled:cursor-not-allowed"
            min={0}
            max={100}
            step={1}
            value={volume}
            disabled={muted}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            title={`Volume ${volume}%`}
          />
          <span className="text-primary min-w-[34px] text-right">{volume}%</span>
        </label>
      </div>

      {/* Hamburger — mobile only, toggles sliders panel */}
      <button
        className={`${expanded ? btnFilled : btnBase} hidden max-md:inline-flex max-md:flex-[1.5] max-md:min-w-0 max-md:min-h-[44px] max-md:items-center max-md:justify-center max-md:text-lg`}
        onClick={() => setExpanded((v) => !v)}
        aria-label={expanded ? 'Collapse sliders' : 'Expand sliders'}
      >
        ☰
      </button>
    </div>
  );
}
