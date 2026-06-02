import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// ── Context Providers ──────────────────────────────
import { AuthProvider }      from './context/AuthContext';
import { InterviewProvider } from './context/InterviewContext'; // ← NEW

// ── Components ─────────────────────────────────────
import Navbar         from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// ── Pages ──────────────────────────────────────────
import Home      from './pages/Home';
import Login     from './pages/Login';
import Register  from './pages/Register';
import Dashboard from './pages/Dashboard';
import Setup     from './pages/Setup';
import Interview from './pages/Interview';
import Analysis  from './pages/Analysis';
import Report    from './pages/Report';
import History   from './pages/History';
import Admin     from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>          {/* auth state: login / logout / user */}
        <InterviewProvider>    {/* FIX #3: shared interview state across all pages */}
          {/* ── Background Orbs ── */}
  <div className="bg-orb bg-orb-1" />
  <div className="bg-orb bg-orb-2" />
  <div className="bg-orb bg-orb-3" />
  <div className="bg-orb bg-orb-4" />
  <div className="bg-orb bg-orb-5" />
  <div className="bg-noise" />

          <Navbar />

          <Routes>
            {/* ── PUBLIC ──────────────────────────────────── */}
            <Route path="/"         element={<Home />}     />
            <Route path="/login"    element={<Login />}    />
            <Route path="/register" element={<Register />} />

            {/* ── PROTECTED ───────────────────────────────── */}
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />

            <Route path="/setup" element={
              <ProtectedRoute><Setup /></ProtectedRoute>
            } />

            <Route path="/interview" element={
              <ProtectedRoute><Interview /></ProtectedRoute>
            } />

            <Route path="/analysis" element={
              <ProtectedRoute><Analysis /></ProtectedRoute>
            } />

            <Route path="/report/:interviewId" element={
              <ProtectedRoute><Report /></ProtectedRoute>
            } />

            <Route path="/history" element={
              <ProtectedRoute><History /></ProtectedRoute>
            } />

            {/* ── ADMIN ONLY ──────────────────────────────── */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly={true}><Admin /></ProtectedRoute>
            } />

            {/* ── CATCH ALL ───────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>

        </InterviewProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}