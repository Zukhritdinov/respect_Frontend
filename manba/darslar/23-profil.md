---
title: Profil: ism, parol va sessiyalar
module: Frontend
goal: Bir sahifani bir nechta mustaqil komponentga bo'lish, ismni va parolni o'zgartirish, boshqa qurilmalardan chiqish.
time: 35 daqiqa
---
6-darsda backend ga `PUT /api/auth/me`, `PUT /api/auth/me/password` va `POST /api/auth/logout-others` ni yozgan edik. 20-darsda `AuthContext` ga ularni chaqiradigan funksiyalarni ham qo'shdik. Endi ular uchun sahifa yasaymiz.

Sahifada uchta mustaqil karta bo'ladi. Har birining o'z state i, o'z formasi va o'z "Saqlash" tugmasi bor. Shuning uchun ularni alohida komponentlarga ajratamiz.

## 1-qadam: sahifa

@part frontend/src/pages/Profile.jsx 0

Asosiy `Profile` komponenti faqat kartalarni joylashtiradi.

**`key={user.full_name}`** — `key` faqat ro'yxatlar uchun emas. U o'zgarsa, React komponentni **noldan** yaratadi. Ism saqlangach, `ProfileForm` yangi ism bilan qayta yaratiladi va input dagi qiymat (`useState(user.full_name)`) ham yangilanadi.

## 2-qadam: shaxsiy ma'lumotlar

`Profile.jsx` ning **oxiriga**:

@part frontend/src/pages/Profile.jsx 1

- **`changed`** — ism o'zgarmagan bo'lsa, tugma o'chiq. Serverga keraksiz so'rov yuborilmaydi.
- `updateProfile` `AuthContext` dagi `user` ni ham yangilaydi, shuning uchun menyudagi ism darhol o'zgaradi.
- Email ni o'zgartirib bo'lmaydi (`disabled`). U foydalanuvchining "login"i.

## 3-qadam: parolni o'zgartirish

@part frontend/src/pages/Profile.jsx 2

- Joriy parol xato bo'lsa, server **400** qaytaradi (401 emas). 401 `api.js` da "sessiya tugadi" deb tushuniladi va foydalanuvchini tizimdan chiqarib yuborardi (6-dars).
- Parol o'zgargach server **barcha** eski tokenlarni bekor qiladi va shu qurilma uchun yangi token beradi. `changePassword` uni saqlaydi, shuning uchun siz tizimda qolasiz.
- Muvaffaqiyatdan keyin forma tozalanadi: `setForm(EMPTY)`.

## 4-qadam: sessiyalar

@part frontend/src/pages/Profile.jsx 3

Tugma `token_version` ni oshiradi (6-dars). Boshqa qurilmalardagi tokenlar yaroqsiz bo'ladi, bu qurilma esa yangi token oladi. Parol o'zgarmaydi.

## 5-qadam: marshrut

@code frontend/src/App.jsx
// =====================================================================
// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)
// ---------------------------------------------------------------------
// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.
// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).
// =====================================================================
import { Link, Route, Routes } from 'react-router'

import Navbar from './components/Navbar.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import BookDetail from './pages/BookDetail.jsx'
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import MyOrders from './pages/MyOrders.jsx'
import Profile from './pages/Profile.jsx'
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

          {/* Faqat tizimga kirganlar */}
          <Route path="/orders" element={<RequireAuth><MyOrders /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />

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
1. Menyudagi ismingizni (👤) bosing — profil sahifasi ochiladi.
2. Ismni o'zgartirib **Saqlash** ni bosing. Menyudagi ism ham darhol o'zgaradi. Ism o'zgarmasa, tugma o'chiq turadi.
3. Boshqa brauzerda yoki yashirin (incognito) oynada shu foydalanuvchi bilan kiring. Asosiy oynada parolni o'zgartiring. Ikkinchi oynada sahifani yangilang: u tizimdan chiqib qolgan. Asosiy oynada esa siz tizimdasiz.
4. Joriy parolni xato yozing — maydon ostida "Parol noto'g'ri" chiqadi va siz tizimdan chiqmaysiz.
5. Yana ikkinchi oynada kiring va asosiy oynada **Boshqa qurilmalardan chiqish** ni bosing. Natija 3-banddagi kabi bo'ladi, lekin parol o'zgarmaydi.
:::

@tree
