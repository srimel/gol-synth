import { useEffect } from 'react';
import styles from './AboutModal.module.css';

interface Props {
  onClose: () => void;
}

export function AboutModal({ onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <span>About Game of Synth</span>
          <button className={styles.close} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.body}>
          <section>
            <h2 className={styles.heading}>What is Conway's Game of Life?</h2>
            <p>
              Conway's Game of Life is a zero-player cellular automaton devised by mathematician
              John Conway in 1970. It takes place on an infinite grid of square cells, each of which
              is either alive or dead. From an initial configuration, the grid evolves through
              discrete generations entirely on its own — no further input required.
            </p>
          </section>

          <section>
            <h2 className={styles.heading}>The Rules</h2>
            <p>Every generation, each cell is updated simultaneously according to four rules:</p>
            <ul className={styles.list}>
              <li>
                <strong>Underpopulation</strong> — a live cell with fewer than 2 live neighbors
                dies.
              </li>
              <li>
                <strong>Survival</strong> — a live cell with 2 or 3 live neighbors survives.
              </li>
              <li>
                <strong>Overpopulation</strong> — a live cell with more than 3 live neighbors dies.
              </li>
              <li>
                <strong>Reproduction</strong> — a dead cell with exactly 3 live neighbors becomes
                alive.
              </li>
            </ul>
            <p>That's it. Everything else emerges from these four rules.</p>
          </section>

          <section>
            <h2 className={styles.heading}>Complexity &amp; Computation</h2>
            <p>
              The Game of Life is Turing complete: any computation a computer can perform can, in
              principle, be encoded as a starting grid configuration. This was demonstrated by
              constructing logic gates and memory out of gliders and other patterns, eventually
              assembling a working universal computer within the grid itself.
            </p>
            <p>
              Stephen Wolfram's classification of cellular automata places the Game of Life in{' '}
              <strong>Class IV</strong> — systems that sit at the boundary between order and chaos,
              producing localized structures that interact in complex, long-lasting ways. This "edge
              of chaos" is where non-trivial computation tends to emerge.
            </p>
            <p>
              A direct consequence of Turing completeness is undecidability: there is no general
              algorithm that can determine, from an arbitrary starting configuration, whether a
              population will eventually die out, stabilize, or grow forever. The question is
              equivalent to the halting problem.
            </p>
          </section>

          <section>
            <h2 className={styles.heading}>Why It Matters</h2>
            <p>
              The Game of Life has influenced ideas in artificial life, philosophy of mind, and the
              study of complex systems — the notion that rich, seemingly purposeful behavior can
              arise from the blind application of a handful of local rules. Conway himself was
              reportedly surprised by the depth his simple system turned out to have.
            </p>
          </section>

          <section>
            <h2 className={styles.heading}>Game of Synth — the Audio Layer</h2>
            <p>
              This app adds a synthesizer to the automaton. Each generation, cells that are born or
              that die trigger a brief FM synthesis voice. Where a cell lives on the grid determines
              what it sounds like:
            </p>
            <ul className={styles.list}>
              <li>
                <strong>Column → pitch</strong> — left edge maps to MIDI 36 (C2, ~65 Hz), right edge
                to MIDI 84 (C6, ~1047 Hz).
              </li>
              <li>
                <strong>Row → filter cutoff</strong> — top of the grid is dark and muted (~300 Hz),
                bottom is bright and open (~9000 Hz).
              </li>
            </ul>
            <p>
              Birth voices sweep upward in pitch and use a bright, metallic timbre. Death voices
              sweep downward and are filtered darker. Up to 8 simultaneous voices are mixed each
              tick and run through a limiter to keep the output clean.
            </p>
          </section>

          <a
            className={styles.wikiLink}
            href="https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more on Wikipedia →
          </a>
        </div>
      </div>
    </div>
  );
}
