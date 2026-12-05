---
title: Katalog: qidiruv, filtr va sahifalash
module: Frontend
goal: Filtrlarni URL da saqlash, qidiruvni debounce bilan yuborish va eskirgan javoblardan himoyalanish.
time: 45 daqiqa
---
9-darsda backend ga `GET /api/books?q=...&category_id=...&sort=...&page=...` ni yozgan edik. Endi katalogga qidiruv maydoni, kategoriya va saralash tanlovi hamda sahifalash tugmalarini qo'shamiz.

## Filtrlar qayerda saqlanadi?

Filtrlarni oddiy `useState` da saqlash mumkin. Lekin unda sahifa yangilansa (`F5`) ular yo'qoladi, havolani do'stingizga yuborsangiz u boshqa natijani ko'radi, "Orqaga" tugmasi esa filtrni qaytarmaydi.

Shuning uchun filtrlarni **URL** da saqlaymiz:

```text
http://localhost:5173/?q=python&category=3&sort=price_asc&page=2
```

URL — "yagona haqiqat manbai". Komponent filtrlarni URL dan o'qiydi, foydalanuvchi filtrni o'zgartirsa, URL ni yangilaydi. Qolganini React o'zi qiladi.

## Yangi `Home.jsx`

Faylni to'liq almashtiring. Yashil qatorlar yangi:

@file frontend/src/pages/Home.jsx

Endi qismlarini ko'rib chiqamiz.

### `useSearchParams` — URL parametrlari

```jsx
const [params, setParams] = useSearchParams()
const q = params.get('q') || ''
const page = Number(params.get('page')) || 1
```

`useState` ga o'xshaydi, faqat qiymat URL da turadi. `params.get('q')` parametr bo'lmasa `null` qaytaradi, shuning uchun `|| ''` bilan standart qiymat beramiz. URL da hamma narsa matn, shuning uchun `page` `Number(...)` bilan raqamga aylantiriladi.

**`updateParams({ category: '3', page: 1 })`** — bir nechta parametrni birdan o'zgartiradi. Standart qiymatlar (`page=1`, `sort=new`, bo'sh qidiruv) URL dan olib tashlanadi, shunda manzil qisqa va chiroyli qoladi. Filtr o'zgarganda `page: 1` ham beriladi: 3-sahifada turib kategoriyani almashtirsangiz, yangi ro'yxat boshidan ko'rsatiladi.

### Debounce — har harfda so'rov yubormaslik

"python" so'zini yozganda 6 ta harf bosiladi. Har harfda serverga so'rov ketsa, 6 ta keraksiz so'rov bo'ladi. Shuning uchun:

1. Input dagi matn alohida `search` state da turadi va darhol yangilanadi.
2. `useEffect` 400 ms ga **taymer** qo'yadi.
3. Shu orada yangi harf bosilsa, **tozalash funksiyasi** (`return () => clearTimeout(timer)`) eski taymerni bekor qiladi.
4. Yozish to'xtagandan 400 ms o'tgach, URL yangilanadi va so'rov ketadi.

Bu usul **debounce** deyiladi. `useEffect` dan qaytarilgan funksiya effekt qayta ishlashidan oldin yoki komponent yo'qolganda chaqiriladi.

### Kitoblarni olish va "eskirgan javob" muammosi

```jsx
useEffect(() => { ... }, [q, category, sort, page])
```

Massivdagi qiymatlardan biri o'zgarsa, effekt qaytadan ishlaydi va yangi so'rov ketadi. Lekin tarmoq javoblari har doim **yuborilgan tartibda** kelmaydi:

```text
1. "py" so'rovi ketdi ............................ (sekin) javob 3-bo'lib keldi
2. "python" so'rovi ketdi ...... javob 2-bo'lib keldi
```

Oxirida ekranda "py" natijasi qolib ketardi. **`let ignore = false`** shuni hal qiladi: yangi so'rov ketishidan oldin tozalash funksiyasi eskisiga `ignore = true` qo'yadi va uning javobi e'tiborsiz qoldiriladi.

### Kategoriyalar va saralash

- Kategoriyalar ro'yxati bir marta olinadi (`[]`). `book_count` 8-darsda backend da hisoblangan edi.
- **`Object.entries(SORTS)`** — obyektni `[["new", "Avval yangilari"], ...]` juftliklariga aylantiradi va `map` bilan `<option>` lar yasaladi.
- `select` ning `value` si URL dan keladi. Bunday input **boshqariladigan** (controlled) deyiladi: uning qiymatini React belgilaydi.

### Sahifalash

`data.pages > 1` bo'lsagina tugmalar chiqadi. Birinchi sahifada "Oldingi", oxirgisida "Keyingi" tugmasi `disabled`.

::: check Tekshiring
1. Qidiruvga `qodiriy` deb yozing. Yozish to'xtagach URL `/?q=qodiriy` ga o'zgaradi va 2 ta kitob qoladi. `F12` → **Network** da har harf uchun emas, faqat bitta so'rov ketganini ko'ring.
2. Kategoriyadan "Dasturlash (3)" ni tanlang. URL ga `category=...` qo'shiladi.
3. Saralashdan "Arzonroq avval" ni tanlang. Birinchi kitob — eng arzoni.
4. `F5` bosing — filtrlar saqlanib qoladi. Brauzerning **Orqaga** tugmasi oldingi filtrga qaytaradi.
5. `zzzz` deb qidiring — "Hech narsa topilmadi" chiqadi.
:::

::: tip Sahifalashni ko'rish
Bazada 12 ta kitob bor, sahifada ham 12 ta ko'rsatiladi, shuning uchun sahifalash tugmalari hozir chiqmaydi. Ko'rish uchun `limit: 12` ni vaqtincha `limit: 4` qiling: 3 ta sahifa bo'ladi. Keyin qaytaring. 26-darsda admin paneldan yangi kitoblar qo'shganingizda ham ko'rinadi.
:::

@tree
