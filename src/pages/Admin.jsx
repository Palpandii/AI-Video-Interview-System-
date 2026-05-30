import { useState, useEffect } from 'react';
import { adminAPI }           from '../services/api';

export default function Admin() {
  const [stats,   setStats]   = useState(null);
  const [users,   setUsers]   = useState([]);
  const [tab,     setTab]     = useState('stats');
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [sRes, uRes] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getAllUsers(),
        ]);
        setStats(sRes.data);
        setUsers(uRes.data);
      } catch (e) {
        console.error('Admin load error', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleBan = async (id) => {
    if (!window.confirm('Ban this user? They will lose access.')) return;
    await adminAPI.deactivateUser(id);
    setUsers(prev => prev.map(u => u.id === id ? { ...u, active: false } : u));
  };

  const filteredUsers = users.filter(u =>
    !search ||
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="spinner" />;

  return (
    <div className="page">
      <h1 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '4px' }}>Admin Panel ⚙️</h1>
      <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '20px' }}>
        Platform administration — ADMIN role required
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[{ id: 'stats', label: '📊 Platform Stats' }, { id: 'users', label: '👥 User Management' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: '8px 18px', borderRadius: '10px', border: '1px solid', cursor: 'pointer', fontWeight: '700', fontSize: '12px',
              borderColor: tab === t.id ? '#f59e0b' : '#1f2937',
              background:  tab === t.id ? '#f59e0b20' : 'transparent',
              color:       tab === t.id ? '#fbbf24' : '#64748b',
            }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'stats' && stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px,1fr))', gap: '12px' }}>
          {[
            { label: 'Total Users',      value: stats.totalUsers,      icon: '👥', color: '#3b82f6' },
            { label: 'Total Interviews', value: stats.totalInterviews, icon: '🎯', color: '#10b981' },
            { label: 'Today New Users',  value: stats.todayUsers,      icon: '🆕', color: '#8b5cf6' },
            { label: 'Active Today',     value: stats.activeToday,     icon: '⚡', color: '#f59e0b' },
          ].map(s => (
            <div key={s.label} className="card">
              <div style={{ fontSize: '22px', marginBottom: '6px' }}>{s.icon}</div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: s.color }}>{s.value ?? '–'}</div>
              <div style={{ fontSize: '10px', color: '#64748b', marginTop: '2px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <>
          <input className="input" placeholder="🔍 Search users by name or email..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ marginBottom: '12px' }} />
          <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '10px' }}>
            {filteredUsers.length} users shown
          </p>
          {filteredUsers.map(u => (
            <div key={u.id} className="card"
              style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <p style={{ fontWeight: '700', fontSize: '13px' }}>{u.username}</p>
                <p style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                  {u.email} · {u.role}
                  {u.totalInterviews != null ? ` · ${u.totalInterviews} interviews` : ''}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '10px', padding: '3px 10px', borderRadius: '99px', fontWeight: '700',
                  background: u.active ? '#10b98120' : '#ef444420',
                  color:      u.active ? '#34d399'   : '#f87171',
                }}>
                  {u.active ? 'Active' : 'Banned'}
                </span>
                {u.active && u.role !== 'ADMIN' && (
                  <button onClick={() => handleBan(u.id)}
                    className="btn btn-danger"
                    style={{ padding: '4px 12px', fontSize: '11px' }}>
                    Ban User
                  </button>
                )}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}