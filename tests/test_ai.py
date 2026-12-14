from __future__ import annotations

from app.services.ai import looks_like_json_fragment, parse_json_payload


def test_parse_json_payload_accepts_plain_object() -> None:
    assert parse_json_payload('{"type":"quick","recap":"Previously"}') == {
        "type": "quick",
        "recap": "Previously",
    }


def test_parse_json_payload_extracts_markdown_fence() -> None:
    raw = 'Result:\n```json\n{"type":"fiction","events":["One"]}\n```'

    assert parse_json_payload(raw) == {"type": "fiction", "events": ["One"]}


def test_incomplete_json_is_rejected_as_fragment() -> None:
    raw = '{"type":"quick","recap":"unfinished"'

    assert parse_json_payload(raw) is None
    assert looks_like_json_fragment(raw) is True



def test_russian_recap_language_and_defaults() -> None:
    from app.services.ai import (
        WelcomeBonusRequest, build_welcome_bonus_prompt, fallback_bonus_payload,
        normalize_bonus_payload, raw_text_payload,
    )

    request = WelcomeBonusRequest(book_title="Маяк", current_chunk_index=1, ui_language="ru")
    assert "Мова відповіді: російська" in build_welcome_bonus_prompt(request)
    assert normalize_bonus_payload({}, "characters", "ru")["title"] == "Кто есть кто"
    assert raw_text_payload("quick", "", "ru")["title"] == "Что было раньше"
    assert fallback_bonus_payload("Текст", "ru")["title"] == "Короткое напоминание"
