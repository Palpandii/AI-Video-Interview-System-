import { useState }          from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth }          from '../context/AuthContext';

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [form,    setForm]    = useState({ username: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleLogin = async () => {
    if (!form.username.trim() || !form.password) {
      setError('Username and password are required.'); return;
    }
    setLoading(true);
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Welcome Back 👋</h2>
        <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>
          Login to continue your interview practice
        </p>
        {error && <div className="error-box">⚠️ {error}</div>}
        <div className="form-group">
          <label>Username</label>
          <input className="input" type="text" name="username"
            placeholder="Enter your username" value={form.username}
            onChange={onChange} autoFocus />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input className="input" type="password" name="password"
            placeholder="Enter your password" value={form.password}
            onChange={onChange} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
        </div>
        <button className="btn btn-primary btn-block" onClick={handleLogin}
          disabled={loading} style={{ marginTop: '8px' }}>
          {loading ? 'Logging in...' : 'Login →'}
        </button>
        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#64748b' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#3b82f6', fontWeight: '700' }}>Register</Link>
        </p>
      </div>
    </div>
  );
}