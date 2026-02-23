import type { ReactNode } from 'react';
import styles from './Tooltip.module.css';

interface Props {
  label: string;
  shortcut?: string;
  children: ReactNode;
}

export function Tooltip({ label, shortcut, children }: Props) {
  return (
    <div className={styles.wrapper}>
      {children}
      <div className={styles.tip}>
        {label}
        {shortcut && <span className={styles.key}>{shortcut}</span>}
      </div>
    </div>
  );
}
