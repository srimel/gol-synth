interface Props {
  running: boolean;
  muted: boolean;
  onToggleRunning: () => void;
  onSeed: () => void;
  onClear: () => void;
  onMuteToggle: () => void;
}

const PlayIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653z"
      clipRule="evenodd"
    />
  </svg>
);

const PauseIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25z"
      clipRule="evenodd"
    />
  </svg>
);

const ShuffleIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918z"
      clipRule="evenodd"
    />
  </svg>
);

const TrashIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9z"
      clipRule="evenodd"
    />
  </svg>
);

const SpeakerOnIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06z" />
    <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.06z" />
  </svg>
);

const SpeakerOffIcon = ({ className = 'size-[1.2em]' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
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
  return (
    <>
      {/* ── Desktop (md+): floating horizontal menu pill ── */}
      <div
        className="hidden md:flex fixed bottom-10 left-1/2 -translate-x-1/2 rounded-box select-none z-[100]"
        style={{
          backgroundColor:
            'color-mix(in oklab, var(--color-base-content) 8%, var(--color-base-100))',
        }}
      >
        <ul className="menu menu-horizontal">
          <li className="tooltip tooltip-top" data-tip={`${running ? 'Pause' : 'Play'} [Space]`}>
            <button
              className={running ? 'btn btn-soft btn-warning' : 'btn btn-soft btn-primary'}
              onClick={onToggleRunning}
            >
              {running ? <PauseIcon /> : <PlayIcon />}
            </button>
          </li>
          <li className="tooltip tooltip-top" data-tip="Random [R]">
            <button className="btn btn-soft" onClick={onSeed}>
              Random
            </button>
          </li>
          <li className="tooltip tooltip-top" data-tip="Clear [C]">
            <button className="btn btn-soft" onClick={onClear}>
              Clear
            </button>
          </li>
          <li className="tooltip tooltip-top" data-tip={`${muted ? 'Unmute' : 'Mute'} [M]`}>
            <button
              className={muted ? 'btn btn-soft btn-error' : 'btn btn-soft'}
              onClick={onMuteToggle}
            >
              {muted ? '🔇' : '🔊'}
            </button>
          </li>
        </ul>
      </div>

      {/* ── Mobile (<md): DaisyUI dock ── */}
      <div className="dock dock-xl dock-mobile-lg md:hidden z-[100]">
        <button className={running ? 'dock-active' : undefined} onClick={onToggleRunning}>
          {running ? <PauseIcon className="size-7" /> : <PlayIcon className="size-7" />}
          <span className="dock-label">{running ? 'Pause' : 'Play'}</span>
        </button>
        <button onClick={onSeed}>
          <ShuffleIcon className="size-7" />
          <span className="dock-label">Random</span>
        </button>
        <button onClick={onClear}>
          <TrashIcon className="size-7" />
          <span className="dock-label">Clear</span>
        </button>
        <button className={muted ? 'dock-active' : undefined} onClick={onMuteToggle}>
          {muted ? <SpeakerOffIcon className="size-7" /> : <SpeakerOnIcon className="size-7" />}
          <span className="dock-label">{muted ? 'Unmute' : 'Mute'}</span>
        </button>
      </div>
    </>
  );
}
