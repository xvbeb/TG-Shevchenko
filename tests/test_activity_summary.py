from datetime import date

from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.database import Base
from app.models import ReadingActivity, User
from app.services import activity


def test_week_history_is_personal_and_respects_monday(monkeypatch):
    monkeypatch.setattr(activity, "_today", lambda: date(2026, 12, 17))
    engine = create_engine("sqlite://")
    Base.metadata.create_all(engine)
    with Session(engine) as db:
        reader = User(telegram_id="reader")
        other = User(telegram_id="other")
        db.add_all([reader, other])
        db.flush()
        for day in (13, 14, 16):
            db.add(ReadingActivity(user_id=reader.id, activity_date=date(2026, 12, day)))
        db.add(ReadingActivity(user_id=other.id, activity_date=date(2026, 12, 15)))
        db.flush()
        result = activity.record_reading_activity(db, reader)
        assert result.streak_days == 2
        assert result.reading_days == 4
        assert [d.day for d in result.week_dates] == [14, 16, 17]
        assert [d.day for d in result.recent_dates] == [17, 16, 14, 13]
        assert not activity.record_reading_activity(db, reader).just_completed_today
        assert activity.get_streak_status(db, other).reading_days == 1
