import { Tooltip } from '../Tooltip/Tooltip';

interface Props {
  running: boolean;
  muted: boolean;
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onMuteToggle: () => void;
}

const PlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path
      fillRule="evenodd"
      d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653z"
      clipRule="evenodd"
    />
  </svg>
);

const PauseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path
      fillRule="evenodd"
      d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25z"
      clipRule="evenodd"
    />
  </svg>
);

const ShuffleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path
      fillRule="evenodd"
      d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918z"
      clipRule="evenodd"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path
      fillRule="evenodd"
      d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9z"
      clipRule="evenodd"
    />
  </svg>
);

const SpeakerOnIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06z" />
    <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.06z" />
  </svg>
);

const SpeakerOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-[1.2em]"
  >
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM17.78 9.22a.75.75 0 1 0-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 1 0 1.06-1.06L20.56 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-1.72 1.72-1.72-1.72z" />
  </svg>
);

export function ControlBar({
  running,
  muted,
  onToggleRunning,
  onSeed,
  onClear,
  onMuteToggle,
}: Props) {
  const btnBase = 'btn btn-sm btn-outline btn-primary font-mono';
  const btnMuted = 'btn btn-sm btn-outline btn-error font-mono';

  return (
    <>
      {/* ── Desktop (md+): floating horizontal menu pill ── */}
      <div className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 bg-[rgba(8,8,8,0.88)] border border-primary/20 rounded-[10px] px-[18px] py-2.5 backdrop-blur-[10px] text-neutral-content font-mono text-[13px] select-none z-[100]">
        <ul className="menu menu-horizontal p-0 gap-1">
          <li>
            <Tooltip label={running ? 'Pause' : 'Play'} shortcut="Space">
              <button className={`${btnBase} text-base min-w-[38px]`} onClick={onToggleRunning}>
                {running ? '⏸' : '▶'}
              </button>
            </Tooltip>
          </li>
          <li>
            <Tooltip label="Random" shortcut="R">
              <button className={btnBase} onClick={onSeed}>
                Random
              </button>
            </Tooltip>
          </li>
          <li>
            <Tooltip label="Clear" shortcut="C">
              <button className={btnBase} onClick={onClear}>
                Clear
              </button>
            </Tooltip>
          </li>
          <li>
            <Tooltip label={muted ? 'Unmute' : 'Mute'} shortcut="M">
              <button className={muted ? btnMuted : btnBase} onClick={onMuteToggle}>
                {muted ? '🔇' : '🔊'}
              </button>
            </Tooltip>
          </li>
        </ul>
      </div>

      {/* ── Mobile (<md): DaisyUI dock ── */}
      <div className="dock md:hidden border-t border-primary/20 z-[100]">
        <button className={running ? 'dock-active' : undefined} onClick={onToggleRunning}>
          {running ? <PauseIcon /> : <PlayIcon />}
          <span className="dock-label">{running ? 'Pause' : 'Play'}</span>
        </button>
        <button onClick={onSeed}>
          <ShuffleIcon />
          <span className="dock-label">Random</span>
        </button>
        <button onClick={onClear}>
          <TrashIcon />
          <span className="dock-label">Clear</span>
        </button>
        <button className={muted ? 'dock-active' : undefined} onClick={onMuteToggle}>
          {muted ? <SpeakerOffIcon /> : <SpeakerOnIcon />}
          <span className="dock-label">{muted ? 'Unmute' : 'Mute'}</span>
        </button>
      </div>
    </>
  );
}
