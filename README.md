
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rounded&height=200&color=0:0F172A,45:312E81,100:0891B2&text=AI%20COACHES&fontColor=FFFFFF&fontSize=65&fontAlignY=48&desc=INTELLIGENT%20CAREER%20PREPARATION%20PLATFORM&descSize=14&descAlignY=72&animation=fadeIn" width="100%" alt="AI Coaches Banner"/>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Montserrat&weight=700&size=22&duration=3500&pause=1200&color=67E8F9&center=true&vCenter=true&width=750&lines=Turn+Your+Ambition+Into+Achievement.;Prepare+With+Intelligence.+Perform+With+Confidence.;Your+Career+Journey%2C+Enhanced+By+AI." alt="AI Coaches Tagline"/>

<br/><br/>

<a href="https://ai-coaches-client.onrender.com">
<img src="https://img.shields.io/badge/EXPLORE_PLATFORM-0891B2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Application"/>
</a>
<a href="https://github.com/sarthakkotawar2303-glitch/AI-COACHES">
<img src="https://img.shields.io/badge/VIEW_SOURCE-1E293B?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
</a>
<a href="./LICENSE">
<img src="https://img.shields.io/badge/LICENSE-MIT-7C3AED?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="MIT License"/>
</a>

<br/><br/>

**Prepare with purpose. Improve with intelligence. Achieve with confidence.**

</div>

---

## About The Project

**AI Coaches** is an AI-powered career preparation platform designed to help students and job seekers prepare more effectively for their placement and career opportunities.

The platform uses Artificial Intelligence to generate personalized preparation reports by considering three important inputs:

- **Resume:** Understands the candidate's profile and existing skills.
- **Job Description:** Considers the requirements and expectations of the target role.
- **Self-Description:** Uses the candidate's own description to understand their background and career goals.

By bringing these inputs together, AI Coaches provides more personalized career preparation guidance and helps candidates understand how to prepare for their desired opportunities.

The goal is simple: make career preparation more structured, relevant, and intelligent.

## Key Features

<table>
<tr>
<td width="50%" valign="top">

### AI-Powered Analysis
Uses AI to process candidate information and generate personalized preparation reports.

</td>
<td width="50%" valign="top">

### Resume-Based Context
Uses resume information to understand a candidate's background and skills.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Job Description Integration
Considers job requirements to make preparation more relevant to the target opportunity.

</td>
<td width="50%" valign="top">

### Personalized Guidance
Combines candidate information and career context to support focused preparation.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Full-Stack Architecture
Connects a modern React frontend with a Node.js and Express backend.

</td>
<td width="50%" valign="top">

### Cloud-Based Deployment
Makes the application accessible through its deployed web platform.

</td>
</tr>
</table>

## How It Works

The platform follows a simple workflow to generate personalized career preparation guidance.

```mermaid
flowchart TD
    A([Start]) --> B[Open AI Coaches]
    B --> C[Provide Resume]
    C --> D[Enter Job Description]
    D --> E[Add Self-Description]
    E --> F[Submit Information]
    F --> G[Backend Processes Input]
    G --> H[AI-Powered Analysis]
    H --> I[Generate Preparation Report]
    I --> J[View Personalized Guidance]
    J --> K([End])

    style A fill:#312E81,color:#fff
    style K fill:#0891B2,color:#fff
    style H fill:#312E81,color:#fff
    style I fill:#164E63,color:#fff
```

## Technology Stack

The project uses modern technologies for frontend development, backend services, database management, and AI integration.

### Frontend

<p>
<img src="https://skillicons.dev/icons?i=react,vite,js,tailwind,sass,html,css" alt="Frontend Technologies"/>
</p>

- React 19
- Vite
- JavaScript
- Tailwind CSS
- Sass
- React Router
- Axios
- Lucide React

### Backend

<p>
<img src="https://skillicons.dev/icons?i=nodejs,express,mongodb" alt="Backend Technologies"/>
</p>

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Cloudinary
- JWT Authentication
- Bcrypt
- Nodemailer

### AI & Supporting Libraries

<p>
<img src="https://skillicons.dev/icons?i=js,nodejs" alt="Supporting Technologies"/>
</p>

- Google GenAI SDK
- Zod
- Zod to JSON Schema
- PDF Parse

### Development & Deployment

<p>
<img src="https://skillicons.dev/icons?i=git,github,vscode,postman,render" alt="Development Tools"/>
</p>

- Git and GitHub
- Visual Studio Code
- Postman
- Render

## System Architecture

AI Coaches follows a client-server architecture.

```mermaid
flowchart LR
    U[User] --> FE[React Frontend]
    FE --> API[Express REST API]
    API --> DB[(MongoDB)]
    API --> AI[Google GenAI]
    API --> FILE[Document Processing]
    AI --> API
    FILE --> API
    API --> FE
    FE --> R[Personalized Report]

    style U fill:#312E81,color:#fff
    style FE fill:#164E63,color:#fff
    style API fill:#312E81,color:#fff
    style AI fill:#0891B2,color:#fff
    style DB fill:#166534,color:#fff
    style R fill:#164E63,color:#fff
```

**Architecture overview:**

1. The user interacts with the React frontend.
2. The frontend communicates with the Express backend.
3. The backend handles application requests and processes submitted information.
4. Resume-related information can be processed using document-processing functionality.
5. The AI integration generates personalized preparation content.
6. The generated result is returned to the frontend for presentation.

## Project Structure

The repository is organized into separate frontend and backend applications.

```text
AI-COACHES/
│
├── Backend/
│   ├── server.js
│   ├── Config/
│   ├── Routes/
│   ├── Controllers/
│   ├── Models/
│   └── ...
│
├── Frontend/
│   └── resume_ai/
│       ├── public/
│       ├── src/
│       ├── index.html
│       ├── package.json
│       └── ...
│
├── .gitignore
├── LICENSE
└── README.md
```

*Note: This is a high-level structure. Additional files and folders may vary depending on the current repository version.*

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git
- A Google GenAI API key
- Cloudinary credentials if using its file-storage integration

### 1. Clone the Repository

```bash
git clone https://github.com/sarthakkotawar2303-glitch/AI-COACHES.git
```

```bash
cd AI-COACHES
```

### 2. Setup Backend

Open a terminal and navigate to the backend directory.

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory and configure the environment variables required by your backend code.

Example configuration:

```env
PORT=8000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

GOOGLE_GENAI_API_KEY=your_google_genai_api_key

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Important:** Use the exact environment variable names expected by your backend source code. The names above are illustrative; verify them against your configuration files before running the application.

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal and navigate to the frontend directory.

```bash
cd Frontend/resume_ai
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### 4. Build for Production

To create a production build of the frontend:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Environment Configuration

The application uses environment variables to manage sensitive credentials and configuration.

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `MONGO_URI` | MongoDB connection string |
| `GOOGLE_GENAI_API_KEY` | Google GenAI API credentials |
| `CLIENT_URL` | Frontend application URL |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

Keep your `.env` file private. Never commit API keys, database credentials, or other sensitive configuration to GitHub.

## Live Application

Experience AI Coaches through the deployed application.

<div align="center">

<a href="https://ai-coaches-client.onrender.com">
<img src="https://img.shields.io/badge/OPEN_AI_COACHES-0891B2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open AI Coaches"/>
</a>

<br/><br/>

**AI Coaches – Your Career Preparation Partner**

</div>

## Future Improvements

Some areas that could further enhance the platform:

- More personalized AI coaching experiences.
- Expanded interview preparation capabilities.
- Progress tracking and preparation history.
- Additional career development resources.
- More detailed candidate feedback and improvement suggestions.
- Enhanced user experience and performance.

## Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork this repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

5. Push your branch.

```bash
git push origin feature/your-feature
```

6. Open a Pull Request.

## Author

<div align="center">

### Sarthak Kotawar

**Computer Science Engineering Student | Full Stack Developer**

<a href="https://github.com/sarthakkotawar2303-glitch">
<img src="https://img.shields.io/badge/GitHub-Sarthak_Kotawar-181717?style=for-the-badge&logo=github" alt="GitHub Profile"/>
</a>

</div>

## License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project under the terms of the license.

See the [LICENSE](./LICENSE) file for complete details.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=100&color=0:0F172A,50:312E81,100:0891B2&section=footer&text=Keep%20Learning.%20Keep%20Growing.&fontSize=23&fontColor=FFFFFF&animation=fadeIn" width="100%" alt="Keep Learning and Growing"/>

**Built with passion, technology, and the power of AI.**

⭐ If you find this project useful, consider giving it a star!

</div>
