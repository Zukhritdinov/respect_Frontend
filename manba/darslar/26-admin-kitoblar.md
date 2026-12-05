---
title: Admin: kitoblar (muqova bilan) va buyurtmalar
module: Frontend
goal: Kitob qo'shish va tahrirlash formasini muqova yuklash bilan yasash, buyurtmalar holatini boshqarish va frontend ni yakunlash.
time: 55 daqiqa
---
Frontend ning oxirgi ikki sahifasi. Kitoblar sahifasida yangi narsa bor: **fayl yuklash**.

10-darsda backend da muqova uchun alohida manzil yozgan edik (`POST /api/books/{id}/cover`). Fayl JSON ichida yuborilmaydi, buning uchun `multipart/form-data` formati kerak. Shuning uchun saqlash ikki qadamda bo'ladi:

```text
1) POST /api/books  yoki  PUT /api/books/{id}   ← JSON: nom, muallif, narx...
2) POST /api/books/{id}/cover                   ← FormData: rasm fayli (tanlangan bo'lsa)
```

## 1-qadam: kitoblar ro'yxati

@part frontend/src/pages/admin/AdminBooks.jsx 0

- **`editing`** state uch xil qiymat oladi: `null` — forma yopiq, `{}` — yangi kitob, `{...book}` — shu kitobni tahrirlash. Bitta state bilan ham formaning ochiqligi, ham rejimi beriladi.
- **`useCallback(..., [search, toast])`** — `loadBooks` faqat `search` o'zgarganda yangi funksiya bo'ladi. Pastdagi `useEffect` aynan `loadBooks` ga bog'langan: qidiruv o'zgarsa, 300 ms kutib, ro'yxat qayta yuklanadi. 18-darsda `toast` ni `useCallback` bilan yozganimiz shu yerda kerak bo'ldi: aks holda har yangi xabar chiqqanda `toast` yangi funksiya bo'lib, ro'yxat keraksiz qayta yuklanardi.
- **`key={editing.id || 'new'}`** — boshqa kitob tanlansa, forma noldan yaratiladi va uning ichki state i (maydonlar, tanlangan fayl) eski kitobdan qolib ketmaydi.
- **`onSaved`** — forma saqlagandan keyin ota komponentga xabar beradi: forma yopiladi va ro'yxat yangilanadi.

## 2-qadam: qo'shish va tahrirlash formasi

`AdminBooks.jsx` ning **oxiriga**:

@part frontend/src/pages/admin/AdminBooks.jsx 1

- **Input lar doim matn qaytaradi.** Narx va qoldiq `String(...)` bilan formaga qo'yiladi, yuborishda esa `Number(...)` bilan raqamga aylantiriladi. Bo'sh maydon `null` bo'lib ketadi va server "Butun son kiriting" deb javob beradi.
- **`URL.createObjectURL(file)`** — tanlangan rasmni serverga yuklamasdan **oldin** ko'rsatish uchun brauzer xotirasidagi vaqtinchalik manzil. Tozalash funksiyasidagi `revokeObjectURL` xotirani bo'shatadi.
- **Hajmni brauzerda tekshirish** — 2 MB dan katta faylni yuborib, server javobini kutish shart emas. Lekin server baribir o'zi ham tekshiradi (10-dars): u fayl ichidagi baytlarga qaraydi.
- **`FormData`** — fayl yuborish uchun maxsus "konvert". `formData.append('file', file)` dagi `"file"` backend dagi parametr nomi bilan bir xil bo'lishi shart. `api.js` `formData` kelganda `Content-Type` ni yozmaydi, uni brauzer o'zi qo'yadi (15-dars).
- Kitob saqlanib, rasm yuklanmasa (masalan, ruxsat etilmagan format), mijozga buni aniq aytamiz: kitob baribir saqlangan.

## 3-qadam: buyurtmalar

@file frontend/src/pages/admin/AdminOrders.jsx

- **Filtr** — `status` o'zgarsa, `useEffect` ro'yxatni `?status=new` kabi parametr bilan qayta oladi (11-dars).
- **Holat `select` orqali** o'zgartiriladi (`PATCH`). Bekor qilishdan oldin tasdiq so'raladi, chunki kitoblar omborga qaytadi.
- Bekor qilingan buyurtmaning `select` i `disabled`: server ham uni qayta ochishga ruxsat bermaydi.
- **`.table-wrap`** — tor ekranda jadval gorizontal aylantiriladi.

## 4-qadam: `App.jsx` ning yakuniy ko'rinishi

@file frontend/src/App.jsx

::: check Tekshiring
1. **Admin panel → Kitoblar.** 12 ta kitob jadvalda. Qidiruvga `python` yozing — bitta qoladi.
2. **+ Yangi kitob** ni bosing va hech narsa yozmasdan saqlang. Maydonlar ostida server xatolari chiqadi.
3. Ma'lumotlarni to'ldiring, JPG yoki PNG muqova tanlang (tanlashingiz bilan rasm ko'rinadi) va saqlang. Kitob ro'yxatda va katalogda muqovasi bilan paydo bo'ladi.
4. 2 MB dan katta rasm tanlang — darhol "Rasm 2 MB dan oshmasin" chiqadi.
5. Biror kitobni tahrirlang: narxini o'zgartiring. Katalogda yangi narx ko'rinadi.
6. **Buyurtmalar:** holatni "Tayyorlanmoqda" ga o'zgartiring. Mijoz oynasida "Buyurtmalarim" ni yangilang — holat o'zgargan va bekor qilish tugmasi yo'q.
7. Filtrdan "Yangi" ni tanlang — faqat yangi buyurtmalar qoladi.
8. Katalogga 1–2 ta yangi kitob qo'shsangiz, ular 12 tadan oshadi va katalogda sahifalash tugmalari paydo bo'ladi (17-dars).
:::

## Frontend tayyor! 🎉

| Sahifa | Manzil | Kim |
|---|---|---|
| Katalog | `/` | hamma |
| Kitob | `/books/:id` | hamma (sharh yozish — tizimga kirganlar) |
| Savatcha | `/cart` | hamma (buyurtma — tizimga kirganlar) |
| Kirish / ro'yxatdan o'tish | `/login`, `/register` | mehmonlar |
| Buyurtmalarim, Profil | `/orders`, `/profile` | tizimga kirganlar |
| Admin panel | `/admin/...` | admin |

@tree
