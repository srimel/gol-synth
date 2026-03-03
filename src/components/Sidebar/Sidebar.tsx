interface Props {
  speed: number;
  onSpeedChange: (speed: number) => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
  onClose: () => void;
}

export function Sidebar({ speed, onSpeedChange, volume, onVolumeChange, onClose }: Props) {
  return (
    <div className="drawer-side top-16 z-[200] pointer-events-none">
      <label
        className="drawer-overlay md:hidden pointer-events-auto"
        htmlFor="app-drawer"
        onClick={onClose}
        onTouchStart={onClose}
      />
      <div className="bg-base-200 w-72 p-6 flex flex-col gap-6 pointer-events-auto overflow-y-auto h-[calc(100dvh-4rem-5rem)] md:h-[calc(100dvh-4rem)]">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Speed</span>
            <span className="text-base-content/60 text-sm">{speed} ticks/s</span>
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
            <span className="text-base-content/60 text-sm">{volume} dB</span>
          </div>
          <input
            type="range"
            min={-40}
            max={0}
            value={volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="range range-primary range-sm"
          />
          <div className="flex justify-between text-xs text-base-content/40">
            <span>Silent</span>
            <span>Full</span>
          </div>
        </div>
      </div>
    </div>
  );
}
