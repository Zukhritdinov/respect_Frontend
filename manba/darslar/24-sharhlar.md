---
title: Sharhlar va yulduzcha baho
module: Frontend
goal: Baho tanlash komponentini yasash, kitob sahifasiga sharhlar bo'limini qo'shish va o'zgarishdan keyin o'rtacha bahoni yangilash.
time: 45 daqiqa
---
12-darsda backend ga sharhlar API sini yozgan edik: har bir foydalanuvchi kitobga **bitta** sharh qoldiradi (UPSERT), uni tahrirlaydi yoki o'chiradi, admin esa istalgan sharhni o'chiradi. Endi kitob sahifasining pastiga sharhlar bo'limini qo'shamiz.

## 1-qadam: baho tanlash

`Stars.jsx` ning **oxiriga** qo'shing:

@part frontend/src/components/Stars.jsx 1

- **`hover`** — sichqoncha qaysi yulduz ustida turibdi. `shown = hover || value`: ustida tursa o'shani, aks holda tanlanganini ko'rsatadi.
- **`[1, 2, 3, 4, 5].map(...)`** — 5 ta tugma. `n <= shown` bo'lsa, yulduz sariq (`on` klassi).
- **`onMouseLeave`** — sichqoncha chiqib ketsa, oldindan ko'rsatish to'xtaydi.
- **`role="radiogroup"`, `role="radio"`, `aria-checked`, `aria-label`** — ekran o'quvchi dasturlar (ko'zi ojiz foydalanuvchilar uchun) bu 5 ta tugmani "baho tanlash" sifatida o'qiydi.

Endi 16-darsdagi `useState` importi ham ishlatildi.

## 2-qadam: sharhlar komponenti

Sharhlar bo'limi o'z ma'lumotini o'zi oladi va kitob sahifasiga bitta teg bilan qo'shiladi:

@part frontend/src/components/Reviews.jsx 0

- **`myReview`** — ro'yxatdagi foydalanuvchining o'z sharhi. Bor bo'lsa, forma "tahrirlash" rejimiga o'tadi.
- **Ikkinchi `useEffect`** — o'z sharhi topilsa, forma uning bahosi va matni bilan to'ldiriladi. Bog'liqliklar `[myReview?.id, myReview?.updated_at]`: sharh yangilanganda `updated_at` o'zgaradi va forma qayta to'ldiriladi. `[myReview]` deb yozilsa, har yuklashda yangi obyekt kelgani uchun effekt keraksiz ishlardi.
- **`afterChange`** — har o'zgarishdan keyin ro'yxat qayta olinadi va **`onChange()`** chaqiriladi. Kitob sahifasi o'rtacha bahoni serverdan qayta oladi.

### Yuborish va o'chirish

@part frontend/src/components/Reviews.jsx 1

- **`PUT .../reviews/me`** — sharh bo'lmasa yaratadi, bo'lsa yangilaydi (12-darsdagi UPSERT). Shuning uchun frontend da "yangi" va "tahrirlash" uchun alohida so'rov kerak emas.
- Baho tanlanmagan bo'lsa, so'rov yuborilmaydi. Server ham baribir tekshiradi, bu faqat tezroq javob uchun.
- **O'chirish:** o'z sharhi `/books/{id}/reviews/me` orqali, admin boshqaning sharhini `/reviews/{id}` orqali o'chiradi.

### Ko'rinish

@part frontend/src/components/Reviews.jsx 2

- Mehmonga forma o'rniga "tizimga kiring" havolasi ko'rsatiladi. `?next=` tufayli kirgandan keyin shu kitobga qaytadi.
- **`id="reviews"`** — kitob sahifasining tepasidagi `href="#reviews"` havolasi shu bo'limga olib boradi.
- **Shartli zanjir** `!reviews ? ... : reviews.length === 0 ? ... : ...` — yuklanmoqda, bo'sh va ro'yxat holatlari.
- **`✓ Xarid qilgan`** — `review.purchased` ni server hisoblaydi (12-dars, `column_property`): muallif shu kitobni buyurtma qilgan va buyurtma bekor qilinmagan.
- `updated_at !== created_at` bo'lsa, "tahrirlangan" yozuvi chiqadi.

## 3-qadam: kitob sahifasiga ulash

`BookDetail.jsx` ga import va fayl oxiriga `<Reviews />` qo'shiladi:

@file frontend/src/pages/BookDetail.jsx

**`onChange={loadBook}`** — 19-darsda `loadBook` ni alohida funksiya qilib yozganimiz shu yerda kerak bo'ldi. Sharh qo'shilganda `Reviews` kitob sahifasiga "o'zgardi" deb xabar beradi va u kitobni qayta yuklaydi. Yuqoridagi yulduzchalar va sharhlar soni darhol yangilanadi.

Bu **"holatni yuqoriga ko'tarish"** (lifting state up) usuli: farzand komponent ota komponentdagi ma'lumotni o'zi o'zgartirmaydi, unga funksiya orqali xabar beradi.

::: check Tekshiring
1. Tizimdan chiqib "O'tkan kunlar" sahifasini oching. Pastda 3 ta namuna sharh va "tizimga kiring" havolasi bor.
2. Kiring. Forma chiqadi. Baho tanlamasdan yuboring — "Yulduzchalardan birini tanlang".
3. Sichqonchani yulduzlar ustida yurgizing — ular sariq bo'lib, yonida "Yaxshi", "A'lo" kabi yozuvlar chiqadi. 5 yulduz va matn bilan yuboring. Sharhingiz "siz" belgisi bilan ro'yxatga qo'shiladi, tepadagi sharhlar soni 4 ga oshadi va o'rtacha baho o'zgaradi.
4. Bahoni o'zgartirib **Yangilash** ni bosing — sharh "tahrirlangan" bo'ladi. **O'chirish** ni bosing — sharh yo'qoladi.
5. Shu kitobni buyurtma qilib, yana sharh yozing — yonida "✓ Xarid qilgan" belgisi chiqadi.
6. Admin bilan kiring. Boshqalarning sharhi yonida "O'chirish" tugmasi bor.
:::

@tree
