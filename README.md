# 🚀 Smart Intelligence Platform

A full-stack, enterprise-grade architecture featuring an interactive geographical **Intelligence Fusion Dashboard** paired alongside an analytical Machine Learning **Predictive Urban Growth** microservice mapping suite.

## 🌟 Key Features

1. **Intelligence Fusion Dashboard (React/Leaflet)**
   - Interactive, dynamic mapping cluster bridging frontend mapping visuals to localized backend geographic nodes precisely. 
   - Instantaneous, localized global-state toggling filtering nodes specifically by Source origin (`OSINT`, `HUMINT`, `IMINT`);
   - Hover-over interactive tooltip rendering supporting mapped imagery and robust dynamic metadata displays natively.
2. **Robust Backend API Architecture (Node/Express)**
   - Custom `multer` parsing interceptors to gracefully decompress, extract, and cast mapped points mathematically upon upload via `.CSV`, `.JSON`, and imagery bounds natively mapping onto `MongoDB`.
3. **Inference Modeling (Python FastAPI)**
   - Standalone analytical microservice engine operating independently to predict high-density geographical sprawl based on mathematical weighted inference limits natively scaling linearly bounded outputs globally.
   - Beautiful localized dynamic heatmapping projections representing density directly adjacent to formulation data sets dynamically.

---

## 🛠 Tech Stack

- **Frontend:** Vite, React, Tailwind CSS, Leaflet/React-Leaflet, Axios.
- **Backend:** Node.js, Express, MongoDB/Mongoose, Multer, CSV-Parser.
- **ML Microservice:** Python, FastAPI, Pydantic, Uvicorn.

---

## 💻 Setup Instructions

To spin up the entire application cleanly, open up three specific terminal layers:

### 1. The Database & Core Backend (Node.js)
The backend intercepts intelligence inputs and drives the mapping API.
```bash
cd backend
npm install
# Ensures MongoDB is running locally or specify your URI in backend/.env: MONGODB_URI=mongodb://localhost:27017/smart-intelligence
npm run dev
```

### 2. The Predictive Microservice (Python ML)
Handles the analytical sprawl bounds and inferences.
```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate  # (Windows: venv\Scripts\activate)
pip install -r requirements.txt
uvicorn app:app --reload
```

### 3. The Visual Frontend App (React)
Drives the user interface overlay connecting everything securely on standard `localhost` domains.
```bash
cd frontend
npm install
npm run dev
```

The primary frontend app defaults to running upon **`http://localhost:5173/`** globally. Let the architecture synthesize!
