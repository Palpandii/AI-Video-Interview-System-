import { useState }          from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth }          from '../context/AuthContext';

const FIELDS = [
  { name: 'username', label: 'Username',        type: 'text',     ph: 'Choose a username (min 3 chars)' },
  { name: 'email',    label: 'Email Address',   type: 'email',    ph: 'Enter your email'               },
  { name: 'password', label: 'Password',        type: 'password', ph: 'Minimum 6 characters'            },
  { name: 'confirm',  label: 'Confirm Password', type: 'password', ph: 'Repeat your password'             },
];

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form,   setForm]   = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading,setLoading]= useState(false);

  const onChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '', general: '' }));
  };

  const validate = () => {
    const e = {};
    if (form.username.trim().length < 3)  e.username = 'Minimum 3 characters required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email    = 'Enter a valid email address';
    if (form.password.length < 6)          e.password = 'Minimum 6 characters required';
    if (form.password !== form.confirm)     e.confirm  = 'Passwords do not match';
    return e;
  };

  const handleRegister = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.response?.data?.message || 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '6px' }}>Create Account 🚀</h2>
        <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>Start practicing interviews for free</p>
        {errors.general && <div className="error-box">⚠️ {errors.general}</div>}
        {FIELDS.map(f => (
          <div key={f.name} className="form-group">
            <label>{f.label}</label>
            <input className="input" type={f.type} name={f.name}
              placeholder={f.ph} value={form[f.name]} onChange={onChange} />
            {errors[f.name] && <p className="error-msg">{errors[f.name]}</p>}
          </div>
        ))}
        <button className="btn btn-primary btn-block" onClick={handleRegister}
          disabled={loading} style={{ marginTop: '8px' }}>
          {loading ? 'Creating account...' : 'Create Account →'}
        </button>
        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#64748b' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#3b82f6', fontWeight: '700' }}>Login</Link>
        </p>
      </div>
    </div>
  );
}