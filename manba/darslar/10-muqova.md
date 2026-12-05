---
title: Fayl yuklash: kitob muqovasi
module: Backend
goal: Rasm faylini qabul qilish, uning turi va hajmini xavfsiz tekshirish va statik manzildan berish.
time: 35 daqiqa
---
Admin kitobga muqova rasmini yuklay olishi kerak. Fayl JSON ichida yuborilmaydi. Buning uchun brauzer **multipart/form-data** formatidan foydalanadi: oddiy `<form>` dagi `<input type="file">` ham shu formatda yuboradi.

```text
React: FormData { file: muqova.png }  ──POST multipart/form-data──►  /api/books/5/cover
```

## 1-qadam: yuklash manzili

`routers/books.py` ning **oxiriga** qo'shing:

@part backend/app/routers/books.py 3

### Xavfsizlik: foydalanuvchi faylidan ehtiyot bo'ling

Fayl yuklash veb-ilovalardagi eng xavfli joylardan biri. Har bir qadam bitta xavfdan himoya qiladi:

1. **Hajm.** `MAX_COVER_BYTES + 1` bayt o'qiymiz. 1 bayt ko'p o'qilsa, fayl katta degani: **413**. Butun faylni xotiraga o'qimaymiz, chunki 5 GB "rasm" serverni to'xtatib qo'yishi mumkin.
2. **Tur.** Fayl nomiga (`rasm.png`) va brauzer yuborgan `Content-Type` ga **ishonib bo'lmaydi**, ularni istalgancha soxtalashtirish mumkin. Faylning **birinchi baytlari** ("sehrli raqamlar") tekshiriladi:

   | Tur | Boshlanishi |
   |---|---|
   | JPEG | `FF D8 FF` |
   | PNG | `89 50 4E 47 0D 0A 1A 0A` |
   | WEBP | `RIFF....WEBP` |

   Mos kelmasa: **415 Unsupported Media Type**.
3. **Nom.** Fayl foydalanuvchi bergan nom bilan **saqlanmaydi**: `../../app/main.py` kabi nom kodni bosib ketishi mumkin. Nom tasodifiy: `uuid4().hex` + kengaytma, masalan `3f9c...a1.png`. Bir xil nomli fayllar ham bir-birini bosmaydi.
4. **Eski fayl** yangisi bazaga yozilgandan **keyin** o'chiriladi.

Bazaga faylning o'zi emas, faqat **yo'li** yoziladi: `cover_url = "/uploads/3f9c...a1.png"`.

## 2-qadam: fayllarni berish (statik fayllar)

`backend\uploads\` dagi fayllar brauzerda `http://127.0.0.1:8000/uploads/...` manzilidan ochilishi kerak. FastAPI da buning uchun `StaticFiles` bor:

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

from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.orm import Session

from .config import UPLOAD_DIR
from .database import engine, get_db, init_db
from .errors import ApiError, api_error_handler, validation_error_handler
from .routers import auth, books, categories


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),
    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).
    # Katta loyihalarda buning o'rniga "migratsiya" vositasi (Alembic) ishlatiladi.
    init_db()
    yield
    # Server to'xtaganda: ulanishlar hovuzini yopamiz
    engine.dispose()


app = FastAPI(
    title="Kitob do'koni API",
    version="1.0.0",
    description="O'quv loyihasi: React + FastAPI + PostgreSQL. "
    "Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.",
    lifespan=lifespan,
)

# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)
app.add_exception_handler(RequestValidationError, validation_error_handler)
app.add_exception_handler(ApiError, api_error_handler)

# Yuklangan muqovalar:  /uploads/ab12cd.jpg  ->  backend/uploads/ab12cd.jpg
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# API route lari
app.include_router(auth.router)
app.include_router(categories.router)
app.include_router(books.router)


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

- `UPLOAD_DIR.mkdir(exist_ok=True)` — papka yo'q bo'lsa yaratadi.
- `app.mount(...)` — `/uploads/...` bilan boshlanadigan so'rovlarni FastAPI route lariga emas, papkadagi fayllarga yo'naltiradi.

::: check Tekshiring (Swagger da, admin tokeni bilan)
1. `POST /api/books/{book_id}/cover` → **Try it out** → `book_id = 1`, `file` maydonida kompyuterdan biror JPG yoki PNG rasmni tanlang (2 MB gacha) → **Execute**.
2. Javobda `"cover_url": "/uploads/....jpg"`. Shu manzilni brauzerda oching: `http://127.0.0.1:8000/uploads/....jpg` — rasm ko'rinadi. `backend\uploads\` papkasida fayl paydo bo'ladi.
3. Biror `.txt` faylni yuklab ko'ring → **415** `"Rasm turi noto'g'ri"`. Uni `.png` deb qayta nomlasangiz ham, natija o'sha.
4. Boshqa rasm yuklang: eski fayl papkadan o'chadi.
:::

::: info `uploads` papkasi Git ga tushmaydi
`.gitignore` da `backend/uploads/` bor. Yuklangan fayllar — ma'lumot, kod emas. Haqiqiy loyihalarda ular alohida fayl xizmatlarida (masalan, S3) saqlanadi.
:::
