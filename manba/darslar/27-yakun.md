---
title: Yakun: build, har kuni ishga tushirish va mashqlar
module: Yakun
goal: Frontend ni yakuniy fayllarga yig'ish, loyihani har kuni ishga tushirish tartibini bilish va keyingi qadamlarni tanlash.
time: 30 daqiqa
---
Tabriklaymiz! Siz noldan to'liq veb-ilova qurdingiz: PostgreSQL bazasi, FastAPI backend, 139 ta avtomatik test va React frontend.

## Build: yakuniy fayllar

`npm run dev` faqat dasturlash uchun: u kodni har so'rovda qayta ishlaydi va o'zgarishlarni kuzatib turadi. Haqiqiy saytga qo'yish uchun kod **yig'iladi** (build): hamma JSX fayllar bitta kichik, siqilgan JavaScript fayliga aylanadi.

@run frontend
npm run build
@end

::: check Kutilgan natija
```text
vite v8.4.1 building client environment for production...
✓ 118 modules transformed.
dist/index.html                   0.63 kB │ gzip:  0.42 kB
dist/assets/index-CmLgntO7.css   12.18 kB │ gzip:  3.34 kB
dist/assets/index-RfMDVjA7.js   303.32 kB │ gzip: 93.08 kB
✓ built in 231ms
```
Versiya, nomdagi tasodifiy belgilar va o'lchamlar sizda biroz boshqacha bo'lishi mumkin. `dist` papkasida faqat 3 ta fayl paydo bo'ladi va ular istalgan oddiy veb-serverda ishlaydi. `gzip` ustuni — server faylni siqib yuborganda brauzerga boradigan haqiqiy hajm.
:::

Yig'ilgan versiyani sinab ko'rish (backend ishlab turishi kerak):

@run frontend
npm run preview
@end

[http://localhost:4173](http://localhost:4173) da xuddi shu do'kon ochiladi. `vite.config.js` dagi proxy `preview` da ham ishlaydi.

::: info Haqiqiy serverga qo'yish (deploy)
Real serverda odatda shunday bo'ladi: **nginx** `dist` dagi fayllarni beradi va `/api`, `/uploads` so'rovlarini FastAPI ga (uvicorn) uzatadi. Bu xuddi Vite proxy siz qilgan ish. Bundan tashqari, `SECRET_KEY` va parollarni yangidan yaratish, HTTPS ulash va bazaning zaxira nusxasini (`pg_dump`) olib turish kerak bo'ladi.
:::

## Har kuni ishga tushirish

Har biri o'z PowerShell oynasida:

@run
cd D:\loyihalar\kitob-dokoni
.\scripts\db-start.ps1
@end

@run backend
.\.venv\Scripts\uvicorn app.main:app --reload
@end

@run frontend
npm run dev
@end

| Manzil | Nima |
|---|---|
| [http://localhost:5173](http://localhost:5173) | Do'kon |
| [http://localhost:5173/admin](http://localhost:5173/admin) | Admin panel |
| [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) | Swagger |

To'xtatish: backend va frontend oynalarida `Ctrl + C`, bazani esa:

@run
cd D:\loyihalar\kitob-dokoni
.\scripts\db-stop.ps1
@end

Kod o'zgartirgandan keyin testlarni ishga tushirishni unutmang:

@run backend
.\.venv\Scripts\python -m pytest
@end

## Bitta so'rovning to'liq yo'li

Kurs davomida yozgan hamma narsa bitta "Buyurtma berish" bosilishida ishlaydi:

```text
Cart.jsx      handleOrder()  →  api('/orders', { method: 'POST', body })         21-dars
api.js        fetch('/api/orders', Authorization: Bearer <token>)              15-dars
Vite proxy    localhost:5173/api/orders  →  127.0.0.1:8000/api/orders          15-dars
FastAPI       errors.py: noto'g'ri JSON → 422 { detail, fields }               5-dars
security.py   get_current_user: token imzosi, muddati, pwd, ver → User         6-dars
orders.py     FOR UPDATE, ombor, expected_total, OrderItem nusxasi, COMMIT     11-dars
PostgreSQL    CHECK (stock >= 0), tranzaksiya                                  4-dars
              ← 201 { id, total, items, status: "new" }
Cart.jsx      clear(), toast, navigate('/orders')                              21-dars
```

## O'zingizni tekshiring

Quyidagi savollarga javob bera olsangiz, kurs maqsadiga erishdingiz:

1. Nega narxni frontend emas, backend hisoblaydi? `expected_total` nima uchun kerak?
2. `FOR UPDATE` bo'lmasa, oxirgi kitobni ikki kishi sotib olganda nima bo'ladi?
3. Parol bazada qanday saqlanadi? Nega uni "ochib" bo'lmaydi?
4. Parol o'zgarganda boshqa qurilmalardagi tokenlar qanday qilib yaroqsiz bo'ladi?
5. `RequireAuth` nega xavfsizlik emas? Haqiqiy himoya qayerda?
6. Filtrlar nega `useState` da emas, URL da saqlanadi?
7. `useEffect` ichidagi `ignore` o'zgaruvchisi qaysi muammoni hal qiladi?
8. Testlar nega alohida bazada ishlaydi?

## Mashqlar

Endi loyihani o'zingiz kengaytiring. Har bir mashqni **test bilan** boshlang: avval yangi xatti-harakat uchun test yozing (u yiqiladi), keyin kodni yozing (test o'tadi).

1. **Sevimlilar (♡).** `favorites` jadvali (`user_id`, `book_id`, ikkalasi birga `UniqueConstraint`, `reviews` dagi kabi), `PUT` va `DELETE /api/books/{id}/favorite`, `GET /api/favorites/my`. Frontendda kartochkada ♡/♥ tugmasi va "Sevimlilar" sahifasi. Kitob o'chirilsa, sevimlilardan ham o'chsin (`ondelete="CASCADE"`).
2. **Bekor qilish sababi.** Mijoz yoki admin bekor qilganda sababini yozsin: `orders` ga `cancel_reason` ustuni.
3. **Faqat xaridorlar sharh yozsin.** `save_my_review` da kitobni sotib olmaganlarga `403` qaytaring (`Review.purchased` dagi shartdan foydalaning) va `test_reviews.py` ni yangi qoidaga moslang.
4. **Admin: foydalanuvchini admin qilish.** `PATCH /api/admin/users/{id}`. Admin o'zini adminlikdan chiqara olmasin.
5. **Alembic.** `create_all` o'rniga migratsiyalar. Masalan, `books` ga `pages` (sahifalar soni) ustunini migratsiya bilan qo'shing.
6. **Test qamrovi.** `pip install pytest-cov`, keyin `python -m pytest --cov=app --cov-report=term-missing`. Birorta testda ishlamagan qatorlar ko'rsatiladi. Ular uchun test yozing.

::: tip Tayyor loyiha bilan solishtiring
Biror narsa ishlamasa yoki boshqacha bo'lib chiqsa, o'z faylingizni tayyor loyihadagi bilan solishtiring. VS Code da ikkita faylni tanlab, sichqonchaning o'ng tugmasi → **Compare Selected**: farq qilgan qatorlar rangli ko'rinadi. Kursdagi barcha kod tayyor loyihadan avtomatik olingan, shuning uchun hamma darsni bajargan bo'lsangiz, fayllaringiz u bilan bir xil bo'ladi.
:::

Loyihaning yakuniy tuzilmasi:

@tree
