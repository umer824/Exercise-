from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.endpoints import auth, exercises

app = FastAPI(title=settings.PROJECT_NAME, version=settings.PROJECT_VERSION)

# CORS Middleware
# NOTE: When allow_credentials=True, you cannot use wildcard "*" for origins.
# Specify exact origins for production; using localhost for development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Zenith Fitness & Wellness API"}

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(exercises.router, prefix="/exercises", tags=["exercises"])
