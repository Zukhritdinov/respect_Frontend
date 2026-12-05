---
title: Kirish: nima quramiz va nimalar kerak
module: Tayyorgarlik
goal: Loyihaning umumiy tuzilishini tushunish va kompyuterni ishga tayyorlash.
time: 20 daqiqa
---
Bu kursda noldan **onlayn kitob do'koni** quramiz. Bu katalog, savatcha, buyurtmalar, sharhlar va admin paneli bor haqiqiy veb-ilova. Har bir darsda loyihaga bitta yangi qism qo'shiladi va dars oxirida hammasi ishlab turadi.

## Nima quramiz?

Kurs oxirida sizda quyidagilar bo'ladi:

- **Katalog**: kitoblar ro'yxati, qidiruv, kategoriya bo'yicha filtr, saralash va sahifalash.
- **Kitob sahifasi**: tavsif, narx, ombordagi soni, yulduzcha bilan baho va sharhlar.
- **Ro'yxatdan o'tish va kirish**: parol bcrypt bilan xeshlanadi, kirish JWT token bilan.
- **Savatcha va buyurtma**: savatcha brauzerda saqlanadi. Buyurtma berilganda ombor bazada **tranzaksiya** bilan kamayadi.
- **Buyurtmalarim**: buyurtmalar tarixi, bekor qilish va "Yana buyurtma qilish".
- **Profil**: ismni va parolni o'zgartirish, boshqa qurilmalardan chiqish.
- **Admin panel**: statistika, kitoblar (muqova rasmini yuklash bilan), kategoriyalar, buyurtmalar va foydalanuvchilar.
- **Avtomatik testlar**: backend uchun 139 ta pytest testi.

## Qanday ishlaydi: uch qism

```text
 BRAUZER                     BACKEND                       BAZA
┌──────────────┐   HTTP    ┌──────────────────┐   SQL    ┌──────────────┐
│ React        │ ───────►  │ FastAPI (Python) │ ───────► │ PostgreSQL   │
│ localhost:   │   JSON    │ 127.0.0.1:8000   │          │ 127.0.0.1:   │
│ 5173         │ ◄───────  │ /api/...         │ ◄─────── │ 5433         │
└──────────────┘           └──────────────────┘          └──────────────┘
  sahifalar, tugmalar        tekshiradi, hisoblaydi,       ma'lumotlar
  savatcha (localStorage)    ruxsatni nazorat qiladi       saqlanadi
```

1. **Frontend (React)** — foydalanuvchi ko'radigan qism. U faqat ma'lumotni ko'rsatadi va so'rov yuboradi. Unga **ishonib bo'lmaydi**: brauzerdagi kodni istalgan odam o'zgartira oladi.
2. **Backend (FastAPI)** — "miya". U har bir so'rovni tekshiradi: kim yubordi, ruxsati bormi, ma'lumot to'g'rimi. Narxni ham o'zi hisoblaydi.
3. **Baza (PostgreSQL)** — ma'lumotlar omborxonasi: foydalanuvchilar, kitoblar, buyurtmalar.

Ular **JSON** orqali gaplashadi. Masalan, React `GET /api/books` so'raydi, FastAPI bazadan kitoblarni olib `{"items": [...], "total": 12}` qaytaradi.

## Texnologiyalar

| Qism | Texnologiya | Nima uchun |
|---|---|---|
| Baza | PostgreSQL 18 | Ishonchli, tranzaksiyalar, `FOR UPDATE` qulflari |
| Backend | Python + FastAPI | Tez yoziladi, ma'lumotni avtomatik tekshiradi, Swagger hujjati tayyor |
| ORM | SQLAlchemy 2 | Jadvallar bilan Python klasslari orqali ishlash |
| Tekshirish | Pydantic | Kelgan JSON ni sxema bo'yicha tekshirish |
| Kirish | JWT + bcrypt | Serverda sessiya saqlamasdan foydalanuvchini tanish |
| Frontend | React 19 + Vite | Komponentlar, tez dev-server |
| Marshrutlar | React Router | Sahifalar orasida qayta yuklamasdan o'tish |
| Testlar | pytest | Backend ni avtomatik tekshirish |

## Kompyuterga nimalar kerak

Quyidagilarni o'rnating (o'rnatilgan bo'lsa, versiyasini tekshiring):

1. **Python 3.12 yoki yangisi** — [python.org](https://www.python.org/downloads/). O'rnatishda **"Add python.exe to PATH"** belgisini qo'ying.
2. **Node.js 22.22 yoki yangisi** — [nodejs.org](https://nodejs.org/). React Router 8 eskiroq versiyada ishlamaydi.
3. **PostgreSQL 18** — [postgresql.org](https://www.postgresql.org/download/windows/). Bizga uning **dasturlari** kerak (`initdb`, `pg_ctl`, `psql`). Bazani o'zimiz loyiha ichida alohida yaratamiz, tizimdagi PostgreSQL xizmatiga tegmaymiz.
4. **Kod muharriri** — masalan, [VS Code](https://code.visualstudio.com/).

Tekshirish uchun yangi PowerShell oynasini oching:

@run
python --version
node --version
npm --version
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' --version
@end

::: check Kutilgan natija
`Python 3.12` yoki yangiroq, `v22.22` yoki yangiroq, npm versiyasi va `psql (PostgreSQL) 18.x` chiqishi kerak. Kurs Python 3.14 va Node 22.22 da sinab ko'rilgan.
:::

::: error Xato chiqsa
- `python` topilmasa: Python ni qayta o'rnating va "Add to PATH" belgisini qo'ying, keyin PowerShell ni qayta oching.
- `psql.exe` topilmasa: PostgreSQL boshqa papkaga yoki boshqa versiyada o'rnatilgan. Haqiqiy yo'lni toping (masalan, `C:\Program Files\PostgreSQL\17\bin`). Keyingi darsda skriptlardagi `$PgBin` qatorini shunga o'zgartirasiz.
:::

## Loyiha papkasi

Loyiha uchun papka yarating. Kursda `D:\loyihalar\kitob-dokoni` ishlatiladi, siz istalgan joyni tanlashingiz mumkin:

@run
New-Item -ItemType Directory -Force D:\loyihalar\kitob-dokoni
cd D:\loyihalar\kitob-dokoni
code .
@end

`code .` papkani VS Code da ochadi. VS Code o'rnatilmagan bo'lsa, bu qatorni o'tkazib yuboring.

::: warn Tayyor namuna loyiha bilan to'qnashmaslik
Kompyuteringizda tayyor loyiha (masalan, `D:\Katta quvatli\kitob-dokoni`) ishlab turgan bo'lsa, u ham 5433, 8000 va 5173-portlarni egallaydi. Kurs davomida o'sha loyihaning serverlarini to'xtatib qo'ying. Uning bazasini o'sha papkada `.\scripts\db-stop.ps1` bilan to'xtatasiz. Ikki loyiha bir vaqtda bir xil portda ishlay olmaydi.

Tayyor loyihaning o'zi esa juda foydali: biror narsa ishlamasa, o'z faylingizni u bilan solishtiring.
:::

## Kursdan qanday foydalanish

- Har bir kod blokining tepasida **fayl yo'li** va belgi bor:
  - `Yangi fayl` — shu nom bilan yangi fayl yarating;
  - `Faylni almashtiring` — mavjud faylning butun matnini yangisiga almashtiring. **Yashil** qatorlar yangi yoki o'zgargan;
  - `Faylga qo'shing` — kod faylning bir qismi, qayerga qo'shish kerakligi yozilgan.
- **Nusxa olish** tugmasi kodni xotiraga oladi. Lekin kodni bir marta qo'lda yozib chiqish ham juda foydali: shunda har bir qatorni o'qib chiqasiz.
- Kod ichidagi izohlar (`#` va `//` bilan boshlanadigan qatorlar) darsning bir qismi, ularni ham o'qing.
- **Tekshiring** qutisida dars oxirida nima ishlashi kerakligi yozilgan. Ishlamasa, **Xato chiqsa** qutisiga qarang.
- Darsni tugatgach, pastdagi **"Darsni tugatdim"** tugmasini bosing. Chapdagi ro'yxatda belgi paydo bo'ladi.

::: info Kurs tartibi
1. **Tayyorgarlik** (1–2-darslar): papka va PostgreSQL bazasi.
2. **Backend** (3–13-darslar): FastAPI, jadvallar, auth, kitoblar, buyurtmalar, sharhlar, admin.
3. **Testlar** (14-dars): backend ni avtomatik tekshirish.
4. **Frontend** (15–26-darslar): React ilova — katalog, savatcha, kirish, buyurtmalar, profil, sharhlar, admin panel.
5. **Yakun** (27-dars): build, har kuni ishga tushirish va mashqlar.

Backend ni avval to'liq quramiz: frontend yozilayotganda barcha API tayyor bo'ladi va ularni Swagger da sinab ko'rgan bo'lasiz.
:::
