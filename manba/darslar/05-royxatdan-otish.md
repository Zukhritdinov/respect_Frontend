---
title: Ro'yxatdan o'tish va kirish (bcrypt + JWT)
module: Backend
goal: Kelgan ma'lumotni sxema bilan tekshirish, parolni xavfsiz saqlash va kirganda JWT token berish.
time: 60 daqiqa
---
Bu darsda ikkita API yoziladi: `POST /api/auth/register` va `POST /api/auth/login`. Ular uchun to'rtta tayyorgarlik kerak:

1. **sxemalar** — API ga nima kelishi va nima qaytishi;
2. **xatolar** — frontend uchun bir xil shakldagi, o'zbekcha xatolar;
3. **parol** — bcrypt xeshi;
4. **token** — JWT.

## 1-qadam: Pydantic sxemalari

Model (`models.py`) — **bazada** qanday saqlanadi. Sxema (`schemas.py`) — **API orqali** nima keladi (`...In`) va nima qaytadi (`...Out`).

@part backend/app/schemas.py 0

`Schema` — hamma sxemalar uchun umumiy ota-klass:

- `str_strip_whitespace=True` — `"  Aziza  "` → `"Aziza"`. Bo'shliqlardan iborat ism avtomatik bo'sh satrga aylanadi va "Bo'sh bo'lmasin" xatosini oladi.
- `from_attributes=True` — SQLAlchemy obyektidan (`User`) to'g'ridan-to'g'ri sxema yasash mumkin.

Endi auth sxemalari:

@part backend/app/schemas.py 1

- **`EmailStr`** — email formatini tekshiradi (`email-validator` kutubxonasi).
- **`Field(min_length=6, max_length=72)`** — uzunlik cheklovlari.
- **`Annotated[...]`** — qayta ishlatiladigan "tur". `NewPassword` ro'yxatdan o'tishda ham, parolni o'zgartirishda ham bir xil qoida bilan ishlaydi.
- **`AfterValidator`** — o'zimizning tekshiruvimiz. bcrypt parolning faqat birinchi **72 baytini** ishlatadi, kirill harfi esa 2 bayt. Shuning uchun belgilarni emas, baytlarni sanaymiz.
- **`UserOut`** da `password_hash` **yo'q**. Javobga u hech qachon tasodifan tushib qolmaydi.

FastAPI kelgan JSON ni sxema bo'yicha **avtomatik** tekshiradi. Maydon yetishmasa yoki xato bo'lsa, route funksiyasi umuman chaqirilmaydi va `422` xato qaytadi.

## 2-qadam: xatolarni bir xil shaklga keltirish

FastAPI ning standart xatosi inglizcha va murakkab:

```json
{"detail": [{"type": "string_too_short", "loc": ["body", "password"], "msg": "String should have at least 6 characters", ...}]}
```

Frontend uchun boshqa shakl qulayroq: umumiy xabar va har bir maydon uchun alohida xato.

```json
{"detail": "Ma'lumotlarda xato bor", "fields": {"password": "Kamida 6 belgi bo'lsin"}}
```

@file backend/app/errors.py

- **`ApiError`** — o'zimizning xato klassi. Masalan, `raise ApiError(409, "Email band", {"email": "Bu email band"})`.
- **`_translate`** — Pydantic xato turini (`string_too_short`, `missing`, ...) o'zbekcha matnga aylantiradi.
- **`validation_error_handler`** — `422` xatolarni bizning shaklga o'giradi. `loc` = `("body", "items", 0, "quantity")` kaliti `"items.0.quantity"` ga aylanadi.
- **`api_error_handler`** — `ApiError` ni JSON javobga aylantiradi.

## 3-qadam: parol va token

`security.py` ni ham qismlarga bo'lib yozamiz. Fayl boshi:

@part backend/app/security.py 0

### Parol: bcrypt

@part backend/app/security.py 1

Parol bazada **ochiq holda saqlanmaydi**. Baza o'g'irlansa ham, parollar ko'rinmasligi kerak.

- `bcrypt.hashpw(parol, gensalt())` → `$2b$12$Kx9...` ko'rinishidagi **xesh**. Xeshdan parolni tiklab bo'lmaydi.
- `gensalt()` — har safar yangi tasodifiy **tuz**. Ikki odamning paroli bir xil bo'lsa ham, xeshlari har xil chiqadi.
- bcrypt ataylab **sekin** ishlaydi (bitta xesh ~0.2 soniya). Foydalanuvchi buni sezmaydi, parolni ketma-ket taxmin qilib ko'radigan buzg'unchi esa juda sekinlashadi.
- `verify_password` — kiritilgan parolni xeshlab, saqlangan xesh bilan solishtiradi.

### Token: JWT

@part backend/app/security.py 2

**JWT** (JSON Web Token) — nuqta bilan ajratilgan uch qismli satr: `header.payload.imzo`.

```text
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiI1IiwicHdkIjoiOWYy...  . 3kQ8x...
     header                    payload                   imzo
```

- **payload** — ma'lumot: `sub` (foydalanuvchi id si), `exp` (tugash vaqti) va bizning `pwd`, `ver` maydonlarimiz. Bu qism **shifrlanmagan**, istalgan odam o'qiy oladi. Unga maxfiy narsa yozilmaydi.
- **imzo** — `SECRET_KEY` bilan hisoblanadi. Kimdir payload ni o'zgartirsa (masalan, `sub` ni boshqa id ga), imzo mos kelmay qoladi va server tokenni rad etadi.

Server tokenni bazada **saqlamaydi**: imzoni tekshirish kifoya. Buning kamchiligi bor: tokenni muddatidan oldin "bekor qilib" bo'lmaydi. `pwd` (parol muhri) va `ver` (sessiyalar avlodi) maydonlari shu muammoni hal qiladi, ularni keyingi darsda ishlatamiz.

## 4-qadam: auth router

Route larni mavzu bo'yicha alohida fayllarga ajratamiz: `routers/auth.py`, `routers/books.py`... Har biri `APIRouter` yaratadi, `main.py` esa ularni yig'adi.

@run backend
New-Item -ItemType Directory -Force app\routers
@end

@file backend/app/routers/__init__.py

Hozircha router da faqat ro'yxatdan o'tish va kirish bor. Profil manzillari keyingi darsda qo'shiladi:

@code backend/app/routers/auth.py
"""
routers/auth.py — RO'YXATDAN O'TISH, KIRISH VA PROFIL
-----------------------------------------------------
  POST /api/auth/register     {email, full_name, password}         -> 201 {access_token, user}
  POST /api/auth/login        {email, password}                    -> 200 {access_token, user}

"Chiqish" (logout) uchun server kerak emas: JWT bazada saqlanmaydi,
frontend tokenni localStorage dan o'chirsa — kifoya.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..database import get_db
from ..errors import ApiError
from ..models import User
from ..schemas import LoginIn, RegisterIn, TokenOut
from ..security import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/register", response_model=TokenOut, status_code=status.HTTP_201_CREATED)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    # data — allaqachon tekshirilgan RegisterIn obyekti (email formati, uzunliklar...)
    email = data.email.lower()

    if db.scalar(select(User).where(User.email == email)):
        raise ApiError(409, "Bu email bilan allaqachon ro'yxatdan o'tilgan", {"email": "Bu email band"})

    # Yangi foydalanuvchi har doim ODDIY foydalanuvchi. Admin faqat seed.py orqali.
    user = User(email=email, full_name=data.full_name, password_hash=hash_password(data.password))
    db.add(user)
    db.commit()       # INSERT shu yerda bazaga yoziladi
    db.refresh(user)  # bazadan id va created_at ni qayta o'qiymiz

    return {"access_token": create_access_token(user), "user": user}


@router.post("/login", response_model=TokenOut)
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == data.email.lower()))

    # "Email yo'q" va "parol xato" holatlari uchun bir xil xabar — begona odam
    # qaysi emaillar ro'yxatdan o'tganini bilib ololmasligi uchun.
    if user is None or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Email yoki parol noto'g'ri")

    return {"access_token": create_access_token(user), "user": user}
@end

Diqqat qiling:

- **`data: RegisterIn`** — FastAPI so'rov tanasini (JSON) shu sxema bilan tekshiradi. Funksiya ichida `data` allaqachon to'g'ri ma'lumot.
- **`response_model=TokenOut`** — javob shu sxema orqali o'tadi. `user` obyektidan faqat `UserOut` dagi maydonlar olinadi, `password_hash` chiqmaydi.
- **`status_code=201`** — "yaratildi".
- **`409 Conflict`** — email band. Xato maydon bilan qaytadi, shuning uchun frontend uni aynan email maydoni ostida ko'rsata oladi.
- **Login da bir xil xabar** — "bunday email yo'q" desak, buzg'unchi qaysi emaillar ro'yxatdan o'tganini bilib oladi.
- `email.lower()` — `Aziza@Mail.uz` va `aziza@mail.uz` bitta foydalanuvchi.
- `db.commit()` — o'zgarishlar faqat shu yerda bazaga yoziladi. `db.refresh(user)` — baza bergan `id` va `created_at` ni qayta o'qiydi.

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
from .routers import auth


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


@app.get("/", include_in_schema=False)
def root():
    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz
    return RedirectResponse("/docs")


@app.get("/api/health", tags=["Tizim"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))  # baza javob bermasa — shu yerda xato chiqadi
    return {"status": "ok", "database": "ok"}
@end

## Swagger da sinab ko'rish

[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) ni oching. "Auth" guruhi paydo bo'ldi.

::: check Tekshiring
1. `POST /api/auth/register` → **Try it out** → tanaga quyidagini yozib, **Execute** bosing:
   `{"email": "aziza@example.com", "full_name": "Aziza Karimova", "password": "salom123"}`
   Javob **201** bo'ladi: ichida `access_token` va `user` bor, `password_hash` esa yo'q.
2. Xuddi shu so'rovni qayta yuboring → **409**, `{"detail": "...", "fields": {"email": "Bu email band"}}`.
3. Parolni `"123"` qiling → **422**, `"fields": {"password": "Kamida 6 belgi bo'lsin"}`.
4. `POST /api/auth/login` ga to'g'ri email va parolni yuboring → **200** va token. Noto'g'ri parol bilan → **401** "Email yoki parol noto'g'ri".
:::

### Token ichini ko'rish

Token ichida nima borligini Python bilan ko'ring (`backend` papkasida). Tokenni begona saytlarga joylamang: u parol bilan teng, uni olgan odam siz nomingizdan ish qila oladi.

@run backend
.\.venv\Scripts\python -c "import base64, json, sys; p = sys.argv[1].split('.')[1]; print(json.loads(base64.urlsafe_b64decode(p + '=' * (-len(p) % 4))))" "BU_YERGA_TOKEN"
@end

Natija `{'sub': '1', 'pwd': '...', 'ver': 0, 'exp': 1767...}` ko'rinishida bo'ladi. Payload ochiq o'qiladi, lekin imzosiz uni o'zgartirib bo'lmaydi.

::: error Xato chiqsa
- `ImportError: cannot import name ...` — `schemas.py` yoki `security.py` da qism tushib qolgan. Fayllar tuzilmasini darslikdagi bilan solishtiring.
- **500 Internal Server Error** — terminaldagi xato matnini (traceback) o'qing. Oxirgi qatorlarda xato qaysi fayl va qatorda ekani yoziladi.
:::

@tree
