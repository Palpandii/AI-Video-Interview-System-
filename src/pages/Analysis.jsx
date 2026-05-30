import { useEffect }         from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useInterview         from '../hooks/useInterview';
import ScoreRing            from '../components/ScoreRing';

const SCORE_DIMS = [
  { key: 'relevanceScore',     label: 'Relevance',     max: 25, color: '#3b82f6' },
  { key: 'communicationScore', label: 'Communication', max: 20, color: '#10b981' },
  { key: 'confidenceScore',    label: 'Confidence',    max: 20, color: '#8b5cf6' },
  { key: 'structureScore',     label: 'Structure',     max: 20, color: '#f59e0b' },
  { key: 'grammarScore',       label: 'Grammar',       max: 15, color: '#06b6d4' },
];

export default function Analysis() {
  const navigate = useNavigate();
  const { interview, answers } = useInterview();

  // FIX #7: navigate in dependency array
  useEffect(() => {
    if (!interview || answers.length === 0) navigate('/dashboard');
  }, [interview, answers, navigate]); // FIX #7

  if (!interview || answers.length === 0) return <div className="spinner" />;

  const overall = Math.round(
    answers.reduce((sum, a) => sum + (a.totalScore || 0), 0) / answers.length
  );

  return (
    <div className="page">

      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '8px' }}>Interview Analysis 📊</h1>
        <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '16px' }}>
          {interview.jobRole} · {interview.category}
        </p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: '#111827', border: '1px solid #1f2937', borderRadius: '16px', padding: '14px 24px' }}>
          <ScoreRing score={overall} size={70} />
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontWeight: '800', fontSize: '16px' }}>Overall Score</p>
            <p style={{ color: '#64748b', fontSize: '12px' }}>{answers.length} answers analyzed</p>
          </div>
        </div>
      </div>

      {answers.map((ans, idx) => (
        <div key={idx} className="card" style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '10px', color: '#64748b', fontWeight: '700', marginBottom: '4px', textTransform: 'uppercase' }}>
                Question {idx + 1}
              </p>
              <p style={{ fontSize: '13px', fontWeight: '600', lineHeight: '1.5' }}>{ans.question}</p>
            </div>
            <ScoreRing score={ans.totalScore || 0} size={60} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
            {SCORE_DIMS.map(d => {
              const val = ans[d.key] || 0;
              const pct = (val / d.max) * 100;
              return (
                <div key={d.key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontWeight: '700', marginBottom: '3px' }}>
                    <span style={{ color: '#94a3b8' }}>{d.label}</span>
                    <span style={{ color: d.color }}>{val}/{d.max}</span>
                  </div>
                  <div style={{ background: '#1f2937', borderRadius: '99px', height: '4px' }}>
                    <div style={{ width: `${pct}%`, background: d.color, height: '4px', borderRadius: '99px', transition: 'width .5s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>

          {ans.aiTip && (
            <div style={{ background: '#3b82f610', border: '1px solid #3b82f630', borderLeft: '3px solid #3b82f6', borderRadius: '8px', padding: '10px 13px', fontSize: '12px', color: '#93c5fd', lineHeight: '1.6' }}>
              💡 AI Tip: {ans.aiTip}
            </div>
          )}

          {ans.transcript && (
            <details style={{ marginTop: '10px' }}>
              <summary style={{ cursor: 'pointer', fontSize: '11px', color: '#64748b', fontWeight: '700' }}>
                View Your Answer Transcript
              </summary>
              <p style={{ marginTop: '8px', fontSize: '12px', color: '#94a3b8', lineHeight: '1.6', fontStyle: 'italic' }}>
                "{ans.transcript}"
              </p>
            </details>
          )}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
        <Link to={`/report/${interview.id}`}
          className="btn btn-primary" style={{ flex: 1, textAlign: 'center' }}>
          View Full Report 📄
        </Link>
        <Link to="/setup"
          className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>
          New Interview 🔄
        </Link>
      </div>
    </div>
  );
}