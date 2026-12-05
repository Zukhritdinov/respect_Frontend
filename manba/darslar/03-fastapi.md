---
title: FastAPI: birinchi API
module: Backend
goal: Python virtual muhitini sozlash, sozlamalarni .env dan o'qish va birinchi API manzilini ishga tushirish.
time: 30 daqiqa
---
Endi backend ni boshlaymiz. Bu darsning oxirida brauzerda `http://127.0.0.1:8000/docs` ochiladi. Bu FastAPI o'zi yaratadigan interaktiv API hujjati.

## Virtual muhit nima?

Har bir Python loyihasining o'z kutubxonalari va versiyalari bor. Ularni butun kompyuterga o'rnatsak, loyihalar bir-biriga xalaqit beradi. **Virtual muhit** (`.venv`) — loyiha ichidagi alohida Python. Kutubxonalar faqat shu yerga o'rnatiladi.

## 1-qadam: kutubxonalar ro'yxati

@file backend/requirements.txt

Har bir qatorda kutubxona nomi va eng kichik versiyasi (`>=`) bor, izohda esa nima uchun kerakligi yozilgan. `uvicorn[standard]` — FastAPI ilovasini ishga tushiradigan server. `[standard]` uning qo'shimcha imkoniyatlarini ham o'rnatadi, masalan, fayl o'zgarganda qayta yuklashni.

## 2-qadam: muhitni yaratish va o'rnatish

@run backend
cd D:\loyihalar\kitob-dokoni\backend
python -m venv .venv
.\.venv\Scripts\python -m pip install --upgrade pip
.\.venv\Scripts\python -m pip install -r requirements.txt
@end

::: info Nega `.\.venv\Scripts\python`?
Odatda muhit `Activate.ps1` bilan "faollashtiriladi". Lekin Windows ko'pincha skriptlarni bloklaydi. Muhitdagi `python.exe` ni to'g'ridan-to'g'ri chaqirish har doim ishlaydi va qaysi Python ishlayotganini aniq ko'rsatadi.
:::

## 3-qadam: `app` paketi

Backend kodi `backend\app` papkasida turadi. Papkada `__init__.py` fayli bo'lsa, Python uni **paket** deb biladi va `from app.config import ...` ko'rinishidagi importlar ishlaydi.

@run backend
New-Item -ItemType Directory -Force app
@end

@file backend/app/__init__.py

## 4-qadam: sozlamalar

Baza paroli va JWT kalitini kod ichiga yozmaymiz. Kod Git ga tushadi, parollar esa tushmasligi kerak. Ular `.env` da turadi, `config.py` esa ularni o'qiydi:

@file backend/app/config.py

- `load_dotenv(...)` — `.env` faylidagi `QATOR=QIYMAT` larni **muhit o'zgaruvchilariga** yuklaydi. Keyin ularni `os.getenv("DATABASE_URL")` bilan o'qiymiz.
- `_required` — majburiy sozlama bo'lmasa, dastur darhol **tushunarli xabar** bilan to'xtaydi. Aks holda xato keyinroq, chalkash joyda chiqardi.
- `UPLOAD_DIR`, `MAX_COVER_BYTES`, `ALLOWED_IMAGE_TYPES` — muqova rasmlari uchun. 10-darsda kerak bo'ladi.

## 5-qadam: FastAPI ilovasi

`main.py` — backend ning kirish nuqtasi. Hozircha unda faqat ikkita manzil bor:

@code backend/app/main.py
r"""
main.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)
--------------------------------------------------
Ishga tushirish (backend papkasida):
    .\.venv\Scripts\uvicorn app.main:app --reload

    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash
    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi

Bu fayl faqat "yig'adi": sozlamalar, xato ushlovchilar, statik fayllar va
routers/ papkasidagi route lar.
"""

from fastapi import FastAPI
from fastapi.responses import RedirectResponse

app = FastAPI(
    title="Kitob do'koni API",
    version="1.0.0",
    description="O'quv loyihasi: React + FastAPI + PostgreSQL.",
)


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health():
    return {"status": "ok"}
@end

Qanday ishlaydi:

- `app = FastAPI(...)` — ilova obyekti. `title` va `description` hujjat sahifasida ko'rinadi.
- `@app.get("/api/health")` — **dekorator**. "Kimdir `GET /api/health` so'rasa, pastdagi funksiyani chaqir" degani.
- Funksiya oddiy Python `dict` qaytaradi, FastAPI uni o'zi **JSON** ga aylantiradi.
- `tags=["Tizim"]` — Swagger da manzillar shu nomli guruhga yig'iladi.
- `include_in_schema=False` — bu manzil hujjatda ko'rinmaydi.
- Fayl boshidagi `r"""` — "xom" satr. Unda `\` belgisi maxsus ma'no bermaydi, Windows yo'llarini yozish qulay.

## 6-qadam: serverni ishga tushirish

@run backend
.\.venv\Scripts\uvicorn app.main:app --reload
@end

`app.main:app` — "`app/main.py` faylidagi `app` obyekti". `--reload` — kod o'zgarsa, server o'zi qayta ishga tushadi.

::: check Tekshiring
1. Terminalda `Uvicorn running on http://127.0.0.1:8000` yozuvi chiqadi.
2. Brauzerda [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health) ni oching: `{"status":"ok"}` ko'rinadi.
3. [http://127.0.0.1:8000](http://127.0.0.1:8000) ni oching: sahifa o'zi `/docs` ga o'tadi, ya'ni **Swagger UI** ochiladi. "Tizim" guruhidagi `GET /api/health` ni oching, **Try it out**, keyin **Execute** bosing. Javob `200` bo'lishi kerak.
:::

::: error Xato chiqsa
- `RuntimeError: DATABASE_URL sozlamasi topilmadi` — `backend\.env` yo'q. U 2-darsdagi `db-init.ps1` bilan yaratiladi. Buyruqni `backend` papkasida ishga tushirayotganingizni tekshiring.
- `ModuleNotFoundError: No module named 'app'` — buyruq `backend` papkasida emas, boshqa joyda ishga tushirilgan.
- `[Errno 10048] ... address already in use` — 8000-port band (masalan, tayyor namuna loyiha ishlayapti). O'sha serverni to'xtating.
- Kodni o'zgartirdingiz, lekin server yangilanmadi — Windows da `--reload` ba'zan qotib qoladi. Terminalda **Ctrl+C** bosing va qayta ishga tushiring.
:::

Server ishlab tursin. Keyingi darslarda `--reload` tufayli har saqlashda o'zi yangilanadi. To'xtatish uchun terminalda **Ctrl+C** bosing.

@tree
