

\<div align="center">

# 🚀 AI COACHES

### Your Personal AI-Powered Interview Preparation Companion

**Prepare smarter. Identify skill gaps. Build confidence. Get interview-ready.**

An intelligent, full-stack AI platform that analyzes resumes, evaluates alignment with target job roles, identifies skill gaps, and generates personalized interview preparation roadmaps using Google Gemini AI.

\<br/>



\


\<br/>

\<img src="[https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=20&pause=1000&color=8B5CF6&center=true&vCenter=true&width=650&lines=Analyze+your+resume+with+AI.;Discover+your+skill+gaps.;Get+personalized+study+roadmaps.;Prepare+for+your+dream+role](https://readme-typing-svg.demolab.com?font=Fira+Code\&weight=500\&size=20\&pause=1000\&color=8B5CF6\&center=true\&vCenter=true\&width=650\&lines=Analyze+your+resume+with+AI.;Discover+your+skill+gaps.;Get+personalized+study+roadmaps.;Prepare+for+your+dream+role)." alt="Animated typing introduction"/>

\<br/>

### 🌐 [Visit AI Coaches – Live Application](https://ai-coaches-client.onrender.com)

\</div>

---

## 📌 About the Project

**AI Coaches** is an AI-powered interview preparation platform designed to make career preparation more structured, personalized, and effective.

Instead of following generic interview preparation materials, users can upload their resumes and provide a target job role or job description. The platform uses Google Gemini AI to analyze the information and generate meaningful insights based on the candidate's profile.

It helps candidates understand their current strengths, identify areas that need improvement, and follow a structured preparation roadmap.

### 🎯 Problems It Solves

- **Unclear Career Direction:** Helps candidates understand how their existing skills align with a target job role.
- **Skill Gaps:** Identifies missing or weaker skills that need attention.
- **Generic Preparation:** Generates role-specific technical and behavioral preparation content.
- **Unstructured Learning:** Provides personalized, day-wise study roadmaps.
- **Preparation Tracking:** Makes preparation more organized through a centralized dashboard and saved analysis history.

---

## ✨ Key Features

### 🤖 AI-Powered Resume Analysis

- Upload PDF resumes.
- Extract resume content automatically.
- Analyze candidate skills and experience using Google Gemini AI.
- Generate profile alignment insights.

### 🎯 Job Role Alignment

- Compare candidate profiles with target job descriptions.
- Generate an alignment/readiness score.
- Identify relevant strengths and missing skills.

### 📚 Personalized Preparation Roadmap

- Generate customized day-wise study plans.
- Prioritize identified skill gaps.
- Provide structured learning direction.

### 💡 AI Interview Preparation

- Generate contextual technical interview questions.
- Create behavioral interview preparation prompts.
- Support structured answers using the STAR method.

### 🔐 Authentication & Security

- JWT-based authentication.
- Protected backend routes.
- Zod schema validation.
- Secure password-reset email workflow using Nodemailer.

### 🎨 Modern User Experience

- Premium dark-themed interface.
- Responsive dashboard.
- Gradient and glassmorphism-inspired components.
- Smooth transitions and animated loading states.

---

## 🛠️ Technology Stack

\<div align="center">

### Frontend Technologies

\<img src="[https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css](https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css)" alt="Frontend technology icons"/>

### Backend Technologies

\<img src="[https://skillicons.dev/icons?i=nodejs,express,mongodb,js](https://skillicons.dev/icons?i=nodejs,express,mongodb,js)" alt="Backend technology icons"/>

### AI & Cloud Integrations

\<img src="[https://img.shields.io/badge/Google_Gemini-AI_Integration-8E75C2?style=for-the-badge&logo=google](https://img.shields.io/badge/Google_Gemini-AI_Integration-8E75C2?style=for-the-badge\&logo=google)" alt="Google Gemini"/> \<img src="[https://img.shields.io/badge/Cloudinary-Cloud_Storage-3448C5?style=for-the-badge&logo=cloudinary](https://img.shields.io/badge/Cloudinary-Cloud_Storage-3448C5?style=for-the-badge\&logo=cloudinary)" alt="Cloudinary"/> \<img src="[https://img.shields.io/badge/Nodemailer-Email_Service-339933?style=for-the-badge](https://img.shields.io/badge/Nodemailer-Email_Service-339933?style=for-the-badge)" alt="Nodemailer"/> \<img src="[https://img.shields.io/badge/Zod-Data_Validation-3E67B1?style=for-the-badge](https://img.shields.io/badge/Zod-Data_Validation-3E67B1?style=for-the-badge)" alt="Zod"/> \<img src="[https://img.shields.io/badge/Multer-File_Uploads-6D28D9?style=for-the-badge](https://img.shields.io/badge/Multer-File_Uploads-6D28D9?style=for-the-badge)" alt="Multer"/> \<img src="[https://img.shields.io/badge/PDF--Parse-PDF_Extraction-B91C1C?style=for-the-badge](https://img.shields.io/badge/PDF--Parse-PDF_Extraction-B91C1C?style=for-the-badge)" alt="PDF Parse"/>

\</div>

| Technology       | Purpose                                    |
| ---------------- | ------------------------------------------ |
| React 19         | Frontend development                       |
| Vite             | Frontend build tool                        |
| Tailwind CSS v4  | UI styling                                 |
| React Router v7  | Frontend navigation                        |
| Node.js          | Backend runtime                            |
| Express.js       | REST API development                       |
| MongoDB          | Database                                   |
| Mongoose         | Database object modeling                   |
| Google Gemini AI | AI-powered analysis and content generation |
| Cloudinary       | File and media storage                     |
| Multer           | File upload handling                       |
| pdf-parse        | PDF text extraction                        |
| JWT              | Authentication                             |
| Zod              | Schema validation                          |
| Nodemailer       | Email services                             |

---

## 🏗️ Project Architecture

```text
AI-COACHES/
│
├── Backend/
│   ├── config/
│   │   └── Database and Cloudinary configuration
│   │
│   ├── controllers/
│   │   └── Authentication and AI analysis logic
│   │
│   ├── middleware/
│   │   └── JWT authentication middleware
│   │
│   ├── models/
│   │   └── User and report database models
│   │
│   └── routes/
│       └── Backend API routes
│
└── Frontend/
    └── resume_ai/
        │
        ├── public/
        │   └── Static assets
        │
        └── src/
            ├── components/
            │   └── Reusable UI components
            │
            ├── features/
            │   ├── auth/
            │   │   └── Login, Signup, Password Reset
            │   │
            │   └── interview/
            │       └── Reports, Charts, Timelines,
            │           and Resume Uploads
            │
            └── index.css
                └── Global styling and transitions
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js 18 or above
- MongoDB or MongoDB Atlas
- Cloudinary account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd AI-Coaches
```

### 2. Install Backend Dependencies

```bash
cd Backend
npm install
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd Frontend/resume_ai
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `Backend` folder.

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

**Important:** Never upload your actual API keys, passwords, or `.env` file to GitHub.

### 5. Run the Backend

```bash
cd Backend
npm run dev
```

### 6. Run the Frontend

In another terminal:

```bash
cd Frontend/resume_ai
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

---

## 🔒 Security Implementation

Security is an important part of the application.

- JWT-based authentication for protected API routes.
- Zod validation for incoming data.
- Environment variables for sensitive configuration.
- Password-reset email functionality.
- Multer and Cloudinary-based file upload handling.

---

## 🌍 Live Deployment

\<div align="center">

### Experience AI Coaches in Action

\<img src="[https://img.shields.io/badge/STATUS-LIVE-22C55E?style=for-the-badge&logo=render&logoColor=white](https://img.shields.io/badge/STATUS-LIVE-22C55E?style=for-the-badge\&logo=render\&logoColor=white)" alt="Live status"/>

\<br/>\<br/>

\<a href="[https://ai-coaches-client.onrender.com](https://ai-coaches-client.onrender.com)">
\<img src="[https://img.shields.io/badge/OPEN_AI_COACHES-8B5CF6?style=for-the-badge&logo=googlechrome&logoColor=white](https://img.shields.io/badge/OPEN_AI_COACHES-8B5CF6?style=for-the-badge\&logo=googlechrome\&logoColor=white)" alt="Open AI Coaches"/>
\</a>

\<br/>\<br/>

**Live URL:**

[https://ai-coaches-client.onrender.com](https://ai-coaches-client.onrender.com)

\</div>

---

## 📊 GitHub Statistics

\<div align="center">

\<img src="[https://github-readme-stats.vercel.app/api?username=sarthakkotawar2303-glitch&show_icons=true&theme=tokyonight&hide_border=true](https://github-readme-stats.vercel.app/api?username=sarthakkotawar2303-glitch\&show_icons=true\&theme=tokyonight\&hide_border=true)" height="170" alt="GitHub stats"/>

\<img src="[https://github-readme-streak-stats.herokuapp.com/?user=sarthakkotawar2303-glitch&theme=tokyonight&hide_border=true](https://github-readme-streak-stats.herokuapp.com/?user=sarthakkotawar2303-glitch\&theme=tokyonight\&hide_border=true)" height="170" alt="GitHub contribution streak"/>

\</div>

---

## 📄 License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.

---

\<div align="center">

### 💜 Built with AI, creativity, and a passion for better interview preparation.

**AI COACHES — Prepare with Purpose. Perform with Confidence.**

⭐ If you find this project useful, consider giving it a star!

\</div>
