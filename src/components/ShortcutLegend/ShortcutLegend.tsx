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
      <div className="modal-box">
        <button
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={onClose}
        >
          ✕
        </button>
        <h3 className="text-lg font-bold mb-4">Keyboard Shortcuts</h3>
        <table className="table table-sm">
          <tbody>
            {SHORTCUTS.map(({ key, label }) => (
              <tr key={key}>
                <td>
                  <kbd className="kbd kbd-sm">{key}</kbd>
                </td>
                <td>{label}</td>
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
