---
title: Kategoriyalar: birinchi CRUD
module: Backend
goal: Ko'rish, qo'shish, tahrirlash va o'chirish (CRUD) API larini yozish, yozish huquqini faqat adminga berish.
time: 35 daqiqa
---
**CRUD** — Create, Read, Update, Delete: yaratish, o'qish, yangilash, o'chirish. Deyarli har bir veb-ilova shu to'rt amaldan iborat. REST uslubida ular HTTP metodlariga mos keladi:

| Amal | HTTP | Manzil | Kim |
|---|---|---|---|
| Ro'yxat | `GET` | `/api/categories` | hamma |
| Yaratish | `POST` | `/api/categories` | admin |
| Yangilash | `PUT` | `/api/categories/{id}` | admin |
| O'chirish | `DELETE` | `/api/categories/{id}` | admin |

## 1-qadam: sxemalar

`schemas.py` ning **oxiriga** qo'shing:

@part backend/app/schemas.py 2

`CategoryWithCount(CategoryOut)` — **meros**: `id` va `name` ni otasidan oladi, `book_count` ni qo'shadi.

## 2-qadam: router

@file backend/app/routers/categories.py

Yangi narsalar:

- **`/{category_id}`** — manzildagi o'zgaruvchi qism. `PUT /api/categories/3` da `category_id = 3`. FastAPI uni o'zi `int` ga aylantiradi. `/abc` kelsa, 422 qaytaradi.
- **`dependencies=[Depends(require_admin)]`** — route ichida admin obyekti kerak bo'lmasa, tekshiruvni shunday qo'yamiz.
- **`_get_or_404`** — qayta ishlatiladigan yordamchi. Topilmasa `404`.
- **`_check_unique`** — `func.lower(...)` bilan "Tarix" va "tarix" bir xil hisoblanadi. Tahrirlashda kategoriyaning **o'zi** tekshiruvdan chiqarib qo'yiladi (`exclude_id`). Aks holda nomini o'zgartirmay saqlaganda "band" xatosi chiqardi.
- **`category.name = data.name` + `db.commit()`** — SQL yozmaymiz: obyektni o'zgartirsak, SQLAlchemy `UPDATE` ni o'zi yuboradi.
- **`204 No Content`** — muvaffaqiyatli, lekin javob tanasi yo'q (o'chirishda odatiy).

### Ro'yxatdagi SQL

```sql
SELECT c.id, c.name, COUNT(b.id) AS book_count
FROM categories c LEFT JOIN books b ON b.category_id = c.id
GROUP BY c.id ORDER BY c.name
```

**LEFT** JOIN — kitobi yo'q kategoriyalar ham ro'yxatga tushadi (`book_count = 0`). Oddiy JOIN ularni tashlab yuborardi. `row._asdict()` natija qatorini `{"id": 1, "name": "Tarix", "book_count": 3}` ko'rinishidagi lug'atga aylantiradi.

::: info Kategoriya o'chirilsa, kitoblar nima bo'ladi?
4-darsda `ForeignKey(..., ondelete="SET NULL")` yozgan edik. Kategoriya o'chirilganda PostgreSQL uning kitoblaridagi `category_id` ni o'zi `NULL` qiladi. Kitoblar o'chmaydi, faqat kategoriyasiz qoladi.
:::

## 3-qadam: router ni ulash

`main.py` da ikki qator o'zgaradi:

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
from .routers import auth, categories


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


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

::: check Tekshiring (Swagger da)
1. `GET /api/categories` (tokensiz) → 5 ta kategoriya, har birida `book_count`.
2. Oddiy foydalanuvchi tokeni bilan `POST /api/categories` → **403** "Bu amal faqat admin uchun".
3. Admin tokeni bilan Authorize qiling (7-dars). `POST` `{"name": "Psixologiya"}` → **201**.
4. Xuddi shu nomni `"psixologiya"` deb qayta yuboring → **409**, `fields.name = "Bu nom band"`.
5. `PUT /api/categories/{id}` bilan nomini o'zgartiring, keyin `DELETE` → **204**. `GET` qilsangiz, u ro'yxatda yo'q.
:::
