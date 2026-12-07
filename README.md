# CV Analyzer: AI Interview Prep

An AI-powered web app that turns your resume and a target job description into a personalised **interview report**: a match score, likely technical and behavioral questions (with the interviewer's intent and how to answer), your skill gaps, and a 7-day preparation plan.

Upload your resume, paste the job description, add a short self-description, and let Gemini do the analysis.

<!-- Add a screenshot or demo GIF here:
![CV Analyzer demo](./docs/demo.png)
-->

## Features

- **Resume + JD matching**: upload a PDF resume and paste a job description to get a 0-100 match score.
- **Interview questions**: 4 technical and 4 behavioral questions, each with the interviewer's intention and a suggested answer approach.
- **Skill gap analysis**: 5 skill gaps, each rated `low`, `medium` or `high` severity.
- **7-day preparation plan**: a day-by-day focus and task list.
- **Authentication**: register, login and logout with JWT stored in a cookie; logged-out tokens are blacklisted.
- **Saved reports**: every generated report is stored in MongoDB and can be reopened by its ID.
- **Structured, validated AI output**: Gemini is forced to return JSON that is validated against a Zod schema before it is saved.

## Tech Stack

| Layer    | Technology                                                                 |
| -------- | -------------------------------------------------------------------------- |
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, Axios                        |
| Backend  | Node.js, Express 5, Mongoose, Multer, pdf-parse, JWT, bcrypt, cookie-parser |
| Database | MongoDB                                                                    |
| AI       | Google Gemini via `@google/genai`, with Zod schema validation              |

## Project Structure

```
CV_Analyzer/
├── backend/
│   ├── server.js                  # Entry point (loads env, connects DB, starts server)
│   └── src/
│       ├── app.js                 # Express app, CORS, routes
│       ├── Config/database.js     # MongoDB connection
│       ├── Controllers/           # auth + interview controllers
│       ├── Routes/                # /api/auth and /api/interview routes
│       ├── middleware/            # JWT auth, Multer file upload
│       ├── models/                # User, InterviewReport, token blacklist
│       └── Services/ai.service.js # Gemini prompt, schema and validation
└── frontend/
    └── src/
        ├── features/
        │   ├── Auth/              # Login, Register, auth context, protected routes
        │   └── AI/                # Home (upload form), Interview (report), Loading
        ├── config/api.js          # API base URL from VITE_API_URL
        └── app.routes.jsx         # Client-side routes
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A MongoDB database (local, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the repository

```bash
git clone https://github.com/SardarAnmolsingh/CV_Analyzer.git
cd CV_Analyzer
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env     # then fill in your own values
npm start
```

The API runs on `http://localhost:3000` by default.

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env     # point VITE_API_URL at your backend
npm run dev
```

The app runs on `http://localhost:5173`.

## Environment Variables

Copy the `.env.example` file in each folder to `.env` and fill it in. Never commit your real `.env` files.

### Backend (`backend/.env`)

| Variable         | Required | Description                                                        |
| ---------------- | -------- | ------------------------------------------------------------------ |
| `mongo_url`      | Yes      | MongoDB connection string                                          |
| `jwt_secret`     | Yes      | Long random string used to sign JWTs                               |
| `GEMINI_API_KEY` | Yes      | Google Gemini API key                                              |
| `FRONTEND_URL`   | Yes      | Frontend origin allowed by CORS (e.g. `http://localhost:5173`)     |
| `PORT`           | No       | Server port (defaults to `3000`)                                   |

### Frontend (`frontend/.env`)

| Variable        | Required | Description                                          |
| --------------- | -------- | ---------------------------------------------------- |
| `VITE_API_URL`  | Yes      | Base URL of the backend (e.g. `http://localhost:3000`) |

## API Reference

All routes are prefixed with `/api`.

### Auth

| Method | Endpoint         | Auth | Description                          |
| ------ | ---------------- | ---- | ------------------------------------ |
| POST   | `/auth/register` | No   | Create an account                    |
| POST   | `/auth/login`    | No   | Log in with email or username        |
| POST   | `/auth/logout`   | No   | Log out and blacklist the token      |
| GET    | `/auth/get-me`   | Yes  | Get the logged-in user               |

### Interview reports

| Method | Endpoint                        | Auth | Description                                                                      |
| ------ | ------------------------------- | ---- | -------------------------------------------------------------------------------- |
| POST   | `/interview/`                   | No   | Generate a report (`multipart/form-data`: `resume`, `Jobdescription`, `selfDescription`) |
| GET    | `/interview/report/:interviewId`| Yes  | Fetch a single report                                                            |
| GET    | `/interview/`                   | Yes  | List all of the user's reports                                                   |

## How It Works

1. The user uploads a PDF resume and fills in the job description and a short self-description.
2. The backend extracts the resume text with `pdf-parse`.
3. The text, self-description and job description are sent to Gemini with a strict JSON schema.
4. The response is parsed and validated with Zod, then saved to MongoDB.
5. The frontend renders the report: score, questions, skill gaps and the 7-day plan.

## Scripts

**Backend**

| Command       | Description          |
| ------------- | -------------------- |
| `npm start`   | Start the API server |

**Frontend**

| Command           | Description                 |
| ----------------- | --------------------------- |
| `npm run dev`     | Start the Vite dev server   |
| `npm run build`   | Build for production        |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint                  |

## Roadmap

- Support DOCX resumes alongside PDF
- Download the report as a PDF
- Report history dashboard with search and filters
- Mock interview mode with answer feedback

## Contributing

Contributions, issues and feature requests are welcome. Fork the repo, create a feature branch, and open a pull request.

## License

Distributed under the MIT License. See [LICENSE](./LICENSE) for details.

## Author

**Anmol Singh**: [GitHub](https://github.com/SardarAnmolsingh)
