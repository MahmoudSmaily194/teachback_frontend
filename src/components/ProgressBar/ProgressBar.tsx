import styles from './ProgressBar.module.css';

interface ProgressBarProps { value: number; label: string; }

export default function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <div className={styles.track} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={styles.fill} style={{ width: `${value}%` }} />
    </div>
  );
}
