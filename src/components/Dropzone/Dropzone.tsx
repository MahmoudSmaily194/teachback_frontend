import { useRef, useState } from 'react';
import type { DragEvent, KeyboardEvent } from 'react';
import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import styles from './Dropzone.module.css';

interface DropzoneProps { onFile: (file: File) => void; }

export default function Dropzone({ onFile }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const open = () => inputRef.current?.click();

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  };

  return (
    <div
      role="button" tabIndex={0} aria-label="Upload lecture PDF by dragging and dropping or browsing"
      className={`${styles.zone} ${dragging ? styles.dragging : ''}`}
      onClick={open} onKeyDown={onKey}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }} />
      <div className={styles.iconBox}><Icon name="upload_file" size={22} /></div>
      <div className={styles.text}>
        <p className={styles.title}>Drag and drop your lecture PDF here</p>
        <p className={styles.sub}>Works with lecture slides, course handouts, or reading notes from any subject.</p>
      </div>
      <Button variant="secondary" icon="folder_open" onClick={(e) => { e.stopPropagation(); open(); }}>Browse PDF</Button>
    </div>
  );
}
