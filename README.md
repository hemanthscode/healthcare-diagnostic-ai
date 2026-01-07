# Healthcare Diagnostic AI - MVP

An AI-powered healthcare diagnostic system using **MCP (Medical Context Protocol)** for structured clinical decision support.

## Tech Stack

### Backend
- **Node.js + Express** - Main API server (auth, cases, MCP, prescriptions)
- **Python + FastAPI** - Diagnostic service (labs, X-ray, ECG analysis)
- **Python + FastAPI + Groq (Llama3)** - RAG service (differential diagnosis recommendations)
- **MongoDB Atlas** - Database
- **LangChain** - LLM orchestration

### Frontend (planned)
- **React + Vite** - Patient portal & Doctor dashboard

---

## Project Structure

```
healthcare-diagnostic-ai/
├── server/
│   ├── api/                    # Node.js main backend
│   ├── diagnostic-service/     # Python FastAPI - diagnostics
│   └── rag-service/            # Python FastAPI - RAG + Groq
├── client/                     # (TBD) React frontends
├── docs/                       # Architecture & API docs
└── infrastructure/             # Docker, nginx configs
```

---

## Prerequisites

- **Node.js** 18+
- **Python** 3.11+
- **MongoDB Atlas** account (or local MongoDB)
- **Groq API key** ([get one here](https://console.groq.com))

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/healthcare-diagnostic-ai.git
cd healthcare-diagnostic-ai
```

### 2. Install Node API

```bash
cd server/api
npm install
cp .env.example .env
# Edit .env and add your MongoDB Atlas URI and JWT secret
```

### 3. Install Diagnostic Service

```bash
cd ../diagnostic-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

### 4. Install RAG Service

```bash
cd ../rag-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your GROQ_API_KEY
```

---

## Running the Backend

### Terminal 1 - Diagnostic Service

```bash
cd server/diagnostic-service
source venv/bin/activate
uvicorn app.main:app --reload --port 8001
```

**Runs on:** `http://localhost:8001`

### Terminal 2 - RAG Service

```bash
cd server/rag-service
source venv/bin/activate
uvicorn app.main:app --reload --port 8002
```

**Runs on:** `http://localhost:8002`

### Terminal 3 - Node API

```bash
cd server/api
npm run dev
```

**Runs on:** `http://localhost:4000`

---

## Testing with Postman

1. Import the collections:
   - `postman/healthcare-backend.postman_collection.json`
   - `postman/healthcare-diagnostics-rag.postman_collection.json`

2. Create a Postman environment with:
   - `base_url` = `http://localhost:4000`
   - `diag_base_url` = `http://localhost:8001`
   - `rag_base_url` = `http://localhost:8002`

3. Run requests in sequence (auth → case creation → diagnostics → RAG).

---

## API Endpoints

### Node API (`localhost:4000`)

- `POST /api/auth/register` - Register patient/doctor
- `POST /api/auth/login` - Login
- `GET /api/patients/me` - Get patient profile
- `POST /api/cases` - Create case from symptoms
- `GET /api/cases/me` - List patient's cases
- `GET /api/cases/:id` - Get case detail
- `POST /api/prescriptions/:caseId` - Create prescription (doctor)

### Diagnostic Service (`localhost:8001`)

- `POST /api/diagnostics/labs` - Analyze lab results
- `POST /api/diagnostics/xray` - Analyze X-ray image
- `POST /api/diagnostics/ecg` - Analyze ECG data

### RAG Service (`localhost:8002`)

- `POST /api/rag/diagnosis` - Generate differential diagnoses using Groq LLM

---

## Features Implemented (MVP)

- ✅ Patient & doctor registration/login (JWT auth)
- ✅ Case creation from symptoms
- ✅ MCP (Medical Context Protocol) for structured case data
- ✅ Rule-based diagnostic analysis (labs, X-ray, ECG)
- ✅ AI-powered differential diagnosis via Groq (Llama3)
- ✅ Prescription creation and retrieval
- ✅ Triage question flow

---

## Roadmap

- [ ] Integration endpoint: auto-run diagnostics + RAG when case created
- [ ] Patient portal UI (React)
- [ ] Doctor dashboard UI (React)
- [ ] Real-time notifications (WebSocket)
- [ ] Vector store integration (Qdrant) for medical knowledge retrieval
- [ ] Advanced X-ray analysis (CNN model)
- [ ] Deployment (Docker + AWS/GCP)

---

## Contributing

This is an intern/learning project. PRs welcome!

---