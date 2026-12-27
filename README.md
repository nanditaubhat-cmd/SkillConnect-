# SkillConnect — Student Career Portal

SkillConnect is a student-focused career development portal that brings learning, peer networking, project collaboration and career preparation into one place.

## Features
- Student directory and project-partner requests
- Peer mentor profiles
- Learning links and Kannada + English notes
- Career roadmap and rule-based career matching
- Jobs, internships and event opportunity bookmarks
- Achievement portfolio and coding-practice notebook
- Resume preview and mock-interview prompts
- Dashboard with activity counts

## Project structure
```text
skillconnect-github/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── backend/
    ├── package.json
    └── server.js
```

## Run locally
### 1. Start the backend
```bash
cd backend
npm install
npm start
```
The API runs at `http://localhost:5000`.

### 2. Start the frontend
Open `frontend/index.html` in a browser. The frontend calls the API at `http://localhost:5000/api`.
For deployment, change `API_BASE` at the top of `frontend/app.js` to your deployed backend URL.

## API endpoints
- `GET /api/health`
- `GET /api/:resource`
- `POST /api/:resource`
- `DELETE /api/:resource/:id`

Supported resources: `students`, `projects`, `mentors`, `opportunities`, `achievements`, `notes`, `practice`.

## Important notes
This is a starter implementation, not a production-ready platform. It does not include authentication, private messaging, payment processing, AI recommendations, or verified live job listings. The backend stores data in a local JSON file; use a managed database and authentication provider before public production deployment. Never commit passwords, API keys or personal student data to GitHub.
