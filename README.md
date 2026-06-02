🎯 VideoInterview AI — Frontend

AI-Powered Video Interview Practice Platform | React 18 + Vite

🚀 About The Project:
VideoInterview AI is a full-stack AI-powered interview practice platform that helps candidates master their interview skills through real-time AI feedback, video recording, and detailed performance analysis.
This repository contains the React Frontend of the application.

✨ Features:

🎤 Video & Audio Recording — Record answers using WebCam & Microphone
🤖 AI-Powered Analysis — Real-time feedback powered by Groq AI (LLaMA 3.1)
📊 Detailed Score Reports — Communication, Confidence, Grammar scoring
📋 Multiple Interview Categories — Technical, HR, Behavioral, Mixed
🏆 Interview History — Track progress over time
🔐 JWT Authentication — Secure login & registration
🌙 Deep Purple Aurora UI — Professional dark theme with animations

🛠️ Tech Stack:

Technology         Version           Purpose
React                18         Frontend Framework
Vite                 5          Build Tool
React Router         v6         Navigation
Axios              latest       API Calls
Web Speech API     Native       Voice Transcript
MediaRecorder API  Native       Video Recording
JWT                  —          Auth Token

                 
📁 Project Structure:

src/
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── ScoreRing.jsx
│   ├── QuestionCard.jsx
│   └── FeedbackForm.jsx
├── context/
│   ├── AuthContext.jsx
│   └── InterviewContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Setup.jsx
│   ├── Interview.jsx
│   ├── Analysis.jsx
│   ├── Report.jsx
│   ├── History.jsx
│   └── Admin.jsx
├── services/
│   └── api.js
└── main.jsx

⚙️ Getting Started:

Prerequisites
Node.js 18+
npm or yarn
Backend server running (see backend repo)

Installation:

# Clone the repository
git clone https://github.com/Palpandii/AI-Video-Interview-System-.git

# Navigate to project
cd AI-Video-Interview-System-

# Install dependencies
npm install

# Start development server
npm run dev

🔗 Backend Repository:

The Spring Boot backend is required to run this application.

👉 VideoInterview AI — Backend

👨‍💻 Developer:
Palpandi M — Java Full Stack Developer

🏢 Developed At:
Scope Tech Software Solution

