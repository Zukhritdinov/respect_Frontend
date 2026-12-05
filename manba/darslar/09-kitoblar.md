---
title: Kitoblar: qidiruv, filtr, saralash, sahifalash
module: Backend
goal: Katalog uchun moslashuvchan ro'yxat API sini va kitoblar CRUD ini yozish.
time: 60 daqiqa
---
Katalog sahifasi bitta so'rov bilan quyidagilarni bajarishi kerak:

```text
GET /api/books?q=qodiriy&category_id=1&sort=price_asc&page=2&limit=12
```

"Nomi yoki muallifida *qodiriy* bor, 1-kategoriyadagi kitoblarni arzonidan boshlab saralab, 2-sahifani ber."

## 1-qadam: sxemalar

`schemas.py` ning oxiriga:

@part backend/app/schemas.py 3

- `BookIn` — admin yuboradigan ma'lumot. `price: int = Field(ge=0, le=100_000_000)`: `ge` — "katta yoki teng", `le` — "kichik yoki teng". `100_000_000` — Python da raqamni o'qishni osonlashtiradigan yozuv.
- `BookOut.category: CategoryOut | None` — **ichma-ich** sxema: kitob bilan birga uning kategoriyasi ham `{"id": 1, "name": "..."}` bo'lib qaytadi.
- `rating_avg`, `rating_count` — 4-darsdagi hisoblanadigan maydonlar.
- `BookPage` — sahifalangan javob: kitoblar va `total`, `page`, `pages`.

## 2-qadam: router — fayl boshi va yordamchilar

@part backend/app/routers/books.py 0

- **`SORT_OPTIONS`** — saralash variantlari **lug'ati**. Foydalanuvchidan kelgan matn SQL ga to'g'ridan-to'g'ri qo'yilmaydi, faqat tayyor variantlardan biri tanlanadi. Bu **SQL injection** dan himoya.
- **`nulls_last()`** — reyting bo'yicha saralashda sharhsiz kitoblar (`NULL`) oxiriga tushadi.
- **`joinedload(Book.category)`** — kitob va uning kategoriyasi **bitta** so'rovda (JOIN) olinadi.
- **`_get_category`** — mavjud bo'lmagan `category_id` uchun **422** qaytaradi (500 emas).
- **`_delete_cover_file`** — muqova faylini o'chiradi (10-dars). `Path(...).name` faqat fayl nomini oladi, shuning uchun `../../main.py` kabi yo'l bilan boshqa faylni o'chirib bo'lmaydi.

## 3-qadam: ro'yxat va bitta kitob

@part backend/app/routers/books.py 1

### So'rov parametrlari (`Query`)

Funksiya parametrlari **URL dagi `?...` parametrlarga** aylanadi:

- `q: str = Query("", max_length=100)` — ixtiyoriy, standart qiymati bo'sh, 100 belgidan uzun bo'lsa 422.
- `sort: Literal["new", "title", ...]` — faqat shu qiymatlar. `?sort=random` → 422. Swagger da ochiluvchi ro'yxat bo'lib ko'rinadi.
- `page: int = Query(1, ge=1)` — 0 yoki manfiy sahifa bo'lmaydi.
- `ids: list[int]` — bir parametr bir necha marta: `?ids=3&ids=7`. Savatcha keyinchalik shu bilan bitta so'rovda tekshiriladi (19-dars).

### Filtrlar ro'yxati

Filtrlar avval `filters` ro'yxatiga yig'iladi, keyin `.where(*filters)` bilan hammasi birga qo'llanadi (`AND`). Filtr berilmasa, ro'yxat bo'sh qoladi va hamma kitob qaytadi.

- **`ILIKE '%qodiriy%'`** — PostgreSQL da katta-kichik harfni farqlamaydigan qidiruv. `%` — "istalgan belgilar".
- **`or_(...)`** — nomi **yoki** muallifi bo'yicha.

### Sahifalash

Ikki so'rov yuboriladi:

1. `SELECT count(id) ... WHERE ...` — jami nechta kitob mos keladi;
2. `SELECT ... LIMIT 12 OFFSET 12` — faqat joriy sahifa. 2-sahifada `(2 - 1) * 12 = 12` ta kitob o'tkazib yuboriladi.

`pages = max(1, ceil(total / limit))` — 25 ta kitob, 12 tadan → 3 sahifa. Kitob bo'lmasa ham kamida 1 sahifa.

`.order_by(SORT_OPTIONS[sort], Book.id.desc())` — ikkinchi kalit (`id`) nega kerak? Narxi bir xil kitoblar bo'lsa, tartib har so'rovda boshqacha chiqishi va kitob ikki sahifada takrorlanishi mumkin. Qo'shimcha kalit tartibni barqaror qiladi.

## 4-qadam: admin — CRUD

@part backend/app/routers/books.py 2

- **`data.model_dump(exclude={"category_id"})`** — sxemani lug'atga aylantiradi: `{"title": ..., "price": ...}`. `Book(**lug'at)` — lug'at elementlarini nomli argument qilib uzatish.
- **`setattr(book, field, value)`** — `book.title = ...`, `book.price = ...` larni sikl bilan bajaradi.
- **O'chirishda tartib:** avval baza (`commit`), keyin fayl. Teskari bo'lsa, baza xato bersa ham rasm o'chib ketardi.

## 5-qadam: router ni ulash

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
from sqlalchemy import text
from sqlalchemy.orm import Session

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

::: check Tekshiring
Brauzer manzil satrida oching (javob JSON bo'lib ko'rinadi):

1. [/api/books](http://127.0.0.1:8000/api/books) → 12 ta kitob, `"total": 12, "pages": 1`.
2. [/api/books?q=qodiriy](http://127.0.0.1:8000/api/books?q=qodiriy) → 2 ta kitob.
3. [/api/books?sort=price_asc&limit=3](http://127.0.0.1:8000/api/books?sort=price_asc&limit=3) → eng arzon 3 ta, `"pages": 4`.
4. [/api/books?sort=rating](http://127.0.0.1:8000/api/books?sort=rating) → sharhi bor kitoblar avval, `rating_avg` bilan.
5. [/api/books?ids=1&ids=3](http://127.0.0.1:8000/api/books?ids=1&ids=3) → faqat shu ikki kitob.
6. [/api/books?sort=random](http://127.0.0.1:8000/api/books?sort=random) → **422**, `fields.sort = "Ruxsat etilmagan qiymat"`.
7. Swagger da admin tokeni bilan `POST /api/books` — yangi kitob qo'shing. Keyin `PUT` bilan narxini o'zgartiring va `DELETE` bilan o'chiring.
:::

::: tip SQL ni ko'rish
SQLAlchemy qanday SQL yuborayotganini ko'rish uchun vaqtincha `database.py` da `create_engine(DATABASE_URL, pool_pre_ping=True, echo=True)` qiling. Terminalda har bir so'rov chiqadi. Ko'rib bo'lgach, `echo=True` ni olib tashlang.
:::
