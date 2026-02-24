import { describe, it, expect } from 'vitest';
import { xToFrequency, yToFilterFrequency } from './audio';

// midiToHz is internal — derive expected values directly
function midiToHz(midi: number) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

describe('xToFrequency', () => {
  it('x=0 maps to MIDI 36 (C2, ~65.4 Hz)', () => {
    expect(xToFrequency(0, 10)).toBeCloseTo(midiToHz(36), 1);
  });

  it('x=gridWidth-1 maps to MIDI 84 (C6, ~1046.5 Hz)', () => {
    expect(xToFrequency(9, 10)).toBeCloseTo(midiToHz(84), 1);
  });

  it('midpoint maps to MIDI 60 (C4, ~261.6 Hz)', () => {
    // gridWidth=49 → x=24 gives t=0.5 → midi=round(36+24)=60
    expect(xToFrequency(24, 49)).toBeCloseTo(midiToHz(60), 1);
  });

  it('gridWidth=1 clamps to minimum frequency (MIDI 36)', () => {
    expect(xToFrequency(0, 1)).toBeCloseTo(midiToHz(36), 1);
  });

  it('returns a positive number for all valid inputs', () => {
    for (let x = 0; x < 10; x++) {
      expect(xToFrequency(x, 10)).toBeGreaterThan(0);
    }
  });

  it('frequency increases monotonically with x', () => {
    const freqs = [0, 1, 2, 3, 4].map((x) => xToFrequency(x, 5));
    for (let i = 1; i < freqs.length; i++) {
      expect(freqs[i]).toBeGreaterThanOrEqual(freqs[i - 1]);
    }
  });
});

describe('yToFilterFrequency', () => {
  it('y=0 (top) returns minimum cutoff (400 Hz)', () => {
    expect(yToFilterFrequency(0, 10)).toBeCloseTo(400, 1);
  });

  it('y=gridHeight-1 (bottom) returns maximum cutoff (6000 Hz)', () => {
    expect(yToFilterFrequency(9, 10)).toBeCloseTo(6000, 1);
  });

  it('midpoint is geometric mean of min and max (~1549 Hz)', () => {
    // t=0.5 → 400 * (6000/400)^0.5 = 400 * sqrt(15) ≈ 1549.19
    const expected = 400 * Math.sqrt(6000 / 400);
    expect(yToFilterFrequency(1, 3)).toBeCloseTo(expected, 1);
  });

  it('gridHeight=1 clamps to minimum cutoff (400 Hz)', () => {
    expect(yToFilterFrequency(0, 1)).toBeCloseTo(400, 1);
  });

  it('returns a positive number for all valid inputs', () => {
    for (let y = 0; y < 10; y++) {
      expect(yToFilterFrequency(y, 10)).toBeGreaterThan(0);
    }
  });

  it('frequency increases monotonically with y (exponential curve)', () => {
    const freqs = [0, 1, 2, 3, 4].map((y) => yToFilterFrequency(y, 5));
    for (let i = 1; i < freqs.length; i++) {
      expect(freqs[i]).toBeGreaterThan(freqs[i - 1]);
    }
  });
});
