export default function ScoreRing({ score = 0, max = 100, size = 80, color = null, label = null }) {
  const radius  = (size - 10) / 2;
  const circumf = radius * 2 * Math.PI;
  const pct     = Math.min(Math.max(score / max, 0), 1); // clamp 0-1
  const dash    = circumf * pct;
  const gap     = circumf - dash;
  const center  = size / 2;

  const autoColor = score >= 80 ? '#10b981'
                   : score >= 60 ? '#3b82f6'
                   : score >= 40 ? '#f59e0b'
                   :                '#ef4444';
  const ringColor = color || autoColor;

  return (
    <div className="score-ring" style={{ width: size }}>
      <svg width={size} height={size}>
        <circle cx={center} cy={center} r={radius}
          fill="none" stroke="#1f2937" strokeWidth={5} />
        <circle cx={center} cy={center} r={radius}
          fill="none" stroke={ringColor} strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${gap}`}
          style={{ transition: 'stroke-dasharray .6s ease' }} />
      </svg>
      <div className="val" style={{ fontSize: size / 4, color: ringColor }}>
        {Math.round(score)}
      </div>
      {label && (
        <p style={{ textAlign: 'center', fontSize: '10px', color: '#64748b', fontWeight: '700', marginTop: '4px', letterSpacing: '.3px' }}>
          {label}
        </p>
      )}
    </div>
  );
}