# Real Estate Hub

Real Estate Hub is a full-stack property discovery and valuation project focused on Kolhapur, Maharashtra, with support for nearby cities. It combines property listings and buyer/seller workflows with a machine-learning price prediction service.

## Features

- Browse, search, compare, and save property listings.
- Buyer, seller, and administrator workflows with JWT authentication.
- Property inquiries, seller dashboards, and listing administration.
- Property price estimates from a Python machine-learning service.
- Interactive property map and real-estate assistant UI.

## Project structure

| Directory | Purpose |
| --- | --- |
| `frontend/` | React 18 single-page app built with Vite and Tailwind CSS |
| `backend/` | Node.js and Express REST API, with MongoDB/Mongoose support |
| `ml-service/` | Python FastAPI service for property price prediction |
| `dataset/` | Property dataset and generator |
| `docs/` | Architecture, project report, and presentation material |

## Requirements

- Node.js 18 or later and npm
- Python 3.10 or later
- MongoDB, either local or hosted

## Setup

Install JavaScript dependencies from the project root:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

Create local environment files from the checked-in examples. On PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
Copy-Item ml-service/.env.example ml-service/.env
```

Set `MONGODB_URI` and a private, randomly generated `JWT_SECRET` in `backend/.env`. The frontend variables configure its backend and ML service URLs; the ML service defaults to port 8000. Never commit `.env` files or real credentials.

Install Python dependencies for the ML service:

```powershell
py -m venv ml-service/.venv
ml-service/.venv/Scripts/python -m pip install -r ml-service/requirements.txt
```

## Run locally

Start the backend and frontend together from the project root:

```bash
npm run dev
```

The backend listens on port 5000 and the Vite frontend on port 5173 by default. Start the ML service in a separate terminal from the project root:

```powershell
ml-service/.venv/Scripts/python -m uvicorn app.main:app --reload --app-dir ml-service --port 8000
```

FastAPI's interactive API documentation is available at `http://localhost:8000/docs`. The backend health route is `http://localhost:5000/api/health`.

For a production frontend build, run:

```bash
npm run build:frontend
```

## Model and dataset

The ML API loads its trained pipeline from `ml-service/models/property_price_model.joblib` and metrics from `ml-service/models/model_metrics.json` when available. The dataset directory includes the supplied data and a generator script. Check the relevant documentation before regenerating project data or model artifacts.

## Documentation

See `docs/architecture.md` for system design, `docs/system_architecture_diagrams.md` for diagrams, and the other files in `docs/` for project report and presentation material.
