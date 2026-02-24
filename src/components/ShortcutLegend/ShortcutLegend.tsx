import { useEffect } from 'react';

interface Props {
  onClose: () => void;
}

const SHORTCUTS = [
  { key: 'Space', label: 'Play / Pause' },
  { key: 'R', label: 'Random seed' },
  { key: 'C', label: 'Clear' },
  { key: 'M', label: 'Mute / Unmute' },
  { key: 'G', label: 'Toggle grid' },
  { key: '?', label: 'Show shortcuts' },
  { key: 'WASD', label: 'Pan' },
  { key: '+  /  −', label: 'Speed up / down' },
];

export function ShortcutLegend({ onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === '?') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <dialog open className="modal z-[300]">
      <div className="modal-box font-mono bg-[rgba(8,8,8,0.96)] border border-primary/30 backdrop-blur-[12px] min-w-[280px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-primary text-[14px] font-bold">Keyboard Shortcuts</h3>
          <button
            className="btn btn-ghost btn-sm btn-circle text-neutral-content hover:text-base-content"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <table className="w-full border-collapse">
          <tbody>
            {SHORTCUTS.map(({ key, label }) => (
              <tr key={key} className="[&:not(:first-child)>td]:pt-2.5">
                <td>
                  <kbd className="kbd kbd-sm bg-primary/[0.08] border-primary/30 text-primary font-mono">
                    {key}
                  </kbd>
                </td>
                <td className="pl-4 text-neutral-content text-[13px]">{label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}
