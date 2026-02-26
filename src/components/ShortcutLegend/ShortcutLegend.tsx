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
      <div className="modal-box font-mono bg-base-100/95 border border-primary/30 backdrop-blur-[12px]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-primary text-sm font-bold">Keyboard Shortcuts</h3>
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
              <tr key={key} className="[&:not(:first-child)>td]:pt-2">
                <td>
                  <kbd className="kbd kbd-sm text-primary font-mono">
                    {key}
                  </kbd>
                </td>
                <td className="pl-4 text-neutral-content text-sm">{label}</td>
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
