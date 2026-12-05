---
title: Namuna ma'lumotlar va admin (seed.py)
module: Backend
goal: Bazani bitta buyruq bilan admin, kategoriyalar, kitoblar va sharhlar bilan to'ldirish.
time: 20 daqiqa
---
Bo'sh do'kon bilan ishlash noqulay: har safar kitoblarni qo'lda qo'shish kerak bo'ladi. Shuning uchun **seed** skript yozamiz. U bazaga boshlang'ich ma'lumotlarni "ekadi" (inglizcha *seed* — urug').

Yana bir muhim vazifa: **admin** faqat shu skript orqali yaratiladi. Saytda ro'yxatdan o'tgan har kim oddiy foydalanuvchi bo'ladi. Aks holda istalgan odam o'zini admin qilib ro'yxatdan o'tkazib olardi.

## seed.py

Skript `app` papkasida emas, `backend` papkasida turadi: u server emas, alohida ishga tushiriladigan dastur.

@part backend/seed.py 0

Ma'lumotlar oddiy Python ro'yxatlarida (`BOOKS`, `REVIEWS`) turadi. O'zingizning kitoblaringizni qo'shishingiz mumkin.

@part backend/seed.py 1

Muhim joylar:

- **Takroriy ishga tushirish xavfsiz.** Admin bor bo'lsa, qayta yaratilmaydi. Kitoblar bor bo'lsa, namuna qo'shilmaydi.
- **`--reset`** — barcha jadvallarni o'chirib (`drop_all`), noldan boshlaydi. Ehtiyot bo'ling: buyurtmalar va foydalanuvchilar ham o'chadi.
- **`with SessionLocal() as db:`** — sessiya blok oxirida o'zi yopiladi.
- **`db.flush()`** — INSERT larni bazaga **yuboradi** (kitoblar va o'quvchilar `id` oladi), lekin tranzaksiyani **tugatmaydi**. Sharhlar uchun `id` lar kerak edi. Oxiridagi `db.commit()` hammasini birdaniga tasdiqlaydi. O'rtada xato bo'lsa, hech narsa saqlanmaydi.
- **Namuna o'quvchilar** paroli `secrets.token_urlsafe(16)` — tasodifiy va hech qayerga yozilmaydi. Ular nomidan hech kim kira olmaydi, ular faqat sharh muallifi sifatida kerak.
- `categories[category]` — kitobga kategoriya **obyekti** beriladi, `id` emas. SQLAlchemy bog'lanishni o'zi yozadi.
- `if __name__ == "__main__":` — `main()` faqat fayl to'g'ridan-to'g'ri ishga tushirilganda chaqiriladi. Boshqa fayl uni import qilsa, chaqirilmaydi.

## Ishga tushirish

@run backend
.\.venv\Scripts\python seed.py
@end

::: check Kutilgan natija
```text
Admin yaratildi: admin@example.com (parol: backend/.env -> ADMIN_PASSWORD)
5 ta kategoriya, 12 ta kitob va 9 ta namuna sharh qo'shildi.
```
Qayta ishga tushirsangiz: `Admin allaqachon bor` va `Kitoblar allaqachon bor`.
:::

## Admin sifatida kirish

Admin paroli `db-init.ps1` yaratgan tasodifiy satr. U `backend\.env` faylida, `ADMIN_PASSWORD=` qatorida turadi. Swagger da:

1. `POST /api/auth/login` ga `{"email": "admin@example.com", "password": "<.env dagi parol>"}` yuboring.
2. Javobda `"is_admin": true` bo'lishi kerak.

::: tip Bazani tozalash
Sinov paytida baza "chalkashib" ketsa, hammasini noldan boshlang:
`.\.venv\Scripts\python seed.py --reset`
Bu barcha foydalanuvchi, buyurtma va kitoblarni o'chiradi.
:::

::: info Ma'lumotlarni qanday ko'rish mumkin?
Hozircha kitoblar uchun API yo'q (u 9-darsda bo'ladi), lekin bazada ular bor. `psql` bilan ko'ring:
`... psql.exe ... -c "SELECT id, title, price, stock FROM books ORDER BY id;"`
(ulanish buyrug'i 4-darsdagi bilan bir xil).
:::
