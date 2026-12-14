from __future__ import annotations

import asyncio
import logging

from aiogram import Bot, Dispatcher, F
from aiogram.filters import CommandStart
from aiogram.types import InlineKeyboardButton, InlineKeyboardMarkup, Message, ReplyKeyboardRemove, WebAppInfo

from app.config import get_settings


settings = get_settings()


def build_main_keyboard(is_admin: bool = False, ru: bool = False) -> InlineKeyboardMarkup:
    inline_keyboard = [
        [
            InlineKeyboardButton(
                text="Магия ТГШ" if ru else "Магія ТГШ",
                web_app=WebAppInfo(url=settings.telegram_webapp_url),
            )
        ]
    ]
    if is_admin:
        inline_keyboard.append(
            [
                InlineKeyboardButton(
                    text="Uncat dashboard",
                    web_app=WebAppInfo(url=_admin_webapp_url()),
                )
            ]
        )

    return InlineKeyboardMarkup(inline_keyboard=inline_keyboard)


async def handle_start(message: Message) -> None:
    ru = _is_russian(message)
    is_admin = settings.is_admin_telegram_id(message.from_user.id if message.from_user else None)
    await message.answer("Обновляю кнопки Mini App." if ru else "Оновлюю кнопки Mini App.", reply_markup=ReplyKeyboardRemove())
    await message.answer(
        "Привет! Я помогу вернуться к книге. Будем читать понемногу, без спешки." if ru else
        "Привіт. Я допоможу повернутися до книги маленькими спокійними сесіями.",
        reply_markup=build_main_keyboard(is_admin=is_admin, ru=ru),
    )


def _is_russian(message: Message) -> bool:
    return bool(message.from_user and (message.from_user.language_code or "").split("-")[0] == "ru")


async def handle_web_app_data(message: Message) -> None:
    await message.answer("Данные получены. Можно продолжить чтение." if _is_russian(message) else "Дані з Mini App отримано. Можна продовжувати читання.")


def _admin_webapp_url() -> str:
    return settings.telegram_webapp_url.rstrip("/") + "/admin/"


async def main() -> None:
    if not settings.telegram_bot_token:
        raise RuntimeError("TELEGRAM_BOT_TOKEN is required to run the bot")

    logging.basicConfig(level=logging.INFO)
    bot = Bot(token=settings.telegram_bot_token)
    dispatcher = Dispatcher()
    dispatcher.message.register(handle_start, CommandStart())
    dispatcher.message.register(handle_web_app_data, F.web_app_data)

    await dispatcher.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
