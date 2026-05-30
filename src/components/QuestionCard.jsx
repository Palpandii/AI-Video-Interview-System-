export default function QuestionCard({ question, current, total, category }) {
  const catColor = {
    TECHNICAL:  '#3b82f6',
    HR:         '#10b981',
    BEHAVIORAL: '#8b5cf6',
    MIXED:      '#f59e0b',
  }[category] || '#3b82f6';

  const pct = total > 0 ? (current / total) * 100 : 0;

  return (
    <div style={{
      background: '#111827', border: `1px solid ${catColor}40`,
      borderLeft: `4px solid ${catColor}`, borderRadius: '14px',
      padding: '18px', marginBottom: '16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <span style={{ fontSize: '10px', fontWeight: '700', color: catColor, textTransform: 'uppercase', letterSpacing: '1px' }}>
          {category}
        </span>
        <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>
          Question {current} of {total}
        </span>
      </div>
      <div style={{ background: '#1f2937', borderRadius: '99px', height: '3px', marginBottom: '14px' }}>
        <div style={{ width: `${pct}%`, background: catColor, height: '3px', borderRadius: '99px', transition: 'width .4s ease' }} />
      </div>
      <p style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.65', color: '#f1f5f9' }}>
        {question}
      </p>
    </div>
  );
}