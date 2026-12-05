const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Uploads the resume PDF + job description text and gets back
 * a match analysis from the backend.
 */
export async function analyzeResume(resumeFile, jobDescription) {
  const formData = new FormData();
  formData.append("resume", resumeFile);
  formData.append("jobDescription", jobDescription);

  const res = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to analyze resume.");
  return data;
}

/**
 * Starts a mock interview session by generating role-specific questions.
 */
export async function startInterview(jobDescription, resumeText) {
  const res = await fetch(`${API_URL}/api/interview/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobDescription, resumeText }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to start interview.");
  return data;
}

/**
 * Submits a typed answer for grading.
 */
export async function gradeAnswer(question, answer, jobDescription) {
  const res = await fetch(`${API_URL}/api/interview/grade`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, answer, jobDescription }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to grade answer.");
  return data;
}
