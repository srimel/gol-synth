import { useEffect, useRef } from 'react';

export function useAnimationLoop(
  callback: () => void,
  intervalMs: number,
  running: boolean
) {
  const callbackRef = useRef(callback);
  const lastTickRef = useRef<number>(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!running) {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
      return;
    }

    lastTickRef.current = 0;

    const loop = (timestamp: number) => {
      if (timestamp - lastTickRef.current >= intervalMs) {
        lastTickRef.current = timestamp;
        callbackRef.current();
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, [running, intervalMs]);
}
