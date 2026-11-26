import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dropzone from '../../components/Dropzone/Dropzone';
import FilePreviewCard from '../../components/FilePreviewCard/FilePreviewCard';
import TopicCard from '../../components/TopicCard/TopicCard';
import SessionStartBar from '../../components/SessionStartBar/SessionStartBar';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import { api, errorMessage, toTopic, toUploadedFile } from '../../api/client';
import type { ApiDocument } from '../../api/client';
import { PATHS } from '../../routes/paths';
import type { Topic, UploadedFile } from '../../types';
import styles from './UploadLecturePage.module.css';

type Stage = 'idle' | 'uploading' | 'analyzing' | 'starting';

const STAGE_TEXT: Record<Exclude<Stage, 'idle'>, string> = {
  uploading: 'Uploading your lecture…',
  analyzing: 'Extracting topics from your lecture…',
  starting: 'Starting your session…',
};

export default function UploadLecturePage() {
  const navigate = useNavigate();
  const replaceInput = useRef<HTMLInputElement>(null);
  const [doc, setDoc] = useState<ApiDocument | null>(null);
  const [file, setFile] = useState<UploadedFile | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selected, setSelected] = useState<Topic | null>(null);
  const [stage, setStage] = useState<Stage>('idle');
  const [error, setError] = useState<string | null>(null);

  const busy = stage !== 'idle';

  const loadTopics = async (uploaded: ApiDocument) => {
    setStage('analyzing');
    setError(null);
    try {
      const mapped = (await api.getTopics(uploaded.id)).map(toTopic);
      setFile(toUploadedFile(uploaded, mapped.length));
      setTopics(mapped);
      setSelected(mapped[0] ?? null);
    } catch (e) {
      setTopics([]);
      setSelected(null);
      setError(`${errorMessage(e)} Your lecture was uploaded, so you can retry without uploading again.`);
    } finally {
      setStage('idle');
    }
  };

  const handleFile = async (f: File) => {
    if (busy) return; // ignore new files while a previous one is still processing
    setStage('uploading');
    setError(null);
    let uploaded: ApiDocument;
    try {
      uploaded = await api.uploadDocument(f);
    } catch (e) {
      setError(errorMessage(e));
      setStage('idle');
      return;
    }
    setDoc(uploaded);
    setFile(toUploadedFile(uploaded, 0));
    await loadTopics(uploaded);
  };

  const removeFile = () => {
    if (busy) return;
    setDoc(null);
    setFile(null);
    setTopics([]);
    setSelected(null);
    setError(null);
  };

  const startSession = async () => {
    if (!doc || !selected || busy) return;
    setStage('starting');
    setError(null);
    try {
      const session = await api.createSession(doc.id, selected.id);
      navigate(`${PATHS.session}?id=${session.id}`);
    } catch (e) {
      setError(errorMessage(e));
      setStage('idle');
    }
  };

  return (
    <main className={styles.main}>
      <section className={styles.header}>
        <h1 className={styles.h1}>Upload Lecture Material</h1>
        <p className={styles.lead}>Upload your lecture PDF to extract key topics, choose one to teach, and explain it to Lina in your own words.</p>
      </section>

      <section aria-labelledby="upload-heading" className={styles.block}>
        <div className={styles.row}>
          <h2 id="upload-heading" className={styles.h2}>Lecture Document</h2>
          <span className={styles.hint}>PDF up to 25 MB</span>
        </div>

        {busy ? (
          <div className={styles.processing} role="status" aria-live="polite">
            <p className={styles.h2}>{STAGE_TEXT[stage as Exclude<Stage, 'idle'>]}</p>
            <p className={styles.hint}>
              Please wait. You can upload another lecture after this finishes.
            </p>
          </div>
        ) : (
          <>
            <Dropzone onFile={handleFile} />
            {file && (
              <>
                <input
                  ref={replaceInput}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                    e.target.value = '';
                  }}
                />
                <FilePreviewCard file={file} onReplace={() => replaceInput.current?.click()} onRemove={removeFile} />
              </>
            )}
          </>
        )}

        <p className={styles.hint}>
          Your lecture text and explanations are sent to an external AI provider. Use fictional or public material only.
        </p>
        {error && <p role="alert" className={styles.error}>{error}</p>}
        {!busy && doc && topics.length === 0 && (
          <Button variant="secondary" icon="refresh" onClick={() => loadTopics(doc)}>
            Retry topic extraction
          </Button>
        )}
      </section>

      {file && topics.length > 0 && !busy && (
        <section aria-labelledby="topics-heading" className={styles.block}>
          <div className={styles.row}>
            <div className={styles.titleGroup}>
              <h2 id="topics-heading" className={styles.h2}>Extracted Topics</h2>
              <p className={styles.sub}>Select one topic from your uploaded lecture to begin teaching Lina.</p>
            </div>
            <Badge variant="primary">{topics.length} topics extracted</Badge>
          </div>
          <div className={styles.grid}>
            {topics.map((t) => (
              <TopicCard key={t.id} topic={t} selected={t.id === selected?.id} onSelect={setSelected} />
            ))}
          </div>
        </section>
      )}

      <SessionStartBar
        disabled={!doc || !selected || busy}
        onStart={startSession}
        title={selected ? `Teach Lina: ${selected.title}` : 'Upload a lecture PDF to begin'}
        meta={`The student explains. Lina asks. The student discovers.${selected ? ` · ${selected.concepts} key concepts queued` : ''}`}
      />
    </main>
  );
}