---
title: Buyurtmalarim: himoyalangan sahifa
module: Frontend
goal: Faqat tizimga kirganlar ko'radigan sahifa yasash, buyurtmalar tarixini ko'rsatish, bekor qilish va "Yana buyurtma qilish".
time: 45 daqiqa
---
"Buyurtmalarim" sahifasini faqat tizimga kirgan foydalanuvchi ko'rishi kerak. Mehmon `/orders` ga kirsa, uni kirish sahifasiga yuboramiz, kirgandan keyin esa yana shu sahifaga qaytaramiz.

## 1-qadam: sahifa qo'riqchisi

@file frontend/src/components/RequireAuth.jsx

- **`loading`** paytida hech qayerga yo'naltirilmaydi. Token tekshirilguncha "Yuklanmoqda..." chiqadi. Aks holda `F5` bosilganda tizimga kirgan foydalanuvchi ham bir lahza "mehmon" bo'lib, login sahifasiga otilib ketardi.
- **`useLocation()`** — joriy manzil. U `?next=` ga yoziladi, Login sahifasi esa kirgandan keyin shu manzilga qaytaradi (20-dars).
- **`encodeURIComponent`** — manzildagi `/` va `?` kabi belgilarni URL ichida xavfsiz yozish: `/orders` → `%2Forders`.
- **`admin` prop** — `<RequireAuth admin>` faqat admin uchun (25-dars).

::: warn Bu himoya emas, qulaylik
Brauzerdagi kodni istalgan odam o'zgartira oladi, `RequireAuth` ni ham. Haqiqiy himoya backend da: `get_current_user` va `require_admin` (6-dars). `RequireAuth` faqat foydalanuvchiga keraksiz sahifani ko'rsatmaydi. Ma'lumotni esa server baribir bermaydi.
:::

## 2-qadam: "Yana buyurtma qilish"

Eski buyurtmadagi kitoblarni bir bosishda savatchaga qo'shamiz. Lekin buyurtmadagi narx eskirgan bo'lishi mumkin, shuning uchun kitoblar serverdan **yangidan** olinadi. `CartContext.jsx` ga `reorder` funksiyasi qo'shiladi va bu uning yakuniy ko'rinishi:

@file frontend/src/context/CartContext.jsx

- **`item.book_id === null`** — kitob do'kondan o'chirilgan, buyurtmada faqat nomi va narxi qolgan (11-darsdagi nusxalash tufayli). Bunday kitob qo'shilmaydi.
- `fetchBooks` 21-darsda yozilgan edi, endi u ikkinchi marta ishlatilyapti.
- Har bir muammo uchun tushunarli matn yig'iladi. Savatcha sahifasi ularni sariq qutida ko'rsatadi.
- **`add(book, item.quantity)`** — narx va qoldiq **serverdagi** kitobdan olinadi. Ombordagidan ko'p qo'shilmaydi, chunki `add` buni o'zi cheklaydi.
- `refresh` dan farqli o'laroq, server javob bermasa `reorder` xato **otadi**. Uni sahifa ushlaydi va qizil xabar ko'rsatadi.

## 3-qadam: buyurtmalar sahifasi

@file frontend/src/pages/MyOrders.jsx

- **Bekor qilish** faqat `new` holatida ko'rinadi. Lekin server ham o'zi tekshiradi (11-dars). Admin shu orada holatni o'zgartirgan bo'lsa, server **409** qaytaradi va sahifa ro'yxatni qaytadan yuklaydi.
- **`setOrders((list) => list.map(...))`** — butun ro'yxatni qayta yuklamasdan, faqat o'zgargan buyurtma almashtiriladi.
- **`cancellingId`** — qaysi buyurtma hozir bekor qilinmoqda. Faqat o'sha tugma "Bekor qilinmoqda..." bo'lib o'chadi.
- **`window.confirm(...)`** — brauzerning "OK / Bekor qilish" oynasi. Qaytarib bo'lmaydigan amaldan oldin so'rash odat.
- **`navigate('/cart', { state: { notices } })`** — savatcha sahifasiga ma'lumot uzatish. U URL ga yozilmaydi. 21-darsda `Cart.jsx` uni `location.state` dan o'qishini yozgan edik.
- **`status-${order.status}`** — holatga qarab rang: `status-new`, `status-cancelled` va h.k. (`index.css`).

## 4-qadam: marshrut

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

`<RequireAuth><MyOrders /></RequireAuth>` — `MyOrders` qo'riqchiga `children` sifatida beriladi. Ruxsat bo'lsa, qo'riqchi uni chizadi.

::: check Tekshiring
1. Tizimdan chiqing va [/orders](http://localhost:5173/orders) ni oching. Manzil `/login?next=%2Forders` ga o'zgaradi. Kirgandan keyin "Buyurtmalarim" sahifasiga qaytasiz.
2. 21-darsda bergan buyurtmangiz ko'rinadi: sana, "Yangi" holati, kitoblar, manzil va jami summa.
3. **Bekor qilish** → tasdiqlang. Holat "Bekor qilindi" ga o'zgaradi va tugma yo'qoladi. Kitob sahifasida ombordagi son qaytganini ko'ring.
4. **🔁 Yana buyurtma qilish** ni bosing. Savatcha sahifasi ochiladi va kitoblar u yerda turadi.
5. Yangi buyurtma bering. Uni Swagger da admin tokeni bilan `PATCH /api/orders/{order_id}/status` orqali `processing` ga o'tkazing. Sahifani yangilang: endi bekor qilish tugmasi yo'q.
:::

@tree
