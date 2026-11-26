import type { ReactNode } from 'react';
import Icon from '../Icon/Icon';
import styles from './Badge.module.css';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'neutral' | 'primary' | 'outline';

interface BadgeProps { variant?: BadgeVariant; icon?: string; children: ReactNode; }

export default function Badge({ variant = 'neutral', icon, children }: BadgeProps) {
  return (
    <span role="status" className={`${styles.badge} ${styles[variant]}`}>
      {icon && <Icon name={icon} size={12} />}
      <span>{children}</span>
    </span>
  );
}
