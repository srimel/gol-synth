// X position (column) → frequency in Hz
// Left = low, right = high, spanning a 4-octave range
export function xToFrequency(x: number, gridWidth: number): number {
  const minMidi = 36; // C2
  const maxMidi = 84; // C6
  const t = gridWidth > 1 ? x / (gridWidth - 1) : 0;
  const midi = Math.round(minMidi + t * (maxMidi - minMidi));
  return midiToHz(midi);
}

// Y position (row) → filter cutoff frequency in Hz
// Top (y=0) = dark/closed, bottom = bright/open
export function yToFilterFrequency(y: number, gridHeight: number): number {
  const minCutoff = 300;
  const maxCutoff = 9000;
  const t = gridHeight > 1 ? y / (gridHeight - 1) : 0;
  // Exponential curve — more musical than linear
  return minCutoff * Math.pow(maxCutoff / minCutoff, t);
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}
