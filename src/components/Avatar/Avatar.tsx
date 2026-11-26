import Icon from '../Icon/Icon';
import styles from './Avatar.module.css';

interface AvatarProps { initials?: string; icon?: string; size?: number; tone?: 'student' | 'soft' | 'lina'; }

export default function Avatar({ initials, icon, size = 36, tone = 'soft' }: AvatarProps) {
  return (
    <span className={`${styles.avatar} ${styles[tone]}`} style={{ width: size, height: size }} aria-hidden="true">
      {icon ? <Icon name={icon} size={Math.round(size * 0.55)} /> : initials}
    </span>
  );
}
