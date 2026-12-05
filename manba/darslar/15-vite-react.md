---
title: React loyihasi: Vite va birinchi sahifa
module: Frontend
goal: Vite bilan React loyihasini yaratish, proxy orqali backend ga ulanish va serverdan kelgan kitoblarni ekranga chiqarish.
time: 40 daqiqa
---
Backend tayyor, endi foydalanuvchi ko'radigan qismni quramiz. **React** — sahifani kichik bo'laklardan (**komponentlar**dan) yig'ish uchun kutubxona. **Vite** esa dasturchi uchun server: faylni saqlashingiz bilan brauzerdagi sahifa o'zi yangilanadi.

Bizning ilova **SPA** (Single Page Application) bo'ladi. Brauzer bitta `index.html` ni yuklaydi, keyin sahifalar orasida qayta yuklanmasdan o'tadi. Ma'lumotlarni esa JavaScript `fetch` orqali backend dan JSON ko'rinishida oladi.

```text
Brauzer ──► http://localhost:5173/          ──► Vite: index.html + React kodi
Brauzer ──► http://localhost:5173/api/books ──► Vite proxy ──► FastAPI :8000
```

## 1-qadam: `package.json`

`package.json` — Node loyihasining "pasporti": nomi, buyruqlari va kutubxonalari.

@run
cd D:\loyihalar\kitob-dokoni
New-Item -ItemType Directory -Force frontend
cd frontend
@end

@file frontend/package.json

- **`"type": "module"`** — `import ... from ...` sintaksisi ishlatiladi.
- **`scripts`** — `npm run dev` (dev-server), `npm run build` (yakuniy fayllar), `npm run preview` (build ni ko'rish).
- **`dependencies`** — ilovaning o'zi uchun: `react`, `react-dom` (brauzerga chizish) va `react-router` (sahifalar).
- **`devDependencies`** — faqat dasturlash paytida: `vite` va uning React plagini.
- **`^19.3.1`** — "19.x.x ning shu yoki yangiroq versiyasi". Katta versiya (19) o'zgarmaydi.

@run frontend
npm install
@end

`npm install` kutubxonalarni `node_modules` papkasiga yuklaydi va aniq versiyalarni `package-lock.json` ga yozadi. `node_modules` ni qo'lda o'zgartirmang va git ga qo'shmang (2-darsdagi `.gitignore` da bor). U istalgan payt `npm install` bilan qayta tiklanadi. `package-lock.json` esa saqlanadi: boshqa kompyuterda aynan shu versiyalar o'rnatiladi.

## 2-qadam: Vite sozlamalari

@file frontend/vite.config.js

**Proxy** eng muhim qism. Brauzer xavfsizlik uchun bir manzildagi sahifaga boshqa manzilga (`5173` → `8000`) so'rov yuborishni cheklaydi (CORS). Proxy tufayli brauzer faqat `localhost:5173` bilan gaplashadi, Vite esa `/api` va `/uploads` so'rovlarini FastAPI ga uzatadi. Shuning uchun backend da CORS sozlamadik.

## 3-qadam: `index.html`

@file frontend/index.html

Bo'sh `<div id="root">` va bitta skript. Sahifadagi hamma narsani React shu div ichiga chizadi.

## 4-qadam: uslublar

@file frontend/src/index.css

CSS bu kursning asosiy mavzusi emas, shuning uchun uslublar tayyor holda berilgan. Faylni to'liq nusxalab qo'ying. Keyingi darslarda `btn`, `card`, `alert`, `book-grid` kabi klasslarni ishlatamiz va ular shu faylda yozilgan.

Faylning boshidagi `:root { --primary: ... }` — **CSS o'zgaruvchilari**. Asosiy rangni bitta joyda o'zgartirsangiz, butun sayt rangi o'zgaradi.

## 5-qadam: backend bilan gaplashish

Har bir sahifada `fetch` ni qayta yozmaslik uchun bitta yordamchi funksiya yozamiz:

@file frontend/src/api.js

- **`async` / `await`** — `fetch` javobni darhol bermaydi, u **Promise** (keyinroq keladigan natija) qaytaradi. `await` natija kelguncha kutadi.
- **Token** — kirgandan keyin `localStorage` ga saqlanadi (20-dars). Bor bo'lsa, har so'rovga `Authorization` sarlavhasi qo'shiladi. Backend dagi `get_current_user` aynan shuni o'qiydi.
- **`ApiError`** — backend xatosini (`{"detail": "...", "fields": {...}}`, 5-dars, `errors.py`) JavaScript xatosiga aylantiradi. Sahifalar `err.message` ni xabar sifatida, `err.fields.email` ni maydon ostida ko'rsatadi.
- **`auth:unauthorized`** — token eskirgan bo'lsa (401), `api.js` butun ilovaga "signal" beradi. Uni 20-darsda `AuthContext` eshitadi.

## 6-qadam: React ni ishga tushirish

@code frontend/src/main.jsx
// =====================================================================
// main.jsx — React ILOVANING KIRISH NUQTASI
// ---------------------------------------------------------------------
// BrowserRouter — sahifalar (URL) orasida o'tish. Keyingi darslarda bu
// yerga boshqa "provider" lar ham qo'shiladi.
// =====================================================================
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
@end

- **`createRoot(...).render(...)`** — `App` komponentini `#root` ichiga chizadi.
- **`StrictMode`** — dasturlash paytida xatolarni topishga yordam beradi. Shu sababli `useEffect` dev rejimda **ikki marta** ishlaydi: Network oynasida bir xil so'rov ikki marta chiqsa, xavotir olmang.
- **`BrowserRouter`** — keyingi darsda sahifalar (marshrutlar) uchun kerak bo'ladi.

## 7-qadam: birinchi komponent

@code frontend/src/App.jsx
// =====================================================================
// App.jsx — hozircha bitta sahifa: serverdan 5 ta kitob olib ko'rsatamiz.
// Keyingi darsda bu fayl "sahifalar xaritasi" ga aylanadi.
// =====================================================================
import { useEffect, useState } from 'react'

import { api } from './api.js'

export default function App() {
  const [books, setBooks] = useState([]) // kitoblar ro'yxati (boshida bo'sh)
  const [error, setError] = useState('')

  // Komponent ekranga birinchi chiqqanda — BIR MARTA serverdan so'raymiz
  useEffect(() => {
    api('/books?limit=5')
      .then((page) => setBooks(page.items))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main className="container">
      <h1>📚 Kitob do'koni</h1>
      {error && <p className="alert alert-error">{error}</p>}
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <strong>{book.title}</strong> — {book.author}
          </li>
        ))}
      </ul>
    </main>
  )
}
@end

React ning asosiy tushunchalari shu kichik faylda bor:

- **Komponent** — JSX qaytaradigan oddiy funksiya. Nomi **katta harf** bilan boshlanadi: `App`, `BookCard`.
- **JSX** — JavaScript ichidagi HTML ga o'xshash yozuv. Farqlari: `class` o'rniga `className`, `{...}` ichida istalgan JavaScript ifodasi yoziladi.
- **`useState`** — komponent **xotirasi**. `setBooks(...)` chaqirilsa, React komponentni yangi qiymat bilan **qayta chizadi**. Oddiy o'zgaruvchini (`let books`) o'zgartirsangiz, ekran yangilanmaydi.
- **`useEffect(() => {...}, [])`** — chizilgandan **keyin** bajariladigan ish. Bo'sh massiv `[]` "faqat bir marta" degani. Serverdan ma'lumot olish odatda shu yerda bo'ladi.
- **`{error && <p>...</p>}`** — shartli ko'rsatish: `error` bo'sh bo'lsa, hech narsa chiqmaydi.
- **`books.map(...)`** — massivdagi har bir kitobdan `<li>` yasaydi. **`key`** React ga qaysi qator qaysi kitob ekanini aytadi, ro'yxat o'zgarganda u faqat kerakli qatorlarni yangilaydi.

## 8-qadam: ishga tushirish

Endi uchta oyna kerak: baza, backend va frontend.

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

::: check Tekshiring
1. [http://localhost:5173](http://localhost:5173) — "📚 Kitob do'koni" sarlavhasi va 5 ta kitob nomi chiqadi.
2. `F12` → **Network** → sahifani yangilang. `books?limit=5` so'rovi **200** bilan qaytgan. Manzil `localhost:5173/api/...`, ya'ni proxy ishlayapti.
3. `App.jsx` dagi sarlavhani o'zgartirib saqlang. Brauzer o'zi yangilanadi (HMR).
4. Backend oynasida `Ctrl + C` bosing va sahifani yangilang. Qizil quti chiqadi: proxy backend ga ulana olmaydi. Backend ni qayta ishga tushiring.
:::

::: error Xato chiqsa
- `npm : The term 'npm' is not recognized` — Node.js o'rnatilmagan yoki PowerShell ni o'rnatishdan keyin qayta ochmagansiz.
- `npm install` da `EBADENGINE` yoki `Unsupported engine` — Node.js eski. 22.22 yoki yangisini o'rnating.
- Sahifa oq va bo'sh — `F12` → **Console** dagi qizil xatoni o'qing. Ko'pincha import yo'lida xato bo'ladi (`./api.js` ni `./api` deb yozish va h.k.).
- `Port 5173 is in use` — boshqa Vite (masalan, tayyor loyiha) ishlab turibdi. Uni to'xtating.
:::

@tree
