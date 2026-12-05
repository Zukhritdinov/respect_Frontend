---
title: Savatcha va xabarlar: Context
module: Frontend
goal: Ilova bo'ylab umumiy holatni Context bilan tarqatish, savatchani localStorage da saqlash va qisqa xabarlar (toast) chiqarish.
time: 45 daqiqa
---
Savatcha bir nechta joyda kerak: kartochkadagi "Savatchaga" tugmasi unga kitob qo'shadi, menyudagi belgi kitoblar sonini ko'rsatadi, savatcha sahifasi esa ro'yxatni chiqaradi. Bu komponentlar daraxtning turli shoxlarida joylashgan.

Ma'lumotni props orqali har bir qavatdan pastga uzatish noqulay ("prop drilling"). **Context** bu muammoni hal qiladi: umumiy holat daraxtning tepasida (**Provider**) turadi va istalgan komponent uni to'g'ridan-to'g'ri oladi.

```text
<CartProvider>            ← savatcha shu yerda saqlanadi
  <App>
    <Navbar />            ← useCart() → count
    <Home>
      <BookCard />        ← useCart() → add
```

## 1-qadam: qisqa xabarlar (toast)

Avval kichikroq Context — ekran burchagida 3,5 soniya turadigan xabarlar:

@run frontend
New-Item -ItemType Directory -Force src\context
@end

@file frontend/src/context/ToastContext.jsx

Har bir Context faylida uchta qism bor:

1. **`createContext(null)`** — "quti" yaratiladi.
2. **`ToastProvider`** — qutiga qiymat (`show` funksiyasi) soladi va `children` ni (ichidagi hamma narsani) chizadi. Xabarlar ro'yxati ham shu yerda chiziladi.
3. **`useToast()`** — qutidan qiymatni oladigan qisqa funksiya (custom hook).

- **`setToasts((list) => [...list, yangi])`** — **funksional yangilash**. Yangi qiymat eskisiga bog'liq bo'lsa, doim shunday yozing. 3,5 soniyadan keyin ishlaydigan `setTimeout` ham eski ro'yxat bilan emas, **joriy** ro'yxat bilan ishlaydi.
- **`useCallback`** — `show` funksiyasi har renderda qayta yaratilmaydi. Bu 26-darsda kerak bo'ladi: u yerda `toast` `useEffect` ning bog'liqliklari ro'yxatida turadi.

## 2-qadam: savatcha

@code frontend/src/context/CartContext.jsx
// =====================================================================
// CartContext — SAVATCHA
// ---------------------------------------------------------------------
// Savatcha faqat brauzerda (localStorage) saqlanadi — login talab qilmaydi.
// Bazaga faqat "Buyurtma berish" bosilganda yoziladi (POST /api/orders).
//
//   const { items, add, setQuantity, remove, clear, count, total } = useCart()
// =====================================================================
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
const CART_KEY = 'cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || []
  } catch {
    return [] // localStorage da buzuq ma'lumot bo'lsa
  }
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
    <CartContext.Provider value={{ items, add, setQuantity, remove, clear, count, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
@end

- **localStorage** — brauzerdagi kichik "kalit → matn" ombori. Sahifa yopilsa ham saqlanib qoladi. Unga faqat matn yoziladi, shuning uchun massiv `JSON.stringify` bilan matnga aylantiriladi va `JSON.parse` bilan qaytariladi.
- **`useState(loadCart)`** — `useState(loadCart())` emas! Funksiyaning **o'zi** berilsa, React uni faqat birinchi renderda chaqiradi. Qavs bilan yozilsa, localStorage har renderda o'qilardi.
- **`useEffect(..., [items])`** — savatcha o'zgargan har safar u localStorage ga yoziladi.
- **O'zgarmaslik (immutability):** `list.push(...)` emas, `[...list, yangi]`; `item.quantity = 5` emas, `{ ...item, quantity: 5 }`. React o'zgarishni **yangi obyekt** kelganidan biladi. Eski massivni o'zgartirsangiz, ekran yangilanmaydi.
- Kitobning faqat kerakli maydonlari saqlanadi: tavsif, kategoriya va boshqalar savatchada kerak emas.
- **`count` va `total`** — state emas, `items` dan har renderda hisoblanadi. Bir xil ma'lumotni ikki joyda saqlash xatoga olib keladi: biri yangilanib, ikkinchisi unutilib qolishi mumkin.

## 3-qadam: provider larni ulash

@code frontend/src/main.jsx
// =====================================================================
// main.jsx — React ILOVANING KIRISH NUQTASI
// ---------------------------------------------------------------------
// Provider lar — ilova bo'ylab umumiy "holat" (state) tarqatuvchilar.
// Ular bir-birining ichiga o'raladi, eng ichkarida — App.
//   BrowserRouter  -> sahifalar (URL) orasida o'tish
//   ToastProvider  -> qisqa xabarlar ("Savatchaga qo'shildi")
//   CartProvider   -> savatcha
// =====================================================================
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
@end

`useCart()` faqat `CartProvider` **ichidagi** komponentlarda ishlaydi. Tashqarida u `null` qaytaradi va `const { add } = useCart()` xato beradi.

## 4-qadam: "Savatchaga" tugmasi

@file frontend/src/components/BookCard.jsx

`onClick={handleAdd}` — funksiyaning **o'zi** beriladi. `onClick={handleAdd()}` deb yozsangiz, funksiya bosilganda emas, chizish paytida darhol chaqirilardi.

## 5-qadam: menyudagi belgi

@code frontend/src/components/Navbar.jsx
// Yuqori menyu (keyingi darslarda savatcha va foydalanuvchi qismi qo'shiladi)
import { Link, NavLink } from 'react-router'

import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count } = useCart()

  return (
    <header className="navbar">
      <Link to="/" className="logo">📚 Kitob do'koni</Link>

      <nav className="nav-links">
        {/* NavLink — joriy sahifaga mos havolaga "active" klassini o'zi qo'yadi */}
        <NavLink to="/" end>Katalog</NavLink>
        <NavLink to="/cart">
          Savatcha {count > 0 && <span className="badge">{count}</span>}
        </NavLink>
      </nav>
    </header>
  )
}
@end

::: check Tekshiring
1. Kitob kartochkasida **Savatchaga** ni bosing. Pastki o'ng burchakda to'q rangli xabar chiqadi va 3,5 soniyadan keyin yo'qoladi. Menyudagi "Savatcha" yonida `1` belgisi paydo bo'ladi.
2. Shu kitobni yana bir necha marta qo'shing — son oshadi. "Kecha va kunduz" (omborda 2 ta) ni 5 marta bossangiz ham son 2 dan oshmaydi.
3. `F5` bosing — belgi saqlanib qoladi.
4. `F12` → **Application** → **Local Storage** → `http://localhost:5173` → `cart` kalitida savatcha JSON ko'rinishida turibdi.
5. "Savatcha" havolasi hozircha 404 ga olib boradi. Savatcha sahifasini 21-darsda yozamiz.
:::

::: tip Savatchani tozalash
Sinov paytida savatchani tozalash uchun **Console** da `localStorage.removeItem('cart')` ni bajaring va sahifani yangilang.
:::

@tree
