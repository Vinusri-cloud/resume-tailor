export default function JobDescriptionInput({ value, onChange, onAnalyze, loading, disabled }) {
  return (
    <div className="panel">
      <h2 className="panel-title">🎯 Target Job Description</h2>
      <textarea
        className="job-textarea"
        placeholder="Paste the full job description here — the more detail, the better the analysis..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={12}
      />
      <button className="btn-primary" onClick={onAnalyze} disabled={loading || disabled}>
        {loading ? "Analyzing..." : "✨ Analyze Match"}
      </button>
    </div>
  );
}
