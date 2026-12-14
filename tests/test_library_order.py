from datetime import datetime, timezone

from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.database import Base
from app.models import Book, ReadingProgress, User
from app.services.books import list_user_books


def test_recent_books_use_only_this_readers_history(monkeypatch):
    monkeypatch.setattr("app.services.books.is_uncat", lambda user: False)
    engine = create_engine("sqlite://")
    Base.metadata.create_all(engine)
    with Session(engine) as db:
        users = [User(telegram_id=str(n)) for n in range(2)]
        db.add_all(users)
        db.flush()
        books = [
            Book(title=name, user_id=owner.id, source_type="txt")
            for name, owner in zip(["Old", "New", "Заповіт", "Private"], [users[0], users[0], users[1], users[1]])
        ]
        db.add_all(books)
        db.flush()
        assert list_user_books(db, users[0]) == [books[2], books[1], books[0]]
        for reader, book, day in [(0, 1, 1), (0, 0, 2), (1, 2, 3)]:
            db.add(ReadingProgress(user_id=users[reader].id, book_id=books[book].id,
                                   last_opened_at=datetime(2026, 1, day, tzinfo=timezone.utc)))
        db.flush()
        assert list_user_books(db, users[0]) == [books[0], books[1], books[2]]
        assert list_user_books(db, users[1]) == [books[2], books[3]]
