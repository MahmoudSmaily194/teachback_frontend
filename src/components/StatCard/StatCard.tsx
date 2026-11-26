import Icon from '../Icon/Icon';
import styles from './StatCard.module.css';

interface StatCardProps { label: string; value: number; total: number; icon: string; tone: 'success' | 'warning' | 'error' | 'neutral'; }

export default function StatCard({ label, value, total, icon, tone }: StatCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        <span className={`${styles.icon} ${styles[tone]}`}><Icon name={icon} /></span>
      </div>
      <div className={styles.bottom}>
        <span className={styles.value}>{value}</span>
        <span className={styles.unit}>of {total} concepts</span>
      </div>
    </article>
  );
}
