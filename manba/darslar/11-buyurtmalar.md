---
title: Buyurtmalar: tranzaksiya va qulflar
module: Backend
goal: Buyurtma berish, ombor qoldig'ini xavfsiz kamaytirish, bekor qilish va admin uchun buyurtmalarni boshqarish.
time: 60 daqiqa
---
Bu kursdagi eng muhim backend darsi. Buyurtma berish bir nechta ishdan iborat va ular **hammasi birga** bajarilishi yoki **birortasi ham** bajarilmasligi kerak:

```text
1. SELECT ... FROM books WHERE id IN (...) FOR UPDATE   ← qatorlarni qulflash
2. Har bir kitob uchun: omborda yetarlimi?               ← yetmasa: 409, hech narsa o'zgarmaydi
3. Jami summa == expected_total ?                        ← narx o'zgargan bo'lsa: 409
4. books.stock -= soni                                   ← ombor kamayadi
5. INSERT orders, INSERT order_items (nom/narx nusxasi)  ← buyurtma yoziladi
6. COMMIT                                                ← hammasi BIRDANIGA saqlanadi
```

## Tranzaksiya nima?

Tasavvur qiling: ombor kamaydi, lekin buyurtmani yozishda xato chiqdi. Kitoblar "yo'qoladi", buyurtma esa yo'q. **Tranzaksiya** bunga yo'l qo'ymaydi. Uning ichidagi o'zgarishlar `COMMIT` gacha vaqtinchalik, xato bo'lsa hammasi bekor qilinadi (`ROLLBACK`).

SQLAlchemy da sessiya o'zi tranzaksiya: `db.commit()` gacha bo'lgan hamma narsa birga saqlanadi. Funksiya xato bilan to'xtasa, `commit()` chaqirilmaydi va `get_db` sessiyani yopganda o'zgarishlar bekor bo'ladi.

## Poyga holati (race condition) va `FOR UPDATE`

Omborda **1** ta kitob qoldi. Ikki xaridor bir vaqtda "Buyurtma berish" ni bosdi:

```text
Xaridor A: stock ni o'qidi → 1 ✓ yetarli
Xaridor B: stock ni o'qidi → 1 ✓ yetarli      (A hali yozmagan!)
Xaridor A: stock = 0, buyurtma yozildi
Xaridor B: stock = -1 ???  ikkita kitob sotildi
```

`SELECT ... FOR UPDATE` qatorni tranzaksiya oxirigacha **qulflaydi**. B ning so'rovi A tugashini **kutadi**, keyin yangilangan qoldiqni (`0`) ko'radi va "yetarli emas" javobini oladi. Bundan tashqari, 4-darsdagi `CHECK (stock >= 0)` cheklovi baza darajasida oxirgi himoya bo'lib turadi.

## 1-qadam: sxemalar

`schemas.py` ning oxiriga:

@part backend/app/schemas.py 5

- **`OrderStatus = Literal[...]`** — holat faqat shu to'rttadan biri bo'ladi: `new → processing → delivered` yoki `cancelled`.
- **`OrderIn.items`** — kamida 1, ko'pi bilan 50 qator. Bo'sh buyurtma bo'lmaydi.
- **`phone`** — `pattern` (regex): raqamlar, bo'shliq, `+`, `-`, qavslar.
- **`expected_total`** — mijoz ekranda ko'rgan summa. Pastda nega kerakligini ko'ramiz.
- **`OrderAdminOut(OrderOut)`** — admin uchun buyurtma egasi (`user`) ham qo'shiladi.

## 2-qadam: router — yordamchilar

@part backend/app/routers/orders.py 0

@part backend/app/routers/orders.py 1

- **`with_for_update()`** — `FOR UPDATE` qulfi.
- **`order_by(Book.id)`** — qatorlar doim **bir xil tartibda** qulflanadi. A avval 1-ni, keyin 2-ni, B esa avval 2-ni, keyin 1-ni qulflasa, ikkalasi bir-birini abadiy kutib qoladi. Bu **deadlock** deyiladi.
- **`_lock_order`** — buyurtmaning o'zini ham qulflaydi. Mijoz va admin bir vaqtda bekor qilsa, kitoblar omborga ikki marta qaytib qolmaydi.
- **`selectinload(Order.items)`** — buyurtma qatorlarini alohida, lekin **bitta** qo'shimcha so'rovda oladi.

## 3-qadam: buyurtma berish

@part backend/app/routers/orders.py 2

Qadamlar:

1. **Takrorlarni birlashtirish.** Bir kitob ikki qatorda kelsa, soni qo'shiladi (`defaultdict(int)`).
2. **Qulflash** va **avval hammasini tekshirish**, keyin o'zgartirish. Xatolar `errors` ga yig'iladi va birdaniga qaytariladi: mijoz qaysi kitoblar yetishmasligini bir marta ko'radi.
3. **Narxni server hisoblaydi.** Frontend faqat `book_id` va `quantity` yuboradi. Brauzerda narxni o'zgartirib "arzon" sotib olib bo'lmaydi.
4. **`expected_total`** — savatcha brauzerda kunlab turishi mumkin, shu orada admin narxni oshiradi. Mijoz 100 000 ko'rgan, server esa 120 000 hisoblaydi. Mijoz bilmagan summani to'lab qo'ymasligi uchun buyurtma **409** bilan to'xtaydi. Frontend savatchani yangilaydi va mijoz yangi summani tasdiqlaydi.
5. **Nusxalash.** `OrderItem(title=book.title, unit_price=book.price, ...)` — narx keyin o'zgarsa ham buyurtma summasi o'zgarmaydi.
6. **`db.commit()`** — hammasi shu yerda birdaniga yoziladi.

`raise ApiError(...)` funksiyani to'xtatadi. `commit()` ga yetib kelinmaydi, ombordagi `stock -= qty` o'zgarishlari ham bazaga yozilmaydi.

## 4-qadam: mijoz buyurtmalari va bekor qilish

@part backend/app/routers/orders.py 3

- **`/my`** — faqat **o'z** buyurtmalari: `.where(Order.user_id == user.id)`.
- **Bekor qilish:**
  - birovning buyurtmasi uchun ham **404** qaytadi. "Bunday buyurtma bor, lekin sizniki emas" degan ma'lumotni ham bermaymiz;
  - faqat `new` holatida. Admin "Tayyorlanmoqda" ga o'tkazgan bo'lsa, kitob jo'natilgan bo'lishi mumkin: **409**;
  - kitoblar omborga qaytadi va holat o'zgaradi. Ikkalasi **bitta** tranzaksiyada.

::: warn Route tartibi muhim
`/my` manzili `/{order_id}/...` dan **oldin** e'lon qilingan. FastAPI route larni yozilgan tartibda tekshiradi. Shablon (`/{order_id}`) oldin tursa, `/my` ham unga tushib, `"my"` ni raqamga aylantirishga urinardi (422).
:::

## 5-qadam: admin

@part backend/app/routers/orders.py 4

- `?status=new` — ixtiyoriy filtr. `OrderStatus | None` tufayli noto'g'ri qiymat 422 beradi.
- **`PATCH`** — obyektning **bir qismini** o'zgartirish (faqat holat). `PUT` esa butun obyektni almashtiradi.
- Bekor qilingan buyurtmani qayta ochib bo'lmaydi: kitoblar allaqachon omborga qaytgan.

## 6-qadam: ulash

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
from .routers import auth, books, categories, orders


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


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

::: check Tekshiring (Swagger da, oddiy foydalanuvchi tokeni bilan)
1. `POST /api/orders`:
   `{"items": [{"book_id": 1, "quantity": 2}], "address": "Toshkent, Chilonzor 5", "phone": "+998 90 123 45 67"}` → **201**, `total` serverda hisoblangan.
2. [/api/books/1](http://127.0.0.1:8000/api/books/1) — `stock` 2 taga kamaydi.
3. `"quantity": 100` → **409** `"Ba'zi kitoblar yetarli emas"`, `fields` da qancha qolgani yozilgan. Ombor o'zgarmaydi.
4. `"expected_total": 1` qo'shib yuboring → **409** `"Narxlar o'zgargan"`.
5. `GET /api/orders/my` → buyurtmangiz. `POST /api/orders/{id}/cancel` → `status: "cancelled"`, kitoblar omborga qaytadi. Qayta bekor qilsangiz → **409**.
6. Admin tokeni bilan: `GET /api/orders?status=new`, `PATCH /api/orders/{id}/status` `{"status": "processing"}`.
:::

`FOR UPDATE` haqiqatan ishlashini 14-darsda avtomatik test bilan isbotlaymiz. Test 5 ta xaridor nomidan bir vaqtda so'rov yuboradi va oxirgi 2 ta kitob faqat 2 marta sotilganini tekshiradi.
