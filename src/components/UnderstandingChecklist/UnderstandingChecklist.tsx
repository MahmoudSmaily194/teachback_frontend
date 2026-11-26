import Icon from '../Icon/Icon';
import Badge from '../Badge/Badge';
import type { BadgeVariant } from '../Badge/Badge';
import Button from '../Button/Button';
import type { ChecklistItem, ConceptStatus } from '../../types';
import styles from './UnderstandingChecklist.module.css';

const statusMap: Record<ConceptStatus, { label: string; variant: BadgeVariant; icon: string }> = {
  understood: { label: 'Understood', variant: 'success', icon: 'check_circle' },
  clarifying: { label: 'Needs clarification', variant: 'warning', icon: 'help' },
  'in-progress': { label: 'In progress', variant: 'primary', icon: 'pending' },
  'not-explored': { label: 'Not explored', variant: 'neutral', icon: 'radio_button_unchecked' },
};

interface Props { items: ChecklistItem[]; onGenerateReport: () => void; }

export default function UnderstandingChecklist({ items, onGenerateReport }: Props) {
  const count = (s: ConceptStatus) => items.filter((i) => i.status === s).length;
  return (
    <aside aria-label="Understanding Checklist" className={styles.aside}>
      <details open>
        <summary className={styles.summary}>
          <div className={styles.summaryText}>
            <h2 className={styles.title}>Understanding Checklist</h2>
            <p className={styles.sub}>{items.length} key concepts extracted from lecture</p>
          </div>
          <Icon name="expand_more" className={styles.chevron} />
        </summary>
        <div className={styles.body}>
          <div className={styles.stats}>
            <div className={styles.stat}><span>Understood</span><span className={styles.ok}>{count('understood')}</span></div>
            <div className={styles.stat}><span>Clarifying</span><span className={styles.warn}>{count('clarifying')}</span></div>
          </div>
          <ul className={styles.list}>
            {items.map((item) => {
              const s = statusMap[item.status];
              return (
                <li key={item.id} className={`${styles.item} ${item.status === 'clarifying' ? styles.active : ''}`}>
                  <span className={styles.itemTitle}>{item.title}</span>
                  {item.note && <p className={styles.note}>{item.note}</p>}
                  <div className={styles.itemFoot}>
                    <Badge variant={s.variant} icon={s.icon}>{s.label}</Badge>
                    <span className={styles.page}>{item.page}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={styles.footer}>
            <Button variant="secondary" icon="analytics" fullWidth onClick={onGenerateReport}>Generate Gap Report</Button>
          </div>
        </div>
      </details>
    </aside>
  );
}
