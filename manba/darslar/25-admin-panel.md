---
title: Admin panel: statistika, kategoriyalar, foydalanuvchilar
module: Frontend
goal: Ichki (nested) marshrutlar bilan admin panel qobig'ini yasash, statistika, kategoriyalar CRUD va foydalanuvchilar sahifalarini yozish.
time: 50 daqiqa
---
Admin panelda chap tomonda doim menyu turadi, o'ng tomonda esa tanlangan bo'lim almashadi. Buning uchun React Router da **ichki marshrutlar** (nested routes) bor:

```text
/admin             → AdminLayout + AdminDashboard
/admin/categories  → AdminLayout + AdminCategories
/admin/users       → AdminLayout + AdminUsers
```

`AdminLayout` bir marta chiziladi, ichidagi `<Outlet />` o'rniga esa manzilga mos sahifa qo'yiladi.

## 1-qadam: panel qobig'i

@run frontend
New-Item -ItemType Directory -Force src\pages\admin
@end

@file frontend/src/pages/admin/AdminLayout.jsx

- **`<Outlet />`** — "ichki sahifa shu yerda chiqadi" degan joy.
- **`end`** — "Statistika" faqat aynan `/admin` da faol bo'ladi. Usiz `/admin/books` da ham faol ko'rinardi.

## 2-qadam: statistika

@file frontend/src/pages/admin/AdminDashboard.jsx

- Ma'lumot 13-darsdagi `GET /api/admin/stats` dan keladi.
- **`cards` massivi** — beshta bir xil ko'rinishli karta uchun beshta JSX bloki yozish o'rniga, ma'lumot massivga yig'ilib, `map` bilan chiziladi. Yangi karta qo'shish uchun massivga bitta qator qo'shish kifoya.
- `link` bor kartalar havola (`Link`), yo'qlari oddiy `div` bo'ladi. `accent` — yangi buyurtmalar bo'lsa, karta ajralib turadi.

## 3-qadam: kategoriyalar

@file frontend/src/pages/admin/AdminCategories.jsx

- **Bitta forma ikki ish qiladi:** `editingId === null` bo'lsa — qo'shish (`POST`), aks holda — tahrirlash (`PUT`). "Tahrirlash" bosilganda nom formaga ko'chiriladi.
- **`err.fields.name || err.message`** — "Bu nom band" kabi maydon xatosi bo'lsa o'sha, bo'lmasa umumiy xabar.
- O'chirishdan oldin ogohlantirish: kategoriyada kitoblar bo'lsa, ular **kategoriyasiz** qolishi aytiladi (8-darsdagi `ondelete="SET NULL"`).
- **`eslint-disable-line`** izohi — kod tekshiruvchi vositaga "bu bog'liqlik ataylab yozilmadi" degan belgi. Bizda ESLint o'rnatilmagan, izoh hech narsaga ta'sir qilmaydi.

## 4-qadam: foydalanuvchilar

@file frontend/src/pages/admin/AdminUsers.jsx

Faqat ko'rish uchun jadval. `order_count` 13-darsda `LEFT JOIN` + `GROUP BY` bilan hisoblangan edi.

## 5-qadam: marshrutlar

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
import AdminCategories from './pages/admin/AdminCategories.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminLayout from './pages/admin/AdminLayout.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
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

          {/* Faqat admin. Ichki (nested) marshrutlar AdminLayout dagi <Outlet /> o'rnida chiqadi */}
          <Route path="/admin" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>
            <Route index element={<AdminDashboard />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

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

- Ichki `Route` lar ota `Route` ning **ichiga** yoziladi. Ularning `path` i nisbiy: `"categories"` → `/admin/categories`.
- **`index`** — ota manzilning o'zi (`/admin`) ochilganda chiqadigan sahifa.
- **`<RequireAuth admin>`** butun guruhni bitta joyda qo'riqlaydi. Har bir ichki sahifaga alohida yozish shart emas, xuddi 13-darsdagi `APIRouter(dependencies=[...])` kabi.

::: check Tekshiring
1. Oddiy foydalanuvchi bilan [/admin](http://localhost:5173/admin) ni oching — "⛔ Ruxsat yo'q". Tizimdan chiqqan bo'lsangiz — kirish sahifasi.
2. Admin bilan kiring va menyudagi **Admin panel** ni bosing. Statistika kartalari va "Tugayotgan kitoblar" jadvali chiqadi.
3. **Kategoriyalar:** "Psixologiya" ni qo'shing. Xuddi shu nomni yana qo'shing — "band" xatosi chiqadi. Nomini tahrirlang, keyin o'chiring.
4. **Foydalanuvchilar:** ro'yxatda siz ro'yxatdan o'tkazgan foydalanuvchilar va ularning buyurtmalari soni bor.
5. "Kitoblar" va "Buyurtmalar" bo'limlari hozircha 404 ko'rsatadi. Ularni keyingi darsda yozamiz.
:::

@tree
