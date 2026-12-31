<div align="center">
 
# 🚀 AI COACHES
 
### Your Personal AI-Powered Interview Preparation Companion
 
**Prepare smarter. Identify skill gaps. Build confidence. Get interview-ready.**
 
### 🌐 [Visit the Live Application](https://ai-coaches-client.onrender.com)
 
[📌 About](#about) • [✨ Features](#features) • [🔄 How It Works](#how-it-works) • [🛠️ Tech Stack](#tech-stack) • [⚙️ Setup](#setup)
 
</div>
 
---
 
<a id="about"></a>
 
## 📌 About the Project
 
**AI Coaches** is a full-stack, AI-powered platform that makes interview preparation structured and personal. Upload your resume, add a target job role or description, and Google Gemini AI shows you where you're strong, what you're missing and how to prepare.
 
### 🎯 Problems It Solves
 
| Problem | How AI Coaches helps |
|---|---|
| 🧭 Unclear career direction | Shows how your skills align with a target job role |
| 🧩 Skill gaps | Identifies missing or weaker skills |
| 📄 Generic preparation | Generates role-specific technical and behavioral content |
| 🗓️ Unstructured learning | Builds a day-wise study roadmap |
| 📈 Hard-to-track progress | Keeps a central dashboard with saved analysis history |
 
---
 
<a id="features"></a>
 
## ✨ Key Features
 
<table>
<tr>
<td width="50%" valign="top">
 
### 🤖 AI Resume Analysis
- Upload PDF resumes
- Automatic text extraction
- Skills and experience analysis with Gemini
- Profile alignment insights
 
</td>
<td width="50%" valign="top">
 
### 🎯 Job Role Alignment
- Compare your profile with a job description
- Get a readiness score
- See relevant strengths
- Spot missing skills
 
</td>
</tr>
<tr>
<td width="50%" valign="top">
 
### 📚 Preparation Roadmap
- Customized day-wise study plans
- Skill gaps prioritized
- Clear learning direction
 
</td>
<td width="50%" valign="top">
 
### 💡 Interview Preparation
- Contextual technical questions
- Behavioral preparation prompts
- Structured answers with the STAR method
 
</td>
</tr>
<tr>
<td width="50%" valign="top">
 
### 🔐 Authentication & Security
- JWT-based authentication
- Protected backend routes
- Zod schema validation
- Password-reset emails via Nodemailer
 
</td>
<td width="50%" valign="top">
 
### 🎨 Modern Experience
- Premium dark theme
- Responsive dashboard
- Gradient, glassmorphism-inspired components
- Smooth transitions and animated loaders
 
</td>
</tr>
</table>
 
---
 
<a id="how-it-works"></a>
 
## 🔄 How It Works
 
```mermaid
flowchart LR
    A[📄 Upload resume] --> C[🤖 Gemini AI analysis]
    B[🎯 Add job description] --> C
    C --> D[📊 Readiness score]
    C --> E[🧩 Skill gaps]
    C --> F[🗓️ Study roadmap]
    C --> G[💡 Interview questions]
```
 
---
 
<a id="tech-stack"></a>
 
## 🛠️ Technology Stack
 
| Technology | Purpose |
|---|---|
| React 19 | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS v4 | UI styling |
| React Router v7 | Frontend navigation |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database object modeling |
| Google Gemini AI | AI analysis and content generation |
| Cloudinary | File and media storage |
| Multer | File upload handling |
| pdf-parse | PDF text extraction |
| JWT | Authentication |
| Zod | Schema validation |
| Nodemailer | Email services |
 
---
 
## 🏗️ Project Architecture
 
<details>
<summary><b>📂 View folder structure</b></summary>
 
```text
AI-COACHES/
├── Backend/
│   ├── config/          # Database and Cloudinary configuration
│   ├── controllers/     # Authentication and AI analysis logic
│   ├── middleware/      # JWT authentication middleware
│   ├── models/          # User and report database models
│   └── routes/          # Backend API routes
│
└── Frontend/
    └── resume_ai/
        ├── public/      # Static assets
        └── src/
            ├── components/    # Reusable UI components
            ├── features/
            │   ├── auth/      # Login, signup, password reset
            │   └── interview/ # Reports, charts, timelines, resume uploads
            └── index.css      # Global styling and transitions
```
 
</details>
 
---
 
<a id="setup"></a>
 
## ⚙️ Getting Started
 
### ✅ Prerequisites
 
- Node.js 18 or above
- MongoDB or MongoDB Atlas
- Cloudinary account
- Google Gemini API key
 
### 1️⃣ Clone the repository
 
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd AI-Coaches
```
 
### 2️⃣ Install backend dependencies
 
```bash
cd Backend
npm install
```
 
### 3️⃣ Install frontend dependencies
 
In another terminal:
 
```bash
cd Frontend/resume_ai
npm install
```
 
### 4️⃣ Configure environment variables
 
Create a `.env` file inside the `Backend` folder:
 
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
 
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
 
GEMINI_API_KEY=your_gemini_api_key
 
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```
 
> [!WARNING]
> Never upload your actual API keys, passwords or `.env` file to GitHub.
 
### 5️⃣ Run the backend
 
```bash
cd Backend
npm run dev
```
 
### 6️⃣ Run the frontend
 
In another terminal:
 
```bash
cd Frontend/resume_ai
npm run dev
```
 
Then open `http://localhost:5173` in your browser.
 
---
 
## 📄 License
 
This project is licensed under the **MIT License**. See the `LICENSE` file for details.
 
<div align="center">
 
### 💜 Built with AI, creativity and a passion for better interview preparation
 
**AI COACHES: Prepare with Purpose. Perform with Confidence.**
 
⭐ If you find this project useful, consider giving it a star! ⭐
 
</div>
 
