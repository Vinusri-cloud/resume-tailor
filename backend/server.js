import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import analyzeRoute from "./routes/analyze.js";
import interviewRoute from "./routes/interview.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json({ limit: "2mb" }));

// Health check — useful for confirming a deployment is alive
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Resume Tailor backend is running." });
});

app.use("/api/analyze", analyzeRoute);
app.use("/api/interview", interviewRoute);

// Friendly error handler for uncaught issues (e.g. bad file uploads)
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`✅ Resume Tailor backend running at http://localhost:${PORT}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn(
      "⚠️  WARNING: GEMINI_API_KEY is not set in your .env file. AI features will fail until you add it.",
    );
  }
});
