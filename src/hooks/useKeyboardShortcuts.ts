import { useEffect, useRef } from 'react';

interface Shortcuts {
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onReset: () => void;
  onMuteToggle: () => void;
  onGridToggle: () => void;
  onLegendToggle: () => void;
  onSpeedChange: (speed: number) => void;
  onPan: (dx: number, dy: number) => void;
  speed: number;
}

const SPEED_MIN = 1;
const SPEED_MAX = 20;
const PAN_STEP = 10; // pixels per frame at 60 fps

export function useKeyboardShortcuts({
  onToggleRunning,
  onSeed,
  onClear,
  onReset,
  onMuteToggle,
  onGridToggle,
  onLegendToggle,
  onSpeedChange,
  onPan,
  speed,
}: Shortcuts) {
  const heldKeys = useRef(new Set<string>());
  const rafRef = useRef<number | undefined>(undefined);
  const onPanRef = useRef(onPan);
  useEffect(() => { onPanRef.current = onPan; }, [onPan]);

  // rAF loop — runs only while WASD keys are held
  useEffect(() => {
    const step = () => {
      const keys = heldKeys.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('w')) dy += PAN_STEP;
      if (keys.has('s')) dy -= PAN_STEP;
      if (keys.has('a')) dx += PAN_STEP;
      if (keys.has('d')) dx -= PAN_STEP;
      if (dx !== 0 || dy !== 0) onPanRef.current(dx, dy);
      rafRef.current = requestAnimationFrame(step);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'a' || key === 's' || key === 'd') {
        e.preventDefault();
        heldKeys.current.add(key);
        if (rafRef.current === undefined) {
          rafRef.current = requestAnimationFrame(step);
        }
        return;
      }

      switch (e.key) {
        case ' ':
          e.preventDefault();
          onToggleRunning();
          break;
        case 'r':
        case 'R':
          onReset();
          break;
        case 'c':
        case 'C':
          onClear();
          break;
        case 'm':
        case 'M':
          onMuteToggle();
          break;
        case 'g':
        case 'G':
          onGridToggle();
          break;
        case '?':
          onLegendToggle();
          break;
        case '+':
        case '=':
          onSpeedChange(Math.min(speed + 1, SPEED_MAX));
          break;
        case '-':
          onSpeedChange(Math.max(speed - 1, SPEED_MIN));
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      heldKeys.current.delete(e.key.toLowerCase());
      if (heldKeys.current.size === 0 && rafRef.current !== undefined) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = undefined;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (rafRef.current !== undefined) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = undefined;
      }
    };
  }, [onToggleRunning, onSeed, onClear, onReset, onMuteToggle, onGridToggle, onLegendToggle, onSpeedChange, speed]);
}
