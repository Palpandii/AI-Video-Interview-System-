import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        VideoInterview<span style={{ color: '#3b82f6', WebkitTextFillColor: '#3b82f6' }}>AI</span>
      </Link>

      <div className="nav-links">
        {isLoggedIn ? (
          <>
            <NavLink to="/dashboard"  className={linkClass}>Dashboard</NavLink>
            <NavLink to="/setup"      className={linkClass}>New Interview</NavLink>
            <NavLink to="/history"    className={linkClass}>History</NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={linkClass}
                style={{ color: '#f59e0b' }}>Admin</NavLink>
            )}
            <span style={{ fontSize: '11px', color: '#64748b', padding: '0 6px' }}>
              👤 {user?.username}
            </span>
            <button onClick={handleLogout}
              className="btn btn-secondary"
              style={{ padding: '6px 14px', fontSize: '12px' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login"    className={linkClass}>Login</NavLink>
            <NavLink to="/register" className={linkClass}>Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}