import { useState }          from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth }           from '../context/AuthContext';

const styles = `
  .girl-wrapper {
    display: flex;
    justify-content: center;
    margin-bottom: 24px;
    height: 140px;
    align-items: flex-end;
  }
  .girl {
    position: relative;
    width: 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .girl-head {
    width: 66px;
    height: 66px;
    background: linear-gradient(160deg, #fde8c8, #f5b07a);
    border-radius: 50%;
    position: relative;
    z-index: 3;
    box-shadow: 0 4px 16px #0006;
  }
  .girl-head::before {
    content:'';
    position:absolute;
    top:-8px; left:-5px; right:-5px;
    height:38px;
    background:#1e1008;
    border-radius:50% 50% 30% 30%;
    z-index:1;
  }
  .girl-hair-l,.girl-hair-r{
    position:absolute;
    top:12px;
    width:13px; height:44px;
    background:#1e1008;
    border-radius:0 0 40% 40%;
    z-index:2;
  }
  .girl-hair-l{ left:-9px; transform:rotate(-6deg); }
  .girl-hair-r{ right:-9px; transform:rotate(6deg); }
  .girl-face{ position:absolute; inset:0; z-index:4; }
  .girl-eye{
    position:absolute;
    top:29px;
    width:10px; height:10px;
    background:#1a0800;
    border-radius:50%;
    transition: height 0.35s ease, top 0.35s ease, border-radius 0.35s ease;
  }
  .girl-eye::after{
    content:'';
    position:absolute;
    top:1px; right:1px;
    width:3px; height:3px;
    background:#fff;
    border-radius:50%;
    transition: opacity 0.3s;
  }
  .girl-eye-l{ left:11px; }
  .girl-eye-r{ right:11px; }
  .girl-eye::before{
    content:'';
    position:absolute;
    top:-4px; left:50%;
    transform:translateX(-50%);
    width:14px; height:5px;
    background:#1a0800;
    border-radius:4px 4px 0 0;
  }
  .covering .girl-eye{ height:2px; top:33px; border-radius:2px; }
  .covering .girl-eye::after{ opacity:0; }
  .girl-blush-l,.girl-blush-r{
    position:absolute; top:35px;
    width:13px; height:7px;
    background:rgba(255,120,100,0.28);
    border-radius:50%;
  }
  .girl-blush-l{ left:5px; }
  .girl-blush-r{ right:5px; }
  .girl-mouth{
    position:absolute;
    bottom:13px; left:50%;
    transform:translateX(-50%);
    width:18px; height:9px;
    border-bottom:2.5px solid #c05840;
    border-radius:0 0 12px 12px;
    transition: width 0.3s, height 0.3s;
  }
  .covering .girl-mouth{ width:12px; height:5px; }
  .girl-body{
    width:56px; height:46px;
    background:linear-gradient(150deg,#7c3aed,#4338ca);
    border-radius:14px 14px 8px 8px;
    margin-top:-4px;
    position:relative; z-index:2;
    box-shadow:0 4px 14px #0005;
  }
  .girl-body::before{
    content:'';
    position:absolute;
    top:0; left:50%;
    transform:translateX(-50%);
    width:20px; height:13px;
    background:#fde8c8;
    border-radius:0 0 50% 50%;
  }
  .girl-arm{
    position:absolute;
    bottom:6px;
    width:13px; height:40px;
    background:linear-gradient(180deg,#7c3aed,#4338ca);
    border-radius:8px;
    z-index:1;
    transform-origin:top center;
    transition: transform 0.45s cubic-bezier(0.34,1.56,0.64,1),
                bottom    0.45s cubic-bezier(0.34,1.56,0.64,1);
  }
  .girl-arm::after{
    content:'';
    position:absolute;
    bottom:-9px; left:50%;
    transform:translateX(-50%);
    width:15px; height:15px;
    background:#fde8c8;
    border-radius:50%;
    box-shadow:0 2px 6px #0003;
  }
  .girl-arm-l{ left:-11px; transform:rotate(14deg); }
  .girl-arm-r{ right:-11px; transform:rotate(-14deg); }
  .covering .girl-arm-l{ transform:rotate(-70deg) translateY(-30px); bottom:34px; }
  .covering .girl-arm-r{ transform:rotate(70deg) translateY(-30px); bottom:34px; }
  .pwd-wrapper{ position:relative; width:100%; }
  .pwd-input  { padding-right:48px !important; }
  .pwd-eye-btn{
    position:absolute; right:12px; top:50%;
    transform:translateY(-50%);
    background:none; border:none; cursor:pointer;
    padding:4px; color:#64748b;
    display:flex; align-items:center;
    outline:none; border-radius:6px;
    transition:color 0.2s;
  }
  .pwd-eye-btn:hover{ color:#8b5cf6; }
  .eye-svg{ width:20px; height:20px; display:block; }
`;

function Girl({ covering }) {
  return (
    <div className="girl-wrapper">
      <div className="girl">
        <div className={`girl-head ${covering ? 'covering' : ''}`}>
          <div className="girl-face">
            <div className="girl-eye girl-eye-l" />
            <div className="girl-eye girl-eye-r" />
            <div className="girl-blush-l" />
            <div className="girl-blush-r" />
            <div className="girl-mouth" />
          </div>
          <div className="girl-hair-l" />
          <div className="girl-hair-r" />
        </div>
        <div className={`girl-body ${covering ? 'covering' : ''}`}>
          <div className="girl-arm girl-arm-l" />
          <div className="girl-arm girl-arm-r" />
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  const { login }     = useAuth();
  const navigate      = useNavigate();
  const [form,     setForm]     = useState({ username: '', password: '' });
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPwd,  setShowPwd]  = useState(false);
  const [pwdFocus, setPwdFocus] = useState(false);

  const covering = pwdFocus && !showPwd;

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
    <>
      <style>{styles}</style>
      <div style={{ minHeight:'90vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}>
        <div className="card" style={{ width:'100%', maxWidth:'420px' }}>

          <Girl covering={covering} />

          <h2 style={{ fontSize:'24px', fontWeight:'800', marginBottom:'6px', textAlign:'center' }}>
            Welcome Back 👋
          </h2>
          <p style={{ color:'#64748b', fontSize:'13px', marginBottom:'24px', textAlign:'center' }}>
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
            <div className="pwd-wrapper">
              <input
                className="input pwd-input"
                type={showPwd ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={onChange}
                onFocus={() => setPwdFocus(true)}
                onBlur={() => setPwdFocus(false)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
              <button type="button" className="pwd-eye-btn"
                onClick={() => setShowPwd(s => !s)}>
                <svg className="eye-svg" viewBox="0 0 24 24" fill="none">
                  {showPwd ? (
                    <>
                      <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" fill="none"/>
                    </>
                  ) : (
                    <>
                      <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" fill="none"/>
                      <line x1="3" y1="3" x2="21" y2="21"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          <button className="btn btn-primary btn-block"
            onClick={handleLogin} disabled={loading}
            style={{ marginTop:'8px' }}>
            {loading ? 'Logging in...' : 'Login →'}
          </button>

          <p style={{ textAlign:'center', marginTop:'16px', fontSize:'13px', color:'#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color:'#3b82f6', fontWeight:'700' }}>Register</Link>
          </p>
        </div>
      </div>
    </>
  );
}