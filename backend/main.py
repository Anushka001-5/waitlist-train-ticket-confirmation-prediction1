from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from contextlib import asynccontextmanager
from rag.pipeline import (
    build_vector_store,
    predict_and_explain
)
from train_mapping import TRAIN_INFO

# global variable to hold the collection
collection = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # runs on startup
    global collection
    collection = build_vector_store()
    print("Vector store ready")
    yield
    # runs on shutdown (nothing to clean up)
    print("Shutting down")

app = FastAPI(
    title="Train Waitlist Prediction API",
    description="Predicts WL confirmation probability with RAG explanation",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    train_name: str
    wl_position: int
    days_before: int
    travel_class: str
    quota: str


class PredictionResponse(BaseModel):
    probability:    float
    explanation:    str
    sources_used:   list[str]


@app.post("/predict", response_model=PredictionResponse)
def predict(req: PredictionRequest):

    try:

        train = TRAIN_INFO.get(req.train_name)

        if not train:
            raise HTTPException(
                status_code=400,
                detail="Invalid train selected"
            )

        result = predict_and_explain(
            collection=collection,

            train_type=train["train_type"],
            route_demand=train["route_demand"],

            wl_position=req.wl_position,
            days_before=req.days_before,

            travel_class=req.travel_class,
            quota=req.quota,

            season="Normal",
            day_of_week="Mon"
        )

        return PredictionResponse(
            probability=result["probability"],
            explanation=result["explanation"],
            sources_used=result["retrieved_from"]
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.get("/health")
def health():
    return {"status": "ok"}