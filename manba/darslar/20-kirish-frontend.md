---
title: Kirish va ro'yxatdan o'tish: AuthContext
module: Frontend
goal: Foydalanuvchini Context da saqlash, tokenni localStorage ga yozish, kirish va ro'yxatdan o'tish formalarini server xatolari bilan yasash.
time: 50 daqiqa
---
5–6-darslarda backend token beradigan va uni tekshiradigan bo'ldi. Endi frontend tomonini yozamiz:

```text
1. Login formasi  ──POST /api/auth/login──►  { access_token, user }
2. Token → localStorage,  user → AuthContext
3. Keyingi so'rovlar: api.js tokenni "Authorization: Bearer ..." sarlavhasiga qo'shadi
4. F5 bosilsa: localStorage da token bor → GET /api/auth/me → user qayta tiklanadi
```

## 1-qadam: AuthContext

@file frontend/src/context/AuthContext.jsx

- **`loading`** — token bor bo'lsa, `/auth/me` javobi kelguncha `true`. Bu muhim: sahifa yangilanganda bir lahza `user === null` bo'ladi. `loading` bo'lmasa, himoyalangan sahifa foydalanuvchini "kirmagan" deb login sahifasiga otib yuborardi (22-dars).
- **Birinchi `useEffect`** — sahifa ochilganda token hali yaroqlimi, tekshiradi. Yaroqsiz bo'lsa (muddati o'tgan, parol o'zgargan), tokenni o'chiradi.
- **Ikkinchi `useEffect`** — `api.js` yuboradigan `auth:unauthorized` signalini eshitadi. Istalgan so'rov 401 qaytarsa, foydalanuvchi "chiqariladi". Tozalash funksiyasi (`removeEventListener`) komponent yo'qolganda eshitishni to'xtatadi.
- **`saveSession`** — login, ro'yxatdan o'tish va parol o'zgarishi bir xil javob qaytaradi (`TokenOut`, 5-dars). Shuning uchun ularni bitta funksiya saqlaydi.
- **`logout`** — JWT serverda saqlanmaydi, shuning uchun chiqish uchun brauzerdan o'chirish kifoya.
- `updateProfile`, `changePassword`, `logoutOthers` profil sahifasida (23-dars) ishlatiladi.

::: info Token localStorage da: xavfsizmi?
localStorage dagi tokenni sahifadagi istalgan JavaScript o'qiy oladi. Saytga begona skript kiritilsa (XSS), token o'g'irlanishi mumkin. React matnni avtomatik "zararsizlantiradi" (`{book.title}` ichidagi `<script>` oddiy matn bo'lib chiqadi), bu xavfni ancha kamaytiradi. Katta loyihalarda token ko'pincha `HttpOnly` cookie da saqlanadi. O'quv loyihasi uchun localStorage tushunarliroq.
:::

## 2-qadam: forma maydoni

Har bir formada "sarlavha + input + xato matni" takrorlanadi. Uni kichik komponentga chiqaramiz:

@file frontend/src/components/Field.jsx

**`children`** — komponent tegi ichiga yozilgan narsa:

```jsx
<Field label="Email" error={errors.email}>
  <input name="email" />          ← bu children
</Field>
```

`<label>` ichidagi input ga sarlavha bosilganda kursor o'zi o'tadi.

## 3-qadam: kirish sahifasi

@file frontend/src/pages/Login.jsx

- **`?next=/cart`** — kirgandan keyin qayerga qaytish kerakligi. Masalan, savatchadan "Kirish" bosilsa, foydalanuvchi kirgach yana savatchaga qaytadi.
- **`<Navigate to={next} replace />`** — allaqachon kirgan foydalanuvchi `/login` ga kelsa, darhol boshqa sahifaga yo'naltiriladi. `replace` — brauzer tarixida `/login` qolmaydi, "Orqaga" bosilganda unga qaytilmaydi.
- **`[e.target.name]: e.target.value`** — hisoblanadigan kalit. Input ning `name` atributi `form` dagi kalit bilan bir xil, shuning uchun bitta `handleChange` hamma input larga yetadi.
- **`event.preventDefault()`** — brauzer formani o'zi yubormasin va sahifani qayta yuklamasin.
- **`try / catch / finally`** — `finally` xato bo'lsa ham, bo'lmasa ham ishlaydi. `sending` doim `false` ga qaytadi va tugma qayta faollashadi.
- Tugma `disabled={sending}` — javob kelguncha ikki marta bosib bo'lmaydi.

## 4-qadam: ro'yxatdan o'tish sahifasi

@file frontend/src/pages/Register.jsx

- **Kim nimani tekshiradi?** Email formati, parol uzunligi va email bandligini **server** tekshiradi (5-dars). U `{"fields": {"email": "Bu email band"}}` qaytaradi va xato kerakli maydon ostida chiqadi. Frontend faqat serverga yuborilmaydigan narsani tekshiradi: parol takrori.
- **`noValidate`** — brauzerning inglizcha qalqib chiquvchi xabarlari o'chiriladi, o'rniga serverning o'zbekcha xabarlari ko'rsatiladi.
- **`const { full_name, email, password } = form`** — `password2` serverga yuborilmaydi.

## 5-qadam: provider

`AuthProvider` toast ichida, savatcha tashqarisida turadi:

@file frontend/src/main.jsx

## 6-qadam: menyu

@file frontend/src/components/Navbar.jsx

- **`user?.is_admin`** — mehmon uchun `user === null`, `?.` xatoning oldini oladi.
- **`useNavigate()`** — koddan sahifaga o'tish. Chiqishdan keyin katalogga qaytamiz.
- "Buyurtmalarim", profil va "Admin panel" havolalari hozircha 404 ga olib boradi. Ularni keyingi darslarda yozamiz.

## 7-qadam: marshrutlar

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
1. **Ro'yxatdan o'tish** ni bosing va hech narsa yozmasdan yuboring. Har bir maydon ostida serverning qizil xabari chiqadi.
2. Ikki xil parol yozing — "Parollar bir xil emas" (bu xabar serverga bormasdan chiqadi).
3. To'g'ri ma'lumot bilan ro'yxatdan o'ting. "Ro'yxatdan o'tdingiz, ..." xabari chiqadi, menyuda ismingiz va "Chiqish" tugmasi paydo bo'ladi.
4. `F5` bosing — siz tizimda qolasiz. **Application** → **Local Storage** da `token` kaliti bor.
5. **Chiqish** → yana **Kirish** dan noto'g'ri parol bilan kiring: "Email yoki parol noto'g'ri". To'g'ri parol bilan kiring.
6. Shu email bilan yana ro'yxatdan o'tishga urining — email ostida "Bu email band".
7. Admin bilan kiring (email va parol `backend\.env` faylida: `ADMIN_EMAIL`, `ADMIN_PASSWORD`). Menyuda "Admin panel" havolasi paydo bo'ladi.
:::

::: tip Token tarkibi
**Console** da `JSON.parse(atob(localStorage.getItem('token').split('.')[1]))` ni bajaring. Token ichidagi `sub` (foydalanuvchi id si) va `exp` (muddati) ko'rinadi. Token **shifrlanmagan**, faqat imzolangan: uni har kim o'qiy oladi, lekin o'zgartira olmaydi.
:::

@tree
