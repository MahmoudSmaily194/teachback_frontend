import { Link, NavLink } from 'react-router-dom';
import Icon from '../Icon/Icon';
import Avatar from '../Avatar/Avatar';
import { PATHS } from '../../routes/paths';
import styles from './Navbar.module.css';

const links = [
  { to: PATHS.upload, label: 'Upload Lecture' },
  { to: PATHS.upload, label: 'Past Sessions' },
  { to: PATHS.gapReport, label: 'Gap Reports' },
];
export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link to={PATHS.upload} className={styles.brand}>
            <span className={styles.logo}><Icon name="school" /></span>
            <span className={styles.brandName}>TeachBack</span>
          </Link>
          <nav aria-label="Primary navigation" className={styles.nav}>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className={styles.right}>
          <div className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            <span>Lina AI Partner Ready</span>
          </div>
          <div className={styles.user}>
            <Avatar initials="AC" />
            <span className={styles.userName}>Alex Chen</span>
          </div>
        </div>
      </div>
    </header>
  );
}
