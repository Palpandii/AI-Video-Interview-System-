import { useState, useEffect, useCallback } from 'react';
import { Link }                           from 'react-router-dom';
import { useAuth }                        from '../context/AuthContext';
import { userAPI, interviewAPI }          from '../services/api';

const gradeColor = g => ({
  'A+': '#10b981', 'A': '#10b981',
  'B+': '#3b82f6',  'B': '#3b82f6',
  'C':  '#f59e0b',
  'D':  '#ef4444',  'F': '#ef4444',
}[g] || '#64748b');

export default function Dashboard() {
  const { user } = useAuth();
  const [stats,   setStats]   = useState(null);
  const [recent,  setRecent]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const load = useCallback(async () => {
    try {
      const [sRes, iRes] = await Promise.all([
        userAPI.getStats(),
        interviewAPI.getAll(),
      ]);
      setStats(sRes.data);
      setRecent(iRes.data.slice(0, 5));
    } catch {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []); // FIX #6: stable callback, no deps needed

  useEffect(() => { load(); }, [load]); // FIX #6: proper dep array

  if (loading) return <div className="spinner" />;

  return (
    <div className="page">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Good day, {user?.username} 👋</h1>
        <p style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>Here's your performance overview</p>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Total Interviews', value: stats?.totalInterviews  || 0,        icon: '🎯', color: '#3b82f6' },
          { label: 'Average Score',    value: (stats?.averageScore   || 0) + '%', icon: '📊', color: '#10b981' },
          { label: 'AI Score Avg',     value: (stats?.averageAIScore || 0) + '%', icon: '🤖', color: '#8b5cf6' },
          { label: 'Tokens Used',      value: stats?.totalTokensUsed || 0,        icon: '⚡', color: '#f59e0b' },
        ].map(s => (
          <div key={s.label} className="card">
            <div style={{ fontSize: '20px', marginBottom: '6px' }}>{s.icon}</div>
            <div style={{ fontSize: '22px', fontWeight: '800', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '10px', color: '#64748b', marginTop: '2px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg,#3b82f615,#8b5cf615)', border: '1px solid #3b82f630', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontWeight: '800', marginBottom: '4px' }}>Ready to Practice? 🎯</h3>
          <p style={{ fontSize: '12px', color: '#64748b' }}>Start a new AI-powered interview session</p>
        </div>
        <Link to="/setup" className="btn btn-primary">Start Interview →</Link>
      </div>

      <h3 style={{ fontWeight: '800', marginBottom: '12px', fontSize: '15px' }}>Recent Interviews</h3>
      {recent.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: '#64748b', padding: '32px' }}>
          No interviews yet.{' '}
          <Link to="/setup" style={{ color: '#3b82f6' }}>Start your first one!</Link>
        </div>
      ) : recent.map(i => (
        <div key={i.id} className="card"
          style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <p style={{ fontWeight: '700', fontSize: '14px' }}>{i.jobRole}</p>
            <p style={{ color: '#64748b', fontSize: '11px', marginTop: '2px' }}>
              {i.category} · {new Date(i.startedAt).toLocaleDateString()}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {i.grade && <span style={{ fontWeight: '800', fontSize: '16px', color: gradeColor(i.grade) }}>{i.grade}</span>}
            {i.status === 'COMPLETED' && (
              <Link to={`/report/${i.id}`} className="btn btn-secondary"
                style={{ padding: '5px 12px', fontSize: '11px' }}>
                View Report
              </Link>
            )}
          </div>
        </div>
      ))}
      <Link to="/history" style={{ display: 'block', textAlign: 'center', marginTop: '12px', color: '#3b82f6', fontSize: '13px', fontWeight: '700' }}>
        View All History →
      </Link>
    </div>
  );
}