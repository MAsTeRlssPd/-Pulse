from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.router import router

import sys
import os
from contextlib import asynccontextmanager
import asyncio

# Need to import our new modules
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
try:
    from bot.telegram import dp, bot, WEBHOOK_URL
    from aiogram.types import Update
except ImportError:
    pass # Will be available after pip install

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Setup webhook
    try:
        await bot.set_webhook(url=WEBHOOK_URL)
    except Exception as e:
        print("Bot webhook err", e)
    yield
    try:
        await bot.delete_webhook()
        await bot.session.close()
    except Exception:
        pass

app = FastAPI(title="SevaPulse API", description="AI-powered civic issue resolution platform API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")

@app.post("/api/telegram/webhook")
async def telegram_webhook(update: dict):
    if 'bot' in globals():
        telegram_update = Update(**update)
        await dp.feed_update(bot=bot, update=telegram_update)
    return {"status": "ok"}

app.include_router(router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to SevaPulse API"}
