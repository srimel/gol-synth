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
  const masterVolRef = useRef<Tone.Volume | null>(null);
  // Store pending values so they apply correctly if set before initialize()
  const pendingVolumeDb = useRef<number>(0);
  const pendingMuted = useRef<boolean>(false);

  useEffect(() => {
    return () => {
      limiterRef.current?.dispose();
      masterVolRef.current?.dispose();
    };
  }, []);

  const initialize = useCallback(async () => {
    if (initialized.current) return;
    await Tone.start();
    const masterVol = new Tone.Volume(pendingVolumeDb.current).toDestination();
    masterVol.mute = pendingMuted.current;
    masterVolRef.current = masterVol;
    limiterRef.current = new Tone.Limiter(-4).connect(masterVol);
    initialized.current = true;
  }, []);

  const setVolume = useCallback((db: number) => {
    pendingVolumeDb.current = db;
    if (masterVolRef.current) masterVolRef.current.volume.value = db;
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    pendingMuted.current = muted;
    if (masterVolRef.current) masterVolRef.current.mute = muted;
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
          modulationIndex: 6,   // was 10 — too harsh/metallic at high freqs
          harmonicity: 3,       // was 4 — slightly simpler spectrum, less grating
          volume: -15,
          envelope: { attack: 0.01, decay: 0.15, sustain: 0, release: 0.2 },
          modulation: { type: 'sine' },
          modulationEnvelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.2 },
        }).connect(filter);

        const now = Tone.now();
        // Ascending pitch sweep — birth rising a fifth (×1.5) rather than an octave
        synth.frequency.setValueAtTime(freq, now);
        synth.frequency.linearRampToValueAtTime(freq * 1.5, now + 0.18);
        synth.triggerAttackRelease(freq, 0.25, now);

        setTimeout(() => {
          synth.dispose();
          filter.dispose();
        }, 2000);
      });

      sample(deaths, deathBudget).forEach(([x, y]) => {
        const freq = xToFrequency(x, gridCols) * 1.3;
        const filterFreq = yToFilterFrequency(y, gridRows) * 0.5; // was ×0.25 — made most voices inaudible

        const filter = new Tone.Filter(filterFreq, 'lowpass').connect(limiter);
        const synth = new Tone.FMSynth({
          modulationIndex: 2,
          harmonicity: 1.5,  // was 1 (near-pure sine) — adds a little more timbre
          volume: -16,       // was -17, compensating for the darker filter
          envelope: { attack: 0.04, decay: 0.35, sustain: 0, release: 0.5 },
          modulation: { type: 'triangle' },
          modulationEnvelope: { attack: 0.01, decay: 0.4, sustain: 0, release: 0.5 },
        }).connect(filter);

        const now = Tone.now();
        // Descending pitch sweep — death falling one octave
        synth.frequency.setValueAtTime(freq, now);
        synth.frequency.linearRampToValueAtTime(freq * 0.5, now + 0.4); // was ×0.4, octave drop is cleaner
        synth.triggerAttackRelease(freq, 0.5, now);

        setTimeout(() => {
          synth.dispose();
          filter.dispose();
        }, 2000);
      });
    },
    [gridCols, gridRows]
  );

  return { initialize, playEvents, setVolume, setMuted };
}
