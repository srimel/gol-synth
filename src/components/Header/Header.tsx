interface Props {
  onAbout: () => void;
}

export function Header({ onAbout }: Props) {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-[rgba(8,8,8,0.88)] border border-primary/20 rounded-[10px] px-[18px] py-2.5 backdrop-blur-[10px] font-mono text-[13px] select-none z-[100] whitespace-nowrap">
      <span className="text-primary font-bold text-[14px]">Game of Synth</span>
      <button
        className="bg-transparent border-none text-neutral-content font-mono text-[13px] cursor-pointer p-0 transition-colors duration-[120ms] hover:text-primary"
        onClick={onAbout}
      >
        About
      </button>
    </div>
  );
}
