import { useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { xToFrequency, yToFilterFrequency } from '../lib/audio';

const MAX_VOICES = 8;

function sample<T>(arr: T[], n: number): T[] {
  if (n >= arr.length) return arr;
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

export function useAudioEngine(gridCols: number, gridRows: number) {
  const initialized = useRef(false);
  const limiterRef = useRef<Tone.Limiter | null>(null);

  useEffect(() => {
    return () => {
      limiterRef.current?.dispose();
    };
  }, []);

  const initialize = useCallback(async () => {
    if (initialized.current) return;
    await Tone.start();
    limiterRef.current = new Tone.Limiter(-4).toDestination();
    initialized.current = true;
  }, []);

  const playEvents = useCallback(
    (births: [number, number][], deaths: [number, number][]) => {
      if (!initialized.current || !limiterRef.current) return;
      const limiter = limiterRef.current;

      const birthBudget = Math.min(births.length, Math.ceil(MAX_VOICES / 2));
      const deathBudget = Math.min(deaths.length, MAX_VOICES - birthBudget);

      sample(births, birthBudget).forEach(([x, y]) => {
        const freq = xToFrequency(x, gridCols);
        const filterFreq = yToFilterFrequency(y, gridRows);

        const filter = new Tone.Filter(filterFreq, 'lowpass').connect(limiter);
        const synth = new Tone.FMSynth({
          modulationIndex: 10,
          harmonicity: 4,
          volume: -14,
          envelope: { attack: 0.005, decay: 0.12, sustain: 0, release: 0.2 },
          modulation: { type: 'sine' },
          modulationEnvelope: { attack: 0.005, decay: 0.08, sustain: 0, release: 0.2 },
        }).connect(filter);

        const now = Tone.now();
        // Ascending pitch sweep — birth rising
        synth.frequency.setValueAtTime(freq, now);
        synth.frequency.linearRampToValueAtTime(freq * 2, now + 0.18);
        synth.triggerAttackRelease(freq, 0.25, now);

        setTimeout(() => {
          synth.dispose();
          filter.dispose();
        }, 2000);
      });

      sample(deaths, deathBudget).forEach(([x, y]) => {
        const freq = xToFrequency(x, gridCols) * 1.3;
        const filterFreq = yToFilterFrequency(y, gridRows) * 0.25;

        const filter = new Tone.Filter(filterFreq, 'lowpass').connect(limiter);
        const synth = new Tone.FMSynth({
          modulationIndex: 2,
          harmonicity: 1,
          volume: -17,
          envelope: { attack: 0.04, decay: 0.35, sustain: 0, release: 0.5 },
          modulation: { type: 'triangle' },
          modulationEnvelope: { attack: 0.01, decay: 0.4, sustain: 0, release: 0.5 },
        }).connect(filter);

        const now = Tone.now();
        // Descending pitch sweep — death falling
        synth.frequency.setValueAtTime(freq, now);
        synth.frequency.linearRampToValueAtTime(freq * 0.4, now + 0.4);
        synth.triggerAttackRelease(freq, 0.5, now);

        setTimeout(() => {
          synth.dispose();
          filter.dispose();
        }, 2000);
      });
    },
    [gridCols, gridRows]
  );

  return { initialize, playEvents };
}
