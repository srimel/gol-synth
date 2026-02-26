interface Props {
  onAbout: () => void;
  onMenuOpen: () => void;
}

export function Header({ onAbout, onMenuOpen }: Props) {
  return (
    <div className="navbar fixed top-0 left-0 right-0 bg-base-100 z-[100]">
      <div className="navbar-start">
        <button
          className="btn btn-ghost btn-square btn-lg"
          onClick={onMenuOpen}
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>
      <div className="navbar-center">
        <span className="text-primary font-bold text-xl">Game of Synth</span>
      </div>
      <div className="navbar-end">
        <button className="btn btn-ghost btn-lg" onClick={onAbout}>
          About
        </button>
      </div>
    </div>
  );
}
