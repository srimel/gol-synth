# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Mandatory Additional Instructions:

@AGENTS.md

## Commands

```bash
npm run dev       # start dev server (Vite HMR)
npm run build     # tsc -b && vite build
npm run lint      # ESLint
npm run test      # Vitest (run once)
npm run preview   # serve the production build locally
```

## Pre-Commit Gate

> **HARD RULE: Always run lint and tests before committing.** Both must pass clean.

```bash
npm run lint && npm run test
```

Fix all errors before staging and committing. Do not bypass with `--no-verify` or skip steps.

## Architecture

The app is a full-viewport Conway's Game of Life with FM synth sounds on cell birth/death, where a cell's grid position controls the audio.

**Data flow:**

1. `useGameOfLife` owns the grid state and exposes `tick()` which returns `{births, deaths}` as `[col, row]` coordinate pairs alongside the next grid.
2. `useAnimationLoop` fires a rAF-based loop at a configurable `intervalMs`, calling the tick callback when the interval has elapsed.
3. `App` calls `tick()` each loop iteration and immediately passes the resulting `births`/`deaths` to `useAudioEngine.playEvents()`.
4. `GameCanvas` renders the grid to a full-viewport `<canvas>` on every grid state change, and forwards mouse events to `toggleCell`.

**Audio engine (`useAudioEngine`):**

- Initializes `Tone.js` on the first Play click (browser autoplay policy — do not call `Tone.start()` outside a user gesture handler).
- A `Tone.Limiter(-4)` is created once and reused as the final destination for all voices.
- Each tick, up to 8 voices are randomly sampled from births/deaths (births and deaths split the budget). New `Tone.FMSynth` + `Tone.Filter` instances are created per voice and disposed via `setTimeout` after the note ends — no persistent voice pool.
- Birth voices: high `modulationIndex`/`harmonicity`, frequency sweeps up ×2 over 180ms.
- Death voices: low `modulationIndex`/`harmonicity`, darker filter, frequency sweeps down ×0.4 over 400ms.

**Position → sound mapping (`src/lib/audio.ts`):**

- X (column) → pitch: MIDI 36–84 (C2–C6), converted to Hz.
- Y (row) → filter cutoff: exponential 300–9000 Hz. Top of grid = dark/closed, bottom = bright/open.

## TypeScript constraints

`verbatimModuleSyntax` is enabled. Any import used only as a type **must** use `import type`:

```ts
import type { Grid, StepResult } from '../lib/gol';
import { createGrid, step } from '../lib/gol';
```

`noUnusedLocals` and `noUnusedParameters` are also on — all declared symbols must be used.

React 19 changed `useRef` — an initial value is required:

```ts
const rafRef = useRef<number | undefined>(undefined); // correct
const rafRef = useRef<number>(); // error in React 19
```

## Task Tracking

- Use `bd` (Beads) for all task tracking
- Any work estimated >2 minutes gets a Beads issue
- New features get a Beads epic with child issues
- Run `bd next` to find highest-priority unblocked work
- At session end, run "land the plane": close completed issues,
  file follow-ups, then run `bd next` to generate the next session prompt
