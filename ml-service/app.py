from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Predictive Urban Growth Model API")

class PredictionRequest(BaseModel):
    latitude: float
    longitude: float

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "Smart Intelligence ML Service"}

@app.post("/predict")
def predict_growth(request: PredictionRequest):
    # Dummy predictive response representing a heatmap prediction
    return {
        "status": "success",
        "data": {
            "prediction": "growth_high",
            "heatmap_value": 0.85,
            "coordinates": {
                "lat": request.latitude,
                "lng": request.longitude
            }
        }
    }
