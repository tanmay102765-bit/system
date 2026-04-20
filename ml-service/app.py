from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Predictive Urban Growth Model")

# Add CORS middleware so the React frontend can fetch data without blocking
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. Define the input data structure
class GrowthRequest(BaseModel):
    price_growth: float
    demand: float
    infra_score: float

@app.get("/")
def home():
    return {"status": "ok", "message": "ML Prediction Service is running"}

# 2. Prediction Endpoint
@app.post("/predict")
def predict_growth(data: GrowthRequest):
    """
    Beginner-friendly weighted formula model.
    Assuming all inputs are scaled loosely out of 100.
    """
    
    # Define simple feature weights
    weight_price = 0.3
    weight_demand = 0.5
    weight_infra = 0.2
    
    # Calculate linear weighted sum
    raw_score = (data.price_growth * weight_price) + (data.demand * weight_demand) + (data.infra_score * weight_infra)
    
    # Keep output strictly clamped between 0 - 100
    growth_score = max(0.0, min(100.0, raw_score))
    
    # Return formatted JSON response
    return {
        "success": True,
        "growth_score": round(growth_score, 2),
        "inputs_used": {
            "price_growth": data.price_growth,
            "demand": data.demand,
            "infra_score": data.infra_score
        }
    }
