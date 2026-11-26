import type { ReactNode } from 'react';
import styles from './Callout.module.css';

interface CalloutProps { label: string; variant?: 'neutral' | 'warning' | 'error'; italic?: boolean; children: ReactNode; }

export default function Callout({ label, variant = 'neutral', italic, children }: CalloutProps) {
  return (
    <div className={`${styles.callout} ${styles[variant]}`}>
      <span className={styles.label}>{label}</span>
      <p className={`${styles.text} ${italic ? styles.italic : ''}`}>{children}</p>
    </div>
  );
}
