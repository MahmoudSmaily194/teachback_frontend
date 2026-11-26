import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import { PATHS } from '../../routes/paths';
import styles from './ReviewRecommendations.module.css';

const steps = [
  { title: '1. Revisit the Taylor Principle', text: 'Read Page 7 (Slide 16) on the Fisher equation and trace why raising nominal rates 1-for-1 with inflation fails to raise real borrowing costs.' },
  { title: '2. Connect r* to Long-Run Shifts', text: 'Review Page 8 (Slide 19) to practice explaining how productivity and savings trends move the neutral real rate.' },
  { title: '3. Cover Policy Lags Next', text: 'Read Page 9 before restarting so you can teach Lina why monetary policy operates with 12–18 month lags.' },
];

export default function ReviewRecommendations() {
  return (
    <aside aria-label="Review recommendations" className={styles.aside}>
      <section className={styles.card}>
        <div className={styles.head}>
          <span className={styles.iconBox}><Icon name="menu_book" /></span>
          <h2 className={styles.title}>Review Recommendations</h2>
        </div>
        <p className={styles.intro}>Prioritized steps based on your session with Lina and verified lecture sections:</p>
        <ol className={styles.list}>
          {steps.map((s) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.stepTitle}>{s.title}</span>
              <p className={styles.stepText}>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.actions}>
          <Button to={PATHS.upload} icon="replay" large fullWidth>Practice Again</Button>
          <Button to={PATHS.upload} variant="secondary" fullWidth>Back to My Lecture</Button>
        </div>
      </section>
    </aside>
  );
}
