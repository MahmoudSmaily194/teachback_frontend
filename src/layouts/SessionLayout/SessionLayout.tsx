import { Outlet } from 'react-router-dom';
import styles from './SessionLayout.module.css';

export default function SessionLayout() {
  return (
    <div className={styles.shell}>
      <Outlet />
    </div>
  );
}
