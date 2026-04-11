import asyncio
from bot.telegram import bot, dp

async def main():
    print("Deleting webhook (if any) and starting polling...")
    await bot.delete_webhook(drop_pending_updates=True)
    print("Bot is now running! Send /start to the bot on Telegram.")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
