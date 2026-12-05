---
title: Baza va jadvallar (SQLAlchemy)
module: Backend
goal: Backend ni PostgreSQL ga ulash va barcha jadvallarni Python klasslari sifatida yozish.
time: 45 daqiqa
---
Endi backend bazaga ulanadi. Jadvallarni SQL da `CREATE TABLE ...` deb emas, **Python klasslari** sifatida yozamiz. SQLAlchemy ularni o'zi jadvalga aylantiradi.

## ORM nima?

**ORM** (Object-Relational Mapping) — jadval va Python klassi o'rtasidagi "tarjimon":

| Baza | Python |
|---|---|
| jadval `books` | klass `Book` |
| qator (bitta kitob) | obyekt `Book(title="Ufq", ...)` |
| ustun `price` | atribut `book.price` |
| `INSERT INTO books ...` | `db.add(book)` + `db.commit()` |
| `SELECT * FROM books WHERE id = 5` | `db.get(Book, 5)` |

SQL ni bilish baribir kerak. ORM uni yashirmaydi, faqat yozishni qulaylashtiradi. Kodda har bir murakkab so'rov yonida izohda u qanday SQL ga aylanishi yozilgan.

## 1-qadam: ulanish

@file backend/app/database.py

Asosiy tushunchalar:

- **`engine`** — bazaga ulanishlar "hovuzi" (pool). Ulanish ochish qimmat, shuning uchun ular saqlab qo'yiladi va qayta ishlatiladi.
- **`SessionLocal()`** — **sessiya**: bitta ish birligi (tranzaksiya). O'zgarishlar `commit()` qilinmaguncha bazaga yozilmaydi.
- **`Base`** — hamma modellar shu klassdan meros oladi. U barcha jadvallar ro'yxatini (`Base.metadata`) yuritadi.
- **`get_db()`** — FastAPI **dependency** si. Har bir so'rovga yangi sessiya beradi, javobdan keyin uni **albatta** yopadi. `yield` dan keyingi qism `finally` ichida, shuning uchun xato bo'lsa ham ishlaydi.
- **`init_db()`** — yo'q jadvallarni yaratadi. `SCHEMA_UPGRADES` haqida pastda.

::: info `create_all()` va migratsiyalar
`Base.metadata.create_all()` faqat **yo'q** jadvallarni yaratadi. Mavjud jadvalga keyin qo'shilgan ustunni u **qo'shmaydi**. Loyiha rivojlanib, jadvalga yangi ustun kerak bo'lsa, ikki yo'l bor:

1. **Migratsiya vositasi** (Alembic) — katta loyihalarda standart yo'l;
2. kichik loyihada — `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` ro'yxati. Bizdagi `SCHEMA_UPGRADES` shu.

`IF NOT EXISTS` tufayli bu buyruq har ishga tushishda bajarilsa ham xavfsiz: ustun bor bo'lsa, PostgreSQL hech narsa qilmaydi. Yangi bazada `users.token_version` ustuni modeldan darhol yaratiladi. Ro'yxat ustun keyin qo'shilgan eski bazalar uchun kerak.
:::

## 2-qadam: modellar

`models.py` ni qism-qism yozamiz. Avval fayl boshi va importlar:

@part backend/app/models.py 0

Jadvallar orasidagi bog'lanishlar:

```text
users ──< orders ──< order_items >── books >── categories
users ──< reviews >── books
```

`──<` — "birga-ko'p": bitta foydalanuvchining ko'p buyurtmasi bor, bitta buyurtmada ko'p qator bor va hokazo.

### Foydalanuvchilar

@part backend/app/models.py 1

- `Mapped[int]` — Python turi. SQLAlchemy undan ustun turini o'zi chiqaradi: `int` → `INTEGER`, `str` → `VARCHAR`, `bool` → `BOOLEAN`.
- `mapped_column(primary_key=True)` — asosiy kalit. PostgreSQL unga avtomatik raqam beradi: 1, 2, 3...
- `unique=True, index=True` — bir xil email ikki marta bo'lmaydi va email bo'yicha qidiruv tez ishlaydi.
- `password_hash` — parolning o'zi **hech qachon** saqlanmaydi, faqat bcrypt xeshi (5-dars).
- `token_version` — "boshqa qurilmalardan chiqish" uchun (6-dars).
- `server_default=func.now()` — vaqtni baza o'zi qo'yadi.
- `relationship(...)` — ustun emas, Python dagi qulaylik: `user.orders` foydalanuvchining buyurtmalari ro'yxatini beradi.

### Kategoriyalar va kitoblar

@part backend/app/models.py 2

- `CheckConstraint("price >= 0")` — **baza darajasidagi himoya**. Backend kodida xato bo'lsa ham, manfiy narx yozib bo'lmaydi.
- `price: Mapped[int]` — narx **butun son** (so'm). `float` da yaxlitlash xatolari bo'ladi (`0.1 + 0.2 != 0.3`), pul uchun bu yaramaydi.
- `ForeignKey("categories.id", ondelete="SET NULL")` — kategoriya o'chirilsa, kitob qoladi, faqat `category_id` bo'sh (`NULL`) bo'ladi.
- `str | None` — ustun bo'sh bo'lishi mumkin (`NULL`).

### Buyurtmalar

@part backend/app/models.py 3

Muhim g'oya: `OrderItem` da kitobning **nomi va narxi nusxalanadi**. Nega? Ertaga admin narxni o'zgartirsa yoki kitobni o'chirsa, eski buyurtma tarixi o'zgarmasligi kerak. Mijoz 65 000 so'mga olgan bo'lsa, tarixda ham 65 000 qoladi.

- `ondelete="CASCADE"` — buyurtma o'chirilsa, uning qatorlari ham o'chadi.
- `cascade="all, delete-orphan"` — xuddi shu narsa Python tomonida: `order.items` ga qo'shilgan qatorlar buyurtma bilan birga saqlanadi.

### Sharhlar

@part backend/app/models.py 4

`UniqueConstraint("user_id", "book_id")` — bitta foydalanuvchi bitta kitobga **bitta** sharh yozadi. Ikkinchisini baza o'zi rad etadi. 12-darsda bu cheklovdan "UPSERT" uchun foydalanamiz.

### Hisoblanadigan maydonlar

@part backend/app/models.py 5

Bu yerda ikki narsa bor:

- **`Book.rating_avg`, `Book.rating_count`** — o'rtacha baho va sharhlar soni. Ular jadvalda **ustun emas**: kitob o'qilganda har safar `reviews` dan hisoblanadi. Shuning uchun hech qachon eskirib qolmaydi.
- **`Review.purchased`** — sharh muallifi kitobni sotib olganmi? `EXISTS` so'rovi bilan buyurtmalardan hisoblanadi.

`column_property` va korrelyatsiyalangan so'rovlarni 12-darsda batafsil ko'ramiz. Hozircha fayl to'liq bo'lishi uchun yozib qo'ying.

## 3-qadam: server ishga tushganda jadvallarni yaratish

`main.py` ga ikki narsa qo'shamiz: ishga tushishda `init_db()` chaqiriladi, `/api/health` esa endi bazani ham tekshiradi:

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
from fastapi.responses import RedirectResponse
from sqlalchemy import text
from sqlalchemy.orm import Session

from .database import engine, get_db, init_db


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
    description="O'quv loyihasi: React + FastAPI + PostgreSQL.",
    lifespan=lifespan,
)


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

- **`lifespan`** — ilovaning "hayot sikli". `yield` gacha bo'lgan qism server ishga tushganda, keyingisi to'xtaganda bajariladi.
- **`db: Session = Depends(get_db)`** — **Dependency Injection**. FastAPI funksiyani chaqirishdan oldin `get_db()` ni o'zi chaqiradi va natijani `db` ga beradi. Javobdan keyin sessiyani yopadi. Biz faqat "menga sessiya kerak" deymiz.

::: check Tekshiring
1. Serverni qayta ishga tushiring (yoki `--reload` o'zi yangilashini kuting). Terminalda xato bo'lmasligi kerak.
2. [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health) → `{"status":"ok","database":"ok"}`.
3. Jadvallar yaratilganini `psql` bilan ko'ring (2-darsdagi kabi, `backend` papkasida):
:::

@run backend
$env:PGPASSWORD = ((Get-Content .env | Select-String '^DATABASE_URL=') -replace '.*kitob_app:([^@]+)@.*', '$1')
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' -h 127.0.0.1 -p 5433 -U kitob_app -d kitob_dokoni -c "\dt" -c "\d books"
Remove-Item Env:PGPASSWORD
@end

`\dt` 6 ta jadvalni ko'rsatadi: `books`, `categories`, `order_items`, `orders`, `reviews`, `users`. `\d books` esa `books` ustunlarini, `price_not_negative` kabi cheklovlarni va tashqi kalitni ko'rsatadi.

::: error Xato chiqsa
- `connection refused` yoki `could not connect` — PostgreSQL ishlamayapti: loyiha papkasida `.\scripts\db-start.ps1` ni ishga tushiring.
- `password authentication failed` — `.env` dagi parol bazadagisiga mos emas. Odatda `.env` qo'lda o'zgartirilganda shunday bo'ladi.
- `NameError` yoki `ImportError` — `models.py` bo'laklari tartibini tekshiring: fayl to'liq bo'lishi va qismlar yuqoridagi tartibda turishi kerak.
:::

@tree
