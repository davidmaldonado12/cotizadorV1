export default function ScoreGauge({ score, banda }) {
  const percentage = Math.min(100, Math.round((score / 45) * 100))

  return (
    <div className="gauge-card">
      <div className="gauge-ring" style={{ '--fill': `${percentage}%` }}>
        <div className="gauge-core">
          <strong>{score}</strong>
          <span>/ 45</span>
        </div>
      </div>
      <div className={`badge badge-${banda.toLowerCase()}`}>{banda}</div>
    </div>
  )
}
