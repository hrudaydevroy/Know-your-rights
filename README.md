# Know Your Rights

A citizen empowerment web app with searchable rights content, emergency resources, and an optional AI rights assistant.

This repo includes:
- A **frontend** with static HTML/CSS/JS in `frontend/`
- A **backend** Express server in `backend/` that serves frontend static files, the rights dataset, and an AI proxy
- A **local dataset** in `frontend/data/rights.json`
- A **login/register UI** in `frontend/loginprocess/` using browser storage

---

## Project Overview

This project is designed to help citizens access legal rights information quickly and easily.
It combines:
- a fast **search interface** for rights content,
- a **fallback to local JSON data** for search results,
- an **enhanced AI Assist mode** that uses a backend proxy to OpenAI,
- and an **interactive homepage** with emergency assistance cards.

The core experience is:
1. User opens the app in a browser.
2. They search for a right or legal topic.
3. The app scores and displays matching rights content from the local dataset.
4. If AI mode is enabled, the app also fetches a guided answer from the backend AI proxy.

---

## Architecture

![Architecture Diagram](docs/architecture.svg)

### Key components

- `frontend/html/index.html` — main public landing page
- `frontend/js/script.js` — search logic, AI assist, UI interactions, translations
- `frontend/data/rights.json` — offline rights dataset used by search
- `backend/server.js` — Express app, static hosting, `/rights`, and `/ai`
- `backend/package.json` — backend dependencies and start scripts
- `frontend/loginprocess/` — registration/login flow using browser `localStorage`

### Backend responsibilities

- Serve frontend static assets from `frontend/`
- Provide `GET /rights` for rights data
- Provide `POST /ai` as a secure proxy to OpenAI
- Support a dev mock mode when `OPENAI_API_KEY` is not configured

### Frontend responsibilities

- Render the landing page and search UI
- Load rights data from either:
  - `http://localhost:3000/articles` if json-server is running
  - `../data/rights.json` local dataset
  - fallback `http://localhost:3000/rights`
- Perform keyword matching and score results
- Send an AI prompt to `/ai` for enhanced answers
- Support a simple login/register flow via browser storage

---

## User Flow

![User Flow Diagram](docs/flow.svg)

### Search experience

1. User types a question or keyword into the search bar.
2. The app loads the rights data from the best available source.
3. A matching algorithm scores titles, descriptions, and keywords.
4. Top matching results are displayed instantly.
5. If the user clicks `AI Assist`, the app builds a smart prompt and sends it to the backend.
6. The backend returns a legal-guidance-style answer and the UI shows it with structured sections.

### AI Assist behavior

- The frontend gathers the top 5 local matches to provide context.
- It sends the question plus local context to `/ai`.
- The backend forwards the request to OpenAI using `gpt-4o-mini`.
- The backend returns a formatted answer with:
  - Brief explanation
  - Real-life examples
  - Practical next steps

### Login/Register behavior

- Registration stores the username/password pair in browser `localStorage`.
- Login checks credentials against stored values.
- No server-side authentication is currently implemented.

---

## Installation

### 1. Install backend dependencies

```powershell
cd backend
npm install
```

### 2. Start the API server

This repository includes an optional `json-server` dataset for user/article data:

```powershell
npm run api
```

This starts a fake API at `http://localhost:3000/` with endpoints such as:
- `GET /articles`
- `GET /user?email=...`
- `POST /user`

### 3. Start the Express frontend/AI server

In a second terminal:

```powershell
cd backend
npm start
```

This starts the app at:
- `http://localhost:3001/`

If you set `OPENAI_API_KEY`, the `/ai` endpoint will forward requests to OpenAI.
If the key is missing, the backend will respond with a development mock answer.

### 4. Open the app

Open your browser to:

```text
http://localhost:3001/
```

---

## How search works

- The frontend loads data with `loadData()` from:
  1. `http://localhost:3000/articles`
  2. `../data/rights.json`
  3. `http://localhost:3000/rights`
- Results are scored by exact title match, partial matches, description relevance, and keyword matches.
- Only items with positive scores are shown.
- Clickable results can navigate the user to rights pages if available.

## How AI Assist works

- The `askAI()` function builds a prompt using local result context.
- It requests `http://localhost:3001/ai` first, then tries `http://localhost:3000/ai`.
- The backend uses a system prompt that enforces a legal-rights assistant tone.
- The frontend formats the response into:
  - Brief explanation
  - Real-life examples
  - What you can do

---

## Important notes

- The current login/register flow is a prototype and stores passwords in client-side storage.
- For production, add a secure backend auth system, hashed passwords, and session management.
- The app currently uses static content and local dataset files.
- You can enhance it later by connecting a real database and expanding the AI prompt templates.

---

## Repository structure

```text
.
├── backend/
│   ├── package.json
│   ├── register.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── data/
│   │   └── rights.json
│   ├── html/
│   │   ├── index.html
│   │   └── ...
│   ├── js/
│   │   └── script.js
│   └── loginprocess/
│       ├── login/
│       └── register/
└── README.md
```

---

## Improvements to consider

- Add real authentication and session handling
- Move rights data to a real database or CMS
- Add real public/legal resources and curated links
- Support direct page navigation for search results
- Add automated tests for backend and frontend
- Improve UI accessibility and responsive behavior

---

## License

This project currently has no license file in the repository. Add a `LICENSE` if you want to make reuse terms explicit.
