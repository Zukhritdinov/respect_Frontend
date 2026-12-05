---
title: Komponentlar va props: kitob kartochkasi
module: Frontend
goal: Ilovani kichik komponentlarga bo'lish, ularga props orqali ma'lumot berish va React Router bilan sahifalar xaritasini yaratish.
time: 45 daqiqa
---
Oldingi darsda hamma narsa bitta `App.jsx` da edi. Haqiqiy ilovada sahifa kichik, qayta ishlatiladigan bo'laklardan yig'iladi:

```text
App
├── Navbar                 (har sahifada)
└── Home                   (katalog sahifasi:  / )
    └── BookCard × 12      (har bir kitob)
        ├── BookCover      (muqova)
        └── Stars          (yulduzchalar)
```

Komponentga ma'lumot **props** orqali beriladi. Bu xuddi HTML atributi: `<BookCard book={kitob} />`. Komponent ichida u `function BookCard({ book })` ko'rinishida olinadi.

## 1-qadam: yordamchi funksiyalar

@run frontend
New-Item -ItemType Directory -Force src\components, src\pages
@end

@file frontend/src/utils.js

Narx, sana va baho ko'rinishi bir necha sahifada kerak bo'ladi, shuning uchun ularni bitta joyga yig'amiz. `Intl.NumberFormat('ru-RU')` raqamni xonalarga bo'lib yozadi: `85000` → `85 000`.

## 2-qadam: muqova

@file frontend/src/components/BookCover.jsx

- **`size = 'md'`** — prop ning standart qiymati. `<BookCover book={b} />` o'rta, `<BookCover book={b} size="lg" />` katta muqova chiqaradi.
- Muqova rasmi yo'q bo'lsa, rangli "muqova" chiziladi. **`book.id % COLORS.length`** — har bir kitob doim bir xil rang oladi.
- **`style={{ '--cover-color': color }}`** — JSX da `style` matn emas, **obyekt**. Bu yerda CSS o'zgaruvchisi beriladi, `index.css` dagi `.cover-placeholder` uni fon rangi sifatida ishlatadi.
- **`loading="lazy"`** — rasm faqat ekranga yaqinlashganda yuklanadi.

## 3-qadam: yulduzchalar

@part frontend/src/components/Stars.jsx 0

Yarim yulduzni chizish uchun hiyla: ikki qator yulduz ustma-ust turadi. Pastdagisi kulrang, ustidagisi sariq va uning **eni** bahoga qarab kesiladi. Masalan, `4.5` baho uchun eni `90%`.

`useState` importi va `StarInput` haqidagi izoh 24-darsda kerak bo'ladi, o'shanda fayl oxiriga baho tanlash komponentini qo'shamiz.

## 4-qadam: kitob kartochkasi

@code frontend/src/components/BookCard.jsx
// Katalogdagi bitta kitob kartochkasi
import { Link } from 'react-router'

import { formatPrice, formatRating } from '../utils.js'
import BookCover from './BookCover.jsx'
import { Stars } from './Stars.jsx'

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-cover">
        <BookCover book={book} />
      </Link>
      <div className="book-card-body">
        {book.category && <span className="tag">{book.category.name}</span>}
        <Link to={`/books/${book.id}`} className="book-title">{book.title}</Link>
        <span className="book-author">{book.author}</span>
        {book.rating_count > 0 && (
          <span className="card-rating">
            <Stars value={book.rating_avg} small /> {formatRating(book.rating_avg)}
            <span className="muted"> ({book.rating_count})</span>
          </span>
        )}
        <div className="book-card-footer">
          <strong className="price">{formatPrice(book.price)}</strong>
          {book.stock === 0 && <span className="out-of-stock">Tugagan</span>}
        </div>
      </div>
    </article>
  )
}
@end

- **`Link`** — React Router havolasi. Oddiy `<a href>` sahifani **qayta yuklaydi**, `Link` esa faqat URL ni o'zgartiradi va React kerakli komponentni chizadi.
- **`` `/books/${book.id}` ``** — shablon satr (backtick): `/books/7`.
- **`export default`** va **`export function`** farqi: `BookCard` faylning "asosiy" eksporti, `import BookCard from ...` bilan olinadi. `Stars.jsx` da ikkita komponent bo'ladi, ular nomi bilan olinadi: `import { Stars } from ...`.
- "Savatchaga" tugmasi 18-darsda qo'shiladi.

## 5-qadam: menyu

@code frontend/src/components/Navbar.jsx
// Yuqori menyu (keyingi darslarda savatcha va foydalanuvchi qismi qo'shiladi)
import { Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">📚 Kitob do'koni</Link>

      <nav className="nav-links">
        {/* NavLink — joriy sahifaga mos havolaga "active" klassini o'zi qo'yadi */}
        <NavLink to="/" end>Katalog</NavLink>
      </nav>
    </header>
  )
}
@end

`end` — havola faqat **aynan** `/` da faol bo'ladi. Usiz `/cart` da ham "Katalog" faol ko'rinardi, chunki har bir manzil `/` bilan boshlanadi.

## 6-qadam: katalog sahifasi

Sahifalar `src/pages` papkasida turadi. Hozircha oddiy ro'yxat yozamiz, qidiruv va filtrlar keyingi darsda qo'shiladi:

@code frontend/src/pages/Home.jsx
// Katalog sahifasi (keyingi darsda: qidiruv, kategoriya, saralash, sahifalash)
import { useEffect, useState } from 'react'

import { api } from '../api.js'
import BookCard from '../components/BookCard.jsx'

export default function Home() {
  const [data, setData] = useState(null) // { items, total, page, pages }
  const [error, setError] = useState('')

  useEffect(() => {
    api('/books?limit=12')
      .then(setData)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <>
      <section className="hero">
        <h1>Kitoblar dunyosiga xush kelibsiz</h1>
        <p>O'zbek adabiyoti, dasturlash, tarix va boshqa yo'nalishlardagi kitoblar</p>
      </section>

      {error && <p className="alert alert-error">{error}</p>}
      {!data && !error && <p className="muted center">Yuklanmoqda...</p>}

      {data && (
        <div className="book-grid">
          {data.items.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      )}
    </>
  )
}
@end

- **`<> ... </>`** — **Fragment**. Komponent bitta element qaytarishi kerak. Ortiqcha `<div>` qo'shmaslik uchun elementlar shunday "bo'sh o'ram"ga olinadi.
- **Uch holat:** yuklanmoqda (`data === null`), xato (`error`) va tayyor (`data`). Har bir sahifada shu uchalasini ko'rsatish odat.
- `.then(setData)` — `.then((page) => setData(page))` ning qisqa yozuvi.

## 7-qadam: sahifalar xaritasi

`App.jsx` endi kitob olmaydi. U qaysi URL da qaysi sahifa chiqishini belgilaydi:

@code frontend/src/App.jsx
// =====================================================================
// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)
// ---------------------------------------------------------------------
// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.
// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).
// =====================================================================
import { Link, Route, Routes } from 'react-router'

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* Hamma uchun ochiq sahifalar */}
          <Route path="/" element={<Home />} />

          {/* Boshqa har qanday manzil */}
          <Route
            path="*"
            element={
              <div className="card center">
                <h2>404 — sahifa topilmadi</h2>
                <Link to="/">Katalogga qaytish</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="footer">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>
    </>
  )
}
@end

- **`<Routes>`** URL ga mos keladigan **birinchi** `<Route>` ni topadi va uning `element` ini chizadi.
- **`path="*"`** — boshqa hech biri mos kelmasa. Shuning uchun u doim oxirida turadi.
- `Navbar` va `footer` `<Routes>` dan tashqarida, ular har sahifada ko'rinadi.

::: check Tekshiring
1. [http://localhost:5173](http://localhost:5173) — yuqorida menyu, ko'k "hero" blok va 12 ta kitob kartochkasi. Muqova rasmi yo'q kitoblar rangli "muqova" bilan chiqadi.
2. "O'tkan kunlar" kartochkasida yulduzchalar va `4,7 (3)` ko'rinadi. "Sariq devni minib" da qizil "Tugagan" yozuvi bor.
3. Kitob nomini bosing — manzil `/books/1` ga o'zgaradi va **404** chiqadi. Kitob sahifasini 19-darsda yozamiz. Sahifa qayta yuklanmaganiga e'tibor bering.
4. `F12` → **Console** da qizil xato yo'q.
:::

::: tip React Developer Tools
Brauzerga **React Developer Tools** kengaytmasini o'rnating. `F12` da **Components** bo'limi paydo bo'ladi: unda komponentlar daraxtini, har birining props va state ini ko'rasiz.
:::

@tree
