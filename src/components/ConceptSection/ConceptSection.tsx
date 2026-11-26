import type { ReactNode } from 'react';
import Badge from '../Badge/Badge';
import type { BadgeVariant } from '../Badge/Badge';
import styles from './ConceptSection.module.css';

interface ConceptSectionProps { id: string; title: string; badge: string; badgeIcon: string; variant: BadgeVariant; children: ReactNode; }

export default function ConceptSection({ id, title, badge, badgeIcon, variant, children }: ConceptSectionProps) {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <div className={styles.head}>
        <h2 id={id} className={styles.title}>{title}</h2>
        <Badge variant={variant} icon={badgeIcon}>{badge}</Badge>
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
