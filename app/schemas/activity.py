from __future__ import annotations

from datetime import date

from pydantic import BaseModel, Field


class StreakStatus(BaseModel):
    streak_days: int
    completed_today: bool
    just_completed_today: bool = False
    today: date
    week_dates: list[date] = Field(default_factory=list)
    recent_dates: list[date] = Field(default_factory=list)
    reading_days: int = 0
    sessions: int = 0
