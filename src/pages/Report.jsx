import { useState, useEffect } from 'react';
import { useParams, Link }    from 'react-router-dom';
import { reportAPI }          from '../services/api';
import ScoreRing              from '../components/ScoreRing';
import FeedbackForm           from '../components/FeedbackForm';

const GRADE_INFO = {
  'A+': { color: '#10b981', label: 'Outstanding!' },
  'A':  { color: '#10b981', label: 'Excellent!'   },
  'B+': { color: '#3b82f6', label: 'Very Good'    },
  'B':  { color: '#3b82f6', label: 'Good'         },
  'C':  { color: '#f59e0b', label: 'Average'      },
  'D':  { color: '#ef4444', label: 'Needs Work'   },
  'F':  { color: '#ef4444', label: 'Poor'         },
};

const parseJSON = str => { try { return JSON.parse(str) || []; } catch { return []; } };

export default function Report() {
  const { interviewId }    = useParams();
  const [report,       setReport]       = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    reportAPI.getByInterview(interviewId)
      .then(r  => setReport(r.data))
      .catch(() => setError('Report not found or still generating...'))
      .finally(() => setLoading(false));
  }, [interviewId]);

  if (loading) return <div className="spinner" />;
  if (error)   return (
    <div className="page">
      <div className="error-box">⚠️ {error}</div>
      <Link to="/dashboard" className="btn btn-secondary">← Dashboard</Link>
    </div>
  );

  const gInfo = GRADE_INFO[report.overallGrade] || { color: '#64748b', label: '' };

  return (
    <div className="page">

      <div className="card" style={{ textAlign: 'center', marginBottom: '16px', background: 'linear-gradient(135deg,#111827,#0d1117)' }}>
        <div style={{ fontSize: '56px', fontWeight: '800', color: gInfo.color, lineHeight: 1.2 }}>
          {report.overallGrade}
        </div>
        <p style={{ color: gInfo.color, fontWeight: '700', fontSize: '14px', marginTop: '4px' }}>{gInfo.label}</p>
        <p style={{ fontSize: '20px', fontWeight: '800', margin: '8px 0 4px' }}>{report.overallScore} / 100</p>
        <p style={{ color: '#64748b', fontSize: '12px', lineHeight: '1.6', maxWidth: '500px', margin: '0 auto' }}>
          {report.summary}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '16px' }}>
        {[
          { label: 'Relevance',     val: report.avgRelevance,     color: '#3b82f6' },
          { label: 'Communication', val: report.avgCommunication, color: '#10b981' },
          { label: 'Confidence',    val: report.avgConfidence,    color: '#8b5cf6' },
          { label: 'Structure',     val: report.avgStructure,     color: '#f59e0b' },
          { label: 'Grammar',       val: report.avgGrammar,       color: '#06b6d4' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <ScoreRing score={Math.round(s.val || 0)} size={68} color={s.color} />
            <p style={{ fontSize: '10px', color: '#64748b', fontWeight: '700', marginTop: '4px' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '12px' }}>
        <h3 style={{ color: '#10b981', fontWeight: '800', marginBottom: '10px' }}>✅ Strengths</h3>
        {parseJSON(report.strengths).map((s, i) => (
          <p key={i} style={{ fontSize: '13px', color: '#d1fae5', padding: '6px 0', borderBottom: '1px solid #1f293740', lineHeight: '1.6' }}>
            • {s}
          </p>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '12px' }}>
        <h3 style={{ color: '#ef4444', fontWeight: '800', marginBottom: '10px' }}>⚠️ Areas to Improve</h3>
        {parseJSON(report.weaknesses).map((w, i) => (
          <p key={i} style={{ fontSize: '13px', color: '#fecaca', padding: '6px 0', borderBottom: '1px solid #1f293740', lineHeight: '1.6' }}>
            • {w}
          </p>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '12px' }}>
        <h3 style={{ color: '#3b82f6', fontWeight: '800', marginBottom: '10px' }}>💡 Recommendations</h3>
        {parseJSON(report.recommendations).map((r, i) => (
          <p key={i} style={{ fontSize: '13px', color: '#bfdbfe', padding: '6px 0', borderBottom: '1px solid #1f293740', lineHeight: '1.6' }}>
            {i + 1}. {r}
          </p>
        ))}
      </div>

      {report.interviewerNote && (
        <div style={{ background: '#f59e0b10', border: '1px solid #f59e0b30', borderLeft: '4px solid #f59e0b', borderRadius: '8px', padding: '13px', marginBottom: '16px', fontSize: '13px', color: '#fde68a', lineHeight: '1.6' }}>
          <strong>📋 Interviewer Note:</strong> {report.interviewerNote}
        </div>
      )}

      {/* FIX #1: zIndex is a plain number — not zIndex: 200' (broken template literal) */}
      {showFeedback && (
        <div style={{
          position: 'fixed', inset: 0,
          background: '#000000bb',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 200,    // ← FIX #1: was 200' (broken)
          padding: '20px',
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '440px' }}>
            <FeedbackForm interviewId={interviewId} onClose={() => setShowFeedback(false)} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <Link to="/setup"   className="btn btn-primary"   style={{ flex: 1, textAlign: 'center' }}>New Interview</Link>
        <Link to="/history" className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>History</Link>
        <button className="btn btn-secondary" onClick={() => setShowFeedback(true)}>⭐ Rate</button>
      </div>

    </div>
  );
}