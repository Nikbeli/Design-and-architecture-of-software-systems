import logging
import requests
from telegram import Update, ReplyKeyboardMarkup, KeyboardButton
from telegram.ext import (
    ApplicationBuilder, CommandHandler, MessageHandler, filters,
    ConversationHandler, ContextTypes
)
import os
from dotenv import load_dotenv

# Загрузка переменных из .env
load_dotenv()
BOT_TOKEN = os.getenv("BOT_TOKEN")

# Этапы диалога
LOGIN_EMAIL, LOGIN_PASSWORD, OTP_VERIFY = range(3)

# Хранилище токенов и данных пользователей
user_data_store = {}  # {user_id: token}
user_profiles = {}    # {user_id: {"email": ..., "name": ...}}

logging.basicConfig(level=logging.INFO)

API_URL = "http://localhost:8988/api/v1"  # Твой адрес


# === Клавиатуры ===
main_menu_keyboard = ReplyKeyboardMarkup([
    [KeyboardButton("🩺 Услуги"), KeyboardButton("🧾 Профиль")],
    [KeyboardButton("🚪 Выйти")]
], resize_keyboard=True)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "👋 Добро пожаловать в медицинский бот!\n\n"
        "Войдите, чтобы получить доступ к услугам.\n"
        "Используйте /login для входа.",
        reply_markup=ReplyKeyboardMarkup([[KeyboardButton("/login")]], resize_keyboard=True)
    )


async def login_start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "📧 Введите ваш email:",
        reply_markup=ReplyKeyboardMarkup([["❌ Отменить"]], resize_keyboard=True)
    )
    return LOGIN_EMAIL


async def login_email(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if update.message.text == "❌ Отменить":
        return await cancel(update, context)

    context.user_data['email'] = update.message.text
    await update.message.reply_text(
        "🔐 Введите пароль:",
        reply_markup=ReplyKeyboardMarkup([["❌ Отменить"]], resize_keyboard=True)
    )
    return LOGIN_PASSWORD


async def login_password(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if update.message.text == "❌ Отменить":
        return await cancel(update, context)

    context.user_data['password'] = update.message.text
    try:
        response = requests.post(f"{API_URL}/auth/login", json={
            "email": context.user_data['email'],
            "password": context.user_data['password']
        })

        if response.status_code == 200:
            await update.message.reply_text(
                "📬 Код подтверждения отправлен на почту.\nВведите OTP:",
                reply_markup=ReplyKeyboardMarkup([["❌ Отменить"]], resize_keyboard=True)
            )
            return OTP_VERIFY
        else:
            await update.message.reply_text(
                f"⚠️ Ошибка логина: {response.text}",
                reply_markup=main_menu_keyboard
            )
            return ConversationHandler.END
    except Exception as e:
        logging.exception("Ошибка соединения")
        await update.message.reply_text("🌐 Ошибка соединения с сервером.")
        return ConversationHandler.END


async def verify_otp(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if update.message.text == "❌ Отменить":
        return await cancel(update, context)

    otp = update.message.text
    response = requests.post(f"{API_URL}/auth/token", json={
        "email": context.user_data['email'],
        "otp": otp
    })

    if response.status_code == 200:
        try:
            data = response.json()
            token = data.get("token", "").strip()
        except:
            token = response.text.strip()

        if token:
            user_profiles[update.effective_user.id] = {
                "email": context.user_data['email'],
                "token": token,
                "name": context.user_data['email'].split("@")[0].capitalize()
            }

            await update.message.reply_text(
                f"✅ Авторизация успешна, {user_profiles[update.effective_user.id]['name']}!\n"
                "Выберите действие ниже:",
                reply_markup=main_menu_keyboard
            )
        else:
            await update.message.reply_text("🚫 Не удалось получить токен.")
    else:
        await update.message.reply_text(f"🚫 Неверный OTP: {response.text}", reply_markup=main_menu_keyboard)

    return ConversationHandler.END


async def get_services(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    profile = user_profiles.get(user_id)

    if not profile:
        await update.message.reply_text("🔒 Вы не авторизованы. Используйте /login")
        return

    # === Параметры запроса ===
    headers = {"Authorization": f"Bearer {profile['token']}"}
    
    # По умолчанию первая страница
    args = context.args
    page = 1
    search_query = None

    if args:
        for arg in args:
            if "page=" in arg:
                try:
                    page = int(arg.split("=")[1])
                except:
                    page = 1
            elif "search=" in arg:
                search_query = arg.split("=", 1)[1]

    params = {"page": page - 1, "size": 5}

    if search_query:
        params["name"] = search_query

    # === Запрос к API ===
    response = requests.get(f"{API_URL}/medical_services", headers=headers, params=params)

    if response.status_code == 200:
        data = response.json()
        services = data.get("content", [])
        total_pages = data.get("totalPages", 1)

        if not services:
            await update.message.reply_text("🏥 Нет доступных медицинских услуг.")
            return

        # === Формируем сообщение ===
        msg = "🩺 <b>Медицинские услуги:</b>\n\n"
        for s in services:
            msg += (
                f"🩺 <b>{s['name']}</b>\n"
                f"💸 Цена: <i>{s['price']} руб.</i>\n"
                f"📄 {s['description']}\n\n"
            )

        # === Кнопки навигации ===
        keyboard = []

        # Если есть предыдущие/следующие страницы — добавляем стрелочки
        nav_buttons = []
        if page > 1:
            nav_buttons.append(KeyboardButton("⬅️ Назад"))
        if page < total_pages:
            nav_buttons.append(KeyboardButton("➡️ Вперёд"))

        if nav_buttons:
            keyboard.append(nav_buttons)
        keyboard.append([KeyboardButton("🚪 Главное меню")])

        reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)

        # === Отправка результата ===
        if update.message.text and ("⬅️ Назад" in update.message.text or "➡️ Вперёд" in update.message.text):
            await update.message.edit_text(msg, parse_mode="HTML", reply_markup=reply_markup)
        else:
            await update.message.reply_text(msg, parse_mode="HTML", reply_markup=reply_markup)

    else:
        await update.message.reply_text(f"⚠️ Ошибка при получении услуг: {response.text}")


async def show_services_page(update: Update, context: ContextTypes.DEFAULT_TYPE, page: int):
    user_id = update.effective_user.id
    profile = user_profiles.get(user_id)

    if not profile:
        await update.message.reply_text("🔒 Вы не авторизованы. Используйте /login")
        return

    headers = {"Authorization": f"Bearer {profile['token']}"}
    params = {"page": page - 1, "size": 5}

    response = requests.get(f"{API_URL}/medical_services", headers=headers, params=params)

    if response.status_code == 200:
        data = response.json()
        services = data.get("content", [])
        total_pages = data.get("totalPages", 1)

        context.user_data["current_service_page"] = page

        if not services:
            await update.message.reply_text("🏥 Нет доступных медицинских услуг.")
            return

        msg = f"🩺 <b>Медицинские услуги (страница {page}/{total_pages})</b>\n\n"
        for s in services:
            msg += (
                f"🩺 <b>{s['name']}</b>\n"
                f"💸 Цена: <i>{s['price']} руб.</i>\n"
                f"📄 {s['description']}\n\n"
            )

        # === Клавиатура ===
        keyboard = []

        nav_buttons = []
        if page > 1:
            nav_buttons.append(KeyboardButton("⬅️ Назад"))
        if page < total_pages:
            nav_buttons.append(KeyboardButton("➡️ Вперёд"))
        if nav_buttons:
            keyboard.append(nav_buttons)

        keyboard.append([KeyboardButton("🚪 Главное меню")])
        reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)

        # === Ответ ===
        if update.message.text in ["⬅️ Назад", "➡️ Вперёд"]:
            await update.message.delete()
            await update.message.reply_text(msg, parse_mode="HTML", reply_markup=reply_markup)
        else:
            await update.message.reply_text(msg, parse_mode="HTML", reply_markup=reply_markup)

    else:
        await update.message.reply_text("⚠️ Не удалось загрузить список услуг.")


async def profile_info(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    profile = user_profiles.get(user_id)

    if not profile:
        await update.message.reply_text("❌ Вы не авторизованы.")
        return

    headers = {"Authorization": f"Bearer {profile['token']}"}
    response = requests.get(f"{API_URL}/users/me", headers=headers)

    if response.status_code == 200:
        user_data = response.json()

        full_name = user_data.get("fullName", "—")
        gender = user_data.get("gender", "—")
        phone = user_data.get("phoneNumber", "—")
        birth_date = user_data.get("birthDate", "—")
        city = user_data.get("residenceCity", "—")

        # Форматируем дату
        try:
            from datetime import datetime
            date_formatted = datetime.strptime(birth_date.split("T")[0], "%Y-%m-%d").strftime("%d.%m.%Y")
        except Exception:
            date_formatted = "—"

        # Пол
        gender_map = {
            "Мужской": "🚹 Мужской",
            "Женский": "🚺 Женский",
            "Не указан": "⚪ Не указан"
        }
        gender_formatted = gender_map.get(gender, "❓ Неизвестный")

        msg = (
            f"👤 <b>Профиль</b>\n\n"
            f"🧑 Имя: <code>{full_name}</code>\n"
            f"{gender_formatted}\n"
            f"📞 Телефон: {phone}\n"
            f"🎂 Дата рождения: {date_formatted}\n"
            f"🏠 Город: {city}"
        )

        await update.message.reply_text(msg, parse_mode="HTML", reply_markup=main_menu_keyboard)
    else:
        await update.message.reply_text("⚠️ Не удалось загрузить профиль.", reply_markup=main_menu_keyboard)


async def logout_user(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user_id = update.effective_user.id
    if user_id in user_profiles:
        del user_profiles[user_id]

    await update.message.reply_text(
        "👋 Вы успешно вышли из аккаунта.\nДля повторного входа используйте /login",
        reply_markup=ReplyKeyboardMarkup([[KeyboardButton("/login")]], resize_keyboard=True)
    )


async def cancel(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("❌ Операция отменена.", reply_markup=main_menu_keyboard)
    return ConversationHandler.END


async def handle_menu_buttons(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = update.message.text

    if text == "🩺 Услуги":
        await show_services_page(update, context, page=1)

    elif text == "🧾 Профиль":
        await profile_info(update, context)

    elif text == "🚪 Выйти":
        await logout_user(update, context)

    elif text == "⬅️ Назад":
        current_page = context.user_data.get("current_service_page", 1)
        await show_services_page(update, context, page=current_page - 1)

    elif text == "➡️ Вперёд":
        current_page = context.user_data.get("current_service_page", 1)
        await show_services_page(update, context, page=current_page + 1)

    elif text == "🚪 Главное меню":
        await update.message.reply_text("🏠 Возвращаемся в главное меню.", reply_markup=main_menu_keyboard)

    else:
        await update.message.reply_text("❓ Неизвестная команда.")


if __name__ == '__main__':
    app = ApplicationBuilder().token(BOT_TOKEN).build()

    login_conv = ConversationHandler(
        entry_points=[CommandHandler("login", login_start)],
        states={
            LOGIN_EMAIL: [MessageHandler(filters.TEXT & ~filters.COMMAND, login_email)],
            LOGIN_PASSWORD: [MessageHandler(filters.TEXT & ~filters.COMMAND, login_password)],
            OTP_VERIFY: [MessageHandler(filters.TEXT & ~filters.COMMAND, verify_otp)],
        },
        fallbacks=[CommandHandler("cancel", cancel)],
    )

    app.add_handler(CommandHandler("start", start))
    app.add_handler(login_conv)
    app.add_handler(CommandHandler("services", get_services))
    app.add_handler(CommandHandler("profile", profile_info))
    app.add_handler(CommandHandler("logout", logout_user))

    # === Новый обработчик для кнопок меню ===
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_menu_buttons))

    print("Bot is running...")
    app.run_polling()