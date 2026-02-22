import { useEffect } from 'react';

interface Shortcuts {
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onSpeedChange: (speed: number) => void;
  speed: number;
}

const SPEED_MIN = 1;
const SPEED_MAX = 20;

export function useKeyboardShortcuts({
  onToggleRunning,
  onSeed,
  onClear,
  onSpeedChange,
  speed,
}: Shortcuts) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't fire when user is typing in a form element
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      switch (e.key) {
        case ' ':
          e.preventDefault(); // prevent page scroll
          onToggleRunning();
          break;
        case 'r':
        case 'R':
          onSeed();
          break;
        case 'c':
        case 'C':
          onClear();
          break;
        case '+':
        case '=': // same key, no shift required
          onSpeedChange(Math.min(speed + 1, SPEED_MAX));
          break;
        case '-':
          onSpeedChange(Math.max(speed - 1, SPEED_MIN));
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggleRunning, onSeed, onClear, onSpeedChange, speed]);
}
