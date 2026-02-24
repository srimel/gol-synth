import { useEffect } from 'react';
import styles from './ShortcutLegend.module.css';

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
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <span>Keyboard Shortcuts</span>
          <button className={styles.close} onClick={onClose}>
            ✕
          </button>
        </div>
        <table className={styles.table}>
          <tbody>
            {SHORTCUTS.map(({ key, label }) => (
              <tr key={key}>
                <td>
                  <kbd className={styles.kbd}>{key}</kbd>
                </td>
                <td className={styles.desc}>{label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
