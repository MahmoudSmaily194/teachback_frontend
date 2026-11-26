import Avatar from '../Avatar/Avatar';
import Badge from '../Badge/Badge';
import type { Message } from '../../types';
import styles from './ChatMessage.module.css';

export default function ChatMessage({ message }: { message: Message }) {
  const isStudent = message.role === 'student';
  return (
    <article className={`${styles.row} ${isStudent ? styles.student : styles.lina}`}>
      {!isStudent && <div className={styles.avatarWrap}><Avatar icon="psychology_alt" size={32} tone="lina" /></div>}
      <div className={styles.col}>
        <div className={styles.meta}>
          {isStudent ? (
            <>
              <span className={styles.time}>{message.time}</span>
              <span className={styles.studentName}>You (Teacher)</span>
            </>
          ) : (
            <>
              <span className={styles.name}>Lina</span>
              <span className={styles.time}>{message.time}</span>
              {message.tag && (
                <Badge variant={message.tag.variant === 'warning' ? 'warning' : 'outline'} icon={message.tag.variant === 'warning' ? 'help' : undefined}>
                  {message.tag.label}
                </Badge>
              )}
            </>
          )}
        </div>
        <div className={styles.bubble}>
          <p className={styles.text}>{message.text}</p>
        </div>
      </div>
      {isStudent && <div className={styles.avatarWrap}><Avatar initials="AC" size={32} tone="student" /></div>}
    </article>
  );
}
