import express from "express";
import { generateInterviewQuestions, gradeInterviewAnswer } from "../utils/anthropicClient.js";

const router = express.Router();

/**
 * POST /api/interview/start
 * body: { jobDescription, resumeText }
 * Returns a list of tailored interview questions.
 */
router.post("/start", async (req, res) => {
  try {
    const { jobDescription, resumeText } = req.body;

    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: "Job description is required to generate questions." });
    }

    const result = await generateInterviewQuestions(jobDescription, resumeText, 5);
    res.json(result);
  } catch (err) {
    console.error("Interview start error:", err.message);
    res.status(500).json({ error: err.message || "Could not generate interview questions." });
  }
});

/**
 * POST /api/interview/grade
 * body: { question, answer, jobDescription }
 * Returns a score + feedback for the typed answer.
 */
router.post("/grade", async (req, res) => {
  try {
    const { question, answer, jobDescription } = req.body;

    if (!question || !answer || answer.trim().length < 3) {
      return res.status(400).json({ error: "Please write an answer before submitting." });
    }

    const result = await gradeInterviewAnswer(question, answer, jobDescription || "");
    res.json(result);
  } catch (err) {
    console.error("Interview grade error:", err.message);
    res.status(500).json({ error: err.message || "Could not grade your answer." });
  }
});

export default router;
