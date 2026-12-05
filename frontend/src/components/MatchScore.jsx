function ScoreRing({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  let color = "#ef4444"; // red
  if (score >= 80) color = "#22c55e"; // green
  else if (score >= 55) color = "#f59e0b"; // amber

  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="score-ring">
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="12" />
      <circle
        cx="70"
        cy="70"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 70 70)"
      />
      <text x="70" y="76" textAnchor="middle" fontSize="28" fontWeight="700" fill="#111827">
        {score}%
      </text>
    </svg>
  );
}

function Tag({ children, variant }) {
  return <span className={`tag tag-${variant}`}>{children}</span>;
}

export default function MatchScore({ result, onStartInterview }) {
  if (!result) return null;

  const { matchScore, summary, matchedSkills, missingSkills, suggestions, strengths } = result;

  return (
    <div className="panel results-panel">
      <h2 className="panel-title">📊 Match Analysis</h2>

      <div className="score-row">
        <ScoreRing score={matchScore} />
        <p className="summary-text">{summary}</p>
      </div>

      <div className="results-grid">
        <div className="results-col">
          <h3 className="results-heading">✅ Matched Skills</h3>
          <div className="tag-list">
            {matchedSkills?.length ? (
              matchedSkills.map((s, i) => (
                <Tag key={i} variant="good">
                  {s}
                </Tag>
              ))
            ) : (
              <p className="muted">None found.</p>
            )}
          </div>

          <h3 className="results-heading">💪 Strengths</h3>
          <ul className="bullet-list">
            {strengths?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="results-col">
          <h3 className="results-heading">⚠️ Missing / Weak Skills</h3>
          <div className="tag-list">
            {missingSkills?.length ? (
              missingSkills.map((s, i) => (
                <Tag key={i} variant="bad">
                  {s}
                </Tag>
              ))
            ) : (
              <p className="muted">Nothing missing — great fit!</p>
            )}
          </div>

          <h3 className="results-heading">🛠️ Suggestions</h3>
          <ul className="bullet-list">
            {suggestions?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <button className="btn-secondary" onClick={onStartInterview}>
        🎤 Practice Interview for This Role
      </button>
    </div>
  );
}
