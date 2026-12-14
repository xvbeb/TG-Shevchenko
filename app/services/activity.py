from __future__ import annotations

from datetime import date, datetime, timedelta, timezone

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import ReadingActivity, ReadingSession, User
from app.schemas.activity import StreakStatus


def get_streak_status(db: Session, user: User, just_completed_today: bool = False) -> StreakStatus:
    today = _today()
    dates = _activity_dates(db, user, today)
    monday = today - timedelta(days=today.weekday())
    sessions = db.scalar(select(func.count(ReadingSession.id)).where(ReadingSession.user_id == user.id))
    return StreakStatus(
        streak_days=_calculate_streak(dates, today),
        week_dates=sorted(day for day in dates if day >= monday),
        sessions=sessions or 0,
        reading_days=len(dates),
        recent_dates=sorted(dates, reverse=True)[:5],
        completed_today=today in dates,
        just_completed_today=just_completed_today,
        today=today,
    )


def record_reading_activity(db: Session, user: User) -> StreakStatus:
    today = _today()
    activity = db.scalar(
        select(ReadingActivity).where(ReadingActivity.user_id == user.id, ReadingActivity.activity_date == today)
    )
    just_completed_today = activity is None
    if activity:
        activity.reads_count += 1
    else:
        db.add(ReadingActivity(user_id=user.id, activity_date=today, reads_count=1))

    db.flush()
    status = get_streak_status(db, user, just_completed_today=just_completed_today)
    user.gentle_streak_days = status.streak_days
    db.commit()
    db.refresh(user)
    return status


def _activity_dates(db: Session, user: User, today: date) -> set[date]:
    return set(
        db.scalars(
            select(ReadingActivity.activity_date)
            .where(ReadingActivity.user_id == user.id, ReadingActivity.activity_date <= today)
        )
    )


def _calculate_streak(activity_dates: set[date], today: date) -> int:
    streak = 0
    cursor = today
    while cursor in activity_dates:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


def _today() -> date:
    return datetime.now(timezone.utc).date()
