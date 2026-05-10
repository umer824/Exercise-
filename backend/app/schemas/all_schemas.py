from pydantic import BaseModel, EmailStr, ConfigDict
from typing import List, Optional
from uuid import UUID
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    fitness_goal: Optional[str] = None
    profile_picture: Optional[str] = None

class UserOut(UserBase):
    id: UUID
    streak_count: int
    fitness_goal: Optional[str] = None
    profile_picture: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# Exercise Schemas
class ExerciseBase(BaseModel):
    name: str
    category: str
    description: str
    instructions: List[str]
    difficulty: str
    image_url: Optional[str] = None
    video_link: Optional[str] = None
    target_muscles: str
    equipment_needed: str

class ExerciseOut(ExerciseBase):
    id: int
    image_url: Optional[str] = None
    video_link: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

# WorkoutLog Schemas
class WorkoutLogBase(BaseModel):
    exercise_id: int
    sets: int
    reps: int
    weight: Optional[float] = None
    duration_seconds: int

class WorkoutLogCreate(WorkoutLogBase):
    pass

class WorkoutLogOut(WorkoutLogBase):
    id: int
    user_id: UUID
    completed_at: datetime
    weight: Optional[float] = None

    model_config = ConfigDict(from_attributes=True)
