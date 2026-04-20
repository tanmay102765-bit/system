# Smart Intelligence Platform

A full-stack application featuring an Intelligence Fusion Dashboard and a Predictive Urban Growth Model.

## Project Structure

- **`frontend/`**: React application built with Vite and Tailwind CSS. Provides the map-based data visualization and dashboard.
- **`backend/`**: Node.js and Express API. Handles data persistence with MongoDB and proxies requests to the ML service.
- **`ml-service/`**: Python FastAPI service for the Predictive Urban Growth Model (ML-based heatmap prediction).

## Prerequisites

- Node.js
- Python (3.9+)
- MongoDB

## Setup Instructions

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend
```bash
cd backend
npm install
node src/index.js
```

### 3. ML Service
```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload
```
