---
title: Savatcha sahifasi va buyurtma berish
module: Frontend
goal: Savatchani serverdagi narx va qoldiqlar bilan solishtirish, buyurtma yuborish va 409 javobini to'g'ri ko'rsatish.
time: 55 daqiqa
---
Savatcha brauzerda kunlab turishi mumkin. Shu orada admin narxni oshiradi yoki kitob tugaydi. 11-darsda backend buni hisobga olgan edi: narxni o'zi hisoblaydi va `expected_total` mijoz ko'rgan summaga teng bo'lmasa, **409** qaytaradi. Endi frontend ham bunga tayyor bo'lishi kerak:

1. Savatcha sahifasi ochilganda kitoblar serverdan **qayta** olinadi va nima o'zgargani ko'rsatiladi.
2. Buyurtma 409 bilan qaytsa, savatcha yangilanadi va mijoz yangi summani ko'rib, qayta tasdiqlaydi.

## 1-qadam: `refresh()` — savatchani tekshirish

`CartContext.jsx` ga ikkita import, `fetchBooks` yordamchisi va `refresh` funksiyasi qo'shiladi:

@code frontend/src/context/CartContext.jsx
// =====================================================================
// CartContext — SAVATCHA
// ---------------------------------------------------------------------
// Savatcha faqat brauzerda (localStorage) saqlanadi — login talab qilmaydi.
// Bazaga faqat "Buyurtma berish" bosilganda yoziladi (POST /api/orders).
//
//   const { items, add, setQuantity, remove, clear, refresh, count, total } = useCart()
//
// Muammo: savatcha brauzerda kunlab turishi mumkin, shu orada admin narxni
// o'zgartiradi yoki kitob tugaydi. Shuning uchun refresh() bor — u savatchadagi
// kitoblarni serverdan BITTA so'rovda qayta oladi (savatcha sahifasi ochilganda).
// =====================================================================
import { createContext, useContext, useEffect, useState } from 'react'

import { api } from '../api.js'
import { formatPrice } from '../utils.js'

const CartContext = createContext(null)
const CART_KEY = 'cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || []
  } catch {
    return [] // localStorage da buzuq ma'lumot bo'lsa
  }
}

// Bir nechta kitobni BITTA so'rovda olish:  GET /api/books?limit=100&ids=3&ids=7&ids=12
// (har kitob uchun alohida so'rov yuborilsa: 30 ta kitob — 30 ta so'rov).
// limit=100 — standart sahifa 12 ta, savatchada esa ko'proq kitob bo'lishi mumkin.
// Qaytaradi: Map  id -> serverdagi kitob. Bazada yo'q (o'chirilgan) kitob Map da bo'lmaydi.
async function fetchBooks(ids) {
  if (ids.length === 0) return new Map()
  const params = new URLSearchParams({ limit: 100 })
  ids.forEach((id) => params.append('ids', id))
  const page = await api(`/books?${params}`)
  return new Map(page.items.map((book) => [book.id, book]))
}

export function CartProvider({ children }) {
  // useState(loadCart) — funksiya faqat BIRINCHI renderda chaqiriladi
  const [items, setItems] = useState(loadCart)

  // items o'zgargan har safar — localStorage ga yozamiz
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  function add(book, quantity = 1) {
    setItems((list) => {
      const existing = list.find((item) => item.id === book.id)
      const { id, title, author, price, cover_url, stock } = book
      if (existing) {
        // Ombordagidan ko'p qo'shib bo'lmaydi. Kitob sahifasidagi ma'lumot yangiroq —
        // narx va qoldiqni ham yangilab qo'yamiz.
        const qty = Math.min(existing.quantity + quantity, stock)
        return list.map((item) => (item.id === id ? { ...item, title, author, price, cover_url, stock, quantity: qty } : item))
      }
      return [...list, { id, title, author, price, cover_url, stock, quantity: Math.min(quantity, stock) }]
    })
  }

  // Savatchani serverdagi joriy holatga keltiradi va nima o'zgarganini
  // matnlar ro'yxati sifatida qaytaradi: ["\"Sarob\": narxi 70 000 → 75 000", ...]
  async function refresh() {
    const snapshot = items
    if (snapshot.length === 0) return []

    let fresh
    try {
      fresh = await fetchBooks(snapshot.map((item) => item.id))
    } catch (err) {
      return [`Savatchani tekshirib bo'lmadi: ${err.message}`] // savatcha o'zgarmay qoladi
    }

    const gone = new Set() // savatchadan olib tashlanadiganlar
    const notices = []

    snapshot.forEach((item) => {
      const book = fresh.get(item.id)
      if (!book) {
        // So'ragan edik, lekin javobda yo'q — demak kitob o'chirilgan
        gone.add(item.id)
        notices.push(`"${item.title}" endi sotuvda yo'q — savatchadan olib tashlandi`)
      } else if (book.stock === 0) {
        gone.add(item.id)
        notices.push(`"${book.title}" omborda qolmadi — savatchadan olib tashlandi`)
      } else {
        if (book.price !== item.price) {
          notices.push(`"${book.title}": narxi ${formatPrice(item.price)} → ${formatPrice(book.price)}`)
        }
        if (book.stock < item.quantity) {
          notices.push(`"${book.title}": omborda ${book.stock} dona qoldi — soni kamaytirildi`)
        }
      }
    })

    // Funksional yangilash: so'rov ketayotganda foydalanuvchi sonni o'zgartirgan yoki
    // yangi kitob qo'shgan bo'lishi mumkin — shuning uchun eski snapshot emas, joriy
    // ro'yxat olinadi. Javobda yo'q (yangi qo'shilgan) kitob o'zgarmay qoladi.
    setItems((list) =>
      list
        .filter((item) => !gone.has(item.id))
        .map((item) => {
          const book = fresh.get(item.id)
          if (!book) return item
          const { title, author, price, cover_url, stock } = book
          return { ...item, title, author, price, cover_url, stock, quantity: Math.min(item.quantity, stock) }
        }),
    )
    return notices
  }

  function setQuantity(id, quantity) {
    setItems((list) =>
      list.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item,
      ),
    )
  }

  function remove(id) {
    setItems((list) => list.filter((item) => item.id !== id))
  }

  function clear() {
    setItems([])
  }

  // Hosila (derived) qiymatlar — alohida state shart emas, har renderda hisoblanadi
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, add, setQuantity, remove, clear, refresh, count, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
@end

- **`ids=3&ids=7&ids=12`** — 9-darsda backend ga qo'shilgan `ids` filtri. 10 ta kitob uchun 10 ta emas, **bitta** so'rov ketadi.
- **`Map`** — "kalit → qiymat" lug'ati. `fresh.get(7)` 7-kitobni darhol topadi, har safar massivni boshidan qidirish shart emas.
- **Uch holat:** javobda kitob yo'q (o'chirilgan), qoldiq `0` (tugagan) yoki narx/qoldiq o'zgargan. Har biri uchun mijozga tushunarli matn yoziladi.
- **`Set`** — takrorlanmaydigan qiymatlar to'plami. `gone.has(id)` tez tekshiradi.
- **Funksional `setItems`** — so'rov ketayotgan paytda mijoz yangi kitob qo'shishi mumkin. `snapshot` emas, joriy `list` olinadi, shunda yangi qo'shilgan kitob yo'qolmaydi.
- Server javob bermasa, savatcha **o'zgarmaydi**: faqat ogohlantirish qaytariladi.

## 2-qadam: savatcha sahifasi

Sahifa to'rt qismdan iborat. Birinchisi — importlar va o'zgarishlarni ko'rsatuvchi kichik komponent:

@part frontend/src/pages/Cart.jsx 0

Bir faylda bir nechta komponent bo'lishi mumkin. `CartNotices` faqat shu sahifada kerak, shuning uchun alohida faylga chiqarilmadi. `notices` bo'sh bo'lsa, u `null` qaytaradi, ya'ni hech narsa chizmaydi.

### Sahifa ochilganda

@part frontend/src/pages/Cart.jsx 1

- **`checking`** — narxlar tekshirilayotgan paytda buyurtma tugmasi o'chiq. Mijoz eski narx bilan buyurtma bera olmaydi.
- **`location.state`** — boshqa sahifadan URL ga yozmasdan yuborilgan ma'lumot. 22-darsda "Yana buyurtma qilish" tugmasi shu orqali xabarlar yuboradi. Ko'rsatilgandan keyin `state` tozalanadi, aks holda `F5` bosilganda xabarlar yana chiqardi.
- **`ignore`** — 17-darsdagi kabi: javob kelguncha boshqa sahifaga o'tib ketilsa, natija e'tiborsiz qoldiriladi.
- Savatcha bo'sh bo'lsa, erta qaytish bilan boshqa ko'rinish chiqadi.

::: warn Hook lar tartibi
`useState` va `useEffect` lar `if (items.length === 0) return ...` dan **oldin** yozilgan. React hook larni har renderda bir xil tartibda chaqirilishini talab qiladi. Hook ni shart ichiga yoki erta qaytishdan keyin yozsangiz, "Rendered fewer hooks than expected" xatosi chiqadi.
:::

### Buyurtma berish

@part frontend/src/pages/Cart.jsx 2

- Serverga faqat `book_id` va `quantity` yuboriladi. Narxni server o'zi hisoblaydi.
- **`expected_total: total`** — "men shu summani ko'rdim". Server hisoblagan summa boshqa bo'lsa, buyurtma yozilmaydi.
- **Muvaffaqiyat:** savatcha tozalanadi, xabar chiqadi va "Buyurtmalarim" sahifasiga o'tiladi.
- **409** (narx o'zgargan yoki omborda yetmaydi): `refresh()` savatchani serverdagi holatga keltiradi, sariq qutida nima o'zgargani ko'rinadi. Tugmadagi summa ham yangilanadi, mijoz uni ko'rib, qayta bosadi.
- **422** (manzil yoki telefon xato): xatolar maydonlar ostida chiqadi.

### Ko'rinish

@part frontend/src/pages/Cart.jsx 3

- Soni o'zgartirilsa, `setQuantity` uni 1 va ombordagi qoldiq orasida ushlab turadi.
- Mehmon buyurtma bera olmaydi, unga "Kirish" tugmasi ko'rsatiladi. `?next=/cart` tufayli kirgandan keyin savatchaga qaytadi. Savatcha localStorage da, shuning uchun kirish paytida yo'qolmaydi.
- Tugma matni uch holatda: "Narxlar tekshirilmoqda...", "Yuborilmoqda..." va summa bilan "Buyurtma berish".

## 3-qadam: marshrut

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
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* Hamma uchun ochiq sahifalar */}
          <Route path="/" element={<Home />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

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

::: check Tekshiring
1. Tizimdan chiqing, 2–3 ta kitob qo'shing va **Savatcha** ni oching. Sonni o'zgartiring, bitta kitobni ✕ bilan olib tashlang. Jami summa darhol yangilanadi.
2. O'ng tomonda **Kirish** tugmasi bor. Kiring — savatchaga qaytasiz va savatcha joyida.
3. Manzil va telefonni bo'sh qoldirib yuboring — maydonlar ostida xatolar chiqadi.
4. To'g'ri ma'lumot bilan buyurtma bering. "Buyurtma #1 qabul qilindi!" xabari chiqadi va savatcha bo'shaydi. "Buyurtmalarim" sahifasini keyingi darsda yozamiz, hozircha 404 chiqadi. Kitob sahifasida ombordagi son kamayganini ko'ring.
:::

::: check 409 holatini sinash
1. Savatchaga "Ufq" kitobini qo'shing.
2. Swagger da ([/docs](http://127.0.0.1:8000/docs)) admin tokeni bilan shu kitob narxini o'zgartiring. Avval `GET /api/books/{book_id}` dan kitob ma'lumotlarini oling, keyin `PUT /api/books/{book_id}` ga hamma maydonlarni yuboring (`title`, `author`, `description`, `price`, `stock`, `category_id`), faqat `price` boshqacha bo'lsin. 26-darsda buni admin panelda bir bosishda qilasiz.
3. **Savatchani yangilamasdan** "Buyurtma berish" ni bosing. Qizil xabar "Narxlar o'zgargan", sariq qutida "narxi 70 000 so'm → ..." chiqadi va tugmadagi summa yangilanadi.
4. Tugmani yana bosing — endi buyurtma qabul qilinadi.
5. Narxni qaytarib qo'ying. Savatcha sahifasini qayta ochganingizda ham sariq quti o'zgarishni ko'rsatadi: bu safar `refresh()` sahifa ochilganda ishlaydi.
:::

@tree
