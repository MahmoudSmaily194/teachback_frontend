import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'icon';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: Variant;
  icon?: string;
  large?: boolean;
  fullWidth?: boolean;
  to?: string; // renders a react-router <Link> instead of a <button>
  children?: ReactNode;
}

export default function Button({ variant = 'primary', icon, large, fullWidth, to, children, className = '', ...rest }: ButtonProps) {
  const cls = [styles.btn, styles[variant], large ? styles.large : '', fullWidth ? styles.full : '', className].join(' ');
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children && <span className={large ? styles.labelLg : styles.label}>{children}</span>}
    </>
  );
  if (to) return <Link to={to} className={cls}>{content}</Link>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
