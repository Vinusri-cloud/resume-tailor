import express from "express";
import { upload } from "../middleware/upload.js";
import { extractTextFromPDF } from "../utils/pdfParser.js";
import { analyzeResumeAgainstJob } from "../utils/anthropicClient.js";

const router = express.Router();

/**
 * POST /api/analyze
 * form-data: resume (PDF file), jobDescription (text)
 * Returns match score, missing skills, suggestions.
 */
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Please upload a resume PDF." });
    }
    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ error: "Please paste a fuller job description (at least a few sentences)." });
    }

    const resumeText = await extractTextFromPDF(req.file.buffer);
    const analysis = await analyzeResumeAgainstJob(resumeText, jobDescription);

    // Send the extracted resume text back too, so the frontend can reuse it
    // for the interview simulator without re-uploading the PDF.
    res.json({ ...analysis, resumeText });
  } catch (err) {
    console.error("Analyze error:", err.message);
    res.status(500).json({ error: err.message || "Something went wrong analyzing your resume." });
  }
});

export default router;
