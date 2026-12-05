import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

async function askJSON(systemPrompt, userPrompt) {
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: userPrompt,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text);
}

export async function analyzeResumeAgainstJob(resumeText, jobDescription) {
  const systemPrompt = `You are an expert technical recruiter and ATS (Applicant Tracking System) analyst.
You compare resumes against job descriptions and give honest, specific, actionable feedback.
You always respond with ONLY valid JSON — no preamble, no markdown fences, no extra commentary.`;

  const userPrompt = `Compare the RESUME to the JOB DESCRIPTION below.

RESUME:
"""
${resumeText.slice(0, 12000)}
"""

JOB DESCRIPTION:
"""
${jobDescription.slice(0, 6000)}
"""

Return ONLY a JSON object with this exact shape:
{
  "matchScore": <integer 0-100, how well the resume fits the job>,
  "summary": "<2-3 sentence honest overall assessment>",
  "matchedSkills": ["skill the resume already demonstrates that the job wants", ...],
  "missingSkills": ["important skill/keyword from the job description that the resume is missing or weak on", ...],
  "suggestions": ["specific, actionable suggestion to improve the resume for this job", ...],
  "strengths": ["genuine strength of this resume for this particular role", ...]
}

Rules:
- matchScore should reflect real alignment, not be inflated.
- missingSkills should be actual keywords/technologies/qualifications from the job description, ranked by importance (most important first).
- Keep each array to 3-8 concise items.
- Output raw JSON only.`;

  return askJSON(systemPrompt, userPrompt);
}

export async function generateInterviewQuestions(
  jobDescription,
  resumeText,
  count = 5,
) {
  const systemPrompt = `You are an experienced hiring manager creating a mock interview.
You always respond with ONLY valid JSON — no preamble, no markdown fences.`;

  const userPrompt = `Based on this JOB DESCRIPTION${resumeText ? " and the candidate's RESUME" : ""}, write ${count} realistic interview questions.
Mix technical, behavioral, and role-specific questions.

JOB DESCRIPTION:
"""
${jobDescription.slice(0, 6000)}
"""
${resumeText ? `\nRESUME (for context, tailor 1-2 questions to their background):\n"""\n${resumeText.slice(0, 6000)}\n"""` : ""}

Return ONLY a JSON object:
{
  "questions": [
    { "id": 1, "type": "technical" | "behavioral" | "situational", "question": "..." },
    ...
  ]
}`;

  return askJSON(systemPrompt, userPrompt);
}

export async function gradeInterviewAnswer(question, answer, jobDescription) {
  const systemPrompt = `You are a supportive but honest interview coach grading a candidate's mock interview answer.
You always respond with ONLY valid JSON — no preamble, no markdown fences.`;

  const userPrompt = `JOB CONTEXT:
"""
${jobDescription.slice(0, 3000)}
"""

INTERVIEW QUESTION:
"${question}"

CANDIDATE'S ANSWER:
"""
${answer.slice(0, 3000)}
"""

Grade this answer. Return ONLY a JSON object:
{
  "score": <integer 0-10>,
  "feedback": "<3-5 sentences of specific, constructive feedback>",
  "strengths": ["what the answer did well", ...],
  "improvements": ["specific way to make the answer stronger", ...],
  "modelAnswerTips": "<1-2 sentences on what a great answer would include>"
}`;

  return askJSON(systemPrompt, userPrompt);
}
