---
title: Kitob sahifasi: URL dagi parametr
module: Frontend
goal: /books/:id sahifasini yasash, URL dan id ni olish va kerakli sonda savatchaga qo'shish.
time: 30 daqiqa
---
Kartochkadagi kitob nomi `/books/7` ga olib boradi. Endi shu manzil uchun sahifa yozamiz. Bitta komponent **hamma** kitoblar uchun ishlaydi, faqat URL dagi raqam o'zgaradi.

## 1-qadam: sahifa

@code frontend/src/pages/BookDetail.jsx
// Bitta kitob sahifasi:  /books/5  (ma'lumot, savatchaga qo'shish)
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

import { api } from '../api.js'
import BookCover from '../components/BookCover.jsx'
import { Stars } from '../components/Stars.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice, formatRating } from '../utils.js'

export default function BookDetail() {
  const { id } = useParams() // URL dagi :id qismi
  const { add, items } = useCart()
  const toast = useToast()

  const [book, setBook] = useState(null)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)

  const loadBook = () => api(`/books/${id}`).then(setBook).catch((err) => setError(err.message))

  useEffect(() => {
    setBook(null)
    setError('')
    loadBook()
  }, [id])

  if (error) {
    return (
      <div className="card center">
        <h2>{error}</h2>
        <Link to="/">Katalogga qaytish</Link>
      </div>
    )
  }
  if (!book) return <p className="muted center">Yuklanmoqda...</p>

  const inCart = items.find((item) => item.id === book.id)?.quantity || 0
  const canAdd = book.stock - inCart // savatchadagini hisobga olib, yana nechta qo'shsa bo'ladi

  function handleAdd() {
    add(book, quantity)
    toast(`"${book.title}" (${quantity} dona) savatchaga qo'shildi`)
    setQuantity(1)
  }

  return (
    <>
      <Link to="/" className="back-link">← Katalog</Link>
      <div className="card book-detail">
        <BookCover book={book} size="lg" />
        <div className="book-info">
          {book.category && <span className="tag">{book.category.name}</span>}
          <h1>{book.title}</h1>
          <p className="book-author">{book.author}</p>
          {book.rating_count > 0 ? (
            <a href="#reviews" className="rating-summary">
              <Stars value={book.rating_avg} /> <strong>{formatRating(book.rating_avg)}</strong>
              <span className="muted"> · {book.rating_count} ta sharh</span>
            </a>
          ) : (
            <p className="muted small">Hali baho qo'yilmagan</p>
          )}
          <p className="price price-lg">{formatPrice(book.price)}</p>
          <p className={book.stock > 0 ? 'in-stock' : 'out-of-stock'}>
            {book.stock > 0 ? `Omborda: ${book.stock} dona` : 'Hozircha tugagan'}
          </p>

          {canAdd > 0 ? (
            <div className="add-row">
              <input
                type="number"
                min="1"
                max={canAdd}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, canAdd)))}
              />
              <button type="button" className="btn btn-primary" onClick={handleAdd}>Savatchaga qo'shish</button>
            </div>
          ) : (
            book.stock > 0 && <p className="muted">Ombordagi hamma nusxa savatchangizda.</p>
          )}
          {inCart > 0 && <p><Link to="/cart">Savatchada: {inCart} dona → savatchaga o'tish</Link></p>}

          {book.description && (
            <>
              <h3>Tavsif</h3>
              <p className="description">{book.description}</p>
            </>
          )}
        </div>
      </div>
    </>
  )
}
@end

Yangi narsalar:

- **`useParams()`** — marshrutdagi `:id` o'rnidagi qiymat. `/books/7` da `id === "7"` (matn).
- **`useEffect(..., [id])`** — sahifa ochiq turganda boshqa kitobga o'tilsa (masalan, `/books/7` → `/books/8`), React komponentni qayta yaratmaydi, faqat `id` o'zgaradi. Bog'liqlik `[id]` tufayli yangi kitob yuklanadi. Avval `setBook(null)` qilinadi, aks holda bir lahza eski kitob ko'rinib turardi.
- **Erta qaytish (early return):** `if (error) return ...`, `if (!book) return ...`. Pastdagi kodda `book` aniq bor, shuning uchun `book.title` xato bermaydi.
- **`?.` (optional chaining)** — `items.find(...)` hech narsa topmasa `undefined` qaytaradi. `undefined.quantity` xato berardi, `?.quantity` esa `undefined` qaytaradi va `|| 0` uni `0` ga aylantiradi.
- **`canAdd`** — omborda 5 ta bo'lsa va savatchada 3 ta tursa, yana faqat 2 ta qo'shish mumkin. Input ning `max` qiymati va `onChange` dagi `Math.min` shuni ta'minlaydi.
- **`loadBook`** alohida funksiya qilib yozilgan: 24-darsda sharh qo'shilganda kitobni (o'rtacha bahosini) qayta yuklash uchun kerak bo'ladi.
- `href="#reviews"` havolasi sahifadagi sharhlar bo'limiga olib boradi. Bo'limni 24-darsda qo'shamiz.

## 2-qadam: marshrut

`App.jsx` ga import va bitta `Route` qo'shiladi:

@code frontend/src/App.jsx
// =====================================================================
// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)
// ---------------------------------------------------------------------
// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.
// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).
// =====================================================================
import { Link, Route, Routes } from 'react-router'

import Navbar from './components/Navbar.jsx'
import BookDetail from './pages/BookDetail.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* Hamma uchun ochiq sahifalar */}
          <Route path="/" element={<Home />} />
          <Route path="/books/:id" element={<BookDetail />} />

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

`:id` — marshrutning o'zgaruvchi qismi. Backend dagi `/api/books/{book_id}` ga o'xshaydi.

::: check Tekshiring
1. Katalogda "O'tkan kunlar" ni bosing. Katta muqova, yulduzchalar, narx, "Omborda: 12 dona" va tavsif chiqadi.
2. Sonni `3` qilib **Savatchaga qo'shish** ni bosing. Xabar chiqadi, menyudagi belgi 3 ga oshadi va "Savatchada: 3 dona" havolasi paydo bo'ladi. Input ning eng katta qiymati endi `9`.
3. "Sariq devni minib" sahifasida "Hozircha tugagan" yozuvi chiqadi va qo'shish tugmasi yo'q.
4. [/books/999](http://localhost:5173/books/999) — backend ning "Kitob topilmadi" xabari va "Katalogga qaytish" havolasi chiqadi.
:::

@tree
