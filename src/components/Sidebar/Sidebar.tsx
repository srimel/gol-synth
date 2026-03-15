interface Props {
  speed: number;
  volume: number;
  muted: boolean;
  onSpeedChange: (speed: number) => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  onClose: () => void;
}

export function Sidebar({
  speed,
  volume,
  muted,
  onSpeedChange,
  onVolumeChange,
  onMuteToggle,
  onClose,
}: Props) {
  return (
    <div className="drawer-side top-16 z-[200] pointer-events-none">
      <label
        className="drawer-overlay md:hidden pointer-events-auto"
        htmlFor="app-drawer"
        onClick={onClose}
        onTouchStart={onClose}
      />
      <div className="bg-base-200 w-72 p-6 flex flex-col gap-6 pointer-events-auto overflow-y-auto h-[calc(100dvh-4rem-5rem)] md:h-[calc(100dvh-4rem)]">
        <div className="flex justify-end">
          <button
            className="btn btn-ghost btn-sm btn-square"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Speed</span>
            <span className="font-mono text-primary text-sm">{speed} ticks/s</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="range range-primary range-sm"
          />
          <div className="flex justify-between text-xs text-base-content/40">
            <span>1</span>
            <span>20</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Volume</span>
            <span className="font-mono text-primary text-sm">{volume} dB</span>
          </div>
          <input
            type="range"
            min={-40}
            max={0}
            value={volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="range range-primary range-sm"
            disabled={muted}
          />
          <div className="flex justify-between text-xs text-base-content/40">
            <span>Silent</span>
            <span>Full</span>
          </div>
          <label className="label cursor-pointer gap-2 justify-start mt-1">
            <input
              type="checkbox"
              className="toggle toggle-sm toggle-primary"
              checked={!muted}
              onChange={onMuteToggle}
            />
            <span className="text-sm">{muted ? 'Muted' : 'Unmuted'}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
