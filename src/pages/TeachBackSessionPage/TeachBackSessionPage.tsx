import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SessionHeader from '../../components/SessionHeader/SessionHeader';
import ChatMessage from '../../components/ChatMessage/ChatMessage';
import ExplanationForm from '../../components/ExplanationForm/ExplanationForm';
import UnderstandingChecklist from '../../components/UnderstandingChecklist/UnderstandingChecklist';
import Avatar from '../../components/Avatar/Avatar';
import Icon from '../../components/Icon/Icon';
import {
  api, errorMessage, toChecklistItems, toMessage,
} from '../../api/client';
import type { ApiSession } from '../../api/client';
import { PATHS } from '../../routes/paths';
import type { ChecklistItem, Message } from '../../types';
import styles from './TeachBackSessionPage.module.css';

export default function TeachBackSessionPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const sessionId = params.get('id');

  const [session, setSession] = useState<ApiSession | null>(null);
  const [fileName, setFileName] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Load the session from the URL (?id=...) on mount.
  useEffect(() => {
    if (!sessionId) {
      navigate(PATHS.upload, { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const s = await api.getSession(sessionId);
        const doc = await api.getDocument(s.documentId);
        if (cancelled) return;
        setSession(s);
        setFileName(doc.fileName);
        setMessages(s.messages.map(toMessage));
        setChecklist(toChecklistItems(s.checklist));
      } catch (e) {
        if (!cancelled) setError(errorMessage(e));
      }
    })();
    return () => { cancelled = true; };
  }, [sessionId, navigate]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  if (!session) {
    return <main className={styles.main}><p>{error ?? 'Loading session…'}</p></main>;
  }

  const paused = session.state === 'Paused';
  const understood = checklist.filter((c) => c.status === 'understood').length;

  // Wraps each action: busy flag + error display.
  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const send = (text: string) => run(async () => {
    const r = await api.sendMessage(session.id, text);
    setMessages((prev) => [...prev, toMessage(r.studentMessage), toMessage(r.linaMessage)]);
    setChecklist(toChecklistItems(r.checklist));
    if (r.evaluationFailed) setError('Lina could not evaluate that explanation. Try again.');
  });

  const hint = () => run(async () => {
    const r = await api.hint(session.id);
    setMessages((prev) => [...prev, toMessage(r.message)]);
  });

  const nextConcept = () => run(async () => {
    const r = await api.nextConcept(session.id);
    setMessages((prev) => [...prev, toMessage(r.message)]);
    setChecklist(toChecklistItems(r.checklist));
  });

  const togglePause = () => run(async () => {
    const updated = paused ? await api.resume(session.id) : await api.pause(session.id);
    setSession(updated);
  });

  const endAndReport = () => run(async () => {
    await api.end(session.id);
    navigate(`${PATHS.gapReport}?id=${session.id}`);
  });

  return (
    <>
      <SessionHeader
        topicTitle={session.topic.title}
        fileName={fileName}
        understood={understood}
        total={checklist.length}
        paused={paused}
        onTogglePause={togglePause}
        onEnd={endAndReport}
      />
      <main className={styles.main}>
        <section aria-label="TeachBack conversation with Lina" className={styles.conversation}>
          <div className={styles.roleBar}>
            <div className={styles.roleLeft}>
              <Avatar icon="psychology_alt" size={40} tone="lina" />
              <div className={styles.roleText}>
                <div className={styles.nameRow}>
                  <h2 className={styles.name}>Lina</h2>
                  <span className={styles.chip}>Curious Student</span>
                </div>
                <p className={styles.tagline}>The student explains. Lina asks. The student discovers.</p>
              </div>
            </div>
            <div className={styles.role}>
              <Icon name="record_voice_over" size={12} className={styles.roleIcon} />
              <span>Your Role: Teacher</span>
            </div>
          </div>

          <div className={styles.thread}>
            {messages.map((m) => <ChatMessage key={m.id} message={m} />)}
            <div ref={endRef} />
          </div>

          {error && <p role="alert" className={styles.error}>{error}</p>}

          <ExplanationForm
            disabled={paused || busy}
            onSend={send}
            onHint={hint}
            onNext={nextConcept}
          />
        </section>

        <div className={styles.side}>
          <UnderstandingChecklist items={checklist} onGenerateReport={endAndReport} />
        </div>
      </main>
    </>
  );
}