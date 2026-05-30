import { useState } from 'react';
import { feedbackAPI } from '../services/api';

export default function FeedbackForm({ interviewId = null, onClose }) {
  const [rating,    setRating]    = useState(0);
  const [aiRating,  setAiRating]  = useState(0);
  const [comment,   setComment]   = useState('');
  const [type,      setType]      = useState('GENERAL');
  const [anonymous, setAnonymous] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [done,      setDone]      = useState(false);
  const [error,     setError]     = useState('');

  const handleSubmit = async () => {
    if (rating === 0) { setError('Please select a rating!'); return; }
    setError('');
    setLoading(true);
    try {
      await feedbackAPI.submit({ rating, aiAccuracyRating: aiRating || null, comment, type, anonymous, interviewId });
      setDone(true);
      setTimeout(onClose, 1500);
    } catch {
      setError('Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const Stars = ({ value, onChange, label }) => (
    <div style={{ marginBottom: '14px' }}>
      <p style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '6px' }}>
        {label}
      </p>
      <div style={{ display: 'flex', gap: '6px' }}>
        {[1, 2, 3, 4, 5].map(n => (
          <span key={n} onClick={() => onChange(n)}
            role="button" aria-label={`Rate ${n}`}
            style={{ fontSize: '26px', cursor: 'pointer', lineHeight: 1,
              color: n <= value ? '#f59e0b' : '#1f2937', transition: 'color .15s' }}>
            ★
          </span>
        ))}
      </div>
    </div>
  );

  if (done) return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#10b981', fontSize: '18px', fontWeight: '800' }}>
      ✅ Thank you for your feedback!
    </div>
  );

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ fontWeight: '800', marginBottom: '16px', fontSize: '16px' }}>Rate your Experience ⭐</h3>
      {error && <div className="error-box">{error}</div>}
      <Stars value={rating}   onChange={setRating}   label="Overall Rating *" />
      <Stars value={aiRating} onChange={setAiRating} label="AI Accuracy Rating (Optional)" />
      <div className="form-group">
        <label>Feedback Type</label>
        <select className="input" value={type} onChange={e => setType(e.target.value)}>
          <option value="GENERAL">General</option>
          <option value="BUG_REPORT">Bug Report</option>
          <option value="FEATURE_REQUEST">Feature Request</option>
          <option value="AI_FEEDBACK">AI Feedback</option>
        </select>
      </div>
      <div className="form-group">
        <label>Comment (Optional)</label>
        <textarea className="input" rows={3} placeholder="Share your thoughts..."
          value={comment} onChange={e => setComment(e.target.value)} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <input type="checkbox" id="anon-cb" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} />
        <label htmlFor="anon-cb" style={{ fontSize: '12px', color: '#94a3b8', cursor: 'pointer' }}>Submit anonymously</label>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
        <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}