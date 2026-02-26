import { useEffect } from 'react';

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
    <dialog open className="modal z-[300] p-4">
      <div className="modal-box font-mono bg-base-100/95 border border-primary/30 backdrop-blur-[12px] w-full max-w-[560px] max-h-[80vh] flex flex-col p-0 rounded-[10px]">
        <div className="flex items-center justify-between px-6 pt-5 pb-4 text-primary text-[14px] border-b border-primary/[0.12] shrink-0">
          <span>About Game of Synth</span>
          <button
            className="btn btn-ghost btn-sm btn-circle text-neutral-content hover:text-base-content"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 flex flex-col gap-5 text-[13px]">
          <section>
            <h2 className="text-primary font-bold text-[13px] mb-2 tracking-[0.03em]">
              What is Conway&apos;s Game of Life?
            </h2>
            <p className="text-neutral-content leading-relaxed mb-2">
              Conway&apos;s Game of Life is a zero-player cellular automaton devised by
              mathematician John Conway in 1970. It takes place on an infinite grid of square cells,
              each of which is either alive or dead. From an initial configuration, the grid evolves
              through discrete generations entirely on its own — no further input required.
            </p>
          </section>

          <section>
            <h2 className="text-primary font-bold text-[13px] mb-2 tracking-[0.03em]">The Rules</h2>
            <p className="text-neutral-content leading-relaxed mb-2">
              Every generation, each cell is updated simultaneously according to four rules:
            </p>
            <ul className="text-neutral-content leading-relaxed flex flex-col gap-1 pl-[18px] list-disc mb-2">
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
            <p className="text-neutral-content leading-relaxed">
              That&apos;s it. Everything else emerges from these four rules.
            </p>
          </section>

          <section>
            <h2 className="text-primary font-bold text-[13px] mb-2 tracking-[0.03em]">
              Complexity &amp; Computation
            </h2>
            <p className="text-neutral-content leading-relaxed mb-2">
              The Game of Life is Turing complete: any computation a computer can perform can, in
              principle, be encoded as a starting grid configuration. This was demonstrated by
              constructing logic gates and memory out of gliders and other patterns, eventually
              assembling a working universal computer within the grid itself.
            </p>
            <p className="text-neutral-content leading-relaxed mb-2">
              Stephen Wolfram&apos;s classification of cellular automata places the Game of Life in{' '}
              <strong className="text-base-content">Class IV</strong> — systems that sit at the
              boundary between order and chaos, producing localized structures that interact in
              complex, long-lasting ways. This &ldquo;edge of chaos&rdquo; is where non-trivial
              computation tends to emerge.
            </p>
            <p className="text-neutral-content leading-relaxed">
              A direct consequence of Turing completeness is undecidability: there is no general
              algorithm that can determine, from an arbitrary starting configuration, whether a
              population will eventually die out, stabilize, or grow forever. The question is
              equivalent to the halting problem.
            </p>
          </section>

          <section>
            <h2 className="text-primary font-bold text-[13px] mb-2 tracking-[0.03em]">
              Why It Matters
            </h2>
            <p className="text-neutral-content leading-relaxed">
              The Game of Life has influenced ideas in artificial life, philosophy of mind, and the
              study of complex systems — the notion that rich, seemingly purposeful behavior can
              arise from the blind application of a handful of local rules. Conway himself was
              reportedly surprised by the depth his simple system turned out to have.
            </p>
          </section>

          <section>
            <h2 className="text-primary font-bold text-[13px] mb-2 tracking-[0.03em]">
              Game of Synth — the Audio Layer
            </h2>
            <p className="text-neutral-content leading-relaxed mb-2">
              This app adds a synthesizer to the automaton. Each generation, cells that are born or
              that die trigger a brief FM synthesis voice. Where a cell lives on the grid determines
              what it sounds like:
            </p>
            <ul className="text-neutral-content leading-relaxed flex flex-col gap-1 pl-[18px] list-disc mb-2">
              <li>
                <strong className="text-base-content">Column → pitch</strong> — left edge maps to
                MIDI 36 (C2, ~65 Hz), right edge to MIDI 84 (C6, ~1047 Hz).
              </li>
              <li>
                <strong className="text-base-content">Row → filter cutoff</strong> — top of the grid
                is dark and muted (~300 Hz), bottom is bright and open (~9000 Hz).
              </li>
            </ul>
            <p className="text-neutral-content leading-relaxed">
              Birth voices sweep upward in pitch and use a bright, metallic timbre. Death voices
              sweep downward and are filtered darker. Up to 8 simultaneous voices are mixed each
              tick and run through a limiter to keep the output clean.
            </p>
          </section>

          <a
            className="text-primary text-[13px] no-underline hover:underline mt-1 inline-block"
            href="https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more on Wikipedia →
          </a>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
}
