from sqlalchemy import Column, String, Integer, Float, DateTime, ForeignKey, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime, timezone
from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    profile_picture = Column(String, nullable=True)
    fitness_goal = Column(String, nullable=True)
    streak_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    workouts = relationship("WorkoutLog", back_populates="user")

class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String)
    description = Column(String)
    instructions = Column(JSON) # List of steps
    difficulty = Column(String) # Beginner, Intermediate, Advanced
    image_url = Column(String, nullable=True)
    video_link = Column(String, nullable=True)
    target_muscles = Column(String)
    equipment_needed = Column(String)

    workout_logs = relationship("WorkoutLog", back_populates="exercise")

class WorkoutLog(Base):
    __tablename__ = "workout_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    exercise_id = Column(Integer, ForeignKey("exercises.id"))
    sets = Column(Integer)
    reps = Column(Integer)
    weight = Column(Float, nullable=True)
    duration_seconds = Column(Integer)
    completed_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="workouts")
    exercise = relationship("Exercise", back_populates="workout_logs")
