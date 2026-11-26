import type { KeyboardEvent } from 'react';
import Icon from '../Icon/Icon';
import type { Topic } from '../../types';
import styles from './TopicCard.module.css';

interface TopicCardProps { topic: Topic; selected: boolean; onSelect: (topic: Topic) => void; }

export default function TopicCard({ topic, selected, onSelect }: TopicCardProps) {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(topic); }
  };
  return (
    <div role="button" tabIndex={0} aria-pressed={selected}
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={() => onSelect(topic)} onKeyDown={onKey}>
      <div className={styles.body}>
        <div className={styles.head}>
          <h3 className={styles.title}>{topic.title}</h3>
          <span className={`${styles.pill} ${selected ? styles.pillOn : ''}`}>
            {selected && <Icon name="check" size={12} />}
            {selected ? 'Selected' : 'Select'}
          </span>
        </div>
        <p className={styles.desc}>{topic.description}</p>
      </div>
      <div className={styles.foot}>
        <span>{topic.concepts} key concepts</span>
        <span>{topic.pages}</span>
      </div>
    </div>
  );
}
