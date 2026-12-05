---
title: Sharhlar, reyting va "Xarid qilgan" belgisi
module: Backend
goal: Sharh yozish (UPSERT), o'rtacha bahoni va "xarid qilgan" belgisini har safar bazadan hisoblash.
time: 45 daqiqa
---
Kitobga 1–5 yulduz va matn bilan sharh yozish mumkin bo'ladi. Bu dars uchta qiziq g'oyani ko'rsatadi:

1. **O'rtacha baho saqlanmaydi**, har safar hisoblanadi.
2. **UPSERT** — "yo'q bo'lsa yarat, bor bo'lsa yangila" amali **bitta** SQL buyruqda.
3. **Hisoblanadigan belgi** — "✓ Xarid qilgan" buyurtmalar jadvalidan olinadi.

## Hisoblanadigan maydonlar: `column_property`

4-darsda `models.py` oxiriga yozgan kodni eslang:

```python
Book.rating_avg = column_property(
    select(func.round(func.avg(Review.rating), 1))
    .where(Review.book_id == Book.id)
    .correlate_except(Review)
    .scalar_subquery()
)
```

Endi har safar kitob o'qilganda SQLAlchemy shunday SQL yuboradi:

```sql
SELECT books.*,
       (SELECT round(avg(rating), 1) FROM reviews WHERE reviews.book_id = books.id) AS rating_avg,
       (SELECT count(id)             FROM reviews WHERE reviews.book_id = books.id) AS rating_count
FROM books ...
```

Ichki `SELECT` — **korrelyatsiyalangan subquery**: u har bir kitob qatori uchun **o'sha** kitobning (`books.id`) sharhlarini hisoblaydi. `correlate_except(Review)` — "`books` tashqi so'rovdan olinsin, `reviews` esa ichki so'rovning o'zida bo'lsin" degani.

**Nega `books` jadvalida `rating_avg` ustuni yo'q?** Ustun bo'lsa, har bir sharh qo'shilganda, o'zgarganda va o'chirilganda uni yangilashni unutmaslik kerak bo'lardi. Bitta joyda unutilsa, raqam noto'g'ri bo'lib qoladi. Hisoblanadigan maydon esa **hech qachon eskirmaydi**. Juda katta saytlarda tezlik uchun baribir ustunda saqlanadi, bizning hajmda esa farq sezilmaydi.

`Review.purchased` ham shunday ishlaydi, faqat `EXISTS` bilan: "shu foydalanuvchining bekor qilinmagan buyurtmasida shu kitob **kamida bitta** marta bormi?" `EXISTS` birinchi mos qatorni topishi bilan qidirishni to'xtatadi. Buyurtma bekor qilinsa, belgi o'zi yo'qoladi, hech narsani yangilash shart emas.

## 1-qadam: sxemalar

Bu safar bo'lakni fayl oxiriga emas, **buyurtmalar bo'limidan oldin** qo'shing. Fayldagi tartib mavzular tartibiga mos bo'lsin:

@part backend/app/schemas.py 4

`ReviewUser` da faqat `id` va `full_name` bor. Sharhni hamma ko'radi, shuning uchun muallifning **emailini** ko'rsatmaymiz. Bu shaxsiy ma'lumot.

## 2-qadam: router

@part backend/app/routers/reviews.py 0

Bu router da `prefix` yo'q: manzillar ikki xil (`/api/books/{id}/reviews` va `/api/reviews/{id}`), shuning uchun har biri to'liq yoziladi.

@part backend/app/routers/reviews.py 1

`order_by(Review.updated_at.desc(), Review.id.desc())` — yangi va yaqinda tahrirlangan sharhlar avval chiqadi.

### UPSERT

@part backend/app/routers/reviews.py 2

**Muammo.** Oddiy yo'l: "avval qidir, yo'q bo'lsa yarat, bor bo'lsa yangila". Lekin tugma tez ikki marta bosilsa, ikkala so'rov ham bir vaqtda "yo'q" deb ko'radi va ikkalasi ham yaratishga urinadi. Ikkinchisi `UNIQUE` cheklovi tufayli **500** xato beradi.

**Yechim.** PostgreSQL ning `INSERT ... ON CONFLICT DO UPDATE` buyrug'i:

```sql
INSERT INTO reviews (user_id, book_id, rating, text) VALUES (5, 3, 4, 'Zo''r')
ON CONFLICT ON CONSTRAINT one_review_per_book
DO UPDATE SET rating = 4, text = 'Zo''r', updated_at = now()
RETURNING reviews.id
```

Hammasi **bitta atomar** buyruqda bajariladi, poyga holati bo'lmaydi. `RETURNING` yaratilgan yoki yangilangan sharhning `id` sini qaytaradi.

`pg_insert` — PostgreSQL ga xos `insert` (`sqlalchemy.dialects.postgresql`). Oddiy `insert` da `on_conflict_do_update` yo'q.

### O'chirish

@part backend/app/routers/reviews.py 3

Ikki xil o'chirish bor:

- **`/books/{id}/reviews/me`** — foydalanuvchi **o'z** sharhini o'chiradi. Sharh `user_id` bo'yicha topiladi, shuning uchun birovnikini o'chirib bo'lmaydi.
- **`/reviews/{id}`** — **admin** istalgan sharhni o'chiradi (moderatsiya: haqorat, reklama).

## 3-qadam: ulash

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
from .routers import auth, books, categories, orders, reviews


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
app.include_router(orders.router)
app.include_router(reviews.router)


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

::: check Tekshiring
1. [/api/books/1/reviews](http://127.0.0.1:8000/api/books/1/reviews) → seed qo'shgan 3 ta sharh, har birida `user.full_name` va `purchased: false`.
2. Swagger da foydalanuvchi tokeni bilan `PUT /api/books/1/reviews/me` `{"rating": 3, "text": "Yaxshi"}` → **200**. [/api/books/1](http://127.0.0.1:8000/api/books/1) da `rating_avg` va `rating_count` o'zgardi.
3. Xuddi shu so'rovni `"rating": 5` bilan qayta yuboring → yangi sharh qo'shilmadi, eskisi yangilandi (`rating_count` o'sha).
4. 11-darsdagi kabi shu foydalanuvchi bilan 1-kitobga buyurtma bering. Sharhlar ro'yxatida sizning sharhingizda `"purchased": true` paydo bo'ladi. Buyurtmani bekor qilsangiz, yana `false`.
5. `"rating": 6` → **422** `"5 dan katta bo'lmasin"`.
:::
