from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db.base import get_db
from app.models.all_models import Exercise
from app.schemas.all_schemas import ExerciseOut

router = APIRouter()

@router.get("/", response_model=List[ExerciseOut])
def get_exercises(db: Session = Depends(get_db)):
    return db.query(Exercise).all()

@router.get("/{exercise_id}", response_model=ExerciseOut)
def get_exercise(exercise_id: int, db: Session = Depends(get_db)):
    exercise = db.query(Exercise).filter(Exercise.id == exercise_id).first()
    if not exercise:
        raise HTTPException(status_code=404, detail="Exercise not found")
    return exercise
