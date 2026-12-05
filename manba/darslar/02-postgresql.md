---
title: PostgreSQL: loyiha ichida alohida baza
module: Tayyorgarlik
goal: Loyiha papkasida o'z PostgreSQL serverimizni yaratish, ishga tushirish va unga ulanish.
time: 30 daqiqa
---
Har qanday do'kon ma'lumotlari biror joyda saqlanishi kerak. Bizda bu joy **PostgreSQL**. Bu darsda kod emas, tayyorgarlik bo'ladi: bazani yaratamiz va backend uchun sozlamalar faylini tayyorlaymiz.

## Nega "loyiha ichida alohida klaster"?

PostgreSQL o'rnatilganda odatda Windows **xizmati** (service) ham yaratiladi. U 5432-portda ishlaydi va boshqarish uchun administrator huquqi kerak. Biz unga tegmaymiz. Buning o'rniga:

- loyiha papkasida (`db\pgdata`) **o'z klasterimizni** yaratamiz. Klaster — bitta server boshqaradigan bazalar to'plami;
- uni **5433-portda** ishga tushiramiz;
- administrator huquqi kerak emas. Loyihani o'chirsangiz, baza ham o'chadi: tizimda hech qanday iz qolmaydi.

## Rollar: nega ikkita foydalanuvchi?

| Rol | Kim | Huquqi |
|---|---|---|
| `postgres` | superuser (bosh admin) | hamma narsa: bazalar yaratish, o'chirish |
| `kitob_app` | bizning ilova | faqat o'z bazasi (`kitob_dokoni`) ichida ishlaydi |

Ilova **superuser bilan ishlamaydi**. Kodda xato yoki SQL-injection bo'lsa ham, `kitob_app` boshqa bazalarga tega olmaydi. Bu "eng kam huquq" tamoyili.

## 1-qadam: papkalar va `.gitignore`

Avval loyiha tuzilmasini yaratamiz:

@run
cd D:\loyihalar\kitob-dokoni
New-Item -ItemType Directory -Force scripts, backend
@end

`.gitignore` faylida Git ga **qo'shilmaydigan** fayllar sanaladi: parollar, baza fayllari, kutubxonalar. Loyihani GitHub ga yuklasangiz, maxfiy ma'lumotlar tashqariga chiqib ketmaydi.

@file .gitignore

## 2-qadam: bazani yaratuvchi skript

Bu skript bir marta ishga tushiriladi va hamma ishni o'zi bajaradi: klaster yaratadi, serverni ishga tushiradi, rol va bazalarni yaratadi, tasodifiy parollarni `backend\.env` fayliga yozadi.

@file scripts/db-init.ps1

Asosiy qismlar:

- `New-Secret` — **kriptografik** tasodifiy satr. Parollar va JWT kaliti uchun oddiy `Get-Random` yaramaydi: uni taxmin qilish mumkin.
- `initdb ... --auth=scram-sha-256` — klaster yaratadi. Parol bilan kirish majburiy, parol esa xavfsiz usulda saqlanadi.
- `listen_addresses = 'localhost'` — bazaga faqat shu kompyuterdan ulanish mumkin, tarmoqdan emas.
- `Start-Process ... -WindowStyle Hidden` — `pg_ctl` ni yashirin oynada ishga tushiradi. To'g'ridan-to'g'ri chaqirilsa, PowerShell fon jarayoni tugashini kutib osilib qoladi.
- `CREATE DATABASE kitob_dokoni_test` — testlar uchun alohida baza. U 14-darsda kerak bo'ladi.
- `Write-Utf8File` — `.env` faylni **BOM siz** UTF-8 da yozadi. Python va PostgreSQL BOM belgisini yoqtirmaydi.

::: warn .ps1 fayllarda faqat lotin harflari
Windows PowerShell 5.1 BOM siz `.ps1` faylni eski kodirovkada o'qiydi. Shuning uchun skriptlarda faqat ASCII belgilar ishlatilgan: uzun tire (—), `ʻ` yoki kirill harflari yo'q. O'zingiz izoh qo'shsangiz ham, shu qoidaga amal qiling, aks holda skript g'alati xatolar beradi.
:::

## 3-qadam: ishga tushirish va to'xtatish skriptlari

Kompyuter qayta yoqilganda PostgreSQL o'zi ishga tushmaydi (biz uni xizmat qilib o'rnatmadik). Har safar shu skript bilan yoqasiz:

@file scripts/db-start.ps1

To'xtatish uchun. Ma'lumotlar o'chmaydi, `db\pgdata` da saqlanib qoladi:

@file scripts/db-stop.ps1

## 4-qadam: sozlamalar namunasi

`backend\.env` faylida maxfiy ma'lumotlar bo'ladi va u Git ga tushmaydi. Boshqa dasturchi loyihani olganda qaysi sozlamalar kerakligini bilishi uchun **namuna** yaratamiz. Unda haqiqiy parollar yo'q:

@file backend/.env.example

## 5-qadam: bazani yaratish

@run
cd D:\loyihalar\kitob-dokoni
.\scripts\db-init.ps1
@end

::: check Kutilgan natija
Ekranda `1/4` dan `4/4` gacha qadamlar va yashil **"Tayyor! PostgreSQL ishlayapti: 127.0.0.1:5433"** yozuvi chiqadi. Papkada yangi fayllar paydo bo'ladi:

- `db\pgdata\` — baza fayllari;
- `db\postgres-parol.txt` — superuser paroli;
- `backend\.env` — backend sozlamalari: baza manzili, JWT kaliti, admin paroli.
:::

::: error Xato chiqsa
- **"running scripts is disabled on this system"** — Windows skriptlarni bloklayapti. Sozlamani o'zgartirmasdan, faqat shu safar ruxsat berib ishga tushiring:
  `powershell -ExecutionPolicy Bypass -File .\scripts\db-init.ps1`
- **"PostgreSQL topilmadi"** — skriptdagi `$PgBin` qatoriga o'zingizdagi haqiqiy yo'lni yozing (uchala skriptda ham).
- **"pg_ctl start xato"** — 5433-port band bo'lishi mumkin (masalan, tayyor namuna loyiha ishlayapti). `db\postgres.log` faylini o'qing. Qayta urinishdan oldin `db` papkasini o'chiring: skript `db\pgdata` bor bo'lsa, hech narsa qilmaydi.
:::

## 6-qadam: bazaga ulanib ko'rish

`psql` — PostgreSQL ning buyruqlar qatori mijozi. Ilova roli bilan ulanib ko'ramiz. Parolni `.env` dan o'qiymiz, ekranga chiqarmaymiz:

@run
$env:PGPASSWORD = ((Get-Content backend\.env | Select-String '^DATABASE_URL=') -replace '.*kitob_app:([^@]+)@.*', '$1')
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' -h 127.0.0.1 -p 5433 -U kitob_app -d kitob_dokoni -c "SELECT current_user, current_database(), version();"
Remove-Item Env:PGPASSWORD
@end

::: check Kutilgan natija
Jadvalcha chiqadi: `kitob_app | kitob_dokoni | PostgreSQL 18...`. Demak baza ishlayapti va ilova roli unga ulana oladi.
:::

## `DATABASE_URL` tuzilishi

`backend\.env` faylini oching (u yerdagi parollarni hech kimga ko'rsatmang):

```ini
DATABASE_URL=postgresql+psycopg://kitob_app:PAROL@127.0.0.1:5433/kitob_dokoni
```

| Qism | Ma'nosi |
|---|---|
| `postgresql+psycopg` | baza turi + Python drayveri (psycopg 3) |
| `kitob_app:PAROL` | foydalanuvchi va parol |
| `127.0.0.1:5433` | server manzili va porti |
| `kitob_dokoni` | baza nomi |

Backend shu bitta satr orqali bazani topadi.

@tree

::: tip Har kuni
Kompyuterni qayta yoqqandan keyin ishni boshlashdan oldin: `.\scripts\db-start.ps1`. Ish tugagach, xohlasangiz: `.\scripts\db-stop.ps1`.
:::
