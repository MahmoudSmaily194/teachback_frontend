import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import ProgressBar from '../ProgressBar/ProgressBar';
import { PATHS } from '../../routes/paths';
import styles from './SessionHeader.module.css';

interface SessionHeaderProps {
  topicTitle: string;
  fileName: string;
  understood: number;
  total: number;
  paused: boolean;
  onTogglePause: () => void;
  onEnd: () => void;
}

export default function SessionHeader({ topicTitle, fileName, understood, total, paused, onTogglePause, onEnd }: SessionHeaderProps) {
  const pct = Math.round((understood / total) * 100);
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link to={PATHS.upload} className={styles.back}>
            <Icon name="arrow_back" />
            <span>Topics</span>
          </Link>
          <div className={styles.divider} aria-hidden="true" />
          <div className={styles.brand}>
            <span className={styles.logo}><Icon name="school" /></span>
            <div className={styles.titles}>
              <h1 className={styles.title}>{topicTitle}</h1>
              <p className={styles.sub}>{fileName} · Teaching Lina</p>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.progress}>
            <div className={styles.progressText}>
              <span className={styles.progressLabel}>Session Progress</span>
              <span className={styles.progressCount}>{understood} / {total} Understood</span>
            </div>
            <ProgressBar value={pct} label={`${understood} of ${total} concepts understood`} />
          </div>
          <div className={styles.controls}>
            <Button variant="secondary" icon={paused ? 'play_arrow' : 'pause'} onClick={onTogglePause}>
              {paused ? 'Resume' : 'Pause'}
            </Button>
            <Button icon="assessment" onClick={onEnd}>End Session</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
