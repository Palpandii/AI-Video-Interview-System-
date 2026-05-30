import { useState }     from 'react';
import { useNavigate }  from 'react-router-dom';
import useInterview    from '../hooks/useInterview'; // ← shared context

const JOB_ROLES = [
  'Frontend Developer', 'Backend Developer',  'Full Stack Developer',
  'Data Analyst',       'Data Scientist',      'DevOps Engineer',
  'Product Manager',    'UI/UX Designer',      'QA Engineer',
  'Software Engineer',  'Mobile Developer',    'Cloud Architect',
  'Machine Learning Engineer', 'Cybersecurity Analyst',
];

const CATEGORIES = [
  { value: 'TECHNICAL',  label: 'Technical',  icon: '💻', desc: 'Coding, system design, tech concepts', color: '#3b82f6' },
  { value: 'HR',          label: 'HR',          icon: '🤝', desc: 'Salary, culture fit, expectations',   color: '#10b981' },
  { value: 'BEHAVIORAL', label: 'Behavioral', icon: '🧠', desc: 'Teamwork, conflict, past experience',  color: '#8b5cf6' },
  { value: 'MIXED',       label: 'Mixed',       icon: '🎯', desc: 'Combination of all categories',       color: '#f59e0b' },
];

export default function Setup() {
  const navigate = useNavigate();
  const { startInterview, loading, error } = useInterview();
  const [jobRole,    setJobRole]    = useState('');
  const [customRole, setCustomRole] = useState('');
  const [category,  setCategory]   = useState('');

  const finalRole = jobRole === 'custom' ? customRole.trim() : jobRole;

  const handleStart = async () => {
    if (!finalRole || !category) return;
    const result = await startInterview(finalRole, category);
    if (result.success) navigate('/interview');
  };

  return (
    <div className="page" style={{ maxWidth: '620px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Setup Interview 🎯</h1>
      <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>
        Select your role and interview type to get personalized AI questions
      </p>
      {error && <div className="error-box">⚠️ {error}</div>}

      <div className="form-group">
        <label>Job Role</label>
        <select className="input" value={jobRole} onChange={e => setJobRole(e.target.value)}>
          <option value="">-- Select a job role --</option>
          {JOB_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          <option value="custom">Other (type your own)</option>
        </select>
        {jobRole === 'custom' && (
          <input className="input" style={{ marginTop: '8px' }}
            placeholder="Type your job role..."
            value={customRole} onChange={e => setCustomRole(e.target.value)} />
        )}
      </div>

      <div className="form-group">
        <label>Interview Category</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {CATEGORIES.map(c => (
            <div key={c.value} onClick={() => setCategory(c.value)}
              style={{
                background:   category === c.value ? `${c.color}20` : '#111827',
                border:       category === c.value ? `2px solid ${c.color}` : '1px solid #1f2937',
                borderRadius: '12px', padding: '14px', cursor: 'pointer', transition: 'all .2s',
              }}>
              <div style={{ fontSize: '22px', marginBottom: '6px' }}>{c.icon}</div>
              <div style={{ fontWeight: '700', fontSize: '13px', marginBottom: '4px', color: category === c.value ? c.color : '#f1f5f9' }}>
                {c.label}
              </div>
              <div style={{ fontSize: '10px', color: '#64748b', lineHeight: '1.4' }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn btn-primary btn-block" onClick={handleStart}
        disabled={loading || !finalRole || !category}
        style={{ padding: '16px', fontSize: '15px', marginTop: '8px' }}>
        {loading ? 'Setting up interview...' : ' Start Interview'}
      </button>
    </div>
  );
}