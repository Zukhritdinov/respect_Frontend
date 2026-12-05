---
title: Himoyalangan API va profil
module: Backend
goal: Token orqali foydalanuvchini aniqlash, faqat kirganlar va faqat admin uchun manzillar, profil va parolni o'zgartirish.
time: 45 daqiqa
---
Token berishni o'rgandik. Endi uni **tekshirishni** o'rganamiz. Frontend har bir so'rovga tokenni shunday sarlavhada qo'shib yuboradi:

```text
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1Ii...
```

Server sarlavhani o'qiydi, imzoni tekshiradi va foydalanuvchini topadi. Bu ishni har bir route da qayta yozmaslik uchun bitta **dependency** yaratamiz.

## 1-qadam: `get_current_user` va `require_admin`

`security.py` ning **oxiriga** qo'shing:

@part backend/app/security.py 3

Tekshiruv bosqichma-bosqich:

1. **Sarlavha bormi?** Yo'q bo'lsa — `401 Avval tizimga kiring`.
2. **Imzo va muddat.** `jwt.decode` imzo noto'g'ri yoki muddat o'tgan bo'lsa xato beradi. `401`.
3. **Foydalanuvchi bormi?** Token to'g'ri bo'lishi mumkin, lekin foydalanuvchi o'chirilgan bo'lishi mumkin.
4. **Parol muhri (`pwd`).** Token berilgandan keyin parol o'zgargan bo'lsa, xesh ham, muhr ham o'zgaradi. Eski tokenlar (masalan, o'g'irlangani) darhol ishlamay qoladi.
5. **Sessiyalar avlodi (`ver`).** "Boshqa qurilmalardan chiqish" bosilsa, `token_version` bittaga oshadi. Eski raqamli tokenlar rad etiladi.

`hmac.compare_digest` — oddiy `==` o'rniga "vaqt bo'yicha sizdirmaydigan" solishtirish. `==` birinchi farq qilgan belgida to'xtaydi. Javob vaqtini o'lchab, muhrni harfma-harf taxmin qilish nazariy jihatdan mumkin bo'lib qoladi.

**`require_admin`** — dependency **zanjiri**: u o'zi `Depends(get_current_user)` dan foydalanadi. Avval foydalanuvchi aniqlanadi, keyin admin ekani tekshiriladi.

| Kod | Ma'nosi | Qachon |
|---|---|---|
| `401 Unauthorized` | "Siz kimsiz?" | token yo'q, yaroqsiz yoki muddati o'tgan |
| `403 Forbidden` | "Bilaman kimsiz, lekin mumkin emas" | oddiy foydalanuvchi admin amalini so'rasa |

## 2-qadam: profil manzillari

`routers/auth.py` ni to'liq ko'rinishga keltiramiz. Yangi qatorlar yashil:

@file backend/app/routers/auth.py

- **`user: User = Depends(get_current_user)`** — shu parametrning o'zi manzilni himoyalaydi. Token yo'q bo'lsa, funksiya chaqirilmaydi.
- **`PUT /me`** — faqat ism o'zgaradi. Kimdir JSON ga `"is_admin": true` qo'shib yuborsa ham, `ProfileIn` sxemasida bunday maydon yo'q, u shunchaki e'tiborsiz qoldiriladi.
- **`PUT /me/password`**:
  - joriy parol so'raladi. Kimdir ochiq qolgan kompyuterga o'tirsa ham, parolni bilmasdan uni almashtira olmaydi;
  - noto'g'ri joriy parol uchun **400**, 401 emas. Frontend 401 ni "sessiya tugadi" deb tushunadi va foydalanuvchini tizimdan chiqarib yuboradi;
  - parol o'zgargach **yangi token** qaytadi. Boshqa qurilmalardagi tokenlar yaroqsiz bo'ladi, bu qurilma esa tizimda qoladi.
- **`POST /logout-others`** — `token_version += 1`. Hamma eski tokenlar (shu qurilmadagisi ham) yaroqsiz bo'ladi. Shu qurilma yangi token oladi.

::: info Nega "chiqish" (logout) uchun manzil yo'q?
JWT serverda saqlanmaydi, shuning uchun serverda "o'chiradigan" narsa ham yo'q. Frontend tokenni `localStorage` dan o'chirsa, kifoya. Lekin **boshqa** qurilmadagi tokenni frontend o'chira olmaydi. Buning uchun `/logout-others` bor.
:::

## Swagger da sinash

@run backend
.\.venv\Scripts\uvicorn app.main:app --reload
@end

::: check Tekshiring
1. `GET /api/auth/me` ni tokensiz chaqiring → **401** `"Avval tizimga kiring"`.
2. `POST /api/auth/login` bilan token oling (5-darsdagi foydalanuvchi). Javobdagi `access_token` qiymatini nusxalang.
3. Sahifa tepasidagi **Authorize** 🔓 tugmasini bosing, tokenni joylab **Authorize** bosing. Endi Swagger har so'rovga `Authorization` sarlavhasini o'zi qo'shadi.
4. `GET /api/auth/me` → **200**, ma'lumotlaringiz chiqadi.
5. `PUT /api/auth/me` bilan `{"full_name": "Aziza K."}` yuboring → ism o'zgaradi.
6. `POST /api/auth/logout-others` ni chaqiring, keyin **eski** token bilan `GET /me` ni qayta chaqiring → **401** `"Sessiya boshqa qurilmadan yopilgan..."`. Yangi token (javobdagi) bilan Authorize qilsangiz, yana ishlaydi.
:::

Hozircha admin yo'q. Saytda ro'yxatdan o'tgan har kim oddiy foydalanuvchi bo'ladi. Admin keyingi darsda `seed.py` orqali yaratiladi.

@tree
