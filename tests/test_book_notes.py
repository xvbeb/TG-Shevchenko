from unittest.mock import Mock

import pytest
from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models import Book, BookChunk, User
from app.services.books import find_book_note


def lookup(*texts: str, marker: str = "7", source: str = "fb2"):
    db = Mock(spec=Session)
    db.scalar.return_value = Book(id=1, user_id=1, source_type=source)
    db.scalars.return_value = [
        BookChunk(book_id=1, chunk_index=i, text=text) for i, text in enumerate(texts)
    ]
    return find_book_note(db, User(id=1, telegram_id="reader"), 1, marker)


def test_fb2_endnote_after_reference_skips_duplicate_title_and_chapter():
    result = lookup(
        "7\n\nНачало главы.", "Газета [7] и продолжение.", "7",
        "7\n\nЛиберальная\u00a0политическая газета.", "17\n\nДругое пояснение.",
        marker="[7]",
    )
    assert result == {
        "marker": "7", "found": True, "chunk_index": 3,
        "text": "Либеральная политическая газета.",
    }


@pytest.mark.parametrize("heading", ["[7]", "7.", "7)"])
def test_explicit_notes_still_stop_at_next_note(heading):
    result = lookup("Текст [7]", f"{heading} Пояснение.\n\n[8] Дальше.")
    assert result["text"] == "Пояснение."


@pytest.mark.parametrize("texts", [
    ("7\n\nГлава.", "Позднее [7]", "7"),
    ("Текст [7]", "7 человек", "17\n\nНе та сноска."),
    ("7\n\nНет ссылки.",),
])
def test_no_false_note(texts):
    assert lookup(*texts)["found"] is False


def test_plain_numeric_title_is_only_used_for_fb2():
    assert lookup("Текст [7]", "7\n\nГлава.", source="txt")["found"] is False


def test_invalid_marker():
    with pytest.raises(HTTPException) as error:
        lookup("Текст", marker="7a")
    assert error.value.status_code == 400


def test_explicit_note_takes_priority_over_numbered_chapter():
    result = lookup("Текст [7]", "[7] Пояснение.", "7\n\nНачало главы.")
    assert result["text"] == "Пояснение."
