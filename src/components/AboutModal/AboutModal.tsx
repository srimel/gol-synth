import { useEffect, useRef } from 'react';

interface Props {
  onClose: () => void;
}

export function AboutModal({ onClose }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <dialog
      open
      className="modal z-[300] pt-20 pb-36"
      onTouchStart={(e) => {
        if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
          e.preventDefault();
          onClose();
        }
      }}
    >
      <div ref={boxRef} className="modal-box max-w-4xl max-h-[calc(100dvh-14rem)] overflow-y-auto">
        <button
          className="btn btn-lg md:btn-md btn-circle btn-ghost absolute right-2 top-2"
          onClick={onClose}
        >
          ✕
        </button>
        <h3 className="text-lg font-bold mb-4">About Game of Synth</h3>

        <div className="flex flex-col gap-4">
          <section>
            <h4 className="font-semibold mb-1">What is Conway&apos;s Game of Life?</h4>
            <p className="text-base-content/70 leading-relaxed">
              Conway&apos;s Game of Life is a zero-player cellular automaton devised by
              mathematician John Conway in 1970. It takes place on an infinite grid of square cells,
              each of which is either alive or dead. From an initial configuration, the grid evolves
              through discrete generations entirely on its own — no further input required.
            </p>
          </section>

          <section>
            <h4 className="font-semibold mb-1">The Rules</h4>
            <p className="text-base-content/70 leading-relaxed mb-2">
              Every generation, each cell is updated simultaneously according to four rules:
            </p>
            <ul className="list-disc list-inside text-base-content/70 leading-relaxed flex flex-col gap-1">
              <li>
                <strong className="text-base-content">Underpopulation</strong> — a live cell with
                fewer than 2 live neighbors dies.
              </li>
              <li>
                <strong className="text-base-content">Survival</strong> — a live cell with 2 or 3
                live neighbors survives.
              </li>
              <li>
                <strong className="text-base-content">Overpopulation</strong> — a live cell with
                more than 3 live neighbors dies.
              </li>
              <li>
                <strong className="text-base-content">Reproduction</strong> — a dead cell with
                exactly 3 live neighbors becomes alive.
              </li>
            </ul>
          </section>

          <section>
            <h4 className="font-semibold mb-1">Complexity &amp; Computation</h4>
            <p className="text-base-content/70 leading-relaxed mb-2">
              The Game of Life is Turing complete: any computation a computer can perform can, in
              principle, be encoded as a starting grid configuration. This was demonstrated by
              constructing logic gates and memory out of gliders and other patterns, eventually
              assembling a working universal computer within the grid itself.
            </p>
            <p className="text-base-content/70 leading-relaxed mb-2">
              Stephen Wolfram&apos;s classification of cellular automata places the Game of Life in{' '}
              <strong className="text-base-content">Class IV</strong> — systems that sit at the
              boundary between order and chaos, producing localized structures that interact in
              complex, long-lasting ways. This &ldquo;edge of chaos&rdquo; is where non-trivial
              computation tends to emerge.
            </p>
            <p className="text-base-content/70 leading-relaxed">
              A direct consequence of Turing completeness is undecidability: there is no general
              algorithm that can determine, from an arbitrary starting configuration, whether a
              population will eventually die out, stabilize, or grow forever. The question is
              equivalent to the halting problem.
            </p>
          </section>

          <section>
            <h4 className="font-semibold mb-1">Why It Matters</h4>
            <p className="text-base-content/70 leading-relaxed">
              The Game of Life has influenced ideas in artificial life, philosophy of mind, and the
              study of complex systems — the notion that rich, seemingly purposeful behavior can
              arise from the blind application of a handful of local rules. Conway himself was
              reportedly surprised by the depth his simple system turned out to have.
            </p>
          </section>

          <section>
            <h4 className="font-semibold mb-1">Game of Synth — the Audio Layer</h4>
            <p className="text-base-content/70 leading-relaxed mb-2">
              This app adds a synthesizer to the automaton. Each generation, cells that are born or
              that die trigger a brief FM synthesis voice. Where a cell lives on the grid determines
              what it sounds like:
            </p>
            <ul className="list-disc list-inside text-base-content/70 leading-relaxed flex flex-col gap-1">
              <li>
                <strong className="text-base-content">Column → pitch</strong> — left edge maps to
                MIDI 36 (C2, ~65 Hz), right edge to MIDI 84 (C6, ~1047 Hz).
              </li>
              <li>
                <strong className="text-base-content">Row → filter cutoff</strong> — top of the grid
                is dark and muted (~300 Hz), bottom is bright and open (~9000 Hz).
              </li>
            </ul>
            <p className="text-base-content/70 leading-relaxed mt-2">
              Birth voices sweep upward in pitch and use a bright, metallic timbre. Death voices
              sweep downward and are filtered darker. Up to 8 simultaneous voices are mixed each
              tick and run through a limiter to keep the output clean.
            </p>
          </section>

          <a
            className="link link-primary"
            href="https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more on Wikipedia →
          </a>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop" onClick={onClose}>
        <button>close</button>
      </form>
    </dialog>
  );
}
