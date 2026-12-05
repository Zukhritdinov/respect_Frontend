---
title: Admin API: statistika va foydalanuvchilar
module: Backend
goal: Admin panel uchun umumiy statistika va foydalanuvchilar ro'yxatini yozish, backend ni yakunlash.
time: 25 daqiqa
---
Backend ning oxirgi qismi. Admin panelning bosh sahifasida raqamlar ko'rsatiladi: nechta kitob, foydalanuvchi va buyurtma bor, tushum qancha, qaysi kitoblar tugayapti.

## 1-qadam: sxemalar

`schemas.py` ning oxiriga:

@part backend/app/schemas.py 6

`AdminUserOut(UserOut)` — foydalanuvchi ma'lumotlari va buyurtmalari soni.

## 2-qadam: router

@file backend/app/routers/admin.py

- **`APIRouter(..., dependencies=[Depends(require_admin)])`** — tekshiruv **router darajasida**: shu fayldagi **hamma** manzil faqat admin uchun. Har bir route ga alohida yozish shart emas va yangi manzil qo'shganda tekshiruvni unutib qo'yish ham mumkin bo'lmaydi.
- **`func.count`, `func.sum`** — SQL ning `COUNT()` va `SUM()` funksiyalari.
- **`func.coalesce(func.sum(...), 0)`** — buyurtma bo'lmasa, `SUM` `0` emas, `NULL` qaytaradi. `COALESCE` uni `0` ga almashtiradi.
- **Tushum** — bekor qilinmagan buyurtmalar summasi.
- **Foydalanuvchilar** — `LEFT JOIN` + `GROUP BY` (8-darsdagi kategoriyalar kabi). Har bir natija qatori `(User, son)` juftligi bo'ladi. `UserOut.model_validate(user).model_dump()` foydalanuvchini lug'atga aylantiradi, keyin unga `order_count` qo'shiladi.

## 3-qadam: `main.py` ning yakuniy ko'rinishi

@file backend/app/main.py

::: check Tekshiring
1. Admin tokeni bilan `GET /api/admin/stats` → `{"books": 12, "users": ..., "orders": ..., "new_orders": ..., "revenue": ..., "low_stock": [...]}`. `low_stock` da qoldig'i 3 va undan kam kitoblar: "Sariq devni minib" (0), "Odam tanasi..." (1)...
2. `GET /api/admin/users` → foydalanuvchilar va `order_count`.
3. Oddiy foydalanuvchi tokeni bilan → **403**, tokensiz → **401**.
:::

## Backend tayyor! 🎉

Swagger sahifasida endi to'liq API bor:

| Guruh | Manzillar |
|---|---|
| Auth | register, login, me (GET/PUT), me/password, logout-others |
| Kategoriyalar | ro'yxat + admin CRUD |
| Kitoblar | ro'yxat (qidiruv, filtr, saralash, sahifalash, ids), bitta kitob, admin CRUD, muqova |
| Buyurtmalar | berish, mening buyurtmalarim, bekor qilish, admin: ro'yxat va holat |
| Sharhlar | ro'yxat, o'z sharhi (UPSERT / o'chirish), admin moderatsiya |
| Admin | statistika, foydalanuvchilar |
| Tizim | health |

Har bir manzilni Swagger da qo'lda tekshirish ko'p vaqt oladi va oson unutiladi. Keyingi darsda bularning hammasini **avtomatik** tekshiradigan testlar yozamiz.

@tree
