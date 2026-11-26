import type { ReactNode } from 'react';
import Icon from '../Icon/Icon';
import styles from './ConceptCard.module.css';

interface ConceptCardProps { title: string; reference: string; verified?: boolean; children: ReactNode; }

export default function ConceptCard({ title, reference, verified = true, children }: ConceptCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3 className={styles.title}>{title}</h3>
        <span className={`${styles.ref} ${verified ? styles.verified : styles.unverified}`}>
          <Icon name={verified ? 'verified' : 'info'} size={12} />
          <span>{reference}</span>
        </span>
      </div>
      {children}
    </article>
  );
}
