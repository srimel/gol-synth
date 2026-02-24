import styles from './Header.module.css';

interface Props {
  onAbout: () => void;
}

export function Header({ onAbout }: Props) {
  return (
    <div className={styles.header}>
      <span className={styles.title}>Game of Synth</span>
      <button className={styles.aboutLink} onClick={onAbout}>
        About
      </button>
    </div>
  );
}
