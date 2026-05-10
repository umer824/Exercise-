from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

app = FastAPI(title=settings.PROJECT_NAME, version=settings.PROJECT_VERSION)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Zenith Fitness & Wellness API"}

from app.api.endpoints import auth, exercises

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(exercises.router, prefix="/exercises", tags=["exercises"])
