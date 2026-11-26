import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/Button/Button';
import Icon from '../../components/Icon/Icon';
import StatCard from '../../components/StatCard/StatCard';
import ConceptSection from '../../components/ConceptSection/ConceptSection';
import ConceptCard from '../../components/ConceptCard/ConceptCard';
import Callout from '../../components/Callout/Callout';
import ReviewRecommendations from '../../components/ReviewRecommendations/ReviewRecommendations';
import { api, errorMessage } from '../../api/client';
import type { ApiFinalStatus, ApiReport, ApiSession } from '../../api/client';
import { PATHS } from '../../routes/paths';
import styles from './GapReportPage.module.css';

const SECTIONS: {
  status: ApiFinalStatus;
  id: string;
  title: string;
  badgeIcon: string;
  variant: 'success' | 'warning' | 'error' | 'neutral';
}[] = [
  { status: 'Understood', id: 'section-understood', title: 'Understood', badgeIcon: 'check_circle', variant: 'success' },
  { status: 'Partial', id: 'section-partial', title: 'Partially Understood', badgeIcon: 'help', variant: 'warning' },
  { status: 'Incorrect', id: 'section-incorrect', title: 'Incorrect', badgeIcon: 'error', variant: 'error' },
  { status: 'NotAddressed', id: 'section-not-addressed', title: 'Not Addressed', badgeIcon: 'radio_button_unchecked', variant: 'neutral' },
];

export default function GapReportPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const sessionId = params.get('id');

  const [report, setReport] = useState<ApiReport | null>(null);
  const [session, setSession] = useState<ApiSession | null>(null);
  const [fileName, setFileName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      navigate(PATHS.upload, { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const [r, s] = await Promise.all([api.getReport(sessionId), api.getSession(sessionId)]);
        const doc = await api.getDocument(s.documentId);
        if (cancelled) return;
        setReport(r);
        setSession(s);
        setFileName(doc.fileName);
      } catch (e) {
        if (!cancelled) setError(errorMessage(e));
      }
    })();
    return () => { cancelled = true; };
  }, [sessionId, navigate]);

  const practiceAgain = async () => {
    if (!session) return;
    setBusy(true);
    setError(null);
    try {
      const next = await api.createSession(session.documentId, session.topic.id);
      navigate(`${PATHS.session}?id=${next.id}`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  };

  if (!report || !session) {
    return <main className={styles.main}><p>{error ?? 'Loading report…'}</p></main>;
  }

  const { summary, statistics } = report;
  const minutes = Math.max(1, Math.round(statistics.durationSeconds / 60));
  const completed = new Date(statistics.generatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <main className={styles.main}>
      <section className={styles.header}>
        <div className={styles.headText}>
          <div className={styles.metaRow}>
            <span className={styles.tag}><Icon name="assessment" size={12} /><span>TeachBack Gap Report</span></span>
            <span className={styles.date}>Completed {completed} · {minutes} min session</span>
          </div>
          <h1 className={styles.h1}>{session.topic.title}</h1>
          <p className={styles.lead}>
            Based on your explanation of <strong>{fileName}</strong>. Review where your understanding is solid and which concepts need another pass.
          </p>
          {error && <p role="alert" className={styles.error}>{error}</p>}
        </div>
        <div className={styles.actions}>
          <Button to={PATHS.upload} variant="secondary" icon="arrow_back">Back to My Lecture</Button>
          <Button onClick={practiceAgain} disabled={busy} icon="replay" large>Practice Again</Button>
        </div>
      </section>

      <section aria-label="Concept breakdown summary" className={styles.stats}>
        <StatCard label="Understood" value={summary.understood} total={summary.totalConcepts} icon="check_circle" tone="success" />
        <StatCard label="Partially Understood" value={summary.partial} total={summary.totalConcepts} icon="help" tone="warning" />
        <StatCard label="Incorrect" value={summary.incorrect} total={summary.totalConcepts} icon="error" tone="error" />
        <StatCard label="Not Addressed" value={summary.notAddressed} total={summary.totalConcepts} icon="radio_button_unchecked" tone="neutral" />
      </section>

      <div className={styles.layout}>
        <div className={styles.sections}>
          {SECTIONS.map((sec) => {
            const items = report.gaps.filter((g) => g.status === sec.status);
            if (items.length === 0) return null;
            return (
              <ConceptSection
                key={sec.id}
                id={sec.id}
                title={sec.title}
                badge={`${items.length} concept${items.length === 1 ? '' : 's'}`}
                badgeIcon={sec.badgeIcon}
                variant={sec.variant}
              >
                {items.map((g) => {
                  const notAddressed = g.status === 'NotAddressed';
                  const calloutVariant = g.status === 'Incorrect' ? 'error' : g.status === 'Partial' ? 'warning' : 'neutral';
                  return (
                    <ConceptCard
                      key={g.conceptId}
                      title={g.conceptTitle}
                      reference={notAddressed ? 'Evidence Unavailable · Not Covered' : `Verified Reference · Page ${g.pageNumber}`}
                      verified={!notAddressed}
                    >
                      <p className={styles.body}>{g.reason}</p>
                      {g.studentQuote && (
                        <Callout label="Supporting Evidence from Your Explanation" italic>{g.studentQuote}</Callout>
                      )}
                      {g.status !== 'Understood' && (
                        <Callout label="Recommended Next Step" variant={calloutVariant}>{g.recommendedAction}</Callout>
                      )}
                    </ConceptCard>
                  );
                })}
              </ConceptSection>
            );
          })}
        </div>

        <div className={styles.side}>
          <ReviewRecommendations />
        </div>
      </div>
    </main>
  );
}