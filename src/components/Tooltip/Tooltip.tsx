import type { ReactNode } from 'react';

interface Props {
  label: string;
  shortcut?: string;
  children: ReactNode;
  className?: string;
}

export function Tooltip({ label, shortcut, children, className }: Props) {
  return (
    <div className={`relative inline-flex group/tip ${className ?? ''}`}>
      {children}
      <div className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 bg-[rgba(8,8,8,0.95)] border border-primary/30 rounded-[5px] px-2 py-1 whitespace-nowrap font-mono text-[12px] text-base-content/80 pointer-events-none opacity-0 [@media(hover:hover)]:group-hover/tip:opacity-100 transition-opacity duration-[120ms] flex items-center gap-1.5 z-[200]">
        {label}
        {shortcut && (
          <span className="bg-primary/[0.12] border border-primary/35 rounded-[3px] px-[5px] py-[1px] text-primary text-[11px]">
            {shortcut}
          </span>
        )}
      </div>
    </div>
  );
}
