import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../Button/Button';
import styles from './ExplanationForm.module.css';

interface ExplanationFormProps { disabled?: boolean; onSend: (text: string) => void; onHint: () => void; onNext: () => void; }

export default function ExplanationForm({ disabled, onSend, onHint, onNext }: ExplanationFormProps) {
  const [text, setText] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || disabled) return;
    onSend(value);
    setText('');
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.labelRow}>
        <label htmlFor="explanation-input" className={styles.label}>Explain to Lina in your own words</label>
        <span className={styles.helper}>Focus on cause and effect rather than memorizing formulas</span>
      </div>
      <textarea id="explanation-input" rows={3} className={styles.textarea} value={text} disabled={disabled}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your explanation here—for example, what happens to the real interest rate if the central bank raises the nominal rate by 1.5% instead..." />
      <div className={styles.actions}>
        <div className={styles.secondary}>
          <Button variant="secondary" icon="lightbulb" onClick={onHint} disabled={disabled}>Ask for a hint</Button>
          <Button variant="secondary" onClick={onNext} disabled={disabled}>Move to next concept</Button>
        </div>
        <Button type="submit" icon="send" large disabled={disabled}>Send Explanation</Button>
      </div>
    </form>
  );
}
