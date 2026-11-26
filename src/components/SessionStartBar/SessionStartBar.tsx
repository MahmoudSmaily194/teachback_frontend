import Avatar from '../Avatar/Avatar';
import Button from '../Button/Button';
import styles from './SessionStartBar.module.css';

interface SessionStartBarProps { title: string; meta: string; disabled: boolean; onStart: () => void; }

export default function SessionStartBar({ title, meta, disabled, onStart }: SessionStartBarProps) {
  return (
    <section aria-label="Start session" className={styles.bar}>
      <div className={styles.info}>
        <Avatar icon="psychology_alt" size={44} tone="lina" />
        <div className={styles.text}>
          <p className={styles.title}>{title}</p>
          <p className={styles.meta}>{meta}</p>
        </div>
      </div>
      <Button icon="play_arrow" large disabled={disabled} onClick={onStart} className={styles.cta}>
        Start TeachBack Session
      </Button>
    </section>
  );
}
