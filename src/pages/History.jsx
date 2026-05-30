import { useState, useEffect } from 'react';
import { Link }               from 'react-router-dom';
import { interviewAPI }       from '../services/api';

const gradeColor = g => ({
  'A+': '#10b981', 'A': '#10b981',
  'B+': '#3b82f6',  'B': '#3b82f6',
  'C':  '#f59e0b',
  'D':  '#ef4444',  'F': '#ef4444',
}[g] || '#64748b');

export default function History() {
  const [interviews, setInterviews] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [filter,     setFilter]     = useState('ALL');
  const [search,     setSearch]     = useState('');

  useEffect(() => {
    interviewAPI.getAll()
      .then(r => setInterviews(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this interview record?')) return;
    await interviewAPI.delete(id);
    setInterviews(prev => prev.filter(i => i.id !== id));
  };

  const filtered = interviews
    .filter(i => filter === 'ALL' || i.category === filter)
    .filter(i => !search ||
      i.jobRole.toLowerCase().includes(search.toLowerCase()));

  const statusStyle = status => ({
    background: status === 'COMPLETED' ? '#10b98120' : '#f59e0b20',
    color:      status === 'COMPLETED' ? '#34d399'   : '#fbbf24',
  });

  if (loading) return <div className="spinner" />;

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '800' }}>Interview History 📚</h1>
          <p style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>{interviews.length} total interviews</p>
        </div>
        <Link to="/setup" className="btn btn-primary">+ New Interview</Link>
      </div>

      <input className="input" placeholder="🔍 Search by job role..."
        value={search} onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: '12px' }} />

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {['ALL', 'TECHNICAL', 'HR', 'BEHAVIORAL', 'MIXED'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '5px 14px', borderRadius: '99px', border: '1px solid',
              cursor: 'pointer', fontWeight: '700', fontSize: '10px', letterSpacing: '.5px',
              borderColor: filter === f ? '#3b82f6' : '#1f2937',
              background:  filter === f ? '#3b82f620' : 'transparent',
              color:       filter === f ? '#60a5fa' : '#64748b',
            }}>
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
          No interviews found.{' '}
          <Link to="/setup" style={{ color: '#3b82f6' }}>Start one now!</Link>
        </div>
      ) : filtered.map(i => (
        <div key={i.id} className="card"
          style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: '700', fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {i.jobRole}
            </p>
            <p style={{ color: '#64748b', fontSize: '11px', marginTop: '2px' }}>
              {i.category} · {new Date(i.startedAt).toLocaleDateString()}
              {i.durationSeconds ? ` · ${Math.round(i.durationSeconds / 60)}m` : ''}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {i.grade && <span style={{ fontWeight: '800', fontSize: '16px', color: gradeColor(i.grade) }}>{i.grade}</span>}
            <span style={{ fontSize: '10px', padding: '3px 10px', borderRadius: '99px', fontWeight: '700', ...statusStyle(i.status) }}>
              {i.status}
            </span>
            {i.status === 'COMPLETED' && (
              <Link to={`/report/${i.id}`} className="btn btn-secondary"
                style={{ padding: '4px 12px', fontSize: '11px' }}>
                Report
              </Link>
            )}
            <button onClick={() => handleDelete(i.id)}
              style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '14px', padding: '4px' }}>
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}