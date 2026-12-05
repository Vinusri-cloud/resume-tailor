# 🧭 Resume Tailor & Interview Prep Hub

**An AI-powered tool that reads your resume, compares it to a job posting, tells you exactly what's missing, and then runs you through a mock interview — with real feedback.**

Built with **React** (frontend) + **Node.js / Express** (backend) + **Gemini AI** (Gemini API).

---

## 🖼️ What this app actually does

1. You upload your resume as a **PDF**.
2. You paste in a **job description** you're applying to.
3. Gemini AI reads both and gives you:
   - A **Match Score** (0–100%)
   - Skills you **already have** that match the job
   - Skills you're **missing** (the exact keywords recruiters/ATS bots look for)
   - Specific **suggestions** to improve your resume
4. You can then click **"Practice Interview for This Role"** to:
   - Get 5 AI-generated interview questions based on that exact job
   - Type your answers
   - Get a **score out of 10** and coaching feedback on each one

---

## 🧠 Think of it like this (explained super simply)

Imagine you have two friends:

- **Friend #1 (the Frontend / React)** — This is the friend who talks to _you_. They show you buttons, boxes to type in, and pretty results on screen.
- **Friend #2 (the Backend / Node.js)** — This is the friend who does the _actual work_ behind the scenes. They read your PDF, talk to the AI (Gemini), and send the answer back.

Friend #1 never talks to the AI directly (that would expose your secret API key to anyone visiting the website!). Instead, Friend #1 always asks Friend #2 to do it. That's why this project has **two folders** — `frontend` and `backend` — and **why you need to run both** at the same time.

---

## 📦 Project structure

```
resume-tailor/
├── backend/                 → Node.js + Express server (the "brain")
│   ├── routes/
│   │   ├── analyze.js       → compares resume vs job description
│   │   └── interview.js     → generates + grades interview questions
│   ├── utils/
│   │   ├── pdfParser.js     → reads text out of your PDF resume
│   │   └── anthropicClient.js → talks to Gemini AI
│   ├── middleware/upload.js → handles the file upload safely
│   ├── server.js            → starts the backend server
│   ├── package.json
│   └── .env.example         → template for your secret keys
│
├── frontend/                 → React app (what you see in the browser)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeUploader.jsx
│   │   │   ├── JobDescriptionInput.jsx
│   │   │   ├── MatchScore.jsx
│   │   │   └── InterviewSimulator.jsx
│   │   ├── App.jsx
│   │   ├── api.js           → talks to the backend
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── .env.example
│
├── README.md                 → you are here 🙂
└── LICENSE
```

---

## ✅ Step 0: What you need to download first

Before touching any code, install these **3 things** on your computer (one time only):

| #   | What                                    | Why you need it                         | Download link                                           |
| --- | --------------------------------------- | --------------------------------------- | ------------------------------------------------------- |
| 1   | **Node.js** (version 18 or higher)      | Runs both the frontend and backend      | https://nodejs.org (click the button that says **LTS**) |
| 2   | **A code editor** (VS Code recommended) | So you can open and look at the project | https://code.visualstudio.com                           |
| 3   | **Git**                                 | Lets you push this project to GitHub    | https://git-scm.com/downloads                           |

You will also need:

| #   | What                                          | Why                                                                 | Link                               |
| --- | --------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------- |
| 4   | A **free Google AI Studio account + API key** | This is what powers the AI. Without it, the AI features won't work. | https://aistudio.google.com/apikey |
| 5   | A **free GitHub account**                     | To store/push your code and deploy it                               | https://github.com/signup          |

> 💡 **How to check if Node is installed:** Open a terminal (on Windows: search "Command Prompt" or "PowerShell"; on Mac: search "Terminal") and type:
>
> ```
> node -v
> ```
>
> If you see something like `v18.20.0` or higher, you're good!

---

## 🛠️ Step 1: Get the project onto your computer

1. Unzip the `resume-tailor` folder you downloaded, anywhere you like (e.g. your Desktop).
2. Open **VS Code**.
3. Click **File → Open Folder** and select the unzipped `resume-tailor` folder.
4. Open a terminal inside VS Code: **Terminal → New Terminal**.

---

## 🔑 Step 2: Add your secret AI key (backend)

The backend needs your Gemini API key to talk to Gemini AI.

1. In the terminal, type:

   ```bash
   cd backend
   cp .env.example .env
   ```

   _(On Windows, if `cp` doesn't work, just manually duplicate the `.env.example` file and rename the copy to `.env`)_

2. Open the new `.env` file in VS Code and paste in your real key:

   ```
   GEMINI_API_KEY=AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   GEMINI_MODEL=gemini-3.5-flash-lite
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```

3. **Save the file.**

> ⚠️ **Never share your `.env` file or upload it to GitHub.** It's already listed in `.gitignore` so Git will automatically ignore it — but always double check.

---

## ▶️ Step 3: Run the backend (the "brain")

Still inside the `backend` folder in your terminal:

```bash
npm install
npm start
```

You should see:

```
✅ Resume Tailor backend running at http://localhost:5000
```

**Leave this terminal window open and running.** This is Friend #2 — it needs to stay awake the whole time you're using the app.

---

## ▶️ Step 4: Run the frontend (what you see)

Open a **second, new terminal window** (don't close the first one!).

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

You should see something like:

```
  VITE ready
  ➜  Local:   http://localhost:5173/
```

Now open your browser and go to:

```
http://localhost:5173
```

🎉 **You should now see the Resume Tailor app running!** Upload a PDF resume, paste a job description, and click "Analyze Match."

---

## 🧪 Quick troubleshooting

| Problem                             | Fix                                                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| "Failed to fetch" or blank results  | Make sure the **backend terminal** is still running and shows no red errors.                                       |
| "GEMINI_API_KEY is not set" warning | You forgot Step 2 — add your real key to `backend/.env` and restart the backend (`Ctrl+C` then `npm start` again). |
| "Only PDF files are allowed"        | Your resume must be saved as a `.pdf` file, not `.docx` or `.txt`.                                                 |
| Port already in use                 | Something else is using port 5000 or 5173. Close other running servers, or change `PORT` in `backend/.env`.        |
| CORS error in browser console       | Make sure `FRONTEND_URL` in `backend/.env` matches the URL your frontend is actually running on.                   |

---

## ⬆️ Step 5: Push this project to GitHub

Think of GitHub like a cloud backpack for your code — you put your project in it so you (or a deploy service) can grab it from anywhere.

1. Go to https://github.com/new and create a new **empty** repository (don't check "Add a README" — we already have one). Name it e.g. `resume-tailor`.
2. Back in your VS Code terminal, go to the **root** `resume-tailor` folder (not frontend or backend) and run:

```bash
git init
git add .
git commit -m "Initial commit - Resume Tailor app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/resume-tailor.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username. Refresh your GitHub page — your code should now be there! 🎉

---

## 🚀 Step 6: Deploy it live (so anyone can use it, not just you)

Since this app has two parts, you'll deploy them **separately**, and it's free on both.

### A) Deploy the backend → Render.com

1. Go to https://render.com and sign up (you can sign in with GitHub).
2. Click **New → Web Service**.
3. Connect your `resume-tailor` GitHub repo.
4. Fill in these settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Under **Environment Variables**, add:
   - `GEMINI_API_KEY` → your real key
   - `GEMINI_MODEL` → `gemini-3.5-flash-lite`
   - `FRONTEND_URL` → (you'll fill this in after Step B, once you know your frontend's URL)
6. Click **Create Web Service**. Wait for it to say "Live." Copy the URL it gives you — it'll look like `https://resume-tailor-backend.onrender.com`.

### B) Deploy the frontend → Vercel

1. Go to https://vercel.com and sign up with GitHub.
2. Click **Add New → Project**, and import your `resume-tailor` repo.
3. Set:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (should auto-detect)
4. Under **Environment Variables**, add:
   - `VITE_API_URL` → the backend URL you copied from Render (e.g. `https://resume-tailor-backend.onrender.com`)
5. Click **Deploy**. Once done, Vercel gives you a live link like `https://resume-tailor.vercel.app`.

### C) Connect them together

Go back to your **Render** backend settings → Environment Variables → set `FRONTEND_URL` to your new Vercel link (e.g. `https://resume-tailor.vercel.app`) → save and let it redeploy.

That's it — your app is now **live on the internet** for anyone to use! 🌍

---

## 🔒 A note on safety

- Your Gemini API key is only ever used on the **backend** — it never gets sent to the browser, so nobody can steal it by viewing your website's source code.
- Uploaded resumes are read **in memory only** and are never saved to disk or a database. Nothing about your resume is stored anywhere.

---

## 🧰 Tech stack summary

| Layer        | Technology                             |
| ------------ | -------------------------------------- |
| Frontend     | React 18 + Vite                        |
| Backend      | Node.js + Express                      |
| AI           | Google Gemini (free tier API)          |
| PDF parsing  | `pdf-parse`                            |
| File uploads | `multer`                               |
| Styling      | Plain CSS (no framework, fully custom) |

---

## 📄 License

MIT — do whatever you'd like with this project, including using it in your own portfolio.
