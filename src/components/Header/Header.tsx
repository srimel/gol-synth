import { useState } from 'react';
import styles from './Header.module.css';

interface Props {
  onAbout: () => void;
}

export function Header({ onAbout }: Props) {
  const [expanded, setExpanded] = useState(true);

  if (!expanded) {
    return (
      <div className={styles.header}>
        <button
          className={styles.toggleBtn}
          onClick={() => setExpanded(true)}
          aria-label="Expand header"
        >
          ▼
        </button>
      </div>
    );
  }

  return (
    <div className={styles.header}>
      <span className={styles.title}>Game of Synth</span>
      <button className={styles.aboutLink} onClick={onAbout}>
        About
      </button>
      <button
        className={styles.toggleBtn}
        onClick={() => setExpanded(false)}
        aria-label="Collapse header"
      >
        ▲
      </button>
    </div>
  );
}
