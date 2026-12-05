---
title: Avtomatik testlar (pytest)
module: Testlar
goal: Backend ni har o'zgarishdan keyin bir buyruq bilan tekshiradigan 139 ta test yozish va ishga tushirish.
time: 60 daqiqa
---
Backend ni Swagger da qo'lda tekshirdik. Lekin ertaga `orders.py` ga bitta qator qo'shsangiz, hammasini qaytadan tekshirasizmi? **Avtomatik testlar** shu muammoni hal qiladi: ular kodni ishga tushirib, natijani kutilgani bilan solishtiradi. 139 ta tekshiruv taxminan 15 soniyada bajariladi.

## Test qanday ko'rinadi

```python
def test_create_category(client, admin):
    r = client.post("/api/categories", json={"name": "Tarix"}, headers=admin.headers)   # amal
    assert r.status_code == 201                                                          # tekshirish
    assert r.json()["name"] == "Tarix"
```

- `test_` bilan boshlanadigan funksiyani pytest o'zi topadi va ishga tushiradi.
- `assert shart` — shart bajarilmasa, test **FAILED** bo'ladi va pytest nima kutilgani hamda nima kelganini ko'rsatadi.
- `client`, `admin` — **fixture** lar. Test ularni parametr sifatida so'raydi, pytest esa o'zi tayyorlab beradi.

## 1-qadam: kutubxonalar va sozlamalar

@file backend/requirements-dev.txt

`-r requirements.txt` — asosiy ro'yxatni ham o'rnatadi. Testlar faqat dasturchiga kerak, shuning uchun ular alohida faylda.

@file backend/pytest.ini

@run backend
.\.venv\Scripts\python -m pip install -r requirements-dev.txt
@end

## 2-qadam: alohida test bazasi

Testlar har safar jadvallarni **tozalaydi**. Ular ishchi bazada ishlasa, kitoblaringiz va buyurtmalaringiz o'chib ketardi. Shuning uchun testlar `kitob_dokoni_test` bazasidan foydalanadi. 2-darsdagi `db-init.ps1` uni allaqachon yaratgan. Baza oldinroq, test bazasisiz yaratilgan bo'lsa, shu skript qo'shib beradi:

@file scripts/db-test-create.ps1

@run
cd D:\loyihalar\kitob-dokoni
.\scripts\db-test-create.ps1
@end

`Test bazasi allaqachon bor` yozuvi chiqsa, hammasi joyida.

## 3-qadam: `conftest.py` — umumiy tayyorgarlik

pytest `conftest.py` faylini testlardan **oldin** avtomatik o'qiydi. Unda hamma testlar uchun umumiy fixture lar turadi.

@run backend
New-Item -ItemType Directory -Force tests
@end

@part backend/tests/conftest.py 0

### Test bazasiga yo'naltirish

@part backend/tests/conftest.py 1

Bu qism `app` import qilinishidan **oldin** bajarilishi shart. `app/config.py` `DATABASE_URL` ni import paytida o'qiydi. Biz muhit o'zgaruvchisini oldindan o'rnatamiz. `load_dotenv` mavjud muhit o'zgaruvchisini almashtirmaydi, shuning uchun `app` test bazasiga ulanadi.

**Xavfsizlik to'sig'i:** baza nomi `_test` bilan tugamasa, testlar umuman ishlamaydi. Adashib ishchi bazaga ulanib qolish xavfi yo'q.

### Butun sessiya uchun

@part backend/tests/conftest.py 2

- **`scope="session"`** — fixture butun test sessiyasida **bir marta** ishlaydi.
- **`autouse=True`** — testlar so'ramasa ham avtomatik ishlaydi.
- **`fast_bcrypt`** — bcrypt ataylab sekin. Testlarda yuzlab foydalanuvchi yaratiladi, shuning uchun "qattiqlik" darajasini (rounds) 12 dan 4 ga tushiramiz. `MonkeyPatch` funksiyani **faqat testlar davomida** almashtiradi.

### Har bir test uchun

@part backend/tests/conftest.py 3

Har bir test **toza bazada** boshlanadi. Shuning uchun testlar bir-biriga ta'sir qilmaydi va istalgan tartibda ishlaydi. `RESTART IDENTITY` — `id` lar yana 1 dan boshlanadi.

@part backend/tests/conftest.py 4

- **`TestClient(app)`** — serverni (uvicorn) ishga tushirmasdan, ilovaga to'g'ridan-to'g'ri HTTP so'rov yuboradi.
- **`Account`** — test foydalanuvchisi. `user.headers` token sarlavhasini beradi.
- **`make_user`** — **fabrika fixture**: obyekt emas, **funksiya** qaytaradi. Test uni xohlagancha chaqiradi: `aziz = make_user()`, `jasur = make_user(full_name="Jasur")`.
- **`admin`** — API orqali admin yaratib bo'lmaydi (bu himoya!), shuning uchun u `seed.py` kabi to'g'ridan-to'g'ri bazaga yoziladi.

@part backend/tests/conftest.py 5

`make_book(price=45_000, stock=1)` — faqat test uchun muhim maydonlar beriladi, qolganlari standart qiymat oladi. `place_order` buyurtma javobini qaytaradi, status kodini esa testning o'zi tekshiradi.

## 4-qadam: testlar

Har bir fayl bitta mavzuni tekshiradi. Eng kichigidan boshlang:

@file backend/tests/test_health.py

Endi qolgan test fayllarini yarating. Ular uzun: hammasini birdan o'qish shart emas, lekin har biridan 2–3 ta testni o'qib chiqing. Har bir test nomi nimani tekshirishini aytib turadi.

@file backend/tests/test_auth.py

`make_token(...)` bilan testlar **qo'lda** token yasaydi: muddati o'tgan, boshqa kalit bilan imzolangan, `pwd` siz. Server ularning hammasini rad etishi tekshiriladi.

@file backend/tests/test_categories.py

@file backend/tests/test_books.py

**`@pytest.mark.parametrize`** — bitta testni har xil ma'lumot bilan bir necha marta ishga tushiradi. Masalan, `test_search` 5 ta qidiruv so'zi bilan ishlaydi va natijada 5 ta alohida test bo'ladi. Ulardan biri `"' OR 1=1 --"`: SQL injection urinishi oddiy matn sifatida qidirilishini tekshiradi.

@file backend/tests/test_orders.py

Fayl oxiridagi **`test_last_copies_are_not_oversold`** testini diqqat bilan o'qing. 5 ta xaridor **bir vaqtda** oxirgi 2 ta kitobni sotib olmoqchi:

- `threading.Barrier(5)` — hamma oqim (thread) tayyor bo'lguncha kutadi, keyin birdaniga "start" beradi;
- natija **aniq** `[201, 201, 409, 409, 409]` bo'lishi va qoldiq `0` qolishi kerak.

@file backend/tests/test_reviews.py

@file backend/tests/test_admin.py

## 5-qadam: ishga tushirish

PostgreSQL ishlab turgan bo'lishi kerak. Server (uvicorn) shart emas.

@run backend
.\.venv\Scripts\python -m pytest
@end

::: check Kutilgan natija
```text
........................................................................ [ 51%]
...................................................................      [100%]
139 passed in 15.91s
```
Har bir nuqta — o'tgan test. `F` — yiqilgan test, `E` — tayyorgarlikdagi xato.
:::

Foydali buyruqlar:

@run backend
.\.venv\Scripts\python -m pytest tests\test_orders.py      # faqat bitta fayl
.\.venv\Scripts\python -m pytest -k oversold               # nomida "oversold" bor testlar
.\.venv\Scripts\python -m pytest -x                        # birinchi xatoda to'xtash
.\.venv\Scripts\python -m pytest -v                        # har bir test nomi bilan
@end

## Test xatoni ushlay oladimi?

Test faqat yashil bo'lishi uchun emas, **xatoni topishi** uchun kerak. Buni o'zingiz sinab ko'ring:

1. `app/routers/orders.py` dagi `_lock_books` da `.with_for_update()` ni vaqtincha o'chiring.
2. `.\.venv\Scripts\python -m pytest -k oversold` ni ishga tushiring.
3. Test **FAILED** bo'ladi: qulfsiz xaridorlar bir vaqtda o'qiydi, hammasi "2 ta bor, yetarli" deb ko'radi va kitob qoldig'idan ko'p sotiladi.
4. `.with_for_update()` ni qaytaring. Test yana o'tadi.

::: error Xato chiqsa
- `Test bazasiga ulanib bo'lmadi` — PostgreSQL ni ishga tushiring (`.\scripts\db-start.ps1`) va `db-test-create.ps1` ni bajaring.
- `ModuleNotFoundError: No module named 'httpx2'` — `requirements-dev.txt` o'rnatilmagan.
- Testlardan biri yiqilsa — pytest qaysi `assert` bajarilmaganini va qiymatlarni ko'rsatadi. Kodingizni tayyor loyihadagi bilan solishtiring.
:::

::: tip Odat qiling
Yangi funksiya qo'shsangiz, unga test ham yozing. Ishni tugatishdan oldin hamma testlarni ishga tushiring. Avval test yozib, keyin kodni yozish usuli ham bor: TDD (Test-Driven Development).
:::

@tree
