import { useState, useEffect } from "react";
import { startInterview, gradeAnswer } from "../api.js";

export default function InterviewSimulator({ jobDescription, resumeText, onClose }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [grading, setGrading] = useState(false);
  const [error, setError] = useState("");
  const [sessionScores, setSessionScores] = useState([]);

  useEffect(() => {
    loadQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadQuestions() {
    setLoading(true);
    setError("");
    try {
      const data = await startInterview(jobDescription, resumeText);
      setQuestions(data.questions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit() {
    if (!answer.trim()) return;
    setGrading(true);
    setError("");
    try {
      const result = await gradeAnswer(questions[currentIndex].question, answer, jobDescription);
      setFeedback(result);
      setSessionScores((prev) => [...prev, result.score]);
    } catch (err) {
      setError(err.message);
    } finally {
      setGrading(false);
    }
  }

  function handleNext() {
    setAnswer("");
    setFeedback(null);
    setCurrentIndex((i) => i + 1);
  }

  const isDone = questions.length > 0 && currentIndex >= questions.length;
  const current = questions[currentIndex];
  const avgScore = sessionScores.length
    ? (sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length).toFixed(1)
    : null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>🎤 Mock Interview</h2>
          <button className="btn-link" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        {loading && <p className="muted">Generating tailored questions for this role...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && !isDone && current && (
          <>
            <div className="progress-row">
              <span className="muted">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span className={`badge badge-${current.type}`}>{current.type}</span>
            </div>

            <p className="question-text">{current.question}</p>

            {!feedback ? (
              <>
                <textarea
                  className="job-textarea"
                  rows={6}
                  placeholder="Type your answer here..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                />
                <button className="btn-primary" onClick={handleSubmit} disabled={grading}>
                  {grading ? "Grading..." : "Submit Answer"}
                </button>
              </>
            ) : (
              <div className="feedback-box">
                <div className="feedback-score">Score: {feedback.score} / 10</div>
                <p>{feedback.feedback}</p>

                {feedback.strengths?.length > 0 && (
                  <>
                    <h4>What went well</h4>
                    <ul className="bullet-list">
                      {feedback.strengths.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </>
                )}

                {feedback.improvements?.length > 0 && (
                  <>
                    <h4>Ways to improve</h4>
                    <ul className="bullet-list">
                      {feedback.improvements.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </>
                )}

                {feedback.modelAnswerTips && (
                  <p className="muted">
                    <strong>Tip:</strong> {feedback.modelAnswerTips}
                  </p>
                )}

                <button className="btn-primary" onClick={handleNext}>
                  {currentIndex + 1 < questions.length ? "Next Question →" : "Finish Interview"}
                </button>
              </div>
            )}
          </>
        )}

        {isDone && (
          <div className="feedback-box">
            <h3>🎉 Interview Complete!</h3>
            <p>
              Your average score: <strong>{avgScore} / 10</strong>
            </p>
            <button className="btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
