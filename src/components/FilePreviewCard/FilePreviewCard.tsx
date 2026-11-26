import Icon from '../Icon/Icon';
import Badge from '../Badge/Badge';
import Button from '../Button/Button';

import type { UploadedFile } from '../../types';
import styles from './FilePreviewCard.module.css';

interface FilePreviewCardProps { file: UploadedFile; onReplace: () => void; onRemove: () => void; }

export default function FilePreviewCard({ file, onReplace, onRemove }: FilePreviewCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.info}>
          <div className={styles.pdfIcon}><Icon name="picture_as_pdf" size={22} /></div>
          <div className={styles.meta}>
            <div className={styles.nameRow}>
              <h3 className={styles.name}>{file.name}</h3>
              <Badge variant="success" icon="check_circle">Extracted</Badge>
            </div>
            <p className={styles.sub}>{file.meta}</p>
          </div>
        </div>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onReplace}>Replace</Button>
          <Button variant="icon" icon="close" aria-label="Remove uploaded file" onClick={onRemove} />
        </div>
      </div>

    </article>
  );
}
