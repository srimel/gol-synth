import type { ReactNode } from 'react';

interface Props {
  label: string;
  shortcut?: string;
  children: ReactNode;
  className?: string;
}

export function Tooltip({ label, shortcut, children, className }: Props) {
  const tip = shortcut ? `${label} [${shortcut}]` : label;
  return (
    <div className={`tooltip tooltip-top font-mono ${className ?? ''}`} data-tip={tip}>
      {children}
    </div>
  );
}
