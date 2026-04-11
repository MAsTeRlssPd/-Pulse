import os
from aiogram import Bot, Dispatcher, types, Router, F
from aiogram.filters import Command
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
import uuid
from datetime import datetime

TELEGRAM_TOKEN = os.getenv("TELEGRAM_TOKEN", "8376250593:AAEBpB6zo-wSyfYdTR3vk1vROMm-nMZZM5M")
WEBHOOK_URL = os.getenv("WEBHOOK_URL", "https://your-ngrok-url.app/api/telegram/webhook")

bot = Bot(token=TELEGRAM_TOKEN)
dp = Dispatcher()
router = Router()

class ReportState(StatesGroup):
    waiting_for_category = State()
    waiting_for_image = State()
    waiting_for_location = State()
    waiting_for_desc = State()

@router.message(Command("start"))
async def cmd_start(message: types.Message):
    await message.answer("Welcome to SevaPulse Civic Issue Reporting Bot! Use /report to create a new ticket.")

@router.message(Command("report"))
async def cmd_report(message: types.Message, state: FSMContext):
    keyboard = types.ReplyKeyboardMarkup(
        keyboard=[
            [types.KeyboardButton(text="Garbage"), types.KeyboardButton(text="Water")],
            [types.KeyboardButton(text="Road"), types.KeyboardButton(text="Electricity")]
        ],
        resize_keyboard=True,
        one_time_keyboard=True
    )
    await message.answer("Please select the issue category:", reply_markup=keyboard)
    await state.set_state(ReportState.waiting_for_category)

@router.message(ReportState.waiting_for_category)
async def process_category(message: types.Message, state: FSMContext):
    if message.text not in ["Garbage", "Water", "Road", "Electricity"]:
        await message.answer("Please select a valid category from the keyboard.")
        return
    await state.update_data(category=message.text)
    await state.set_state(ReportState.waiting_for_image)
    await message.answer("Great. Now please upload a photo of the issue.", reply_markup=types.ReplyKeyboardRemove())

@router.message(ReportState.waiting_for_image, F.photo)
async def process_image(message: types.Message, state: FSMContext):
    photo = message.photo[-1]
    file_id = photo.file_id
    await state.update_data(image_id=file_id)
    await state.set_state(ReportState.waiting_for_location)
    
    keyboard = types.ReplyKeyboardMarkup(
        keyboard=[[types.KeyboardButton(text="Share Location", request_location=True)]],
        resize_keyboard=True,
        one_time_keyboard=True
    )
    await message.answer("Thanks! Now please share your current location using the button below.", reply_markup=keyboard)

@router.message(ReportState.waiting_for_location, F.location)
async def process_location(message: types.Message, state: FSMContext):
    lat = message.location.latitude
    lng = message.location.longitude
    await state.update_data(lat=lat, lng=lng)
    await state.set_state(ReportState.waiting_for_desc)
    await message.answer("Got it! Finally, please provide a short description of the issue (or type 'skip').", reply_markup=types.ReplyKeyboardRemove())

@router.message(ReportState.waiting_for_desc)
async def process_desc(message: types.Message, state: FSMContext):
    desc = message.text if message.text.lower() != 'skip' else ""
    data = await state.get_data()
    
    ticket_id = f"SP-{datetime.now().strftime('%Y%m%d')}-{str(uuid.uuid4())[:4].upper()}"
    
    from db_service import save_report
    report_data = {
        "id": ticket_id,
        "user_id": str(message.from_user.id),
        "category": data['category'],
        "description": desc,
        "image_url": data.get('image_id'),
        "latitude": data['lat'],
        "longitude": data['lng'],
        "status": "open",
        "created_at": datetime.utcnow().isoformat(),
        "cluster_id": None
    }
    await save_report(report_data)
    
    await state.clear()
    await message.answer(f"Your issue has been successfully recorded.\n\nTicket ID: {ticket_id}\n\nYou will be notified of any updates.")

dp.include_router(router)
