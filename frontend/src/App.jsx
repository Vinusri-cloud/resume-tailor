import { useState } from "react";
import ResumeUploader from "./components/ResumeUploader.jsx";
import JobDescriptionInput from "./components/JobDescriptionInput.jsx";
import MatchScore from "./components/MatchScore.jsx";
import InterviewSimulator from "./components/InterviewSimulator.jsx";
import { analyzeResume } from "./api.js";

export default function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showInterview, setShowInterview] = useState(false);

  async function handleAnalyze() {
    if (!resumeFile) {
      setError("Please upload your resume first.");
      return;
    }
    if (jobDescription.trim().length < 20) {
      setError("Please paste a more complete job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await analyzeResume(resumeFile, jobDescription);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧭 Resume Tailor & Interview Prep Hub</h1>
        <p className="app-subtitle">
          Upload your resume, paste a job description, and let AI show you
          exactly what to fix — then practice the interview.
        </p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main className="split-screen">
        <section className="split-left">
          <ResumeUploader file={resumeFile} onFileSelect={setResumeFile} />
        </section>

        <section className="split-right">
          <JobDescriptionInput
            value={jobDescription}
            onChange={setJobDescription}
            onAnalyze={handleAnalyze}
            loading={loading}
            disabled={!resumeFile}
          />
        </section>
      </main>

      {result && (
        <div className="results-wrapper">
          <MatchScore
            result={result}
            onStartInterview={() => setShowInterview(true)}
          />
        </div>
      )}

      {showInterview && (
        <InterviewSimulator
          jobDescription={jobDescription}
          resumeText={result?.resumeText}
          onClose={() => setShowInterview(false)}
        />
      )}
    </div>
  );
}
