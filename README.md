# Conway's Game of Synth

Conway's Game of Life with FM synthesis. Cell births and deaths trigger synthesized sounds, with each cell's grid position mapping to pitch and filter frequency.

## How it works

- **X position** → pitch (MIDI 36–84, C2–C6)
- **Y position** → filter cutoff (top = dark, bottom = bright)
- **Births** → bright FM voices with upward frequency sweeps
- **Deaths** → dark FM voices with downward frequency sweeps

Up to 8 voices play per tick, created fresh and auto-disposed via Tone.js.

## Controls

Click cells to toggle them. Use the UI controls to play/pause, adjust tick rate, and toggle grid lines.

## Stack

React 19, TypeScript, Vite, Tone.js

## Dev

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # ESLint
```
