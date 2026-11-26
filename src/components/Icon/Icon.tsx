import styles from './Icon.module.css';

interface IconProps { name: string; size?: number; className?: string; }

export default function Icon({ name, size = 17, className = '' }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${styles.icon} ${className}`} style={{ fontSize: size }} aria-hidden="true">
      {name}
    </span>
  );
}
