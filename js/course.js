// Avtomatik yaratilgan fayl (manba/build.py). Qo'lda o'zgartirmang.
window.COURSE = {
 "title": "Kitob do'koni: React + FastAPI + PostgreSQL",
 "lessons": [
  {
   "n": 1,
   "slug": "01-kirish",
   "title": "Kirish: nima quramiz va nimalar kerak",
   "module": "Tayyorgarlik",
   "goal": "Loyihaning umumiy tuzilishini tushunish va kompyuterni ishga tayyorlash.",
   "time": "20 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Bu kursda noldan <strong>onlayn kitob do'koni</strong> quramiz. Bu katalog, savatcha, buyurtmalar, sharhlar va admin paneli bor haqiqiy veb-ilova. Har bir darsda loyihaga bitta yangi qism qo'shiladi va dars oxirida hammasi ishlab turadi.</p>\n<h2>Nima quramiz?</h2>\n<p>Kurs oxirida sizda quyidagilar bo'ladi:</p>\n<ul><li><strong>Katalog</strong>: kitoblar ro'yxati, qidiruv, kategoriya bo'yicha filtr, saralash va sahifalash.</li><li><strong>Kitob sahifasi</strong>: tavsif, narx, ombordagi soni, yulduzcha bilan baho va sharhlar.</li><li><strong>Ro'yxatdan o'tish va kirish</strong>: parol bcrypt bilan xeshlanadi, kirish JWT token bilan.</li><li><strong>Savatcha va buyurtma</strong>: savatcha brauzerda saqlanadi. Buyurtma berilganda ombor bazada <strong>tranzaksiya</strong> bilan kamayadi.</li><li><strong>Buyurtmalarim</strong>: buyurtmalar tarixi, bekor qilish va \"Yana buyurtma qilish\".</li><li><strong>Profil</strong>: ismni va parolni o'zgartirish, boshqa qurilmalardan chiqish.</li><li><strong>Admin panel</strong>: statistika, kitoblar (muqova rasmini yuklash bilan), kategoriyalar, buyurtmalar va foydalanuvchilar.</li><li><strong>Avtomatik testlar</strong>: backend uchun 139 ta pytest testi.</li></ul>\n<h2>Qanday ishlaydi: uch qism</h2>\n<pre class=\"snippet\"><code data-lang=\"text\"> BRAUZER                     BACKEND                       BAZA\n┌──────────────┐   HTTP    ┌──────────────────┐   SQL    ┌──────────────┐\n│ React        │ ───────►  │ FastAPI (Python) │ ───────► │ PostgreSQL   │\n│ localhost:   │   JSON    │ 127.0.0.1:8000   │          │ 127.0.0.1:   │\n│ 5173         │ ◄───────  │ /api/...         │ ◄─────── │ 5433         │\n└──────────────┘           └──────────────────┘          └──────────────┘\n  sahifalar, tugmalar        tekshiradi, hisoblaydi,       ma'lumotlar\n  savatcha (localStorage)    ruxsatni nazorat qiladi       saqlanadi</code></pre>\n<ol><li><strong>Frontend (React)</strong> — foydalanuvchi ko'radigan qism. U faqat ma'lumotni ko'rsatadi va so'rov yuboradi. Unga <strong>ishonib bo'lmaydi</strong>: brauzerdagi kodni istalgan odam o'zgartira oladi.</li><li><strong>Backend (FastAPI)</strong> — \"miya\". U har bir so'rovni tekshiradi: kim yubordi, ruxsati bormi, ma'lumot to'g'rimi. Narxni ham o'zi hisoblaydi.</li><li><strong>Baza (PostgreSQL)</strong> — ma'lumotlar omborxonasi: foydalanuvchilar, kitoblar, buyurtmalar.</li></ol>\n<p>Ular <strong>JSON</strong> orqali gaplashadi. Masalan, React <code>GET /api/books</code> so'raydi, FastAPI bazadan kitoblarni olib <code>{\"items\": [...], \"total\": 12}</code> qaytaradi.</p>\n<h2>Texnologiyalar</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Qism</th><th>Texnologiya</th><th>Nima uchun</th></tr></thead><tbody><tr><td>Baza</td><td>PostgreSQL 18</td><td>Ishonchli, tranzaksiyalar, <code>FOR UPDATE</code> qulflari</td></tr><tr><td>Backend</td><td>Python + FastAPI</td><td>Tez yoziladi, ma'lumotni avtomatik tekshiradi, Swagger hujjati tayyor</td></tr><tr><td>ORM</td><td>SQLAlchemy 2</td><td>Jadvallar bilan Python klasslari orqali ishlash</td></tr><tr><td>Tekshirish</td><td>Pydantic</td><td>Kelgan JSON ni sxema bo'yicha tekshirish</td></tr><tr><td>Kirish</td><td>JWT + bcrypt</td><td>Serverda sessiya saqlamasdan foydalanuvchini tanish</td></tr><tr><td>Frontend</td><td>React 19 + Vite</td><td>Komponentlar, tez dev-server</td></tr><tr><td>Marshrutlar</td><td>React Router</td><td>Sahifalar orasida qayta yuklamasdan o'tish</td></tr><tr><td>Testlar</td><td>pytest</td><td>Backend ni avtomatik tekshirish</td></tr></tbody></table></div>\n<h2>Kompyuterga nimalar kerak</h2>\n<p>Quyidagilarni o'rnating (o'rnatilgan bo'lsa, versiyasini tekshiring):</p>\n<ol><li><strong>Python 3.12 yoki yangisi</strong> — <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noopener\">python.org</a>. O'rnatishda <strong>\"Add python.exe to PATH\"</strong> belgisini qo'ying.</li><li><strong>Node.js 22.22 yoki yangisi</strong> — <a href=\"https://nodejs.org/\" target=\"_blank\" rel=\"noopener\">nodejs.org</a>. React Router 8 eskiroq versiyada ishlamaydi.</li><li><strong>PostgreSQL 18</strong> — <a href=\"https://www.postgresql.org/download/windows/\" target=\"_blank\" rel=\"noopener\">postgresql.org</a>. Bizga uning <strong>dasturlari</strong> kerak (<code>initdb</code>, <code>pg_ctl</code>, <code>psql</code>). Bazani o'zimiz loyiha ichida alohida yaratamiz, tizimdagi PostgreSQL xizmatiga tegmaymiz.</li><li><strong>Kod muharriri</strong> — masalan, <a href=\"https://code.visualstudio.com/\" target=\"_blank\" rel=\"noopener\">VS Code</a>.</li></ol>\n<p>Tekshirish uchun yangi PowerShell oynasini oching:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "python --version\nnode --version\nnpm --version\n& 'C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe' --version"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><p><code>Python 3.12</code> yoki yangiroq, <code>v22.22</code> yoki yangiroq, npm versiyasi va <code>psql (PostgreSQL) 18.x</code> chiqishi kerak. Kurs Python 3.14 va Node 22.22 da sinab ko'rilgan.</p></div>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>python</code> topilmasa: Python ni qayta o'rnating va \"Add to PATH\" belgisini qo'ying, keyin PowerShell ni qayta oching.</li><li><code>psql.exe</code> topilmasa: PostgreSQL boshqa papkaga yoki boshqa versiyada o'rnatilgan. Haqiqiy yo'lni toping (masalan, <code>C:\\Program Files\\PostgreSQL\\17\\bin</code>). Keyingi darsda skriptlardagi <code>$PgBin</code> qatorini shunga o'zgartirasiz.</li></ul></div>\n<h2>Loyiha papkasi</h2>\n<p>Loyiha uchun papka yarating. Kursda <code>D:\\loyihalar\\kitob-dokoni</code> ishlatiladi, siz istalgan joyni tanlashingiz mumkin:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "New-Item -ItemType Directory -Force D:\\loyihalar\\kitob-dokoni\ncd D:\\loyihalar\\kitob-dokoni\ncode ."
    },
    {
     "type": "html",
     "html": "<p><code>code .</code> papkani VS Code da ochadi. VS Code o'rnatilmagan bo'lsa, bu qatorni o'tkazib yuboring.</p>\n<div class=\"callout callout-warn\"><div class=\"callout-title\">Tayyor namuna loyiha bilan to'qnashmaslik</div><p>Kompyuteringizda tayyor loyiha (masalan, <code>D:\\Katta quvatli\\kitob-dokoni</code>) ishlab turgan bo'lsa, u ham 5433, 8000 va 5173-portlarni egallaydi. Kurs davomida o'sha loyihaning serverlarini to'xtatib qo'ying. Uning bazasini o'sha papkada <code>.\\scripts\\db-stop.ps1</code> bilan to'xtatasiz. Ikki loyiha bir vaqtda bir xil portda ishlay olmaydi.</p>\n<p>Tayyor loyihaning o'zi esa juda foydali: biror narsa ishlamasa, o'z faylingizni u bilan solishtiring.</p></div>\n<h2>Kursdan qanday foydalanish</h2>\n<ul><li>Har bir kod blokining tepasida <strong>fayl yo'li</strong> va belgi bor:<ul><li><code>Yangi fayl</code> — shu nom bilan yangi fayl yarating;</li><li><code>Faylni almashtiring</code> — mavjud faylning butun matnini yangisiga almashtiring. <strong>Yashil</strong> qatorlar yangi yoki o'zgargan;</li><li><code>Faylga qo'shing</code> — kod faylning bir qismi, qayerga qo'shish kerakligi yozilgan.</li></ul></li><li><strong>Nusxa olish</strong> tugmasi kodni xotiraga oladi. Lekin kodni bir marta qo'lda yozib chiqish ham juda foydali: shunda har bir qatorni o'qib chiqasiz.</li><li>Kod ichidagi izohlar (<code>#</code> va <code>//</code> bilan boshlanadigan qatorlar) darsning bir qismi, ularni ham o'qing.</li><li><strong>Tekshiring</strong> qutisida dars oxirida nima ishlashi kerakligi yozilgan. Ishlamasa, <strong>Xato chiqsa</strong> qutisiga qarang.</li><li>Darsni tugatgach, pastdagi <strong>\"Darsni tugatdim\"</strong> tugmasini bosing. Chapdagi ro'yxatda belgi paydo bo'ladi.</li></ul>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Kurs tartibi</div><ol><li><strong>Tayyorgarlik</strong> (1–2-darslar): papka va PostgreSQL bazasi.</li><li><strong>Backend</strong> (3–13-darslar): FastAPI, jadvallar, auth, kitoblar, buyurtmalar, sharhlar, admin.</li><li><strong>Testlar</strong> (14-dars): backend ni avtomatik tekshirish.</li><li><strong>Frontend</strong> (15–26-darslar): React ilova — katalog, savatcha, kirish, buyurtmalar, profil, sharhlar, admin panel.</li><li><strong>Yakun</strong> (27-dars): build, har kuni ishga tushirish va mashqlar.</li></ol>\n<p>Backend ni avval to'liq quramiz: frontend yozilayotganda barcha API tayyor bo'ladi va ularni Swagger da sinab ko'rgan bo'lasiz.</p></div>"
    }
   ],
   "files": []
  },
  {
   "n": 2,
   "slug": "02-postgresql",
   "title": "PostgreSQL: loyiha ichida alohida baza",
   "module": "Tayyorgarlik",
   "goal": "Loyiha papkasida o'z PostgreSQL serverimizni yaratish, ishga tushirish va unga ulanish.",
   "time": "30 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Har qanday do'kon ma'lumotlari biror joyda saqlanishi kerak. Bizda bu joy <strong>PostgreSQL</strong>. Bu darsda kod emas, tayyorgarlik bo'ladi: bazani yaratamiz va backend uchun sozlamalar faylini tayyorlaymiz.</p>\n<h2>Nega \"loyiha ichida alohida klaster\"?</h2>\n<p>PostgreSQL o'rnatilganda odatda Windows <strong>xizmati</strong> (service) ham yaratiladi. U 5432-portda ishlaydi va boshqarish uchun administrator huquqi kerak. Biz unga tegmaymiz. Buning o'rniga:</p>\n<ul><li>loyiha papkasida (<code>db\\pgdata</code>) <strong>o'z klasterimizni</strong> yaratamiz. Klaster — bitta server boshqaradigan bazalar to'plami;</li><li>uni <strong>5433-portda</strong> ishga tushiramiz;</li><li>administrator huquqi kerak emas. Loyihani o'chirsangiz, baza ham o'chadi: tizimda hech qanday iz qolmaydi.</li></ul>\n<h2>Rollar: nega ikkita foydalanuvchi?</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Rol</th><th>Kim</th><th>Huquqi</th></tr></thead><tbody><tr><td><code>postgres</code></td><td>superuser (bosh admin)</td><td>hamma narsa: bazalar yaratish, o'chirish</td></tr><tr><td><code>kitob_app</code></td><td>bizning ilova</td><td>faqat o'z bazasi (<code>kitob_dokoni</code>) ichida ishlaydi</td></tr></tbody></table></div>\n<p>Ilova <strong>superuser bilan ishlamaydi</strong>. Kodda xato yoki SQL-injection bo'lsa ham, <code>kitob_app</code> boshqa bazalarga tega olmaydi. Bu \"eng kam huquq\" tamoyili.</p>\n<h2>1-qadam: papkalar va <code>.gitignore</code></h2>\n<p>Avval loyiha tuzilmasini yaratamiz:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\nNew-Item -ItemType Directory -Force scripts, backend"
    },
    {
     "type": "html",
     "html": "<p><code>.gitignore</code> faylida Git ga <strong>qo'shilmaydigan</strong> fayllar sanaladi: parollar, baza fayllari, kutubxonalar. Loyihani GitHub ga yuklasangiz, maxfiy ma'lumotlar tashqariga chiqib ketmaydi.</p>"
    },
    {
     "type": "code",
     "path": ".gitignore",
     "lang": "ini",
     "code": "# --- Maxfiy sozlamalar va parollar ---\nbackend/.env\ndb/postgres-parol.txt\n\n# --- PostgreSQL klasteri (ma'lumotlar) va log ---\ndb/pgdata/\ndb/*.log\n\n# --- Yuklangan muqova rasmlari ---\nbackend/uploads/\n\n# --- Python ---\nbackend/.venv/\n__pycache__/\n*.pyc\n.pytest_cache/\n\n# --- Node / React ---\nfrontend/node_modules/\nfrontend/dist/",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>2-qadam: bazani yaratuvchi skript</h2>\n<p>Bu skript bir marta ishga tushiriladi va hamma ishni o'zi bajaradi: klaster yaratadi, serverni ishga tushiradi, rol va bazalarni yaratadi, tasodifiy parollarni <code>backend\\.env</code> fayliga yozadi.</p>"
    },
    {
     "type": "code",
     "path": "scripts/db-init.ps1",
     "lang": "powershell",
     "code": "# =====================================================================\n# scripts/db-init.ps1 - LOYIHA UCHUN ALOHIDA POSTGRESQL BAZASINI YARATISH\n# ---------------------------------------------------------------------\n# Faqat BIR MARTA ishga tushiriladi (kitob-dokoni papkasida turib):\n#     .\\scripts\\db-init.ps1\n#\n# Nima qiladi:\n#   1) O'rnatilgan PostgreSQL dasturi yordamida loyiha ichida (db\\pgdata)\n#      alohida \"klaster\" yaratadi. Tizimdagi PostgreSQL xizmatiga TEGMAYDI,\n#      administrator huquqi ham kerak emas.\n#   2) Uni 5433-portda ishga tushiradi (5432 tizim xizmatiga qoldiriladi).\n#   3) Ilova uchun alohida foydalanuvchi (kitob_app) va baza (kitob_dokoni)\n#      yaratadi. Ilova superuser bilan emas, shu cheklangan rol bilan ishlaydi.\n#      Yana pytest testlari uchun alohida kitob_dokoni_test bazasi yaratiladi.\n#   4) Tasodifiy parollar yaratib, backend\\.env fayliga yozadi.\n# =====================================================================\n\n$ErrorActionPreference = 'Stop'\n\n# PostgreSQL boshqa joyga/versiyada o'rnatilgan bo'lsa - shu qatorni o'zgartiring\n$PgBin   = 'C:\\Program Files\\PostgreSQL\\18\\bin'\n$Port    = 5433\n$Root    = Split-Path $PSScriptRoot -Parent          # kitob-dokoni papkasi\n$DbDir   = Join-Path $Root 'db'\n$DataDir = Join-Path $DbDir 'pgdata'\n$LogFile = Join-Path $DbDir 'postgres.log'\n$EnvFile = Join-Path $Root 'backend\\.env'\n\nif (-not (Test-Path \"$PgBin\\initdb.exe\")) {\n    throw \"PostgreSQL topilmadi: $PgBin. Skriptdagi `$PgBin qatorini to'g'rilang.\"\n}\nif (Test-Path $DataDir) {\n    Write-Host \"Baza allaqachon yaratilgan: $DataDir\" -ForegroundColor Yellow\n    Write-Host \"Ishga tushirish uchun: .\\scripts\\db-start.ps1\"\n    exit 0\n}\n\n# Kriptografik tasodifiy satr (hex) - parol va maxfiy kalitlar uchun\nfunction New-Secret([int]$Bytes = 24) {\n    $buffer = New-Object byte[] $Bytes\n    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($buffer)\n    -join ($buffer | ForEach-Object { $_.ToString('x2') })\n}\n\n# Fayl yozish: UTF-8, BOM siz (python-dotenv va PostgreSQL BOM ni yoqtirmaydi)\nfunction Write-Utf8File([string]$Path, [string]$Text) {\n    [System.IO.File]::WriteAllText($Path, $Text, (New-Object System.Text.UTF8Encoding($false)))\n}\n\n$SuperPassword = New-Secret        # postgres (superuser) paroli\n$AppPassword   = New-Secret        # kitob_app (ilova) paroli\n$AdminPassword = New-Secret 6      # saytdagi admin akkaunt paroli (12 belgi)\n$SecretKey     = New-Secret 32     # JWT imzolash kaliti\n\nNew-Item -ItemType Directory -Force $DbDir | Out-Null\n\n# ---------------------------------------------------------------\n# 1) initdb - yangi klaster (bazalar to'plami) yaratish\n# ---------------------------------------------------------------\nWrite-Host \"1/4  Klaster yaratilmoqda: $DataDir\" -ForegroundColor Cyan\n$pwFile = Join-Path $DbDir 'tmp-pw.txt'\nWrite-Utf8File $pwFile $SuperPassword\ntry {\n    & \"$PgBin\\initdb.exe\" -D $DataDir -U postgres --pwfile=$pwFile `\n        --auth=scram-sha-256 -E UTF8 --locale=C `\n        --locale-provider=builtin --builtin-locale=C.UTF-8 | Out-Null\n    if ($LASTEXITCODE -ne 0) { throw \"initdb xato bilan tugadi\" }\n} finally {\n    Remove-Item $pwFile -ErrorAction SilentlyContinue\n}\n\n# Port va faqat lokal ulanishlar (tashqi tarmoqdan kirib bo'lmaydi)\nAdd-Content (Join-Path $DataDir 'postgresql.conf') \"`n# kitob-dokoni sozlamalari`nport = $Port`nlisten_addresses = 'localhost'`n\"\n\n# ---------------------------------------------------------------\n# 2) Serverni ishga tushirish\n# ---------------------------------------------------------------\nWrite-Host \"2/4  PostgreSQL $Port-portda ishga tushirilmoqda\" -ForegroundColor Cyan\n# pg_ctl ni alohida yashirin oynada ishga tushiramiz. Agar uni to'g'ridan-to'g'ri\n# chaqirsak, PowerShell fon jarayoni (postgres) yopilishini kutib, osilib qoladi.\n$proc = Start-Process -FilePath \"$PgBin\\pg_ctl.exe\" -WindowStyle Hidden -PassThru `\n    -ArgumentList @('-D', \"`\"$DataDir`\"\", '-l', \"`\"$LogFile`\"\", '-w', 'start')\n$null = $proc.Handle   # PowerShell 5.1 da ExitCode ni to'g'ri olish uchun kerak\n$proc.WaitForExit()\nif ($proc.ExitCode -ne 0) { throw \"pg_ctl start xato. Logni ko'ring: $LogFile\" }\n\n# ---------------------------------------------------------------\n# 3) Ilova uchun rol va baza\n# ---------------------------------------------------------------\nWrite-Host \"3/4  kitob_app roli, kitob_dokoni va kitob_dokoni_test bazalari yaratilmoqda\" -ForegroundColor Cyan\n$env:PGPASSWORD = $SuperPassword\ntry {\n    # kitob_dokoni_test - pytest uchun alohida baza (testlar ishchi bazaga tegmaydi)\n    & \"$PgBin\\psql.exe\" -h 127.0.0.1 -p $Port -U postgres -d postgres -q -v ON_ERROR_STOP=1 `\n        -c \"CREATE ROLE kitob_app LOGIN PASSWORD '$AppPassword';\" `\n        -c \"CREATE DATABASE kitob_dokoni OWNER kitob_app;\" `\n        -c \"CREATE DATABASE kitob_dokoni_test OWNER kitob_app;\"\n    if ($LASTEXITCODE -ne 0) { throw \"psql xato bilan tugadi\" }\n} finally {\n    Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue\n}\n\n# Superuser paroli kerak bo'lib qolsa (psql bilan kirish uchun) - shu faylda\nWrite-Utf8File (Join-Path $DbDir 'postgres-parol.txt') $SuperPassword\n\n# ---------------------------------------------------------------\n# 4) backend\\.env - backend sozlamalari\n# ---------------------------------------------------------------\nWrite-Host \"4/4  backend\\.env yozilmoqda\" -ForegroundColor Cyan\nif (Test-Path $EnvFile) {\n    Write-Host \"     backend\\.env allaqachon bor - DATABASE_URL ni qo'lda yangilang:\" -ForegroundColor Yellow\n    Write-Host \"     postgresql+psycopg://kitob_app:<parol>@127.0.0.1:$Port/kitob_dokoni\"\n} else {\n    $envText = @\"\n# =====================================================================\n# backend/.env - MAXFIY SOZLAMALAR (db-init.ps1 yaratgan)\n# Bu fayl hech kimga yuborilmaydi va git ga qo'shilmaydi.\n# Namuna: .env.example\n# =====================================================================\n\n# PostgreSQL ga ulanish:  driver://foydalanuvchi:parol@host:port/baza\nDATABASE_URL=postgresql+psycopg://kitob_app:$AppPassword@127.0.0.1:$Port/kitob_dokoni\n\n# JWT tokenlarni imzolash uchun maxfiy kalit\nSECRET_KEY=$SecretKey\n\n# Token necha daqiqa amal qiladi (1440 = 1 kun)\nACCESS_TOKEN_MINUTES=1440\n\n# seed.py yaratadigan admin akkaunt (saytdagi admin panelga kirish uchun)\nADMIN_EMAIL=admin@example.com\nADMIN_PASSWORD=$AdminPassword\n\"@\n    Write-Utf8File $EnvFile $envText\n}\n\nWrite-Host \"\"\nWrite-Host \"Tayyor! PostgreSQL ishlayapti: 127.0.0.1:$Port, baza: kitob_dokoni\" -ForegroundColor Green\nWrite-Host \"Admin login va parol: backend\\.env (ADMIN_EMAIL / ADMIN_PASSWORD)\"\nWrite-Host \"Keyingi qadam: backend ni o'rnatish va seed.py (README ga qarang)\"",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Asosiy qismlar:</p>\n<ul><li><code>New-Secret</code> — <strong>kriptografik</strong> tasodifiy satr. Parollar va JWT kaliti uchun oddiy <code>Get-Random</code> yaramaydi: uni taxmin qilish mumkin.</li><li><code>initdb ... --auth=scram-sha-256</code> — klaster yaratadi. Parol bilan kirish majburiy, parol esa xavfsiz usulda saqlanadi.</li><li><code>listen_addresses = 'localhost'</code> — bazaga faqat shu kompyuterdan ulanish mumkin, tarmoqdan emas.</li><li><code>Start-Process ... -WindowStyle Hidden</code> — <code>pg_ctl</code> ni yashirin oynada ishga tushiradi. To'g'ridan-to'g'ri chaqirilsa, PowerShell fon jarayoni tugashini kutib osilib qoladi.</li><li><code>CREATE DATABASE kitob_dokoni_test</code> — testlar uchun alohida baza. U 14-darsda kerak bo'ladi.</li><li><code>Write-Utf8File</code> — <code>.env</code> faylni <strong>BOM siz</strong> UTF-8 da yozadi. Python va PostgreSQL BOM belgisini yoqtirmaydi.</li></ul>\n<div class=\"callout callout-warn\"><div class=\"callout-title\">.ps1 fayllarda faqat lotin harflari</div><p>Windows PowerShell 5.1 BOM siz <code>.ps1</code> faylni eski kodirovkada o'qiydi. Shuning uchun skriptlarda faqat ASCII belgilar ishlatilgan: uzun tire (—), <code>ʻ</code> yoki kirill harflari yo'q. O'zingiz izoh qo'shsangiz ham, shu qoidaga amal qiling, aks holda skript g'alati xatolar beradi.</p></div>\n<h2>3-qadam: ishga tushirish va to'xtatish skriptlari</h2>\n<p>Kompyuter qayta yoqilganda PostgreSQL o'zi ishga tushmaydi (biz uni xizmat qilib o'rnatmadik). Har safar shu skript bilan yoqasiz:</p>"
    },
    {
     "type": "code",
     "path": "scripts/db-start.ps1",
     "lang": "powershell",
     "code": "# =====================================================================\n# scripts/db-start.ps1 - loyiha bazasini (PostgreSQL, 5433-port) ishga tushirish\n# Kompyuter qayta yoqilgandan keyin har safar:   .\\scripts\\db-start.ps1\n# =====================================================================\n$PgBin   = 'C:\\Program Files\\PostgreSQL\\18\\bin'\n$Root    = Split-Path $PSScriptRoot -Parent\n$DataDir = Join-Path $Root 'db\\pgdata'\n$LogFile = Join-Path $Root 'db\\postgres.log'\n\nif (-not (Test-Path $DataDir)) {\n    Write-Host \"Baza hali yaratilmagan. Avval: .\\scripts\\db-init.ps1\" -ForegroundColor Yellow\n    exit 1\n}\n\n# status: 0 = ishlayapti, 3 = to'xtatilgan\n& \"$PgBin\\pg_ctl.exe\" -D $DataDir status | Out-Null\nif ($LASTEXITCODE -eq 0) {\n    Write-Host \"PostgreSQL allaqachon ishlayapti (5433-port).\" -ForegroundColor Green\n    exit 0\n}\n\n# pg_ctl ni alohida yashirin oynada ishga tushiramiz. Agar uni to'g'ridan-to'g'ri\n# chaqirsak, PowerShell fon jarayoni (postgres) yopilishini kutib, osilib qoladi.\n$proc = Start-Process -FilePath \"$PgBin\\pg_ctl.exe\" -WindowStyle Hidden -PassThru `\n    -ArgumentList @('-D', \"`\"$DataDir`\"\", '-l', \"`\"$LogFile`\"\", '-w', 'start')\n$null = $proc.Handle   # PowerShell 5.1 da ExitCode ni to'g'ri olish uchun kerak\n$proc.WaitForExit()\nif ($proc.ExitCode -eq 0) {\n    Write-Host \"PostgreSQL ishga tushdi (5433-port).\" -ForegroundColor Green\n    exit 0\n} else {\n    Write-Host \"Ishga tushmadi. Logni ko'ring: $LogFile\" -ForegroundColor Red\n    exit 1\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>To'xtatish uchun. Ma'lumotlar o'chmaydi, <code>db\\pgdata</code> da saqlanib qoladi:</p>"
    },
    {
     "type": "code",
     "path": "scripts/db-stop.ps1",
     "lang": "powershell",
     "code": "# =====================================================================\n# scripts/db-stop.ps1 - loyiha bazasini (PostgreSQL, 5433-port) to'xtatish\n#     .\\scripts\\db-stop.ps1\n# Ma'lumotlar o'chmaydi - ular db\\pgdata papkasida saqlanib qoladi.\n# =====================================================================\n$PgBin   = 'C:\\Program Files\\PostgreSQL\\18\\bin'\n$Root    = Split-Path $PSScriptRoot -Parent\n$DataDir = Join-Path $Root 'db\\pgdata'\n\n& \"$PgBin\\pg_ctl.exe\" -D $DataDir status | Out-Null\nif ($LASTEXITCODE -ne 0) {\n    Write-Host \"PostgreSQL ishlamayapti - to'xtatish shart emas.\" -ForegroundColor Yellow\n    exit 0\n}\n\n# -m fast - ochiq ulanishlarni kutmasdan, lekin xavfsiz to'xtatadi\n& \"$PgBin\\pg_ctl.exe\" -D $DataDir -m fast -w stop | Out-Null\nWrite-Host \"PostgreSQL to'xtatildi.\" -ForegroundColor Green",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>4-qadam: sozlamalar namunasi</h2>\n<p><code>backend\\.env</code> faylida maxfiy ma'lumotlar bo'ladi va u Git ga tushmaydi. Boshqa dasturchi loyihani olganda qaysi sozlamalar kerakligini bilishi uchun <strong>namuna</strong> yaratamiz. Unda haqiqiy parollar yo'q:</p>"
    },
    {
     "type": "code",
     "path": "backend/.env.example",
     "lang": "ini",
     "code": "# =====================================================================\n# backend/.env.example — SOZLAMALAR NAMUNASI\n# Haqiqiy .env faylni scripts/db-init.ps1 avtomatik yaratadi.\n# Qo'lda yaratsangiz: shu faylni .env nomi bilan nusxalab, qiymatlarni to'ldiring.\n# =====================================================================\n\n# PostgreSQL ga ulanish:  driver://foydalanuvchi:parol@host:port/baza\nDATABASE_URL=postgresql+psycopg://kitob_app:PAROL@127.0.0.1:5433/kitob_dokoni\n\n# JWT tokenlarni imzolash uchun maxfiy kalit (uzun tasodifiy satr)\nSECRET_KEY=bu-yerga-uzun-tasodifiy-satr-yozing\n\n# Token necha daqiqa amal qiladi (1440 = 1 kun)\nACCESS_TOKEN_MINUTES=1440\n\n# seed.py yaratadigan admin akkaunt\nADMIN_EMAIL=admin@example.com\nADMIN_PASSWORD=ADMIN_PAROLI",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>5-qadam: bazani yaratish</h2>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\n.\\scripts\\db-init.ps1"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><p>Ekranda <code>1/4</code> dan <code>4/4</code> gacha qadamlar va yashil <strong>\"Tayyor! PostgreSQL ishlayapti: 127.0.0.1:5433\"</strong> yozuvi chiqadi. Papkada yangi fayllar paydo bo'ladi:</p>\n<ul><li><code>db\\pgdata\\</code> — baza fayllari;</li><li><code>db\\postgres-parol.txt</code> — superuser paroli;</li><li><code>backend\\.env</code> — backend sozlamalari: baza manzili, JWT kaliti, admin paroli.</li></ul></div>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><strong>\"running scripts is disabled on this system\"</strong> — Windows skriptlarni bloklayapti. Sozlamani o'zgartirmasdan, faqat shu safar ruxsat berib ishga tushiring: <code>powershell -ExecutionPolicy Bypass -File .\\scripts\\db-init.ps1</code></li><li><strong>\"PostgreSQL topilmadi\"</strong> — skriptdagi <code>$PgBin</code> qatoriga o'zingizdagi haqiqiy yo'lni yozing (uchala skriptda ham).</li><li><strong>\"pg_ctl start xato\"</strong> — 5433-port band bo'lishi mumkin (masalan, tayyor namuna loyiha ishlayapti). <code>db\\postgres.log</code> faylini o'qing. Qayta urinishdan oldin <code>db</code> papkasini o'chiring: skript <code>db\\pgdata</code> bor bo'lsa, hech narsa qilmaydi.</li></ul></div>\n<h2>6-qadam: bazaga ulanib ko'rish</h2>\n<p><code>psql</code> — PostgreSQL ning buyruqlar qatori mijozi. Ilova roli bilan ulanib ko'ramiz. Parolni <code>.env</code> dan o'qiymiz, ekranga chiqarmaymiz:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "$env:PGPASSWORD = ((Get-Content backend\\.env | Select-String '^DATABASE_URL=') -replace '.*kitob_app:([^@]+)@.*', '$1')\n& 'C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe' -h 127.0.0.1 -p 5433 -U kitob_app -d kitob_dokoni -c \"SELECT current_user, current_database(), version();\"\nRemove-Item Env:PGPASSWORD"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><p>Jadvalcha chiqadi: <code>kitob_app | kitob_dokoni | PostgreSQL 18...</code>. Demak baza ishlayapti va ilova roli unga ulana oladi.</p></div>\n<h2><code>DATABASE_URL</code> tuzilishi</h2>\n<p><code>backend\\.env</code> faylini oching (u yerdagi parollarni hech kimga ko'rsatmang):</p>\n<pre class=\"snippet\"><code data-lang=\"ini\">DATABASE_URL=postgresql+psycopg://kitob_app:PAROL@127.0.0.1:5433/kitob_dokoni</code></pre>\n<div class=\"table-wrap\"><table><thead><tr><th>Qism</th><th>Ma'nosi</th></tr></thead><tbody><tr><td><code>postgresql+psycopg</code></td><td>baza turi + Python drayveri (psycopg 3)</td></tr><tr><td><code>kitob_app:PAROL</code></td><td>foydalanuvchi va parol</td></tr><tr><td><code>127.0.0.1:5433</code></td><td>server manzili va porti</td></tr><tr><td><code>kitob_dokoni</code></td><td>baza nomi</td></tr></tbody></table></div>\n<p>Backend shu bitta satr orqali bazani topadi.</p>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   └── .env.example  ◀ shu darsda\n├── scripts/\n│   ├── db-init.ps1  ◀ shu darsda\n│   ├── db-start.ps1  ◀ shu darsda\n│   └── db-stop.ps1  ◀ shu darsda\n└── .gitignore  ◀ shu darsda"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-tip\"><div class=\"callout-title\">Har kuni</div><p>Kompyuterni qayta yoqqandan keyin ishni boshlashdan oldin: <code>.\\scripts\\db-start.ps1</code>. Ish tugagach, xohlasangiz: <code>.\\scripts\\db-stop.ps1</code>.</p></div>"
    }
   ],
   "files": [
    ".gitignore",
    "backend/.env.example",
    "scripts/db-init.ps1",
    "scripts/db-start.ps1",
    "scripts/db-stop.ps1"
   ]
  },
  {
   "n": 3,
   "slug": "03-fastapi",
   "title": "FastAPI: birinchi API",
   "module": "Backend",
   "goal": "Python virtual muhitini sozlash, sozlamalarni .env dan o'qish va birinchi API manzilini ishga tushirish.",
   "time": "30 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Endi backend ni boshlaymiz. Bu darsning oxirida brauzerda <code>http://127.0.0.1:8000/docs</code> ochiladi. Bu FastAPI o'zi yaratadigan interaktiv API hujjati.</p>\n<h2>Virtual muhit nima?</h2>\n<p>Har bir Python loyihasining o'z kutubxonalari va versiyalari bor. Ularni butun kompyuterga o'rnatsak, loyihalar bir-biriga xalaqit beradi. <strong>Virtual muhit</strong> (<code>.venv</code>) — loyiha ichidagi alohida Python. Kutubxonalar faqat shu yerga o'rnatiladi.</p>\n<h2>1-qadam: kutubxonalar ro'yxati</h2>"
    },
    {
     "type": "code",
     "path": "backend/requirements.txt",
     "lang": "ini",
     "code": "# Backend kutubxonalari:  pip install -r requirements.txt\nfastapi>=0.115            # web-freymvork (API)\nuvicorn[standard]>=0.30   # FastAPI ni ishga tushiradigan server\nsqlalchemy>=2.0           # ORM: Python klasslari <-> PostgreSQL jadvallari\npsycopg[binary]>=3.2      # PostgreSQL drayveri\npyjwt>=2.8                # JWT token yaratish/tekshirish\nbcrypt>=4.2               # parolni xeshlash\npython-multipart>=0.0.9   # fayl yuklash (muqova rasmlari) uchun\npython-dotenv>=1.0        # .env faylidan sozlamalarni o'qish\nemail-validator>=2.1      # email manzilini tekshirish (EmailStr)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Har bir qatorda kutubxona nomi va eng kichik versiyasi (<code>&gt;=</code>) bor, izohda esa nima uchun kerakligi yozilgan. <code>uvicorn[standard]</code> — FastAPI ilovasini ishga tushiradigan server. <code>[standard]</code> uning qo'shimcha imkoniyatlarini ham o'rnatadi, masalan, fayl o'zgarganda qayta yuklashni.</p>\n<h2>2-qadam: muhitni yaratish va o'rnatish</h2>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": "cd D:\\loyihalar\\kitob-dokoni\\backend\npython -m venv .venv\n.\\.venv\\Scripts\\python -m pip install --upgrade pip\n.\\.venv\\Scripts\\python -m pip install -r requirements.txt"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-info\"><div class=\"callout-title\">Nega <code>.\\.venv\\Scripts\\python</code>?</div><p>Odatda muhit <code>Activate.ps1</code> bilan \"faollashtiriladi\". Lekin Windows ko'pincha skriptlarni bloklaydi. Muhitdagi <code>python.exe</code> ni to'g'ridan-to'g'ri chaqirish har doim ishlaydi va qaysi Python ishlayotganini aniq ko'rsatadi.</p></div>\n<h2>3-qadam: <code>app</code> paketi</h2>\n<p>Backend kodi <code>backend\\app</code> papkasida turadi. Papkada <code>__init__.py</code> fayli bo'lsa, Python uni <strong>paket</strong> deb biladi va <code>from app.config import ...</code> ko'rinishidagi importlar ishlaydi.</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": "New-Item -ItemType Directory -Force app"
    },
    {
     "type": "code",
     "path": "backend/app/__init__.py",
     "lang": "python",
     "code": "# \"app\" papkasini Python paketi qiladi (import app.main ... ishlashi uchun).",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>4-qadam: sozlamalar</h2>\n<p>Baza paroli va JWT kalitini kod ichiga yozmaymiz. Kod Git ga tushadi, parollar esa tushmasligi kerak. Ular <code>.env</code> da turadi, <code>config.py</code> esa ularni o'qiydi:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/config.py",
     "lang": "python",
     "code": "\"\"\"\nconfig.py — SOZLAMALAR\n----------------------\nMaxfiy ma'lumotlar (baza paroli, JWT kaliti) kod ichida yozilmaydi —\nular backend/.env faylida turadi. Bu yerda o'sha fayl o'qiladi.\n\"\"\"\n\nimport os\nfrom pathlib import Path\n\nfrom dotenv import load_dotenv\n\n# backend/ papkasi (shu fayl: backend/app/config.py)\nBASE_DIR = Path(__file__).resolve().parent.parent\n\n# .env faylidagi QATOR=QIYMAT larni muhit o'zgaruvchilariga yuklaymiz\nload_dotenv(BASE_DIR / \".env\")\n\n\ndef _required(name: str) -> str:\n    \"\"\"Majburiy sozlama: bo'lmasa, tushunarli xato bilan to'xtaymiz.\"\"\"\n    value = os.getenv(name)\n    if not value:\n        raise RuntimeError(\n            f\"{name} sozlamasi topilmadi. backend/.env faylini tekshiring \"\n            f\"(namuna: .env.example, yaratish: scripts/db-init.ps1).\"\n        )\n    return value\n\n\nDATABASE_URL = _required(\"DATABASE_URL\")\nSECRET_KEY = _required(\"SECRET_KEY\")\nACCESS_TOKEN_MINUTES = int(os.getenv(\"ACCESS_TOKEN_MINUTES\", \"1440\"))\nJWT_ALGORITHM = \"HS256\"\n\n# Yuklangan muqova rasmlari shu papkaga saqlanadi.\n# UPLOAD_DIR muhit o'zgaruvchisi bilan almashtirish mumkin (testlar vaqtinchalik papka beradi).\nUPLOAD_DIR = Path(os.getenv(\"UPLOAD_DIR\") or BASE_DIR / \"uploads\")\nMAX_COVER_BYTES = 2 * 1024 * 1024  # 2 MB\n\n# Ruxsat etilgan rasm turlari: MIME turi -> fayl kengaytmasi\nALLOWED_IMAGE_TYPES = {\n    \"image/jpeg\": \".jpg\",\n    \"image/png\": \".png\",\n    \"image/webp\": \".webp\",\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><code>load_dotenv(...)</code> — <code>.env</code> faylidagi <code>QATOR=QIYMAT</code> larni <strong>muhit o'zgaruvchilariga</strong> yuklaydi. Keyin ularni <code>os.getenv(\"DATABASE_URL\")</code> bilan o'qiymiz.</li><li><code>_required</code> — majburiy sozlama bo'lmasa, dastur darhol <strong>tushunarli xabar</strong> bilan to'xtaydi. Aks holda xato keyinroq, chalkash joyda chiqardi.</li><li><code>UPLOAD_DIR</code>, <code>MAX_COVER_BYTES</code>, <code>ALLOWED_IMAGE_TYPES</code> — muqova rasmlari uchun. 10-darsda kerak bo'ladi.</li></ul>\n<h2>5-qadam: FastAPI ilovasi</h2>\n<p><code>main.py</code> — backend ning kirish nuqtasi. Hozircha unda faqat ikkita manzil bor:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom fastapi import FastAPI\nfrom fastapi.responses import RedirectResponse\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL.\",\n)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health():\n    return {\"status\": \"ok\"}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Qanday ishlaydi:</p>\n<ul><li><code>app = FastAPI(...)</code> — ilova obyekti. <code>title</code> va <code>description</code> hujjat sahifasida ko'rinadi.</li><li><code>@app.get(\"/api/health\")</code> — <strong>dekorator</strong>. \"Kimdir <code>GET /api/health</code> so'rasa, pastdagi funksiyani chaqir\" degani.</li><li>Funksiya oddiy Python <code>dict</code> qaytaradi, FastAPI uni o'zi <strong>JSON</strong> ga aylantiradi.</li><li><code>tags=[\"Tizim\"]</code> — Swagger da manzillar shu nomli guruhga yig'iladi.</li><li><code>include_in_schema=False</code> — bu manzil hujjatda ko'rinmaydi.</li><li>Fayl boshidagi <code>r\"\"\"</code> — \"xom\" satr. Unda <code>\\</code> belgisi maxsus ma'no bermaydi, Windows yo'llarini yozish qulay.</li></ul>\n<h2>6-qadam: serverni ishga tushirish</h2>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\uvicorn app.main:app --reload"
    },
    {
     "type": "html",
     "html": "<p><code>app.main:app</code> — \"<code>app/main.py</code> faylidagi <code>app</code> obyekti\". <code>--reload</code> — kod o'zgarsa, server o'zi qayta ishga tushadi.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Terminalda <code>Uvicorn running on http://127.0.0.1:8000</code> yozuvi chiqadi.</li><li>Brauzerda <a href=\"http://127.0.0.1:8000/api/health\" target=\"_blank\" rel=\"noopener\">http://127.0.0.1:8000/api/health</a> ni oching: <code>{\"status\":\"ok\"}</code> ko'rinadi.</li><li><a href=\"http://127.0.0.1:8000\" target=\"_blank\" rel=\"noopener\">http://127.0.0.1:8000</a> ni oching: sahifa o'zi <code>/docs</code> ga o'tadi, ya'ni <strong>Swagger UI</strong> ochiladi. \"Tizim\" guruhidagi <code>GET /api/health</code> ni oching, <strong>Try it out</strong>, keyin <strong>Execute</strong> bosing. Javob <code>200</code> bo'lishi kerak.</li></ol></div>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>RuntimeError: DATABASE_URL sozlamasi topilmadi</code> — <code>backend\\.env</code> yo'q. U 2-darsdagi <code>db-init.ps1</code> bilan yaratiladi. Buyruqni <code>backend</code> papkasida ishga tushirayotganingizni tekshiring.</li><li><code>ModuleNotFoundError: No module named 'app'</code> — buyruq <code>backend</code> papkasida emas, boshqa joyda ishga tushirilgan.</li><li><code>[Errno 10048] ... address already in use</code> — 8000-port band (masalan, tayyor namuna loyiha ishlayapti). O'sha serverni to'xtating.</li><li>Kodni o'zgartirdingiz, lekin server yangilanmadi — Windows da <code>--reload</code> ba'zan qotib qoladi. Terminalda <strong>Ctrl+C</strong> bosing va qayta ishga tushiring.</li></ul></div>\n<p>Server ishlab tursin. Keyingi darslarda <code>--reload</code> tufayli har saqlashda o'zi yangilanadi. To'xtatish uchun terminalda <strong>Ctrl+C</strong> bosing.</p>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── __init__.py  ◀ shu darsda\n│   │   ├── config.py  ◀ shu darsda\n│   │   └── main.py  ◀ shu darsda\n│   ├── .env.example\n│   └── requirements.txt  ◀ shu darsda\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   └── db-stop.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "backend/app/__init__.py",
    "backend/app/config.py",
    "backend/app/main.py",
    "backend/requirements.txt"
   ]
  },
  {
   "n": 4,
   "slug": "04-jadvallar",
   "title": "Baza va jadvallar (SQLAlchemy)",
   "module": "Backend",
   "goal": "Backend ni PostgreSQL ga ulash va barcha jadvallarni Python klasslari sifatida yozish.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Endi backend bazaga ulanadi. Jadvallarni SQL da <code>CREATE TABLE ...</code> deb emas, <strong>Python klasslari</strong> sifatida yozamiz. SQLAlchemy ularni o'zi jadvalga aylantiradi.</p>\n<h2>ORM nima?</h2>\n<p><strong>ORM</strong> (Object-Relational Mapping) — jadval va Python klassi o'rtasidagi \"tarjimon\":</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Baza</th><th>Python</th></tr></thead><tbody><tr><td>jadval <code>books</code></td><td>klass <code>Book</code></td></tr><tr><td>qator (bitta kitob)</td><td>obyekt <code>Book(title=\"Ufq\", ...)</code></td></tr><tr><td>ustun <code>price</code></td><td>atribut <code>book.price</code></td></tr><tr><td><code>INSERT INTO books ...</code></td><td><code>db.add(book)</code> + <code>db.commit()</code></td></tr><tr><td><code>SELECT * FROM books WHERE id = 5</code></td><td><code>db.get(Book, 5)</code></td></tr></tbody></table></div>\n<p>SQL ni bilish baribir kerak. ORM uni yashirmaydi, faqat yozishni qulaylashtiradi. Kodda har bir murakkab so'rov yonida izohda u qanday SQL ga aylanishi yozilgan.</p>\n<h2>1-qadam: ulanish</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/database.py",
     "lang": "python",
     "code": "\"\"\"\ndatabase.py — POSTGRESQL GA ULANISH\n-----------------------------------\nSQLAlchemy — ORM (Object-Relational Mapping): jadvallar bilan Python\nklasslari orqali ishlash imkonini beradi. SQL ni qo'lda yozish shart\nemas, lekin kerak bo'lsa yozish mumkin.\n\n  engine       — bazaga ulanishlar \"hovuzi\" (pool)\n  SessionLocal — har bir so'rov uchun yangi \"sessiya\" (tranzaksiya) yaratadi\n  Base         — barcha modellar (jadval klasslari) shu klassdan meros oladi\n  get_db       — FastAPI \"dependency\": route ga sessiya beradi va oxirida yopadi\n  init_db      — jadvallarni yaratish + kichik qo'lda migratsiyalar\n\"\"\"\n\nfrom sqlalchemy import create_engine, text\nfrom sqlalchemy.orm import DeclarativeBase, sessionmaker\n\nfrom .config import DATABASE_URL\n\n# pool_pre_ping — ulanish uzilib qolgan bo'lsa, ishlatishdan oldin tekshiradi\nengine = create_engine(DATABASE_URL, pool_pre_ping=True)\n\nSessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)\n\n\nclass Base(DeclarativeBase):\n    pass\n\n\n# create_all() YANGI jadvallarni yaratadi, lekin MAVJUD jadvalga keyin qo'shilgan\n# ustunni QO'SHMAYDI. Loyihada migratsiya vositasi (Alembic) yo'q, shuning uchun\n# shunday ustunlar shu ro'yxatda turadi. \"IF NOT EXISTS\" — ustun bor bo'lsa,\n# PostgreSQL hech narsa qilmaydi, ya'ni har ishga tushishda bajarish xavfsiz.\nSCHEMA_UPGRADES = [\n    \"ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 0\",\n]\n\n\ndef init_db() -> None:\n    \"\"\"Server (main.py) va seed.py ishga tushganda chaqiriladi.\"\"\"\n    from . import models  # noqa: F401 — modellar Base ga \"ro'yxatdan o'tishi\" uchun\n\n    Base.metadata.create_all(bind=engine)  # yo'q jadvallarni yaratadi\n    with engine.begin() as conn:            # begin() — oxirida avtomatik COMMIT\n        for sql in SCHEMA_UPGRADES:\n            conn.execute(text(sql))\n\n\ndef get_db():\n    \"\"\"\n    Har bir HTTP so'rov uchun alohida sessiya.\n    `yield` dan keyingi qism javob yuborilgandan keyin ishlaydi —\n    shuning uchun sessiya xato bo'lsa ham albatta yopiladi.\n    commit() qilinmagan o'zgarishlar yopilishda bekor bo'ladi (rollback).\n    \"\"\"\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Asosiy tushunchalar:</p>\n<ul><li><strong><code>engine</code></strong> — bazaga ulanishlar \"hovuzi\" (pool). Ulanish ochish qimmat, shuning uchun ular saqlab qo'yiladi va qayta ishlatiladi.</li><li><strong><code>SessionLocal()</code></strong> — <strong>sessiya</strong>: bitta ish birligi (tranzaksiya). O'zgarishlar <code>commit()</code> qilinmaguncha bazaga yozilmaydi.</li><li><strong><code>Base</code></strong> — hamma modellar shu klassdan meros oladi. U barcha jadvallar ro'yxatini (<code>Base.metadata</code>) yuritadi.</li><li><strong><code>get_db()</code></strong> — FastAPI <strong>dependency</strong> si. Har bir so'rovga yangi sessiya beradi, javobdan keyin uni <strong>albatta</strong> yopadi. <code>yield</code> dan keyingi qism <code>finally</code> ichida, shuning uchun xato bo'lsa ham ishlaydi.</li><li><strong><code>init_db()</code></strong> — yo'q jadvallarni yaratadi. <code>SCHEMA_UPGRADES</code> haqida pastda.</li></ul>\n<div class=\"callout callout-info\"><div class=\"callout-title\"><code>create_all()</code> va migratsiyalar</div><p><code>Base.metadata.create_all()</code> faqat <strong>yo'q</strong> jadvallarni yaratadi. Mavjud jadvalga keyin qo'shilgan ustunni u <strong>qo'shmaydi</strong>. Loyiha rivojlanib, jadvalga yangi ustun kerak bo'lsa, ikki yo'l bor:</p>\n<ol><li><strong>Migratsiya vositasi</strong> (Alembic) — katta loyihalarda standart yo'l;</li><li>kichik loyihada — <code>ALTER TABLE ... ADD COLUMN IF NOT EXISTS</code> ro'yxati. Bizdagi <code>SCHEMA_UPGRADES</code> shu.</li></ol>\n<p><code>IF NOT EXISTS</code> tufayli bu buyruq har ishga tushishda bajarilsa ham xavfsiz: ustun bor bo'lsa, PostgreSQL hech narsa qilmaydi. Yangi bazada <code>users.token_version</code> ustuni modeldan darhol yaratiladi. Ro'yxat ustun keyin qo'shilgan eski bazalar uchun kerak.</p></div>\n<h2>2-qadam: modellar</h2>\n<p><code>models.py</code> ni qism-qism yozamiz. Avval fayl boshi va importlar:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "\"\"\"\nmodels.py — JADVALLAR (SQLAlchemy modellari)\n--------------------------------------------\nHar bir klass = PostgreSQL dagi bitta jadval, har bir atribut = ustun.\n\n    users ──< orders ──< order_items >── books >── categories\n     (1 foydalanuvchining     (1 buyurtmada       (1 kategoriyada\n      ko'p buyurtmasi)         ko'p kitob)         ko'p kitob)\n\n    users ──< reviews >── books      (sharhlar: 1 foydalanuvchi — 1 kitobga 1 ta;\n                                      \"xarid qilgan\" belgisi buyurtmalardan hisoblanadi)\n\nNarxlar so'mda, butun son (Integer) sifatida saqlanadi: so'mda tiyin\nishlatilmaydi, butun sonlar esa yaxlitlash xatolarini bermaydi.\n\"\"\"\n\nfrom datetime import datetime\n\nfrom sqlalchemy import CheckConstraint, DateTime, ForeignKey, String, Text, UniqueConstraint, func, select\nfrom sqlalchemy.orm import Mapped, column_property, mapped_column, relationship\n\nfrom .database import Base",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Jadvallar orasidagi bog'lanishlar:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">users ──&lt; orders ──&lt; order_items &gt;── books &gt;── categories\nusers ──&lt; reviews &gt;── books</code></pre>\n<p><code>──&lt;</code> — \"birga-ko'p\": bitta foydalanuvchining ko'p buyurtmasi bor, bitta buyurtmada ko'p qator bor va hokazo.</p>\n<h3>Foydalanuvchilar</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "class User(Base):\n    __tablename__ = \"users\"\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)\n    full_name: Mapped[str] = mapped_column(String(100))\n    password_hash: Mapped[str] = mapped_column(String(255))  # parol emas, bcrypt xeshi\n    is_admin: Mapped[bool] = mapped_column(default=False)\n    # Sessiyalar \"avlodi\": tokenga \"ver\" bo'lib yoziladi. \"Boshqa qurilmalardan\n    # chiqish\" uni +1 qiladi — eski raqamli tokenlarning hammasi yaroqsiz bo'ladi.\n    token_version: Mapped[int] = mapped_column(default=0, server_default=\"0\")\n    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n\n    orders: Mapped[list[\"Order\"]] = relationship(back_populates=\"user\")",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><code>Mapped[int]</code> — Python turi. SQLAlchemy undan ustun turini o'zi chiqaradi: <code>int</code> → <code>INTEGER</code>, <code>str</code> → <code>VARCHAR</code>, <code>bool</code> → <code>BOOLEAN</code>.</li><li><code>mapped_column(primary_key=True)</code> — asosiy kalit. PostgreSQL unga avtomatik raqam beradi: 1, 2, 3...</li><li><code>unique=True, index=True</code> — bir xil email ikki marta bo'lmaydi va email bo'yicha qidiruv tez ishlaydi.</li><li><code>password_hash</code> — parolning o'zi <strong>hech qachon</strong> saqlanmaydi, faqat bcrypt xeshi (5-dars).</li><li><code>token_version</code> — \"boshqa qurilmalardan chiqish\" uchun (6-dars).</li><li><code>server_default=func.now()</code> — vaqtni baza o'zi qo'yadi.</li><li><code>relationship(...)</code> — ustun emas, Python dagi qulaylik: <code>user.orders</code> foydalanuvchining buyurtmalari ro'yxatini beradi.</li></ul>\n<h3>Kategoriyalar va kitoblar</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "class Category(Base):\n    __tablename__ = \"categories\"\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str] = mapped_column(String(50), unique=True)\n\n    books: Mapped[list[\"Book\"]] = relationship(back_populates=\"category\")\n\n\nclass Book(Base):\n    __tablename__ = \"books\"\n    # CHECK — baza darajasidagi himoya: manfiy narx yoki qoldiq yozib bo'lmaydi\n    __table_args__ = (\n        CheckConstraint(\"price >= 0\", name=\"price_not_negative\"),\n        CheckConstraint(\"stock >= 0\", name=\"stock_not_negative\"),\n    )\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    title: Mapped[str] = mapped_column(String(200), index=True)\n    author: Mapped[str] = mapped_column(String(100))\n    description: Mapped[str] = mapped_column(Text, default=\"\")\n    price: Mapped[int]                                   # so'm\n    stock: Mapped[int] = mapped_column(default=0)        # omborda nechta bor\n    cover_url: Mapped[str | None] = mapped_column(String(255))  # masalan: /uploads/ab12.jpg\n    # Kategoriya o'chirilsa, kitob qoladi — faqat kategoriyasi bo'sh (NULL) bo'ladi\n    category_id: Mapped[int | None] = mapped_column(ForeignKey(\"categories.id\", ondelete=\"SET NULL\"))\n    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n\n    category: Mapped[Category | None] = relationship(back_populates=\"books\")",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><code>CheckConstraint(\"price &gt;= 0\")</code> — <strong>baza darajasidagi himoya</strong>. Backend kodida xato bo'lsa ham, manfiy narx yozib bo'lmaydi.</li><li><code>price: Mapped[int]</code> — narx <strong>butun son</strong> (so'm). <code>float</code> da yaxlitlash xatolari bo'ladi (<code>0.1 + 0.2 != 0.3</code>), pul uchun bu yaramaydi.</li><li><code>ForeignKey(\"categories.id\", ondelete=\"SET NULL\")</code> — kategoriya o'chirilsa, kitob qoladi, faqat <code>category_id</code> bo'sh (<code>NULL</code>) bo'ladi.</li><li><code>str | None</code> — ustun bo'sh bo'lishi mumkin (<code>NULL</code>).</li></ul>\n<h3>Buyurtmalar</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "class Order(Base):\n    __tablename__ = \"orders\"\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    user_id: Mapped[int] = mapped_column(ForeignKey(\"users.id\", ondelete=\"CASCADE\"), index=True)\n    # new -> processing -> delivered   yoki   cancelled\n    status: Mapped[str] = mapped_column(String(20), default=\"new\")\n    total: Mapped[int]                                   # umumiy summa, so'm\n    address: Mapped[str] = mapped_column(String(255))\n    phone: Mapped[str] = mapped_column(String(30))\n    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n\n    user: Mapped[User] = relationship(back_populates=\"orders\")\n    # cascade — buyurtma o'chirilsa, uning qatorlari ham o'chadi\n    items: Mapped[list[\"OrderItem\"]] = relationship(back_populates=\"order\", cascade=\"all, delete-orphan\")\n\n\nclass OrderItem(Base):\n    \"\"\"Buyurtmadagi bitta qator: qaysi kitobdan nechta, qanday narxda.\"\"\"\n\n    __tablename__ = \"order_items\"\n    __table_args__ = (CheckConstraint(\"quantity > 0\", name=\"quantity_positive\"),)\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    order_id: Mapped[int] = mapped_column(ForeignKey(\"orders.id\", ondelete=\"CASCADE\"), index=True)\n    # Kitob keyinchalik o'chirilsa ham, buyurtma tarixi saqlanib qolishi uchun\n    # nom va narx shu yerga NUSXALANADI, book_id esa NULL bo'lib qoladi.\n    book_id: Mapped[int | None] = mapped_column(ForeignKey(\"books.id\", ondelete=\"SET NULL\"))\n    title: Mapped[str] = mapped_column(String(200))\n    unit_price: Mapped[int]\n    quantity: Mapped[int]\n\n    order: Mapped[Order] = relationship(back_populates=\"items\")",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Muhim g'oya: <code>OrderItem</code> da kitobning <strong>nomi va narxi nusxalanadi</strong>. Nega? Ertaga admin narxni o'zgartirsa yoki kitobni o'chirsa, eski buyurtma tarixi o'zgarmasligi kerak. Mijoz 65 000 so'mga olgan bo'lsa, tarixda ham 65 000 qoladi.</p>\n<ul><li><code>ondelete=\"CASCADE\"</code> — buyurtma o'chirilsa, uning qatorlari ham o'chadi.</li><li><code>cascade=\"all, delete-orphan\"</code> — xuddi shu narsa Python tomonida: <code>order.items</code> ga qo'shilgan qatorlar buyurtma bilan birga saqlanadi.</li></ul>\n<h3>Sharhlar</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "class Review(Base):\n    \"\"\"Kitobga sharh: 1–5 yulduz va ixtiyoriy matn.\"\"\"\n\n    __tablename__ = \"reviews\"\n    __table_args__ = (\n        CheckConstraint(\"rating BETWEEN 1 AND 5\", name=\"rating_1_to_5\"),\n        # UNIQUE (user_id, book_id) — bitta foydalanuvchi bitta kitobga faqat\n        # BITTA sharh yoza oladi. Ikkinchisini baza o'zi rad etadi.\n        UniqueConstraint(\"user_id\", \"book_id\", name=\"one_review_per_book\"),\n    )\n\n    id: Mapped[int] = mapped_column(primary_key=True)\n    # Foydalanuvchi yoki kitob o'chirilsa — uning sharhlari ham o'chadi\n    user_id: Mapped[int] = mapped_column(ForeignKey(\"users.id\", ondelete=\"CASCADE\"))\n    book_id: Mapped[int] = mapped_column(ForeignKey(\"books.id\", ondelete=\"CASCADE\"), index=True)\n    rating: Mapped[int]\n    text: Mapped[str] = mapped_column(Text, default=\"\")\n    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())\n\n    user: Mapped[User] = relationship()",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>UniqueConstraint(\"user_id\", \"book_id\")</code> — bitta foydalanuvchi bitta kitobga <strong>bitta</strong> sharh yozadi. Ikkinchisini baza o'zi rad etadi. 12-darsda bu cheklovdan \"UPSERT\" uchun foydalanamiz.</p>\n<h3>Hisoblanadigan maydonlar</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/models.py",
     "lang": "python",
     "code": "# O'rtacha baho va sharhlar soni — books jadvalida USTUN EMAS. Kitob o'qilganda\n# har safar reviews jadvalidan hisoblanadi (korrelyatsiyalangan subquery):\n#\n#   SELECT books.*,\n#          (SELECT round(avg(rating), 1) FROM reviews WHERE reviews.book_id = books.id) AS rating_avg,\n#          (SELECT count(id)             FROM reviews WHERE reviews.book_id = books.id) AS rating_count\n#   FROM books ...\n#\n# Afzalligi: hech qachon \"eskirib\" qolmaydi — sharh qo'shilsa ham, o'chirilsa ham\n# raqam doim to'g'ri. Juda katta saytlarda tezlik uchun ustunga saqlab qo'yiladi.\nBook.rating_avg = column_property(\n    select(func.round(func.avg(Review.rating), 1))\n    .where(Review.book_id == Book.id)\n    .correlate_except(Review)\n    .scalar_subquery()\n)\nBook.rating_count = column_property(\n    select(func.count(Review.id))\n    .where(Review.book_id == Book.id)\n    .correlate_except(Review)\n    .scalar_subquery()\n)\n\n# \"✓ Xarid qilgan\" belgisi: sharh muallifi shu kitobni BEKOR QILINMAGAN\n# buyurtmada sotib olganmi? Bu ham har safar hisoblanadi (EXISTS — \"kamida bitta\n# shunday qator bormi?\", topilishi bilan qidirishni to'xtatadi):\n#\n#   SELECT reviews.*,\n#          EXISTS (SELECT 1 FROM order_items JOIN orders ON orders.id = order_items.order_id\n#                  WHERE orders.user_id = reviews.user_id\n#                    AND order_items.book_id = reviews.book_id\n#                    AND orders.status != 'cancelled') AS purchased\n#   FROM reviews ...\n#\n# Buyurtma bekor qilinsa — belgi o'zi yo'qoladi, hech narsani yangilash shart emas.\nReview.purchased = column_property(\n    select(OrderItem.id)\n    .join(Order, Order.id == OrderItem.order_id)\n    .where(\n        Order.user_id == Review.user_id,\n        OrderItem.book_id == Review.book_id,\n        Order.status != \"cancelled\",\n    )\n    .correlate_except(OrderItem, Order)\n    .exists()\n)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Bu yerda ikki narsa bor:</p>\n<ul><li><strong><code>Book.rating_avg</code>, <code>Book.rating_count</code></strong> — o'rtacha baho va sharhlar soni. Ular jadvalda <strong>ustun emas</strong>: kitob o'qilganda har safar <code>reviews</code> dan hisoblanadi. Shuning uchun hech qachon eskirib qolmaydi.</li><li><strong><code>Review.purchased</code></strong> — sharh muallifi kitobni sotib olganmi? <code>EXISTS</code> so'rovi bilan buyurtmalardan hisoblanadi.</li></ul>\n<p><code>column_property</code> va korrelyatsiyalangan so'rovlarni 12-darsda batafsil ko'ramiz. Hozircha fayl to'liq bo'lishi uchun yozib qo'ying.</p>\n<h2>3-qadam: server ishga tushganda jadvallarni yaratish</h2>\n<p><code>main.py</code> ga ikki narsa qo'shamiz: ishga tushishda <code>init_db()</code> chaqiriladi, <code>/api/health</code> esa endi bazani ham tekshiradi:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.responses import RedirectResponse\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .database import engine, get_db, init_db\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL.\",\n    lifespan=lifespan,\n)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      14,
      15,
      16,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33,
      39,
      50,
      51,
      52
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>lifespan</code></strong> — ilovaning \"hayot sikli\". <code>yield</code> gacha bo'lgan qism server ishga tushganda, keyingisi to'xtaganda bajariladi.</li><li><strong><code>db: Session = Depends(get_db)</code></strong> — <strong>Dependency Injection</strong>. FastAPI funksiyani chaqirishdan oldin <code>get_db()</code> ni o'zi chaqiradi va natijani <code>db</code> ga beradi. Javobdan keyin sessiyani yopadi. Biz faqat \"menga sessiya kerak\" deymiz.</li></ul>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Serverni qayta ishga tushiring (yoki <code>--reload</code> o'zi yangilashini kuting). Terminalda xato bo'lmasligi kerak.</li><li><a href=\"http://127.0.0.1:8000/api/health\" target=\"_blank\" rel=\"noopener\">http://127.0.0.1:8000/api/health</a> → <code>{\"status\":\"ok\",\"database\":\"ok\"}</code>.</li><li>Jadvallar yaratilganini <code>psql</code> bilan ko'ring (2-darsdagi kabi, <code>backend</code> papkasida):</li></ol></div>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": "$env:PGPASSWORD = ((Get-Content .env | Select-String '^DATABASE_URL=') -replace '.*kitob_app:([^@]+)@.*', '$1')\n& 'C:\\Program Files\\PostgreSQL\\18\\bin\\psql.exe' -h 127.0.0.1 -p 5433 -U kitob_app -d kitob_dokoni -c \"\\dt\" -c \"\\d books\"\nRemove-Item Env:PGPASSWORD"
    },
    {
     "type": "html",
     "html": "<p><code>\\dt</code> 6 ta jadvalni ko'rsatadi: <code>books</code>, <code>categories</code>, <code>order_items</code>, <code>orders</code>, <code>reviews</code>, <code>users</code>. <code>\\d books</code> esa <code>books</code> ustunlarini, <code>price_not_negative</code> kabi cheklovlarni va tashqi kalitni ko'rsatadi.</p>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>connection refused</code> yoki <code>could not connect</code> — PostgreSQL ishlamayapti: loyiha papkasida <code>.\\scripts\\db-start.ps1</code> ni ishga tushiring.</li><li><code>password authentication failed</code> — <code>.env</code> dagi parol bazadagisiga mos emas. Odatda <code>.env</code> qo'lda o'zgartirilganda shunday bo'ladi.</li><li><code>NameError</code> yoki <code>ImportError</code> — <code>models.py</code> bo'laklari tartibini tekshiring: fayl to'liq bo'lishi va qismlar yuqoridagi tartibda turishi kerak.</li></ul></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py  ◀ shu darsda\n│   │   ├── main.py  ◀ shu darsda\n│   │   └── models.py  ◀ shu darsda\n│   ├── .env.example\n│   └── requirements.txt\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   └── db-stop.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "backend/app/database.py",
    "backend/app/main.py",
    "backend/app/models.py"
   ]
  },
  {
   "n": 5,
   "slug": "05-royxatdan-otish",
   "title": "Ro'yxatdan o'tish va kirish (bcrypt + JWT)",
   "module": "Backend",
   "goal": "Kelgan ma'lumotni sxema bilan tekshirish, parolni xavfsiz saqlash va kirganda JWT token berish.",
   "time": "60 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Bu darsda ikkita API yoziladi: <code>POST /api/auth/register</code> va <code>POST /api/auth/login</code>. Ular uchun to'rtta tayyorgarlik kerak:</p>\n<ol><li><strong>sxemalar</strong> — API ga nima kelishi va nima qaytishi;</li><li><strong>xatolar</strong> — frontend uchun bir xil shakldagi, o'zbekcha xatolar;</li><li><strong>parol</strong> — bcrypt xeshi;</li><li><strong>token</strong> — JWT.</li></ol>\n<h2>1-qadam: Pydantic sxemalari</h2>\n<p>Model (<code>models.py</code>) — <strong>bazada</strong> qanday saqlanadi. Sxema (<code>schemas.py</code>) — <strong>API orqali</strong> nima keladi (<code>...In</code>) va nima qaytadi (<code>...Out</code>).</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "\"\"\"\nschemas.py — PYDANTIC SXEMALARI (API \"shartnomasi\")\n---------------------------------------------------\nModel (models.py)  — bazada qanday saqlanadi.\nSxema (schemas.py) — API ga nima KELADI (...In) va nima QAYTADI (...Out).\n\nFastAPI kelgan JSON ni sxema bo'yicha avtomatik tekshiradi: maydon\nyetishmasa yoki noto'g'ri bo'lsa, route funksiyasi umuman ishlamaydi —\n422 xato qaytadi (o'zbekcha xabarlar: errors.py).\n\nAjratishning yana bir sababi — xavfsizlik: UserOut da password_hash yo'q,\ndemak u hech qachon tasodifan javobga tushib qolmaydi.\n\"\"\"\n\nfrom datetime import datetime\nfrom typing import Annotated, Literal\n\nfrom pydantic import AfterValidator, BaseModel, ConfigDict, EmailStr, Field\n\n\nclass Schema(BaseModel):\n    # str_strip_whitespace — satrlar boshidagi/oxiridagi bo'shliqlar olib tashlanadi\n    # from_attributes — SQLAlchemy obyektidan to'g'ridan-to'g'ri sxema yasash mumkin\n    model_config = ConfigDict(str_strip_whitespace=True, from_attributes=True)",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>Schema</code> — hamma sxemalar uchun umumiy ota-klass:</p>\n<ul><li><code>str_strip_whitespace=True</code> — <code>\"  Aziza  \"</code> → <code>\"Aziza\"</code>. Bo'shliqlardan iborat ism avtomatik bo'sh satrga aylanadi va \"Bo'sh bo'lmasin\" xatosini oladi.</li><li><code>from_attributes=True</code> — SQLAlchemy obyektidan (<code>User</code>) to'g'ridan-to'g'ri sxema yasash mumkin.</li></ul>\n<p>Endi auth sxemalari:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ============================ AUTH ============================\ndef _check_password_bytes(value: str) -> str:\n    # bcrypt faqat birinchi 72 BAYTni ishlatadi (kirill harflari 2 bayt)\n    if len(value.encode(\"utf-8\")) > 72:\n        raise ValueError(\"Parol juda uzun\")\n    return value\n\n\n# Qayta ishlatiladigan \"tur\": uzunlik + bayt tekshiruvi. Ro'yxatdan o'tishda ham,\n# parolni o'zgartirishda ham bir xil qoida — kod takrorlanmaydi.\nNewPassword = Annotated[str, Field(min_length=6, max_length=72), AfterValidator(_check_password_bytes)]\nFullName = Annotated[str, Field(min_length=2, max_length=100)]\n\n\nclass RegisterIn(Schema):\n    email: EmailStr\n    full_name: FullName\n    password: NewPassword\n\n\nclass ProfileIn(Schema):\n    full_name: FullName\n\n\nclass PasswordChangeIn(Schema):\n    current_password: str = Field(min_length=1)  # joriy parol — token o'g'irlangan bo'lsa ham himoya\n    new_password: NewPassword\n\n\nclass LoginIn(Schema):\n    email: EmailStr\n    password: str = Field(min_length=1)\n\n\nclass UserOut(Schema):\n    id: int\n    email: str\n    full_name: str\n    is_admin: bool\n    created_at: datetime\n\n\nclass TokenOut(Schema):\n    access_token: str\n    token_type: str = \"bearer\"\n    user: UserOut",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>EmailStr</code></strong> — email formatini tekshiradi (<code>email-validator</code> kutubxonasi).</li><li><strong><code>Field(min_length=6, max_length=72)</code></strong> — uzunlik cheklovlari.</li><li><strong><code>Annotated[...]</code></strong> — qayta ishlatiladigan \"tur\". <code>NewPassword</code> ro'yxatdan o'tishda ham, parolni o'zgartirishda ham bir xil qoida bilan ishlaydi.</li><li><strong><code>AfterValidator</code></strong> — o'zimizning tekshiruvimiz. bcrypt parolning faqat birinchi <strong>72 baytini</strong> ishlatadi, kirill harfi esa 2 bayt. Shuning uchun belgilarni emas, baytlarni sanaymiz.</li><li><strong><code>UserOut</code></strong> da <code>password_hash</code> <strong>yo'q</strong>. Javobga u hech qachon tasodifan tushib qolmaydi.</li></ul>\n<p>FastAPI kelgan JSON ni sxema bo'yicha <strong>avtomatik</strong> tekshiradi. Maydon yetishmasa yoki xato bo'lsa, route funksiyasi umuman chaqirilmaydi va <code>422</code> xato qaytadi.</p>\n<h2>2-qadam: xatolarni bir xil shaklga keltirish</h2>\n<p>FastAPI ning standart xatosi inglizcha va murakkab:</p>\n<pre class=\"snippet\"><code data-lang=\"json\">{\"detail\": [{\"type\": \"string_too_short\", \"loc\": [\"body\", \"password\"], \"msg\": \"String should have at least 6 characters\", ...}]}</code></pre>\n<p>Frontend uchun boshqa shakl qulayroq: umumiy xabar va har bir maydon uchun alohida xato.</p>\n<pre class=\"snippet\"><code data-lang=\"json\">{\"detail\": \"Ma'lumotlarda xato bor\", \"fields\": {\"password\": \"Kamida 6 belgi bo'lsin\"}}</code></pre>"
    },
    {
     "type": "code",
     "path": "backend/app/errors.py",
     "lang": "python",
     "code": "\"\"\"\nerrors.py — XATOLARNI BIR XIL SHAKLDA QAYTARISH\n-----------------------------------------------\nFrontend har qanday xatoni bir xil shaklda oladi:\n\n    { \"detail\": \"Umumiy xabar\", \"fields\": { \"email\": \"maydon xatosi\", ... } }\n\nFastAPI ning standart validatsiya xabarlari inglizcha va murakkab\nko'rinishda bo'ladi — bu yerda ularni o'zbekcha, sodda shaklga o'giramiz.\n\"\"\"\n\nfrom fastapi import Request\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import JSONResponse\n\n\nclass ApiError(Exception):\n    \"\"\"Maydon xatolari bilan birga qaytariladigan xato (masalan, 409 email band).\"\"\"\n\n    def __init__(self, status_code: int, message: str, fields: dict | None = None):\n        self.status_code = status_code\n        self.message = message\n        self.fields = fields or {}\n\n\ndef _translate(error: dict) -> str:\n    \"\"\"Pydantic xato turini o'zbekcha matnga aylantiradi.\"\"\"\n    kind = error[\"type\"]\n    ctx = error.get(\"ctx\", {})\n    field = str(error[\"loc\"][-1]) if error[\"loc\"] else \"\"\n\n    if kind == \"missing\":\n        return \"Majburiy maydon\"\n    if kind == \"string_too_short\":\n        return \"Bo'sh bo'lmasin\" if ctx.get(\"min_length\") == 1 else f\"Kamida {ctx.get('min_length')} belgi bo'lsin\"\n    if kind == \"string_too_long\":\n        return f\"Ko'pi bilan {ctx.get('max_length')} belgi bo'lsin\"\n    if kind == \"greater_than_equal\":\n        return f\"{ctx.get('ge')} dan kichik bo'lmasin\"\n    if kind == \"less_than_equal\":\n        return f\"{ctx.get('le')} dan katta bo'lmasin\"\n    if kind in (\"int_parsing\", \"int_type\", \"int_from_float\"):\n        return \"Butun son kiriting\"\n    if kind == \"string_pattern_mismatch\":\n        return \"Telefon raqami noto'g'ri\" if field == \"phone\" else \"Format noto'g'ri\"\n    if kind == \"literal_error\":\n        return \"Ruxsat etilmagan qiymat\"\n    if kind == \"too_short\":\n        return \"Kamida bitta element bo'lsin\"\n    if kind == \"too_long\":\n        return \"Elementlar soni juda ko'p\"\n    if kind == \"value_error\":\n        if field == \"email\":\n            return \"Email manzili noto'g'ri\"\n        # o'zimiz yozgan ValueError(\"...\") xabari: \"Value error, ...\" ko'rinishida keladi\n        return error[\"msg\"].removeprefix(\"Value error, \")\n    return \"Qiymat noto'g'ri\"\n\n\nasync def validation_error_handler(request: Request, exc: RequestValidationError):\n    fields: dict[str, str] = {}\n    for error in exc.errors():\n        if error[\"type\"] == \"json_invalid\":\n            return JSONResponse(status_code=422, content={\"detail\": \"So'rov tanasi noto'g'ri JSON\", \"fields\": {}})\n        # loc = (\"body\", \"items\", 0, \"quantity\") -> \"items.0.quantity\"\n        key = \".\".join(str(part) for part in error[\"loc\"][1:]) or \"_\"\n        fields.setdefault(key, _translate(error))  # har maydon uchun birinchi xato\n    return JSONResponse(status_code=422, content={\"detail\": \"Ma'lumotlarda xato bor\", \"fields\": fields})\n\n\nasync def api_error_handler(request: Request, exc: ApiError):\n    return JSONResponse(status_code=exc.status_code, content={\"detail\": exc.message, \"fields\": exc.fields})",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>ApiError</code></strong> — o'zimizning xato klassi. Masalan, <code>raise ApiError(409, \"Email band\", {\"email\": \"Bu email band\"})</code>.</li><li><strong><code>_translate</code></strong> — Pydantic xato turini (<code>string_too_short</code>, <code>missing</code>, ...) o'zbekcha matnga aylantiradi.</li><li><strong><code>validation_error_handler</code></strong> — <code>422</code> xatolarni bizning shaklga o'giradi. <code>loc</code> = <code>(\"body\", \"items\", 0, \"quantity\")</code> kaliti <code>\"items.0.quantity\"</code> ga aylanadi.</li><li><strong><code>api_error_handler</code></strong> — <code>ApiError</code> ni JSON javobga aylantiradi.</li></ul>\n<h2>3-qadam: parol va token</h2>\n<p><code>security.py</code> ni ham qismlarga bo'lib yozamiz. Fayl boshi:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/security.py",
     "lang": "python",
     "code": "\"\"\"\nsecurity.py — PAROL VA JWT TOKEN\n--------------------------------\n1) Parol bcrypt bilan xeshlanadi (bazada faqat xesh turadi).\n2) Login muvaffaqiyatli bo'lsa — JWT token beriladi.\n3) get_current_user / require_admin — himoyalangan route lar uchun\n   FastAPI \"dependency\" lari.\n\nJWT (JSON Web Token) nima?  Uch qismdan iborat satr:  header.payload.imzo\n  payload = {\"sub\": \"5\", \"pwd\": \"9f2c...\", \"ver\": 0, \"exp\": 1767430000}\n            -> foydalanuvchi id si, parol muhri, sessiyalar avlodi va muddati\n  imzo    = SECRET_KEY bilan hisoblangan \"muhr\"\nServer tokenni bazada SAQLAMAYDI: kelgan tokenning imzosini tekshirish\nkifoya. Kimdir payload ni o'zgartirsa (masalan, sub ni boshqa id ga),\nimzo mos kelmay qoladi va token rad etiladi.\n\"\"\"\n\nimport hashlib\nimport hmac\nfrom datetime import datetime, timedelta, timezone\n\nimport bcrypt\nimport jwt\nfrom fastapi import Depends, HTTPException, status\nfrom fastapi.security import HTTPAuthorizationCredentials, HTTPBearer\nfrom sqlalchemy.orm import Session\n\nfrom .config import ACCESS_TOKEN_MINUTES, JWT_ALGORITHM, SECRET_KEY\nfrom .database import get_db\nfrom .models import User",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<h3>Parol: bcrypt</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/security.py",
     "lang": "python",
     "code": "# ------------------------------ PAROL ------------------------------\ndef hash_password(password: str) -> str:\n    # gensalt() — har safar yangi tasodifiy \"tuz\"; u xesh ichida saqlanadi\n    return bcrypt.hashpw(password.encode(\"utf-8\"), bcrypt.gensalt()).decode(\"utf-8\")\n\n\ndef verify_password(password: str, password_hash: str) -> bool:\n    try:\n        return bcrypt.checkpw(password.encode(\"utf-8\"), password_hash.encode(\"utf-8\"))\n    except ValueError:  # masalan, 72 baytdan uzun parol\n        return False",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Parol bazada <strong>ochiq holda saqlanmaydi</strong>. Baza o'g'irlansa ham, parollar ko'rinmasligi kerak.</p>\n<ul><li><code>bcrypt.hashpw(parol, gensalt())</code> → <code>$2b$12$Kx9...</code> ko'rinishidagi <strong>xesh</strong>. Xeshdan parolni tiklab bo'lmaydi.</li><li><code>gensalt()</code> — har safar yangi tasodifiy <strong>tuz</strong>. Ikki odamning paroli bir xil bo'lsa ham, xeshlari har xil chiqadi.</li><li>bcrypt ataylab <strong>sekin</strong> ishlaydi (bitta xesh ~0.2 soniya). Foydalanuvchi buni sezmaydi, parolni ketma-ket taxmin qilib ko'radigan buzg'unchi esa juda sekinlashadi.</li><li><code>verify_password</code> — kiritilgan parolni xeshlab, saqlangan xesh bilan solishtiradi.</li></ul>\n<h3>Token: JWT</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/security.py",
     "lang": "python",
     "code": "# ------------------------------ TOKEN ------------------------------\ndef _password_stamp(password_hash: str) -> str:\n    \"\"\"\n    Parol xeshidan olingan qisqa \"muhr\" — tokenga yoziladi.\n\n    Muammo: JWT serverda saqlanmaydi, demak uni muddatidan oldin \"bekor qilib\"\n    bo'lmaydi. Parolni o'zgartirgan odamning eski tokeni (masalan, o'g'irlangani)\n    24 soat ishlayverardi.\n    Yechim: parol o'zgarsa — xesh o'zgaradi — muhr o'zgaradi. get_current_user\n    tokendagi muhrni hozirgisi bilan solishtiradi: eski tokenlarning hammasi rad etiladi.\n\n    HMAC (SECRET_KEY bilan) — muhrdan na xeshni, na parolni tiklab bo'lmaydi.\n    \"\"\"\n    return hmac.new(SECRET_KEY.encode(), password_hash.encode(), hashlib.sha256).hexdigest()[:16]\n\n\ndef create_access_token(user: User) -> str:\n    payload = {\n        \"sub\": str(user.id),  # \"subject\" — token kimga tegishli\n        \"pwd\": _password_stamp(user.password_hash),\n        \"ver\": user.token_version,  # \"boshqa qurilmalardan chiqish\" uni oshiradi\n        \"exp\": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_MINUTES),\n    }\n    return jwt.encode(payload, SECRET_KEY, algorithm=JWT_ALGORITHM)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><strong>JWT</strong> (JSON Web Token) — nuqta bilan ajratilgan uch qismli satr: <code>header.payload.imzo</code>.</p>\n<pre class=\"snippet\"><code data-lang=\"text\">eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiI1IiwicHdkIjoiOWYy...  . 3kQ8x...\n     header                    payload                   imzo</code></pre>\n<ul><li><strong>payload</strong> — ma'lumot: <code>sub</code> (foydalanuvchi id si), <code>exp</code> (tugash vaqti) va bizning <code>pwd</code>, <code>ver</code> maydonlarimiz. Bu qism <strong>shifrlanmagan</strong>, istalgan odam o'qiy oladi. Unga maxfiy narsa yozilmaydi.</li><li><strong>imzo</strong> — <code>SECRET_KEY</code> bilan hisoblanadi. Kimdir payload ni o'zgartirsa (masalan, <code>sub</code> ni boshqa id ga), imzo mos kelmay qoladi va server tokenni rad etadi.</li></ul>\n<p>Server tokenni bazada <strong>saqlamaydi</strong>: imzoni tekshirish kifoya. Buning kamchiligi bor: tokenni muddatidan oldin \"bekor qilib\" bo'lmaydi. <code>pwd</code> (parol muhri) va <code>ver</code> (sessiyalar avlodi) maydonlari shu muammoni hal qiladi, ularni keyingi darsda ishlatamiz.</p>\n<h2>4-qadam: auth router</h2>\n<p>Route larni mavzu bo'yicha alohida fayllarga ajratamiz: <code>routers/auth.py</code>, <code>routers/books.py</code>... Har biri <code>APIRouter</code> yaratadi, <code>main.py</code> esa ularni yig'adi.</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": "New-Item -ItemType Directory -Force app\\routers"
    },
    {
     "type": "code",
     "path": "backend/app/routers/__init__.py",
     "lang": "python",
     "code": "# API yo'llari (routes) shu papkada: har bir fayl — bitta mavzu.",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Hozircha router da faqat ro'yxatdan o'tish va kirish bor. Profil manzillari keyingi darsda qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/auth.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/auth.py — RO'YXATDAN O'TISH, KIRISH VA PROFIL\n-----------------------------------------------------\n  POST /api/auth/register     {email, full_name, password}         -> 201 {access_token, user}\n  POST /api/auth/login        {email, password}                    -> 200 {access_token, user}\n\n\"Chiqish\" (logout) uchun server kerak emas: JWT bazada saqlanmaydi,\nfrontend tokenni localStorage dan o'chirsa — kifoya.\n\"\"\"\n\nfrom fastapi import APIRouter, Depends, HTTPException, status\nfrom sqlalchemy import select\nfrom sqlalchemy.orm import Session\n\nfrom ..database import get_db\nfrom ..errors import ApiError\nfrom ..models import User\nfrom ..schemas import LoginIn, RegisterIn, TokenOut\nfrom ..security import create_access_token, hash_password, verify_password\n\nrouter = APIRouter(prefix=\"/api/auth\", tags=[\"Auth\"])\n\n\n@router.post(\"/register\", response_model=TokenOut, status_code=status.HTTP_201_CREATED)\ndef register(data: RegisterIn, db: Session = Depends(get_db)):\n    # data — allaqachon tekshirilgan RegisterIn obyekti (email formati, uzunliklar...)\n    email = data.email.lower()\n\n    if db.scalar(select(User).where(User.email == email)):\n        raise ApiError(409, \"Bu email bilan allaqachon ro'yxatdan o'tilgan\", {\"email\": \"Bu email band\"})\n\n    # Yangi foydalanuvchi har doim ODDIY foydalanuvchi. Admin faqat seed.py orqali.\n    user = User(email=email, full_name=data.full_name, password_hash=hash_password(data.password))\n    db.add(user)\n    db.commit()       # INSERT shu yerda bazaga yoziladi\n    db.refresh(user)  # bazadan id va created_at ni qayta o'qiymiz\n\n    return {\"access_token\": create_access_token(user), \"user\": user}\n\n\n@router.post(\"/login\", response_model=TokenOut)\ndef login(data: LoginIn, db: Session = Depends(get_db)):\n    user = db.scalar(select(User).where(User.email == data.email.lower()))\n\n    # \"Email yo'q\" va \"parol xato\" holatlari uchun bir xil xabar — begona odam\n    # qaysi emaillar ro'yxatdan o'tganini bilib ololmasligi uchun.\n    if user is None or not verify_password(data.password, user.password_hash):\n        raise HTTPException(status_code=401, detail=\"Email yoki parol noto'g'ri\")\n\n    return {\"access_token\": create_access_token(user), \"user\": user}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Diqqat qiling:</p>\n<ul><li><strong><code>data: RegisterIn</code></strong> — FastAPI so'rov tanasini (JSON) shu sxema bilan tekshiradi. Funksiya ichida <code>data</code> allaqachon to'g'ri ma'lumot.</li><li><strong><code>response_model=TokenOut</code></strong> — javob shu sxema orqali o'tadi. <code>user</code> obyektidan faqat <code>UserOut</code> dagi maydonlar olinadi, <code>password_hash</code> chiqmaydi.</li><li><strong><code>status_code=201</code></strong> — \"yaratildi\".</li><li><strong><code>409 Conflict</code></strong> — email band. Xato maydon bilan qaytadi, shuning uchun frontend uni aynan email maydoni ostida ko'rsata oladi.</li><li><strong>Login da bir xil xabar</strong> — \"bunday email yo'q\" desak, buzg'unchi qaysi emaillar ro'yxatdan o'tganini bilib oladi.</li><li><code>email.lower()</code> — <code>Aziza@Mail.uz</code> va <code>aziza@mail.uz</code> bitta foydalanuvchi.</li><li><code>db.commit()</code> — o'zgarishlar faqat shu yerda bazaga yoziladi. <code>db.refresh(user)</code> — baza bergan <code>id</code> va <code>created_at</code> ni qayta o'qiydi.</li></ul>\n<h2>5-qadam: router ni ulash</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# API route lari\napp.include_router(auth.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      17,
      23,
      24,
      41,
      42,
      45,
      46,
      47,
      48,
      49,
      50,
      51
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>Swagger da sinab ko'rish</h2>\n<p><a href=\"http://127.0.0.1:8000/docs\" target=\"_blank\" rel=\"noopener\">http://127.0.0.1:8000/docs</a> ni oching. \"Auth\" guruhi paydo bo'ldi.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><code>POST /api/auth/register</code> → <strong>Try it out</strong> → tanaga quyidagini yozib, <strong>Execute</strong> bosing: <code>{\"email\": \"aziza@example.com\", \"full_name\": \"Aziza Karimova\", \"password\": \"salom123\"}</code> Javob <strong>201</strong> bo'ladi: ichida <code>access_token</code> va <code>user</code> bor, <code>password_hash</code> esa yo'q.</li><li>Xuddi shu so'rovni qayta yuboring → <strong>409</strong>, <code>{\"detail\": \"...\", \"fields\": {\"email\": \"Bu email band\"}}</code>.</li><li>Parolni <code>\"123\"</code> qiling → <strong>422</strong>, <code>\"fields\": {\"password\": \"Kamida 6 belgi bo'lsin\"}</code>.</li><li><code>POST /api/auth/login</code> ga to'g'ri email va parolni yuboring → <strong>200</strong> va token. Noto'g'ri parol bilan → <strong>401</strong> \"Email yoki parol noto'g'ri\".</li></ol></div>\n<h3>Token ichini ko'rish</h3>\n<p>Token ichida nima borligini Python bilan ko'ring (<code>backend</code> papkasida). Tokenni begona saytlarga joylamang: u parol bilan teng, uni olgan odam siz nomingizdan ish qila oladi.</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python -c \"import base64, json, sys; p = sys.argv[1].split('.')[1]; print(json.loads(base64.urlsafe_b64decode(p + '=' * (-len(p) % 4))))\" \"BU_YERGA_TOKEN\""
    },
    {
     "type": "html",
     "html": "<p>Natija <code>{'sub': '1', 'pwd': '...', 'ver': 0, 'exp': 1767...}</code> ko'rinishida bo'ladi. Payload ochiq o'qiladi, lekin imzosiz uni o'zgartirib bo'lmaydi.</p>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>ImportError: cannot import name ...</code> — <code>schemas.py</code> yoki <code>security.py</code> da qism tushib qolgan. Fayllar tuzilmasini darslikdagi bilan solishtiring.</li><li><strong>500 Internal Server Error</strong> — terminaldagi xato matnini (traceback) o'qing. Oxirgi qatorlarda xato qaysi fayl va qatorda ekani yoziladi.</li></ul></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py  ◀ shu darsda\n│   │   │   └── auth.py  ◀ shu darsda\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py  ◀ shu darsda\n│   │   ├── main.py  ◀ shu darsda\n│   │   ├── models.py\n│   │   ├── schemas.py  ◀ shu darsda\n│   │   └── security.py  ◀ shu darsda\n│   ├── .env.example\n│   └── requirements.txt\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   └── db-stop.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "backend/app/errors.py",
    "backend/app/main.py",
    "backend/app/routers/__init__.py",
    "backend/app/routers/auth.py",
    "backend/app/schemas.py",
    "backend/app/security.py"
   ]
  },
  {
   "n": 6,
   "slug": "06-himoyalangan-api",
   "title": "Himoyalangan API va profil",
   "module": "Backend",
   "goal": "Token orqali foydalanuvchini aniqlash, faqat kirganlar va faqat admin uchun manzillar, profil va parolni o'zgartirish.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Token berishni o'rgandik. Endi uni <strong>tekshirishni</strong> o'rganamiz. Frontend har bir so'rovga tokenni shunday sarlavhada qo'shib yuboradi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1Ii...</code></pre>\n<p>Server sarlavhani o'qiydi, imzoni tekshiradi va foydalanuvchini topadi. Bu ishni har bir route da qayta yozmaslik uchun bitta <strong>dependency</strong> yaratamiz.</p>\n<h2>1-qadam: <code>get_current_user</code> va <code>require_admin</code></h2>\n<p><code>security.py</code> ning <strong>oxiriga</strong> qo'shing:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/security.py",
     "lang": "python",
     "code": "# \"Authorization: Bearer <token>\" sarlavhasini o'qiydi.\n# auto_error=False — sarlavha bo'lmasa, o'zimiz o'zbekcha xato qaytaramiz.\n# Bu obyekt Swagger (/docs) sahifasida \"Authorize\" tugmasini ham paydo qiladi.\nbearer_scheme = HTTPBearer(auto_error=False)\n\n\ndef _unauthorized(message: str) -> HTTPException:\n    return HTTPException(\n        status_code=status.HTTP_401_UNAUTHORIZED,\n        detail=message,\n        headers={\"WWW-Authenticate\": \"Bearer\"},\n    )\n\n\ndef get_current_user(\n    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),\n    db: Session = Depends(get_db),\n) -> User:\n    \"\"\"Tokenni tekshiradi va foydalanuvchini qaytaradi. Route da:  user = Depends(get_current_user)\"\"\"\n    if credentials is None:\n        raise _unauthorized(\"Avval tizimga kiring\")\n\n    try:\n        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[JWT_ALGORITHM])\n        user_id = int(payload[\"sub\"])\n    except jwt.ExpiredSignatureError:\n        raise _unauthorized(\"Sessiya muddati tugagan, qaytadan kiring\")\n    except (jwt.InvalidTokenError, KeyError, ValueError):\n        raise _unauthorized(\"Token yaroqsiz, qaytadan kiring\")\n\n    user = db.get(User, user_id)\n    if user is None:  # token to'g'ri, lekin foydalanuvchi o'chirilgan\n        raise _unauthorized(\"Foydalanuvchi topilmadi\")\n    # Token berilgandan keyin parol o'zgargan bo'lsa — token endi ishlamaydi.\n    # compare_digest — vaqt bo'yicha \"sizdirmaydigan\" solishtirish.\n    if not hmac.compare_digest(str(payload.get(\"pwd\", \"\")), _password_stamp(user.password_hash)):\n        raise _unauthorized(\"Parol o'zgartirilgan, qaytadan kiring\")\n    # \"Boshqa qurilmalardan chiqish\" bosilgan bo'lsa — token_version oshgan, tokendagi\n    # \"ver\" esa eski. .get(\"ver\", 0): bu imkoniyatdan oldin berilgan tokenlarda \"ver\"\n    # yo'q — ular token_version 0 ekan (hech kim chiqib ketmagan) ishlayveradi.\n    if payload.get(\"ver\", 0) != user.token_version:\n        raise _unauthorized(\"Sessiya boshqa qurilmadan yopilgan, qaytadan kiring\")\n    return user\n\n\ndef require_admin(user: User = Depends(get_current_user)) -> User:\n    \"\"\"Faqat admin o'ta oladi. Avval get_current_user ishlaydi (zanjir).\"\"\"\n    if not user.is_admin:\n        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=\"Bu amal faqat admin uchun\")\n    return user",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Tekshiruv bosqichma-bosqich:</p>\n<ol><li><strong>Sarlavha bormi?</strong> Yo'q bo'lsa — <code>401 Avval tizimga kiring</code>.</li><li><strong>Imzo va muddat.</strong> <code>jwt.decode</code> imzo noto'g'ri yoki muddat o'tgan bo'lsa xato beradi. <code>401</code>.</li><li><strong>Foydalanuvchi bormi?</strong> Token to'g'ri bo'lishi mumkin, lekin foydalanuvchi o'chirilgan bo'lishi mumkin.</li><li><strong>Parol muhri (<code>pwd</code>).</strong> Token berilgandan keyin parol o'zgargan bo'lsa, xesh ham, muhr ham o'zgaradi. Eski tokenlar (masalan, o'g'irlangani) darhol ishlamay qoladi.</li><li><strong>Sessiyalar avlodi (<code>ver</code>).</strong> \"Boshqa qurilmalardan chiqish\" bosilsa, <code>token_version</code> bittaga oshadi. Eski raqamli tokenlar rad etiladi.</li></ol>\n<p><code>hmac.compare_digest</code> — oddiy <code>==</code> o'rniga \"vaqt bo'yicha sizdirmaydigan\" solishtirish. <code>==</code> birinchi farq qilgan belgida to'xtaydi. Javob vaqtini o'lchab, muhrni harfma-harf taxmin qilish nazariy jihatdan mumkin bo'lib qoladi.</p>\n<p><strong><code>require_admin</code></strong> — dependency <strong>zanjiri</strong>: u o'zi <code>Depends(get_current_user)</code> dan foydalanadi. Avval foydalanuvchi aniqlanadi, keyin admin ekani tekshiriladi.</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Kod</th><th>Ma'nosi</th><th>Qachon</th></tr></thead><tbody><tr><td><code>401 Unauthorized</code></td><td>\"Siz kimsiz?\"</td><td>token yo'q, yaroqsiz yoki muddati o'tgan</td></tr><tr><td><code>403 Forbidden</code></td><td>\"Bilaman kimsiz, lekin mumkin emas\"</td><td>oddiy foydalanuvchi admin amalini so'rasa</td></tr></tbody></table></div>\n<h2>2-qadam: profil manzillari</h2>\n<p><code>routers/auth.py</code> ni to'liq ko'rinishga keltiramiz. Yangi qatorlar yashil:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/auth.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/auth.py — RO'YXATDAN O'TISH, KIRISH VA PROFIL\n-----------------------------------------------------\n  POST /api/auth/register     {email, full_name, password}         -> 201 {access_token, user}\n  POST /api/auth/login        {email, password}                    -> 200 {access_token, user}\n  GET  /api/auth/me           (token bilan)                        -> 200 user\n  PUT  /api/auth/me           {full_name}                          -> 200 user\n  PUT  /api/auth/me/password  {current_password, new_password}     -> 200 {access_token, user}\n  POST /api/auth/logout-others                                     -> 200 {access_token, user}\n\n\"Chiqish\" (logout) uchun server kerak emas: JWT bazada saqlanmaydi,\nfrontend tokenni localStorage dan o'chirsa — kifoya. Lekin BOSHQA qurilmadagi\ntokenni frontend o'chira olmaydi — buning uchun /logout-others bor.\n\"\"\"\n\nfrom fastapi import APIRouter, Depends, HTTPException, status\nfrom sqlalchemy import select\nfrom sqlalchemy.orm import Session\n\nfrom ..database import get_db\nfrom ..errors import ApiError\nfrom ..models import User\nfrom ..schemas import LoginIn, PasswordChangeIn, ProfileIn, RegisterIn, TokenOut, UserOut\nfrom ..security import create_access_token, get_current_user, hash_password, verify_password\n\nrouter = APIRouter(prefix=\"/api/auth\", tags=[\"Auth\"])\n\n\n@router.post(\"/register\", response_model=TokenOut, status_code=status.HTTP_201_CREATED)\ndef register(data: RegisterIn, db: Session = Depends(get_db)):\n    # data — allaqachon tekshirilgan RegisterIn obyekti (email formati, uzunliklar...)\n    email = data.email.lower()\n\n    if db.scalar(select(User).where(User.email == email)):\n        raise ApiError(409, \"Bu email bilan allaqachon ro'yxatdan o'tilgan\", {\"email\": \"Bu email band\"})\n\n    # Yangi foydalanuvchi har doim ODDIY foydalanuvchi. Admin faqat seed.py orqali.\n    user = User(email=email, full_name=data.full_name, password_hash=hash_password(data.password))\n    db.add(user)\n    db.commit()       # INSERT shu yerda bazaga yoziladi\n    db.refresh(user)  # bazadan id va created_at ni qayta o'qiymiz\n\n    return {\"access_token\": create_access_token(user), \"user\": user}\n\n\n@router.post(\"/login\", response_model=TokenOut)\ndef login(data: LoginIn, db: Session = Depends(get_db)):\n    user = db.scalar(select(User).where(User.email == data.email.lower()))\n\n    # \"Email yo'q\" va \"parol xato\" holatlari uchun bir xil xabar — begona odam\n    # qaysi emaillar ro'yxatdan o'tganini bilib ololmasligi uchun.\n    if user is None or not verify_password(data.password, user.password_hash):\n        raise HTTPException(status_code=401, detail=\"Email yoki parol noto'g'ri\")\n\n    return {\"access_token\": create_access_token(user), \"user\": user}\n\n\n@router.get(\"/me\", response_model=UserOut)\ndef me(user: User = Depends(get_current_user)):\n    # get_current_user tokenni tekshirib, foydalanuvchini topib berdi\n    return user\n\n\n@router.put(\"/me\", response_model=UserOut)\ndef update_me(data: ProfileIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    # Faqat ism. Email va is_admin ni bu yerdan o'zgartirib bo'lmaydi —\n    # ProfileIn sxemasida ular yo'q, yuborilsa ham e'tiborsiz qoldiriladi.\n    user.full_name = data.full_name\n    db.commit()\n    return user\n\n\n@router.put(\"/me/password\", response_model=TokenOut)\ndef change_password(data: PasswordChangeIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    # Joriy parol so'raladi: kimdir tokenni o'g'irlagan yoki ochiq qolgan\n    # kompyuterga o'tirgan bo'lsa ham, parolni bilmasdan uni almashtira olmaydi.\n    # 400 (401 emas!): 401 frontendda \"sessiya tugadi\" deb tushuniladi va\n    # foydalanuvchini tizimdan chiqarib yuboradi.\n    if not verify_password(data.current_password, user.password_hash):\n        raise ApiError(400, \"Joriy parol noto'g'ri\", {\"current_password\": \"Parol noto'g'ri\"})\n    if verify_password(data.new_password, user.password_hash):\n        raise ApiError(422, \"Ma'lumotlarda xato bor\", {\"new_password\": \"Yangi parol eskisidan farq qilsin\"})\n\n    user.password_hash = hash_password(data.new_password)\n    db.commit()\n\n    # Xesh o'zgardi -> tokendagi \"parol muhri\" ham o'zgardi -> BARCHA eski tokenlar\n    # (boshqa qurilmalardagilar ham) endi yaroqsiz. Shu qurilma tizimdan chiqib\n    # ketmasligi uchun yangi token beramiz.\n    return {\"access_token\": create_access_token(user), \"user\": user}\n\n\n@router.post(\"/logout-others\", response_model=TokenOut)\ndef logout_other_devices(db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    # Masalan, kutubxona kompyuterida chiqishni unutgan bo'lsa. Parol o'zgarmaydi —\n    # faqat token_version +1. Tokendagi \"ver\" endi mos kelmaydi -> HAMMA eski tokenlar\n    # (shu qurilmadagisi ham) rad etiladi. Shu qurilma yangi token olib, tizimda qoladi.\n    user.token_version += 1\n    db.commit()\n    return {\"access_token\": create_access_token(user), \"user\": user}",
     "mode": "replace",
     "hl": [
      6,
      7,
      8,
      9,
      12,
      13,
      23,
      24,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80,
      81,
      82,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100,
      101
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>user: User = Depends(get_current_user)</code></strong> — shu parametrning o'zi manzilni himoyalaydi. Token yo'q bo'lsa, funksiya chaqirilmaydi.</li><li><strong><code>PUT /me</code></strong> — faqat ism o'zgaradi. Kimdir JSON ga <code>\"is_admin\": true</code> qo'shib yuborsa ham, <code>ProfileIn</code> sxemasida bunday maydon yo'q, u shunchaki e'tiborsiz qoldiriladi.</li><li><strong><code>PUT /me/password</code></strong>:<ul><li>joriy parol so'raladi. Kimdir ochiq qolgan kompyuterga o'tirsa ham, parolni bilmasdan uni almashtira olmaydi;</li><li>noto'g'ri joriy parol uchun <strong>400</strong>, 401 emas. Frontend 401 ni \"sessiya tugadi\" deb tushunadi va foydalanuvchini tizimdan chiqarib yuboradi;</li><li>parol o'zgargach <strong>yangi token</strong> qaytadi. Boshqa qurilmalardagi tokenlar yaroqsiz bo'ladi, bu qurilma esa tizimda qoladi.</li></ul></li><li><strong><code>POST /logout-others</code></strong> — <code>token_version += 1</code>. Hamma eski tokenlar (shu qurilmadagisi ham) yaroqsiz bo'ladi. Shu qurilma yangi token oladi.</li></ul>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Nega \"chiqish\" (logout) uchun manzil yo'q?</div><p>JWT serverda saqlanmaydi, shuning uchun serverda \"o'chiradigan\" narsa ham yo'q. Frontend tokenni <code>localStorage</code> dan o'chirsa, kifoya. Lekin <strong>boshqa</strong> qurilmadagi tokenni frontend o'chira olmaydi. Buning uchun <code>/logout-others</code> bor.</p></div>\n<h2>Swagger da sinash</h2>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\uvicorn app.main:app --reload"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><code>GET /api/auth/me</code> ni tokensiz chaqiring → <strong>401</strong> <code>\"Avval tizimga kiring\"</code>.</li><li><code>POST /api/auth/login</code> bilan token oling (5-darsdagi foydalanuvchi). Javobdagi <code>access_token</code> qiymatini nusxalang.</li><li>Sahifa tepasidagi <strong>Authorize</strong> 🔓 tugmasini bosing, tokenni joylab <strong>Authorize</strong> bosing. Endi Swagger har so'rovga <code>Authorization</code> sarlavhasini o'zi qo'shadi.</li><li><code>GET /api/auth/me</code> → <strong>200</strong>, ma'lumotlaringiz chiqadi.</li><li><code>PUT /api/auth/me</code> bilan <code>{\"full_name\": \"Aziza K.\"}</code> yuboring → ism o'zgaradi.</li><li><code>POST /api/auth/logout-others</code> ni chaqiring, keyin <strong>eski</strong> token bilan <code>GET /me</code> ni qayta chaqiring → <strong>401</strong> <code>\"Sessiya boshqa qurilmadan yopilgan...\"</code>. Yangi token (javobdagi) bilan Authorize qilsangiz, yana ishlaydi.</li></ol></div>\n<p>Hozircha admin yo'q. Saytda ro'yxatdan o'tgan har kim oddiy foydalanuvchi bo'ladi. Admin keyingi darsda <code>seed.py</code> orqali yaratiladi.</p>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   └── auth.py  ◀ shu darsda\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py  ◀ shu darsda\n│   ├── .env.example\n│   └── requirements.txt\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   └── db-stop.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "backend/app/routers/auth.py",
    "backend/app/security.py"
   ]
  },
  {
   "n": 7,
   "slug": "07-seed",
   "title": "Namuna ma'lumotlar va admin (seed.py)",
   "module": "Backend",
   "goal": "Bazani bitta buyruq bilan admin, kategoriyalar, kitoblar va sharhlar bilan to'ldirish.",
   "time": "20 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Bo'sh do'kon bilan ishlash noqulay: har safar kitoblarni qo'lda qo'shish kerak bo'ladi. Shuning uchun <strong>seed</strong> skript yozamiz. U bazaga boshlang'ich ma'lumotlarni \"ekadi\" (inglizcha <em>seed</em> — urug').</p>\n<p>Yana bir muhim vazifa: <strong>admin</strong> faqat shu skript orqali yaratiladi. Saytda ro'yxatdan o'tgan har kim oddiy foydalanuvchi bo'ladi. Aks holda istalgan odam o'zini admin qilib ro'yxatdan o'tkazib olardi.</p>\n<h2>seed.py</h2>\n<p>Skript <code>app</code> papkasida emas, <code>backend</code> papkasida turadi: u server emas, alohida ishga tushiriladigan dastur.</p>"
    },
    {
     "type": "code",
     "path": "backend/seed.py",
     "lang": "python",
     "code": "r\"\"\"\nseed.py — BAZANI BOSHLANG'ICH MA'LUMOTLAR BILAN TO'LDIRISH\n----------------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\python seed.py\n\n1) Admin akkaunt yaratadi (email va parol — backend/.env dagi ADMIN_EMAIL,\n   ADMIN_PASSWORD). Saytda ro'yxatdan o'tganlar doim oddiy foydalanuvchi\n   bo'ladi — admin faqat shu yo'l bilan paydo bo'ladi.\n2) Kitoblar jadvali bo'sh bo'lsa — namuna kategoriyalar, kitoblar va sharhlar\n   qo'shadi. Sharhlar uchun 3 ta namuna o'quvchi yaratiladi: ularning paroli\n   tasodifiy va hech qayerga yozilmaydi, ya'ni ular nomidan kirib bo'lmaydi.\n\nQayta ishga tushirish xavfsiz: bor narsani takror qo'shmaydi.\n\nBazani NOLDAN boshlash (barcha foydalanuvchi, buyurtma va kitoblar o'chadi!):\n    .\\.venv\\Scripts\\python seed.py --reset\n\"\"\"\n\nimport os\nimport secrets\nimport shutil\nimport sys\n\nfrom sqlalchemy import func, select\n\nfrom app.config import UPLOAD_DIR\nfrom app.database import Base, SessionLocal, engine, init_db\nfrom app.models import Book, Category, Review, User\nfrom app.security import hash_password\n\nCATEGORIES = [\"Badiiy adabiyot\", \"Bolalar adabiyoti\", \"Dasturlash\", \"Tarix\", \"Ilmiy-ommabop\"]\n\n# (nomi, muallifi, kategoriyasi, narxi so'mda, ombordagi soni, tavsifi)\n# Dasturlash, tarix va ilmiy-ommabop kitoblar — o'quv uchun to'qilgan namunalar.\nBOOKS = [\n    (\"O'tkan kunlar\", \"Abdulla Qodiriy\", \"Badiiy adabiyot\", 65000, 12,\n     \"O'zbek adabiyotidagi ilk roman: XIX asr Toshkent va Marg'ilon hayoti fonida sevgi va sadoqat haqida.\"),\n    (\"Mehrobdan chayon\", \"Abdulla Qodiriy\", \"Badiiy adabiyot\", 58000, 7,\n     \"Qo'qon xonligi davri: saroy hayoti, adolat va hiyla haqida tarixiy roman.\"),\n    (\"Kecha va kunduz\", \"Cho'lpon\", \"Badiiy adabiyot\", 62000, 2,\n     \"Jadidlar davri, ayol taqdiri va jamiyatdagi o'zgarishlar haqida roman.\"),\n    (\"Ufq\", \"Said Ahmad\", \"Badiiy adabiyot\", 70000, 5,\n     \"Urush va undan keyingi yillarda qishloq odamlarining hayoti haqida trilogiya.\"),\n    (\"Shum bola\", \"G'afur G'ulom\", \"Bolalar adabiyoti\", 45000, 15,\n     \"Sho'x bolaning sarguzashtlari orqali eski shahar hayotini kulgili tasvirlaydigan qissa.\"),\n    (\"Sariq devni minib\", \"Xudoyberdi To'xtaboyev\", \"Bolalar adabiyoti\", 48000, 0,\n     \"Sehrli qalpoqcha topib olgan dangasa bolaning kulgili sarguzashtlari.\"),\n    (\"Python: birinchi qadamlar\", \"Jasur Karimov\", \"Dasturlash\", 95000, 20,\n     \"Dasturlashni noldan boshlovchilar uchun: o'zgaruvchilar, sikllar, funksiyalar va kichik loyihalar.\"),\n    (\"JavaScript va veb-sahifalar\", \"Malika Rahimova\", \"Dasturlash\", 99000, 3,\n     \"HTML sahifani jonlantirish: DOM, hodisalar, fetch va oddiy veb-ilova yasash.\"),\n    (\"SQL va ma'lumotlar bazalari\", \"Bekzod Aliyev\", \"Dasturlash\", 89000, 10,\n     \"Jadvallar, so'rovlar, JOIN va indekslar — PostgreSQL misolida.\"),\n    (\"Buyuk Ipak yo'li\", \"Nodira Qosimova\", \"Tarix\", 75000, 6,\n     \"Sharq va G'arbni bog'lagan savdo yo'li: shaharlar, karvonlar va madaniyatlar almashinuvi.\"),\n    (\"Koinot sirlari\", \"Sardor Yusupov\", \"Ilmiy-ommabop\", 82000, 8,\n     \"Yulduzlar, sayyoralar va galaktikalar haqida sodda tilda hikoya.\"),\n    (\"Odam tanasi qanday ishlaydi\", \"Dilnoza Ergasheva\", \"Ilmiy-ommabop\", 68000, 1,\n     \"Yurak, miya va boshqa a'zolar qanday ishlashini rasmlar bilan tushuntiruvchi kitob.\"),\n]\n\n# Namuna o'quvchilar va ularning sharhlari: (kitob nomi, o'quvchi raqami, baho, matn)\nREVIEWERS = [\"Aziza Karimova\", \"Jasur Toshmatov\", \"Dilshod Nazarov\"]\nREVIEWS = [\n    (\"O'tkan kunlar\", 0, 5, \"Har o'qiganimda yangi narsa topaman. Otabek va Kumush taqdiri befarq qoldirmaydi.\"),\n    (\"O'tkan kunlar\", 1, 5, \"O'zbek adabiyotining durdonasi — albatta o'qing.\"),\n    (\"O'tkan kunlar\", 2, 4, \"Tili biroz eskicha, lekin voqealar juda qiziqarli.\"),\n    (\"Mehrobdan chayon\", 1, 4, \"Saroy hayoti jonli tasvirlangan.\"),\n    (\"Shum bola\", 0, 5, \"Bolaligimda ham, hozir ham kulib o'qiyman.\"),\n    (\"Shum bola\", 2, 4, \"\"),\n    (\"Python: birinchi qadamlar\", 1, 4, \"Boshlovchilar uchun tushunarli, misollar ko'p.\"),\n    (\"Python: birinchi qadamlar\", 2, 3, \"Asoslar yaxshi, lekin murakkabroq mavzular kam.\"),\n    (\"Koinot sirlari\", 0, 5, \"Farzandim bilan birga o'qidik, juda qiziqib qoldi.\"),\n]",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Ma'lumotlar oddiy Python ro'yxatlarida (<code>BOOKS</code>, <code>REVIEWS</code>) turadi. O'zingizning kitoblaringizni qo'shishingiz mumkin.</p>"
    },
    {
     "type": "code",
     "path": "backend/seed.py",
     "lang": "python",
     "code": "def main() -> None:\n    if \"--reset\" in sys.argv:\n        Base.metadata.drop_all(bind=engine)          # DROP TABLE ... (hamma jadvallar)\n        shutil.rmtree(UPLOAD_DIR, ignore_errors=True)  # yuklangan muqovalar ham\n        UPLOAD_DIR.mkdir(exist_ok=True)\n        print(\"Baza tozalandi (--reset).\")\n\n    init_db()  # jadvallar yo'q bo'lsa — yaratadi, yangi ustunlarni qo'shadi\n\n    with SessionLocal() as db:\n        # ---------- 1) Admin ----------\n        email = os.getenv(\"ADMIN_EMAIL\", \"\").lower()\n        password = os.getenv(\"ADMIN_PASSWORD\", \"\")\n        if not email or not password:\n            print(\"ADMIN_EMAIL / ADMIN_PASSWORD backend/.env da yo'q — admin yaratilmadi.\")\n        elif db.scalar(select(User).where(User.email == email)):\n            print(f\"Admin allaqachon bor: {email}\")\n        else:\n            db.add(User(email=email, full_name=\"Administrator\", password_hash=hash_password(password), is_admin=True))\n            print(f\"Admin yaratildi: {email} (parol: backend/.env -> ADMIN_PASSWORD)\")\n\n        # ---------- 2) Namuna kitoblar ----------\n        if db.scalar(select(func.count(Book.id))) > 0:\n            print(\"Kitoblar allaqachon bor — namuna ma'lumotlar qo'shilmadi.\")\n        else:\n            categories = {name: Category(name=name) for name in CATEGORIES}\n            db.add_all(categories.values())\n            books = {}\n            for title, author, category, price, stock, description in BOOKS:\n                books[title] = Book(title=title, author=author, category=categories[category],\n                                    price=price, stock=stock, description=description)\n            db.add_all(books.values())\n\n            # Namuna o'quvchilar: parol — tasodifiy, hech kim bilmaydi\n            reviewers = [\n                User(email=f\"oquvchi{i + 1}@example.com\", full_name=name,\n                     password_hash=hash_password(secrets.token_urlsafe(16)))\n                for i, name in enumerate(REVIEWERS)\n            ]\n            db.add_all(reviewers)\n            db.flush()  # INSERT larni yuboradi -> kitob va o'quvchilarga id beriladi (commit hali yo'q)\n\n            for title, reviewer, rating, text in REVIEWS:\n                db.add(Review(user_id=reviewers[reviewer].id, book_id=books[title].id, rating=rating, text=text))\n            print(f\"{len(CATEGORIES)} ta kategoriya, {len(BOOKS)} ta kitob va {len(REVIEWS)} ta namuna sharh qo'shildi.\")\n\n        db.commit()\n\n\nif __name__ == \"__main__\":\n    main()",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Muhim joylar:</p>\n<ul><li><strong>Takroriy ishga tushirish xavfsiz.</strong> Admin bor bo'lsa, qayta yaratilmaydi. Kitoblar bor bo'lsa, namuna qo'shilmaydi.</li><li><strong><code>--reset</code></strong> — barcha jadvallarni o'chirib (<code>drop_all</code>), noldan boshlaydi. Ehtiyot bo'ling: buyurtmalar va foydalanuvchilar ham o'chadi.</li><li><strong><code>with SessionLocal() as db:</code></strong> — sessiya blok oxirida o'zi yopiladi.</li><li><strong><code>db.flush()</code></strong> — INSERT larni bazaga <strong>yuboradi</strong> (kitoblar va o'quvchilar <code>id</code> oladi), lekin tranzaksiyani <strong>tugatmaydi</strong>. Sharhlar uchun <code>id</code> lar kerak edi. Oxiridagi <code>db.commit()</code> hammasini birdaniga tasdiqlaydi. O'rtada xato bo'lsa, hech narsa saqlanmaydi.</li><li><strong>Namuna o'quvchilar</strong> paroli <code>secrets.token_urlsafe(16)</code> — tasodifiy va hech qayerga yozilmaydi. Ular nomidan hech kim kira olmaydi, ular faqat sharh muallifi sifatida kerak.</li><li><code>categories[category]</code> — kitobga kategoriya <strong>obyekti</strong> beriladi, <code>id</code> emas. SQLAlchemy bog'lanishni o'zi yozadi.</li><li><code>if __name__ == \"__main__\":</code> — <code>main()</code> faqat fayl to'g'ridan-to'g'ri ishga tushirilganda chaqiriladi. Boshqa fayl uni import qilsa, chaqirilmaydi.</li></ul>\n<h2>Ishga tushirish</h2>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python seed.py"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><pre class=\"snippet\"><code data-lang=\"text\">Admin yaratildi: admin@example.com (parol: backend/.env -&gt; ADMIN_PASSWORD)\n5 ta kategoriya, 12 ta kitob va 9 ta namuna sharh qo'shildi.</code></pre>\n<p>Qayta ishga tushirsangiz: <code>Admin allaqachon bor</code> va <code>Kitoblar allaqachon bor</code>.</p></div>\n<h2>Admin sifatida kirish</h2>\n<p>Admin paroli <code>db-init.ps1</code> yaratgan tasodifiy satr. U <code>backend\\.env</code> faylida, <code>ADMIN_PASSWORD=</code> qatorida turadi. Swagger da:</p>\n<ol><li><code>POST /api/auth/login</code> ga <code>{\"email\": \"admin@example.com\", \"password\": \"&lt;.env dagi parol&gt;\"}</code> yuboring.</li><li>Javobda <code>\"is_admin\": true</code> bo'lishi kerak.</li></ol>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Bazani tozalash</div><p>Sinov paytida baza \"chalkashib\" ketsa, hammasini noldan boshlang: <code>.\\.venv\\Scripts\\python seed.py --reset</code> Bu barcha foydalanuvchi, buyurtma va kitoblarni o'chiradi.</p></div>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Ma'lumotlarni qanday ko'rish mumkin?</div><p>Hozircha kitoblar uchun API yo'q (u 9-darsda bo'ladi), lekin bazada ular bor. <code>psql</code> bilan ko'ring: <code>... psql.exe ... -c \"SELECT id, title, price, stock FROM books ORDER BY id;\"</code> (ulanish buyrug'i 4-darsdagi bilan bir xil).</p></div>"
    }
   ],
   "files": [
    "backend/seed.py"
   ]
  },
  {
   "n": 8,
   "slug": "08-kategoriyalar",
   "title": "Kategoriyalar: birinchi CRUD",
   "module": "Backend",
   "goal": "Ko'rish, qo'shish, tahrirlash va o'chirish (CRUD) API larini yozish, yozish huquqini faqat adminga berish.",
   "time": "35 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p><strong>CRUD</strong> — Create, Read, Update, Delete: yaratish, o'qish, yangilash, o'chirish. Deyarli har bir veb-ilova shu to'rt amaldan iborat. REST uslubida ular HTTP metodlariga mos keladi:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Amal</th><th>HTTP</th><th>Manzil</th><th>Kim</th></tr></thead><tbody><tr><td>Ro'yxat</td><td><code>GET</code></td><td><code>/api/categories</code></td><td>hamma</td></tr><tr><td>Yaratish</td><td><code>POST</code></td><td><code>/api/categories</code></td><td>admin</td></tr><tr><td>Yangilash</td><td><code>PUT</code></td><td><code>/api/categories/{id}</code></td><td>admin</td></tr><tr><td>O'chirish</td><td><code>DELETE</code></td><td><code>/api/categories/{id}</code></td><td>admin</td></tr></tbody></table></div>\n<h2>1-qadam: sxemalar</h2>\n<p><code>schemas.py</code> ning <strong>oxiriga</strong> qo'shing:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ========================= KATEGORIYALAR =========================\nclass CategoryIn(Schema):\n    name: str = Field(min_length=2, max_length=50)\n\n\nclass CategoryOut(Schema):\n    id: int\n    name: str\n\n\nclass CategoryWithCount(CategoryOut):\n    book_count: int",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>CategoryWithCount(CategoryOut)</code> — <strong>meros</strong>: <code>id</code> va <code>name</code> ni otasidan oladi, <code>book_count</code> ni qo'shadi.</p>\n<h2>2-qadam: router</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/categories.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/categories.py — KATEGORIYALAR\n-------------------------------------\n  GET    /api/categories       -> hamma ko'radi (kitoblar soni bilan)\n  POST   /api/categories       -> faqat admin\n  PUT    /api/categories/{id}  -> faqat admin\n  DELETE /api/categories/{id}  -> faqat admin (kitoblar o'chmaydi, kategoriyasiz qoladi)\n\"\"\"\n\nfrom fastapi import APIRouter, Depends, HTTPException, Response, status\nfrom sqlalchemy import func, select\nfrom sqlalchemy.orm import Session\n\nfrom ..database import get_db\nfrom ..errors import ApiError\nfrom ..models import Book, Category\nfrom ..schemas import CategoryIn, CategoryOut, CategoryWithCount\nfrom ..security import require_admin\n\nrouter = APIRouter(prefix=\"/api/categories\", tags=[\"Kategoriyalar\"])\n\n\ndef _get_or_404(db: Session, category_id: int) -> Category:\n    category = db.get(Category, category_id)\n    if category is None:\n        raise HTTPException(status_code=404, detail=\"Kategoriya topilmadi\")\n    return category\n\n\ndef _check_unique(db: Session, name: str, exclude_id: int | None = None) -> None:\n    # func.lower — \"Tarix\" va \"tarix\" bir xil hisoblanadi\n    stmt = select(Category).where(func.lower(Category.name) == name.lower())\n    if exclude_id is not None:\n        stmt = stmt.where(Category.id != exclude_id)\n    if db.scalar(stmt):\n        raise ApiError(409, \"Bunday kategoriya allaqachon bor\", {\"name\": \"Bu nom band\"})\n\n\n@router.get(\"\", response_model=list[CategoryWithCount])\ndef list_categories(db: Session = Depends(get_db)):\n    # SQL:  SELECT c.id, c.name, COUNT(b.id) AS book_count\n    #       FROM categories c LEFT JOIN books b ON b.category_id = c.id\n    #       GROUP BY c.id ORDER BY c.name\n    stmt = (\n        select(Category.id, Category.name, func.count(Book.id).label(\"book_count\"))\n        .outerjoin(Book, Book.category_id == Category.id)\n        .group_by(Category.id)\n        .order_by(Category.name)\n    )\n    return [row._asdict() for row in db.execute(stmt)]\n\n\n# dependencies=[...] — route ichida admin obyekti kerak bo'lmasa, shunday yoziladi\n@router.post(\"\", response_model=CategoryOut, status_code=201, dependencies=[Depends(require_admin)])\ndef create_category(data: CategoryIn, db: Session = Depends(get_db)):\n    _check_unique(db, data.name)\n    category = Category(name=data.name)\n    db.add(category)\n    db.commit()\n    db.refresh(category)\n    return category\n\n\n@router.put(\"/{category_id}\", response_model=CategoryOut, dependencies=[Depends(require_admin)])\ndef update_category(category_id: int, data: CategoryIn, db: Session = Depends(get_db)):\n    category = _get_or_404(db, category_id)\n    _check_unique(db, data.name, exclude_id=category_id)\n    category.name = data.name  # obyektni o'zgartirsak, commit() UPDATE yuboradi\n    db.commit()\n    return category\n\n\n@router.delete(\"/{category_id}\", status_code=204, dependencies=[Depends(require_admin)])\ndef delete_category(category_id: int, db: Session = Depends(get_db)):\n    db.delete(_get_or_404(db, category_id))\n    db.commit()\n    return Response(status_code=status.HTTP_204_NO_CONTENT)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Yangi narsalar:</p>\n<ul><li><strong><code>/{category_id}</code></strong> — manzildagi o'zgaruvchi qism. <code>PUT /api/categories/3</code> da <code>category_id = 3</code>. FastAPI uni o'zi <code>int</code> ga aylantiradi. <code>/abc</code> kelsa, 422 qaytaradi.</li><li><strong><code>dependencies=[Depends(require_admin)]</code></strong> — route ichida admin obyekti kerak bo'lmasa, tekshiruvni shunday qo'yamiz.</li><li><strong><code>_get_or_404</code></strong> — qayta ishlatiladigan yordamchi. Topilmasa <code>404</code>.</li><li><strong><code>_check_unique</code></strong> — <code>func.lower(...)</code> bilan \"Tarix\" va \"tarix\" bir xil hisoblanadi. Tahrirlashda kategoriyaning <strong>o'zi</strong> tekshiruvdan chiqarib qo'yiladi (<code>exclude_id</code>). Aks holda nomini o'zgartirmay saqlaganda \"band\" xatosi chiqardi.</li><li><strong><code>category.name = data.name</code> + <code>db.commit()</code></strong> — SQL yozmaymiz: obyektni o'zgartirsak, SQLAlchemy <code>UPDATE</code> ni o'zi yuboradi.</li><li><strong><code>204 No Content</code></strong> — muvaffaqiyatli, lekin javob tanasi yo'q (o'chirishda odatiy).</li></ul>\n<h3>Ro'yxatdagi SQL</h3>\n<pre class=\"snippet\"><code data-lang=\"sql\">SELECT c.id, c.name, COUNT(b.id) AS book_count\nFROM categories c LEFT JOIN books b ON b.category_id = c.id\nGROUP BY c.id ORDER BY c.name</code></pre>\n<p><strong>LEFT</strong> JOIN — kitobi yo'q kategoriyalar ham ro'yxatga tushadi (<code>book_count = 0</code>). Oddiy JOIN ularni tashlab yuborardi. <code>row._asdict()</code> natija qatorini <code>{\"id\": 1, \"name\": \"Tarix\", \"book_count\": 3}</code> ko'rinishidagi lug'atga aylantiradi.</p>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Kategoriya o'chirilsa, kitoblar nima bo'ladi?</div><p>4-darsda <code>ForeignKey(..., ondelete=\"SET NULL\")</code> yozgan edik. Kategoriya o'chirilganda PostgreSQL uning kitoblaridagi <code>category_id</code> ni o'zi <code>NULL</code> qiladi. Kitoblar o'chmaydi, faqat kategoriyasiz qoladi.</p></div>\n<h2>3-qadam: router ni ulash</h2>\n<p><code>main.py</code> da ikki qator o'zgaradi:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth, categories\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      24,
      52
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring (Swagger da)</div><ol><li><code>GET /api/categories</code> (tokensiz) → 5 ta kategoriya, har birida <code>book_count</code>.</li><li>Oddiy foydalanuvchi tokeni bilan <code>POST /api/categories</code> → <strong>403</strong> \"Bu amal faqat admin uchun\".</li><li>Admin tokeni bilan Authorize qiling (7-dars). <code>POST</code> <code>{\"name\": \"Psixologiya\"}</code> → <strong>201</strong>.</li><li>Xuddi shu nomni <code>\"psixologiya\"</code> deb qayta yuboring → <strong>409</strong>, <code>fields.name = \"Bu nom band\"</code>.</li><li><code>PUT /api/categories/{id}</code> bilan nomini o'zgartiring, keyin <code>DELETE</code> → <strong>204</strong>. <code>GET</code> qilsangiz, u ro'yxatda yo'q.</li></ol></div>"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/categories.py",
    "backend/app/schemas.py"
   ]
  },
  {
   "n": 9,
   "slug": "09-kitoblar",
   "title": "Kitoblar: qidiruv, filtr, saralash, sahifalash",
   "module": "Backend",
   "goal": "Katalog uchun moslashuvchan ro'yxat API sini va kitoblar CRUD ini yozish.",
   "time": "60 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Katalog sahifasi bitta so'rov bilan quyidagilarni bajarishi kerak:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">GET /api/books?q=qodiriy&amp;category_id=1&amp;sort=price_asc&amp;page=2&amp;limit=12</code></pre>\n<p>\"Nomi yoki muallifida <em>qodiriy</em> bor, 1-kategoriyadagi kitoblarni arzonidan boshlab saralab, 2-sahifani ber.\"</p>\n<h2>1-qadam: sxemalar</h2>\n<p><code>schemas.py</code> ning oxiriga:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ============================ KITOBLAR ============================\nclass BookIn(Schema):\n    title: str = Field(min_length=1, max_length=200)\n    author: str = Field(min_length=2, max_length=100)\n    description: str = Field(default=\"\", max_length=5000)\n    price: int = Field(ge=0, le=100_000_000)\n    stock: int = Field(ge=0, le=100_000)\n    category_id: int | None = None\n\n\nclass BookOut(Schema):\n    id: int\n    title: str\n    author: str\n    description: str\n    price: int\n    stock: int\n    cover_url: str | None\n    category: CategoryOut | None\n    created_at: datetime\n    rating_avg: float | None  # o'rtacha baho, masalan 4.5; sharh bo'lmasa — null\n    rating_count: int         # nechta sharh bor\n\n\nclass BookPage(Schema):\n    \"\"\"Sahifalangan ro'yxat: kitoblar + umumiy son (pagination uchun).\"\"\"\n    items: list[BookOut]\n    total: int\n    page: int\n    pages: int",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><code>BookIn</code> — admin yuboradigan ma'lumot. <code>price: int = Field(ge=0, le=100_000_000)</code>: <code>ge</code> — \"katta yoki teng\", <code>le</code> — \"kichik yoki teng\". <code>100_000_000</code> — Python da raqamni o'qishni osonlashtiradigan yozuv.</li><li><code>BookOut.category: CategoryOut | None</code> — <strong>ichma-ich</strong> sxema: kitob bilan birga uning kategoriyasi ham <code>{\"id\": 1, \"name\": \"...\"}</code> bo'lib qaytadi.</li><li><code>rating_avg</code>, <code>rating_count</code> — 4-darsdagi hisoblanadigan maydonlar.</li><li><code>BookPage</code> — sahifalangan javob: kitoblar va <code>total</code>, <code>page</code>, <code>pages</code>.</li></ul>\n<h2>2-qadam: router — fayl boshi va yordamchilar</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/books.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/books.py — KITOBLAR\n---------------------------\n  GET    /api/books?q=&category_id=&sort=&page=&limit=  -> hamma (qidiruv + sahifalash)\n         sort: new | title | price_asc | price_desc | rating\n         ids:  ?ids=3&ids=7 — faqat shu kitoblar (savatchani BITTA so'rovda tekshirish)\n  GET    /api/books/{id}                                 -> hamma\n  POST   /api/books                                      -> admin\n  PUT    /api/books/{id}                                 -> admin\n  DELETE /api/books/{id}                                 -> admin\n  POST   /api/books/{id}/cover   (multipart fayl)        -> admin: muqova yuklash\n\"\"\"\n\nimport math\nfrom pathlib import Path\nfrom typing import Literal\nfrom uuid import uuid4\n\nfrom fastapi import APIRouter, Depends, File, HTTPException, Query, Response, UploadFile\nfrom sqlalchemy import func, or_, select\nfrom sqlalchemy.orm import Session, joinedload\n\nfrom ..config import MAX_COVER_BYTES, UPLOAD_DIR\nfrom ..database import get_db\nfrom ..errors import ApiError\nfrom ..models import Book, Category\nfrom ..schemas import BookIn, BookOut, BookPage\nfrom ..security import require_admin\n\nrouter = APIRouter(prefix=\"/api/books\", tags=[\"Kitoblar\"])\n\n# Saralash variantlari. Foydalanuvchidan kelgan matnni SQL ga to'g'ridan-to'g'ri\n# qo'ymaymiz — faqat shu ro'yxatdagi tayyor variantlardan biri tanlanadi.\nSORT_OPTIONS = {\n    \"new\": Book.created_at.desc(),\n    \"title\": Book.title.asc(),\n    \"price_asc\": Book.price.asc(),\n    \"price_desc\": Book.price.desc(),\n    # Bahosi bor kitoblar avval; NULLS LAST — sharhsiz kitoblar (NULL) oxirida\n    \"rating\": Book.rating_avg.desc().nulls_last(),\n}\n\n\ndef _get_book_or_404(db: Session, book_id: int) -> Book:\n    # joinedload — kitob bilan birga kategoriyasini ham BITTA so'rovda oladi (JOIN)\n    book = db.get(Book, book_id, options=[joinedload(Book.category)])\n    if book is None:\n        raise HTTPException(status_code=404, detail=\"Kitob topilmadi\")\n    return book\n\n\ndef _get_category(db: Session, category_id: int | None) -> Category | None:\n    \"\"\"category_id bo'yicha kategoriyani topadi (None — kategoriyasiz).\"\"\"\n    if category_id is None:\n        return None\n    category = db.get(Category, category_id)\n    if category is None:\n        raise ApiError(422, \"Ma'lumotlarda xato bor\", {\"category_id\": \"Bunday kategoriya yo'q\"})\n    return category\n\n\ndef _delete_cover_file(cover_url: str | None) -> None:\n    if cover_url and cover_url.startswith(\"/uploads/\"):\n        # Path(...).name — faqat fayl nomi; \"../\" kabi yo'llar ishlamaydi\n        (UPLOAD_DIR / Path(cover_url).name).unlink(missing_ok=True)",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>SORT_OPTIONS</code></strong> — saralash variantlari <strong>lug'ati</strong>. Foydalanuvchidan kelgan matn SQL ga to'g'ridan-to'g'ri qo'yilmaydi, faqat tayyor variantlardan biri tanlanadi. Bu <strong>SQL injection</strong> dan himoya.</li><li><strong><code>nulls_last()</code></strong> — reyting bo'yicha saralashda sharhsiz kitoblar (<code>NULL</code>) oxiriga tushadi.</li><li><strong><code>joinedload(Book.category)</code></strong> — kitob va uning kategoriyasi <strong>bitta</strong> so'rovda (JOIN) olinadi.</li><li><strong><code>_get_category</code></strong> — mavjud bo'lmagan <code>category_id</code> uchun <strong>422</strong> qaytaradi (500 emas).</li><li><strong><code>_delete_cover_file</code></strong> — muqova faylini o'chiradi (10-dars). <code>Path(...).name</code> faqat fayl nomini oladi, shuning uchun <code>../../main.py</code> kabi yo'l bilan boshqa faylni o'chirib bo'lmaydi.</li></ul>\n<h2>3-qadam: ro'yxat va bitta kitob</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/books.py",
     "lang": "python",
     "code": "# ------------------------------ RO'YXAT ------------------------------\n@router.get(\"\", response_model=BookPage)\ndef list_books(\n    q: str = Query(\"\", max_length=100, description=\"Nomi yoki muallifi bo'yicha qidiruv\"),\n    category_id: int | None = None,\n    sort: Literal[\"new\", \"title\", \"price_asc\", \"price_desc\", \"rating\"] = \"new\",\n    page: int = Query(1, ge=1),\n    limit: int = Query(12, ge=1, le=100),\n    # list[int] — bir xil parametr bir necha marta:  ?ids=3&ids=7&ids=12\n    # FastAPI har birini butun songa aylantiradi (\"abc\" bo'lsa — 422) va 100 tadan\n    # ko'p bo'lishiga yo'l qo'ymaydi. limit ham kerak: standart sahifa 12 ta.\n    ids: list[int] = Query([], max_length=100, description=\"Faqat shu id li kitoblar\"),\n    db: Session = Depends(get_db),\n):\n    filters = []\n    if q.strip():\n        pattern = f\"%{q.strip()}%\"\n        # ILIKE — PostgreSQL da katta-kichik harfni farqlamaydigan LIKE\n        filters.append(or_(Book.title.ilike(pattern), Book.author.ilike(pattern)))\n    if category_id is not None:\n        filters.append(Book.category_id == category_id)\n    if ids:\n        # SQL:  WHERE books.id IN (3, 7, 12)  — bazada yo'q id lar shunchaki topilmaydi\n        filters.append(Book.id.in_(ids))\n\n    # 1) Jami nechta kitob mos keladi (sahifalar sonini hisoblash uchun)\n    total = db.scalar(select(func.count(Book.id)).where(*filters))\n\n    # 2) Faqat joriy sahifadagi kitoblar:  LIMIT 12 OFFSET 24  (3-sahifa)\n    stmt = (\n        select(Book)\n        .options(joinedload(Book.category))\n        .where(*filters)\n        .order_by(SORT_OPTIONS[sort], Book.id.desc())\n        .offset((page - 1) * limit)\n        .limit(limit)\n    )\n    items = db.scalars(stmt).all()\n\n    return {\"items\": items, \"total\": total, \"page\": page, \"pages\": max(1, math.ceil(total / limit))}\n\n\n@router.get(\"/{book_id}\", response_model=BookOut)\ndef get_book(book_id: int, db: Session = Depends(get_db)):\n    return _get_book_or_404(db, book_id)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<h3>So'rov parametrlari (<code>Query</code>)</h3>\n<p>Funksiya parametrlari <strong>URL dagi <code>?...</code> parametrlarga</strong> aylanadi:</p>\n<ul><li><code>q: str = Query(\"\", max_length=100)</code> — ixtiyoriy, standart qiymati bo'sh, 100 belgidan uzun bo'lsa 422.</li><li><code>sort: Literal[\"new\", \"title\", ...]</code> — faqat shu qiymatlar. <code>?sort=random</code> → 422. Swagger da ochiluvchi ro'yxat bo'lib ko'rinadi.</li><li><code>page: int = Query(1, ge=1)</code> — 0 yoki manfiy sahifa bo'lmaydi.</li><li><code>ids: list[int]</code> — bir parametr bir necha marta: <code>?ids=3&amp;ids=7</code>. Savatcha keyinchalik shu bilan bitta so'rovda tekshiriladi (19-dars).</li></ul>\n<h3>Filtrlar ro'yxati</h3>\n<p>Filtrlar avval <code>filters</code> ro'yxatiga yig'iladi, keyin <code>.where(*filters)</code> bilan hammasi birga qo'llanadi (<code>AND</code>). Filtr berilmasa, ro'yxat bo'sh qoladi va hamma kitob qaytadi.</p>\n<ul><li><strong><code>ILIKE '%qodiriy%'</code></strong> — PostgreSQL da katta-kichik harfni farqlamaydigan qidiruv. <code>%</code> — \"istalgan belgilar\".</li><li><strong><code>or_(...)</code></strong> — nomi <strong>yoki</strong> muallifi bo'yicha.</li></ul>\n<h3>Sahifalash</h3>\n<p>Ikki so'rov yuboriladi:</p>\n<ol><li><code>SELECT count(id) ... WHERE ...</code> — jami nechta kitob mos keladi;</li><li><code>SELECT ... LIMIT 12 OFFSET 12</code> — faqat joriy sahifa. 2-sahifada <code>(2 - 1) * 12 = 12</code> ta kitob o'tkazib yuboriladi.</li></ol>\n<p><code>pages = max(1, ceil(total / limit))</code> — 25 ta kitob, 12 tadan → 3 sahifa. Kitob bo'lmasa ham kamida 1 sahifa.</p>\n<p><code>.order_by(SORT_OPTIONS[sort], Book.id.desc())</code> — ikkinchi kalit (<code>id</code>) nega kerak? Narxi bir xil kitoblar bo'lsa, tartib har so'rovda boshqacha chiqishi va kitob ikki sahifada takrorlanishi mumkin. Qo'shimcha kalit tartibni barqaror qiladi.</p>\n<h2>4-qadam: admin — CRUD</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/books.py",
     "lang": "python",
     "code": "# ------------------------------ ADMIN: CRUD ------------------------------\n@router.post(\"\", response_model=BookOut, status_code=201, dependencies=[Depends(require_admin)])\ndef create_book(data: BookIn, db: Session = Depends(get_db)):\n    # Sxemadagi maydonlar -> model maydonlari. category_id o'rniga kategoriya\n    # OBYEKTINI beramiz — shunda Python dagi obyekt va baza bir xil holatda bo'ladi.\n    book = Book(**data.model_dump(exclude={\"category_id\"}), category=_get_category(db, data.category_id))\n    db.add(book)\n    db.commit()\n    return _get_book_or_404(db, book.id)\n\n\n@router.put(\"/{book_id}\", response_model=BookOut, dependencies=[Depends(require_admin)])\ndef update_book(book_id: int, data: BookIn, db: Session = Depends(get_db)):\n    book = _get_book_or_404(db, book_id)\n    for field, value in data.model_dump(exclude={\"category_id\"}).items():\n        setattr(book, field, value)\n    book.category = _get_category(db, data.category_id)\n    db.commit()\n    return book\n\n\n@router.delete(\"/{book_id}\", status_code=204, dependencies=[Depends(require_admin)])\ndef delete_book(book_id: int, db: Session = Depends(get_db)):\n    book = _get_book_or_404(db, book_id)\n    cover_url = book.cover_url\n    db.delete(book)\n    db.commit()\n    _delete_cover_file(cover_url)  # baza muvaffaqiyatli bo'lgandan keyingina faylni o'chiramiz\n    return Response(status_code=204)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>data.model_dump(exclude={\"category_id\"})</code></strong> — sxemani lug'atga aylantiradi: <code>{\"title\": ..., \"price\": ...}</code>. <code>Book(**lug'at)</code> — lug'at elementlarini nomli argument qilib uzatish.</li><li><strong><code>setattr(book, field, value)</code></strong> — <code>book.title = ...</code>, <code>book.price = ...</code> larni sikl bilan bajaradi.</li><li><strong>O'chirishda tartib:</strong> avval baza (<code>commit</code>), keyin fayl. Teskari bo'lsa, baza xato bersa ham rasm o'chib ketardi.</li></ul>\n<h2>5-qadam: router ni ulash</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth, books, categories\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\napp.include_router(books.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      24,
      53
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><p>Brauzer manzil satrida oching (javob JSON bo'lib ko'rinadi):</p>\n<ol><li><a href=\"http://127.0.0.1:8000/api/books\" target=\"_blank\" rel=\"noopener\">/api/books</a> → 12 ta kitob, <code>\"total\": 12, \"pages\": 1</code>.</li><li><a href=\"http://127.0.0.1:8000/api/books?q=qodiriy\" target=\"_blank\" rel=\"noopener\">/api/books?q=qodiriy</a> → 2 ta kitob.</li><li><a href=\"http://127.0.0.1:8000/api/books?sort=price_asc&amp;limit=3\" target=\"_blank\" rel=\"noopener\">/api/books?sort=price_asc&amp;limit=3</a> → eng arzon 3 ta, <code>\"pages\": 4</code>.</li><li><a href=\"http://127.0.0.1:8000/api/books?sort=rating\" target=\"_blank\" rel=\"noopener\">/api/books?sort=rating</a> → sharhi bor kitoblar avval, <code>rating_avg</code> bilan.</li><li><a href=\"http://127.0.0.1:8000/api/books?ids=1&amp;ids=3\" target=\"_blank\" rel=\"noopener\">/api/books?ids=1&amp;ids=3</a> → faqat shu ikki kitob.</li><li><a href=\"http://127.0.0.1:8000/api/books?sort=random\" target=\"_blank\" rel=\"noopener\">/api/books?sort=random</a> → <strong>422</strong>, <code>fields.sort = \"Ruxsat etilmagan qiymat\"</code>.</li><li>Swagger da admin tokeni bilan <code>POST /api/books</code> — yangi kitob qo'shing. Keyin <code>PUT</code> bilan narxini o'zgartiring va <code>DELETE</code> bilan o'chiring.</li></ol></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">SQL ni ko'rish</div><p>SQLAlchemy qanday SQL yuborayotganini ko'rish uchun vaqtincha <code>database.py</code> da <code>create_engine(DATABASE_URL, pool_pre_ping=True, echo=True)</code> qiling. Terminalda har bir so'rov chiqadi. Ko'rib bo'lgach, <code>echo=True</code> ni olib tashlang.</p></div>"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/books.py",
    "backend/app/schemas.py"
   ]
  },
  {
   "n": 10,
   "slug": "10-muqova",
   "title": "Fayl yuklash: kitob muqovasi",
   "module": "Backend",
   "goal": "Rasm faylini qabul qilish, uning turi va hajmini xavfsiz tekshirish va statik manzildan berish.",
   "time": "35 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Admin kitobga muqova rasmini yuklay olishi kerak. Fayl JSON ichida yuborilmaydi. Buning uchun brauzer <strong>multipart/form-data</strong> formatidan foydalanadi: oddiy <code>&lt;form&gt;</code> dagi <code>&lt;input type=\"file\"&gt;</code> ham shu formatda yuboradi.</p>\n<pre class=\"snippet\"><code data-lang=\"text\">React: FormData { file: muqova.png }  ──POST multipart/form-data──►  /api/books/5/cover</code></pre>\n<h2>1-qadam: yuklash manzili</h2>\n<p><code>routers/books.py</code> ning <strong>oxiriga</strong> qo'shing:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/books.py",
     "lang": "python",
     "code": "# ------------------------------ ADMIN: MUQOVA ------------------------------\ndef _detect_image(data: bytes) -> str | None:\n    \"\"\"\n    Fayl turini uning BIRINCHI BAYTLARIGA (\"sehrli raqamlar\") qarab aniqlaydi.\n    Brauzer yuborgan Content-Type yoki fayl nomiga ishonib bo'lmaydi —\n    ularni istalgancha soxtalashtirish mumkin.\n    \"\"\"\n    if data.startswith(b\"\\xff\\xd8\\xff\"):\n        return \".jpg\"\n    if data.startswith(b\"\\x89PNG\\r\\n\\x1a\\n\"):\n        return \".png\"\n    if data[:4] == b\"RIFF\" and data[8:12] == b\"WEBP\":\n        return \".webp\"\n    return None\n\n\n@router.post(\"/{book_id}/cover\", response_model=BookOut, dependencies=[Depends(require_admin)])\ndef upload_cover(book_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)):\n    book = _get_book_or_404(db, book_id)\n\n    # Chegaradan 1 bayt ko'p o'qiymiz: shunda fayl katta ekanini bilib olamiz\n    data = file.file.read(MAX_COVER_BYTES + 1)\n    if len(data) > MAX_COVER_BYTES:\n        raise ApiError(413, \"Rasm hajmi 2 MB dan oshmasin\", {\"cover\": \"Fayl juda katta\"})\n\n    extension = _detect_image(data)\n    if extension is None:\n        raise ApiError(415, \"Faqat JPG, PNG yoki WEBP rasm yuklash mumkin\", {\"cover\": \"Rasm turi noto'g'ri\"})\n\n    # Tasodifiy nom: bir xil nomli fayllar bir-birini bosib ketmaydi\n    filename = f\"{uuid4().hex}{extension}\"\n    (UPLOAD_DIR / filename).write_bytes(data)\n\n    old_cover = book.cover_url\n    book.cover_url = f\"/uploads/{filename}\"\n    db.commit()\n    _delete_cover_file(old_cover)\n    return book",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<h3>Xavfsizlik: foydalanuvchi faylidan ehtiyot bo'ling</h3>\n<p>Fayl yuklash veb-ilovalardagi eng xavfli joylardan biri. Har bir qadam bitta xavfdan himoya qiladi:</p>\n<ol><li><strong>Hajm.</strong> <code>MAX_COVER_BYTES + 1</code> bayt o'qiymiz. 1 bayt ko'p o'qilsa, fayl katta degani: <strong>413</strong>. Butun faylni xotiraga o'qimaymiz, chunki 5 GB \"rasm\" serverni to'xtatib qo'yishi mumkin.</li><li><strong>Tur.</strong> Fayl nomiga (<code>rasm.png</code>) va brauzer yuborgan <code>Content-Type</code> ga <strong>ishonib bo'lmaydi</strong>, ularni istalgancha soxtalashtirish mumkin. Faylning <strong>birinchi baytlari</strong> (\"sehrli raqamlar\") tekshiriladi:</li></ol>\n<div class=\"table-wrap\"><table><thead><tr><th>Tur</th><th>Boshlanishi</th></tr></thead><tbody><tr><td>JPEG</td><td><code>FF D8 FF</code></td></tr><tr><td>PNG</td><td><code>89 50 4E 47 0D 0A 1A 0A</code></td></tr><tr><td>WEBP</td><td><code>RIFF....WEBP</code></td></tr></tbody></table></div>\n<p>Mos kelmasa: <strong>415 Unsupported Media Type</strong>.</p>\n<ol><li><strong>Nom.</strong> Fayl foydalanuvchi bergan nom bilan <strong>saqlanmaydi</strong>: <code>../../app/main.py</code> kabi nom kodni bosib ketishi mumkin. Nom tasodifiy: <code>uuid4().hex</code> + kengaytma, masalan <code>3f9c...a1.png</code>. Bir xil nomli fayllar ham bir-birini bosmaydi.</li><li><strong>Eski fayl</strong> yangisi bazaga yozilgandan <strong>keyin</strong> o'chiriladi.</li></ol>\n<p>Bazaga faylning o'zi emas, faqat <strong>yo'li</strong> yoziladi: <code>cover_url = \"/uploads/3f9c...a1.png\"</code>.</p>\n<h2>2-qadam: fayllarni berish (statik fayllar)</h2>\n<p><code>backend\\uploads\\</code> dagi fayllar brauzerda <code>http://127.0.0.1:8000/uploads/...</code> manzilidan ochilishi kerak. FastAPI da buning uchun <code>StaticFiles</code> bor:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom fastapi.staticfiles import StaticFiles\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .config import UPLOAD_DIR\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth, books, categories\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# Yuklangan muqovalar:  /uploads/ab12cd.jpg  ->  backend/uploads/ab12cd.jpg\nUPLOAD_DIR.mkdir(exist_ok=True)\napp.mount(\"/uploads\", StaticFiles(directory=UPLOAD_DIR), name=\"uploads\")\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\napp.include_router(books.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      19,
      23,
      52,
      53,
      54,
      55
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><code>UPLOAD_DIR.mkdir(exist_ok=True)</code> — papka yo'q bo'lsa yaratadi.</li><li><code>app.mount(...)</code> — <code>/uploads/...</code> bilan boshlanadigan so'rovlarni FastAPI route lariga emas, papkadagi fayllarga yo'naltiradi.</li></ul>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring (Swagger da, admin tokeni bilan)</div><ol><li><code>POST /api/books/{book_id}/cover</code> → <strong>Try it out</strong> → <code>book_id = 1</code>, <code>file</code> maydonida kompyuterdan biror JPG yoki PNG rasmni tanlang (2 MB gacha) → <strong>Execute</strong>.</li><li>Javobda <code>\"cover_url\": \"/uploads/....jpg\"</code>. Shu manzilni brauzerda oching: <code>http://127.0.0.1:8000/uploads/....jpg</code> — rasm ko'rinadi. <code>backend\\uploads\\</code> papkasida fayl paydo bo'ladi.</li><li>Biror <code>.txt</code> faylni yuklab ko'ring → <strong>415</strong> <code>\"Rasm turi noto'g'ri\"</code>. Uni <code>.png</code> deb qayta nomlasangiz ham, natija o'sha.</li><li>Boshqa rasm yuklang: eski fayl papkadan o'chadi.</li></ol></div>\n<div class=\"callout callout-info\"><div class=\"callout-title\"><code>uploads</code> papkasi Git ga tushmaydi</div><p><code>.gitignore</code> da <code>backend/uploads/</code> bor. Yuklangan fayllar — ma'lumot, kod emas. Haqiqiy loyihalarda ular alohida fayl xizmatlarida (masalan, S3) saqlanadi.</p></div>"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/books.py"
   ]
  },
  {
   "n": 11,
   "slug": "11-buyurtmalar",
   "title": "Buyurtmalar: tranzaksiya va qulflar",
   "module": "Backend",
   "goal": "Buyurtma berish, ombor qoldig'ini xavfsiz kamaytirish, bekor qilish va admin uchun buyurtmalarni boshqarish.",
   "time": "60 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Bu kursdagi eng muhim backend darsi. Buyurtma berish bir nechta ishdan iborat va ular <strong>hammasi birga</strong> bajarilishi yoki <strong>birortasi ham</strong> bajarilmasligi kerak:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">1. SELECT ... FROM books WHERE id IN (...) FOR UPDATE   ← qatorlarni qulflash\n2. Har bir kitob uchun: omborda yetarlimi?               ← yetmasa: 409, hech narsa o'zgarmaydi\n3. Jami summa == expected_total ?                        ← narx o'zgargan bo'lsa: 409\n4. books.stock -= soni                                   ← ombor kamayadi\n5. INSERT orders, INSERT order_items (nom/narx nusxasi)  ← buyurtma yoziladi\n6. COMMIT                                                ← hammasi BIRDANIGA saqlanadi</code></pre>\n<h2>Tranzaksiya nima?</h2>\n<p>Tasavvur qiling: ombor kamaydi, lekin buyurtmani yozishda xato chiqdi. Kitoblar \"yo'qoladi\", buyurtma esa yo'q. <strong>Tranzaksiya</strong> bunga yo'l qo'ymaydi. Uning ichidagi o'zgarishlar <code>COMMIT</code> gacha vaqtinchalik, xato bo'lsa hammasi bekor qilinadi (<code>ROLLBACK</code>).</p>\n<p>SQLAlchemy da sessiya o'zi tranzaksiya: <code>db.commit()</code> gacha bo'lgan hamma narsa birga saqlanadi. Funksiya xato bilan to'xtasa, <code>commit()</code> chaqirilmaydi va <code>get_db</code> sessiyani yopganda o'zgarishlar bekor bo'ladi.</p>\n<h2>Poyga holati (race condition) va <code>FOR UPDATE</code></h2>\n<p>Omborda <strong>1</strong> ta kitob qoldi. Ikki xaridor bir vaqtda \"Buyurtma berish\" ni bosdi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">Xaridor A: stock ni o'qidi → 1 ✓ yetarli\nXaridor B: stock ni o'qidi → 1 ✓ yetarli      (A hali yozmagan!)\nXaridor A: stock = 0, buyurtma yozildi\nXaridor B: stock = -1 ???  ikkita kitob sotildi</code></pre>\n<p><code>SELECT ... FOR UPDATE</code> qatorni tranzaksiya oxirigacha <strong>qulflaydi</strong>. B ning so'rovi A tugashini <strong>kutadi</strong>, keyin yangilangan qoldiqni (<code>0</code>) ko'radi va \"yetarli emas\" javobini oladi. Bundan tashqari, 4-darsdagi <code>CHECK (stock &gt;= 0)</code> cheklovi baza darajasida oxirgi himoya bo'lib turadi.</p>\n<h2>1-qadam: sxemalar</h2>\n<p><code>schemas.py</code> ning oxiriga:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ============================ BUYURTMALAR ============================\nOrderStatus = Literal[\"new\", \"processing\", \"delivered\", \"cancelled\"]\n\n\nclass OrderItemIn(Schema):\n    book_id: int\n    quantity: int = Field(ge=1, le=100)\n\n\nclass OrderIn(Schema):\n    items: list[OrderItemIn] = Field(min_length=1, max_length=50)\n    address: str = Field(min_length=5, max_length=255)\n    # +998 90 123 45 67 kabi: raqamlar, bo'shliq, +, -, qavslar\n    phone: str = Field(min_length=7, max_length=30, pattern=r\"^\\+?[0-9\\s\\-()]{7,30}$\")\n    # Mijoz ekranda ko'rgan jami summa (ixtiyoriy). Server hisoblagan summa bilan\n    # mos kelmasa — buyurtma qabul qilinmaydi (narx shu orada o'zgargan bo'lsa).\n    expected_total: int | None = Field(default=None, ge=0)\n\n\nclass OrderItemOut(Schema):\n    book_id: int | None\n    title: str\n    unit_price: int\n    quantity: int\n\n\nclass OrderUser(Schema):\n    id: int\n    email: str\n    full_name: str\n\n\nclass OrderOut(Schema):\n    id: int\n    status: OrderStatus\n    total: int\n    address: str\n    phone: str\n    created_at: datetime\n    items: list[OrderItemOut]\n\n\nclass OrderAdminOut(OrderOut):\n    user: OrderUser  # admin buyurtma kimniki ekanini ham ko'radi\n\n\nclass OrderStatusIn(Schema):\n    status: OrderStatus",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>OrderStatus = Literal[...]</code></strong> — holat faqat shu to'rttadan biri bo'ladi: <code>new → processing → delivered</code> yoki <code>cancelled</code>.</li><li><strong><code>OrderIn.items</code></strong> — kamida 1, ko'pi bilan 50 qator. Bo'sh buyurtma bo'lmaydi.</li><li><strong><code>phone</code></strong> — <code>pattern</code> (regex): raqamlar, bo'shliq, <code>+</code>, <code>-</code>, qavslar.</li><li><strong><code>expected_total</code></strong> — mijoz ekranda ko'rgan summa. Pastda nega kerakligini ko'ramiz.</li><li><strong><code>OrderAdminOut(OrderOut)</code></strong> — admin uchun buyurtma egasi (<code>user</code>) ham qo'shiladi.</li></ul>\n<h2>2-qadam: router — yordamchilar</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/orders.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/orders.py — BUYURTMALAR\n-------------------------------\n  POST  /api/orders              -> foydalanuvchi: savatchadan buyurtma berish\n  GET   /api/orders/my           -> foydalanuvchi: o'z buyurtmalari\n  POST  /api/orders/{id}/cancel  -> foydalanuvchi: o'z YANGI buyurtmasini bekor qilish\n  GET   /api/orders?status=new   -> admin: barcha buyurtmalar\n  PATCH /api/orders/{id}/status  -> admin: holatini o'zgartirish\n\nBuyurtma berish — TRANZAKSIYA ga eng yaxshi misol: omborni tekshirish,\nqoldiqni kamaytirish va buyurtmani yozish — hammasi birga bajariladi\nyoki birortasi ham bajarilmaydi.\n\"\"\"\n\nfrom collections import defaultdict\n\nfrom fastapi import APIRouter, Depends, HTTPException\nfrom sqlalchemy import select\nfrom sqlalchemy.orm import Session, selectinload\n\nfrom ..database import get_db\nfrom ..errors import ApiError\nfrom ..models import Book, Order, OrderItem, User\nfrom ..schemas import OrderAdminOut, OrderIn, OrderOut, OrderStatus, OrderStatusIn\nfrom ..security import get_current_user, require_admin\n\nrouter = APIRouter(prefix=\"/api/orders\", tags=[\"Buyurtmalar\"])",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "code",
     "path": "backend/app/routers/orders.py",
     "lang": "python",
     "code": "def _lock_books(db: Session, book_ids) -> dict[int, Book]:\n    \"\"\"\n    SELECT ... FOR UPDATE — tanlangan qatorlarni tranzaksiya oxirigacha \"qulflaydi\".\n    Agar ikki xaridor bir vaqtda oxirgi kitobni olmoqchi bo'lsa, ikkinchisi\n    birinchisi tugashini kutadi va yangilangan qoldiqni ko'radi.\n    \"\"\"\n    # order_by(id) — qatorlar doim bir xil tartibda qulflanadi. Aks holda ikki\n    # tranzaksiya bir-birini abadiy kutib qolishi (deadlock) mumkin.\n    books = db.scalars(select(Book).where(Book.id.in_(book_ids)).order_by(Book.id).with_for_update())\n    return {book.id: book for book in books}\n\n\ndef _lock_order(db: Session, order_id: int, *extra_options) -> Order | None:\n    \"\"\"\n    Buyurtmani ham FOR UPDATE bilan o'qiymiz. Mijoz va admin bir vaqtda bekor\n    qilsa, ikkinchisi birinchisini kutadi va \"cancelled\" holatini ko'radi —\n    kitoblar omborga ikki marta qaytib qolmaydi.\n    \"\"\"\n    return db.get(Order, order_id, options=[selectinload(Order.items), *extra_options], with_for_update=True)\n\n\ndef _return_to_stock(db: Session, order: Order) -> None:\n    \"\"\"Bekor qilingan buyurtmadagi kitoblarni omborga qaytaradi (o'chirilgan kitoblardan tashqari).\"\"\"\n    books = _lock_books(db, [item.book_id for item in order.items if item.book_id])\n    for item in order.items:\n        if item.book_id in books:\n            books[item.book_id].stock += item.quantity",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>with_for_update()</code></strong> — <code>FOR UPDATE</code> qulfi.</li><li><strong><code>order_by(Book.id)</code></strong> — qatorlar doim <strong>bir xil tartibda</strong> qulflanadi. A avval 1-ni, keyin 2-ni, B esa avval 2-ni, keyin 1-ni qulflasa, ikkalasi bir-birini abadiy kutib qoladi. Bu <strong>deadlock</strong> deyiladi.</li><li><strong><code>_lock_order</code></strong> — buyurtmaning o'zini ham qulflaydi. Mijoz va admin bir vaqtda bekor qilsa, kitoblar omborga ikki marta qaytib qolmaydi.</li><li><strong><code>selectinload(Order.items)</code></strong> — buyurtma qatorlarini alohida, lekin <strong>bitta</strong> qo'shimcha so'rovda oladi.</li></ul>\n<h2>3-qadam: buyurtma berish</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/orders.py",
     "lang": "python",
     "code": "@router.post(\"\", response_model=OrderOut, status_code=201)\ndef create_order(data: OrderIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    # Bir kitob ikki marta kelsa — sonini qo'shib yuboramiz\n    quantities: dict[int, int] = defaultdict(int)\n    for item in data.items:\n        quantities[item.book_id] += item.quantity\n\n    books = _lock_books(db, quantities.keys())\n\n    # Avval HAMMASINI tekshiramiz, keyin o'zgartiramiz\n    errors = {}\n    total = 0  # narx bazadan olinadi — frontend yuborgan narxga ishonmaymiz\n    for book_id, qty in quantities.items():\n        book = books.get(book_id)\n        if book is None:\n            errors[f\"book_{book_id}\"] = \"Kitob topilmadi (o'chirilgan bo'lishi mumkin)\"\n        elif book.stock < qty:\n            errors[f\"book_{book_id}\"] = f\"\\\"{book.title}\\\": omborda {book.stock} dona qolgan\"\n        else:\n            total += book.price * qty\n    if errors:\n        # ApiError -> funksiya to'xtaydi, commit() bo'lmaydi -> hech narsa o'zgarmaydi\n        raise ApiError(409, \"Ba'zi kitoblar yetarli emas\", errors)\n\n    # Mijoz ekranda boshqa summani ko'rgan bo'lsa (admin shu orada narxni\n    # o'zgartirgan) — u bilmagan summani to'lab qo'ymasligi uchun to'xtatamiz.\n    if data.expected_total is not None and data.expected_total != total:\n        total_text = f\"{total:,}\".replace(\",\", \" \")  # 324000 -> \"324 000\"\n        raise ApiError(\n            409,\n            \"Narxlar o'zgargan\",\n            {\"total\": f\"Joriy narxlar bilan jami {total_text} so'm. Savatchani tekshirib, qayta tasdiqlang.\"},\n        )\n\n    order = Order(user_id=user.id, address=data.address, phone=data.phone, status=\"new\", total=total)\n    for book_id, qty in quantities.items():\n        book = books[book_id]\n        book.stock -= qty  # ombordagi qoldiq kamayadi\n        # Nom va narx NUSXALANADI: keyin narx o'zgarsa ham buyurtma summasi o'zgarmaydi\n        order.items.append(OrderItem(book_id=book.id, title=book.title, unit_price=book.price, quantity=qty))\n\n    db.add(order)\n    db.commit()  # <- shu yerda hammasi birdaniga bazaga yoziladi\n    db.refresh(order)\n    return order",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Qadamlar:</p>\n<ol><li><strong>Takrorlarni birlashtirish.</strong> Bir kitob ikki qatorda kelsa, soni qo'shiladi (<code>defaultdict(int)</code>).</li><li><strong>Qulflash</strong> va <strong>avval hammasini tekshirish</strong>, keyin o'zgartirish. Xatolar <code>errors</code> ga yig'iladi va birdaniga qaytariladi: mijoz qaysi kitoblar yetishmasligini bir marta ko'radi.</li><li><strong>Narxni server hisoblaydi.</strong> Frontend faqat <code>book_id</code> va <code>quantity</code> yuboradi. Brauzerda narxni o'zgartirib \"arzon\" sotib olib bo'lmaydi.</li><li><strong><code>expected_total</code></strong> — savatcha brauzerda kunlab turishi mumkin, shu orada admin narxni oshiradi. Mijoz 100 000 ko'rgan, server esa 120 000 hisoblaydi. Mijoz bilmagan summani to'lab qo'ymasligi uchun buyurtma <strong>409</strong> bilan to'xtaydi. Frontend savatchani yangilaydi va mijoz yangi summani tasdiqlaydi.</li><li><strong>Nusxalash.</strong> <code>OrderItem(title=book.title, unit_price=book.price, ...)</code> — narx keyin o'zgarsa ham buyurtma summasi o'zgarmaydi.</li><li><strong><code>db.commit()</code></strong> — hammasi shu yerda birdaniga yoziladi.</li></ol>\n<p><code>raise ApiError(...)</code> funksiyani to'xtatadi. <code>commit()</code> ga yetib kelinmaydi, ombordagi <code>stock -= qty</code> o'zgarishlari ham bazaga yozilmaydi.</p>\n<h2>4-qadam: mijoz buyurtmalari va bekor qilish</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/orders.py",
     "lang": "python",
     "code": "@router.get(\"/my\", response_model=list[OrderOut])\ndef my_orders(db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    stmt = (\n        select(Order)\n        .options(selectinload(Order.items))  # qatorlarni alohida, lekin bitta so'rovda oladi\n        .where(Order.user_id == user.id)\n        .order_by(Order.created_at.desc())\n    )\n    return db.scalars(stmt).all()\n\n\n@router.post(\"/{order_id}/cancel\", response_model=OrderOut)\ndef cancel_my_order(order_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    order = _lock_order(db, order_id)\n    # Boshqa birovning buyurtmasi bo'lsa ham \"topilmadi\" deymiz:\n    # \"bunday buyurtma bor, lekin sizniki emas\" degan ma'lumotni ham bermaymiz.\n    if order is None or order.user_id != user.id:\n        raise HTTPException(status_code=404, detail=\"Buyurtma topilmadi\")\n    # Mijoz faqat hali ishlov berilmagan buyurtmani bekor qila oladi.\n    # Admin \"Jarayonda\" ga o'tkazgan bo'lsa — kitob jo'natilgan bo'lishi mumkin.\n    if order.status != \"new\":\n        raise HTTPException(\n            status_code=409,\n            detail=\"Faqat \\\"Yangi\\\" holatidagi buyurtmani bekor qilish mumkin. Do'kon bilan bog'laning.\",\n        )\n\n    _return_to_stock(db, order)\n    order.status = \"cancelled\"\n    db.commit()  # ombor qaytishi va holat o'zgarishi — bitta tranzaksiyada\n    return order",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>/my</code></strong> — faqat <strong>o'z</strong> buyurtmalari: <code>.where(Order.user_id == user.id)</code>.</li><li><strong>Bekor qilish:</strong><ul><li>birovning buyurtmasi uchun ham <strong>404</strong> qaytadi. \"Bunday buyurtma bor, lekin sizniki emas\" degan ma'lumotni ham bermaymiz;</li><li>faqat <code>new</code> holatida. Admin \"Tayyorlanmoqda\" ga o'tkazgan bo'lsa, kitob jo'natilgan bo'lishi mumkin: <strong>409</strong>;</li><li>kitoblar omborga qaytadi va holat o'zgaradi. Ikkalasi <strong>bitta</strong> tranzaksiyada.</li></ul></li></ul>\n<div class=\"callout callout-warn\"><div class=\"callout-title\">Route tartibi muhim</div><p><code>/my</code> manzili <code>/{order_id}/...</code> dan <strong>oldin</strong> e'lon qilingan. FastAPI route larni yozilgan tartibda tekshiradi. Shablon (<code>/{order_id}</code>) oldin tursa, <code>/my</code> ham unga tushib, <code>\"my\"</code> ni raqamga aylantirishga urinardi (422).</p></div>\n<h2>5-qadam: admin</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/orders.py",
     "lang": "python",
     "code": "@router.get(\"\", response_model=list[OrderAdminOut], dependencies=[Depends(require_admin)])\ndef all_orders(status: OrderStatus | None = None, db: Session = Depends(get_db)):\n    stmt = select(Order).options(selectinload(Order.items), selectinload(Order.user)).order_by(Order.created_at.desc())\n    if status:\n        stmt = stmt.where(Order.status == status)\n    return db.scalars(stmt).all()\n\n\n@router.patch(\"/{order_id}/status\", response_model=OrderAdminOut, dependencies=[Depends(require_admin)])\ndef change_status(order_id: int, data: OrderStatusIn, db: Session = Depends(get_db)):\n    order = _lock_order(db, order_id, selectinload(Order.user))\n    if order is None:\n        raise HTTPException(status_code=404, detail=\"Buyurtma topilmadi\")\n    if order.status == \"cancelled\":\n        raise HTTPException(status_code=400, detail=\"Bekor qilingan buyurtma holatini o'zgartirib bo'lmaydi\")\n\n    if data.status == \"cancelled\":\n        _return_to_stock(db, order)  # bekor qilinsa — kitoblar omborga qaytadi\n\n    order.status = data.status\n    db.commit()\n    return order",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><code>?status=new</code> — ixtiyoriy filtr. <code>OrderStatus | None</code> tufayli noto'g'ri qiymat 422 beradi.</li><li><strong><code>PATCH</code></strong> — obyektning <strong>bir qismini</strong> o'zgartirish (faqat holat). <code>PUT</code> esa butun obyektni almashtiradi.</li><li>Bekor qilingan buyurtmani qayta ochib bo'lmaydi: kitoblar allaqachon omborga qaytgan.</li></ul>\n<h2>6-qadam: ulash</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom fastapi.staticfiles import StaticFiles\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .config import UPLOAD_DIR\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth, books, categories, orders\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# Yuklangan muqovalar:  /uploads/ab12cd.jpg  ->  backend/uploads/ab12cd.jpg\nUPLOAD_DIR.mkdir(exist_ok=True)\napp.mount(\"/uploads\", StaticFiles(directory=UPLOAD_DIR), name=\"uploads\")\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\napp.include_router(books.router)\napp.include_router(orders.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      26,
      60
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring (Swagger da, oddiy foydalanuvchi tokeni bilan)</div><ol><li><code>POST /api/orders</code>: <code>{\"items\": [{\"book_id\": 1, \"quantity\": 2}], \"address\": \"Toshkent, Chilonzor 5\", \"phone\": \"+998 90 123 45 67\"}</code> → <strong>201</strong>, <code>total</code> serverda hisoblangan.</li><li><a href=\"http://127.0.0.1:8000/api/books/1\" target=\"_blank\" rel=\"noopener\">/api/books/1</a> — <code>stock</code> 2 taga kamaydi.</li><li><code>\"quantity\": 100</code> → <strong>409</strong> <code>\"Ba'zi kitoblar yetarli emas\"</code>, <code>fields</code> da qancha qolgani yozilgan. Ombor o'zgarmaydi.</li><li><code>\"expected_total\": 1</code> qo'shib yuboring → <strong>409</strong> <code>\"Narxlar o'zgargan\"</code>.</li><li><code>GET /api/orders/my</code> → buyurtmangiz. <code>POST /api/orders/{id}/cancel</code> → <code>status: \"cancelled\"</code>, kitoblar omborga qaytadi. Qayta bekor qilsangiz → <strong>409</strong>.</li><li>Admin tokeni bilan: <code>GET /api/orders?status=new</code>, <code>PATCH /api/orders/{id}/status</code> <code>{\"status\": \"processing\"}</code>.</li></ol></div>\n<p><code>FOR UPDATE</code> haqiqatan ishlashini 14-darsda avtomatik test bilan isbotlaymiz. Test 5 ta xaridor nomidan bir vaqtda so'rov yuboradi va oxirgi 2 ta kitob faqat 2 marta sotilganini tekshiradi.</p>"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/orders.py",
    "backend/app/schemas.py"
   ]
  },
  {
   "n": 12,
   "slug": "12-sharhlar",
   "title": "Sharhlar, reyting va \"Xarid qilgan\" belgisi",
   "module": "Backend",
   "goal": "Sharh yozish (UPSERT), o'rtacha bahoni va \"xarid qilgan\" belgisini har safar bazadan hisoblash.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Kitobga 1–5 yulduz va matn bilan sharh yozish mumkin bo'ladi. Bu dars uchta qiziq g'oyani ko'rsatadi:</p>\n<ol><li><strong>O'rtacha baho saqlanmaydi</strong>, har safar hisoblanadi.</li><li><strong>UPSERT</strong> — \"yo'q bo'lsa yarat, bor bo'lsa yangila\" amali <strong>bitta</strong> SQL buyruqda.</li><li><strong>Hisoblanadigan belgi</strong> — \"✓ Xarid qilgan\" buyurtmalar jadvalidan olinadi.</li></ol>\n<h2>Hisoblanadigan maydonlar: <code>column_property</code></h2>\n<p>4-darsda <code>models.py</code> oxiriga yozgan kodni eslang:</p>\n<pre class=\"snippet\"><code data-lang=\"python\">Book.rating_avg = column_property(\n    select(func.round(func.avg(Review.rating), 1))\n    .where(Review.book_id == Book.id)\n    .correlate_except(Review)\n    .scalar_subquery()\n)</code></pre>\n<p>Endi har safar kitob o'qilganda SQLAlchemy shunday SQL yuboradi:</p>\n<pre class=\"snippet\"><code data-lang=\"sql\">SELECT books.*,\n       (SELECT round(avg(rating), 1) FROM reviews WHERE reviews.book_id = books.id) AS rating_avg,\n       (SELECT count(id)             FROM reviews WHERE reviews.book_id = books.id) AS rating_count\nFROM books ...</code></pre>\n<p>Ichki <code>SELECT</code> — <strong>korrelyatsiyalangan subquery</strong>: u har bir kitob qatori uchun <strong>o'sha</strong> kitobning (<code>books.id</code>) sharhlarini hisoblaydi. <code>correlate_except(Review)</code> — \"<code>books</code> tashqi so'rovdan olinsin, <code>reviews</code> esa ichki so'rovning o'zida bo'lsin\" degani.</p>\n<p><strong>Nega <code>books</code> jadvalida <code>rating_avg</code> ustuni yo'q?</strong> Ustun bo'lsa, har bir sharh qo'shilganda, o'zgarganda va o'chirilganda uni yangilashni unutmaslik kerak bo'lardi. Bitta joyda unutilsa, raqam noto'g'ri bo'lib qoladi. Hisoblanadigan maydon esa <strong>hech qachon eskirmaydi</strong>. Juda katta saytlarda tezlik uchun baribir ustunda saqlanadi, bizning hajmda esa farq sezilmaydi.</p>\n<p><code>Review.purchased</code> ham shunday ishlaydi, faqat <code>EXISTS</code> bilan: \"shu foydalanuvchining bekor qilinmagan buyurtmasida shu kitob <strong>kamida bitta</strong> marta bormi?\" <code>EXISTS</code> birinchi mos qatorni topishi bilan qidirishni to'xtatadi. Buyurtma bekor qilinsa, belgi o'zi yo'qoladi, hech narsani yangilash shart emas.</p>\n<h2>1-qadam: sxemalar</h2>\n<p>Bu safar bo'lakni fayl oxiriga emas, <strong>buyurtmalar bo'limidan oldin</strong> qo'shing. Fayldagi tartib mavzular tartibiga mos bo'lsin:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ============================ SHARHLAR ============================\nclass ReviewIn(Schema):\n    rating: int = Field(ge=1, le=5)\n    text: str = Field(default=\"\", max_length=1000)  # matn ixtiyoriy — faqat yulduz qo'yish ham mumkin\n\n\nclass ReviewUser(Schema):\n    \"\"\"Sharh muallifi. Faqat ism — email boshqa foydalanuvchilarga ko'rsatilmaydi.\"\"\"\n    id: int\n    full_name: str\n\n\nclass ReviewOut(Schema):\n    id: int\n    book_id: int\n    rating: int\n    text: str\n    created_at: datetime\n    updated_at: datetime  # created_at dan farq qilsa — sharh tahrirlangan\n    purchased: bool       # muallif kitobni sotib olganmi (\"✓ Xarid qilgan\" belgisi)\n    user: ReviewUser",
     "mode": "part",
     "hint": "before:# ============================ BUYURTMALAR ============================",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>ReviewUser</code> da faqat <code>id</code> va <code>full_name</code> bor. Sharhni hamma ko'radi, shuning uchun muallifning <strong>emailini</strong> ko'rsatmaymiz. Bu shaxsiy ma'lumot.</p>\n<h2>2-qadam: router</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/reviews.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/reviews.py — SHARHLAR VA REYTING\n----------------------------------------\n  GET    /api/books/{book_id}/reviews     -> hamma: kitob sharhlari (yangilari avval)\n  PUT    /api/books/{book_id}/reviews/me  -> foydalanuvchi: o'z sharhini yozish yoki tahrirlash\n  DELETE /api/books/{book_id}/reviews/me  -> foydalanuvchi: o'z sharhini o'chirish\n  DELETE /api/reviews/{review_id}         -> admin: istalgan sharhni o'chirish (moderatsiya)\n\nBitta foydalanuvchi bitta kitobga bitta sharh yozadi (models.py: UNIQUE\n(user_id, book_id)). Qayta yozsa — eskisi yangilanadi. O'rtacha baho va\n\"✓ Xarid qilgan\" belgisi alohida saqlanmaydi: models.py dagi Book.rating_avg va\nReview.purchased har safar hisoblaydi.\n\"\"\"\n\nfrom fastapi import APIRouter, Depends, HTTPException, Response\nfrom sqlalchemy import func, select\nfrom sqlalchemy.dialects.postgresql import insert as pg_insert\nfrom sqlalchemy.orm import Session, joinedload\n\nfrom ..database import get_db\nfrom ..models import Book, Review, User\nfrom ..schemas import ReviewIn, ReviewOut\nfrom ..security import get_current_user, require_admin\n\nrouter = APIRouter(tags=[\"Sharhlar\"])\n\n\ndef _ensure_book(db: Session, book_id: int) -> None:\n    if db.get(Book, book_id) is None:\n        raise HTTPException(status_code=404, detail=\"Kitob topilmadi\")",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Bu router da <code>prefix</code> yo'q: manzillar ikki xil (<code>/api/books/{id}/reviews</code> va <code>/api/reviews/{id}</code>), shuning uchun har biri to'liq yoziladi.</p>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/reviews.py",
     "lang": "python",
     "code": "@router.get(\"/api/books/{book_id}/reviews\", response_model=list[ReviewOut])\ndef list_reviews(book_id: int, db: Session = Depends(get_db)):\n    _ensure_book(db, book_id)\n    stmt = (\n        select(Review)\n        .options(joinedload(Review.user))  # muallif ismi ham shu so'rovda (JOIN)\n        .where(Review.book_id == book_id)\n        .order_by(Review.updated_at.desc(), Review.id.desc())\n    )\n    return db.scalars(stmt).all()",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>order_by(Review.updated_at.desc(), Review.id.desc())</code> — yangi va yaqinda tahrirlangan sharhlar avval chiqadi.</p>\n<h3>UPSERT</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/reviews.py",
     "lang": "python",
     "code": "@router.put(\"/api/books/{book_id}/reviews/me\", response_model=ReviewOut)\ndef save_my_review(book_id: int, data: ReviewIn, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    _ensure_book(db, book_id)\n\n    # UPSERT — PostgreSQL ning  INSERT ... ON CONFLICT DO UPDATE  buyrug'i:\n    #   sharh yo'q bo'lsa — yaratadi, bor bo'lsa (UNIQUE buzilsa) — yangilaydi.\n    # Hammasi BITTA so'rovda. \"Avval qidir, keyin yarat\" usulida tugma ikki marta\n    # tez bosilsa, ikkala so'rov ham \"yo'q\" deb ko'rib, ikkinchisi xato berardi.\n    stmt = (\n        pg_insert(Review)\n        .values(user_id=user.id, book_id=book_id, rating=data.rating, text=data.text)\n        .on_conflict_do_update(\n            constraint=\"one_review_per_book\",\n            set_={\"rating\": data.rating, \"text\": data.text, \"updated_at\": func.now()},\n        )\n        .returning(Review.id)\n    )\n    review_id = db.scalar(stmt)\n    db.commit()\n    return db.get(Review, review_id, options=[joinedload(Review.user)])",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><strong>Muammo.</strong> Oddiy yo'l: \"avval qidir, yo'q bo'lsa yarat, bor bo'lsa yangila\". Lekin tugma tez ikki marta bosilsa, ikkala so'rov ham bir vaqtda \"yo'q\" deb ko'radi va ikkalasi ham yaratishga urinadi. Ikkinchisi <code>UNIQUE</code> cheklovi tufayli <strong>500</strong> xato beradi.</p>\n<p><strong>Yechim.</strong> PostgreSQL ning <code>INSERT ... ON CONFLICT DO UPDATE</code> buyrug'i:</p>\n<pre class=\"snippet\"><code data-lang=\"sql\">INSERT INTO reviews (user_id, book_id, rating, text) VALUES (5, 3, 4, 'Zo''r')\nON CONFLICT ON CONSTRAINT one_review_per_book\nDO UPDATE SET rating = 4, text = 'Zo''r', updated_at = now()\nRETURNING reviews.id</code></pre>\n<p>Hammasi <strong>bitta atomar</strong> buyruqda bajariladi, poyga holati bo'lmaydi. <code>RETURNING</code> yaratilgan yoki yangilangan sharhning <code>id</code> sini qaytaradi.</p>\n<p><code>pg_insert</code> — PostgreSQL ga xos <code>insert</code> (<code>sqlalchemy.dialects.postgresql</code>). Oddiy <code>insert</code> da <code>on_conflict_do_update</code> yo'q.</p>\n<h3>O'chirish</h3>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/reviews.py",
     "lang": "python",
     "code": "@router.delete(\"/api/books/{book_id}/reviews/me\", status_code=204)\ndef delete_my_review(book_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):\n    review = db.scalar(select(Review).where(Review.book_id == book_id, Review.user_id == user.id))\n    if review is None:\n        raise HTTPException(status_code=404, detail=\"Sizda bu kitobga sharh yo'q\")\n    db.delete(review)\n    db.commit()\n    return Response(status_code=204)\n\n\n@router.delete(\"/api/reviews/{review_id}\", status_code=204, dependencies=[Depends(require_admin)])\ndef delete_review(review_id: int, db: Session = Depends(get_db)):\n    review = db.get(Review, review_id)\n    if review is None:\n        raise HTTPException(status_code=404, detail=\"Sharh topilmadi\")\n    db.delete(review)\n    db.commit()\n    return Response(status_code=204)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Ikki xil o'chirish bor:</p>\n<ul><li><strong><code>/books/{id}/reviews/me</code></strong> — foydalanuvchi <strong>o'z</strong> sharhini o'chiradi. Sharh <code>user_id</code> bo'yicha topiladi, shuning uchun birovnikini o'chirib bo'lmaydi.</li><li><strong><code>/reviews/{id}</code></strong> — <strong>admin</strong> istalgan sharhni o'chiradi (moderatsiya: haqorat, reklama).</li></ul>\n<h2>3-qadam: ulash</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom fastapi.staticfiles import StaticFiles\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .config import UPLOAD_DIR\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import auth, books, categories, orders, reviews\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# Yuklangan muqovalar:  /uploads/ab12cd.jpg  ->  backend/uploads/ab12cd.jpg\nUPLOAD_DIR.mkdir(exist_ok=True)\napp.mount(\"/uploads\", StaticFiles(directory=UPLOAD_DIR), name=\"uploads\")\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\napp.include_router(books.router)\napp.include_router(orders.router)\napp.include_router(reviews.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      26,
      61
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><a href=\"http://127.0.0.1:8000/api/books/1/reviews\" target=\"_blank\" rel=\"noopener\">/api/books/1/reviews</a> → seed qo'shgan 3 ta sharh, har birida <code>user.full_name</code> va <code>purchased: false</code>.</li><li>Swagger da foydalanuvchi tokeni bilan <code>PUT /api/books/1/reviews/me</code> <code>{\"rating\": 3, \"text\": \"Yaxshi\"}</code> → <strong>200</strong>. <a href=\"http://127.0.0.1:8000/api/books/1\" target=\"_blank\" rel=\"noopener\">/api/books/1</a> da <code>rating_avg</code> va <code>rating_count</code> o'zgardi.</li><li>Xuddi shu so'rovni <code>\"rating\": 5</code> bilan qayta yuboring → yangi sharh qo'shilmadi, eskisi yangilandi (<code>rating_count</code> o'sha).</li><li>11-darsdagi kabi shu foydalanuvchi bilan 1-kitobga buyurtma bering. Sharhlar ro'yxatida sizning sharhingizda <code>\"purchased\": true</code> paydo bo'ladi. Buyurtmani bekor qilsangiz, yana <code>false</code>.</li><li><code>\"rating\": 6</code> → <strong>422</strong> <code>\"5 dan katta bo'lmasin\"</code>.</li></ol></div>"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/reviews.py",
    "backend/app/schemas.py"
   ]
  },
  {
   "n": 13,
   "slug": "13-admin-api",
   "title": "Admin API: statistika va foydalanuvchilar",
   "module": "Backend",
   "goal": "Admin panel uchun umumiy statistika va foydalanuvchilar ro'yxatini yozish, backend ni yakunlash.",
   "time": "25 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Backend ning oxirgi qismi. Admin panelning bosh sahifasida raqamlar ko'rsatiladi: nechta kitob, foydalanuvchi va buyurtma bor, tushum qancha, qaysi kitoblar tugayapti.</p>\n<h2>1-qadam: sxemalar</h2>\n<p><code>schemas.py</code> ning oxiriga:</p>"
    },
    {
     "type": "code",
     "path": "backend/app/schemas.py",
     "lang": "python",
     "code": "# ============================ ADMIN ============================\nclass LowStockBook(Schema):\n    id: int\n    title: str\n    stock: int\n\n\nclass StatsOut(Schema):\n    books: int\n    users: int\n    orders: int\n    new_orders: int\n    revenue: int  # bekor qilinmagan buyurtmalar summasi\n    low_stock: list[LowStockBook]\n\n\nclass AdminUserOut(UserOut):\n    order_count: int",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>AdminUserOut(UserOut)</code> — foydalanuvchi ma'lumotlari va buyurtmalari soni.</p>\n<h2>2-qadam: router</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/routers/admin.py",
     "lang": "python",
     "code": "\"\"\"\nrouters/admin.py — ADMIN PANEL UCHUN QO'SHIMCHA MA'LUMOTLAR\n-----------------------------------------------------------\n  GET /api/admin/stats  -> umumiy statistika (dashboard)\n  GET /api/admin/users  -> foydalanuvchilar ro'yxati\n\nrouter darajasidagi dependencies — shu fayldagi HAMMA route faqat admin uchun.\n\"\"\"\n\nfrom fastapi import APIRouter, Depends\nfrom sqlalchemy import func, select\nfrom sqlalchemy.orm import Session\n\nfrom ..database import get_db\nfrom ..models import Book, Order, User\nfrom ..schemas import AdminUserOut, StatsOut, UserOut\nfrom ..security import require_admin\n\nrouter = APIRouter(prefix=\"/api/admin\", tags=[\"Admin\"], dependencies=[Depends(require_admin)])\n\nLOW_STOCK_LIMIT = 3  # shundan kam qolgan kitoblar \"tugayapti\" ro'yxatiga tushadi\n\n\n@router.get(\"/stats\", response_model=StatsOut)\ndef stats(db: Session = Depends(get_db)):\n    return {\n        \"books\": db.scalar(select(func.count(Book.id))),\n        \"users\": db.scalar(select(func.count(User.id))),\n        \"orders\": db.scalar(select(func.count(Order.id))),\n        \"new_orders\": db.scalar(select(func.count(Order.id)).where(Order.status == \"new\")),\n        # COALESCE — buyurtma bo'lmasa SUM NULL qaytaradi, uni 0 ga almashtiramiz\n        \"revenue\": db.scalar(select(func.coalesce(func.sum(Order.total), 0)).where(Order.status != \"cancelled\")),\n        \"low_stock\": db.scalars(\n            select(Book).where(Book.stock <= LOW_STOCK_LIMIT).order_by(Book.stock, Book.title).limit(10)\n        ).all(),\n    }\n\n\n@router.get(\"/users\", response_model=list[AdminUserOut])\ndef users(db: Session = Depends(get_db)):\n    stmt = (\n        select(User, func.count(Order.id).label(\"order_count\"))\n        .outerjoin(Order, Order.user_id == User.id)\n        .group_by(User.id)\n        .order_by(User.created_at.desc())\n    )\n    # Har bir qator = (User obyekti, buyurtmalar soni)\n    return [\n        {**UserOut.model_validate(user).model_dump(), \"order_count\": count}\n        for user, count in db.execute(stmt)\n    ]",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>APIRouter(..., dependencies=[Depends(require_admin)])</code></strong> — tekshiruv <strong>router darajasida</strong>: shu fayldagi <strong>hamma</strong> manzil faqat admin uchun. Har bir route ga alohida yozish shart emas va yangi manzil qo'shganda tekshiruvni unutib qo'yish ham mumkin bo'lmaydi.</li><li><strong><code>func.count</code>, <code>func.sum</code></strong> — SQL ning <code>COUNT()</code> va <code>SUM()</code> funksiyalari.</li><li><strong><code>func.coalesce(func.sum(...), 0)</code></strong> — buyurtma bo'lmasa, <code>SUM</code> <code>0</code> emas, <code>NULL</code> qaytaradi. <code>COALESCE</code> uni <code>0</code> ga almashtiradi.</li><li><strong>Tushum</strong> — bekor qilinmagan buyurtmalar summasi.</li><li><strong>Foydalanuvchilar</strong> — <code>LEFT JOIN</code> + <code>GROUP BY</code> (8-darsdagi kategoriyalar kabi). Har bir natija qatori <code>(User, son)</code> juftligi bo'ladi. <code>UserOut.model_validate(user).model_dump()</code> foydalanuvchini lug'atga aylantiradi, keyin unga <code>order_count</code> qo'shiladi.</li></ul>\n<h2>3-qadam: <code>main.py</code> ning yakuniy ko'rinishi</h2>"
    },
    {
     "type": "code",
     "path": "backend/app/main.py",
     "lang": "python",
     "code": "r\"\"\"\nmain.py — BACKEND KIRISH NUQTASI (FastAPI ilovasi)\n--------------------------------------------------\nIshga tushirish (backend papkasida):\n    .\\.venv\\Scripts\\uvicorn app.main:app --reload\n\n    http://127.0.0.1:8000/docs  -> Swagger: barcha API larni brauzerda sinash\n    http://127.0.0.1:8000/api/health -> server va baza ishlayaptimi\n\nBu fayl faqat \"yig'adi\": sozlamalar, xato ushlovchilar, statik fayllar va\nrouters/ papkasidagi route lar.\n\"\"\"\n\nfrom contextlib import asynccontextmanager\n\nfrom fastapi import Depends, FastAPI\nfrom fastapi.exceptions import RequestValidationError\nfrom fastapi.responses import RedirectResponse\nfrom fastapi.staticfiles import StaticFiles\nfrom sqlalchemy import text\nfrom sqlalchemy.orm import Session\n\nfrom .config import UPLOAD_DIR\nfrom .database import engine, get_db, init_db\nfrom .errors import ApiError, api_error_handler, validation_error_handler\nfrom .routers import admin, auth, books, categories, orders, reviews\n\n\n@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    # Server ishga tushganda: jadvallar yo'q bo'lsa — yaratamiz (bor bo'lsa tegmaydi),\n    # keyin qo'shilgan ustunlarni qo'shamiz (database.py: SCHEMA_UPGRADES).\n    # Katta loyihalarda buning o'rniga \"migratsiya\" vositasi (Alembic) ishlatiladi.\n    init_db()\n    yield\n    # Server to'xtaganda: ulanishlar hovuzini yopamiz\n    engine.dispose()\n\n\napp = FastAPI(\n    title=\"Kitob do'koni API\",\n    version=\"1.0.0\",\n    description=\"O'quv loyihasi: React + FastAPI + PostgreSQL. \"\n    \"Himoyalangan API larni sinash uchun /api/auth/login dan token oling va **Authorize** tugmasini bosing.\",\n    lifespan=lifespan,\n)\n\n# Xatolarni bir xil shaklga keltiruvchi ushlovchilar (errors.py)\napp.add_exception_handler(RequestValidationError, validation_error_handler)\napp.add_exception_handler(ApiError, api_error_handler)\n\n# Yuklangan muqovalar:  /uploads/ab12cd.jpg  ->  backend/uploads/ab12cd.jpg\nUPLOAD_DIR.mkdir(exist_ok=True)\napp.mount(\"/uploads\", StaticFiles(directory=UPLOAD_DIR), name=\"uploads\")\n\n# API route lari\napp.include_router(auth.router)\napp.include_router(categories.router)\napp.include_router(books.router)\napp.include_router(orders.router)\napp.include_router(reviews.router)\napp.include_router(admin.router)\n\n\n@app.get(\"/\", include_in_schema=False)\ndef root():\n    # http://127.0.0.1:8000 ochilsa — API hujjatlariga (Swagger) yo'naltiramiz\n    return RedirectResponse(\"/docs\")\n\n\n@app.get(\"/api/health\", tags=[\"Tizim\"])\ndef health(db: Session = Depends(get_db)):\n    db.execute(text(\"SELECT 1\"))  # baza javob bermasa — shu yerda xato chiqadi\n    return {\"status\": \"ok\", \"database\": \"ok\"}",
     "mode": "replace",
     "hl": [
      26,
      62
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Admin tokeni bilan <code>GET /api/admin/stats</code> → <code>{\"books\": 12, \"users\": ..., \"orders\": ..., \"new_orders\": ..., \"revenue\": ..., \"low_stock\": [...]}</code>. <code>low_stock</code> da qoldig'i 3 va undan kam kitoblar: \"Sariq devni minib\" (0), \"Odam tanasi...\" (1)...</li><li><code>GET /api/admin/users</code> → foydalanuvchilar va <code>order_count</code>.</li><li>Oddiy foydalanuvchi tokeni bilan → <strong>403</strong>, tokensiz → <strong>401</strong>.</li></ol></div>\n<h2>Backend tayyor! 🎉</h2>\n<p>Swagger sahifasida endi to'liq API bor:</p>\n<div class=\"table-wrap\"><table><thead><tr><th>Guruh</th><th>Manzillar</th></tr></thead><tbody><tr><td>Auth</td><td>register, login, me (GET/PUT), me/password, logout-others</td></tr><tr><td>Kategoriyalar</td><td>ro'yxat + admin CRUD</td></tr><tr><td>Kitoblar</td><td>ro'yxat (qidiruv, filtr, saralash, sahifalash, ids), bitta kitob, admin CRUD, muqova</td></tr><tr><td>Buyurtmalar</td><td>berish, mening buyurtmalarim, bekor qilish, admin: ro'yxat va holat</td></tr><tr><td>Sharhlar</td><td>ro'yxat, o'z sharhi (UPSERT / o'chirish), admin moderatsiya</td></tr><tr><td>Admin</td><td>statistika, foydalanuvchilar</td></tr><tr><td>Tizim</td><td>health</td></tr></tbody></table></div>\n<p>Har bir manzilni Swagger da qo'lda tekshirish ko'p vaqt oladi va oson unutiladi. Keyingi darsda bularning hammasini <strong>avtomatik</strong> tekshiradigan testlar yozamiz.</p>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py  ◀ shu darsda\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py  ◀ shu darsda\n│   │   ├── models.py\n│   │   ├── schemas.py  ◀ shu darsda\n│   │   └── security.py\n│   ├── .env.example\n│   ├── requirements.txt\n│   └── seed.py\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   └── db-stop.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "backend/app/main.py",
    "backend/app/routers/admin.py",
    "backend/app/schemas.py"
   ]
  },
  {
   "n": 14,
   "slug": "14-testlar",
   "title": "Avtomatik testlar (pytest)",
   "module": "Testlar",
   "goal": "Backend ni har o'zgarishdan keyin bir buyruq bilan tekshiradigan 139 ta test yozish va ishga tushirish.",
   "time": "60 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Backend ni Swagger da qo'lda tekshirdik. Lekin ertaga <code>orders.py</code> ga bitta qator qo'shsangiz, hammasini qaytadan tekshirasizmi? <strong>Avtomatik testlar</strong> shu muammoni hal qiladi: ular kodni ishga tushirib, natijani kutilgani bilan solishtiradi. 139 ta tekshiruv taxminan 15 soniyada bajariladi.</p>\n<h2>Test qanday ko'rinadi</h2>\n<pre class=\"snippet\"><code data-lang=\"python\">def test_create_category(client, admin):\n    r = client.post(\"/api/categories\", json={\"name\": \"Tarix\"}, headers=admin.headers)   # amal\n    assert r.status_code == 201                                                          # tekshirish\n    assert r.json()[\"name\"] == \"Tarix\"</code></pre>\n<ul><li><code>test_</code> bilan boshlanadigan funksiyani pytest o'zi topadi va ishga tushiradi.</li><li><code>assert shart</code> — shart bajarilmasa, test <strong>FAILED</strong> bo'ladi va pytest nima kutilgani hamda nima kelganini ko'rsatadi.</li><li><code>client</code>, <code>admin</code> — <strong>fixture</strong> lar. Test ularni parametr sifatida so'raydi, pytest esa o'zi tayyorlab beradi.</li></ul>\n<h2>1-qadam: kutubxonalar va sozlamalar</h2>"
    },
    {
     "type": "code",
     "path": "backend/requirements-dev.txt",
     "lang": "ini",
     "code": "# Faqat dasturchi uchun (testlar):  pip install -r requirements-dev.txt\n-r requirements.txt       # asosiy kutubxonalar ham kerak\npytest>=8.0               # testlarni topadi, ishga tushiradi, natijani ko'rsatadi\nhttpx2                    # FastAPI TestClient shu kutubxona ustida ishlaydi (Starlette 1.x)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>-r requirements.txt</code> — asosiy ro'yxatni ham o'rnatadi. Testlar faqat dasturchiga kerak, shuning uchun ular alohida faylda.</p>"
    },
    {
     "type": "code",
     "path": "backend/pytest.ini",
     "lang": "ini",
     "code": "# pytest sozlamalari. Ishga tushirish (backend papkasida):\n#     .\\.venv\\Scripts\\python -m pytest\n[pytest]\n# testlar shu papkada (test_*.py fayllar, test_ bilan boshlanadigan funksiyalar)\ntestpaths = tests\n# \"from app.main import app\" ishlashi uchun backend papkasi import yo'liga qo'shiladi\npythonpath = .\n# -ra: oxirida o'tmagan / o'tkazib yuborilgan testlar ro'yxati\naddopts = -ra",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python -m pip install -r requirements-dev.txt"
    },
    {
     "type": "html",
     "html": "<h2>2-qadam: alohida test bazasi</h2>\n<p>Testlar har safar jadvallarni <strong>tozalaydi</strong>. Ular ishchi bazada ishlasa, kitoblaringiz va buyurtmalaringiz o'chib ketardi. Shuning uchun testlar <code>kitob_dokoni_test</code> bazasidan foydalanadi. 2-darsdagi <code>db-init.ps1</code> uni allaqachon yaratgan. Baza oldinroq, test bazasisiz yaratilgan bo'lsa, shu skript qo'shib beradi:</p>"
    },
    {
     "type": "code",
     "path": "scripts/db-test-create.ps1",
     "lang": "powershell",
     "code": "# =====================================================================\n# scripts/db-test-create.ps1 - TESTLAR UCHUN ALOHIDA BAZA (kitob_dokoni_test)\n# ---------------------------------------------------------------------\n# pytest testlari ishchi bazani (kitob_dokoni) emas, shu alohida bazani\n# ishlatadi. Har bir test oldidan undagi jadvallar tozalanadi - shuning\n# uchun ishchi ma'lumotlar (kitoblar, buyurtmalar) hech qachon o'chmaydi.\n#\n# Ishlatish (kitob-dokoni papkasida, PostgreSQL ishlab turganda):\n#     .\\scripts\\db-test-create.ps1\n# Qayta ishga tushirish xavfsiz: baza allaqachon bo'lsa, hech narsa qilmaydi.\n# (db-init.ps1 yangi o'rnatishda test bazasini o'zi ham yaratadi.)\n# =====================================================================\n\n$ErrorActionPreference = 'Stop'\n\n$PgBin  = 'C:\\Program Files\\PostgreSQL\\18\\bin'\n$Port   = 5433\n$Root   = Split-Path $PSScriptRoot -Parent           # kitob-dokoni papkasi\n$PwFile = Join-Path $Root 'db\\postgres-parol.txt'    # superuser paroli (db-init.ps1 yozgan)\n$TestDb = 'kitob_dokoni_test'\n\nif (-not (Test-Path $PwFile)) {\n    throw \"Topilmadi: $PwFile. Avval .\\scripts\\db-init.ps1 ni ishga tushiring.\"\n}\n\n# Parolni ekranga chiqarmaymiz - faqat psql uchun muhit o'zgaruvchisiga beramiz\n$env:PGPASSWORD = (Get-Content $PwFile -Raw).Trim()\ntry {\n    $psql   = \"$PgBin\\psql.exe\"\n    $common = @('-h', '127.0.0.1', '-p', $Port, '-U', 'postgres', '-d', 'postgres', '-v', 'ON_ERROR_STOP=1')\n\n    # -tA: faqat qiymatning o'zi (sarlavha va ramkasiz). Baza bor bo'lsa \"1\" qaytadi.\n    $exists = & $psql @common -tAc \"SELECT 1 FROM pg_database WHERE datname = '$TestDb'\"\n    if ($LASTEXITCODE -ne 0) { throw \"psql ulana olmadi. PostgreSQL ishlayaptimi? (.\\scripts\\db-start.ps1)\" }\n\n    if (\"$exists\".Trim() -eq '1') {\n        Write-Host \"Test bazasi allaqachon bor: $TestDb\" -ForegroundColor Yellow\n    } else {\n        # Egasi - ilova roli: testlar ham shu cheklangan rol bilan ishlaydi\n        & $psql @common -q -c \"CREATE DATABASE $TestDb OWNER kitob_app;\"\n        if ($LASTEXITCODE -ne 0) { throw \"CREATE DATABASE xato bilan tugadi\" }\n        Write-Host \"Tayyor: $TestDb bazasi yaratildi (egasi kitob_app)\" -ForegroundColor Green\n    }\n} finally {\n    Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue\n}\n\nWrite-Host \"Testlarni ishga tushirish:  cd backend;  .\\.venv\\Scripts\\python -m pytest\"",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\n.\\scripts\\db-test-create.ps1"
    },
    {
     "type": "html",
     "html": "<p><code>Test bazasi allaqachon bor</code> yozuvi chiqsa, hammasi joyida.</p>\n<h2>3-qadam: <code>conftest.py</code> — umumiy tayyorgarlik</h2>\n<p>pytest <code>conftest.py</code> faylini testlardan <strong>oldin</strong> avtomatik o'qiydi. Unda hamma testlar uchun umumiy fixture lar turadi.</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": "New-Item -ItemType Directory -Force tests"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "\"\"\"\ntests/conftest.py — TESTLAR UCHUN UMUMIY TAYYORGARLIK\n=====================================================\npytest bu faylni testlardan OLDIN avtomatik o'qiydi. Bu yerda:\n\n  1) Testlar ALOHIDA bazaga (kitob_dokoni_test) yo'naltiriladi — ishchi\n     bazadagi kitoblar va buyurtmalarga hech qachon tegilmaydi.\n  2) \"Fixture\" lar e'lon qilinadi. Fixture — test uchun tayyorlab beriladigan\n     narsa (klient, foydalanuvchi, kitob...). Test uni shunchaki parametr\n     sifatida so'raydi, pytest o'zi yaratib uzatadi:\n\n         def test_buyurtma(client, user, make_book):\n             ...\n\n  3) Har bir test TOZA bazada boshlanadi (hamma jadvallar tozalanadi).\n     Shuning uchun testlar bir-biriga ta'sir qilmaydi va istalgan tartibda ishlaydi.\n\nTestClient — serverni (uvicorn) ishga tushirmasdan, FastAPI ilovasiga to'g'ridan-\nto'g'ri HTTP so'rov yuboradi. Javob xuddi haqiqiy serverdagidek keladi.\n\"\"\"\n\nimport atexit\nimport itertools\nimport os\nimport shutil\nimport tempfile\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nimport bcrypt\nimport pytest\nfrom dotenv import dotenv_values\nfrom sqlalchemy import text\nfrom sqlalchemy.engine import make_url\nfrom sqlalchemy.exc import OperationalError\n\nBACKEND_DIR = Path(__file__).resolve().parent.parent",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<h3>Test bazasiga yo'naltirish</h3>"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "# ----------------------------------------------------------------------\n# 1) TEST BAZASI. Bu qism `app` import qilinishidan OLDIN bajarilishi shart:\n#    app/config.py DATABASE_URL ni import paytida o'qiydi. Muhit o'zgaruvchisi\n#    .env dagidan ustun turadi (load_dotenv mavjud qiymatni almashtirmaydi).\n# ----------------------------------------------------------------------\ndef _test_database_url() -> str:\n    \"\"\"TEST_DATABASE_URL berilgan bo'lsa — o'sha, aks holda .env dagi baza nomi + \"_test\".\"\"\"\n    url = os.getenv(\"TEST_DATABASE_URL\")\n    if not url:\n        base = dotenv_values(BACKEND_DIR / \".env\").get(\"DATABASE_URL\")\n        if not base:\n            pytest.exit(\"backend/.env da DATABASE_URL topilmadi (README: o'rnatish bo'limi).\", returncode=2)\n        base_url = make_url(base)\n        url = base_url.set(database=f\"{base_url.database}_test\").render_as_string(hide_password=False)\n\n    # XAVFSIZLIK TO'SIG'I: testlar har safar jadvallarni tozalaydi. Adashib\n    # ishchi bazaga ulanib qolsak — hamma ma'lumot o'chib ketardi.\n    if not (make_url(url).database or \"\").endswith(\"_test\"):\n        pytest.exit(\"Xavfsizlik: test bazasining nomi '_test' bilan tugashi shart.\", returncode=2)\n    return url\n\n\nos.environ[\"DATABASE_URL\"] = _test_database_url()\n# Yuklangan muqovalar ham vaqtinchalik papkaga tushadi (backend/uploads ga emas).\n# atexit — Python tugaganda papkani o'chiradi (testlar yarim yo'lda to'xtasa ham).\nos.environ[\"UPLOAD_DIR\"] = tempfile.mkdtemp(prefix=\"kitob-test-uploads-\")\natexit.register(shutil.rmtree, os.environ[\"UPLOAD_DIR\"], ignore_errors=True)\n\n# Endi `app` ni import qilsa bo'ladi — u test bazasiga ulanadi\nfrom fastapi.testclient import TestClient  # noqa: E402\n\nfrom app.database import Base, SessionLocal, engine  # noqa: E402\nfrom app.main import app  # noqa: E402\nfrom app.models import User  # noqa: E402\nfrom app.security import hash_password  # noqa: E402\n\nassert engine.url.database.endswith(\"_test\")  # ikkinchi marta tekshiramiz — ehtiyot shart\n\nDEFAULT_PASSWORD = \"parol123\"  # test foydalanuvchilarining paroli (faqat test bazasida)",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Bu qism <code>app</code> import qilinishidan <strong>oldin</strong> bajarilishi shart. <code>app/config.py</code> <code>DATABASE_URL</code> ni import paytida o'qiydi. Biz muhit o'zgaruvchisini oldindan o'rnatamiz. <code>load_dotenv</code> mavjud muhit o'zgaruvchisini almashtirmaydi, shuning uchun <code>app</code> test bazasiga ulanadi.</p>\n<p><strong>Xavfsizlik to'sig'i:</strong> baza nomi <code>_test</code> bilan tugamasa, testlar umuman ishlamaydi. Adashib ishchi bazaga ulanib qolish xavfi yo'q.</p>\n<h3>Butun sessiya uchun</h3>"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "# ----------------------------------------------------------------------\n# 2) BUTUN TEST SESSIYASI UCHUN (scope=\"session\" — bir marta ishlaydi)\n# ----------------------------------------------------------------------\n@pytest.fixture(scope=\"session\", autouse=True)\ndef database_schema():\n    \"\"\"Testlar boshida jadvallarni modellardan qaytadan yaratadi, oxirida ulanishlarni yopadi.\"\"\"\n    try:\n        with engine.connect():\n            pass\n    except OperationalError:\n        pytest.exit(\n            \"Test bazasiga ulanib bo'lmadi. PostgreSQL ishlayaptimi (.\\\\scripts\\\\db-start.ps1)?\\n\"\n            \"Test bazasi yaratilganmi (.\\\\scripts\\\\db-test-create.ps1)?\",\n            returncode=2,\n        )\n    # drop_all + create_all — modelga yangi ustun qo'shilsa ham jadval mos bo'ladi\n    Base.metadata.drop_all(engine)\n    Base.metadata.create_all(engine)\n    yield\n    engine.dispose()\n\n\n@pytest.fixture(scope=\"session\", autouse=True)\ndef fast_bcrypt():\n    \"\"\"\n    bcrypt ataylab SEKIN (rounds=12, ~0.25 soniya) — parolni \"taxmin qilib\"\n    buzishni qiyinlashtirish uchun. Testlarda yuzlab foydalanuvchi yaratiladi,\n    shuning uchun bu yerda rounds=4 qilamiz. Ishchi serverda bunday QILINMAYDI!\n    \"\"\"\n    original = bcrypt.gensalt\n    with pytest.MonkeyPatch.context() as mp:\n        mp.setattr(bcrypt, \"gensalt\", lambda rounds=4, prefix=b\"2b\": original(rounds, prefix))\n        yield",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>scope=\"session\"</code></strong> — fixture butun test sessiyasida <strong>bir marta</strong> ishlaydi.</li><li><strong><code>autouse=True</code></strong> — testlar so'ramasa ham avtomatik ishlaydi.</li><li><strong><code>fast_bcrypt</code></strong> — bcrypt ataylab sekin. Testlarda yuzlab foydalanuvchi yaratiladi, shuning uchun \"qattiqlik\" darajasini (rounds) 12 dan 4 ga tushiramiz. <code>MonkeyPatch</code> funksiyani <strong>faqat testlar davomida</strong> almashtiradi.</li></ul>\n<h3>Har bir test uchun</h3>"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "# ----------------------------------------------------------------------\n# 3) HAR BIR TEST UCHUN\n# ----------------------------------------------------------------------\n@pytest.fixture(autouse=True)\ndef clean_tables():\n    \"\"\"\n    Har test oldidan barcha jadvallarni bo'shatadi.\n    TRUNCATE ... RESTART IDENTITY — id lar yana 1 dan boshlanadi;\n    CASCADE — bog'langan jadvallar (foreign key) ham birga tozalanadi.\n    \"\"\"\n    tables = \", \".join(table.name for table in Base.metadata.sorted_tables)\n    with engine.begin() as conn:\n        conn.execute(text(f\"TRUNCATE {tables} RESTART IDENTITY CASCADE\"))",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Har bir test <strong>toza bazada</strong> boshlanadi. Shuning uchun testlar bir-biriga ta'sir qilmaydi va istalgan tartibda ishlaydi. <code>RESTART IDENTITY</code> — <code>id</code> lar yana 1 dan boshlanadi.</p>"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "@pytest.fixture\ndef client():\n    \"\"\"FastAPI ilovasiga so'rov yuboruvchi klient:  client.get(\"/api/books\")\"\"\"\n    return TestClient(app)\n\n\n@dataclass\nclass Account:\n    \"\"\"Test foydalanuvchisi: id, email, parol va token.\"\"\"\n\n    id: int\n    email: str\n    password: str\n    token: str\n\n    @property\n    def headers(self) -> dict:\n        \"\"\"Token sarlavhasi:  client.get(\"/api/auth/me\", headers=user.headers)\"\"\"\n        return {\"Authorization\": f\"Bearer {self.token}\"}\n\n\n@pytest.fixture\ndef make_user(client):\n    \"\"\"\n    \"Fabrika\" fixture: funksiya qaytaradi, test uni xohlagancha chaqiradi.\n        aziz = make_user()\n        jasur = make_user(full_name=\"Jasur\")\n    Ro'yxatdan o'tish haqiqiy API orqali bo'ladi (POST /api/auth/register).\n    \"\"\"\n    counter = itertools.count(1)\n\n    def _make(full_name=\"Test Foydalanuvchi\", password=DEFAULT_PASSWORD, email=None):\n        email = email or f\"user{next(counter)}@example.com\"\n        r = client.post(\"/api/auth/register\", json={\"email\": email, \"full_name\": full_name, \"password\": password})\n        assert r.status_code == 201, r.text\n        data = r.json()\n        return Account(data[\"user\"][\"id\"], email, password, data[\"access_token\"])\n\n    return _make\n\n\n@pytest.fixture\ndef user(make_user):\n    \"\"\"Oddiy xaridor.\"\"\"\n    return make_user(full_name=\"Aziza Karimova\")\n\n\n@pytest.fixture\ndef admin(client):\n    \"\"\"\n    Admin. API orqali admin yaratib bo'lmaydi (bu — himoya), shuning uchun\n    seed.py kabi to'g'ridan-to'g'ri bazaga yozamiz, keyin API orqali kiramiz.\n    \"\"\"\n    with SessionLocal() as db:\n        account = User(\n            email=\"admin@example.com\",\n            full_name=\"Admin\",\n            password_hash=hash_password(DEFAULT_PASSWORD),\n            is_admin=True,\n        )\n        db.add(account)\n        db.commit()\n        admin_id = account.id\n\n    r = client.post(\"/api/auth/login\", json={\"email\": \"admin@example.com\", \"password\": DEFAULT_PASSWORD})\n    assert r.status_code == 200, r.text\n    return Account(admin_id, \"admin@example.com\", DEFAULT_PASSWORD, r.json()[\"access_token\"])",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>TestClient(app)</code></strong> — serverni (uvicorn) ishga tushirmasdan, ilovaga to'g'ridan-to'g'ri HTTP so'rov yuboradi.</li><li><strong><code>Account</code></strong> — test foydalanuvchisi. <code>user.headers</code> token sarlavhasini beradi.</li><li><strong><code>make_user</code></strong> — <strong>fabrika fixture</strong>: obyekt emas, <strong>funksiya</strong> qaytaradi. Test uni xohlagancha chaqiradi: <code>aziz = make_user()</code>, <code>jasur = make_user(full_name=\"Jasur\")</code>.</li><li><strong><code>admin</code></strong> — API orqali admin yaratib bo'lmaydi (bu himoya!), shuning uchun u <code>seed.py</code> kabi to'g'ridan-to'g'ri bazaga yoziladi.</li></ul>"
    },
    {
     "type": "code",
     "path": "backend/tests/conftest.py",
     "lang": "python",
     "code": "@pytest.fixture\ndef make_category(client, admin):\n    \"\"\"make_category(\"Tarix\") -> {\"id\": 1, \"name\": \"Tarix\"}\"\"\"\n\n    def _make(name):\n        r = client.post(\"/api/categories\", json={\"name\": name}, headers=admin.headers)\n        assert r.status_code == 201, r.text\n        return r.json()\n\n    return _make\n\n\n@pytest.fixture\ndef make_book(client, admin):\n    \"\"\"\n    make_book()                          -> standart qiymatli kitob\n    make_book(price=45_000, stock=1)     -> kerakli maydonlarni o'zgartirib\n    Natija — API qaytargan kitob (dict): book[\"id\"], book[\"stock\"], ...\n    \"\"\"\n    counter = itertools.count(1)\n\n    def _make(**fields):\n        body = {\"title\": f\"Kitob {next(counter)}\", \"author\": \"Test Muallif\", \"price\": 50_000, \"stock\": 10, **fields}\n        r = client.post(\"/api/books\", json=body, headers=admin.headers)\n        assert r.status_code == 201, r.text\n        return r.json()\n\n    return _make\n\n\n@pytest.fixture\ndef edit_book(client, admin):\n    \"\"\"edit_book(book, price=99_000) — admin sifatida kitobning ba'zi maydonlarini o'zgartiradi.\"\"\"\n\n    def _edit(book, **changes):\n        body = {key: book[key] for key in (\"title\", \"author\", \"description\", \"price\", \"stock\")}\n        body[\"category_id\"] = book[\"category\"][\"id\"] if book[\"category\"] else None\n        r = client.put(f\"/api/books/{book['id']}\", json={**body, **changes}, headers=admin.headers)\n        assert r.status_code == 200, r.text\n        return r.json()\n\n    return _edit\n\n\n@pytest.fixture\ndef place_order(client):\n    \"\"\"\n    Buyurtma berish:  place_order(user, (kitob, 2), (boshqa_kitob, 1))\n    Qo'shimcha maydonlar:  place_order(user, (kitob, 1), expected_total=50_000)\n    Javobni (response) o'zi qaytaradi — test status kodini o'zi tekshiradi.\n    \"\"\"\n\n    def _place(account, *lines, **extra):\n        body = {\n            \"items\": [{\"book_id\": book[\"id\"], \"quantity\": qty} for book, qty in lines],\n            \"address\": \"Toshkent, Chilonzor 1-uy\",\n            \"phone\": \"+998 90 123 45 67\",\n            **extra,\n        }\n        return client.post(\"/api/orders\", json=body, headers=account.headers)\n\n    return _place",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p><code>make_book(price=45_000, stock=1)</code> — faqat test uchun muhim maydonlar beriladi, qolganlari standart qiymat oladi. <code>place_order</code> buyurtma javobini qaytaradi, status kodini esa testning o'zi tekshiradi.</p>\n<h2>4-qadam: testlar</h2>\n<p>Har bir fayl bitta mavzuni tekshiradi. Eng kichigidan boshlang:</p>"
    },
    {
     "type": "code",
     "path": "backend/tests/test_health.py",
     "lang": "python",
     "code": "\"\"\"test_health.py — server va baza ishlayaptimi (eng oddiy \"tutun testi\") va jadvallarni tayyorlash.\"\"\"\n\nfrom sqlalchemy import inspect, text\n\nfrom app.database import engine, init_db\n\n\ndef test_health(client):\n    r = client.get(\"/api/health\")\n    assert r.status_code == 200\n    assert r.json() == {\"status\": \"ok\", \"database\": \"ok\"}\n\n\ndef test_root_redirects_to_docs(client):\n    # follow_redirects=False — yo'naltirishning o'zini tekshiramiz\n    r = client.get(\"/\", follow_redirects=False)\n    assert r.status_code == 307\n    assert r.headers[\"location\"] == \"/docs\"\n\n\ndef test_init_db_adds_new_column_to_old_table(client, user):\n    \"\"\"\n    \"Eski\" bazani taqlid qilamiz: token_version ustuni hali yo'q (loyiha shu\n    imkoniyatdan oldin o'rnatilgan). init_db() ustunni qo'shishi, mavjud\n    foydalanuvchiga esa 0 qiymat berishi kerak. Ikkinchi chaqiruv — xatosiz.\n    \"\"\"\n    with engine.begin() as conn:\n        conn.execute(text(\"ALTER TABLE users DROP COLUMN token_version\"))\n    assert \"token_version\" not in {c[\"name\"] for c in inspect(engine).get_columns(\"users\")}\n\n    init_db()\n    init_db()  # qayta ishga tushirish xavfsiz (IF NOT EXISTS)\n\n    assert \"token_version\" in {c[\"name\"] for c in inspect(engine).get_columns(\"users\")}\n    with engine.connect() as conn:\n        assert conn.execute(text(\"SELECT token_version FROM users\")).scalar_one() == 0\n    # Eski foydalanuvchining tokeni ham ishlayveradi\n    assert client.get(\"/api/auth/me\", headers=user.headers).status_code == 200",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Endi qolgan test fayllarini yarating. Ular uzun: hammasini birdan o'qish shart emas, lekin har biridan 2–3 ta testni o'qib chiqing. Har bir test nomi nimani tekshirishini aytib turadi.</p>"
    },
    {
     "type": "code",
     "path": "backend/tests/test_auth.py",
     "lang": "python",
     "code": "\"\"\"\ntest_auth.py — RO'YXATDAN O'TISH, KIRISH, TOKEN VA PROFIL\n\nHar bir test 3 qismdan iborat (\"Arrange — Act — Assert\"):\n  1) tayyorlash   (fixture lar: client, user ...)\n  2) amal          (so'rov yuborish)\n  3) tekshirish    (assert — shart bajarilmasa, test \"FAILED\" bo'ladi)\n\"\"\"\n\nfrom datetime import datetime, timedelta, timezone\n\nimport jwt\nimport pytest\n\nfrom app.config import JWT_ALGORITHM, SECRET_KEY\nfrom app.database import SessionLocal\nfrom app.models import User\nfrom app.security import _password_stamp\n\n\ndef bearer(token: str) -> dict:\n    return {\"Authorization\": f\"Bearer {token}\"}\n\n\ndef make_token(payload: dict, key: str = SECRET_KEY) -> str:\n    \"\"\"Testlar uchun qo'lda token yasash (muddati o'tgan, muhrsiz va h.k.).\"\"\"\n    return jwt.encode(payload, key, algorithm=JWT_ALGORITHM)\n\n\ndef in_minutes(minutes: int) -> datetime:\n    return datetime.now(timezone.utc) + timedelta(minutes=minutes)\n\n\n# ============================ RO'YXATDAN O'TISH ============================\ndef test_register_returns_token_and_user(client):\n    r = client.post(\n        \"/api/auth/register\",\n        json={\"email\": \"Ali@Example.COM\", \"full_name\": \"  Ali Valiyev  \", \"password\": \"parol123\"},\n    )\n\n    assert r.status_code == 201\n    data = r.json()\n    assert data[\"access_token\"]\n    assert data[\"token_type\"] == \"bearer\"\n    assert data[\"user\"][\"email\"] == \"ali@example.com\"    # kichik harflarga o'tkazildi\n    assert data[\"user\"][\"full_name\"] == \"Ali Valiyev\"    # chetdagi bo'shliqlar olib tashlandi\n    assert data[\"user\"][\"is_admin\"] is False\n    assert \"password_hash\" not in data[\"user\"]       # xesh hech qachon javobga tushmaydi\n\n\ndef test_register_cannot_make_admin(client):\n    # Xaker \"is_admin\": true yuborsa ham — RegisterIn sxemasida bu maydon yo'q\n    r = client.post(\n        \"/api/auth/register\",\n        json={\"email\": \"xaker@example.com\", \"full_name\": \"Xaker\", \"password\": \"parol123\", \"is_admin\": True},\n    )\n    assert r.status_code == 201\n    assert r.json()[\"user\"][\"is_admin\"] is False\n\n\ndef test_register_duplicate_email(client, user):\n    # Katta harf bilan yozilsa ham — bu o'sha email\n    r = client.post(\n        \"/api/auth/register\",\n        json={\"email\": user.email.upper(), \"full_name\": \"Boshqa Odam\", \"password\": \"parol123\"},\n    )\n    assert r.status_code == 409\n    assert r.json()[\"fields\"] == {\"email\": \"Bu email band\"}\n\n\n# parametrize — bitta testni har xil ma'lumotlar bilan bir necha marta ishga tushiradi\n@pytest.mark.parametrize(\n    \"body, field, message\",\n    [\n        ({\"email\": \"notogri\", \"full_name\": \"Ali\", \"password\": \"parol123\"}, \"email\", \"Email manzili noto'g'ri\"),\n        ({\"email\": \"a@example.com\", \"full_name\": \"A\", \"password\": \"parol123\"}, \"full_name\", \"Kamida 2 belgi bo'lsin\"),\n        ({\"email\": \"a@example.com\", \"full_name\": \"Ali\", \"password\": \"123\"}, \"password\", \"Kamida 6 belgi bo'lsin\"),\n        # 37 ta kirill harf = 74 bayt > 72 (bcrypt chegarasi)\n        ({\"email\": \"a@example.com\", \"full_name\": \"Ali\", \"password\": \"ж\" * 37}, \"password\", \"Parol juda uzun\"),\n        ({\"full_name\": \"Ali\", \"password\": \"parol123\"}, \"email\", \"Majburiy maydon\"),\n    ],\n)\ndef test_register_validation(client, body, field, message):\n    r = client.post(\"/api/auth/register\", json=body)\n\n    assert r.status_code == 422\n    assert r.json()[\"detail\"] == \"Ma'lumotlarda xato bor\"\n    assert r.json()[\"fields\"][field] == message\n\n\ndef test_register_broken_json(client):\n    r = client.post(\"/api/auth/register\", content=b\"{bu json emas\", headers={\"Content-Type\": \"application/json\"})\n    assert r.status_code == 422\n    assert r.json()[\"detail\"] == \"So'rov tanasi noto'g'ri JSON\"\n\n\n# ================================= KIRISH =================================\ndef test_login(client, user):\n    r = client.post(\"/api/auth/login\", json={\"email\": user.email.upper(), \"password\": user.password})\n\n    assert r.status_code == 200\n    assert r.json()[\"user\"][\"id\"] == user.id\n    assert client.get(\"/api/auth/me\", headers=bearer(r.json()[\"access_token\"])).status_code == 200\n\n\ndef test_login_errors_look_the_same(client, user):\n    # \"Parol xato\" va \"bunday email yo'q\" — bir xil javob. Aks holda begona odam\n    # qaysi emaillar ro'yxatdan o'tganini bilib olardi.\n    wrong_password = client.post(\"/api/auth/login\", json={\"email\": user.email, \"password\": \"notogri\"})\n    unknown_email = client.post(\"/api/auth/login\", json={\"email\": \"yoq@example.com\", \"password\": user.password})\n\n    assert wrong_password.status_code == unknown_email.status_code == 401\n    assert wrong_password.json() == unknown_email.json() == {\"detail\": \"Email yoki parol noto'g'ri\"}\n\n\n# ================================= TOKEN =================================\ndef test_me_requires_token(client):\n    r = client.get(\"/api/auth/me\")\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Avval tizimga kiring\"\n\n\ndef test_me_returns_current_user(client, user):\n    r = client.get(\"/api/auth/me\", headers=user.headers)\n    assert r.status_code == 200\n    assert r.json()[\"email\"] == user.email\n\n\ndef test_token_payload(user):\n    # Token ichini imzosiz ham o'qish mumkin — shuning uchun unga maxfiy narsa yozilmaydi\n    payload = jwt.decode(user.token, options={\"verify_signature\": False})\n\n    assert set(payload) == {\"sub\", \"pwd\", \"ver\", \"exp\"}\n    assert payload[\"sub\"] == str(user.id)\n    assert len(payload[\"pwd\"]) == 16  # parol emas, parol xeshidan olingan qisqa \"muhr\"\n    assert payload[\"ver\"] == 0        # hali \"boshqa qurilmalardan chiqish\" bosilmagan\n\n\n@pytest.mark.parametrize(\"token\", [\"abc\", \"bir.ikki.uch\"])\ndef test_garbage_token(client, token):\n    r = client.get(\"/api/auth/me\", headers=bearer(token))\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Token yaroqsiz, qaytadan kiring\"\n\n\ndef test_expired_token(client, user):\n    token = make_token({\"sub\": str(user.id), \"exp\": in_minutes(-1)})\n\n    r = client.get(\"/api/auth/me\", headers=bearer(token))\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Sessiya muddati tugagan, qaytadan kiring\"\n\n\ndef test_token_signed_with_other_key(client, user):\n    # Kimdir o'zi token yasasa — SECRET_KEY ni bilmagani uchun imzo mos kelmaydi\n    token = make_token({\"sub\": str(user.id), \"exp\": in_minutes(10)}, key=\"boshqa-maxfiy-kalit-\" * 4)\n\n    r = client.get(\"/api/auth/me\", headers=bearer(token))\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Token yaroqsiz, qaytadan kiring\"\n\n\ndef test_token_without_password_stamp(client, user):\n    # To'g'ri imzolangan, lekin \"pwd\" muhri yo'q (eski formatdagi token)\n    token = make_token({\"sub\": str(user.id), \"exp\": in_minutes(10)})\n\n    r = client.get(\"/api/auth/me\", headers=bearer(token))\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Parol o'zgartirilgan, qaytadan kiring\"\n\n\ndef test_token_of_deleted_user(client, user):\n    with SessionLocal() as db:\n        db.delete(db.get(User, user.id))\n        db.commit()\n\n    r = client.get(\"/api/auth/me\", headers=user.headers)\n    assert r.status_code == 401\n    assert r.json()[\"detail\"] == \"Foydalanuvchi topilmadi\"\n\n\n# ============================ PROFIL: ISM ============================\ndef test_update_name(client, user):\n    r = client.put(\"/api/auth/me\", json={\"full_name\": \"  Yangi Ism  \"}, headers=user.headers)\n\n    assert r.status_code == 200\n    assert r.json()[\"full_name\"] == \"Yangi Ism\"\n    assert client.get(\"/api/auth/me\", headers=user.headers).json()[\"full_name\"] == \"Yangi Ism\"\n    # Ism o'zgarishi tokenga ta'sir qilmaydi\n    assert client.get(\"/api/auth/me\", headers=user.headers).status_code == 200\n\n\ndef test_update_name_ignores_email_and_is_admin(client, user):\n    r = client.put(\n        \"/api/auth/me\",\n        json={\"full_name\": \"Ism\", \"email\": \"xaker@example.com\", \"is_admin\": True},\n        headers=user.headers,\n    )\n    assert r.status_code == 200\n    assert r.json()[\"email\"] == user.email\n    assert r.json()[\"is_admin\"] is False\n\n\n@pytest.mark.parametrize(\"body, message\", [({\"full_name\": \"A\"}, \"Kamida 2 belgi bo'lsin\"), ({}, \"Majburiy maydon\")])\ndef test_update_name_validation(client, user, body, message):\n    r = client.put(\"/api/auth/me\", json=body, headers=user.headers)\n    assert r.status_code == 422\n    assert r.json()[\"fields\"][\"full_name\"] == message\n\n\ndef test_update_name_requires_token(client):\n    assert client.put(\"/api/auth/me\", json={\"full_name\": \"Kimdir\"}).status_code == 401\n\n\n# ============================ PROFIL: PAROL ============================\ndef change_password(client, account, current, new):\n    return client.put(\n        \"/api/auth/me/password\",\n        json={\"current_password\": current, \"new_password\": new},\n        headers=account.headers,\n    )\n\n\ndef test_change_password_wrong_current(client, user):\n    r = change_password(client, user, \"notogri\", \"yangiParol456\")\n\n    # 400, 401 EMAS: 401 ni frontend \"sessiya tugadi\" deb tushunib, tizimdan chiqarib yuborardi\n    assert r.status_code == 400\n    assert r.json()[\"fields\"] == {\"current_password\": \"Parol noto'g'ri\"}\n    assert client.get(\"/api/auth/me\", headers=user.headers).status_code == 200\n\n\n@pytest.mark.parametrize(\n    \"new_password, message\",\n    [(\"123\", \"Kamida 6 belgi bo'lsin\"), (\"ж\" * 37, \"Parol juda uzun\"), (\"parol123\", \"Yangi parol eskisidan farq qilsin\")],\n)\ndef test_change_password_validation(client, user, new_password, message):\n    r = change_password(client, user, user.password, new_password)\n\n    assert r.status_code == 422\n    assert r.json()[\"fields\"][\"new_password\"] == message\n    # Xatodan keyin eski parol hali ham ishlaydi\n    assert client.post(\"/api/auth/login\", json={\"email\": user.email, \"password\": user.password}).status_code == 200\n\n\ndef test_change_password_logs_out_other_devices(client, user, make_user):\n    # Ikkinchi qurilmadan ham kirilgan; boshqa foydalanuvchi ham bor\n    second_device = client.post(\"/api/auth/login\", json={\"email\": user.email, \"password\": user.password}).json()\n    other = make_user()\n\n    r = change_password(client, user, user.password, \"yangiParol456\")\n\n    assert r.status_code == 200\n    new_token = r.json()[\"access_token\"]\n    # Eski tokenlarning HAMMASI endi yaroqsiz (parol xeshi o'zgardi -> muhr o'zgardi)\n    for old_token in (user.token, second_device[\"access_token\"]):\n        old = client.get(\"/api/auth/me\", headers=bearer(old_token))\n        assert old.status_code == 401\n        assert old.json()[\"detail\"] == \"Parol o'zgartirilgan, qaytadan kiring\"\n    # Yangi token ishlaydi, boshqa foydalanuvchiga ta'sir yo'q\n    assert client.get(\"/api/auth/me\", headers=bearer(new_token)).status_code == 200\n    assert client.get(\"/api/auth/me\", headers=other.headers).status_code == 200\n    # Endi faqat yangi parol bilan kirish mumkin\n    assert client.post(\"/api/auth/login\", json={\"email\": user.email, \"password\": user.password}).status_code == 401\n    assert client.post(\"/api/auth/login\", json={\"email\": user.email, \"password\": \"yangiParol456\"}).status_code == 200\n\n\n# ===================== BOSHQA QURILMALARDAN CHIQISH =====================\ndef logout_others(client, token):\n    return client.post(\"/api/auth/logout-others\", headers=bearer(token))\n\n\ndef login_token(client, account) -> str:\n    \"\"\"Yana bir qurilmadan kirish (yangi token).\"\"\"\n    r = client.post(\"/api/auth/login\", json={\"email\": account.email, \"password\": account.password})\n    return r.json()[\"access_token\"]\n\n\ndef test_logout_others(client, user, make_user):\n    phone, library_pc = login_token(client, user), login_token(client, user)  # yana 2 ta qurilma\n    other = make_user()\n\n    r = logout_others(client, user.token)\n\n    assert r.status_code == 200\n    new_token = r.json()[\"access_token\"]\n    # Eski tokenlarning HAMMASI (shu qurilmadagi eskisi ham) endi yaroqsiz\n    for old_token in (user.token, phone, library_pc):\n        old = client.get(\"/api/auth/me\", headers=bearer(old_token))\n        assert old.status_code == 401\n        assert old.json()[\"detail\"] == \"Sessiya boshqa qurilmadan yopilgan, qaytadan kiring\"\n    # Shu qurilma yangi token bilan tizimda qoldi, boshqa foydalanuvchiga ta'sir yo'q\n    assert client.get(\"/api/auth/me\", headers=bearer(new_token)).status_code == 200\n    assert client.get(\"/api/auth/me\", headers=other.headers).status_code == 200\n    assert jwt.decode(new_token, options={\"verify_signature\": False})[\"ver\"] == 1\n\n\ndef test_logout_others_keeps_password(client, user):\n    logout_others(client, user.token)\n\n    # Parol o'zgarmadi: o'sha parol bilan qayta kirish mumkin, yangi token ishlaydi\n    assert client.get(\"/api/auth/me\", headers=bearer(login_token(client, user))).status_code == 200\n\n\ndef test_logout_others_twice(client, user):\n    first = logout_others(client, user.token).json()[\"access_token\"]\n    second = logout_others(client, first).json()[\"access_token\"]\n\n    assert client.get(\"/api/auth/me\", headers=bearer(first)).status_code == 401\n    assert client.get(\"/api/auth/me\", headers=bearer(second)).status_code == 200\n\n\ndef test_logout_others_requires_token(client):\n    r = client.post(\"/api/auth/logout-others\")\n    assert r.status_code == 401\n\n\ndef test_password_change_after_logout_others(client, user):\n    # Parol almashtirilganda yangi token joriy \"ver\" bilan beriladi\n    token = logout_others(client, user.token).json()[\"access_token\"]\n\n    r = client.put(\n        \"/api/auth/me/password\",\n        json={\"current_password\": user.password, \"new_password\": \"yangiParol456\"},\n        headers=bearer(token),\n    )\n\n    assert r.status_code == 200\n    assert client.get(\"/api/auth/me\", headers=bearer(r.json()[\"access_token\"])).status_code == 200\n\n\ndef test_old_token_without_ver(client, user):\n    # Bu imkoniyat qo'shilishidan OLDIN berilgan token: \"ver\" yo'q.\n    # U ishlayveradi (foydalanuvchilar birdan tizimdan chiqib ketmaydi)...\n    with SessionLocal() as db:\n        stamp = _password_stamp(db.get(User, user.id).password_hash)\n    old_format = make_token({\"sub\": str(user.id), \"pwd\": stamp, \"exp\": in_minutes(10)})\n    assert client.get(\"/api/auth/me\", headers=bearer(old_format)).status_code == 200\n\n    # ...lekin \"boshqa qurilmalardan chiqish\" uni ham yopadi\n    logout_others(client, user.token)\n    assert client.get(\"/api/auth/me\", headers=bearer(old_format)).status_code == 401",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>make_token(...)</code> bilan testlar <strong>qo'lda</strong> token yasaydi: muddati o'tgan, boshqa kalit bilan imzolangan, <code>pwd</code> siz. Server ularning hammasini rad etishi tekshiriladi.</p>"
    },
    {
     "type": "code",
     "path": "backend/tests/test_categories.py",
     "lang": "python",
     "code": "\"\"\"test_categories.py — KATEGORIYALAR: ro'yxat, admin huquqi, nom takrorlanmasligi.\"\"\"\n\n\ndef test_list_is_public_and_counts_books(client, make_category, make_book):\n    tarix = make_category(\"Tarix\")\n    badiiy = make_category(\"Badiiy\")\n    make_book(category_id=tarix[\"id\"])\n    make_book(category_id=tarix[\"id\"])\n    make_book()  # kategoriyasiz\n\n    r = client.get(\"/api/categories\")  # tokensiz — hamma ko'ra oladi\n\n    assert r.status_code == 200\n    # Nomi bo'yicha alifbo tartibida; kitobi yo'q kategoriya ham ko'rinadi (LEFT JOIN)\n    assert r.json() == [\n        {\"id\": badiiy[\"id\"], \"name\": \"Badiiy\", \"book_count\": 0},\n        {\"id\": tarix[\"id\"], \"name\": \"Tarix\", \"book_count\": 2},\n    ]\n\n\ndef test_only_admin_can_create(client, user):\n    assert client.post(\"/api/categories\", json={\"name\": \"Tarix\"}).status_code == 401\n\n    r = client.post(\"/api/categories\", json={\"name\": \"Tarix\"}, headers=user.headers)\n    assert r.status_code == 403\n    assert r.json()[\"detail\"] == \"Bu amal faqat admin uchun\"\n    assert client.get(\"/api/categories\").json() == []\n\n\ndef test_create(client, admin):\n    r = client.post(\"/api/categories\", json={\"name\": \"  Tarix  \"}, headers=admin.headers)\n\n    assert r.status_code == 201\n    assert r.json() == {\"id\": 1, \"name\": \"Tarix\"}\n\n\ndef test_name_must_be_unique_ignoring_case(client, admin, make_category):\n    make_category(\"Tarix\")\n\n    r = client.post(\"/api/categories\", json={\"name\": \"TARIX\"}, headers=admin.headers)\n\n    assert r.status_code == 409\n    assert r.json()[\"fields\"] == {\"name\": \"Bu nom band\"}\n\n\ndef test_name_too_short(client, admin):\n    r = client.post(\"/api/categories\", json={\"name\": \"A\"}, headers=admin.headers)\n    assert r.status_code == 422\n    assert r.json()[\"fields\"] == {\"name\": \"Kamida 2 belgi bo'lsin\"}\n\n\ndef test_update(client, admin, make_category):\n    category = make_category(\"Tarihh\")\n    url = f\"/api/categories/{category['id']}\"\n\n    r = client.put(url, json={\"name\": \"Tarix\"}, headers=admin.headers)\n    assert r.status_code == 200\n    assert r.json()[\"name\"] == \"Tarix\"\n\n    # O'z nomini qayta saqlash — \"band\" xatosi emas\n    assert client.put(url, json={\"name\": \"tarix\"}, headers=admin.headers).status_code == 200\n\n\ndef test_update_to_taken_name(client, admin, make_category):\n    make_category(\"Tarix\")\n    other = make_category(\"Badiiy\")\n\n    r = client.put(f\"/api/categories/{other['id']}\", json={\"name\": \"Tarix\"}, headers=admin.headers)\n    assert r.status_code == 409\n\n\ndef test_delete_keeps_books(client, admin, make_category, make_book):\n    category = make_category(\"Tarix\")\n    book = make_book(category_id=category[\"id\"])\n\n    r = client.delete(f\"/api/categories/{category['id']}\", headers=admin.headers)\n\n    assert r.status_code == 204\n    assert client.get(\"/api/categories\").json() == []\n    # Kitob o'chmadi — faqat kategoriyasiz qoldi (ON DELETE SET NULL)\n    assert client.get(f\"/api/books/{book['id']}\").json()[\"category\"] is None\n\n\ndef test_missing_category(client, admin):\n    assert client.put(\"/api/categories/999\", json={\"name\": \"Tarix\"}, headers=admin.headers).status_code == 404\n    r = client.delete(\"/api/categories/999\", headers=admin.headers)\n    assert r.status_code == 404\n    assert r.json()[\"detail\"] == \"Kategoriya topilmadi\"",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "code",
     "path": "backend/tests/test_books.py",
     "lang": "python",
     "code": "\"\"\"test_books.py — KITOBLAR: CRUD, qidiruv, saralash, sahifalash va muqova yuklash.\"\"\"\n\nimport pytest\n\n# Rasm turini server fayl nomiga emas, birinchi baytlarga (\"sehrli raqamlar\") qarab aniqlaydi\nPNG = b\"\\x89PNG\\r\\n\\x1a\\n\" + b\"\\x00\" * 100\nJPG = b\"\\xff\\xd8\\xff\" + b\"\\x00\" * 100\nGIF = b\"GIF89a\" + b\"\\x00\" * 100  # haqiqiy rasm, lekin ruxsat etilmagan tur\n\n\ndef titles(response) -> list[str]:\n    return [book[\"title\"] for book in response.json()[\"items\"]]\n\n\n# ================================ CRUD ================================\ndef test_create_book(client, admin, make_category):\n    category = make_category(\"Badiiy\")\n\n    r = client.post(\n        \"/api/books\",\n        json={\"title\": \"O'tgan kunlar\", \"author\": \"Abdulla Qodiriy\", \"price\": 45_000, \"stock\": 5,\n              \"category_id\": category[\"id\"]},\n        headers=admin.headers,\n    )\n\n    assert r.status_code == 201\n    book = r.json()\n    assert book[\"category\"] == {\"id\": category[\"id\"], \"name\": \"Badiiy\"}\n    assert book[\"description\"] == \"\"          # ixtiyoriy maydon — standart qiymat\n    assert book[\"cover_url\"] is None\n    assert book[\"rating_avg\"] is None and book[\"rating_count\"] == 0\n    assert client.get(f\"/api/books/{book['id']}\").json() == book\n\n\ndef test_only_admin_can_change_books(client, user, make_book):\n    book = make_book()\n    body = {\"title\": \"Xakerlik\", \"author\": \"Xaker\", \"price\": 1, \"stock\": 1}\n\n    assert client.post(\"/api/books\", json=body).status_code == 401\n    assert client.post(\"/api/books\", json=body, headers=user.headers).status_code == 403\n    assert client.put(f\"/api/books/{book['id']}\", json=body, headers=user.headers).status_code == 403\n    assert client.delete(f\"/api/books/{book['id']}\", headers=user.headers).status_code == 403\n    assert client.get(f\"/api/books/{book['id']}\").json()[\"title\"] == book[\"title\"]  # o'zgarmadi\n\n\n@pytest.mark.parametrize(\n    \"change, field, message\",\n    [\n        ({\"price\": -1}, \"price\", \"0 dan kichik bo'lmasin\"),\n        ({\"stock\": 100_001}, \"stock\", \"100000 dan katta bo'lmasin\"),\n        ({\"price\": \"qimmat\"}, \"price\", \"Butun son kiriting\"),\n        ({\"title\": \"   \"}, \"title\", \"Bo'sh bo'lmasin\"),       # faqat bo'shliq — tozalangach bo'sh\n        ({\"category_id\": 999}, \"category_id\", \"Bunday kategoriya yo'q\"),\n    ],\n)\ndef test_book_validation(client, admin, change, field, message):\n    body = {\"title\": \"Kitob\", \"author\": \"Muallif\", \"price\": 1000, \"stock\": 1, **change}\n\n    r = client.post(\"/api/books\", json=body, headers=admin.headers)\n\n    assert r.status_code == 422\n    assert r.json()[\"fields\"][field] == message\n\n\ndef test_missing_book(client):\n    r = client.get(\"/api/books/999\")\n    assert r.status_code == 404\n    assert r.json()[\"detail\"] == \"Kitob topilmadi\"\n\n\ndef test_update_book(client, make_book, make_category, edit_book):\n    book = make_book(price=50_000)\n    category = make_category(\"Tarix\")\n\n    updated = edit_book(book, price=99_000, category_id=category[\"id\"])\n    assert updated[\"price\"] == 99_000\n    assert updated[\"category\"][\"name\"] == \"Tarix\"\n\n    # Kategoriyani olib tashlash\n    assert edit_book(updated, category_id=None)[\"category\"] is None\n\n\ndef test_delete_book(client, admin, make_book):\n    book = make_book()\n    url = f\"/api/books/{book['id']}\"\n\n    assert client.delete(url, headers=admin.headers).status_code == 204\n    assert client.get(url).status_code == 404\n    assert client.delete(url, headers=admin.headers).status_code == 404\n\n\n# ====================== QIDIRUV, FILTR, SARALASH ======================\n@pytest.fixture\ndef catalog(make_book, make_category):\n    \"\"\"Shu fayldagi testlar uchun kichik katalog (3 kitob, 2 kategoriya).\"\"\"\n    badiiy = make_category(\"Badiiy\")\n    ilmiy = make_category(\"Ilmiy\")\n    make_book(title=\"O'tgan kunlar\", author=\"Abdulla Qodiriy\", price=45_000, category_id=badiiy[\"id\"])\n    make_book(title=\"Mehrobdan chayon\", author=\"Abdulla Qodiriy\", price=40_000, category_id=badiiy[\"id\"])\n    make_book(title=\"Qiziqarli fizika\", author=\"Yakov Perelman\", price=60_000, category_id=ilmiy[\"id\"])\n    return {\"badiiy\": badiiy, \"ilmiy\": ilmiy}\n\n\n@pytest.mark.parametrize(\n    \"q, expected\",\n    [\n        (\"qodiriy\", {\"O'tgan kunlar\", \"Mehrobdan chayon\"}),  # muallif bo'yicha, katta-kichik harf farqsiz\n        (\"FIZIKA\", {\"Qiziqarli fizika\"}),                     # nomi bo'yicha\n        (\"  kunlar \", {\"O'tgan kunlar\"}),                     # chetdagi bo'shliqlar e'tiborsiz\n        (\"Navoiy\", set()),                                    # hech narsa topilmadi\n        (\"' OR 1=1 --\", set()),                               # SQL injection ishlamaydi\n    ],\n)\ndef test_search(client, catalog, q, expected):\n    r = client.get(\"/api/books\", params={\"q\": q})\n    assert r.status_code == 200\n    assert set(titles(r)) == expected\n\n\ndef test_filter_by_category(client, catalog):\n    r = client.get(\"/api/books\", params={\"category_id\": catalog[\"ilmiy\"][\"id\"]})\n    assert titles(r) == [\"Qiziqarli fizika\"]\n\n\n# ============ ids — SAVATCHADAGI KITOBLARNI BITTA SO'ROVDA OLISH ============\ndef test_filter_by_ids(client, make_book):\n    a, _, c = make_book(title=\"A\"), make_book(title=\"B\"), make_book(title=\"C\")\n\n    # params={\"ids\": [...]} -> ?ids=1&ids=3&ids=999\n    r = client.get(\"/api/books\", params={\"ids\": [a[\"id\"], c[\"id\"], 999]})\n\n    assert r.status_code == 200\n    assert set(titles(r)) == {\"A\", \"C\"}  # 999 — bazada yo'q, shunchaki topilmadi\n    assert r.json()[\"total\"] == 2\n\n\ndef test_ids_with_other_filters(client, catalog):\n    all_ids = [book[\"id\"] for book in client.get(\"/api/books\").json()[\"items\"]]\n\n    r = client.get(\"/api/books\", params={\"ids\": all_ids, \"category_id\": catalog[\"ilmiy\"][\"id\"]})\n\n    assert titles(r) == [\"Qiziqarli fizika\"]  # filtrlar birga ishlaydi (AND)\n\n\ndef test_ids_respect_limit(client, make_book):\n    ids = [make_book()[\"id\"] for _ in range(15)]\n\n    # Standart sahifa — 12 ta. Savatchada ko'p kitob bo'lsa, limit ham berish kerak\n    assert len(client.get(\"/api/books\", params={\"ids\": ids}).json()[\"items\"]) == 12\n    assert len(client.get(\"/api/books\", params={\"ids\": ids, \"limit\": 100}).json()[\"items\"]) == 15\n\n\n@pytest.mark.parametrize(\n    \"ids, field, message\",\n    [\n        ([\"abc\"], \"ids.0\", \"Butun son kiriting\"),\n        (list(range(1, 102)), \"ids\", \"Elementlar soni juda ko'p\"),  # 101 ta > 100\n    ],\n)\ndef test_bad_ids(client, ids, field, message):\n    r = client.get(\"/api/books\", params={\"ids\": ids})\n\n    assert r.status_code == 422\n    assert r.json()[\"fields\"] == {field: message}\n\n\n@pytest.mark.parametrize(\n    \"sort, expected\",\n    [\n        (\"new\", [\"Qiziqarli fizika\", \"Mehrobdan chayon\", \"O'tgan kunlar\"]),  # oxirgi qo'shilgan birinchi\n        (\"title\", [\"Mehrobdan chayon\", \"O'tgan kunlar\", \"Qiziqarli fizika\"]),\n        (\"price_asc\", [\"Mehrobdan chayon\", \"O'tgan kunlar\", \"Qiziqarli fizika\"]),\n        (\"price_desc\", [\"Qiziqarli fizika\", \"O'tgan kunlar\", \"Mehrobdan chayon\"]),\n    ],\n)\ndef test_sorting(client, catalog, sort, expected):\n    assert titles(client.get(\"/api/books\", params={\"sort\": sort})) == expected\n\n\ndef test_pagination(client, make_book):\n    for _ in range(5):\n        make_book()\n\n    page3 = client.get(\"/api/books\", params={\"limit\": 2, \"page\": 3}).json()\n\n    assert page3[\"total\"] == 5\n    assert page3[\"pages\"] == 3      # 5 ta kitob / 2 tadan = 3 sahifa\n    assert page3[\"page\"] == 3\n    assert len(page3[\"items\"]) == 1  # oxirgi sahifada bitta qoldi\n\n\ndef test_empty_catalog(client):\n    assert client.get(\"/api/books\").json() == {\"items\": [], \"total\": 0, \"page\": 1, \"pages\": 1}\n\n\n@pytest.mark.parametrize(\"params\", [{\"sort\": \"random\"}, {\"page\": 0}, {\"limit\": 101}, {\"q\": \"x\" * 101}])\ndef test_bad_query_params(client, params):\n    r = client.get(\"/api/books\", params=params)\n    assert r.status_code == 422\n    assert set(r.json()[\"fields\"]) == set(params)  # xato aynan shu parametrda\n\n\n# ============================ MUQOVA YUKLASH ============================\ndef upload(client, admin, book, content, filename=\"muqova.png\", content_type=\"image/png\"):\n    # files=... — brauzerdagi <input type=\"file\"> kabi multipart/form-data yuboradi\n    return client.post(\n        f\"/api/books/{book['id']}/cover\",\n        files={\"file\": (filename, content, content_type)},\n        headers=admin.headers,\n    )\n\n\ndef test_upload_cover(client, admin, make_book):\n    book = make_book()\n\n    r = upload(client, admin, book, PNG)\n\n    assert r.status_code == 200\n    url = r.json()[\"cover_url\"]\n    assert url.startswith(\"/uploads/\") and url.endswith(\".png\")\n    served = client.get(url)  # fayl statik manzildan ochiladi\n    assert served.status_code == 200\n    assert served.content == PNG\n\n\ndef test_new_cover_replaces_old_file(client, admin, make_book):\n    book = make_book()\n    old_url = upload(client, admin, book, PNG).json()[\"cover_url\"]\n\n    new_url = upload(client, admin, book, JPG, \"rasm.jpg\", \"image/jpeg\").json()[\"cover_url\"]\n\n    assert new_url.endswith(\".jpg\")\n    assert client.get(new_url).status_code == 200\n    assert client.get(old_url).status_code == 404  # eski fayl diskdan o'chirildi\n\n\ndef test_deleting_book_deletes_cover(client, admin, make_book):\n    book = make_book()\n    url = upload(client, admin, book, PNG).json()[\"cover_url\"]\n\n    client.delete(f\"/api/books/{book['id']}\", headers=admin.headers)\n\n    assert client.get(url).status_code == 404\n\n\n@pytest.mark.parametrize(\n    \"content\",\n    [\n        b\"Salom! Men rasm emasman, oddiy matnman.\",  # nomi \"rasm.png\", lekin ichida matn\n        GIF,                                          # rasm, lekin ruxsat etilmagan tur\n    ],\n)\ndef test_wrong_file_type_is_rejected(client, admin, make_book, content):\n    # Fayl nomi va Content-Type ga ishonib bo'lmaydi — server baytlarning o'ziga qaraydi\n    r = upload(client, admin, make_book(), content, \"rasm.png\", \"image/png\")\n\n    assert r.status_code == 415\n    assert r.json()[\"fields\"] == {\"cover\": \"Rasm turi noto'g'ri\"}\n\n\ndef test_too_big_cover(client, admin, make_book):\n    r = upload(client, admin, make_book(), PNG + b\"\\x00\" * (2 * 1024 * 1024))  # 2 MB dan biroz ko'p\n\n    assert r.status_code == 413\n    assert r.json()[\"fields\"] == {\"cover\": \"Fayl juda katta\"}\n\n\ndef test_only_admin_uploads_cover(client, user, make_book):\n    book = make_book()\n    r = client.post(f\"/api/books/{book['id']}/cover\", files={\"file\": (\"m.png\", PNG, \"image/png\")}, headers=user.headers)\n    assert r.status_code == 403",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><strong><code>@pytest.mark.parametrize</code></strong> — bitta testni har xil ma'lumot bilan bir necha marta ishga tushiradi. Masalan, <code>test_search</code> 5 ta qidiruv so'zi bilan ishlaydi va natijada 5 ta alohida test bo'ladi. Ulardan biri <code>\"' OR 1=1 --\"</code>: SQL injection urinishi oddiy matn sifatida qidirilishini tekshiradi.</p>"
    },
    {
     "type": "code",
     "path": "backend/tests/test_orders.py",
     "lang": "python",
     "code": "\"\"\"\ntest_orders.py — BUYURTMALAR: ombor, tranzaksiya, narx tekshiruvi, bekor qilish,\nadmin holatlari va bir vaqtdagi xaridlar (qulflash).\n\"\"\"\n\nimport threading\nfrom concurrent.futures import ThreadPoolExecutor\n\nimport pytest\nfrom fastapi.testclient import TestClient\n\nfrom app.main import app\n\n\ndef stock_of(client, book) -> int:\n    \"\"\"Kitobning hozirgi qoldig'i (API orqali).\"\"\"\n    return client.get(f\"/api/books/{book['id']}\").json()[\"stock\"]\n\n\ndef my_orders(client, account) -> list:\n    return client.get(\"/api/orders/my\", headers=account.headers).json()\n\n\n# ============================ BUYURTMA BERISH ============================\ndef test_create_order(client, user, make_book, place_order):\n    a = make_book(price=45_000, stock=5)\n    b = make_book(price=30_000, stock=2)\n\n    r = place_order(user, (a, 2), (b, 1))\n\n    assert r.status_code == 201\n    order = r.json()\n    assert order[\"status\"] == \"new\"\n    assert order[\"total\"] == 2 * 45_000 + 30_000  # summani SERVER hisoblaydi\n    assert {(i[\"book_id\"], i[\"quantity\"], i[\"unit_price\"]) for i in order[\"items\"]} == {\n        (a[\"id\"], 2, 45_000),\n        (b[\"id\"], 1, 30_000),\n    }\n    # Ombordagi qoldiq kamaydi\n    assert stock_of(client, a) == 3\n    assert stock_of(client, b) == 1\n\n\ndef test_same_book_twice_is_merged(client, user, make_book, place_order):\n    book = make_book(stock=10)\n\n    order = place_order(user, (book, 1), (book, 2)).json()\n\n    assert [(i[\"book_id\"], i[\"quantity\"]) for i in order[\"items\"]] == [(book[\"id\"], 3)]\n    assert stock_of(client, book) == 7\n\n\ndef test_order_requires_login(client, make_book):\n    book = make_book()\n    r = client.post(\"/api/orders\", json={\"items\": [{\"book_id\": book[\"id\"], \"quantity\": 1}],\n                                         \"address\": \"Toshkent\", \"phone\": \"+998901234567\"})\n    assert r.status_code == 401\n\n\ndef test_not_enough_stock_changes_nothing(client, user, make_book, place_order):\n    plenty = make_book(stock=5)\n    scarce = make_book(title=\"Kam qolgan\", stock=1)\n\n    r = place_order(user, (plenty, 2), (scarce, 3))\n\n    assert r.status_code == 409\n    assert r.json()[\"fields\"] == {f\"book_{scarce['id']}\": '\"Kam qolgan\": omborda 1 dona qolgan'}\n    # TRANZAKSIYA: \"hammasi yoki hech narsa\" — birinchi kitob ham kamaymadi\n    assert stock_of(client, plenty) == 5\n    assert my_orders(client, user) == []\n\n\ndef test_unknown_book(client, user, place_order):\n    r = place_order(user, ({\"id\": 999}, 1))\n\n    assert r.status_code == 409\n    assert r.json()[\"fields\"] == {\"book_999\": \"Kitob topilmadi (o'chirilgan bo'lishi mumkin)\"}\n\n\n@pytest.mark.parametrize(\n    \"qty, extra, field\",\n    [\n        (0, {}, \"items.0.quantity\"),          # 0 dona\n        (1, {\"items\": []}, \"items\"),          # bo'sh savatcha\n        (1, {\"phone\": \"salom\"}, \"phone\"),\n        (1, {\"address\": \"Uy\"}, \"address\"),\n        (1, {\"expected_total\": -5}, \"expected_total\"),\n    ],\n)\ndef test_order_validation(client, user, make_book, place_order, qty, extra, field):\n    r = place_order(user, (make_book(), qty), **extra)\n\n    assert r.status_code == 422\n    assert field in r.json()[\"fields\"]\n\n\n# ======================= NARX TEKSHIRUVI (expected_total) =======================\ndef test_expected_total_matches(client, user, make_book, place_order):\n    book = make_book(price=162_000)\n    r = place_order(user, (book, 2), expected_total=324_000)\n    assert r.status_code == 201\n\n\ndef test_price_changed_while_in_cart(client, user, make_book, edit_book, place_order):\n    book = make_book(price=150_000, stock=5)\n    # Mijoz savatchada 2 × 150 000 = 300 000 ni ko'rdi. Shu orada admin narxni oshirdi:\n    edit_book(book, price=162_000)\n\n    r = place_order(user, (book, 2), expected_total=300_000)\n\n    assert r.status_code == 409\n    assert r.json()[\"detail\"] == \"Narxlar o'zgargan\"\n    assert \"324 000 so'm\" in r.json()[\"fields\"][\"total\"]  # yangi summa mijozga ko'rsatiladi\n    assert stock_of(client, book) == 5                     # hech narsa sotilmadi\n\n\ndef test_order_keeps_price_and_title(client, user, make_book, edit_book, place_order):\n    book = make_book(title=\"Eski nom\", price=10_000)\n    place_order(user, (book, 1))\n\n    edit_book(book, title=\"Yangi nom\", price=99_000)\n\n    # Buyurtma tarixi o'zgarmaydi — nom va narx buyurtma paytida nusxalangan\n    order = my_orders(client, user)[0]\n    assert order[\"total\"] == 10_000\n    assert order[\"items\"][0][\"title\"] == \"Eski nom\"\n    assert order[\"items\"][0][\"unit_price\"] == 10_000\n\n\ndef test_deleted_book_stays_in_history(client, admin, user, make_book, place_order):\n    book = make_book(title=\"O'chiriladigan kitob\")\n    order = place_order(user, (book, 1)).json()\n\n    client.delete(f\"/api/books/{book['id']}\", headers=admin.headers)\n\n    item = my_orders(client, user)[0][\"items\"][0]\n    assert item[\"book_id\"] is None                  # ON DELETE SET NULL\n    assert item[\"title\"] == \"O'chiriladigan kitob\"  # nom saqlanib qoldi\n    # Bunday buyurtmani bekor qilish ham xatosiz ishlaydi\n    assert client.post(f\"/api/orders/{order['id']}/cancel\", headers=user.headers).status_code == 200\n\n\ndef test_my_orders_only_own_newest_first(client, user, make_user, make_book, place_order):\n    other = make_user()\n    book = make_book()\n    first = place_order(user, (book, 1)).json()\n    second = place_order(user, (book, 2)).json()\n    place_order(other, (book, 1))\n\n    assert [o[\"id\"] for o in my_orders(client, user)] == [second[\"id\"], first[\"id\"]]\n\n\n# ====================== MIJOZ BUYURTMANI BEKOR QILADI ======================\ndef test_cancel_own_new_order(client, user, make_book, place_order):\n    book = make_book(stock=5)\n    order = place_order(user, (book, 2)).json()\n    assert stock_of(client, book) == 3\n\n    r = client.post(f\"/api/orders/{order['id']}/cancel\", headers=user.headers)\n\n    assert r.status_code == 200\n    assert r.json()[\"status\"] == \"cancelled\"\n    assert stock_of(client, book) == 5  # kitoblar omborga qaytdi\n\n    # Ikkinchi marta bekor qilib bo'lmaydi — ombor ikki marta \"qaytmaydi\"\n    again = client.post(f\"/api/orders/{order['id']}/cancel\", headers=user.headers)\n    assert again.status_code == 409\n    assert stock_of(client, book) == 5\n\n\ndef test_cannot_cancel_someone_elses_order(client, user, make_user, make_book, place_order):\n    book = make_book(stock=5)\n    others_order = place_order(make_user(), (book, 1)).json()\n\n    r = client.post(f\"/api/orders/{others_order['id']}/cancel\", headers=user.headers)\n\n    # 403 emas, 404: \"bunday buyurtma bor\" degan ma'lumotni ham bermaymiz\n    assert r.status_code == 404\n    assert r.json()[\"detail\"] == \"Buyurtma topilmadi\"\n    assert stock_of(client, book) == 4\n    assert client.post(\"/api/orders/999/cancel\", headers=user.headers).status_code == 404\n\n\ndef test_cannot_cancel_processing_order(client, admin, user, make_book, place_order):\n    order = place_order(user, (make_book(), 1)).json()\n    client.patch(f\"/api/orders/{order['id']}/status\", json={\"status\": \"processing\"}, headers=admin.headers)\n\n    r = client.post(f\"/api/orders/{order['id']}/cancel\", headers=user.headers)\n\n    assert r.status_code == 409\n    assert \"Yangi\" in r.json()[\"detail\"]\n\n\n# ============================ ADMIN ============================\ndef test_only_admin_sees_all_orders(client, user, make_book, place_order):\n    order = place_order(user, (make_book(), 1)).json()\n\n    assert client.get(\"/api/orders\", headers=user.headers).status_code == 403\n    r = client.patch(f\"/api/orders/{order['id']}/status\", json={\"status\": \"delivered\"}, headers=user.headers)\n    assert r.status_code == 403\n\n\ndef test_admin_lists_and_filters_orders(client, admin, user, make_user, make_book, place_order):\n    book = make_book()\n    mine = place_order(user, (book, 1)).json()\n    others = place_order(make_user(full_name=\"Jasur\"), (book, 1)).json()\n    client.patch(f\"/api/orders/{others['id']}/status\", json={\"status\": \"processing\"}, headers=admin.headers)\n\n    everything = client.get(\"/api/orders\", headers=admin.headers).json()\n    assert {o[\"id\"] for o in everything} == {mine[\"id\"], others[\"id\"]}\n    assert {o[\"user\"][\"full_name\"] for o in everything} == {\"Aziza Karimova\", \"Jasur\"}  # egasi ham ko'rinadi\n\n    only_new = client.get(\"/api/orders\", params={\"status\": \"new\"}, headers=admin.headers).json()\n    assert [o[\"id\"] for o in only_new] == [mine[\"id\"]]\n\n\ndef test_admin_moves_order_through_statuses(client, admin, user, make_book, place_order):\n    book = make_book(stock=5)\n    order = place_order(user, (book, 1)).json()\n    url = f\"/api/orders/{order['id']}/status\"\n\n    for status in (\"processing\", \"delivered\"):\n        r = client.patch(url, json={\"status\": status}, headers=admin.headers)\n        assert r.status_code == 200\n        assert r.json()[\"status\"] == status\n    assert stock_of(client, book) == 4  # yetkazilgan buyurtma omborga qaytmaydi\n\n\ndef test_admin_cancel_returns_stock_and_is_final(client, admin, user, make_book, place_order):\n    book = make_book(stock=5)\n    order = place_order(user, (book, 2)).json()\n    url = f\"/api/orders/{order['id']}/status\"\n\n    assert client.patch(url, json={\"status\": \"cancelled\"}, headers=admin.headers).status_code == 200\n    assert stock_of(client, book) == 5\n\n    # Bekor qilingan buyurtmani \"tiriltirib\" bo'lmaydi\n    r = client.patch(url, json={\"status\": \"new\"}, headers=admin.headers)\n    assert r.status_code == 400\n    assert r.json()[\"detail\"] == \"Bekor qilingan buyurtma holatini o'zgartirib bo'lmaydi\"\n\n\ndef test_bad_status(client, admin, user, make_book, place_order):\n    order = place_order(user, (make_book(), 1)).json()\n\n    r = client.patch(f\"/api/orders/{order['id']}/status\", json={\"status\": \"yo'qolgan\"}, headers=admin.headers)\n    assert r.status_code == 422\n    assert r.json()[\"fields\"] == {\"status\": \"Ruxsat etilmagan qiymat\"}\n\n    assert client.patch(\"/api/orders/999/status\", json={\"status\": \"delivered\"}, headers=admin.headers).status_code == 404\n\n\n# ===================== BIR VAQTDA XARID (QULFLASH) =====================\ndef test_last_copies_are_not_oversold(client, make_user, make_book):\n    \"\"\"\n    5 xaridor BIR VAQTDA oxirgi 2 ta kitobni sotib olmoqchi.\n    SELECT ... FOR UPDATE tufayli so'rovlar navbat bilan ishlaydi: faqat 2 tasi\n    muvaffaqiyatli bo'ladi, qolganlari 409 oladi, qoldiq manfiy bo'lib qolmaydi.\n    \"\"\"\n    book = make_book(stock=2)\n    buyers = [make_user() for _ in range(5)]\n    start = threading.Barrier(len(buyers))  # hamma tayyor bo'lguncha kutadi, keyin birdan \"start\"\n\n    def buy(account):\n        own_client = TestClient(app)  # har bir oqim (thread) — o'z klienti\n        start.wait()\n        r = own_client.post(\n            \"/api/orders\",\n            json={\"items\": [{\"book_id\": book[\"id\"], \"quantity\": 1}],\n                  \"address\": \"Toshkent, Chilonzor\", \"phone\": \"+998901234567\"},\n            headers=account.headers,\n        )\n        return r.status_code\n\n    with ThreadPoolExecutor(max_workers=len(buyers)) as pool:\n        codes = list(pool.map(buy, buyers))\n\n    assert sorted(codes) == [201, 201, 409, 409, 409]\n    assert stock_of(client, book) == 0",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Fayl oxiridagi <strong><code>test_last_copies_are_not_oversold</code></strong> testini diqqat bilan o'qing. 5 ta xaridor <strong>bir vaqtda</strong> oxirgi 2 ta kitobni sotib olmoqchi:</p>\n<ul><li><code>threading.Barrier(5)</code> — hamma oqim (thread) tayyor bo'lguncha kutadi, keyin birdaniga \"start\" beradi;</li><li>natija <strong>aniq</strong> <code>[201, 201, 409, 409, 409]</code> bo'lishi va qoldiq <code>0</code> qolishi kerak.</li></ul>"
    },
    {
     "type": "code",
     "path": "backend/tests/test_reviews.py",
     "lang": "python",
     "code": "\"\"\"\ntest_reviews.py — SHARHLAR: yozish/tahrirlash (upsert), o'rtacha baho, o'chirish,\nmoderatsiya va \"✓ Xarid qilgan\" belgisi.\n\"\"\"\n\nfrom datetime import datetime\n\nimport pytest\nfrom sqlalchemy import func, select\n\nfrom app.database import SessionLocal\nfrom app.models import Review\n\n\ndef write_review(client, account, book, rating, text=\"\"):\n    return client.put(\n        f\"/api/books/{book['id']}/reviews/me\",\n        json={\"rating\": rating, \"text\": text},\n        headers=account.headers,\n    )\n\n\ndef reviews_of(client, book) -> list:\n    return client.get(f\"/api/books/{book['id']}/reviews\").json()\n\n\ndef test_new_book_has_no_reviews(client, make_book):\n    book = make_book()\n    assert reviews_of(client, book) == []\n    assert book[\"rating_avg\"] is None\n    assert book[\"rating_count\"] == 0\n\n\ndef test_missing_book(client, user):\n    assert client.get(\"/api/books/999/reviews\").status_code == 404\n    r = write_review(client, user, {\"id\": 999}, 5)\n    assert r.status_code == 404\n    assert r.json()[\"detail\"] == \"Kitob topilmadi\"\n\n\ndef test_write_review(client, user, make_book):\n    book = make_book()\n\n    r = write_review(client, user, book, 5, \"  Ajoyib kitob!  \")\n\n    assert r.status_code == 200\n    review = r.json()\n    assert review[\"rating\"] == 5\n    assert review[\"text\"] == \"Ajoyib kitob!\"\n    # Muallifning faqat ismi ko'rinadi — email boshqalarga ko'rsatilmaydi\n    assert review[\"user\"] == {\"id\": user.id, \"full_name\": \"Aziza Karimova\"}\n    assert reviews_of(client, book) == [review]\n\n\ndef test_second_review_updates_the_first(client, user, make_book):\n    book = make_book()\n    first = write_review(client, user, book, 3, \"O'rtacha\").json()\n\n    second = write_review(client, user, book, 4, \"Qayta o'qidim — yaxshi\").json()\n\n    # UPSERT: yangi sharh qo'shilmadi, o'sha sharh yangilandi\n    assert second[\"id\"] == first[\"id\"]\n    assert datetime.fromisoformat(second[\"updated_at\"]) > datetime.fromisoformat(first[\"updated_at\"])\n    assert [r[\"rating\"] for r in reviews_of(client, book)] == [4]\n\n\ndef test_newest_reviews_first(client, make_user, make_book):\n    book = make_book()\n    aziz, jasur = make_user(full_name=\"Aziz\"), make_user(full_name=\"Jasur\")\n    write_review(client, aziz, book, 5)\n    write_review(client, jasur, book, 4)\n    write_review(client, aziz, book, 3)  # Aziz o'z sharhini tahrirladi — u yana tepaga chiqadi\n\n    assert [r[\"user\"][\"full_name\"] for r in reviews_of(client, book)] == [\"Aziz\", \"Jasur\"]\n\n\ndef test_average_rating(client, make_user, make_book):\n    book = make_book()\n    for rating in (4, 5, 5):\n        write_review(client, make_user(), book, rating)\n\n    data = client.get(f\"/api/books/{book['id']}\").json()\n    assert data[\"rating_avg\"] == 4.7  # (4 + 5 + 5) / 3 = 4.666... -> 1 xonagacha yaxlitlanadi\n    assert data[\"rating_count\"] == 3\n    # Ro'yxatda ham xuddi shunday\n    assert client.get(\"/api/books\").json()[\"items\"][0][\"rating_avg\"] == 4.7\n\n\n@pytest.mark.parametrize(\n    \"body, field\",\n    [({\"rating\": 0}, \"rating\"), ({\"rating\": 6}, \"rating\"), ({}, \"rating\"), ({\"rating\": 5, \"text\": \"x\" * 1001}, \"text\")],\n)\ndef test_review_validation(client, user, make_book, body, field):\n    r = client.put(f\"/api/books/{make_book()['id']}/reviews/me\", json=body, headers=user.headers)\n    assert r.status_code == 422\n    assert field in r.json()[\"fields\"]\n\n\ndef test_review_requires_login(client, make_book):\n    r = client.put(f\"/api/books/{make_book()['id']}/reviews/me\", json={\"rating\": 5})\n    assert r.status_code == 401\n\n\ndef test_delete_own_review(client, user, make_book):\n    book = make_book()\n    write_review(client, user, book, 2)\n    url = f\"/api/books/{book['id']}/reviews/me\"\n\n    assert client.delete(url, headers=user.headers).status_code == 204\n    assert reviews_of(client, book) == []\n    assert client.get(f\"/api/books/{book['id']}\").json()[\"rating_avg\"] is None\n\n    again = client.delete(url, headers=user.headers)\n    assert again.status_code == 404\n    assert again.json()[\"detail\"] == \"Sizda bu kitobga sharh yo'q\"\n\n\ndef test_user_cannot_delete_someone_elses_review(client, user, make_user, make_book):\n    book = make_book()\n    review_id = write_review(client, make_user(), book, 1, \"Yoqmadi\").json()[\"id\"]\n\n    # /me — faqat O'Z sharhini o'chiradi; bu foydalanuvchida sharh yo'q\n    assert client.delete(f\"/api/books/{book['id']}/reviews/me\", headers=user.headers).status_code == 404\n    # Admin yo'li — oddiy foydalanuvchiga yopiq\n    assert client.delete(f\"/api/reviews/{review_id}\", headers=user.headers).status_code == 403\n    assert len(reviews_of(client, book)) == 1\n\n\ndef test_admin_deletes_any_review(client, admin, user, make_book):\n    book = make_book()\n    review_id = write_review(client, user, book, 1, \"Haqoratli matn\").json()[\"id\"]\n\n    assert client.delete(f\"/api/reviews/{review_id}\", headers=admin.headers).status_code == 204\n    assert reviews_of(client, book) == []\n    r = client.delete(f\"/api/reviews/{review_id}\", headers=admin.headers)\n    assert r.status_code == 404\n    assert r.json()[\"detail\"] == \"Sharh topilmadi\"\n\n\ndef test_sort_by_rating(client, user, make_book):\n    good = make_book(title=\"Yaxshi\")\n    make_book(title=\"Sharhsiz\")\n    bad = make_book(title=\"Yomon\")\n    write_review(client, user, good, 5)\n    write_review(client, user, bad, 2)\n\n    r = client.get(\"/api/books\", params={\"sort\": \"rating\"})\n\n    # Bahosi yo'q kitob oxirida (NULLS LAST)\n    assert [b[\"title\"] for b in r.json()[\"items\"]] == [\"Yaxshi\", \"Yomon\", \"Sharhsiz\"]\n\n\ndef test_deleting_book_deletes_its_reviews(client, admin, user, make_book):\n    book = make_book()\n    write_review(client, user, book, 5)\n\n    client.delete(f\"/api/books/{book['id']}\", headers=admin.headers)\n\n    # API orqali ko'rib bo'lmaydi (kitob yo'q), shuning uchun bazaning o'zidan so'raymiz\n    with SessionLocal() as db:\n        assert db.scalar(select(func.count(Review.id))) == 0  # ON DELETE CASCADE\n\n\n# ======================= \"✓ XARID QILGAN\" BELGISI =======================\ndef badges(client, book) -> dict:\n    \"\"\"{muallif ismi: purchased} — kimning sharhida belgi bor.\"\"\"\n    return {r[\"user\"][\"full_name\"]: r[\"purchased\"] for r in reviews_of(client, book)}\n\n\ndef test_review_without_purchase(client, user, make_book):\n    review = write_review(client, user, make_book(), 5).json()\n    assert review[\"purchased\"] is False\n\n\ndef test_buyer_gets_badge(client, user, make_book, place_order):\n    book = make_book()\n    place_order(user, (book, 1))\n\n    review = write_review(client, user, book, 5).json()\n\n    assert review[\"purchased\"] is True                     # PUT javobida ham\n    assert reviews_of(client, book)[0][\"purchased\"] is True  # ro'yxatda ham\n\n\ndef test_badge_appears_after_buying(client, user, make_book, place_order):\n    # Avval sharh yozdi, keyin sotib oldi — sharhni tahrirlash shart emas,\n    # belgi har safar buyurtmalardan hisoblanadi\n    book = make_book()\n    write_review(client, user, book, 4)\n    assert badges(client, book) == {\"Aziza Karimova\": False}\n\n    place_order(user, (book, 1))\n\n    assert badges(client, book) == {\"Aziza Karimova\": True}\n\n\ndef test_cancelled_order_removes_badge(client, user, make_book, place_order):\n    book = make_book()\n    order = place_order(user, (book, 1)).json()\n    write_review(client, user, book, 5)\n\n    client.post(f\"/api/orders/{order['id']}/cancel\", headers=user.headers)\n\n    assert badges(client, book) == {\"Aziza Karimova\": False}\n\n\ndef test_one_active_order_is_enough(client, user, make_book, place_order):\n    # Bitta buyurtma bekor qilingan, ikkinchisi faol — belgi bor\n    book = make_book()\n    cancelled = place_order(user, (book, 1)).json()\n    client.post(f\"/api/orders/{cancelled['id']}/cancel\", headers=user.headers)\n    place_order(user, (book, 1))\n\n    write_review(client, user, book, 5)\n\n    assert badges(client, book) == {\"Aziza Karimova\": True}\n\n\n@pytest.mark.parametrize(\"status\", [\"processing\", \"delivered\"])\ndef test_badge_stays_while_order_progresses(client, admin, user, make_book, place_order, status):\n    book = make_book()\n    order = place_order(user, (book, 1)).json()\n    client.patch(f\"/api/orders/{order['id']}/status\", json={\"status\": status}, headers=admin.headers)\n\n    write_review(client, user, book, 5)\n\n    assert badges(client, book) == {\"Aziza Karimova\": True}\n\n\ndef test_badge_needs_same_user_and_same_book(client, user, make_user, make_book, place_order):\n    book, other_book = make_book(), make_book()\n    buyer = make_user(full_name=\"Xaridor\")\n    place_order(buyer, (book, 1))         # bu kitobni BOSHQA odam sotib oldi\n    place_order(user, (other_book, 1))    # bu foydalanuvchi esa BOSHQA kitobni oldi\n\n    write_review(client, user, book, 4)\n    write_review(client, buyer, book, 5)\n\n    assert badges(client, book) == {\"Aziza Karimova\": False, \"Xaridor\": True}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "code",
     "path": "backend/tests/test_admin.py",
     "lang": "python",
     "code": "\"\"\"test_admin.py — ADMIN PANEL: statistika va foydalanuvchilar ro'yxati.\"\"\"\n\nimport pytest\n\n\n@pytest.mark.parametrize(\"url\", [\"/api/admin/stats\", \"/api/admin/users\"])\ndef test_admin_only(client, user, url):\n    assert client.get(url).status_code == 401\n    assert client.get(url, headers=user.headers).status_code == 403\n\n\ndef test_stats(client, admin, user, make_book, place_order):\n    plenty = make_book(title=\"Ko'p\", price=10_000, stock=50)\n    few = make_book(title=\"Kam\", price=20_000, stock=4)\n    last = make_book(title=\"Oxirgisi\", price=5_000, stock=1)\n\n    place_order(user, (plenty, 1), (few, 2))           # 50 000 so'm, \"Kam\" qoldig'i 2 ga tushadi\n    cancelled = place_order(user, (last, 1)).json()   # 5 000 so'm — keyin bekor qilinadi\n    client.post(f\"/api/orders/{cancelled['id']}/cancel\", headers=user.headers)\n    processing = place_order(user, (plenty, 1)).json()  # 10 000 so'm — \"Jarayonda\"\n    client.patch(f\"/api/orders/{processing['id']}/status\", json={\"status\": \"processing\"}, headers=admin.headers)\n\n    stats = client.get(\"/api/admin/stats\", headers=admin.headers).json()\n\n    assert stats[\"books\"] == 3\n    assert stats[\"users\"] == 2         # admin + xaridor\n    assert stats[\"orders\"] == 3\n    assert stats[\"new_orders\"] == 1\n    assert stats[\"revenue\"] == 60_000  # bekor qilingan buyurtma tushumga kirmaydi\n    # Qoldig'i 3 va undan kam — kamidan ko'piga qarab\n    assert [(b[\"title\"], b[\"stock\"]) for b in stats[\"low_stock\"]] == [(\"Oxirgisi\", 1), (\"Kam\", 2)]\n\n\ndef test_stats_on_empty_shop(client, admin):\n    stats = client.get(\"/api/admin/stats\", headers=admin.headers).json()\n    assert stats == {\"books\": 0, \"users\": 1, \"orders\": 0, \"new_orders\": 0, \"revenue\": 0, \"low_stock\": []}\n\n\ndef test_users_list(client, admin, user, make_book, place_order):\n    book = make_book()\n    place_order(user, (book, 1))\n    place_order(user, (book, 1))\n\n    users = client.get(\"/api/admin/users\", headers=admin.headers).json()\n\n    by_email = {u[\"email\"]: u for u in users}\n    assert set(by_email) == {user.email, admin.email}\n    assert by_email[user.email][\"order_count\"] == 2\n    assert by_email[admin.email][\"order_count\"] == 0\n    assert by_email[admin.email][\"is_admin\"] is True\n    assert all(\"password_hash\" not in u for u in users)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>5-qadam: ishga tushirish</h2>\n<p>PostgreSQL ishlab turgan bo'lishi kerak. Server (uvicorn) shart emas.</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python -m pytest"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><pre class=\"snippet\"><code data-lang=\"text\">........................................................................ [ 51%]\n...................................................................      [100%]\n139 passed in 15.91s</code></pre>\n<p>Har bir nuqta — o'tgan test. <code>F</code> — yiqilgan test, <code>E</code> — tayyorgarlikdagi xato.</p></div>\n<p>Foydali buyruqlar:</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python -m pytest tests\\test_orders.py      # faqat bitta fayl\n.\\.venv\\Scripts\\python -m pytest -k oversold               # nomida \"oversold\" bor testlar\n.\\.venv\\Scripts\\python -m pytest -x                        # birinchi xatoda to'xtash\n.\\.venv\\Scripts\\python -m pytest -v                        # har bir test nomi bilan"
    },
    {
     "type": "html",
     "html": "<h2>Test xatoni ushlay oladimi?</h2>\n<p>Test faqat yashil bo'lishi uchun emas, <strong>xatoni topishi</strong> uchun kerak. Buni o'zingiz sinab ko'ring:</p>\n<ol><li><code>app/routers/orders.py</code> dagi <code>_lock_books</code> da <code>.with_for_update()</code> ni vaqtincha o'chiring.</li><li><code>.\\.venv\\Scripts\\python -m pytest -k oversold</code> ni ishga tushiring.</li><li>Test <strong>FAILED</strong> bo'ladi: qulfsiz xaridorlar bir vaqtda o'qiydi, hammasi \"2 ta bor, yetarli\" deb ko'radi va kitob qoldig'idan ko'p sotiladi.</li><li><code>.with_for_update()</code> ni qaytaring. Test yana o'tadi.</li></ol>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>Test bazasiga ulanib bo'lmadi</code> — PostgreSQL ni ishga tushiring (<code>.\\scripts\\db-start.ps1</code>) va <code>db-test-create.ps1</code> ni bajaring.</li><li><code>ModuleNotFoundError: No module named 'httpx2'</code> — <code>requirements-dev.txt</code> o'rnatilmagan.</li><li>Testlardan biri yiqilsa — pytest qaysi <code>assert</code> bajarilmaganini va qiymatlarni ko'rsatadi. Kodingizni tayyor loyihadagi bilan solishtiring.</li></ul></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Odat qiling</div><p>Yangi funksiya qo'shsangiz, unga test ham yozing. Ishni tugatishdan oldin hamma testlarni ishga tushiring. Avval test yozib, keyin kodni yozish usuli ham bor: TDD (Test-Driven Development).</p></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py  ◀ shu darsda\n│   │   ├── test_admin.py  ◀ shu darsda\n│   │   ├── test_auth.py  ◀ shu darsda\n│   │   ├── test_books.py  ◀ shu darsda\n│   │   ├── test_categories.py  ◀ shu darsda\n│   │   ├── test_health.py  ◀ shu darsda\n│   │   ├── test_orders.py  ◀ shu darsda\n│   │   └── test_reviews.py  ◀ shu darsda\n│   ├── .env.example\n│   ├── pytest.ini  ◀ shu darsda\n│   ├── requirements-dev.txt  ◀ shu darsda\n│   ├── requirements.txt\n│   └── seed.py\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1  ◀ shu darsda\n└── .gitignore"
    }
   ],
   "files": [
    "backend/pytest.ini",
    "backend/requirements-dev.txt",
    "backend/tests/conftest.py",
    "backend/tests/test_admin.py",
    "backend/tests/test_auth.py",
    "backend/tests/test_books.py",
    "backend/tests/test_categories.py",
    "backend/tests/test_health.py",
    "backend/tests/test_orders.py",
    "backend/tests/test_reviews.py",
    "scripts/db-test-create.ps1"
   ]
  },
  {
   "n": 15,
   "slug": "15-vite-react",
   "title": "React loyihasi: Vite va birinchi sahifa",
   "module": "Frontend",
   "goal": "Vite bilan React loyihasini yaratish, proxy orqali backend ga ulanish va serverdan kelgan kitoblarni ekranga chiqarish.",
   "time": "40 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Backend tayyor, endi foydalanuvchi ko'radigan qismni quramiz. <strong>React</strong> — sahifani kichik bo'laklardan (<strong>komponentlar</strong>dan) yig'ish uchun kutubxona. <strong>Vite</strong> esa dasturchi uchun server: faylni saqlashingiz bilan brauzerdagi sahifa o'zi yangilanadi.</p>\n<p>Bizning ilova <strong>SPA</strong> (Single Page Application) bo'ladi. Brauzer bitta <code>index.html</code> ni yuklaydi, keyin sahifalar orasida qayta yuklanmasdan o'tadi. Ma'lumotlarni esa JavaScript <code>fetch</code> orqali backend dan JSON ko'rinishida oladi.</p>\n<pre class=\"snippet\"><code data-lang=\"text\">Brauzer ──► http://localhost:5173/          ──► Vite: index.html + React kodi\nBrauzer ──► http://localhost:5173/api/books ──► Vite proxy ──► FastAPI :8000</code></pre>\n<h2>1-qadam: <code>package.json</code></h2>\n<p><code>package.json</code> — Node loyihasining \"pasporti\": nomi, buyruqlari va kutubxonalari.</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\nNew-Item -ItemType Directory -Force frontend\ncd frontend"
    },
    {
     "type": "code",
     "path": "frontend/package.json",
     "lang": "json",
     "code": "{\n  \"name\": \"kitob-dokoni-frontend\",\n  \"private\": true,\n  \"version\": \"1.0.0\",\n  \"type\": \"module\",\n  \"scripts\": {\n    \"dev\": \"vite\",\n    \"build\": \"vite build\",\n    \"preview\": \"vite preview\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.3.1\",\n    \"react-dom\": \"^19.3.1\",\n    \"react-router\": \"^8.5.3\"\n  },\n  \"devDependencies\": {\n    \"@vitejs/plugin-react\": \"^6.3.1\",\n    \"vite\": \"^8.4.1\"\n  }\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>\"type\": \"module\"</code></strong> — <code>import ... from ...</code> sintaksisi ishlatiladi.</li><li><strong><code>scripts</code></strong> — <code>npm run dev</code> (dev-server), <code>npm run build</code> (yakuniy fayllar), <code>npm run preview</code> (build ni ko'rish).</li><li><strong><code>dependencies</code></strong> — ilovaning o'zi uchun: <code>react</code>, <code>react-dom</code> (brauzerga chizish) va <code>react-router</code> (sahifalar).</li><li><strong><code>devDependencies</code></strong> — faqat dasturlash paytida: <code>vite</code> va uning React plagini.</li><li><strong><code>^19.3.1</code></strong> — \"19.x.x ning shu yoki yangiroq versiyasi\". Katta versiya (19) o'zgarmaydi.</li></ul>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "npm install"
    },
    {
     "type": "html",
     "html": "<p><code>npm install</code> kutubxonalarni <code>node_modules</code> papkasiga yuklaydi va aniq versiyalarni <code>package-lock.json</code> ga yozadi. <code>node_modules</code> ni qo'lda o'zgartirmang va git ga qo'shmang (2-darsdagi <code>.gitignore</code> da bor). U istalgan payt <code>npm install</code> bilan qayta tiklanadi. <code>package-lock.json</code> esa saqlanadi: boshqa kompyuterda aynan shu versiyalar o'rnatiladi.</p>\n<h2>2-qadam: Vite sozlamalari</h2>"
    },
    {
     "type": "code",
     "path": "frontend/vite.config.js",
     "lang": "js",
     "code": "// =====================================================================\n// vite.config.js — React dev-server sozlamalari\n// ---------------------------------------------------------------------\n// proxy: brauzer  http://localhost:5173/api/...  ga so'rov yuborsa, Vite\n// uni FastAPI ga  http://127.0.0.1:8000/api/...  ga uzatadi.\n// Natijada brauzer uchun frontend ham, API ham BITTA manzilda turadi —\n// CORS sozlash shart emas, kodda esa qisqa yozamiz: fetch('/api/books').\n// =====================================================================\nimport { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\n\nexport default defineConfig({\n  plugins: [react()],\n  server: {\n    port: 5173,\n    proxy: {\n      '/api': 'http://127.0.0.1:8000',\n      '/uploads': 'http://127.0.0.1:8000', // muqova rasmlari\n    },\n  },\n})",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><strong>Proxy</strong> eng muhim qism. Brauzer xavfsizlik uchun bir manzildagi sahifaga boshqa manzilga (<code>5173</code> → <code>8000</code>) so'rov yuborishni cheklaydi (CORS). Proxy tufayli brauzer faqat <code>localhost:5173</code> bilan gaplashadi, Vite esa <code>/api</code> va <code>/uploads</code> so'rovlarini FastAPI ga uzatadi. Shuning uchun backend da CORS sozlamadik.</p>\n<h2>3-qadam: <code>index.html</code></h2>"
    },
    {
     "type": "code",
     "path": "frontend/index.html",
     "lang": "html",
     "code": "<!doctype html>\n<html lang=\"uz\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>\" />\n    <title>Kitob do'koni</title>\n  </head>\n  <body>\n    <!-- React butun ilovani shu div ichiga \"chizadi\" (src/main.jsx) -->\n    <div id=\"root\"></div>\n    <script type=\"module\" src=\"/src/main.jsx\"></script>\n  </body>\n</html>",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Bo'sh <code>&lt;div id=\"root\"&gt;</code> va bitta skript. Sahifadagi hamma narsani React shu div ichiga chizadi.</p>\n<h2>4-qadam: uslublar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/index.css",
     "lang": "css",
     "code": "/* =========================================================\n   index.css — butun ilova uslublari\n   ========================================================= */\n:root {\n  --primary: #2563eb;\n  --primary-dark: #1d4ed8;\n  --primary-soft: #eff6ff;\n  --danger: #dc2626;\n  --success: #16a34a;\n  --warning: #d97706;\n  --bg: #f5f7fb;\n  --card: #fff;\n  --text: #0f172a;\n  --muted: #64748b;\n  --border: #e2e8f0;\n  --radius: 12px;\n  --shadow: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n\n* { box-sizing: border-box; }\n\nbody {\n  margin: 0;\n  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;\n  background: var(--bg);\n  color: var(--text);\n  line-height: 1.5;\n}\n\na { color: var(--primary); text-decoration: none; }\na:hover { text-decoration: underline; }\nh1 { font-size: 1.6rem; margin: 0 0 16px; }\nh2 { font-size: 1.25rem; margin: 0 0 12px; }\nh3 { font-size: 1.05rem; margin: 0 0 12px; }\n\n.container { max-width: 1140px; margin: 0 auto; padding: 24px 16px 40px; min-height: calc(100vh - 130px); }\n.muted { color: var(--muted); }\n.nowrap { white-space: nowrap; }\n.small { font-size: 0.85rem; }\n.center { text-align: center; }\n\n/* ---------- Navbar ---------- */\n.navbar {\n  position: sticky; top: 0; z-index: 10;\n  display: flex; align-items: center; gap: 24px;\n  padding: 12px 24px;\n  background: #fff; border-bottom: 1px solid var(--border);\n}\n.logo { font-weight: 700; font-size: 1.15rem; color: var(--text); }\n.logo:hover { text-decoration: none; }\n.nav-links { display: flex; gap: 4px; flex: 1; }\n.nav-links a { padding: 6px 12px; border-radius: 8px; color: var(--muted); font-weight: 500; }\n.nav-links a:hover { background: var(--bg); text-decoration: none; }\n.nav-links a.active { color: var(--primary); background: var(--primary-soft); }\n.badge {\n  display: inline-block; min-width: 20px; padding: 0 6px; margin-left: 4px;\n  border-radius: 10px; background: var(--primary); color: #fff;\n  font-size: 0.75rem; text-align: center;\n}\n.nav-user { display: flex; align-items: center; gap: 10px; }\n.user-name { font-weight: 500; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: inherit; padding: 6px 10px; border-radius: 8px; }\n.user-name:hover { background: var(--bg); text-decoration: none; }\n.user-name.active { color: var(--primary); background: var(--primary-soft); }\n.profile-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; align-items: start; margin-bottom: 16px; }\n.profile-grid h3 { margin: 0; }\n.profile-tag { margin-left: 8px; }\ninput:disabled { background: var(--bg); color: var(--muted); cursor: not-allowed; }\n\n/* ---------- Tugmalar ---------- */\n.btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: 6px;\n  padding: 9px 18px; border: 1px solid transparent; border-radius: 8px;\n  font: inherit; font-weight: 500; cursor: pointer; text-decoration: none;\n  transition: background 0.15s;\n}\n.btn:hover { text-decoration: none; }\n.btn:disabled { opacity: 0.6; cursor: not-allowed; }\n.btn-primary { background: var(--primary); color: #fff; }\n.btn-primary:hover:not(:disabled) { background: var(--primary-dark); }\n.btn-light { background: #fff; color: var(--text); border-color: var(--border); }\n.btn-light:hover:not(:disabled) { background: var(--bg); }\n.btn-danger { background: #fff; color: var(--danger); border-color: #fecaca; }\n.btn-danger:hover:not(:disabled) { background: #fef2f2; }\n.btn-sm { padding: 5px 12px; font-size: 0.875rem; }\n.btn-block { width: 100%; }\n\n/* ---------- Karta va formalar ---------- */\n.card {\n  background: var(--card); border: 1px solid var(--border);\n  border-radius: var(--radius); padding: 20px; margin-bottom: 20px;\n  box-shadow: var(--shadow);\n}\ninput, select, textarea {\n  font: inherit; padding: 9px 12px; width: 100%;\n  border: 1px solid var(--border); border-radius: 8px; background: #fff; color: var(--text);\n}\ninput:focus, select:focus, textarea:focus { outline: 2px solid var(--primary); outline-offset: 1px; border-color: transparent; }\ntextarea { resize: vertical; }\n.form { display: flex; flex-direction: column; gap: 14px; }\n.field { display: flex; flex-direction: column; gap: 5px; }\n.field-label { font-size: 0.875rem; font-weight: 600; }\n.field.has-error input, .field.has-error select, .field.has-error textarea { border-color: var(--danger); }\n.field-error { color: var(--danger); font-size: 0.8rem; }\n.form-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n.form-actions { display: flex; gap: 8px; }\n.auth-card { max-width: 420px; margin: 32px auto; }\n.alert { padding: 12px 16px; border-radius: 8px; }\n.alert-error { background: #fef2f2; color: var(--danger); border: 1px solid #fecaca; }\n.alert-warning { background: #fffbeb; color: #92400e; border: 1px solid #fde68a; text-align: left; }\n.cart-notices { margin-bottom: 14px; }\n.cart-notices ul { margin: 6px 0 0; padding-left: 20px; }\n\n/* ---------- Katalog ---------- */\n.hero {\n  padding: 32px; margin-bottom: 20px; border-radius: var(--radius);\n  background: linear-gradient(135deg, #1e3a8a, #2563eb 60%, #7c3aed); color: #fff;\n}\n.hero h1 { margin: 0 0 6px; font-size: 1.8rem; }\n.hero p { margin: 0; opacity: 0.9; }\n.toolbar { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 14px; }\n.toolbar input { flex: 2; min-width: 220px; }\n.toolbar select { flex: 1; min-width: 160px; width: auto; }\n.book-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px; }\n.book-card {\n  display: flex; flex-direction: column; overflow: hidden;\n  background: #fff; border: 1px solid var(--border); border-radius: var(--radius);\n  box-shadow: var(--shadow); transition: transform 0.15s, box-shadow 0.15s;\n}\n.book-card:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08); }\n.book-card-cover { display: block; padding: 16px 16px 0; background: #f8fafc; }\n.book-card-cover .cover { width: 100%; height: 240px; }\n.book-card-body { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px 16px; flex: 1; }\n.book-title { font-weight: 600; color: var(--text); }\n.book-author { color: var(--muted); font-size: 0.9rem; }\n.book-card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 10px; }\n.price { color: var(--text); }\n.price-lg { font-size: 1.6rem; font-weight: 700; margin: 8px 0; }\n.tag {\n  align-self: flex-start; display: inline-block; padding: 2px 8px; border-radius: 6px;\n  background: var(--primary-soft); color: var(--primary); font-size: 0.75rem; font-weight: 600;\n}\n.tag-admin { background: #fef3c7; color: #92400e; }\n.tag-purchased { background: #dcfce7; color: #166534; cursor: help; }\n.in-stock { color: var(--success); font-weight: 500; }\n.out-of-stock { color: var(--danger); font-weight: 600; font-size: 0.9rem; }\n.low-stock { color: var(--warning); font-weight: 600; }\n.pagination { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 24px; }\n\n/* ---------- Muqova ---------- */\n.cover { display: block; object-fit: cover; border-radius: 6px; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.15); }\n.cover-xs { width: 36px; height: 52px; }\n.cover-sm { width: 60px; height: 88px; flex-shrink: 0; }\n.cover-md { width: 160px; height: 230px; }\n.cover-lg { width: 260px; height: 380px; flex-shrink: 0; }\n.cover-placeholder {\n  display: flex; flex-direction: column; justify-content: space-between;\n  padding: 12% 10%; color: #fff; overflow: hidden;\n  background: linear-gradient(160deg, var(--cover-color), color-mix(in srgb, var(--cover-color) 55%, #000));\n}\n.cover-title { font-weight: 700; font-size: 1.1em; line-height: 1.2; }\n.cover-author { font-size: 0.85em; opacity: 0.85; }\n.cover-xs .cover-title, .cover-xs .cover-author { display: none; }\n.cover-sm { font-size: 0.5rem; }\n.cover-lg { font-size: 1.4rem; }\n.cover-empty { display: flex; align-items: center; justify-content: center; background: var(--bg); color: var(--muted); box-shadow: none; border: 2px dashed var(--border); }\n\n/* ---------- Kitob sahifasi ---------- */\n.back-link { display: inline-block; margin-bottom: 12px; }\n.book-detail { display: flex; gap: 32px; padding: 28px; }\n.book-info { flex: 1; }\n.book-info h1 { margin: 8px 0 4px; }\n.add-row { display: flex; gap: 10px; margin: 16px 0; }\n.add-row input { width: 90px; }\n.description { white-space: pre-line; color: #334155; }\n\n/* ---------- Yulduzchalar va sharhlar ---------- */\n.stars { position: relative; display: inline-block; line-height: 1; font-size: 1.15rem; letter-spacing: 1px; vertical-align: -1px; }\n.stars-sm { font-size: 0.9rem; }\n.stars-empty { color: #e2e8f0; }\n.stars-full { position: absolute; top: 0; left: 0; overflow: hidden; white-space: nowrap; color: #f59e0b; }\n.card-rating { font-size: 0.85rem; }\n.rating-summary { display: inline-block; margin: 2px 0 6px; color: inherit; }\n.rating-summary:hover { text-decoration: none; }\n.star-input { display: flex; align-items: center; gap: 2px; }\n.star-input button {\n  background: none; border: none; padding: 0 2px; cursor: pointer;\n  font-size: 1.9rem; line-height: 1; color: #e2e8f0; transition: color 0.1s, transform 0.1s;\n}\n.star-input button.on { color: #f59e0b; }\n.star-input button:hover { transform: scale(1.12); }\n.star-input .small { margin-left: 8px; }\n.reviews { margin-top: 20px; padding: 24px 28px; }\n.reviews h2 { margin-top: 0; }\n.review-form { max-width: 560px; padding: 16px; margin-bottom: 18px; background: var(--bg); border-radius: 10px; }\n.review-form h3 { margin: 0; }\n.review-list { list-style: none; padding: 0; margin: 0; }\n.review { padding: 14px 0; border-top: 1px solid var(--border); }\n.review-mine { background: var(--primary-soft); padding: 14px; border-radius: 10px; border-top: none; margin-bottom: 4px; }\n.review-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }\n.review-delete { margin-left: auto; }\n.review-text { margin: 8px 0 0; white-space: pre-line; color: #334155; }\n\n/* ---------- Savatcha ---------- */\n.cart-layout { display: grid; grid-template-columns: 1fr 360px; gap: 20px; align-items: start; }\n.cart-list { list-style: none; margin: 0; padding: 0; }\n.cart-item { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--border); }\n.cart-item-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n.cart-item input { width: 72px; }\n.cart-item-sum { width: 120px; text-align: right; }\n.cart-total { text-align: right; font-size: 1.2rem; padding-top: 16px; }\n.checkout { position: sticky; top: 80px; }\n\n/* ---------- Buyurtmalar ---------- */\n.order-header { display: flex; gap: 14px; align-items: center; margin-bottom: 10px; }\n.order-header .status { margin-left: auto; }\n.order-items { list-style: none; padding: 0; margin: 0 0 10px; }\n.order-items li { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed var(--border); }\n.order-footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }\n.order-actions { display: flex; align-items: center; gap: 14px; margin-left: auto; }\n.status, .status-select { padding: 3px 10px; border-radius: 999px; font-size: 0.8rem; font-weight: 600; }\n.status-select { width: auto; border: 1px solid var(--border); }\n.status-new { background: #dbeafe; color: #1d4ed8; }\n.status-processing { background: #fef3c7; color: #92400e; }\n.status-delivered { background: #dcfce7; color: #166534; }\n.status-cancelled { background: #f1f5f9; color: var(--muted); }\n\n/* ---------- Admin ---------- */\n.admin-layout { display: grid; grid-template-columns: 220px 1fr; gap: 20px; align-items: start; }\n.admin-sidebar { display: flex; flex-direction: column; gap: 2px; position: sticky; top: 80px; padding: 14px; }\n.admin-sidebar h3 { padding: 0 10px; color: var(--muted); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }\n.admin-sidebar a { padding: 8px 10px; border-radius: 8px; color: var(--text); }\n.admin-sidebar a:hover { background: var(--bg); text-decoration: none; }\n.admin-sidebar a.active { background: var(--primary-soft); color: var(--primary); font-weight: 600; }\n.admin-content { min-width: 0; }\n.page-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px; }\n.page-head h1 { margin: 0; }\n.page-head select { width: auto; }\n.stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 14px; margin-bottom: 20px; }\n.stat-card { display: flex; flex-direction: column; margin: 0; color: var(--text); }\n.stat-card:hover { text-decoration: none; border-color: var(--primary); }\n.stat-card.accent { border-color: var(--primary); background: var(--primary-soft); }\n.stat-value { font-size: 1.45rem; font-weight: 700; white-space: nowrap; }\n.stat-label { color: var(--muted); font-size: 0.875rem; }\n.table-wrap { overflow-x: auto; }\n.table { width: 100%; border-collapse: collapse; }\n.table th, .table td { padding: 10px 8px; text-align: left; border-bottom: 1px solid var(--border); vertical-align: middle; }\n.table th { color: var(--muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.04em; }\n.table tbody tr:hover { background: #fafbfd; }\n.table .actions { white-space: nowrap; text-align: right; }\n.table .actions .btn + .btn { margin-left: 6px; }\n.row-active { background: var(--primary-soft) !important; }\n.book-form-grid { display: grid; grid-template-columns: 200px 1fr; gap: 24px; }\n.book-form-cover { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }\n.book-form-cover input[type='file'] { padding: 6px; font-size: 0.8rem; }\n.inline-form { display: flex; gap: 10px; align-items: flex-end; }\n.inline-form .field { flex: 1; }\n\n/* ---------- Toast ---------- */\n.toasts { position: fixed; right: 20px; bottom: 20px; z-index: 50; display: flex; flex-direction: column; gap: 8px; }\n.toast {\n  max-width: 360px; padding: 12px 16px; border-radius: 10px; color: #fff;\n  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.2); animation: toast-in 0.2s ease-out;\n}\n.toast.success { background: #0f172a; }\n.toast.error { background: var(--danger); }\n@keyframes toast-in { from { opacity: 0; transform: translateY(8px); } }\n\n.footer { text-align: center; color: var(--muted); font-size: 0.85rem; padding: 20px; border-top: 1px solid var(--border); }\n\n/* ---------- Kichik ekranlar ---------- */\n@media (max-width: 860px) {\n  .navbar { flex-wrap: wrap; gap: 10px; padding: 10px 14px; }\n  .nav-links { order: 3; width: 100%; overflow-x: auto; }\n  .cart-layout, .admin-layout, .book-form-grid { grid-template-columns: 1fr; }\n  .admin-sidebar { position: static; flex-direction: row; flex-wrap: wrap; }\n  .admin-sidebar h3 { display: none; }\n  .book-detail { flex-direction: column; align-items: center; }\n  .form-row { grid-template-columns: 1fr; }\n  .checkout { position: static; }\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>CSS bu kursning asosiy mavzusi emas, shuning uchun uslublar tayyor holda berilgan. Faylni to'liq nusxalab qo'ying. Keyingi darslarda <code>btn</code>, <code>card</code>, <code>alert</code>, <code>book-grid</code> kabi klasslarni ishlatamiz va ular shu faylda yozilgan.</p>\n<p>Faylning boshidagi <code>:root { --primary: ... }</code> — <strong>CSS o'zgaruvchilari</strong>. Asosiy rangni bitta joyda o'zgartirsangiz, butun sayt rangi o'zgaradi.</p>\n<h2>5-qadam: backend bilan gaplashish</h2>\n<p>Har bir sahifada <code>fetch</code> ni qayta yozmaslik uchun bitta yordamchi funksiya yozamiz:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/api.js",
     "lang": "js",
     "code": "// =====================================================================\n// api.js — BACKEND BILAN GAPLASHISH (barcha fetch so'rovlar shu yerdan)\n// ---------------------------------------------------------------------\n//   const books = await api('/books?page=2')\n//   const order = await api('/orders', { method: 'POST', body: {...} })\n//   await api('/books/5/cover', { method: 'POST', formData })   // fayl yuklash\n//\n// Bu funksiya:\n//   1) manzil oldiga /api qo'shadi (Vite proxy uni FastAPI ga uzatadi);\n//   2) token bo'lsa — \"Authorization: Bearer <token>\" sarlavhasini qo'shadi;\n//   3) body ni JSON ga aylantiradi;\n//   4) xato bo'lsa — ApiError otadi: { message, status, fields }.\n// =====================================================================\n\nexport const TOKEN_KEY = 'token'\n\nexport class ApiError extends Error {\n  constructor(message, status, fields) {\n    super(message)\n    this.status = status // 401, 404, 409, 422 ...\n    this.fields = fields || {} // { email: \"Bu email band\", ... }\n  }\n}\n\nexport async function api(path, { method = 'GET', body, formData } = {}) {\n  const headers = {}\n  const token = localStorage.getItem(TOKEN_KEY)\n  if (token) headers.Authorization = `Bearer ${token}`\n\n  let payload\n  if (formData) {\n    // Fayl yuborishda Content-Type ni brauzer O'ZI qo'yadi (boundary bilan) — biz yozmaymiz\n    payload = formData\n  } else if (body !== undefined) {\n    headers['Content-Type'] = 'application/json'\n    payload = JSON.stringify(body)\n  }\n\n  let response\n  try {\n    response = await fetch(`/api${path}`, { method, headers, body: payload })\n  } catch {\n    throw new ApiError(\"Serverga ulanib bo'lmadi. Backend ishlayaptimi?\", 0)\n  }\n\n  if (response.status === 204) return null // javob tanasi yo'q (o'chirishda)\n\n  const data = await response.json().catch(() => ({}))\n\n  if (!response.ok) {\n    // Token yaroqsiz yoki muddati o'tgan — AuthContext foydalanuvchini \"chiqaradi\"\n    if (response.status === 401 && token) {\n      window.dispatchEvent(new Event('auth:unauthorized'))\n    }\n    const message = typeof data.detail === 'string' ? data.detail : `Xato: ${response.status}`\n    throw new ApiError(message, response.status, data.fields)\n  }\n  return data\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>async</code> / <code>await</code></strong> — <code>fetch</code> javobni darhol bermaydi, u <strong>Promise</strong> (keyinroq keladigan natija) qaytaradi. <code>await</code> natija kelguncha kutadi.</li><li><strong>Token</strong> — kirgandan keyin <code>localStorage</code> ga saqlanadi (20-dars). Bor bo'lsa, har so'rovga <code>Authorization</code> sarlavhasi qo'shiladi. Backend dagi <code>get_current_user</code> aynan shuni o'qiydi.</li><li><strong><code>ApiError</code></strong> — backend xatosini (<code>{\"detail\": \"...\", \"fields\": {...}}</code>, 5-dars, <code>errors.py</code>) JavaScript xatosiga aylantiradi. Sahifalar <code>err.message</code> ni xabar sifatida, <code>err.fields.email</code> ni maydon ostida ko'rsatadi.</li><li><strong><code>auth:unauthorized</code></strong> — token eskirgan bo'lsa (401), <code>api.js</code> butun ilovaga \"signal\" beradi. Uni 20-darsda <code>AuthContext</code> eshitadi.</li></ul>\n<h2>6-qadam: React ni ishga tushirish</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/main.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// main.jsx — React ILOVANING KIRISH NUQTASI\n// ---------------------------------------------------------------------\n// BrowserRouter — sahifalar (URL) orasida o'tish. Keyingi darslarda bu\n// yerga boshqa \"provider\" lar ham qo'shiladi.\n// =====================================================================\nimport { StrictMode } from 'react'\nimport { createRoot } from 'react-dom/client'\nimport { BrowserRouter } from 'react-router'\n\nimport App from './App.jsx'\nimport './index.css'\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <BrowserRouter>\n      <App />\n    </BrowserRouter>\n  </StrictMode>,\n)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>createRoot(...).render(...)</code></strong> — <code>App</code> komponentini <code>#root</code> ichiga chizadi.</li><li><strong><code>StrictMode</code></strong> — dasturlash paytida xatolarni topishga yordam beradi. Shu sababli <code>useEffect</code> dev rejimda <strong>ikki marta</strong> ishlaydi: Network oynasida bir xil so'rov ikki marta chiqsa, xavotir olmang.</li><li><strong><code>BrowserRouter</code></strong> — keyingi darsda sahifalar (marshrutlar) uchun kerak bo'ladi.</li></ul>\n<h2>7-qadam: birinchi komponent</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — hozircha bitta sahifa: serverdan 5 ta kitob olib ko'rsatamiz.\n// Keyingi darsda bu fayl \"sahifalar xaritasi\" ga aylanadi.\n// =====================================================================\nimport { useEffect, useState } from 'react'\n\nimport { api } from './api.js'\n\nexport default function App() {\n  const [books, setBooks] = useState([]) // kitoblar ro'yxati (boshida bo'sh)\n  const [error, setError] = useState('')\n\n  // Komponent ekranga birinchi chiqqanda — BIR MARTA serverdan so'raymiz\n  useEffect(() => {\n    api('/books?limit=5')\n      .then((page) => setBooks(page.items))\n      .catch((err) => setError(err.message))\n  }, [])\n\n  return (\n    <main className=\"container\">\n      <h1>📚 Kitob do'koni</h1>\n      {error && <p className=\"alert alert-error\">{error}</p>}\n      <ul>\n        {books.map((book) => (\n          <li key={book.id}>\n            <strong>{book.title}</strong> — {book.author}\n          </li>\n        ))}\n      </ul>\n    </main>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>React ning asosiy tushunchalari shu kichik faylda bor:</p>\n<ul><li><strong>Komponent</strong> — JSX qaytaradigan oddiy funksiya. Nomi <strong>katta harf</strong> bilan boshlanadi: <code>App</code>, <code>BookCard</code>.</li><li><strong>JSX</strong> — JavaScript ichidagi HTML ga o'xshash yozuv. Farqlari: <code>class</code> o'rniga <code>className</code>, <code>{...}</code> ichida istalgan JavaScript ifodasi yoziladi.</li><li><strong><code>useState</code></strong> — komponent <strong>xotirasi</strong>. <code>setBooks(...)</code> chaqirilsa, React komponentni yangi qiymat bilan <strong>qayta chizadi</strong>. Oddiy o'zgaruvchini (<code>let books</code>) o'zgartirsangiz, ekran yangilanmaydi.</li><li><strong><code>useEffect(() =&gt; {...}, [])</code></strong> — chizilgandan <strong>keyin</strong> bajariladigan ish. Bo'sh massiv <code>[]</code> \"faqat bir marta\" degani. Serverdan ma'lumot olish odatda shu yerda bo'ladi.</li><li><strong><code>{error &amp;&amp; &lt;p&gt;...&lt;/p&gt;}</code></strong> — shartli ko'rsatish: <code>error</code> bo'sh bo'lsa, hech narsa chiqmaydi.</li><li><strong><code>books.map(...)</code></strong> — massivdagi har bir kitobdan <code>&lt;li&gt;</code> yasaydi. <strong><code>key</code></strong> React ga qaysi qator qaysi kitob ekanini aytadi, ro'yxat o'zgarganda u faqat kerakli qatorlarni yangilaydi.</li></ul>\n<h2>8-qadam: ishga tushirish</h2>\n<p>Endi uchta oyna kerak: baza, backend va frontend.</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\n.\\scripts\\db-start.ps1"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\uvicorn app.main:app --reload"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "npm run dev"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><a href=\"http://localhost:5173\" target=\"_blank\" rel=\"noopener\">http://localhost:5173</a> — \"📚 Kitob do'koni\" sarlavhasi va 5 ta kitob nomi chiqadi.</li><li><code>F12</code> → <strong>Network</strong> → sahifani yangilang. <code>books?limit=5</code> so'rovi <strong>200</strong> bilan qaytgan. Manzil <code>localhost:5173/api/...</code>, ya'ni proxy ishlayapti.</li><li><code>App.jsx</code> dagi sarlavhani o'zgartirib saqlang. Brauzer o'zi yangilanadi (HMR).</li><li>Backend oynasida <code>Ctrl + C</code> bosing va sahifani yangilang. Qizil quti chiqadi: proxy backend ga ulana olmaydi. Backend ni qayta ishga tushiring.</li></ol></div>\n<div class=\"callout callout-error\"><div class=\"callout-title\">Xato chiqsa</div><ul><li><code>npm : The term 'npm' is not recognized</code> — Node.js o'rnatilmagan yoki PowerShell ni o'rnatishdan keyin qayta ochmagansiz.</li><li><code>npm install</code> da <code>EBADENGINE</code> yoki <code>Unsupported engine</code> — Node.js eski. 22.22 yoki yangisini o'rnating.</li><li>Sahifa oq va bo'sh — <code>F12</code> → <strong>Console</strong> dagi qizil xatoni o'qing. Ko'pincha import yo'lida xato bo'ladi (<code>./api.js</code> ni <code>./api</code> deb yozish va h.k.).</li><li><code>Port 5173 is in use</code> — boshqa Vite (masalan, tayyor loyiha) ishlab turibdi. Uni to'xtating.</li></ul></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── api.js  ◀ shu darsda\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css  ◀ shu darsda\n│   │   └── main.jsx  ◀ shu darsda\n│   ├── index.html  ◀ shu darsda\n│   ├── package.json  ◀ shu darsda\n│   └── vite.config.js  ◀ shu darsda\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/index.html",
    "frontend/package.json",
    "frontend/src/App.jsx",
    "frontend/src/api.js",
    "frontend/src/index.css",
    "frontend/src/main.jsx",
    "frontend/vite.config.js"
   ]
  },
  {
   "n": 16,
   "slug": "16-komponentlar",
   "title": "Komponentlar va props: kitob kartochkasi",
   "module": "Frontend",
   "goal": "Ilovani kichik komponentlarga bo'lish, ularga props orqali ma'lumot berish va React Router bilan sahifalar xaritasini yaratish.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Oldingi darsda hamma narsa bitta <code>App.jsx</code> da edi. Haqiqiy ilovada sahifa kichik, qayta ishlatiladigan bo'laklardan yig'iladi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">App\n├── Navbar                 (har sahifada)\n└── Home                   (katalog sahifasi:  / )\n    └── BookCard × 12      (har bir kitob)\n        ├── BookCover      (muqova)\n        └── Stars          (yulduzchalar)</code></pre>\n<p>Komponentga ma'lumot <strong>props</strong> orqali beriladi. Bu xuddi HTML atributi: <code>&lt;BookCard book={kitob} /&gt;</code>. Komponent ichida u <code>function BookCard({ book })</code> ko'rinishida olinadi.</p>\n<h2>1-qadam: yordamchi funksiyalar</h2>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "New-Item -ItemType Directory -Force src\\components, src\\pages"
    },
    {
     "type": "code",
     "path": "frontend/src/utils.js",
     "lang": "js",
     "code": "// Kichik yordamchi funksiyalar\n\n// 85000 -> \"85 000 so'm\"\nexport function formatPrice(sum) {\n  return new Intl.NumberFormat('ru-RU').format(sum) + \" so'm\"\n}\n\n// 4.666 -> \"4,7\"  (o'zbek tilida kasr vergul bilan yoziladi)\nexport function formatRating(value) {\n  return Number(value).toLocaleString('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 })\n}\n\n// \"2026-12-03T17:25:47+05:00\" -> \"03.12.2026, 17:25\"\nexport function formatDate(iso) {\n  return new Date(iso).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })\n}\n\n// Backend dagi holat kodlari -> o'zbekcha nomlar\nexport const ORDER_STATUSES = {\n  new: 'Yangi',\n  processing: 'Tayyorlanmoqda',\n  delivered: 'Yetkazildi',\n  cancelled: 'Bekor qilindi',\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Narx, sana va baho ko'rinishi bir necha sahifada kerak bo'ladi, shuning uchun ularni bitta joyga yig'amiz. <code>Intl.NumberFormat('ru-RU')</code> raqamni xonalarga bo'lib yozadi: <code>85000</code> → <code>85 000</code>.</p>\n<h2>2-qadam: muqova</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/BookCover.jsx",
     "lang": "jsx",
     "code": "// Kitob muqovasi: rasm bo'lsa — rasm, bo'lmasa — rangli \"muqova\" va nomi\nconst COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#16a34a', '#0891b2', '#4f46e5', '#b45309']\n\nexport default function BookCover({ book, size = 'md' }) {\n  if (book.cover_url) {\n    return <img className={`cover cover-${size}`} src={book.cover_url} alt={book.title} loading=\"lazy\" />\n  }\n  const color = COLORS[book.id % COLORS.length] // har kitobga doim bir xil rang\n  return (\n    <div className={`cover cover-${size} cover-placeholder`} style={{ '--cover-color': color }}>\n      <span className=\"cover-title\">{book.title}</span>\n      <span className=\"cover-author\">{book.author}</span>\n    </div>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>size = 'md'</code></strong> — prop ning standart qiymati. <code>&lt;BookCover book={b} /&gt;</code> o'rta, <code>&lt;BookCover book={b} size=\"lg\" /&gt;</code> katta muqova chiqaradi.</li><li>Muqova rasmi yo'q bo'lsa, rangli \"muqova\" chiziladi. <strong><code>book.id % COLORS.length</code></strong> — har bir kitob doim bir xil rang oladi.</li><li><strong><code>style={{ '--cover-color': color }}</code></strong> — JSX da <code>style</code> matn emas, <strong>obyekt</strong>. Bu yerda CSS o'zgaruvchisi beriladi, <code>index.css</code> dagi <code>.cover-placeholder</code> uni fon rangi sifatida ishlatadi.</li><li><strong><code>loading=\"lazy\"</code></strong> — rasm faqat ekranga yaqinlashganda yuklanadi.</li></ul>\n<h2>3-qadam: yulduzchalar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Stars.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// Stars.jsx — YULDUZCHALAR\n// ---------------------------------------------------------------------\n//   <Stars value={4.5} />                         -> ko'rsatish (★★★★½)\n//   <StarInput value={rating} onChange={setRating} /> -> baho tanlash (1–5)\n// =====================================================================\nimport { useState } from 'react'\n\nimport { formatRating } from '../utils.js'\n\n// Ko'rsatish: ustma-ust ikki qator yulduz — pastda kulrang, ustida sariq.\n// Sariq qatorning ENI bahoga qarab kesiladi: 4.5 -> 90%. Shunda yarim yulduz ham chiqadi.\nexport function Stars({ value, small = false }) {\n  const percent = Math.max(0, Math.min(100, (value / 5) * 100))\n  return (\n    <span className={small ? 'stars stars-sm' : 'stars'} role=\"img\" aria-label={`5 dan ${formatRating(value)}`}>\n      <span className=\"stars-empty\" aria-hidden=\"true\">★★★★★</span>\n      <span className=\"stars-full\" style={{ width: `${percent}%` }} aria-hidden=\"true\">★★★★★</span>\n    </span>\n  )\n}",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Yarim yulduzni chizish uchun hiyla: ikki qator yulduz ustma-ust turadi. Pastdagisi kulrang, ustidagisi sariq va uning <strong>eni</strong> bahoga qarab kesiladi. Masalan, <code>4.5</code> baho uchun eni <code>90%</code>.</p>\n<p><code>useState</code> importi va <code>StarInput</code> haqidagi izoh 24-darsda kerak bo'ladi, o'shanda fayl oxiriga baho tanlash komponentini qo'shamiz.</p>\n<h2>4-qadam: kitob kartochkasi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/BookCard.jsx",
     "lang": "jsx",
     "code": "// Katalogdagi bitta kitob kartochkasi\nimport { Link } from 'react-router'\n\nimport { formatPrice, formatRating } from '../utils.js'\nimport BookCover from './BookCover.jsx'\nimport { Stars } from './Stars.jsx'\n\nexport default function BookCard({ book }) {\n  return (\n    <article className=\"book-card\">\n      <Link to={`/books/${book.id}`} className=\"book-card-cover\">\n        <BookCover book={book} />\n      </Link>\n      <div className=\"book-card-body\">\n        {book.category && <span className=\"tag\">{book.category.name}</span>}\n        <Link to={`/books/${book.id}`} className=\"book-title\">{book.title}</Link>\n        <span className=\"book-author\">{book.author}</span>\n        {book.rating_count > 0 && (\n          <span className=\"card-rating\">\n            <Stars value={book.rating_avg} small /> {formatRating(book.rating_avg)}\n            <span className=\"muted\"> ({book.rating_count})</span>\n          </span>\n        )}\n        <div className=\"book-card-footer\">\n          <strong className=\"price\">{formatPrice(book.price)}</strong>\n          {book.stock === 0 && <span className=\"out-of-stock\">Tugagan</span>}\n        </div>\n      </div>\n    </article>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>Link</code></strong> — React Router havolasi. Oddiy <code>&lt;a href&gt;</code> sahifani <strong>qayta yuklaydi</strong>, <code>Link</code> esa faqat URL ni o'zgartiradi va React kerakli komponentni chizadi.</li><li>**`<code> </code>/books/${book.id}<code> </code><code>** — shablon satr (backtick): </code>/books/7`.</li><li><strong><code>export default</code></strong> va <strong><code>export function</code></strong> farqi: <code>BookCard</code> faylning \"asosiy\" eksporti, <code>import BookCard from ...</code> bilan olinadi. <code>Stars.jsx</code> da ikkita komponent bo'ladi, ular nomi bilan olinadi: <code>import { Stars } from ...</code>.</li><li>\"Savatchaga\" tugmasi 18-darsda qo'shiladi.</li></ul>\n<h2>5-qadam: menyu</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Navbar.jsx",
     "lang": "jsx",
     "code": "// Yuqori menyu (keyingi darslarda savatcha va foydalanuvchi qismi qo'shiladi)\nimport { Link, NavLink } from 'react-router'\n\nexport default function Navbar() {\n  return (\n    <header className=\"navbar\">\n      <Link to=\"/\" className=\"logo\">📚 Kitob do'koni</Link>\n\n      <nav className=\"nav-links\">\n        {/* NavLink — joriy sahifaga mos havolaga \"active\" klassini o'zi qo'yadi */}\n        <NavLink to=\"/\" end>Katalog</NavLink>\n      </nav>\n    </header>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>end</code> — havola faqat <strong>aynan</strong> <code>/</code> da faol bo'ladi. Usiz <code>/cart</code> da ham \"Katalog\" faol ko'rinardi, chunki har bir manzil <code>/</code> bilan boshlanadi.</p>\n<h2>6-qadam: katalog sahifasi</h2>\n<p>Sahifalar <code>src/pages</code> papkasida turadi. Hozircha oddiy ro'yxat yozamiz, qidiruv va filtrlar keyingi darsda qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Home.jsx",
     "lang": "jsx",
     "code": "// Katalog sahifasi (keyingi darsda: qidiruv, kategoriya, saralash, sahifalash)\nimport { useEffect, useState } from 'react'\n\nimport { api } from '../api.js'\nimport BookCard from '../components/BookCard.jsx'\n\nexport default function Home() {\n  const [data, setData] = useState(null) // { items, total, page, pages }\n  const [error, setError] = useState('')\n\n  useEffect(() => {\n    api('/books?limit=12')\n      .then(setData)\n      .catch((err) => setError(err.message))\n  }, [])\n\n  return (\n    <>\n      <section className=\"hero\">\n        <h1>Kitoblar dunyosiga xush kelibsiz</h1>\n        <p>O'zbek adabiyoti, dasturlash, tarix va boshqa yo'nalishlardagi kitoblar</p>\n      </section>\n\n      {error && <p className=\"alert alert-error\">{error}</p>}\n      {!data && !error && <p className=\"muted center\">Yuklanmoqda...</p>}\n\n      {data && (\n        <div className=\"book-grid\">\n          {data.items.map((book) => <BookCard key={book.id} book={book} />)}\n        </div>\n      )}\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>&lt;&gt; ... &lt;/&gt;</code></strong> — <strong>Fragment</strong>. Komponent bitta element qaytarishi kerak. Ortiqcha <code>&lt;div&gt;</code> qo'shmaslik uchun elementlar shunday \"bo'sh o'ram\"ga olinadi.</li><li><strong>Uch holat:</strong> yuklanmoqda (<code>data === null</code>), xato (<code>error</code>) va tayyor (<code>data</code>). Har bir sahifada shu uchalasini ko'rsatish odat.</li><li><code>.then(setData)</code> — <code>.then((page) =&gt; setData(page))</code> ning qisqa yozuvi.</li></ul>\n<h2>7-qadam: sahifalar xaritasi</h2>\n<p><code>App.jsx</code> endi kitob olmaydi. U qaysi URL da qaysi sahifa chiqishini belgilaydi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport Home from './pages/Home.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      2,
      3,
      4,
      5,
      7,
      9,
      10,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33,
      34
     ],
     "removed": 5
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>&lt;Routes&gt;</code></strong> URL ga mos keladigan <strong>birinchi</strong> <code>&lt;Route&gt;</code> ni topadi va uning <code>element</code> ini chizadi.</li><li><strong><code>path=\"*\"</code></strong> — boshqa hech biri mos kelmasa. Shuning uchun u doim oxirida turadi.</li><li><code>Navbar</code> va <code>footer</code> <code>&lt;Routes&gt;</code> dan tashqarida, ular har sahifada ko'rinadi.</li></ul>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><a href=\"http://localhost:5173\" target=\"_blank\" rel=\"noopener\">http://localhost:5173</a> — yuqorida menyu, ko'k \"hero\" blok va 12 ta kitob kartochkasi. Muqova rasmi yo'q kitoblar rangli \"muqova\" bilan chiqadi.</li><li>\"O'tkan kunlar\" kartochkasida yulduzchalar va <code>4,7 (3)</code> ko'rinadi. \"Sariq devni minib\" da qizil \"Tugagan\" yozuvi bor.</li><li>Kitob nomini bosing — manzil <code>/books/1</code> ga o'zgaradi va <strong>404</strong> chiqadi. Kitob sahifasini 19-darsda yozamiz. Sahifa qayta yuklanmaganiga e'tibor bering.</li><li><code>F12</code> → <strong>Console</strong> da qizil xato yo'q.</li></ol></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">React Developer Tools</div><p>Brauzerga <strong>React Developer Tools</strong> kengaytmasini o'rnating. <code>F12</code> da <strong>Components</strong> bo'limi paydo bo'ladi: unda komponentlar daraxtini, har birining props va state ini ko'rasiz.</p></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx  ◀ shu darsda\n│   │   │   ├── BookCover.jsx  ◀ shu darsda\n│   │   │   ├── Navbar.jsx  ◀ shu darsda\n│   │   │   └── Stars.jsx  ◀ shu darsda\n│   │   ├── pages/\n│   │   │   └── Home.jsx  ◀ shu darsda\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js  ◀ shu darsda\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/components/BookCard.jsx",
    "frontend/src/components/BookCover.jsx",
    "frontend/src/components/Navbar.jsx",
    "frontend/src/components/Stars.jsx",
    "frontend/src/pages/Home.jsx",
    "frontend/src/utils.js"
   ]
  },
  {
   "n": 17,
   "slug": "17-katalog-filtrlar",
   "title": "Katalog: qidiruv, filtr va sahifalash",
   "module": "Frontend",
   "goal": "Filtrlarni URL da saqlash, qidiruvni debounce bilan yuborish va eskirgan javoblardan himoyalanish.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>9-darsda backend ga <code>GET /api/books?q=...&amp;category_id=...&amp;sort=...&amp;page=...</code> ni yozgan edik. Endi katalogga qidiruv maydoni, kategoriya va saralash tanlovi hamda sahifalash tugmalarini qo'shamiz.</p>\n<h2>Filtrlar qayerda saqlanadi?</h2>\n<p>Filtrlarni oddiy <code>useState</code> da saqlash mumkin. Lekin unda sahifa yangilansa (<code>F5</code>) ular yo'qoladi, havolani do'stingizga yuborsangiz u boshqa natijani ko'radi, \"Orqaga\" tugmasi esa filtrni qaytarmaydi.</p>\n<p>Shuning uchun filtrlarni <strong>URL</strong> da saqlaymiz:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">http://localhost:5173/?q=python&amp;category=3&amp;sort=price_asc&amp;page=2</code></pre>\n<p>URL — \"yagona haqiqat manbai\". Komponent filtrlarni URL dan o'qiydi, foydalanuvchi filtrni o'zgartirsa, URL ni yangilaydi. Qolganini React o'zi qiladi.</p>\n<h2>Yangi <code>Home.jsx</code></h2>\n<p>Faylni to'liq almashtiring. Yashil qatorlar yangi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Home.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// Home.jsx — KATALOG: qidiruv, kategoriya, saralash, sahifalash\n// ---------------------------------------------------------------------\n// Filtrlar URL da saqlanadi:  /?q=python&category=3&sort=price_asc&page=2\n// Afzalligi: sahifani yangilasa yoki havolani boshqaga yuborsa — filtrlar\n// saqlanib qoladi, \"Orqaga\" tugmasi ham to'g'ri ishlaydi.\n// =====================================================================\nimport { useEffect, useState } from 'react'\nimport { useSearchParams } from 'react-router'\n\nimport { api } from '../api.js'\nimport BookCard from '../components/BookCard.jsx'\n\nconst SORTS = {\n  new: 'Avval yangilari',\n  title: 'Nomi bo\\'yicha (A–Z)',\n  price_asc: 'Arzonroq avval',\n  price_desc: 'Qimmatroq avval',\n  rating: 'Reyting bo\\'yicha',\n}\n\nexport default function Home() {\n  const [params, setParams] = useSearchParams()\n  const q = params.get('q') || ''\n  const category = params.get('category') || ''\n  const sort = params.get('sort') || 'new'\n  const page = Number(params.get('page')) || 1\n\n  const [search, setSearch] = useState(q) // input dagi matn (URL ga kechikib yoziladi)\n  const [categories, setCategories] = useState([])\n  const [data, setData] = useState(null) // { items, total, page, pages }\n  const [error, setError] = useState('')\n\n  // URL parametrlarini o'zgartirish. Sukut bo'yicha qiymatlar URL dan olib tashlanadi.\n  function updateParams(changes) {\n    const next = new URLSearchParams(params)\n    for (const [key, value] of Object.entries(changes)) {\n      const isDefault = value === '' || (key === 'page' && value === 1) || (key === 'sort' && value === 'new')\n      if (isDefault) next.delete(key)\n      else next.set(key, value)\n    }\n    setParams(next)\n  }\n\n  // Kategoriyalar — bir marta\n  useEffect(() => {\n    api('/categories').then(setCategories).catch(() => {})\n  }, [])\n\n  // \"Orqaga\" bosilsa, input ham URL dagi qiymatga qaytadi\n  useEffect(() => {\n    setSearch(q)\n  }, [q])\n\n  // Qidiruv: yozish to'xtagandan 400 ms keyin URL ni yangilaymiz (debounce)\n  useEffect(() => {\n    if (search.trim() === q) return\n    const timer = setTimeout(() => updateParams({ q: search.trim(), page: 1 }), 400)\n    return () => clearTimeout(timer) // yangi harf bosilsa — eski taymer bekor\n  }, [search]) // eslint-disable-line react-hooks/exhaustive-deps\n\n  // Filtrlar o'zgarganda kitoblarni serverdan olamiz\n  useEffect(() => {\n    const query = new URLSearchParams({ page, limit: 12, sort })\n    if (q) query.set('q', q)\n    if (category) query.set('category_id', category)\n\n    let ignore = false // eski so'rov javobi kechikib kelsa — e'tiborsiz qoldiramiz\n    setError('')\n    api(`/books?${query}`)\n      .then((result) => !ignore && setData(result))\n      .catch((err) => !ignore && setError(err.message))\n    return () => {\n      ignore = true\n    }\n  }, [q, category, sort, page])\n\n  return (\n    <>\n      <section className=\"hero\">\n        <h1>Kitoblar dunyosiga xush kelibsiz</h1>\n        <p>O'zbek adabiyoti, dasturlash, tarix va boshqa yo'nalishlardagi kitoblar</p>\n      </section>\n\n      <div className=\"toolbar\">\n        <input\n          type=\"search\"\n          placeholder=\"🔍 Kitob nomi yoki muallif...\"\n          value={search}\n          onChange={(e) => setSearch(e.target.value)}\n        />\n        <select value={category} onChange={(e) => updateParams({ category: e.target.value, page: 1 })}>\n          <option value=\"\">Barcha kategoriyalar</option>\n          {categories.map((c) => (\n            <option key={c.id} value={c.id}>{c.name} ({c.book_count})</option>\n          ))}\n        </select>\n        <select value={sort} onChange={(e) => updateParams({ sort: e.target.value, page: 1 })}>\n          {Object.entries(SORTS).map(([value, label]) => (\n            <option key={value} value={value}>{label}</option>\n          ))}\n        </select>\n      </div>\n\n      {error && <p className=\"alert alert-error\">{error}</p>}\n      {!data && !error && <p className=\"muted center\">Yuklanmoqda...</p>}\n\n      {data && (\n        <>\n          <p className=\"muted\">Topildi: {data.total} ta kitob</p>\n          {data.items.length === 0 ? (\n            <div className=\"card center\">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</div>\n          ) : (\n            <div className=\"book-grid\">\n              {data.items.map((book) => <BookCard key={book.id} book={book} />)}\n            </div>\n          )}\n\n          {data.pages > 1 && (\n            <div className=\"pagination\">\n              <button type=\"button\" className=\"btn btn-light\" disabled={page <= 1} onClick={() => updateParams({ page: page - 1 })}>\n                ← Oldingi\n              </button>\n              <span>{page} / {data.pages}</span>\n              <button type=\"button\" className=\"btn btn-light\" disabled={page >= data.pages} onClick={() => updateParams({ page: page + 1 })}>\n                Keyingi →\n              </button>\n            </div>\n          )}\n        </>\n      )}\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      9,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      34,
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      42,
      43,
      44,
      45,
      47,
      49,
      50,
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100,
      101,
      102,
      103,
      104,
      109,
      110,
      111,
      112,
      113,
      114,
      115,
      116,
      117,
      118,
      119,
      120,
      121,
      122,
      123,
      124,
      125,
      126,
      127,
      128,
      129,
      130
     ],
     "removed": 2
    },
    {
     "type": "html",
     "html": "<p>Endi qismlarini ko'rib chiqamiz.</p>\n<h3><code>useSearchParams</code> — URL parametrlari</h3>\n<pre class=\"snippet\"><code data-lang=\"jsx\">const [params, setParams] = useSearchParams()\nconst q = params.get('q') || ''\nconst page = Number(params.get('page')) || 1</code></pre>\n<p><code>useState</code> ga o'xshaydi, faqat qiymat URL da turadi. <code>params.get('q')</code> parametr bo'lmasa <code>null</code> qaytaradi, shuning uchun <code>|| ''</code> bilan standart qiymat beramiz. URL da hamma narsa matn, shuning uchun <code>page</code> <code>Number(...)</code> bilan raqamga aylantiriladi.</p>\n<p><strong><code>updateParams({ category: '3', page: 1 })</code></strong> — bir nechta parametrni birdan o'zgartiradi. Standart qiymatlar (<code>page=1</code>, <code>sort=new</code>, bo'sh qidiruv) URL dan olib tashlanadi, shunda manzil qisqa va chiroyli qoladi. Filtr o'zgarganda <code>page: 1</code> ham beriladi: 3-sahifada turib kategoriyani almashtirsangiz, yangi ro'yxat boshidan ko'rsatiladi.</p>\n<h3>Debounce — har harfda so'rov yubormaslik</h3>\n<p>\"python\" so'zini yozganda 6 ta harf bosiladi. Har harfda serverga so'rov ketsa, 6 ta keraksiz so'rov bo'ladi. Shuning uchun:</p>\n<ol><li>Input dagi matn alohida <code>search</code> state da turadi va darhol yangilanadi.</li><li><code>useEffect</code> 400 ms ga <strong>taymer</strong> qo'yadi.</li><li>Shu orada yangi harf bosilsa, <strong>tozalash funksiyasi</strong> (<code>return () =&gt; clearTimeout(timer)</code>) eski taymerni bekor qiladi.</li><li>Yozish to'xtagandan 400 ms o'tgach, URL yangilanadi va so'rov ketadi.</li></ol>\n<p>Bu usul <strong>debounce</strong> deyiladi. <code>useEffect</code> dan qaytarilgan funksiya effekt qayta ishlashidan oldin yoki komponent yo'qolganda chaqiriladi.</p>\n<h3>Kitoblarni olish va \"eskirgan javob\" muammosi</h3>\n<pre class=\"snippet\"><code data-lang=\"jsx\">useEffect(() =&gt; { ... }, [q, category, sort, page])</code></pre>\n<p>Massivdagi qiymatlardan biri o'zgarsa, effekt qaytadan ishlaydi va yangi so'rov ketadi. Lekin tarmoq javoblari har doim <strong>yuborilgan tartibda</strong> kelmaydi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">1. \"py\" so'rovi ketdi ............................ (sekin) javob 3-bo'lib keldi\n2. \"python\" so'rovi ketdi ...... javob 2-bo'lib keldi</code></pre>\n<p>Oxirida ekranda \"py\" natijasi qolib ketardi. <strong><code>let ignore = false</code></strong> shuni hal qiladi: yangi so'rov ketishidan oldin tozalash funksiyasi eskisiga <code>ignore = true</code> qo'yadi va uning javobi e'tiborsiz qoldiriladi.</p>\n<h3>Kategoriyalar va saralash</h3>\n<ul><li>Kategoriyalar ro'yxati bir marta olinadi (<code>[]</code>). <code>book_count</code> 8-darsda backend da hisoblangan edi.</li><li><strong><code>Object.entries(SORTS)</code></strong> — obyektni <code>[[\"new\", \"Avval yangilari\"], ...]</code> juftliklariga aylantiradi va <code>map</code> bilan <code>&lt;option&gt;</code> lar yasaladi.</li><li><code>select</code> ning <code>value</code> si URL dan keladi. Bunday input <strong>boshqariladigan</strong> (controlled) deyiladi: uning qiymatini React belgilaydi.</li></ul>\n<h3>Sahifalash</h3>\n<p><code>data.pages &gt; 1</code> bo'lsagina tugmalar chiqadi. Birinchi sahifada \"Oldingi\", oxirgisida \"Keyingi\" tugmasi <code>disabled</code>.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Qidiruvga <code>qodiriy</code> deb yozing. Yozish to'xtagach URL <code>/?q=qodiriy</code> ga o'zgaradi va 2 ta kitob qoladi. <code>F12</code> → <strong>Network</strong> da har harf uchun emas, faqat bitta so'rov ketganini ko'ring.</li><li>Kategoriyadan \"Dasturlash (3)\" ni tanlang. URL ga <code>category=...</code> qo'shiladi.</li><li>Saralashdan \"Arzonroq avval\" ni tanlang. Birinchi kitob — eng arzoni.</li><li><code>F5</code> bosing — filtrlar saqlanib qoladi. Brauzerning <strong>Orqaga</strong> tugmasi oldingi filtrga qaytaradi.</li><li><code>zzzz</code> deb qidiring — \"Hech narsa topilmadi\" chiqadi.</li></ol></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Sahifalashni ko'rish</div><p>Bazada 12 ta kitob bor, sahifada ham 12 ta ko'rsatiladi, shuning uchun sahifalash tugmalari hozir chiqmaydi. Ko'rish uchun <code>limit: 12</code> ni vaqtincha <code>limit: 4</code> qiling: 3 ta sahifa bo'ladi. Keyin qaytaring. 26-darsda admin paneldan yangi kitoblar qo'shganingizda ham ko'rinadi.</p></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── pages/\n│   │   │   └── Home.jsx  ◀ shu darsda\n│   │   ├── api.js\n│   │   ├── App.jsx\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/pages/Home.jsx"
   ]
  },
  {
   "n": 18,
   "slug": "18-savatcha-context",
   "title": "Savatcha va xabarlar: Context",
   "module": "Frontend",
   "goal": "Ilova bo'ylab umumiy holatni Context bilan tarqatish, savatchani localStorage da saqlash va qisqa xabarlar (toast) chiqarish.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Savatcha bir nechta joyda kerak: kartochkadagi \"Savatchaga\" tugmasi unga kitob qo'shadi, menyudagi belgi kitoblar sonini ko'rsatadi, savatcha sahifasi esa ro'yxatni chiqaradi. Bu komponentlar daraxtning turli shoxlarida joylashgan.</p>\n<p>Ma'lumotni props orqali har bir qavatdan pastga uzatish noqulay (\"prop drilling\"). <strong>Context</strong> bu muammoni hal qiladi: umumiy holat daraxtning tepasida (<strong>Provider</strong>) turadi va istalgan komponent uni to'g'ridan-to'g'ri oladi.</p>\n<pre class=\"snippet\"><code data-lang=\"text\">&lt;CartProvider&gt;            ← savatcha shu yerda saqlanadi\n  &lt;App&gt;\n    &lt;Navbar /&gt;            ← useCart() → count\n    &lt;Home&gt;\n      &lt;BookCard /&gt;        ← useCart() → add</code></pre>\n<h2>1-qadam: qisqa xabarlar (toast)</h2>\n<p>Avval kichikroq Context — ekran burchagida 3,5 soniya turadigan xabarlar:</p>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "New-Item -ItemType Directory -Force src\\context"
    },
    {
     "type": "code",
     "path": "frontend/src/context/ToastContext.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// ToastContext — ekranning burchagida chiqadigan qisqa xabarlar\n//   const toast = useToast()\n//   toast(\"Savatchaga qo'shildi\")          // yashil\n//   toast(\"Serverga ulanib bo'lmadi\", 'error')  // qizil\n// =====================================================================\nimport { createContext, useCallback, useContext, useState } from 'react'\n\nconst ToastContext = createContext(null)\n\nexport function ToastProvider({ children }) {\n  const [toasts, setToasts] = useState([])\n\n  // useCallback — funksiya har renderda qayta yaratilmasin (useEffect larda xavfsiz ishlatish uchun)\n  const show = useCallback((text, type = 'success') => {\n    const id = Date.now() + Math.random()\n    setToasts((list) => [...list, { id, text, type }])\n    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3500)\n  }, [])\n\n  return (\n    <ToastContext.Provider value={show}>\n      {children}\n      <div className=\"toasts\" role=\"status\">\n        {toasts.map((t) => (\n          <div key={t.id} className={`toast ${t.type}`}>{t.text}</div>\n        ))}\n      </div>\n    </ToastContext.Provider>\n  )\n}\n\nexport const useToast = () => useContext(ToastContext)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Har bir Context faylida uchta qism bor:</p>\n<ol><li><strong><code>createContext(null)</code></strong> — \"quti\" yaratiladi.</li><li><strong><code>ToastProvider</code></strong> — qutiga qiymat (<code>show</code> funksiyasi) soladi va <code>children</code> ni (ichidagi hamma narsani) chizadi. Xabarlar ro'yxati ham shu yerda chiziladi.</li><li><strong><code>useToast()</code></strong> — qutidan qiymatni oladigan qisqa funksiya (custom hook).</li></ol>\n<ul><li><strong><code>setToasts((list) =&gt; [...list, yangi])</code></strong> — <strong>funksional yangilash</strong>. Yangi qiymat eskisiga bog'liq bo'lsa, doim shunday yozing. 3,5 soniyadan keyin ishlaydigan <code>setTimeout</code> ham eski ro'yxat bilan emas, <strong>joriy</strong> ro'yxat bilan ishlaydi.</li><li><strong><code>useCallback</code></strong> — <code>show</code> funksiyasi har renderda qayta yaratilmaydi. Bu 26-darsda kerak bo'ladi: u yerda <code>toast</code> <code>useEffect</code> ning bog'liqliklari ro'yxatida turadi.</li></ul>\n<h2>2-qadam: savatcha</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/context/CartContext.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// CartContext — SAVATCHA\n// ---------------------------------------------------------------------\n// Savatcha faqat brauzerda (localStorage) saqlanadi — login talab qilmaydi.\n// Bazaga faqat \"Buyurtma berish\" bosilganda yoziladi (POST /api/orders).\n//\n//   const { items, add, setQuantity, remove, clear, count, total } = useCart()\n// =====================================================================\nimport { createContext, useContext, useEffect, useState } from 'react'\n\nconst CartContext = createContext(null)\nconst CART_KEY = 'cart'\n\nfunction loadCart() {\n  try {\n    return JSON.parse(localStorage.getItem(CART_KEY)) || []\n  } catch {\n    return [] // localStorage da buzuq ma'lumot bo'lsa\n  }\n}\n\nexport function CartProvider({ children }) {\n  // useState(loadCart) — funksiya faqat BIRINCHI renderda chaqiriladi\n  const [items, setItems] = useState(loadCart)\n\n  // items o'zgargan har safar — localStorage ga yozamiz\n  useEffect(() => {\n    localStorage.setItem(CART_KEY, JSON.stringify(items))\n  }, [items])\n\n  function add(book, quantity = 1) {\n    setItems((list) => {\n      const existing = list.find((item) => item.id === book.id)\n      const { id, title, author, price, cover_url, stock } = book\n      if (existing) {\n        // Ombordagidan ko'p qo'shib bo'lmaydi. Kitob sahifasidagi ma'lumot yangiroq —\n        // narx va qoldiqni ham yangilab qo'yamiz.\n        const qty = Math.min(existing.quantity + quantity, stock)\n        return list.map((item) => (item.id === id ? { ...item, title, author, price, cover_url, stock, quantity: qty } : item))\n      }\n      return [...list, { id, title, author, price, cover_url, stock, quantity: Math.min(quantity, stock) }]\n    })\n  }\n\n  function setQuantity(id, quantity) {\n    setItems((list) =>\n      list.map((item) =>\n        item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item,\n      ),\n    )\n  }\n\n  function remove(id) {\n    setItems((list) => list.filter((item) => item.id !== id))\n  }\n\n  function clear() {\n    setItems([])\n  }\n\n  // Hosila (derived) qiymatlar — alohida state shart emas, har renderda hisoblanadi\n  const count = items.reduce((sum, item) => sum + item.quantity, 0)\n  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)\n\n  return (\n    <CartContext.Provider value={{ items, add, setQuantity, remove, clear, count, total }}>\n      {children}\n    </CartContext.Provider>\n  )\n}\n\nexport const useCart = () => useContext(CartContext)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong>localStorage</strong> — brauzerdagi kichik \"kalit → matn\" ombori. Sahifa yopilsa ham saqlanib qoladi. Unga faqat matn yoziladi, shuning uchun massiv <code>JSON.stringify</code> bilan matnga aylantiriladi va <code>JSON.parse</code> bilan qaytariladi.</li><li><strong><code>useState(loadCart)</code></strong> — <code>useState(loadCart())</code> emas! Funksiyaning <strong>o'zi</strong> berilsa, React uni faqat birinchi renderda chaqiradi. Qavs bilan yozilsa, localStorage har renderda o'qilardi.</li><li><strong><code>useEffect(..., [items])</code></strong> — savatcha o'zgargan har safar u localStorage ga yoziladi.</li><li><strong>O'zgarmaslik (immutability):</strong> <code>list.push(...)</code> emas, <code>[...list, yangi]</code>; <code>item.quantity = 5</code> emas, <code>{ ...item, quantity: 5 }</code>. React o'zgarishni <strong>yangi obyekt</strong> kelganidan biladi. Eski massivni o'zgartirsangiz, ekran yangilanmaydi.</li><li>Kitobning faqat kerakli maydonlari saqlanadi: tavsif, kategoriya va boshqalar savatchada kerak emas.</li><li><strong><code>count</code> va <code>total</code></strong> — state emas, <code>items</code> dan har renderda hisoblanadi. Bir xil ma'lumotni ikki joyda saqlash xatoga olib keladi: biri yangilanib, ikkinchisi unutilib qolishi mumkin.</li></ul>\n<h2>3-qadam: provider larni ulash</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/main.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// main.jsx — React ILOVANING KIRISH NUQTASI\n// ---------------------------------------------------------------------\n// Provider lar — ilova bo'ylab umumiy \"holat\" (state) tarqatuvchilar.\n// Ular bir-birining ichiga o'raladi, eng ichkarida — App.\n//   BrowserRouter  -> sahifalar (URL) orasida o'tish\n//   ToastProvider  -> qisqa xabarlar (\"Savatchaga qo'shildi\")\n//   CartProvider   -> savatcha\n// =====================================================================\nimport { StrictMode } from 'react'\nimport { createRoot } from 'react-dom/client'\nimport { BrowserRouter } from 'react-router'\n\nimport App from './App.jsx'\nimport { CartProvider } from './context/CartContext.jsx'\nimport { ToastProvider } from './context/ToastContext.jsx'\nimport './index.css'\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <BrowserRouter>\n      <ToastProvider>\n        <CartProvider>\n          <App />\n        </CartProvider>\n      </ToastProvider>\n    </BrowserRouter>\n  </StrictMode>,\n)",
     "mode": "replace",
     "hl": [
      4,
      5,
      6,
      7,
      8,
      15,
      16,
      22,
      23,
      24,
      25,
      26
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>useCart()</code> faqat <code>CartProvider</code> <strong>ichidagi</strong> komponentlarda ishlaydi. Tashqarida u <code>null</code> qaytaradi va <code>const { add } = useCart()</code> xato beradi.</p>\n<h2>4-qadam: \"Savatchaga\" tugmasi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/BookCard.jsx",
     "lang": "jsx",
     "code": "// Katalogdagi bitta kitob kartochkasi\nimport { Link } from 'react-router'\n\nimport { useCart } from '../context/CartContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatPrice, formatRating } from '../utils.js'\nimport BookCover from './BookCover.jsx'\nimport { Stars } from './Stars.jsx'\n\nexport default function BookCard({ book }) {\n  const { add } = useCart()\n  const toast = useToast()\n\n  function handleAdd() {\n    add(book, 1)\n    toast(`\"${book.title}\" savatchaga qo'shildi`)\n  }\n\n  return (\n    <article className=\"book-card\">\n      <Link to={`/books/${book.id}`} className=\"book-card-cover\">\n        <BookCover book={book} />\n      </Link>\n      <div className=\"book-card-body\">\n        {book.category && <span className=\"tag\">{book.category.name}</span>}\n        <Link to={`/books/${book.id}`} className=\"book-title\">{book.title}</Link>\n        <span className=\"book-author\">{book.author}</span>\n        {book.rating_count > 0 && (\n          <span className=\"card-rating\">\n            <Stars value={book.rating_avg} small /> {formatRating(book.rating_avg)}\n            <span className=\"muted\"> ({book.rating_count})</span>\n          </span>\n        )}\n        <div className=\"book-card-footer\">\n          <strong className=\"price\">{formatPrice(book.price)}</strong>\n          {book.stock > 0 ? (\n            <button type=\"button\" className=\"btn btn-primary btn-sm\" onClick={handleAdd}>\n              Savatchaga\n            </button>\n          ) : (\n            <span className=\"out-of-stock\">Tugagan</span>\n          )}\n        </div>\n      </div>\n    </article>\n  )\n}",
     "mode": "replace",
     "hl": [
      4,
      5,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      36,
      37,
      38,
      39,
      40,
      41,
      42
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>onClick={handleAdd}</code> — funksiyaning <strong>o'zi</strong> beriladi. <code>onClick={handleAdd()}</code> deb yozsangiz, funksiya bosilganda emas, chizish paytida darhol chaqirilardi.</p>\n<h2>5-qadam: menyudagi belgi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Navbar.jsx",
     "lang": "jsx",
     "code": "// Yuqori menyu (keyingi darslarda savatcha va foydalanuvchi qismi qo'shiladi)\nimport { Link, NavLink } from 'react-router'\n\nimport { useCart } from '../context/CartContext.jsx'\n\nexport default function Navbar() {\n  const { count } = useCart()\n\n  return (\n    <header className=\"navbar\">\n      <Link to=\"/\" className=\"logo\">📚 Kitob do'koni</Link>\n\n      <nav className=\"nav-links\">\n        {/* NavLink — joriy sahifaga mos havolaga \"active\" klassini o'zi qo'yadi */}\n        <NavLink to=\"/\" end>Katalog</NavLink>\n        <NavLink to=\"/cart\">\n          Savatcha {count > 0 && <span className=\"badge\">{count}</span>}\n        </NavLink>\n      </nav>\n    </header>\n  )\n}",
     "mode": "replace",
     "hl": [
      4,
      5,
      7,
      8,
      16,
      17,
      18
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Kitob kartochkasida <strong>Savatchaga</strong> ni bosing. Pastki o'ng burchakda to'q rangli xabar chiqadi va 3,5 soniyadan keyin yo'qoladi. Menyudagi \"Savatcha\" yonida <code>1</code> belgisi paydo bo'ladi.</li><li>Shu kitobni yana bir necha marta qo'shing — son oshadi. \"Kecha va kunduz\" (omborda 2 ta) ni 5 marta bossangiz ham son 2 dan oshmaydi.</li><li><code>F5</code> bosing — belgi saqlanib qoladi.</li><li><code>F12</code> → <strong>Application</strong> → <strong>Local Storage</strong> → <code>http://localhost:5173</code> → <code>cart</code> kalitida savatcha JSON ko'rinishida turibdi.</li><li>\"Savatcha\" havolasi hozircha 404 ga olib boradi. Savatcha sahifasini 21-darsda yozamiz.</li></ol></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Savatchani tozalash</div><p>Sinov paytida savatchani tozalash uchun <strong>Console</strong> da <code>localStorage.removeItem('cart')</code> ni bajaring va sahifani yangilang.</p></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx  ◀ shu darsda\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Navbar.jsx  ◀ shu darsda\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── CartContext.jsx  ◀ shu darsda\n│   │   │   └── ToastContext.jsx  ◀ shu darsda\n│   │   ├── pages/\n│   │   │   └── Home.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx\n│   │   ├── index.css\n│   │   ├── main.jsx  ◀ shu darsda\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/components/BookCard.jsx",
    "frontend/src/components/Navbar.jsx",
    "frontend/src/context/CartContext.jsx",
    "frontend/src/context/ToastContext.jsx",
    "frontend/src/main.jsx"
   ]
  },
  {
   "n": 19,
   "slug": "19-kitob-sahifasi",
   "title": "Kitob sahifasi: URL dagi parametr",
   "module": "Frontend",
   "goal": "/books/:id sahifasini yasash, URL dan id ni olish va kerakli sonda savatchaga qo'shish.",
   "time": "30 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Kartochkadagi kitob nomi <code>/books/7</code> ga olib boradi. Endi shu manzil uchun sahifa yozamiz. Bitta komponent <strong>hamma</strong> kitoblar uchun ishlaydi, faqat URL dagi raqam o'zgaradi.</p>\n<h2>1-qadam: sahifa</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/BookDetail.jsx",
     "lang": "jsx",
     "code": "// Bitta kitob sahifasi:  /books/5  (ma'lumot, savatchaga qo'shish)\nimport { useEffect, useState } from 'react'\nimport { Link, useParams } from 'react-router'\n\nimport { api } from '../api.js'\nimport BookCover from '../components/BookCover.jsx'\nimport { Stars } from '../components/Stars.jsx'\nimport { useCart } from '../context/CartContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatPrice, formatRating } from '../utils.js'\n\nexport default function BookDetail() {\n  const { id } = useParams() // URL dagi :id qismi\n  const { add, items } = useCart()\n  const toast = useToast()\n\n  const [book, setBook] = useState(null)\n  const [error, setError] = useState('')\n  const [quantity, setQuantity] = useState(1)\n\n  const loadBook = () => api(`/books/${id}`).then(setBook).catch((err) => setError(err.message))\n\n  useEffect(() => {\n    setBook(null)\n    setError('')\n    loadBook()\n  }, [id])\n\n  if (error) {\n    return (\n      <div className=\"card center\">\n        <h2>{error}</h2>\n        <Link to=\"/\">Katalogga qaytish</Link>\n      </div>\n    )\n  }\n  if (!book) return <p className=\"muted center\">Yuklanmoqda...</p>\n\n  const inCart = items.find((item) => item.id === book.id)?.quantity || 0\n  const canAdd = book.stock - inCart // savatchadagini hisobga olib, yana nechta qo'shsa bo'ladi\n\n  function handleAdd() {\n    add(book, quantity)\n    toast(`\"${book.title}\" (${quantity} dona) savatchaga qo'shildi`)\n    setQuantity(1)\n  }\n\n  return (\n    <>\n      <Link to=\"/\" className=\"back-link\">← Katalog</Link>\n      <div className=\"card book-detail\">\n        <BookCover book={book} size=\"lg\" />\n        <div className=\"book-info\">\n          {book.category && <span className=\"tag\">{book.category.name}</span>}\n          <h1>{book.title}</h1>\n          <p className=\"book-author\">{book.author}</p>\n          {book.rating_count > 0 ? (\n            <a href=\"#reviews\" className=\"rating-summary\">\n              <Stars value={book.rating_avg} /> <strong>{formatRating(book.rating_avg)}</strong>\n              <span className=\"muted\"> · {book.rating_count} ta sharh</span>\n            </a>\n          ) : (\n            <p className=\"muted small\">Hali baho qo'yilmagan</p>\n          )}\n          <p className=\"price price-lg\">{formatPrice(book.price)}</p>\n          <p className={book.stock > 0 ? 'in-stock' : 'out-of-stock'}>\n            {book.stock > 0 ? `Omborda: ${book.stock} dona` : 'Hozircha tugagan'}\n          </p>\n\n          {canAdd > 0 ? (\n            <div className=\"add-row\">\n              <input\n                type=\"number\"\n                min=\"1\"\n                max={canAdd}\n                value={quantity}\n                onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, canAdd)))}\n              />\n              <button type=\"button\" className=\"btn btn-primary\" onClick={handleAdd}>Savatchaga qo'shish</button>\n            </div>\n          ) : (\n            book.stock > 0 && <p className=\"muted\">Ombordagi hamma nusxa savatchangizda.</p>\n          )}\n          {inCart > 0 && <p><Link to=\"/cart\">Savatchada: {inCart} dona → savatchaga o'tish</Link></p>}\n\n          {book.description && (\n            <>\n              <h3>Tavsif</h3>\n              <p className=\"description\">{book.description}</p>\n            </>\n          )}\n        </div>\n      </div>\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Yangi narsalar:</p>\n<ul><li><strong><code>useParams()</code></strong> — marshrutdagi <code>:id</code> o'rnidagi qiymat. <code>/books/7</code> da <code>id === \"7\"</code> (matn).</li><li><strong><code>useEffect(..., [id])</code></strong> — sahifa ochiq turganda boshqa kitobga o'tilsa (masalan, <code>/books/7</code> → <code>/books/8</code>), React komponentni qayta yaratmaydi, faqat <code>id</code> o'zgaradi. Bog'liqlik <code>[id]</code> tufayli yangi kitob yuklanadi. Avval <code>setBook(null)</code> qilinadi, aks holda bir lahza eski kitob ko'rinib turardi.</li><li><strong>Erta qaytish (early return):</strong> <code>if (error) return ...</code>, <code>if (!book) return ...</code>. Pastdagi kodda <code>book</code> aniq bor, shuning uchun <code>book.title</code> xato bermaydi.</li><li><strong><code>?.</code> (optional chaining)</strong> — <code>items.find(...)</code> hech narsa topmasa <code>undefined</code> qaytaradi. <code>undefined.quantity</code> xato berardi, <code>?.quantity</code> esa <code>undefined</code> qaytaradi va <code>|| 0</code> uni <code>0</code> ga aylantiradi.</li><li><strong><code>canAdd</code></strong> — omborda 5 ta bo'lsa va savatchada 3 ta tursa, yana faqat 2 ta qo'shish mumkin. Input ning <code>max</code> qiymati va <code>onChange</code> dagi <code>Math.min</code> shuni ta'minlaydi.</li><li><strong><code>loadBook</code></strong> alohida funksiya qilib yozilgan: 24-darsda sharh qo'shilganda kitobni (o'rtacha bahosini) qayta yuklash uchun kerak bo'ladi.</li><li><code>href=\"#reviews\"</code> havolasi sahifadagi sharhlar bo'limiga olib boradi. Bo'limni 24-darsda qo'shamiz.</li></ul>\n<h2>2-qadam: marshrut</h2>\n<p><code>App.jsx</code> ga import va bitta <code>Route</code> qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Home from './pages/Home.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      10,
      21
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>:id</code> — marshrutning o'zgaruvchi qismi. Backend dagi <code>/api/books/{book_id}</code> ga o'xshaydi.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Katalogda \"O'tkan kunlar\" ni bosing. Katta muqova, yulduzchalar, narx, \"Omborda: 12 dona\" va tavsif chiqadi.</li><li>Sonni <code>3</code> qilib <strong>Savatchaga qo'shish</strong> ni bosing. Xabar chiqadi, menyudagi belgi 3 ga oshadi va \"Savatchada: 3 dona\" havolasi paydo bo'ladi. Input ning eng katta qiymati endi <code>9</code>.</li><li>\"Sariq devni minib\" sahifasida \"Hozircha tugagan\" yozuvi chiqadi va qo'shish tugmasi yo'q.</li><li><a href=\"http://localhost:5173/books/999\" target=\"_blank\" rel=\"noopener\">/books/999</a> — backend ning \"Kitob topilmadi\" xabari va \"Katalogga qaytish\" havolasi chiqadi.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx  ◀ shu darsda\n│   │   │   └── Home.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/pages/BookDetail.jsx"
   ]
  },
  {
   "n": 20,
   "slug": "20-kirish-frontend",
   "title": "Kirish va ro'yxatdan o'tish: AuthContext",
   "module": "Frontend",
   "goal": "Foydalanuvchini Context da saqlash, tokenni localStorage ga yozish, kirish va ro'yxatdan o'tish formalarini server xatolari bilan yasash.",
   "time": "50 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>5–6-darslarda backend token beradigan va uni tekshiradigan bo'ldi. Endi frontend tomonini yozamiz:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">1. Login formasi  ──POST /api/auth/login──►  { access_token, user }\n2. Token → localStorage,  user → AuthContext\n3. Keyingi so'rovlar: api.js tokenni \"Authorization: Bearer ...\" sarlavhasiga qo'shadi\n4. F5 bosilsa: localStorage da token bor → GET /api/auth/me → user qayta tiklanadi</code></pre>\n<h2>1-qadam: AuthContext</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/context/AuthContext.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// AuthContext — KIM TIZIMGA KIRGAN?\n// ---------------------------------------------------------------------\n// Istalgan komponentda:\n//   const { user, login, register, logout, updateProfile, changePassword, logoutOthers, loading } = useAuth()\n//   user === null          -> mehmon\n//   user.is_admin === true -> admin panel ochiq\n//\n// Token localStorage da saqlanadi: sahifa yangilansa ham tizimda qolamiz.\n// Sahifa ochilganda token hali ishlayaptimi — GET /api/auth/me bilan tekshiriladi.\n// =====================================================================\nimport { createContext, useContext, useEffect, useState } from 'react'\n\nimport { api, TOKEN_KEY } from '../api.js'\n\nconst AuthContext = createContext(null)\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null)\n  // loading — token tekshirilayotgan payt (bu paytda \"kirish\" sahifasiga otib yubormaslik uchun)\n  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)))\n\n  // 1) Sahifa birinchi ochilganda\n  useEffect(() => {\n    if (!localStorage.getItem(TOKEN_KEY)) return\n    api('/auth/me')\n      .then(setUser)\n      .catch(() => localStorage.removeItem(TOKEN_KEY))\n      .finally(() => setLoading(false))\n  }, [])\n\n  // 2) Istalgan so'rov 401 qaytarsa (api.js signal beradi) — chiqib ketamiz\n  useEffect(() => {\n    const onUnauthorized = () => {\n      localStorage.removeItem(TOKEN_KEY)\n      setUser(null)\n    }\n    window.addEventListener('auth:unauthorized', onUnauthorized)\n    return () => window.removeEventListener('auth:unauthorized', onUnauthorized)\n  }, [])\n\n  function saveSession(data) {\n    localStorage.setItem(TOKEN_KEY, data.access_token)\n    setUser(data.user)\n    return data.user\n  }\n\n  async function login(email, password) {\n    return saveSession(await api('/auth/login', { method: 'POST', body: { email, password } }))\n  }\n\n  async function register(fields) {\n    return saveSession(await api('/auth/register', { method: 'POST', body: fields }))\n  }\n\n  // JWT serverda saqlanmaydi — chiqish uchun tokenni o'chirish kifoya\n  function logout() {\n    localStorage.removeItem(TOKEN_KEY)\n    setUser(null)\n  }\n\n  // Ism o'zgarsa — navbar dagi ism ham darhol yangilanishi uchun user ni almashtiramiz\n  async function updateProfile(fields) {\n    const updated = await api('/auth/me', { method: 'PUT', body: fields })\n    setUser(updated)\n    return updated\n  }\n\n  // Parol o'zgarsa, server eski tokenlarning HAMMASINI (shu qurilmadagisini ham)\n  // bekor qiladi va yangi token qaytaradi — uni saqlab qo'yamiz\n  async function changePassword(current_password, new_password) {\n    return saveSession(await api('/auth/me/password', { method: 'PUT', body: { current_password, new_password } }))\n  }\n\n  // Boshqa qurilmalardan chiqish: server barcha eski tokenlarni bekor qiladi\n  // (token_version +1) va shu qurilma uchun yangi token qaytaradi\n  async function logoutOthers() {\n    return saveSession(await api('/auth/logout-others', { method: 'POST' }))\n  }\n\n  return (\n    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, changePassword, logoutOthers }}>\n      {children}\n    </AuthContext.Provider>\n  )\n}\n\nexport const useAuth = () => useContext(AuthContext)",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>loading</code></strong> — token bor bo'lsa, <code>/auth/me</code> javobi kelguncha <code>true</code>. Bu muhim: sahifa yangilanganda bir lahza <code>user === null</code> bo'ladi. <code>loading</code> bo'lmasa, himoyalangan sahifa foydalanuvchini \"kirmagan\" deb login sahifasiga otib yuborardi (22-dars).</li><li><strong>Birinchi <code>useEffect</code></strong> — sahifa ochilganda token hali yaroqlimi, tekshiradi. Yaroqsiz bo'lsa (muddati o'tgan, parol o'zgargan), tokenni o'chiradi.</li><li><strong>Ikkinchi <code>useEffect</code></strong> — <code>api.js</code> yuboradigan <code>auth:unauthorized</code> signalini eshitadi. Istalgan so'rov 401 qaytarsa, foydalanuvchi \"chiqariladi\". Tozalash funksiyasi (<code>removeEventListener</code>) komponent yo'qolganda eshitishni to'xtatadi.</li><li><strong><code>saveSession</code></strong> — login, ro'yxatdan o'tish va parol o'zgarishi bir xil javob qaytaradi (<code>TokenOut</code>, 5-dars). Shuning uchun ularni bitta funksiya saqlaydi.</li><li><strong><code>logout</code></strong> — JWT serverda saqlanmaydi, shuning uchun chiqish uchun brauzerdan o'chirish kifoya.</li><li><code>updateProfile</code>, <code>changePassword</code>, <code>logoutOthers</code> profil sahifasida (23-dars) ishlatiladi.</li></ul>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Token localStorage da: xavfsizmi?</div><p>localStorage dagi tokenni sahifadagi istalgan JavaScript o'qiy oladi. Saytga begona skript kiritilsa (XSS), token o'g'irlanishi mumkin. React matnni avtomatik \"zararsizlantiradi\" (<code>{book.title}</code> ichidagi <code>&lt;script&gt;</code> oddiy matn bo'lib chiqadi), bu xavfni ancha kamaytiradi. Katta loyihalarda token ko'pincha <code>HttpOnly</code> cookie da saqlanadi. O'quv loyihasi uchun localStorage tushunarliroq.</p></div>\n<h2>2-qadam: forma maydoni</h2>\n<p>Har bir formada \"sarlavha + input + xato matni\" takrorlanadi. Uni kichik komponentga chiqaramiz:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Field.jsx",
     "lang": "jsx",
     "code": "// Forma maydoni: sarlavha + input + xato matni (backend qaytargan fields[...] dan)\nexport default function Field({ label, error, children }) {\n  return (\n    <label className={`field ${error ? 'has-error' : ''}`}>\n      <span className=\"field-label\">{label}</span>\n      {children}\n      {error && <small className=\"field-error\">{error}</small>}\n    </label>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><strong><code>children</code></strong> — komponent tegi ichiga yozilgan narsa:</p>\n<pre class=\"snippet\"><code data-lang=\"jsx\">&lt;Field label=\"Email\" error={errors.email}&gt;\n  &lt;input name=\"email\" /&gt;          ← bu children\n&lt;/Field&gt;</code></pre>\n<p><code>&lt;label&gt;</code> ichidagi input ga sarlavha bosilganda kursor o'zi o'tadi.</p>\n<h2>3-qadam: kirish sahifasi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Login.jsx",
     "lang": "jsx",
     "code": "// Kirish sahifasi:  /login?next=/cart  (kirgandan keyin next ga qaytadi)\nimport { useState } from 'react'\nimport { Link, Navigate, useNavigate, useSearchParams } from 'react-router'\n\nimport Field from '../components/Field.jsx'\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\n\nexport default function Login() {\n  const { user, login } = useAuth()\n  const toast = useToast()\n  const navigate = useNavigate()\n  const [params] = useSearchParams()\n  const next = params.get('next') || '/'\n\n  const [form, setForm] = useState({ email: '', password: '' })\n  const [errors, setErrors] = useState({})\n  const [sending, setSending] = useState(false)\n\n  if (user) return <Navigate to={next} replace /> // allaqachon kirgan bo'lsa\n\n  // Bitta funksiya hamma input lar uchun: name atributi bo'yicha\n  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n    setErrors({})\n    setSending(true)\n    try {\n      const loggedIn = await login(form.email, form.password)\n      toast(`Xush kelibsiz, ${loggedIn.full_name}!`)\n      navigate(next)\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSending(false)\n    }\n  }\n\n  return (\n    <div className=\"card auth-card\">\n      <h2>Kirish</h2>\n      <form onSubmit={handleSubmit} className=\"form\">\n        <Field label=\"Email\" error={errors.email}>\n          <input name=\"email\" type=\"email\" autoComplete=\"email\" value={form.email} onChange={handleChange} required />\n        </Field>\n        <Field label=\"Parol\" error={errors.password}>\n          <input name=\"password\" type=\"password\" autoComplete=\"current-password\" value={form.password} onChange={handleChange} required />\n        </Field>\n        <button type=\"submit\" className=\"btn btn-primary btn-block\" disabled={sending}>\n          {sending ? 'Tekshirilmoqda...' : 'Kirish'}\n        </button>\n      </form>\n      <p className=\"muted center\">\n        Akkauntingiz yo'qmi? <Link to={`/register?next=${encodeURIComponent(next)}`}>Ro'yxatdan o'ting</Link>\n      </p>\n    </div>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>?next=/cart</code></strong> — kirgandan keyin qayerga qaytish kerakligi. Masalan, savatchadan \"Kirish\" bosilsa, foydalanuvchi kirgach yana savatchaga qaytadi.</li><li><strong><code>&lt;Navigate to={next} replace /&gt;</code></strong> — allaqachon kirgan foydalanuvchi <code>/login</code> ga kelsa, darhol boshqa sahifaga yo'naltiriladi. <code>replace</code> — brauzer tarixida <code>/login</code> qolmaydi, \"Orqaga\" bosilganda unga qaytilmaydi.</li><li><strong><code>[e.target.name]: e.target.value</code></strong> — hisoblanadigan kalit. Input ning <code>name</code> atributi <code>form</code> dagi kalit bilan bir xil, shuning uchun bitta <code>handleChange</code> hamma input larga yetadi.</li><li><strong><code>event.preventDefault()</code></strong> — brauzer formani o'zi yubormasin va sahifani qayta yuklamasin.</li><li><strong><code>try / catch / finally</code></strong> — <code>finally</code> xato bo'lsa ham, bo'lmasa ham ishlaydi. <code>sending</code> doim <code>false</code> ga qaytadi va tugma qayta faollashadi.</li><li>Tugma <code>disabled={sending}</code> — javob kelguncha ikki marta bosib bo'lmaydi.</li></ul>\n<h2>4-qadam: ro'yxatdan o'tish sahifasi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Register.jsx",
     "lang": "jsx",
     "code": "// Ro'yxatdan o'tish sahifasi. Maydon xatolari backend dan keladi (errors.py -> fields).\nimport { useState } from 'react'\nimport { Link, Navigate, useNavigate, useSearchParams } from 'react-router'\n\nimport Field from '../components/Field.jsx'\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\n\nexport default function Register() {\n  const { user, register } = useAuth()\n  const toast = useToast()\n  const navigate = useNavigate()\n  const [params] = useSearchParams()\n  const next = params.get('next') || '/'\n\n  const [form, setForm] = useState({ full_name: '', email: '', password: '', password2: '' })\n  const [errors, setErrors] = useState({})\n  const [sending, setSending] = useState(false)\n\n  if (user) return <Navigate to={next} replace />\n\n  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n\n    // Frontend tekshiruvi: faqat serverga yuborib bo'lmaydigan narsa — parol takrori\n    if (form.password !== form.password2) {\n      setErrors({ password2: 'Parollar bir xil emas' })\n      return\n    }\n\n    setErrors({})\n    setSending(true)\n    try {\n      const { full_name, email, password } = form\n      const created = await register({ full_name, email, password })\n      toast(`Ro'yxatdan o'tdingiz, ${created.full_name}!`)\n      navigate(next)\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSending(false)\n    }\n  }\n\n  return (\n    <div className=\"card auth-card\">\n      <h2>Ro'yxatdan o'tish</h2>\n      {/* noValidate — brauzer xabarlari o'rniga serverning o'zbekcha xabarlarini ko'rsatamiz */}\n      <form onSubmit={handleSubmit} className=\"form\" noValidate>\n        <Field label=\"Ism-familiya\" error={errors.full_name}>\n          <input name=\"full_name\" autoComplete=\"name\" value={form.full_name} onChange={handleChange} />\n        </Field>\n        <Field label=\"Email\" error={errors.email}>\n          <input name=\"email\" type=\"email\" autoComplete=\"email\" value={form.email} onChange={handleChange} />\n        </Field>\n        <Field label=\"Parol (kamida 6 belgi)\" error={errors.password}>\n          <input name=\"password\" type=\"password\" autoComplete=\"new-password\" value={form.password} onChange={handleChange} />\n        </Field>\n        <Field label=\"Parolni takrorlang\" error={errors.password2}>\n          <input name=\"password2\" type=\"password\" autoComplete=\"new-password\" value={form.password2} onChange={handleChange} />\n        </Field>\n        <button type=\"submit\" className=\"btn btn-primary btn-block\" disabled={sending}>\n          {sending ? 'Yuborilmoqda...' : \"Ro'yxatdan o'tish\"}\n        </button>\n      </form>\n      <p className=\"muted center\">\n        Akkauntingiz bormi? <Link to={`/login?next=${encodeURIComponent(next)}`}>Kirish</Link>\n      </p>\n    </div>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong>Kim nimani tekshiradi?</strong> Email formati, parol uzunligi va email bandligini <strong>server</strong> tekshiradi (5-dars). U <code>{\"fields\": {\"email\": \"Bu email band\"}}</code> qaytaradi va xato kerakli maydon ostida chiqadi. Frontend faqat serverga yuborilmaydigan narsani tekshiradi: parol takrori.</li><li><strong><code>noValidate</code></strong> — brauzerning inglizcha qalqib chiquvchi xabarlari o'chiriladi, o'rniga serverning o'zbekcha xabarlari ko'rsatiladi.</li><li><strong><code>const { full_name, email, password } = form</code></strong> — <code>password2</code> serverga yuborilmaydi.</li></ul>\n<h2>5-qadam: provider</h2>\n<p><code>AuthProvider</code> toast ichida, savatcha tashqarisida turadi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/main.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// main.jsx — React ILOVANING KIRISH NUQTASI\n// ---------------------------------------------------------------------\n// Provider lar — ilova bo'ylab umumiy \"holat\" (state) tarqatuvchilar.\n// Ular bir-birining ichiga o'raladi, eng ichkarida — App.\n//   BrowserRouter  -> sahifalar (URL) orasida o'tish\n//   ToastProvider  -> qisqa xabarlar (\"Savatchaga qo'shildi\")\n//   AuthProvider   -> kim tizimga kirgan (user, login, logout)\n//   CartProvider   -> savatcha\n// =====================================================================\nimport { StrictMode } from 'react'\nimport { createRoot } from 'react-dom/client'\nimport { BrowserRouter } from 'react-router'\n\nimport App from './App.jsx'\nimport { AuthProvider } from './context/AuthContext.jsx'\nimport { CartProvider } from './context/CartContext.jsx'\nimport { ToastProvider } from './context/ToastContext.jsx'\nimport './index.css'\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <BrowserRouter>\n      <ToastProvider>\n        <AuthProvider>\n          <CartProvider>\n            <App />\n          </CartProvider>\n        </AuthProvider>\n      </ToastProvider>\n    </BrowserRouter>\n  </StrictMode>,\n)",
     "mode": "replace",
     "hl": [
      8,
      16,
      25,
      26,
      27,
      28,
      29
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<h2>6-qadam: menyu</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Navbar.jsx",
     "lang": "jsx",
     "code": "// Yuqori menyu: foydalanuvchi holatiga qarab har xil havolalar ko'rsatadi\nimport { Link, NavLink, useNavigate } from 'react-router'\n\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useCart } from '../context/CartContext.jsx'\n\nexport default function Navbar() {\n  const { user, logout } = useAuth()\n  const { count } = useCart()\n  const navigate = useNavigate()\n\n  function handleLogout() {\n    logout()\n    navigate('/')\n  }\n\n  return (\n    <header className=\"navbar\">\n      <Link to=\"/\" className=\"logo\">📚 Kitob do'koni</Link>\n\n      <nav className=\"nav-links\">\n        {/* NavLink — joriy sahifaga mos havolaga \"active\" klassini o'zi qo'yadi */}\n        <NavLink to=\"/\" end>Katalog</NavLink>\n        <NavLink to=\"/cart\">\n          Savatcha {count > 0 && <span className=\"badge\">{count}</span>}\n        </NavLink>\n        {user && <NavLink to=\"/orders\">Buyurtmalarim</NavLink>}\n        {user?.is_admin && <NavLink to=\"/admin\">Admin panel</NavLink>}\n      </nav>\n\n      <div className=\"nav-user\">\n        {user ? (\n          <>\n            <NavLink to=\"/profile\" className=\"user-name\" title={`${user.email} — profil`}>👤 {user.full_name}</NavLink>\n            <button type=\"button\" className=\"btn btn-light btn-sm\" onClick={handleLogout}>Chiqish</button>\n          </>\n        ) : (\n          <>\n            <Link to=\"/login\" className=\"btn btn-light btn-sm\">Kirish</Link>\n            <Link to=\"/register\" className=\"btn btn-primary btn-sm\">Ro'yxatdan o'tish</Link>\n          </>\n        )}\n      </div>\n    </header>\n  )\n}",
     "mode": "replace",
     "hl": [
      1,
      2,
      4,
      8,
      10,
      11,
      12,
      13,
      14,
      15,
      27,
      28,
      30,
      31,
      32,
      33,
      34,
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      42,
      43
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>user?.is_admin</code></strong> — mehmon uchun <code>user === null</code>, <code>?.</code> xatoning oldini oladi.</li><li><strong><code>useNavigate()</code></strong> — koddan sahifaga o'tish. Chiqishdan keyin katalogga qaytamiz.</li><li>\"Buyurtmalarim\", profil va \"Admin panel\" havolalari hozircha 404 ga olib boradi. Ularni keyingi darslarda yozamiz.</li></ul>\n<h2>7-qadam: marshrutlar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      12,
      13,
      24,
      25
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><strong>Ro'yxatdan o'tish</strong> ni bosing va hech narsa yozmasdan yuboring. Har bir maydon ostida serverning qizil xabari chiqadi.</li><li>Ikki xil parol yozing — \"Parollar bir xil emas\" (bu xabar serverga bormasdan chiqadi).</li><li>To'g'ri ma'lumot bilan ro'yxatdan o'ting. \"Ro'yxatdan o'tdingiz, ...\" xabari chiqadi, menyuda ismingiz va \"Chiqish\" tugmasi paydo bo'ladi.</li><li><code>F5</code> bosing — siz tizimda qolasiz. <strong>Application</strong> → <strong>Local Storage</strong> da <code>token</code> kaliti bor.</li><li><strong>Chiqish</strong> → yana <strong>Kirish</strong> dan noto'g'ri parol bilan kiring: \"Email yoki parol noto'g'ri\". To'g'ri parol bilan kiring.</li><li>Shu email bilan yana ro'yxatdan o'tishga urining — email ostida \"Bu email band\".</li><li>Admin bilan kiring (email va parol <code>backend\\.env</code> faylida: <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>). Menyuda \"Admin panel\" havolasi paydo bo'ladi.</li></ol></div>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Token tarkibi</div><p><strong>Console</strong> da <code>JSON.parse(atob(localStorage.getItem('token').split('.')[1]))</code> ni bajaring. Token ichidagi <code>sub</code> (foydalanuvchi id si) va <code>exp</code> (muddati) ko'rinadi. Token <strong>shifrlanmagan</strong>, faqat imzolangan: uni har kim o'qiy oladi, lekin o'zgartira olmaydi.</p></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx  ◀ shu darsda\n│   │   │   ├── Navbar.jsx  ◀ shu darsda\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx  ◀ shu darsda\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx  ◀ shu darsda\n│   │   │   └── Register.jsx  ◀ shu darsda\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx  ◀ shu darsda\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/components/Field.jsx",
    "frontend/src/components/Navbar.jsx",
    "frontend/src/context/AuthContext.jsx",
    "frontend/src/main.jsx",
    "frontend/src/pages/Login.jsx",
    "frontend/src/pages/Register.jsx"
   ]
  },
  {
   "n": 21,
   "slug": "21-buyurtma-berish",
   "title": "Savatcha sahifasi va buyurtma berish",
   "module": "Frontend",
   "goal": "Savatchani serverdagi narx va qoldiqlar bilan solishtirish, buyurtma yuborish va 409 javobini to'g'ri ko'rsatish.",
   "time": "55 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Savatcha brauzerda kunlab turishi mumkin. Shu orada admin narxni oshiradi yoki kitob tugaydi. 11-darsda backend buni hisobga olgan edi: narxni o'zi hisoblaydi va <code>expected_total</code> mijoz ko'rgan summaga teng bo'lmasa, <strong>409</strong> qaytaradi. Endi frontend ham bunga tayyor bo'lishi kerak:</p>\n<ol><li>Savatcha sahifasi ochilganda kitoblar serverdan <strong>qayta</strong> olinadi va nima o'zgargani ko'rsatiladi.</li><li>Buyurtma 409 bilan qaytsa, savatcha yangilanadi va mijoz yangi summani ko'rib, qayta tasdiqlaydi.</li></ol>\n<h2>1-qadam: <code>refresh()</code> — savatchani tekshirish</h2>\n<p><code>CartContext.jsx</code> ga ikkita import, <code>fetchBooks</code> yordamchisi va <code>refresh</code> funksiyasi qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/context/CartContext.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// CartContext — SAVATCHA\n// ---------------------------------------------------------------------\n// Savatcha faqat brauzerda (localStorage) saqlanadi — login talab qilmaydi.\n// Bazaga faqat \"Buyurtma berish\" bosilganda yoziladi (POST /api/orders).\n//\n//   const { items, add, setQuantity, remove, clear, refresh, count, total } = useCart()\n//\n// Muammo: savatcha brauzerda kunlab turishi mumkin, shu orada admin narxni\n// o'zgartiradi yoki kitob tugaydi. Shuning uchun refresh() bor — u savatchadagi\n// kitoblarni serverdan BITTA so'rovda qayta oladi (savatcha sahifasi ochilganda).\n// =====================================================================\nimport { createContext, useContext, useEffect, useState } from 'react'\n\nimport { api } from '../api.js'\nimport { formatPrice } from '../utils.js'\n\nconst CartContext = createContext(null)\nconst CART_KEY = 'cart'\n\nfunction loadCart() {\n  try {\n    return JSON.parse(localStorage.getItem(CART_KEY)) || []\n  } catch {\n    return [] // localStorage da buzuq ma'lumot bo'lsa\n  }\n}\n\n// Bir nechta kitobni BITTA so'rovda olish:  GET /api/books?limit=100&ids=3&ids=7&ids=12\n// (har kitob uchun alohida so'rov yuborilsa: 30 ta kitob — 30 ta so'rov).\n// limit=100 — standart sahifa 12 ta, savatchada esa ko'proq kitob bo'lishi mumkin.\n// Qaytaradi: Map  id -> serverdagi kitob. Bazada yo'q (o'chirilgan) kitob Map da bo'lmaydi.\nasync function fetchBooks(ids) {\n  if (ids.length === 0) return new Map()\n  const params = new URLSearchParams({ limit: 100 })\n  ids.forEach((id) => params.append('ids', id))\n  const page = await api(`/books?${params}`)\n  return new Map(page.items.map((book) => [book.id, book]))\n}\n\nexport function CartProvider({ children }) {\n  // useState(loadCart) — funksiya faqat BIRINCHI renderda chaqiriladi\n  const [items, setItems] = useState(loadCart)\n\n  // items o'zgargan har safar — localStorage ga yozamiz\n  useEffect(() => {\n    localStorage.setItem(CART_KEY, JSON.stringify(items))\n  }, [items])\n\n  function add(book, quantity = 1) {\n    setItems((list) => {\n      const existing = list.find((item) => item.id === book.id)\n      const { id, title, author, price, cover_url, stock } = book\n      if (existing) {\n        // Ombordagidan ko'p qo'shib bo'lmaydi. Kitob sahifasidagi ma'lumot yangiroq —\n        // narx va qoldiqni ham yangilab qo'yamiz.\n        const qty = Math.min(existing.quantity + quantity, stock)\n        return list.map((item) => (item.id === id ? { ...item, title, author, price, cover_url, stock, quantity: qty } : item))\n      }\n      return [...list, { id, title, author, price, cover_url, stock, quantity: Math.min(quantity, stock) }]\n    })\n  }\n\n  // Savatchani serverdagi joriy holatga keltiradi va nima o'zgarganini\n  // matnlar ro'yxati sifatida qaytaradi: [\"\\\"Sarob\\\": narxi 70 000 → 75 000\", ...]\n  async function refresh() {\n    const snapshot = items\n    if (snapshot.length === 0) return []\n\n    let fresh\n    try {\n      fresh = await fetchBooks(snapshot.map((item) => item.id))\n    } catch (err) {\n      return [`Savatchani tekshirib bo'lmadi: ${err.message}`] // savatcha o'zgarmay qoladi\n    }\n\n    const gone = new Set() // savatchadan olib tashlanadiganlar\n    const notices = []\n\n    snapshot.forEach((item) => {\n      const book = fresh.get(item.id)\n      if (!book) {\n        // So'ragan edik, lekin javobda yo'q — demak kitob o'chirilgan\n        gone.add(item.id)\n        notices.push(`\"${item.title}\" endi sotuvda yo'q — savatchadan olib tashlandi`)\n      } else if (book.stock === 0) {\n        gone.add(item.id)\n        notices.push(`\"${book.title}\" omborda qolmadi — savatchadan olib tashlandi`)\n      } else {\n        if (book.price !== item.price) {\n          notices.push(`\"${book.title}\": narxi ${formatPrice(item.price)} → ${formatPrice(book.price)}`)\n        }\n        if (book.stock < item.quantity) {\n          notices.push(`\"${book.title}\": omborda ${book.stock} dona qoldi — soni kamaytirildi`)\n        }\n      }\n    })\n\n    // Funksional yangilash: so'rov ketayotganda foydalanuvchi sonni o'zgartirgan yoki\n    // yangi kitob qo'shgan bo'lishi mumkin — shuning uchun eski snapshot emas, joriy\n    // ro'yxat olinadi. Javobda yo'q (yangi qo'shilgan) kitob o'zgarmay qoladi.\n    setItems((list) =>\n      list\n        .filter((item) => !gone.has(item.id))\n        .map((item) => {\n          const book = fresh.get(item.id)\n          if (!book) return item\n          const { title, author, price, cover_url, stock } = book\n          return { ...item, title, author, price, cover_url, stock, quantity: Math.min(item.quantity, stock) }\n        }),\n    )\n    return notices\n  }\n\n  function setQuantity(id, quantity) {\n    setItems((list) =>\n      list.map((item) =>\n        item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item,\n      ),\n    )\n  }\n\n  function remove(id) {\n    setItems((list) => list.filter((item) => item.id !== id))\n  }\n\n  function clear() {\n    setItems([])\n  }\n\n  // Hosila (derived) qiymatlar — alohida state shart emas, har renderda hisoblanadi\n  const count = items.reduce((sum, item) => sum + item.quantity, 0)\n  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)\n\n  return (\n    <CartContext.Provider value={{ items, add, setQuantity, remove, clear, refresh, count, total }}>\n      {children}\n    </CartContext.Provider>\n  )\n}\n\nexport const useCart = () => useContext(CartContext)",
     "mode": "replace",
     "hl": [
      7,
      8,
      9,
      10,
      11,
      14,
      15,
      16,
      27,
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      35,
      36,
      37,
      38,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80,
      81,
      82,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      95,
      96,
      97,
      98,
      99,
      100,
      101,
      102,
      103,
      104,
      105,
      106,
      107,
      108,
      109,
      110,
      111,
      112,
      113,
      114,
      136
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>ids=3&amp;ids=7&amp;ids=12</code></strong> — 9-darsda backend ga qo'shilgan <code>ids</code> filtri. 10 ta kitob uchun 10 ta emas, <strong>bitta</strong> so'rov ketadi.</li><li><strong><code>Map</code></strong> — \"kalit → qiymat\" lug'ati. <code>fresh.get(7)</code> 7-kitobni darhol topadi, har safar massivni boshidan qidirish shart emas.</li><li><strong>Uch holat:</strong> javobda kitob yo'q (o'chirilgan), qoldiq <code>0</code> (tugagan) yoki narx/qoldiq o'zgargan. Har biri uchun mijozga tushunarli matn yoziladi.</li><li><strong><code>Set</code></strong> — takrorlanmaydigan qiymatlar to'plami. <code>gone.has(id)</code> tez tekshiradi.</li><li><strong>Funksional <code>setItems</code></strong> — so'rov ketayotgan paytda mijoz yangi kitob qo'shishi mumkin. <code>snapshot</code> emas, joriy <code>list</code> olinadi, shunda yangi qo'shilgan kitob yo'qolmaydi.</li><li>Server javob bermasa, savatcha <strong>o'zgarmaydi</strong>: faqat ogohlantirish qaytariladi.</li></ul>\n<h2>2-qadam: savatcha sahifasi</h2>\n<p>Sahifa to'rt qismdan iborat. Birinchisi — importlar va o'zgarishlarni ko'rsatuvchi kichik komponent:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Cart.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// Cart.jsx — SAVATCHA VA BUYURTMA BERISH\n// ---------------------------------------------------------------------\n// Savatcha brauzerda turadi. Sahifa ochilganda refresh() narx va qoldiqlarni\n// serverdan qayta tekshiradi. \"Buyurtma berish\" bosilganda:\n//   POST /api/orders { items: [{book_id, quantity}], address, phone, expected_total }\n// Backend omborni tekshiradi, narxni O'ZI hisoblaydi (frontend dagi narxga\n// ishonmaydi) va u mijoz ko'rgan summaga (expected_total) teng bo'lsagina\n// buyurtmani bazaga yozadi.\n// =====================================================================\nimport { useEffect, useState } from 'react'\nimport { Link, useLocation, useNavigate } from 'react-router'\n\nimport { api } from '../api.js'\nimport BookCover from '../components/BookCover.jsx'\nimport Field from '../components/Field.jsx'\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useCart } from '../context/CartContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatPrice } from '../utils.js'\n\n// Savatchada nima o'zgarganini ko'rsatuvchi sariq quti\nfunction CartNotices({ notices }) {\n  if (notices.length === 0) return null\n  return (\n    <div className=\"alert alert-warning cart-notices\">\n      <strong>Savatcha yangilandi:</strong>\n      <ul>\n        {notices.map((text, index) => <li key={index}>{text}</li>)}\n      </ul>\n    </div>\n  )\n}",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Bir faylda bir nechta komponent bo'lishi mumkin. <code>CartNotices</code> faqat shu sahifada kerak, shuning uchun alohida faylga chiqarilmadi. <code>notices</code> bo'sh bo'lsa, u <code>null</code> qaytaradi, ya'ni hech narsa chizmaydi.</p>\n<h3>Sahifa ochilganda</h3>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Cart.jsx",
     "lang": "jsx",
     "code": "export default function Cart() {\n  const { items, setQuantity, remove, clear, refresh, total } = useCart()\n  const { user } = useAuth()\n  const toast = useToast()\n  const navigate = useNavigate()\n  const location = useLocation()\n\n  const [form, setForm] = useState({ address: '', phone: '' })\n  const [errors, setErrors] = useState({})\n  const [sending, setSending] = useState(false)\n  const [checking, setChecking] = useState(true) // narxlar serverdan tekshirilmoqda\n  const [notices, setNotices] = useState([])\n\n  // Sahifa ochilganda BIR MARTA: savatchani serverdagi holat bilan solishtiramiz\n  useEffect(() => {\n    // \"Yana buyurtma qilish\" dan kelgan xabarlar: navigate('/cart', { state: { notices } })\n    const fromOrder = location.state?.notices ?? []\n    // state ni tozalaymiz — aks holda sahifa yangilanganda (F5) xabarlar yana chiqadi\n    if (location.state) navigate(location.pathname, { replace: true, state: null })\n\n    let ignore = false // sahifadan chiqib ketilsa — natijani e'tiborsiz qoldiramiz\n    refresh().then((changes) => {\n      if (ignore) return\n      setNotices([...fromOrder, ...changes])\n      setChecking(false)\n    })\n    return () => {\n      ignore = true\n    }\n  }, [])\n\n  if (items.length === 0) {\n    return (\n      <div className=\"card center\">\n        <CartNotices notices={notices} />\n        <h2>🛒 Savatcha bo'sh</h2>\n        <p className=\"muted\">Katalogdan kitob tanlang.</p>\n        <Link to=\"/\" className=\"btn btn-primary\">Katalogga o'tish</Link>\n      </div>\n    )\n  }",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>checking</code></strong> — narxlar tekshirilayotgan paytda buyurtma tugmasi o'chiq. Mijoz eski narx bilan buyurtma bera olmaydi.</li><li><strong><code>location.state</code></strong> — boshqa sahifadan URL ga yozmasdan yuborilgan ma'lumot. 22-darsda \"Yana buyurtma qilish\" tugmasi shu orqali xabarlar yuboradi. Ko'rsatilgandan keyin <code>state</code> tozalanadi, aks holda <code>F5</code> bosilganda xabarlar yana chiqardi.</li><li><strong><code>ignore</code></strong> — 17-darsdagi kabi: javob kelguncha boshqa sahifaga o'tib ketilsa, natija e'tiborsiz qoldiriladi.</li><li>Savatcha bo'sh bo'lsa, erta qaytish bilan boshqa ko'rinish chiqadi.</li></ul>\n<div class=\"callout callout-warn\"><div class=\"callout-title\">Hook lar tartibi</div><p><code>useState</code> va <code>useEffect</code> lar <code>if (items.length === 0) return ...</code> dan <strong>oldin</strong> yozilgan. React hook larni har renderda bir xil tartibda chaqirilishini talab qiladi. Hook ni shart ichiga yoki erta qaytishdan keyin yozsangiz, \"Rendered fewer hooks than expected\" xatosi chiqadi.</p></div>\n<h3>Buyurtma berish</h3>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Cart.jsx",
     "lang": "jsx",
     "code": "  async function handleOrder(event) {\n    event.preventDefault()\n    setErrors({})\n    setNotices([])\n    setSending(true)\n    try {\n      const order = await api('/orders', {\n        method: 'POST',\n        body: {\n          items: items.map((item) => ({ book_id: item.id, quantity: item.quantity })),\n          address: form.address,\n          phone: form.phone,\n          expected_total: total, // \"men shu summani ko'rdim\" — server solishtiradi\n        },\n      })\n      clear()\n      toast(`Buyurtma #${order.id} qabul qilindi!`)\n      navigate('/orders')\n    } catch (err) {\n      toast(err.message, 'error')\n      if (err.status === 409) {\n        // Narx o'zgargan yoki omborda yetmaydi: savatchani serverdagi holatga\n        // keltiramiz va nima o'zgarganini ko'rsatamiz. Mijoz yangi summani\n        // ko'rib, tugmani qayta bosadi.\n        const changes = await refresh()\n        setNotices(changes.length > 0 ? changes : Object.values(err.fields))\n      } else {\n        setErrors(err.fields) // 422: manzil yoki telefon xato\n      }\n    } finally {\n      setSending(false)\n    }\n  }",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li>Serverga faqat <code>book_id</code> va <code>quantity</code> yuboriladi. Narxni server o'zi hisoblaydi.</li><li><strong><code>expected_total: total</code></strong> — \"men shu summani ko'rdim\". Server hisoblagan summa boshqa bo'lsa, buyurtma yozilmaydi.</li><li><strong>Muvaffaqiyat:</strong> savatcha tozalanadi, xabar chiqadi va \"Buyurtmalarim\" sahifasiga o'tiladi.</li><li><strong>409</strong> (narx o'zgargan yoki omborda yetmaydi): <code>refresh()</code> savatchani serverdagi holatga keltiradi, sariq qutida nima o'zgargani ko'rinadi. Tugmadagi summa ham yangilanadi, mijoz uni ko'rib, qayta bosadi.</li><li><strong>422</strong> (manzil yoki telefon xato): xatolar maydonlar ostida chiqadi.</li></ul>\n<h3>Ko'rinish</h3>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Cart.jsx",
     "lang": "jsx",
     "code": "  return (\n    <div className=\"cart-layout\">\n      <section className=\"card\">\n        <h2>Savatcha</h2>\n        <CartNotices notices={notices} />\n        <ul className=\"cart-list\">\n          {items.map((item) => (\n            <li key={item.id} className=\"cart-item\">\n              <BookCover book={item} size=\"sm\" />\n              <div className=\"cart-item-info\">\n                <Link to={`/books/${item.id}`} className=\"book-title\">{item.title}</Link>\n                <span className=\"book-author\">{item.author}</span>\n                <span className=\"muted\">{formatPrice(item.price)} × {item.quantity}</span>\n              </div>\n              <input\n                type=\"number\"\n                min=\"1\"\n                max={item.stock}\n                value={item.quantity}\n                onChange={(e) => setQuantity(item.id, Number(e.target.value) || 1)}\n                aria-label=\"Soni\"\n              />\n              <strong className=\"cart-item-sum\">{formatPrice(item.price * item.quantity)}</strong>\n              <button type=\"button\" className=\"btn btn-danger btn-sm\" onClick={() => remove(item.id)} title=\"Olib tashlash\">✕</button>\n            </li>\n          ))}\n        </ul>\n        <div className=\"cart-total\">\n          Jami: <strong>{formatPrice(total)}</strong>\n        </div>\n      </section>\n\n      <section className=\"card checkout\">\n        <h2>Buyurtma berish</h2>\n        {!user ? (\n          <>\n            <p className=\"muted\">Buyurtma berish uchun tizimga kiring. Savatchangiz saqlanib qoladi.</p>\n            <Link to=\"/login?next=/cart\" className=\"btn btn-primary\">Kirish</Link>\n            <p className=\"muted small\">Akkauntingiz yo'qmi? <Link to=\"/register?next=/cart\">Ro'yxatdan o'ting</Link></p>\n          </>\n        ) : (\n          <form onSubmit={handleOrder} className=\"form\">\n            <Field label=\"Yetkazish manzili\" error={errors.address}>\n              <textarea\n                rows=\"3\"\n                placeholder=\"Shahar, ko'cha, uy, xonadon\"\n                value={form.address}\n                onChange={(e) => setForm({ ...form, address: e.target.value })}\n              />\n            </Field>\n            <Field label=\"Telefon\" error={errors.phone}>\n              <input\n                type=\"tel\"\n                placeholder=\"+998 90 123 45 67\"\n                value={form.phone}\n                onChange={(e) => setForm({ ...form, phone: e.target.value })}\n              />\n            </Field>\n            <button type=\"submit\" className=\"btn btn-primary btn-block\" disabled={sending || checking}>\n              {checking ? 'Narxlar tekshirilmoqda...' : sending ? 'Yuborilmoqda...' : `Buyurtma berish · ${formatPrice(total)}`}\n            </button>\n            <p className=\"muted small\">To'lov yetkazib berilganda naqd yoki karta orqali.</p>\n          </form>\n        )}\n      </section>\n    </div>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li>Soni o'zgartirilsa, <code>setQuantity</code> uni 1 va ombordagi qoldiq orasida ushlab turadi.</li><li>Mehmon buyurtma bera olmaydi, unga \"Kirish\" tugmasi ko'rsatiladi. <code>?next=/cart</code> tufayli kirgandan keyin savatchaga qaytadi. Savatcha localStorage da, shuning uchun kirish paytida yo'qolmaydi.</li><li>Tugma matni uch holatda: \"Narxlar tekshirilmoqda...\", \"Yuborilmoqda...\" va summa bilan \"Buyurtma berish\".</li></ul>\n<h2>3-qadam: marshrut</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Cart from './pages/Cart.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/cart\" element={<Cart />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      11,
      25
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Tizimdan chiqing, 2–3 ta kitob qo'shing va <strong>Savatcha</strong> ni oching. Sonni o'zgartiring, bitta kitobni ✕ bilan olib tashlang. Jami summa darhol yangilanadi.</li><li>O'ng tomonda <strong>Kirish</strong> tugmasi bor. Kiring — savatchaga qaytasiz va savatcha joyida.</li><li>Manzil va telefonni bo'sh qoldirib yuboring — maydonlar ostida xatolar chiqadi.</li><li>To'g'ri ma'lumot bilan buyurtma bering. \"Buyurtma #1 qabul qilindi!\" xabari chiqadi va savatcha bo'shaydi. \"Buyurtmalarim\" sahifasini keyingi darsda yozamiz, hozircha 404 chiqadi. Kitob sahifasida ombordagi son kamayganini ko'ring.</li></ol></div>\n<div class=\"callout callout-check\"><div class=\"callout-title\">409 holatini sinash</div><ol><li>Savatchaga \"Ufq\" kitobini qo'shing.</li><li>Swagger da (<a href=\"http://127.0.0.1:8000/docs\" target=\"_blank\" rel=\"noopener\">/docs</a>) admin tokeni bilan shu kitob narxini o'zgartiring. Avval <code>GET /api/books/{book_id}</code> dan kitob ma'lumotlarini oling, keyin <code>PUT /api/books/{book_id}</code> ga hamma maydonlarni yuboring (<code>title</code>, <code>author</code>, <code>description</code>, <code>price</code>, <code>stock</code>, <code>category_id</code>), faqat <code>price</code> boshqacha bo'lsin. 26-darsda buni admin panelda bir bosishda qilasiz.</li><li><strong>Savatchani yangilamasdan</strong> \"Buyurtma berish\" ni bosing. Qizil xabar \"Narxlar o'zgargan\", sariq qutida \"narxi 70 000 so'm → ...\" chiqadi va tugmadagi summa yangilanadi.</li><li>Tugmani yana bosing — endi buyurtma qabul qilinadi.</li><li>Narxni qaytarib qo'ying. Savatcha sahifasini qayta ochganingizda ham sariq quti o'zgarishni ko'rsatadi: bu safar <code>refresh()</code> sahifa ochilganda ishlaydi.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx  ◀ shu darsda\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx  ◀ shu darsda\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/context/CartContext.jsx",
    "frontend/src/pages/Cart.jsx"
   ]
  },
  {
   "n": 22,
   "slug": "22-buyurtmalarim",
   "title": "Buyurtmalarim: himoyalangan sahifa",
   "module": "Frontend",
   "goal": "Faqat tizimga kirganlar ko'radigan sahifa yasash, buyurtmalar tarixini ko'rsatish, bekor qilish va \"Yana buyurtma qilish\".",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>\"Buyurtmalarim\" sahifasini faqat tizimga kirgan foydalanuvchi ko'rishi kerak. Mehmon <code>/orders</code> ga kirsa, uni kirish sahifasiga yuboramiz, kirgandan keyin esa yana shu sahifaga qaytaramiz.</p>\n<h2>1-qadam: sahifa qo'riqchisi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/RequireAuth.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// RequireAuth — sahifani \"qo'riqlovchi\" komponent\n//   <RequireAuth><MyOrders /></RequireAuth>          -> faqat tizimga kirganlar\n//   <RequireAuth admin><AdminLayout /></RequireAuth> -> faqat admin\n//\n// ESLATMA: bu faqat QULAYLIK uchun (keraksiz sahifani ko'rsatmaslik).\n// Haqiqiy himoya — backend da (require_admin). Frontend kodini istalgan\n// odam brauzerda o'zgartira oladi, backend ni esa — yo'q.\n// =====================================================================\nimport { Navigate, useLocation } from 'react-router'\n\nimport { useAuth } from '../context/AuthContext.jsx'\n\nexport default function RequireAuth({ admin = false, children }) {\n  const { user, loading } = useAuth()\n  const location = useLocation()\n\n  if (loading) return <p className=\"muted center\">Yuklanmoqda...</p>\n\n  if (!user) {\n    // Kirgandan keyin shu sahifaga qaytish uchun manzilni ?next= da beramiz\n    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />\n  }\n\n  if (admin && !user.is_admin) {\n    return (\n      <div className=\"card center\">\n        <h2>⛔ Ruxsat yo'q</h2>\n        <p className=\"muted\">Bu sahifa faqat administrator uchun.</p>\n      </div>\n    )\n  }\n\n  return children\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>loading</code></strong> paytida hech qayerga yo'naltirilmaydi. Token tekshirilguncha \"Yuklanmoqda...\" chiqadi. Aks holda <code>F5</code> bosilganda tizimga kirgan foydalanuvchi ham bir lahza \"mehmon\" bo'lib, login sahifasiga otilib ketardi.</li><li><strong><code>useLocation()</code></strong> — joriy manzil. U <code>?next=</code> ga yoziladi, Login sahifasi esa kirgandan keyin shu manzilga qaytaradi (20-dars).</li><li><strong><code>encodeURIComponent</code></strong> — manzildagi <code>/</code> va <code>?</code> kabi belgilarni URL ichida xavfsiz yozish: <code>/orders</code> → <code>%2Forders</code>.</li><li><strong><code>admin</code> prop</strong> — <code>&lt;RequireAuth admin&gt;</code> faqat admin uchun (25-dars).</li></ul>\n<div class=\"callout callout-warn\"><div class=\"callout-title\">Bu himoya emas, qulaylik</div><p>Brauzerdagi kodni istalgan odam o'zgartira oladi, <code>RequireAuth</code> ni ham. Haqiqiy himoya backend da: <code>get_current_user</code> va <code>require_admin</code> (6-dars). <code>RequireAuth</code> faqat foydalanuvchiga keraksiz sahifani ko'rsatmaydi. Ma'lumotni esa server baribir bermaydi.</p></div>\n<h2>2-qadam: \"Yana buyurtma qilish\"</h2>\n<p>Eski buyurtmadagi kitoblarni bir bosishda savatchaga qo'shamiz. Lekin buyurtmadagi narx eskirgan bo'lishi mumkin, shuning uchun kitoblar serverdan <strong>yangidan</strong> olinadi. <code>CartContext.jsx</code> ga <code>reorder</code> funksiyasi qo'shiladi va bu uning yakuniy ko'rinishi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/context/CartContext.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// CartContext — SAVATCHA\n// ---------------------------------------------------------------------\n// Savatcha faqat brauzerda (localStorage) saqlanadi — login talab qilmaydi.\n// Bazaga faqat \"Buyurtma berish\" bosilganda yoziladi (POST /api/orders).\n//\n//   const { items, add, setQuantity, remove, clear, refresh, reorder, count, total } = useCart()\n//\n// Muammo: savatcha brauzerda kunlab turishi mumkin, shu orada admin narxni\n// o'zgartiradi yoki kitob tugaydi. Shuning uchun refresh() bor — u savatchadagi\n// kitoblarni serverdan BITTA so'rovda qayta oladi (savatcha sahifasi ochilganda).\n// =====================================================================\nimport { createContext, useContext, useEffect, useState } from 'react'\n\nimport { api } from '../api.js'\nimport { formatPrice } from '../utils.js'\n\nconst CartContext = createContext(null)\nconst CART_KEY = 'cart'\n\nfunction loadCart() {\n  try {\n    return JSON.parse(localStorage.getItem(CART_KEY)) || []\n  } catch {\n    return [] // localStorage da buzuq ma'lumot bo'lsa\n  }\n}\n\n// Bir nechta kitobni BITTA so'rovda olish:  GET /api/books?limit=100&ids=3&ids=7&ids=12\n// (har kitob uchun alohida so'rov yuborilsa: 30 ta kitob — 30 ta so'rov).\n// limit=100 — standart sahifa 12 ta, savatchada esa ko'proq kitob bo'lishi mumkin.\n// Qaytaradi: Map  id -> serverdagi kitob. Bazada yo'q (o'chirilgan) kitob Map da bo'lmaydi.\nasync function fetchBooks(ids) {\n  if (ids.length === 0) return new Map()\n  const params = new URLSearchParams({ limit: 100 })\n  ids.forEach((id) => params.append('ids', id))\n  const page = await api(`/books?${params}`)\n  return new Map(page.items.map((book) => [book.id, book]))\n}\n\nexport function CartProvider({ children }) {\n  // useState(loadCart) — funksiya faqat BIRINCHI renderda chaqiriladi\n  const [items, setItems] = useState(loadCart)\n\n  // items o'zgargan har safar — localStorage ga yozamiz\n  useEffect(() => {\n    localStorage.setItem(CART_KEY, JSON.stringify(items))\n  }, [items])\n\n  function add(book, quantity = 1) {\n    setItems((list) => {\n      const existing = list.find((item) => item.id === book.id)\n      const { id, title, author, price, cover_url, stock } = book\n      if (existing) {\n        // Ombordagidan ko'p qo'shib bo'lmaydi. Kitob sahifasidagi ma'lumot yangiroq —\n        // narx va qoldiqni ham yangilab qo'yamiz.\n        const qty = Math.min(existing.quantity + quantity, stock)\n        return list.map((item) => (item.id === id ? { ...item, title, author, price, cover_url, stock, quantity: qty } : item))\n      }\n      return [...list, { id, title, author, price, cover_url, stock, quantity: Math.min(quantity, stock) }]\n    })\n  }\n\n  // Savatchani serverdagi joriy holatga keltiradi va nima o'zgarganini\n  // matnlar ro'yxati sifatida qaytaradi: [\"\\\"Sarob\\\": narxi 70 000 → 75 000\", ...]\n  async function refresh() {\n    const snapshot = items\n    if (snapshot.length === 0) return []\n\n    let fresh\n    try {\n      fresh = await fetchBooks(snapshot.map((item) => item.id))\n    } catch (err) {\n      return [`Savatchani tekshirib bo'lmadi: ${err.message}`] // savatcha o'zgarmay qoladi\n    }\n\n    const gone = new Set() // savatchadan olib tashlanadiganlar\n    const notices = []\n\n    snapshot.forEach((item) => {\n      const book = fresh.get(item.id)\n      if (!book) {\n        // So'ragan edik, lekin javobda yo'q — demak kitob o'chirilgan\n        gone.add(item.id)\n        notices.push(`\"${item.title}\" endi sotuvda yo'q — savatchadan olib tashlandi`)\n      } else if (book.stock === 0) {\n        gone.add(item.id)\n        notices.push(`\"${book.title}\" omborda qolmadi — savatchadan olib tashlandi`)\n      } else {\n        if (book.price !== item.price) {\n          notices.push(`\"${book.title}\": narxi ${formatPrice(item.price)} → ${formatPrice(book.price)}`)\n        }\n        if (book.stock < item.quantity) {\n          notices.push(`\"${book.title}\": omborda ${book.stock} dona qoldi — soni kamaytirildi`)\n        }\n      }\n    })\n\n    // Funksional yangilash: so'rov ketayotganda foydalanuvchi sonni o'zgartirgan yoki\n    // yangi kitob qo'shgan bo'lishi mumkin — shuning uchun eski snapshot emas, joriy\n    // ro'yxat olinadi. Javobda yo'q (yangi qo'shilgan) kitob o'zgarmay qoladi.\n    setItems((list) =>\n      list\n        .filter((item) => !gone.has(item.id))\n        .map((item) => {\n          const book = fresh.get(item.id)\n          if (!book) return item\n          const { title, author, price, cover_url, stock } = book\n          return { ...item, title, author, price, cover_url, stock, quantity: Math.min(item.quantity, stock) }\n        }),\n    )\n    return notices\n  }\n\n  // \"Yana buyurtma qilish\": eski buyurtma qatorlarini savatchaga qo'shadi.\n  // Narx va qoldiq eski buyurtmadan EMAS, serverdan olinadi (bitta so'rovda).\n  // Qaytaradi: { added: nechta xil kitob qo'shildi, notices: [\"...\", ...] }\n  // Server javob bermasa — xato otiladi, uni chaqirgan sahifa ko'rsatadi.\n  async function reorder(orderItems) {\n    // book_id === null — kitob do'kondan o'chirilgan (buyurtmada faqat nomi qolgan)\n    const fresh = await fetchBooks(orderItems.filter((item) => item.book_id).map((item) => item.book_id))\n    const notices = []\n    let added = 0\n\n    orderItems.forEach((item) => {\n      const book = fresh.get(item.book_id)\n      if (!book) {\n        notices.push(`\"${item.title}\" endi sotuvda yo'q — qo'shilmadi`)\n        return\n      }\n      if (book.stock === 0) {\n        notices.push(`\"${book.title}\" omborda qolmadi — qo'shilmadi`)\n        return\n      }\n      const inCart = items.find((cartItem) => cartItem.id === book.id)?.quantity ?? 0\n      if (inCart + item.quantity > book.stock) {\n        notices.push(`\"${book.title}\": omborda ${book.stock} dona bor — savatchada shuncha bo'ldi`)\n      }\n      if (book.price !== item.unit_price) {\n        notices.push(`\"${book.title}\": narxi o'zgargan, ${formatPrice(item.unit_price)} → ${formatPrice(book.price)}`)\n      }\n      add(book, item.quantity) // add() sonni ombordagi qoldiq bilan o'zi cheklaydi\n      added += 1\n    })\n    return { added, notices }\n  }\n\n  function setQuantity(id, quantity) {\n    setItems((list) =>\n      list.map((item) =>\n        item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item,\n      ),\n    )\n  }\n\n  function remove(id) {\n    setItems((list) => list.filter((item) => item.id !== id))\n  }\n\n  function clear() {\n    setItems([])\n  }\n\n  // Hosila (derived) qiymatlar — alohida state shart emas, har renderda hisoblanadi\n  const count = items.reduce((sum, item) => sum + item.quantity, 0)\n  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)\n\n  return (\n    <CartContext.Provider value={{ items, add, setQuantity, remove, clear, refresh, reorder, count, total }}>\n      {children}\n    </CartContext.Provider>\n  )\n}\n\nexport const useCart = () => useContext(CartContext)",
     "mode": "replace",
     "hl": [
      7,
      115,
      116,
      117,
      118,
      119,
      120,
      121,
      122,
      123,
      124,
      125,
      126,
      127,
      128,
      129,
      130,
      131,
      132,
      133,
      134,
      135,
      136,
      137,
      138,
      139,
      140,
      141,
      142,
      143,
      144,
      145,
      146,
      147,
      169
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>item.book_id === null</code></strong> — kitob do'kondan o'chirilgan, buyurtmada faqat nomi va narxi qolgan (11-darsdagi nusxalash tufayli). Bunday kitob qo'shilmaydi.</li><li><code>fetchBooks</code> 21-darsda yozilgan edi, endi u ikkinchi marta ishlatilyapti.</li><li>Har bir muammo uchun tushunarli matn yig'iladi. Savatcha sahifasi ularni sariq qutida ko'rsatadi.</li><li><strong><code>add(book, item.quantity)</code></strong> — narx va qoldiq <strong>serverdagi</strong> kitobdan olinadi. Ombordagidan ko'p qo'shilmaydi, chunki <code>add</code> buni o'zi cheklaydi.</li><li><code>refresh</code> dan farqli o'laroq, server javob bermasa <code>reorder</code> xato <strong>otadi</strong>. Uni sahifa ushlaydi va qizil xabar ko'rsatadi.</li></ul>\n<h2>3-qadam: buyurtmalar sahifasi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/MyOrders.jsx",
     "lang": "jsx",
     "code": "// Foydalanuvchining o'z buyurtmalari:  GET /api/orders/my\n// \"Yangi\" holatidagi buyurtmani mijoz o'zi bekor qila oladi:  POST /api/orders/{id}/cancel\n// \"Yana buyurtma qilish\" — buyurtmadagi kitoblarni savatchaga qo'shadi (CartContext.reorder)\nimport { useEffect, useState } from 'react'\nimport { Link, useNavigate } from 'react-router'\n\nimport { api } from '../api.js'\nimport { useCart } from '../context/CartContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatDate, formatPrice, ORDER_STATUSES } from '../utils.js'\n\nexport default function MyOrders() {\n  const toast = useToast()\n  const { reorder } = useCart()\n  const navigate = useNavigate()\n  const [orders, setOrders] = useState(null)\n  const [error, setError] = useState('')\n  const [cancellingId, setCancellingId] = useState(null) // qaysi buyurtma hozir bekor qilinmoqda\n  const [reorderingId, setReorderingId] = useState(null) // qaysi buyurtma savatchaga qo'shilmoqda\n\n  function loadOrders() {\n    return api('/orders/my').then(setOrders).catch((err) => setError(err.message))\n  }\n\n  useEffect(() => {\n    loadOrders()\n  }, [])\n\n  async function handleCancel(order) {\n    if (!window.confirm(`Buyurtma #${order.id} bekor qilinsinmi?`)) return\n    setCancellingId(order.id)\n    try {\n      const updated = await api(`/orders/${order.id}/cancel`, { method: 'POST' })\n      // Ro'yxatni qayta yuklamasdan, faqat shu buyurtmani almashtiramiz\n      setOrders((list) => list.map((o) => (o.id === updated.id ? updated : o)))\n      toast(`Buyurtma #${order.id} bekor qilindi`)\n    } catch (err) {\n      toast(err.message, 'error')\n      // Masalan, admin shu orada holatni \"Jarayonda\" ga o'zgartirgan bo'lsa (409) —\n      // ekrandagi eski holat o'rniga serverdagi yangisini ko'rsatamiz\n      loadOrders()\n    } finally {\n      setCancellingId(null)\n    }\n  }\n\n  async function handleReorder(order) {\n    setReorderingId(order.id)\n    try {\n      const { added, notices } = await reorder(order.items)\n      if (added === 0) {\n        toast(\"Bu buyurtmadagi kitoblarning hech biri hozir sotuvda yo'q\", 'error')\n        return\n      }\n      toast(`Savatchaga ${added} xil kitob qo'shildi`)\n      // state — keyingi sahifaga ma'lumot uzatish (URL ga yozilmaydi).\n      // Savatcha sahifasi xabarlarni sariq qutida ko'rsatadi.\n      navigate('/cart', { state: { notices } })\n    } catch (err) {\n      toast(err.message, 'error')\n    } finally {\n      setReorderingId(null)\n    }\n  }\n\n  if (error) return <p className=\"alert alert-error\">{error}</p>\n  if (!orders) return <p className=\"muted center\">Yuklanmoqda...</p>\n\n  if (orders.length === 0) {\n    return (\n      <div className=\"card center\">\n        <h2>Hali buyurtma yo'q</h2>\n        <Link to=\"/\" className=\"btn btn-primary\">Katalogga o'tish</Link>\n      </div>\n    )\n  }\n\n  return (\n    <>\n      <h1>Buyurtmalarim</h1>\n      {orders.map((order) => (\n        <article key={order.id} className=\"card order-card\">\n          <header className=\"order-header\">\n            <strong>Buyurtma #{order.id}</strong>\n            <span className=\"muted\">{formatDate(order.created_at)}</span>\n            <span className={`status status-${order.status}`}>{ORDER_STATUSES[order.status]}</span>\n          </header>\n          <ul className=\"order-items\">\n            {order.items.map((item, index) => (\n              <li key={index}>\n                <span>{item.title} × {item.quantity}</span>\n                <span>{formatPrice(item.unit_price * item.quantity)}</span>\n              </li>\n            ))}\n          </ul>\n          <footer className=\"order-footer\">\n            <span className=\"muted\">📍 {order.address} · 📞 {order.phone}</span>\n            <div className=\"order-actions\">\n              {/* Tugma faqat \"Yangi\" holatida. Server baribir o'zi ham tekshiradi. */}\n              {order.status === 'new' && (\n                <button\n                  type=\"button\"\n                  className=\"btn btn-danger btn-sm\"\n                  disabled={cancellingId === order.id}\n                  onClick={() => handleCancel(order)}\n                >\n                  {cancellingId === order.id ? 'Bekor qilinmoqda...' : 'Bekor qilish'}\n                </button>\n              )}\n              {/* Hamma kitobi do'kondan o'chirilgan bo'lsa (book_id === null) — tugma kerak emas */}\n              {order.items.some((item) => item.book_id) && (\n                <button\n                  type=\"button\"\n                  className=\"btn btn-light btn-sm\"\n                  disabled={reorderingId === order.id}\n                  onClick={() => handleReorder(order)}\n                >\n                  {reorderingId === order.id ? \"Qo'shilmoqda...\" : '🔁 Yana buyurtma qilish'}\n                </button>\n              )}\n              <strong className=\"nowrap\">Jami: {formatPrice(order.total)}</strong>\n            </div>\n          </footer>\n        </article>\n      ))}\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong>Bekor qilish</strong> faqat <code>new</code> holatida ko'rinadi. Lekin server ham o'zi tekshiradi (11-dars). Admin shu orada holatni o'zgartirgan bo'lsa, server <strong>409</strong> qaytaradi va sahifa ro'yxatni qaytadan yuklaydi.</li><li><strong><code>setOrders((list) =&gt; list.map(...))</code></strong> — butun ro'yxatni qayta yuklamasdan, faqat o'zgargan buyurtma almashtiriladi.</li><li><strong><code>cancellingId</code></strong> — qaysi buyurtma hozir bekor qilinmoqda. Faqat o'sha tugma \"Bekor qilinmoqda...\" bo'lib o'chadi.</li><li><strong><code>window.confirm(...)</code></strong> — brauzerning \"OK / Bekor qilish\" oynasi. Qaytarib bo'lmaydigan amaldan oldin so'rash odat.</li><li><strong><code>navigate('/cart', { state: { notices } })</code></strong> — savatcha sahifasiga ma'lumot uzatish. U URL ga yozilmaydi. 21-darsda <code>Cart.jsx</code> uni <code>location.state</code> dan o'qishini yozgan edik.</li><li><strong><code>status-${order.status}</code></strong> — holatga qarab rang: <code>status-new</code>, <code>status-cancelled</code> va h.k. (<code>index.css</code>).</li></ul>\n<h2>4-qadam: marshrut</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport RequireAuth from './components/RequireAuth.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Cart from './pages/Cart.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport MyOrders from './pages/MyOrders.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/cart\" element={<Cart />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Faqat tizimga kirganlar */}\n          <Route path=\"/orders\" element={<RequireAuth><MyOrders /></RequireAuth>} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      10,
      15,
      30,
      31,
      32
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><code>&lt;RequireAuth&gt;&lt;MyOrders /&gt;&lt;/RequireAuth&gt;</code> — <code>MyOrders</code> qo'riqchiga <code>children</code> sifatida beriladi. Ruxsat bo'lsa, qo'riqchi uni chizadi.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Tizimdan chiqing va <a href=\"http://localhost:5173/orders\" target=\"_blank\" rel=\"noopener\">/orders</a> ni oching. Manzil <code>/login?next=%2Forders</code> ga o'zgaradi. Kirgandan keyin \"Buyurtmalarim\" sahifasiga qaytasiz.</li><li>21-darsda bergan buyurtmangiz ko'rinadi: sana, \"Yangi\" holati, kitoblar, manzil va jami summa.</li><li><strong>Bekor qilish</strong> → tasdiqlang. Holat \"Bekor qilindi\" ga o'zgaradi va tugma yo'qoladi. Kitob sahifasida ombordagi son qaytganini ko'ring.</li><li><strong>🔁 Yana buyurtma qilish</strong> ni bosing. Savatcha sahifasi ochiladi va kitoblar u yerda turadi.</li><li>Yangi buyurtma bering. Uni Swagger da admin tokeni bilan <code>PATCH /api/orders/{order_id}/status</code> orqali <code>processing</code> ga o'tkazing. Sahifani yangilang: endi bekor qilish tugmasi yo'q.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx  ◀ shu darsda\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx  ◀ shu darsda\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx  ◀ shu darsda\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/components/RequireAuth.jsx",
    "frontend/src/context/CartContext.jsx",
    "frontend/src/pages/MyOrders.jsx"
   ]
  },
  {
   "n": 23,
   "slug": "23-profil",
   "title": "Profil: ism, parol va sessiyalar",
   "module": "Frontend",
   "goal": "Bir sahifani bir nechta mustaqil komponentga bo'lish, ismni va parolni o'zgartirish, boshqa qurilmalardan chiqish.",
   "time": "35 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>6-darsda backend ga <code>PUT /api/auth/me</code>, <code>PUT /api/auth/me/password</code> va <code>POST /api/auth/logout-others</code> ni yozgan edik. 20-darsda <code>AuthContext</code> ga ularni chaqiradigan funksiyalarni ham qo'shdik. Endi ular uchun sahifa yasaymiz.</p>\n<p>Sahifada uchta mustaqil karta bo'ladi. Har birining o'z state i, o'z formasi va o'z \"Saqlash\" tugmasi bor. Shuning uchun ularni alohida komponentlarga ajratamiz.</p>\n<h2>1-qadam: sahifa</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Profile.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// Profile.jsx — PROFIL SAHIFASI:  /profile\n// ---------------------------------------------------------------------\n//   PUT /api/auth/me           { full_name }                       — ismni o'zgartirish\n//   PUT /api/auth/me/password  { current_password, new_password }  — parolni o'zgartirish\n//   POST /api/auth/logout-others                                   — boshqa qurilmalardan chiqish\n// Parol o'zgarganda ham, \"boshqa qurilmalardan chiqish\" bosilganda ham boshqa\n// qurilmalardagi sessiyalar yopiladi (backend: security.py -> \"pwd\" va \"ver\"),\n// bu qurilma esa yangi token oladi.\n// =====================================================================\nimport { useState } from 'react'\nimport { Link } from 'react-router'\n\nimport Field from '../components/Field.jsx'\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatDate } from '../utils.js'\n\nexport default function Profile() {\n  const { user } = useAuth()\n  return (\n    <>\n      <h1>Profil</h1>\n      <div className=\"profile-grid\">\n        <ProfileForm key={user.full_name} user={user} />\n        <PasswordForm />\n        <SessionsCard />\n      </div>\n      <p className=\"muted\">\n        Buyurtmalaringiz — <Link to=\"/orders\">Buyurtmalarim</Link> sahifasida.\n      </p>\n    </>\n  )\n}",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Asosiy <code>Profile</code> komponenti faqat kartalarni joylashtiradi.</p>\n<p><strong><code>key={user.full_name}</code></strong> — <code>key</code> faqat ro'yxatlar uchun emas. U o'zgarsa, React komponentni <strong>noldan</strong> yaratadi. Ism saqlangach, <code>ProfileForm</code> yangi ism bilan qayta yaratiladi va input dagi qiymat (<code>useState(user.full_name)</code>) ham yangilanadi.</p>\n<h2>2-qadam: shaxsiy ma'lumotlar</h2>\n<p><code>Profile.jsx</code> ning <strong>oxiriga</strong>:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Profile.jsx",
     "lang": "jsx",
     "code": "// ------------------------- Shaxsiy ma'lumotlar -------------------------\nfunction ProfileForm({ user }) {\n  const { updateProfile } = useAuth()\n  const toast = useToast()\n  const [fullName, setFullName] = useState(user.full_name)\n  const [errors, setErrors] = useState({})\n  const [saving, setSaving] = useState(false)\n\n  const changed = fullName.trim() !== user.full_name\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n    setErrors({})\n    setSaving(true)\n    try {\n      const updated = await updateProfile({ full_name: fullName })\n      toast(`Saqlandi: ${updated.full_name}`)\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  return (\n    <form className=\"card form\" onSubmit={handleSubmit} noValidate>\n      <h3>Shaxsiy ma'lumotlar</h3>\n      <Field label=\"Email (o'zgartirib bo'lmaydi)\">\n        <input type=\"email\" value={user.email} disabled />\n      </Field>\n      <Field label=\"Ism-familiya\" error={errors.full_name}>\n        <input autoComplete=\"name\" value={fullName} onChange={(e) => setFullName(e.target.value)} />\n      </Field>\n      <p className=\"muted small\">\n        Ro'yxatdan o'tgan: {formatDate(user.created_at)}\n        {user.is_admin && <span className=\"tag profile-tag\">admin</span>}\n      </p>\n      <div className=\"form-actions\">\n        {/* O'zgarish bo'lmasa — tugma o'chiq: serverga keraksiz so'rov yubormaymiz */}\n        <button type=\"submit\" className=\"btn btn-primary\" disabled={saving || !changed}>\n          {saving ? 'Saqlanmoqda...' : 'Saqlash'}\n        </button>\n      </div>\n    </form>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>changed</code></strong> — ism o'zgarmagan bo'lsa, tugma o'chiq. Serverga keraksiz so'rov yuborilmaydi.</li><li><code>updateProfile</code> <code>AuthContext</code> dagi <code>user</code> ni ham yangilaydi, shuning uchun menyudagi ism darhol o'zgaradi.</li><li>Email ni o'zgartirib bo'lmaydi (<code>disabled</code>). U foydalanuvchining \"login\"i.</li></ul>\n<h2>3-qadam: parolni o'zgartirish</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Profile.jsx",
     "lang": "jsx",
     "code": "// ------------------------- Parolni o'zgartirish -------------------------\nconst EMPTY = { current_password: '', new_password: '', new_password2: '' }\n\nfunction PasswordForm() {\n  const { changePassword } = useAuth()\n  const toast = useToast()\n  const [form, setForm] = useState(EMPTY)\n  const [errors, setErrors] = useState({})\n  const [saving, setSaving] = useState(false)\n\n  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n    // Takrorni faqat brauzer tekshiradi — serverga yangi parol bir marta boradi\n    if (form.new_password !== form.new_password2) {\n      setErrors({ new_password2: 'Parollar bir xil emas' })\n      return\n    }\n    setErrors({})\n    setSaving(true)\n    try {\n      await changePassword(form.current_password, form.new_password)\n      setForm(EMPTY)\n      toast(\"Parol o'zgartirildi. Boshqa qurilmalardagi sessiyalar yopildi.\")\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  return (\n    <form className=\"card form\" onSubmit={handleSubmit} noValidate>\n      <h3>Parolni o'zgartirish</h3>\n      <Field label=\"Joriy parol\" error={errors.current_password}>\n        <input name=\"current_password\" type=\"password\" autoComplete=\"current-password\" value={form.current_password} onChange={handleChange} />\n      </Field>\n      <Field label=\"Yangi parol (kamida 6 belgi)\" error={errors.new_password}>\n        <input name=\"new_password\" type=\"password\" autoComplete=\"new-password\" value={form.new_password} onChange={handleChange} />\n      </Field>\n      <Field label=\"Yangi parolni takrorlang\" error={errors.new_password2}>\n        <input name=\"new_password2\" type=\"password\" autoComplete=\"new-password\" value={form.new_password2} onChange={handleChange} />\n      </Field>\n      <p className=\"muted small\">Parol o'zgargach, boshqa qurilma va brauzerlarda qaytadan kirish kerak bo'ladi.</p>\n      <div className=\"form-actions\">\n        <button type=\"submit\" className=\"btn btn-primary\" disabled={saving}>\n          {saving ? 'Saqlanmoqda...' : \"Parolni o'zgartirish\"}\n        </button>\n      </div>\n    </form>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li>Joriy parol xato bo'lsa, server <strong>400</strong> qaytaradi (401 emas). 401 <code>api.js</code> da \"sessiya tugadi\" deb tushuniladi va foydalanuvchini tizimdan chiqarib yuborardi (6-dars).</li><li>Parol o'zgargach server <strong>barcha</strong> eski tokenlarni bekor qiladi va shu qurilma uchun yangi token beradi. <code>changePassword</code> uni saqlaydi, shuning uchun siz tizimda qolasiz.</li><li>Muvaffaqiyatdan keyin forma tozalanadi: <code>setForm(EMPTY)</code>.</li></ul>\n<h2>4-qadam: sessiyalar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/Profile.jsx",
     "lang": "jsx",
     "code": "// ------------------------- Sessiyalar -------------------------\nfunction SessionsCard() {\n  const { logoutOthers } = useAuth()\n  const toast = useToast()\n  const [busy, setBusy] = useState(false)\n\n  async function handleClick() {\n    if (!window.confirm(\"Boshqa barcha qurilma va brauzerlardagi sessiyalar yopilsinmi?\")) return\n    setBusy(true)\n    try {\n      await logoutOthers() // shu qurilma yangi token oladi — tizimda qolamiz\n      toast('Boshqa qurilmalardagi sessiyalar yopildi')\n    } catch (err) {\n      toast(err.message, 'error')\n    } finally {\n      setBusy(false)\n    }\n  }\n\n  return (\n    <section className=\"card form\">\n      <h3>Sessiyalar</h3>\n      <p className=\"muted small\">\n        Kutubxona yoki do'stingiz kompyuterida chiqishni unutdingizmi? Bu tugma boshqa\n        barcha qurilma va brauzerlardagi kirishlarni yopadi. Parol o'zgarmaydi, siz shu\n        yerda qolasiz.\n      </p>\n      <div className=\"form-actions\">\n        <button type=\"button\" className=\"btn btn-danger\" onClick={handleClick} disabled={busy}>\n          {busy ? 'Yopilmoqda...' : 'Boshqa qurilmalardan chiqish'}\n        </button>\n      </div>\n    </section>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<p>Tugma <code>token_version</code> ni oshiradi (6-dars). Boshqa qurilmalardagi tokenlar yaroqsiz bo'ladi, bu qurilma esa yangi token oladi. Parol o'zgarmaydi.</p>\n<h2>5-qadam: marshrut</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport RequireAuth from './components/RequireAuth.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Cart from './pages/Cart.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport MyOrders from './pages/MyOrders.jsx'\nimport Profile from './pages/Profile.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/cart\" element={<Cart />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Faqat tizimga kirganlar */}\n          <Route path=\"/orders\" element={<RequireAuth><MyOrders /></RequireAuth>} />\n          <Route path=\"/profile\" element={<RequireAuth><Profile /></RequireAuth>} />\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      16,
      34
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Menyudagi ismingizni (👤) bosing — profil sahifasi ochiladi.</li><li>Ismni o'zgartirib <strong>Saqlash</strong> ni bosing. Menyudagi ism ham darhol o'zgaradi. Ism o'zgarmasa, tugma o'chiq turadi.</li><li>Boshqa brauzerda yoki yashirin (incognito) oynada shu foydalanuvchi bilan kiring. Asosiy oynada parolni o'zgartiring. Ikkinchi oynada sahifani yangilang: u tizimdan chiqib qolgan. Asosiy oynada esa siz tizimdasiz.</li><li>Joriy parolni xato yozing — maydon ostida \"Parol noto'g'ri\" chiqadi va siz tizimdan chiqmaysiz.</li><li>Yana ikkinchi oynada kiring va asosiy oynada <strong>Boshqa qurilmalardan chiqish</strong> ni bosing. Natija 3-banddagi kabi bo'ladi, lekin parol o'zgarmaydi.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx\n│   │   │   ├── Profile.jsx  ◀ shu darsda\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/pages/Profile.jsx"
   ]
  },
  {
   "n": 24,
   "slug": "24-sharhlar",
   "title": "Sharhlar va yulduzcha baho",
   "module": "Frontend",
   "goal": "Baho tanlash komponentini yasash, kitob sahifasiga sharhlar bo'limini qo'shish va o'zgarishdan keyin o'rtacha bahoni yangilash.",
   "time": "45 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>12-darsda backend ga sharhlar API sini yozgan edik: har bir foydalanuvchi kitobga <strong>bitta</strong> sharh qoldiradi (UPSERT), uni tahrirlaydi yoki o'chiradi, admin esa istalgan sharhni o'chiradi. Endi kitob sahifasining pastiga sharhlar bo'limini qo'shamiz.</p>\n<h2>1-qadam: baho tanlash</h2>\n<p><code>Stars.jsx</code> ning <strong>oxiriga</strong> qo'shing:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Stars.jsx",
     "lang": "jsx",
     "code": "const LABELS = { 1: 'Yomon', 2: \"O'rtachadan past\", 3: \"O'rtacha\", 4: 'Yaxshi', 5: \"A'lo\" }\n\n// Tanlash: 5 ta tugma. Sichqoncha ustiga borganda — oldindan ko'rsatadi (hover),\n// bosilganda — onChange(n) chaqiriladi.\nexport function StarInput({ value, onChange }) {\n  const [hover, setHover] = useState(0)\n  const shown = hover || value // sichqoncha ustida bo'lsa — o'shani, aks holda tanlanganini\n\n  return (\n    <div className=\"star-input\" role=\"radiogroup\" aria-label=\"Baho\" onMouseLeave={() => setHover(0)}>\n      {[1, 2, 3, 4, 5].map((n) => (\n        <button\n          key={n}\n          type=\"button\"\n          role=\"radio\"\n          aria-checked={value === n}\n          aria-label={`${n} yulduz — ${LABELS[n]}`}\n          className={n <= shown ? 'on' : ''}\n          onMouseEnter={() => setHover(n)}\n          onClick={() => onChange(n)}\n        >\n          ★\n        </button>\n      ))}\n      <span className=\"muted small\">{shown ? LABELS[shown] : 'Baho tanlang'}</span>\n    </div>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>hover</code></strong> — sichqoncha qaysi yulduz ustida turibdi. <code>shown = hover || value</code>: ustida tursa o'shani, aks holda tanlanganini ko'rsatadi.</li><li><strong><code>[1, 2, 3, 4, 5].map(...)</code></strong> — 5 ta tugma. <code>n &lt;= shown</code> bo'lsa, yulduz sariq (<code>on</code> klassi).</li><li><strong><code>onMouseLeave</code></strong> — sichqoncha chiqib ketsa, oldindan ko'rsatish to'xtaydi.</li><li><strong><code>role=\"radiogroup\"</code>, <code>role=\"radio\"</code>, <code>aria-checked</code>, <code>aria-label</code></strong> — ekran o'quvchi dasturlar (ko'zi ojiz foydalanuvchilar uchun) bu 5 ta tugmani \"baho tanlash\" sifatida o'qiydi.</li></ul>\n<p>Endi 16-darsdagi <code>useState</code> importi ham ishlatildi.</p>\n<h2>2-qadam: sharhlar komponenti</h2>\n<p>Sharhlar bo'limi o'z ma'lumotini o'zi oladi va kitob sahifasiga bitta teg bilan qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Reviews.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// Reviews.jsx — KITOB SAHIFASIDAGI SHARHLAR\n// ---------------------------------------------------------------------\n//   GET    /api/books/{id}/reviews      — ro'yxat (hamma ko'radi)\n//   PUT    /api/books/{id}/reviews/me   — o'z sharhini yozish yoki tahrirlash\n//   DELETE /api/books/{id}/reviews/me   — o'z sharhini o'chirish\n//   DELETE /api/reviews/{id}            — admin: istalgan sharhni o'chirish\n// Har o'zgarishdan keyin onChange() chaqiriladi — kitob sahifasi o'rtacha\n// bahoni serverdan qayta oladi. Kitobni sotib olganlar sharhida\n// \"✓ Xarid qilgan\" belgisi chiqadi (review.purchased).\n// =====================================================================\nimport { useEffect, useState } from 'react'\nimport { Link } from 'react-router'\n\nimport { api } from '../api.js'\nimport { useAuth } from '../context/AuthContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatDate } from '../utils.js'\nimport Field from './Field.jsx'\nimport { StarInput, Stars } from './Stars.jsx'\n\nconst EMPTY = { rating: 0, text: '' }\n\nexport default function Reviews({ bookId, onChange }) {\n  const { user } = useAuth()\n  const toast = useToast()\n  const [reviews, setReviews] = useState(null)\n  const [form, setForm] = useState(EMPTY)\n  const [errors, setErrors] = useState({})\n  const [saving, setSaving] = useState(false)\n\n  // Ro'yxatda foydalanuvchining o'z sharhi bormi?\n  const myReview = user && reviews?.find((review) => review.user.id === user.id)\n\n  function load() {\n    return api(`/books/${bookId}/reviews`)\n      .then(setReviews)\n      .catch((err) => toast(err.message, 'error'))\n  }\n\n  useEffect(() => {\n    setReviews(null)\n    load()\n  }, [bookId])\n\n  // O'z sharhi bo'lsa — forma uning qiymatlari bilan to'ladi (tahrirlash uchun)\n  useEffect(() => {\n    setForm(myReview ? { rating: myReview.rating, text: myReview.text } : EMPTY)\n    setErrors({})\n  }, [myReview?.id, myReview?.updated_at])\n\n  async function afterChange(message) {\n    toast(message)\n    await load()\n    onChange() // o'rtacha baho o'zgardi\n  }",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>myReview</code></strong> — ro'yxatdagi foydalanuvchining o'z sharhi. Bor bo'lsa, forma \"tahrirlash\" rejimiga o'tadi.</li><li><strong>Ikkinchi <code>useEffect</code></strong> — o'z sharhi topilsa, forma uning bahosi va matni bilan to'ldiriladi. Bog'liqliklar <code>[myReview?.id, myReview?.updated_at]</code>: sharh yangilanganda <code>updated_at</code> o'zgaradi va forma qayta to'ldiriladi. <code>[myReview]</code> deb yozilsa, har yuklashda yangi obyekt kelgani uchun effekt keraksiz ishlardi.</li><li><strong><code>afterChange</code></strong> — har o'zgarishdan keyin ro'yxat qayta olinadi va <strong><code>onChange()</code></strong> chaqiriladi. Kitob sahifasi o'rtacha bahoni serverdan qayta oladi.</li></ul>\n<h3>Yuborish va o'chirish</h3>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Reviews.jsx",
     "lang": "jsx",
     "code": "  async function handleSubmit(event) {\n    event.preventDefault()\n    if (!form.rating) {\n      setErrors({ rating: 'Yulduzchalardan birini tanlang' }) // server ham tekshiradi\n      return\n    }\n    setErrors({})\n    setSaving(true)\n    try {\n      await api(`/books/${bookId}/reviews/me`, { method: 'PUT', body: form })\n      await afterChange(myReview ? 'Sharhingiz yangilandi' : \"Sharhingiz qo'shildi. Rahmat!\")\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  async function handleDelete(review) {\n    const mine = review.user.id === user.id\n    const question = mine ? \"Sharhingiz o'chirilsinmi?\" : `${review.user.full_name} sharhi o'chirilsinmi?`\n    if (!window.confirm(question)) return\n    try {\n      // O'zinikini — /me orqali, adminlik bilan boshqanikini — sharh id si orqali\n      await api(mine ? `/books/${bookId}/reviews/me` : `/reviews/${review.id}`, { method: 'DELETE' })\n      await afterChange(\"Sharh o'chirildi\")\n    } catch (err) {\n      toast(err.message, 'error')\n    }\n  }",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>PUT .../reviews/me</code></strong> — sharh bo'lmasa yaratadi, bo'lsa yangilaydi (12-darsdagi UPSERT). Shuning uchun frontend da \"yangi\" va \"tahrirlash\" uchun alohida so'rov kerak emas.</li><li>Baho tanlanmagan bo'lsa, so'rov yuborilmaydi. Server ham baribir tekshiradi, bu faqat tezroq javob uchun.</li><li><strong>O'chirish:</strong> o'z sharhi <code>/books/{id}/reviews/me</code> orqali, admin boshqaning sharhini <code>/reviews/{id}</code> orqali o'chiradi.</li></ul>\n<h3>Ko'rinish</h3>"
    },
    {
     "type": "code",
     "path": "frontend/src/components/Reviews.jsx",
     "lang": "jsx",
     "code": "  return (\n    <section className=\"card reviews\" id=\"reviews\">\n      <h2>\n        Sharhlar {reviews && <span className=\"muted\">({reviews.length})</span>}\n      </h2>\n\n      {user ? (\n        <form className=\"review-form form\" onSubmit={handleSubmit} noValidate>\n          <h3>{myReview ? 'Sizning sharhingiz' : 'Sharh qoldiring'}</h3>\n          {/* Field ishlatilmadi: u <label> — ichidagi yulduz tugmalarini \"bosib\" yuboradi */}\n          <div className={`field ${errors.rating ? 'has-error' : ''}`}>\n            <span className=\"field-label\">Bahoingiz</span>\n            <StarInput value={form.rating} onChange={(rating) => setForm({ ...form, rating })} />\n            {errors.rating && <small className=\"field-error\">{errors.rating}</small>}\n          </div>\n          <Field label=\"Fikringiz (ixtiyoriy)\" error={errors.text}>\n            <textarea\n              rows=\"3\"\n              maxLength={1000}\n              placeholder=\"Kitob sizga yoqdimi? Nimasi bilan?\"\n              value={form.text}\n              onChange={(e) => setForm({ ...form, text: e.target.value })}\n            />\n          </Field>\n          <div className=\"form-actions\">\n            <button type=\"submit\" className=\"btn btn-primary\" disabled={saving}>\n              {saving ? 'Saqlanmoqda...' : myReview ? 'Yangilash' : 'Yuborish'}\n            </button>\n            {myReview && (\n              <button type=\"button\" className=\"btn btn-danger\" onClick={() => handleDelete(myReview)}>O'chirish</button>\n            )}\n          </div>\n        </form>\n      ) : (\n        <p className=\"muted\">\n          Sharh yozish uchun <Link to={`/login?next=/books/${bookId}`}>tizimga kiring</Link>.\n        </p>\n      )}\n\n      {!reviews ? (\n        <p className=\"muted\">Yuklanmoqda...</p>\n      ) : reviews.length === 0 ? (\n        <p className=\"muted\">Hali sharh yo'q. Birinchi bo'lib fikr bildiring!</p>\n      ) : (\n        <ul className=\"review-list\">\n          {reviews.map((review) => {\n            const mine = review.user.id === user?.id\n            return (\n              <li key={review.id} className={mine ? 'review review-mine' : 'review'}>\n                <div className=\"review-head\">\n                  <strong>{review.user.full_name}</strong>\n                  {mine && <span className=\"tag\">siz</span>}\n                  {/* purchased — server buyurtmalardan hisoblaydi (models.py: Review.purchased) */}\n                  {review.purchased && (\n                    <span className=\"tag tag-purchased\" title=\"Bu kitobni do'konimizdan sotib olgan\">✓ Xarid qilgan</span>\n                  )}\n                  <Stars value={review.rating} small />\n                  <span className=\"muted small\">\n                    {formatDate(review.updated_at)}\n                    {review.updated_at !== review.created_at && ' · tahrirlangan'}\n                  </span>\n                  {/* Admin boshqalarning sharhini o'chira oladi (o'zinikini — formadagi tugma bilan) */}\n                  {user?.is_admin && !mine && (\n                    <button type=\"button\" className=\"btn btn-danger btn-sm review-delete\" onClick={() => handleDelete(review)}>\n                      O'chirish\n                    </button>\n                  )}\n                </div>\n                {review.text && <p className=\"review-text\">{review.text}</p>}\n              </li>\n            )\n          })}\n        </ul>\n      )}\n    </section>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li>Mehmonga forma o'rniga \"tizimga kiring\" havolasi ko'rsatiladi. <code>?next=</code> tufayli kirgandan keyin shu kitobga qaytadi.</li><li><strong><code>id=\"reviews\"</code></strong> — kitob sahifasining tepasidagi <code>href=\"#reviews\"</code> havolasi shu bo'limga olib boradi.</li><li><strong>Shartli zanjir</strong> <code>!reviews ? ... : reviews.length === 0 ? ... : ...</code> — yuklanmoqda, bo'sh va ro'yxat holatlari.</li><li><strong><code>✓ Xarid qilgan</code></strong> — <code>review.purchased</code> ni server hisoblaydi (12-dars, <code>column_property</code>): muallif shu kitobni buyurtma qilgan va buyurtma bekor qilinmagan.</li><li><code>updated_at !== created_at</code> bo'lsa, \"tahrirlangan\" yozuvi chiqadi.</li></ul>\n<h2>3-qadam: kitob sahifasiga ulash</h2>\n<p><code>BookDetail.jsx</code> ga import va fayl oxiriga <code>&lt;Reviews /&gt;</code> qo'shiladi:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/BookDetail.jsx",
     "lang": "jsx",
     "code": "// Bitta kitob sahifasi:  /books/5  (ma'lumot, savatchaga qo'shish, sharhlar)\nimport { useEffect, useState } from 'react'\nimport { Link, useParams } from 'react-router'\n\nimport { api } from '../api.js'\nimport BookCover from '../components/BookCover.jsx'\nimport Reviews from '../components/Reviews.jsx'\nimport { Stars } from '../components/Stars.jsx'\nimport { useCart } from '../context/CartContext.jsx'\nimport { useToast } from '../context/ToastContext.jsx'\nimport { formatPrice, formatRating } from '../utils.js'\n\nexport default function BookDetail() {\n  const { id } = useParams() // URL dagi :id qismi\n  const { add, items } = useCart()\n  const toast = useToast()\n\n  const [book, setBook] = useState(null)\n  const [error, setError] = useState('')\n  const [quantity, setQuantity] = useState(1)\n\n  const loadBook = () => api(`/books/${id}`).then(setBook).catch((err) => setError(err.message))\n\n  useEffect(() => {\n    setBook(null)\n    setError('')\n    loadBook()\n  }, [id])\n\n  if (error) {\n    return (\n      <div className=\"card center\">\n        <h2>{error}</h2>\n        <Link to=\"/\">Katalogga qaytish</Link>\n      </div>\n    )\n  }\n  if (!book) return <p className=\"muted center\">Yuklanmoqda...</p>\n\n  const inCart = items.find((item) => item.id === book.id)?.quantity || 0\n  const canAdd = book.stock - inCart // savatchadagini hisobga olib, yana nechta qo'shsa bo'ladi\n\n  function handleAdd() {\n    add(book, quantity)\n    toast(`\"${book.title}\" (${quantity} dona) savatchaga qo'shildi`)\n    setQuantity(1)\n  }\n\n  return (\n    <>\n      <Link to=\"/\" className=\"back-link\">← Katalog</Link>\n      <div className=\"card book-detail\">\n        <BookCover book={book} size=\"lg\" />\n        <div className=\"book-info\">\n          {book.category && <span className=\"tag\">{book.category.name}</span>}\n          <h1>{book.title}</h1>\n          <p className=\"book-author\">{book.author}</p>\n          {book.rating_count > 0 ? (\n            <a href=\"#reviews\" className=\"rating-summary\">\n              <Stars value={book.rating_avg} /> <strong>{formatRating(book.rating_avg)}</strong>\n              <span className=\"muted\"> · {book.rating_count} ta sharh</span>\n            </a>\n          ) : (\n            <p className=\"muted small\">Hali baho qo'yilmagan</p>\n          )}\n          <p className=\"price price-lg\">{formatPrice(book.price)}</p>\n          <p className={book.stock > 0 ? 'in-stock' : 'out-of-stock'}>\n            {book.stock > 0 ? `Omborda: ${book.stock} dona` : 'Hozircha tugagan'}\n          </p>\n\n          {canAdd > 0 ? (\n            <div className=\"add-row\">\n              <input\n                type=\"number\"\n                min=\"1\"\n                max={canAdd}\n                value={quantity}\n                onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, canAdd)))}\n              />\n              <button type=\"button\" className=\"btn btn-primary\" onClick={handleAdd}>Savatchaga qo'shish</button>\n            </div>\n          ) : (\n            book.stock > 0 && <p className=\"muted\">Ombordagi hamma nusxa savatchangizda.</p>\n          )}\n          {inCart > 0 && <p><Link to=\"/cart\">Savatchada: {inCart} dona → savatchaga o'tish</Link></p>}\n\n          {book.description && (\n            <>\n              <h3>Tavsif</h3>\n              <p className=\"description\">{book.description}</p>\n            </>\n          )}\n        </div>\n      </div>\n\n      {/* Sharh qo'shilsa/o'chirilsa — kitobni qayta olamiz: o'rtacha baho yangilanadi */}\n      <Reviews bookId={book.id} onChange={loadBook} />\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      1,
      7,
      95,
      96,
      97
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p><strong><code>onChange={loadBook}</code></strong> — 19-darsda <code>loadBook</code> ni alohida funksiya qilib yozganimiz shu yerda kerak bo'ldi. Sharh qo'shilganda <code>Reviews</code> kitob sahifasiga \"o'zgardi\" deb xabar beradi va u kitobni qayta yuklaydi. Yuqoridagi yulduzchalar va sharhlar soni darhol yangilanadi.</p>\n<p>Bu <strong>\"holatni yuqoriga ko'tarish\"</strong> (lifting state up) usuli: farzand komponent ota komponentdagi ma'lumotni o'zi o'zgartirmaydi, unga funksiya orqali xabar beradi.</p>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Tizimdan chiqib \"O'tkan kunlar\" sahifasini oching. Pastda 3 ta namuna sharh va \"tizimga kiring\" havolasi bor.</li><li>Kiring. Forma chiqadi. Baho tanlamasdan yuboring — \"Yulduzchalardan birini tanlang\".</li><li>Sichqonchani yulduzlar ustida yurgizing — ular sariq bo'lib, yonida \"Yaxshi\", \"A'lo\" kabi yozuvlar chiqadi. 5 yulduz va matn bilan yuboring. Sharhingiz \"siz\" belgisi bilan ro'yxatga qo'shiladi, tepadagi sharhlar soni 4 ga oshadi va o'rtacha baho o'zgaradi.</li><li>Bahoni o'zgartirib <strong>Yangilash</strong> ni bosing — sharh \"tahrirlangan\" bo'ladi. <strong>O'chirish</strong> ni bosing — sharh yo'qoladi.</li><li>Shu kitobni buyurtma qilib, yana sharh yozing — yonida \"✓ Xarid qilgan\" belgisi chiqadi.</li><li>Admin bilan kiring. Boshqalarning sharhi yonida \"O'chirish\" tugmasi bor.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx\n│   │   │   ├── Reviews.jsx  ◀ shu darsda\n│   │   │   └── Stars.jsx  ◀ shu darsda\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── BookDetail.jsx  ◀ shu darsda\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx\n│   │   │   ├── Profile.jsx\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/components/Reviews.jsx",
    "frontend/src/components/Stars.jsx",
    "frontend/src/pages/BookDetail.jsx"
   ]
  },
  {
   "n": 25,
   "slug": "25-admin-panel",
   "title": "Admin panel: statistika, kategoriyalar, foydalanuvchilar",
   "module": "Frontend",
   "goal": "Ichki (nested) marshrutlar bilan admin panel qobig'ini yasash, statistika, kategoriyalar CRUD va foydalanuvchilar sahifalarini yozish.",
   "time": "50 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Admin panelda chap tomonda doim menyu turadi, o'ng tomonda esa tanlangan bo'lim almashadi. Buning uchun React Router da <strong>ichki marshrutlar</strong> (nested routes) bor:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">/admin             → AdminLayout + AdminDashboard\n/admin/categories  → AdminLayout + AdminCategories\n/admin/users       → AdminLayout + AdminUsers</code></pre>\n<p><code>AdminLayout</code> bir marta chiziladi, ichidagi <code>&lt;Outlet /&gt;</code> o'rniga esa manzilga mos sahifa qo'yiladi.</p>\n<h2>1-qadam: panel qobig'i</h2>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "New-Item -ItemType Directory -Force src\\pages\\admin"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminLayout.jsx",
     "lang": "jsx",
     "code": "// Admin panel \"qobig'i\": chapda menyu, o'ngda tanlangan bo'lim (<Outlet />)\nimport { NavLink, Outlet } from 'react-router'\n\nexport default function AdminLayout() {\n  return (\n    <div className=\"admin-layout\">\n      <aside className=\"card admin-sidebar\">\n        <h3>Admin panel</h3>\n        {/* end — faqat aynan /admin da \"active\" bo'lsin (/admin/books da emas) */}\n        <NavLink to=\"/admin\" end>📊 Statistika</NavLink>\n        <NavLink to=\"/admin/books\">📚 Kitoblar</NavLink>\n        <NavLink to=\"/admin/categories\">🏷️ Kategoriyalar</NavLink>\n        <NavLink to=\"/admin/orders\">📦 Buyurtmalar</NavLink>\n        <NavLink to=\"/admin/users\">👥 Foydalanuvchilar</NavLink>\n      </aside>\n      <section className=\"admin-content\">\n        <Outlet /> {/* App.jsx dagi ichki Route lar shu yerda chiqadi */}\n      </section>\n    </div>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>&lt;Outlet /&gt;</code></strong> — \"ichki sahifa shu yerda chiqadi\" degan joy.</li><li><strong><code>end</code></strong> — \"Statistika\" faqat aynan <code>/admin</code> da faol bo'ladi. Usiz <code>/admin/books</code> da ham faol ko'rinardi.</li></ul>\n<h2>2-qadam: statistika</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminDashboard.jsx",
     "lang": "jsx",
     "code": "// Admin bosh sahifasi: GET /api/admin/stats\nimport { useEffect, useState } from 'react'\nimport { Link } from 'react-router'\n\nimport { api } from '../../api.js'\nimport { formatPrice } from '../../utils.js'\n\nexport default function AdminDashboard() {\n  const [stats, setStats] = useState(null)\n  const [error, setError] = useState('')\n\n  useEffect(() => {\n    api('/admin/stats').then(setStats).catch((err) => setError(err.message))\n  }, [])\n\n  if (error) return <p className=\"alert alert-error\">{error}</p>\n  if (!stats) return <p className=\"muted\">Yuklanmoqda...</p>\n\n  const cards = [\n    { label: 'Kitoblar', value: stats.books, link: '/admin/books' },\n    { label: 'Foydalanuvchilar', value: stats.users, link: '/admin/users' },\n    { label: 'Buyurtmalar', value: stats.orders, link: '/admin/orders' },\n    { label: 'Yangi buyurtmalar', value: stats.new_orders, link: '/admin/orders', accent: stats.new_orders > 0 },\n    { label: 'Tushum', value: formatPrice(stats.revenue) },\n  ]\n\n  return (\n    <>\n      <h1>Statistika</h1>\n      <div className=\"stat-grid\">\n        {cards.map((card) => {\n          const content = (\n            <>\n              <span className=\"stat-value\">{card.value}</span>\n              <span className=\"stat-label\">{card.label}</span>\n            </>\n          )\n          return card.link ? (\n            <Link key={card.label} to={card.link} className={`card stat-card ${card.accent ? 'accent' : ''}`}>{content}</Link>\n          ) : (\n            <div key={card.label} className=\"card stat-card\">{content}</div>\n          )\n        })}\n      </div>\n\n      <div className=\"card\">\n        <h3>⚠️ Tugayotgan kitoblar (3 donadan kam)</h3>\n        {stats.low_stock.length === 0 ? (\n          <p className=\"muted\">Hammasi yetarli.</p>\n        ) : (\n          <table className=\"table\">\n            <thead>\n              <tr><th>Kitob</th><th>Qoldiq</th></tr>\n            </thead>\n            <tbody>\n              {stats.low_stock.map((book) => (\n                <tr key={book.id}>\n                  <td>{book.title}</td>\n                  <td className={book.stock === 0 ? 'out-of-stock' : 'low-stock'}>\n                    {book.stock === 0 ? 'Tugagan' : `${book.stock} dona`}\n                  </td>\n                </tr>\n              ))}\n            </tbody>\n          </table>\n        )}\n      </div>\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li>Ma'lumot 13-darsdagi <code>GET /api/admin/stats</code> dan keladi.</li><li><strong><code>cards</code> massivi</strong> — beshta bir xil ko'rinishli karta uchun beshta JSX bloki yozish o'rniga, ma'lumot massivga yig'ilib, <code>map</code> bilan chiziladi. Yangi karta qo'shish uchun massivga bitta qator qo'shish kifoya.</li><li><code>link</code> bor kartalar havola (<code>Link</code>), yo'qlari oddiy <code>div</code> bo'ladi. <code>accent</code> — yangi buyurtmalar bo'lsa, karta ajralib turadi.</li></ul>\n<h2>3-qadam: kategoriyalar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminCategories.jsx",
     "lang": "jsx",
     "code": "// Kategoriyalarni boshqarish: bitta forma — qo'shish va tahrirlash uchun\nimport { useEffect, useState } from 'react'\n\nimport { api } from '../../api.js'\nimport Field from '../../components/Field.jsx'\nimport { useToast } from '../../context/ToastContext.jsx'\n\nexport default function AdminCategories() {\n  const toast = useToast()\n  const [categories, setCategories] = useState([])\n  const [name, setName] = useState('')\n  const [editingId, setEditingId] = useState(null) // null — yangi qo'shish rejimi\n  const [error, setError] = useState('')\n\n  const load = () => api('/categories').then(setCategories).catch((err) => toast(err.message, 'error'))\n\n  useEffect(() => {\n    load()\n  }, []) // eslint-disable-line react-hooks/exhaustive-deps\n\n  function resetForm() {\n    setName('')\n    setEditingId(null)\n    setError('')\n  }\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n    setError('')\n    try {\n      if (editingId) {\n        await api(`/categories/${editingId}`, { method: 'PUT', body: { name } })\n        toast('Kategoriya yangilandi')\n      } else {\n        await api('/categories', { method: 'POST', body: { name } })\n        toast(\"Kategoriya qo'shildi\")\n      }\n      resetForm()\n      load()\n    } catch (err) {\n      setError(err.fields.name || err.message)\n    }\n  }\n\n  async function handleDelete(category) {\n    const warning = category.book_count > 0 ? `\\n${category.book_count} ta kitob kategoriyasiz qoladi.` : ''\n    if (!window.confirm(`\"${category.name}\" o'chirilsinmi?${warning}`)) return\n    try {\n      await api(`/categories/${category.id}`, { method: 'DELETE' })\n      toast(\"Kategoriya o'chirildi\")\n      if (editingId === category.id) resetForm()\n      load()\n    } catch (err) {\n      toast(err.message, 'error')\n    }\n  }\n\n  return (\n    <>\n      <h1>Kategoriyalar</h1>\n      <form className=\"card inline-form\" onSubmit={handleSubmit} noValidate>\n        <Field label={editingId ? 'Yangi nom' : \"Yangi kategoriya\"} error={error}>\n          <input value={name} onChange={(e) => setName(e.target.value)} placeholder=\"masalan: Psixologiya\" />\n        </Field>\n        <button type=\"submit\" className=\"btn btn-primary\">{editingId ? 'Saqlash' : \"Qo'shish\"}</button>\n        {editingId && <button type=\"button\" className=\"btn btn-light\" onClick={resetForm}>Bekor qilish</button>}\n      </form>\n\n      <div className=\"card\">\n        <table className=\"table\">\n          <thead>\n            <tr><th>Nomi</th><th>Kitoblar</th><th></th></tr>\n          </thead>\n          <tbody>\n            {categories.map((category) => (\n              <tr key={category.id} className={editingId === category.id ? 'row-active' : ''}>\n                <td>{category.name}</td>\n                <td>{category.book_count}</td>\n                <td className=\"actions\">\n                  <button\n                    type=\"button\"\n                    className=\"btn btn-light btn-sm\"\n                    onClick={() => {\n                      setEditingId(category.id)\n                      setName(category.name)\n                      setError('')\n                    }}\n                  >\n                    Tahrirlash\n                  </button>\n                  <button type=\"button\" className=\"btn btn-danger btn-sm\" onClick={() => handleDelete(category)}>O'chirish</button>\n                </td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n      </div>\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong>Bitta forma ikki ish qiladi:</strong> <code>editingId === null</code> bo'lsa — qo'shish (<code>POST</code>), aks holda — tahrirlash (<code>PUT</code>). \"Tahrirlash\" bosilganda nom formaga ko'chiriladi.</li><li><strong><code>err.fields.name || err.message</code></strong> — \"Bu nom band\" kabi maydon xatosi bo'lsa o'sha, bo'lmasa umumiy xabar.</li><li>O'chirishdan oldin ogohlantirish: kategoriyada kitoblar bo'lsa, ular <strong>kategoriyasiz</strong> qolishi aytiladi (8-darsdagi <code>ondelete=\"SET NULL\"</code>).</li><li><strong><code>eslint-disable-line</code></strong> izohi — kod tekshiruvchi vositaga \"bu bog'liqlik ataylab yozilmadi\" degan belgi. Bizda ESLint o'rnatilmagan, izoh hech narsaga ta'sir qilmaydi.</li></ul>\n<h2>4-qadam: foydalanuvchilar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminUsers.jsx",
     "lang": "jsx",
     "code": "// Foydalanuvchilar ro'yxati (faqat ko'rish): GET /api/admin/users\nimport { useEffect, useState } from 'react'\n\nimport { api } from '../../api.js'\nimport { formatDate } from '../../utils.js'\n\nexport default function AdminUsers() {\n  const [users, setUsers] = useState(null)\n  const [error, setError] = useState('')\n\n  useEffect(() => {\n    api('/admin/users').then(setUsers).catch((err) => setError(err.message))\n  }, [])\n\n  if (error) return <p className=\"alert alert-error\">{error}</p>\n  if (!users) return <p className=\"muted\">Yuklanmoqda...</p>\n\n  return (\n    <>\n      <h1>Foydalanuvchilar</h1>\n      <div className=\"card table-wrap\">\n        <table className=\"table\">\n          <thead>\n            <tr><th>Ism</th><th>Email</th><th>Roli</th><th>Buyurtmalar</th><th>Ro'yxatdan o'tgan</th></tr>\n          </thead>\n          <tbody>\n            {users.map((user) => (\n              <tr key={user.id}>\n                <td>{user.full_name}</td>\n                <td>{user.email}</td>\n                <td>{user.is_admin ? <span className=\"tag tag-admin\">Admin</span> : <span className=\"tag\">Mijoz</span>}</td>\n                <td>{user.order_count}</td>\n                <td className=\"muted small\">{formatDate(user.created_at)}</td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n      </div>\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<p>Faqat ko'rish uchun jadval. <code>order_count</code> 13-darsda <code>LEFT JOIN</code> + <code>GROUP BY</code> bilan hisoblangan edi.</p>\n<h2>5-qadam: marshrutlar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport RequireAuth from './components/RequireAuth.jsx'\nimport AdminCategories from './pages/admin/AdminCategories.jsx'\nimport AdminDashboard from './pages/admin/AdminDashboard.jsx'\nimport AdminLayout from './pages/admin/AdminLayout.jsx'\nimport AdminUsers from './pages/admin/AdminUsers.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Cart from './pages/Cart.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport MyOrders from './pages/MyOrders.jsx'\nimport Profile from './pages/Profile.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/cart\" element={<Cart />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Faqat tizimga kirganlar */}\n          <Route path=\"/orders\" element={<RequireAuth><MyOrders /></RequireAuth>} />\n          <Route path=\"/profile\" element={<RequireAuth><Profile /></RequireAuth>} />\n\n          {/* Faqat admin. Ichki (nested) marshrutlar AdminLayout dagi <Outlet /> o'rnida chiqadi */}\n          <Route path=\"/admin\" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>\n            <Route index element={<AdminDashboard />} />\n            <Route path=\"categories\" element={<AdminCategories />} />\n            <Route path=\"users\" element={<AdminUsers />} />\n          </Route>\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      11,
      12,
      13,
      14,
      40,
      41,
      42,
      43,
      44,
      45,
      46
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li>Ichki <code>Route</code> lar ota <code>Route</code> ning <strong>ichiga</strong> yoziladi. Ularning <code>path</code> i nisbiy: <code>\"categories\"</code> → <code>/admin/categories</code>.</li><li><strong><code>index</code></strong> — ota manzilning o'zi (<code>/admin</code>) ochilganda chiqadigan sahifa.</li><li><strong><code>&lt;RequireAuth admin&gt;</code></strong> butun guruhni bitta joyda qo'riqlaydi. Har bir ichki sahifaga alohida yozish shart emas, xuddi 13-darsdagi <code>APIRouter(dependencies=[...])</code> kabi.</li></ul>\n<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li>Oddiy foydalanuvchi bilan <a href=\"http://localhost:5173/admin\" target=\"_blank\" rel=\"noopener\">/admin</a> ni oching — \"⛔ Ruxsat yo'q\". Tizimdan chiqqan bo'lsangiz — kirish sahifasi.</li><li>Admin bilan kiring va menyudagi <strong>Admin panel</strong> ni bosing. Statistika kartalari va \"Tugayotgan kitoblar\" jadvali chiqadi.</li><li><strong>Kategoriyalar:</strong> \"Psixologiya\" ni qo'shing. Xuddi shu nomni yana qo'shing — \"band\" xatosi chiqadi. Nomini tahrirlang, keyin o'chiring.</li><li><strong>Foydalanuvchilar:</strong> ro'yxatda siz ro'yxatdan o'tkazgan foydalanuvchilar va ularning buyurtmalari soni bor.</li><li>\"Kitoblar\" va \"Buyurtmalar\" bo'limlari hozircha 404 ko'rsatadi. Ularni keyingi darsda yozamiz.</li></ol></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx\n│   │   │   ├── Reviews.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── admin/\n│   │   │   │   ├── AdminCategories.jsx  ◀ shu darsda\n│   │   │   │   ├── AdminDashboard.jsx  ◀ shu darsda\n│   │   │   │   ├── AdminLayout.jsx  ◀ shu darsda\n│   │   │   │   └── AdminUsers.jsx  ◀ shu darsda\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx\n│   │   │   ├── Profile.jsx\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/pages/admin/AdminCategories.jsx",
    "frontend/src/pages/admin/AdminDashboard.jsx",
    "frontend/src/pages/admin/AdminLayout.jsx",
    "frontend/src/pages/admin/AdminUsers.jsx"
   ]
  },
  {
   "n": 26,
   "slug": "26-admin-kitoblar",
   "title": "Admin: kitoblar (muqova bilan) va buyurtmalar",
   "module": "Frontend",
   "goal": "Kitob qo'shish va tahrirlash formasini muqova yuklash bilan yasash, buyurtmalar holatini boshqarish va frontend ni yakunlash.",
   "time": "55 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Frontend ning oxirgi ikki sahifasi. Kitoblar sahifasida yangi narsa bor: <strong>fayl yuklash</strong>.</p>\n<p>10-darsda backend da muqova uchun alohida manzil yozgan edik (<code>POST /api/books/{id}/cover</code>). Fayl JSON ichida yuborilmaydi, buning uchun <code>multipart/form-data</code> formati kerak. Shuning uchun saqlash ikki qadamda bo'ladi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">1) POST /api/books  yoki  PUT /api/books/{id}   ← JSON: nom, muallif, narx...\n2) POST /api/books/{id}/cover                   ← FormData: rasm fayli (tanlangan bo'lsa)</code></pre>\n<h2>1-qadam: kitoblar ro'yxati</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminBooks.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// AdminBooks.jsx — KITOBLARNI BOSHQARISH (CRUD + muqova yuklash)\n// ---------------------------------------------------------------------\n// Saqlash ikki qadamda:\n//   1) POST /api/books  yoki  PUT /api/books/{id}   — JSON (matn va raqamlar)\n//   2) POST /api/books/{id}/cover                   — FormData (rasm fayli)\n// Fayl JSON ichida yuborilmaydi — buning uchun \"multipart/form-data\" format kerak.\n// =====================================================================\nimport { useCallback, useEffect, useState } from 'react'\n\nimport { api } from '../../api.js'\nimport BookCover from '../../components/BookCover.jsx'\nimport Field from '../../components/Field.jsx'\nimport { useToast } from '../../context/ToastContext.jsx'\nimport { formatPrice } from '../../utils.js'\n\nconst MAX_COVER_MB = 2\nconst EMPTY_FORM = { title: '', author: '', description: '', price: '', stock: '', category_id: '' }\n\nexport default function AdminBooks() {\n  const toast = useToast()\n  const [books, setBooks] = useState([])\n  const [categories, setCategories] = useState([])\n  const [search, setSearch] = useState('')\n  const [editing, setEditing] = useState(null) // null — forma yopiq, {} — yangi kitob, {...book} — tahrirlash\n\n  const loadBooks = useCallback(() => {\n    const query = new URLSearchParams({ limit: 100, sort: 'title' })\n    if (search.trim()) query.set('q', search.trim())\n    api(`/books?${query}`)\n      .then((data) => setBooks(data.items))\n      .catch((err) => toast(err.message, 'error'))\n  }, [search, toast])\n\n  // Qidiruv o'zgarsa — 300 ms kutib, qayta yuklaymiz\n  useEffect(() => {\n    const timer = setTimeout(loadBooks, 300)\n    return () => clearTimeout(timer)\n  }, [loadBooks])\n\n  useEffect(() => {\n    api('/categories').then(setCategories).catch(() => {})\n  }, [])\n\n  async function handleDelete(book) {\n    if (!window.confirm(`\"${book.title}\" o'chirilsinmi? Bu amalni qaytarib bo'lmaydi.`)) return\n    try {\n      await api(`/books/${book.id}`, { method: 'DELETE' })\n      toast(\"Kitob o'chirildi\")\n      loadBooks()\n    } catch (err) {\n      toast(err.message, 'error')\n    }\n  }\n\n  return (\n    <>\n      <div className=\"page-head\">\n        <h1>Kitoblar</h1>\n        {!editing && <button type=\"button\" className=\"btn btn-primary\" onClick={() => setEditing({})}>+ Yangi kitob</button>}\n      </div>\n\n      {editing && (\n        <BookForm\n          key={editing.id || 'new'} // boshqa kitob tanlansa — forma noldan yaratiladi\n          book={editing}\n          categories={categories}\n          onCancel={() => setEditing(null)}\n          onSaved={() => {\n            setEditing(null)\n            loadBooks()\n          }}\n        />\n      )}\n\n      <div className=\"card\">\n        <div className=\"toolbar\">\n          <input type=\"search\" placeholder=\"🔍 Nomi yoki muallif...\" value={search} onChange={(e) => setSearch(e.target.value)} />\n          <span className=\"muted\">{books.length} ta</span>\n        </div>\n        <div className=\"table-wrap\">\n          <table className=\"table\">\n            <thead>\n              <tr><th></th><th>Kitob</th><th>Kategoriya</th><th>Narx</th><th>Qoldiq</th><th></th></tr>\n            </thead>\n            <tbody>\n              {books.map((book) => (\n                <tr key={book.id}>\n                  <td><BookCover book={book} size=\"xs\" /></td>\n                  <td>\n                    <strong>{book.title}</strong>\n                    <div className=\"muted small\">{book.author}</div>\n                  </td>\n                  <td>{book.category?.name || <span className=\"muted\">—</span>}</td>\n                  <td className=\"nowrap\">{formatPrice(book.price)}</td>\n                  <td className={book.stock === 0 ? 'out-of-stock' : book.stock <= 3 ? 'low-stock' : ''}>{book.stock}</td>\n                  <td className=\"actions\">\n                    <button type=\"button\" className=\"btn btn-light btn-sm\" onClick={() => setEditing(book)}>Tahrirlash</button>\n                    <button type=\"button\" className=\"btn btn-danger btn-sm\" onClick={() => handleDelete(book)}>O'chirish</button>\n                  </td>\n                </tr>\n              ))}\n            </tbody>\n          </table>\n        </div>\n      </div>\n    </>\n  )\n}",
     "mode": "part",
     "hint": "new",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong><code>editing</code></strong> state uch xil qiymat oladi: <code>null</code> — forma yopiq, <code>{}</code> — yangi kitob, <code>{...book}</code> — shu kitobni tahrirlash. Bitta state bilan ham formaning ochiqligi, ham rejimi beriladi.</li><li><strong><code>useCallback(..., [search, toast])</code></strong> — <code>loadBooks</code> faqat <code>search</code> o'zgarganda yangi funksiya bo'ladi. Pastdagi <code>useEffect</code> aynan <code>loadBooks</code> ga bog'langan: qidiruv o'zgarsa, 300 ms kutib, ro'yxat qayta yuklanadi. 18-darsda <code>toast</code> ni <code>useCallback</code> bilan yozganimiz shu yerda kerak bo'ldi: aks holda har yangi xabar chiqqanda <code>toast</code> yangi funksiya bo'lib, ro'yxat keraksiz qayta yuklanardi.</li><li><strong><code>key={editing.id || 'new'}</code></strong> — boshqa kitob tanlansa, forma noldan yaratiladi va uning ichki state i (maydonlar, tanlangan fayl) eski kitobdan qolib ketmaydi.</li><li><strong><code>onSaved</code></strong> — forma saqlagandan keyin ota komponentga xabar beradi: forma yopiladi va ro'yxat yangilanadi.</li></ul>\n<h2>2-qadam: qo'shish va tahrirlash formasi</h2>\n<p><code>AdminBooks.jsx</code> ning <strong>oxiriga</strong>:</p>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminBooks.jsx",
     "lang": "jsx",
     "code": "// ----------------------- Qo'shish / tahrirlash formasi -----------------------\nfunction BookForm({ book, categories, onSaved, onCancel }) {\n  const toast = useToast()\n  const isNew = !book.id\n\n  const [form, setForm] = useState(\n    isNew\n      ? EMPTY_FORM\n      : {\n          title: book.title,\n          author: book.author,\n          description: book.description,\n          price: String(book.price),\n          stock: String(book.stock),\n          category_id: book.category ? String(book.category.id) : '',\n        },\n  )\n  const [file, setFile] = useState(null)\n  const [preview, setPreview] = useState(book.cover_url || null)\n  const [errors, setErrors] = useState({})\n  const [saving, setSaving] = useState(false)\n\n  // Tanlangan faylni yuklashdan OLDIN ko'rsatish: brauzer xotirasidagi vaqtinchalik URL\n  useEffect(() => {\n    if (!file) return\n    const url = URL.createObjectURL(file)\n    setPreview(url)\n    return () => URL.revokeObjectURL(url) // xotirani bo'shatish\n  }, [file])\n\n  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })\n\n  function handleFile(e) {\n    const chosen = e.target.files[0]\n    if (!chosen) return\n    // Tez tekshiruv brauzerda (server baribir o'zi ham tekshiradi)\n    if (chosen.size > MAX_COVER_MB * 1024 * 1024) {\n      setErrors({ ...errors, cover: `Rasm ${MAX_COVER_MB} MB dan oshmasin` })\n      e.target.value = ''\n      return\n    }\n    setErrors({ ...errors, cover: undefined })\n    setFile(chosen)\n  }\n\n  async function handleSubmit(event) {\n    event.preventDefault()\n    setErrors({})\n    setSaving(true)\n\n    const payload = {\n      title: form.title,\n      author: form.author,\n      description: form.description,\n      // Bo'sh maydon -> null (server \"Butun son kiriting\" deb javob beradi)\n      price: form.price === '' ? null : Number(form.price),\n      stock: form.stock === '' ? null : Number(form.stock),\n      category_id: form.category_id ? Number(form.category_id) : null,\n    }\n\n    try {\n      // 1-qadam: matnli ma'lumotlar (JSON)\n      const saved = await api(isNew ? '/books' : `/books/${book.id}`, {\n        method: isNew ? 'POST' : 'PUT',\n        body: payload,\n      })\n\n      // 2-qadam: rasm (agar tanlangan bo'lsa)\n      if (file) {\n        const formData = new FormData()\n        formData.append('file', file) // \"file\" — backend dagi parametr nomi\n        try {\n          await api(`/books/${saved.id}/cover`, { method: 'POST', formData })\n        } catch (err) {\n          toast(`Kitob saqlandi, lekin rasm yuklanmadi: ${err.message}`, 'error')\n          onSaved()\n          return\n        }\n      }\n\n      toast(isNew ? \"Kitob qo'shildi\" : \"O'zgarishlar saqlandi\")\n      onSaved()\n    } catch (err) {\n      setErrors(err.fields)\n      toast(err.message, 'error')\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  return (\n    <form className=\"card book-form\" onSubmit={handleSubmit} noValidate>\n      <h3>{isNew ? 'Yangi kitob' : `Tahrirlash: ${book.title}`}</h3>\n      <div className=\"book-form-grid\">\n        <div className=\"book-form-cover\">\n          {preview ? <img src={preview} alt=\"Muqova\" className=\"cover cover-md\" /> : <div className=\"cover cover-md cover-empty\">Muqova yo'q</div>}\n          <Field label=\"Muqova (JPG/PNG/WEBP, 2 MB gacha)\" error={errors.cover}>\n            <input type=\"file\" accept=\"image/jpeg,image/png,image/webp\" onChange={handleFile} />\n          </Field>\n        </div>\n        <div className=\"form\">\n          <Field label=\"Nomi\" error={errors.title}>\n            <input name=\"title\" value={form.title} onChange={handleChange} />\n          </Field>\n          <Field label=\"Muallif\" error={errors.author}>\n            <input name=\"author\" value={form.author} onChange={handleChange} />\n          </Field>\n          <div className=\"form-row\">\n            <Field label=\"Narx (so'm)\" error={errors.price}>\n              <input name=\"price\" type=\"number\" min=\"0\" step=\"1000\" value={form.price} onChange={handleChange} />\n            </Field>\n            <Field label=\"Omborda (dona)\" error={errors.stock}>\n              <input name=\"stock\" type=\"number\" min=\"0\" value={form.stock} onChange={handleChange} />\n            </Field>\n            <Field label=\"Kategoriya\" error={errors.category_id}>\n              <select name=\"category_id\" value={form.category_id} onChange={handleChange}>\n                <option value=\"\">— kategoriyasiz —</option>\n                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}\n              </select>\n            </Field>\n          </div>\n          <Field label=\"Tavsif\" error={errors.description}>\n            <textarea name=\"description\" rows=\"4\" value={form.description} onChange={handleChange} />\n          </Field>\n          <div className=\"form-actions\">\n            <button type=\"submit\" className=\"btn btn-primary\" disabled={saving}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</button>\n            <button type=\"button\" className=\"btn btn-light\" onClick={onCancel}>Bekor qilish</button>\n          </div>\n        </div>\n      </div>\n    </form>\n  )\n}",
     "mode": "part",
     "hint": "end",
     "hl": []
    },
    {
     "type": "html",
     "html": "<ul><li><strong>Input lar doim matn qaytaradi.</strong> Narx va qoldiq <code>String(...)</code> bilan formaga qo'yiladi, yuborishda esa <code>Number(...)</code> bilan raqamga aylantiriladi. Bo'sh maydon <code>null</code> bo'lib ketadi va server \"Butun son kiriting\" deb javob beradi.</li><li><strong><code>URL.createObjectURL(file)</code></strong> — tanlangan rasmni serverga yuklamasdan <strong>oldin</strong> ko'rsatish uchun brauzer xotirasidagi vaqtinchalik manzil. Tozalash funksiyasidagi <code>revokeObjectURL</code> xotirani bo'shatadi.</li><li><strong>Hajmni brauzerda tekshirish</strong> — 2 MB dan katta faylni yuborib, server javobini kutish shart emas. Lekin server baribir o'zi ham tekshiradi (10-dars): u fayl ichidagi baytlarga qaraydi.</li><li><strong><code>FormData</code></strong> — fayl yuborish uchun maxsus \"konvert\". <code>formData.append('file', file)</code> dagi <code>\"file\"</code> backend dagi parametr nomi bilan bir xil bo'lishi shart. <code>api.js</code> <code>formData</code> kelganda <code>Content-Type</code> ni yozmaydi, uni brauzer o'zi qo'yadi (15-dars).</li><li>Kitob saqlanib, rasm yuklanmasa (masalan, ruxsat etilmagan format), mijozga buni aniq aytamiz: kitob baribir saqlangan.</li></ul>\n<h2>3-qadam: buyurtmalar</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/pages/admin/AdminOrders.jsx",
     "lang": "jsx",
     "code": "// Buyurtmalarni boshqarish: ro'yxat, holat bo'yicha filtr, holatni o'zgartirish\nimport { useEffect, useState } from 'react'\n\nimport { api } from '../../api.js'\nimport { useToast } from '../../context/ToastContext.jsx'\nimport { formatDate, formatPrice, ORDER_STATUSES } from '../../utils.js'\n\nexport default function AdminOrders() {\n  const toast = useToast()\n  const [orders, setOrders] = useState(null)\n  const [status, setStatus] = useState('') // filtr: '' — hammasi\n\n  useEffect(() => {\n    setOrders(null)\n    api(`/orders${status ? `?status=${status}` : ''}`)\n      .then(setOrders)\n      .catch((err) => toast(err.message, 'error'))\n  }, [status, toast])\n\n  async function changeStatus(order, newStatus) {\n    if (newStatus === 'cancelled' && !window.confirm(`Buyurtma #${order.id} bekor qilinsinmi? Kitoblar omborga qaytadi.`)) {\n      return\n    }\n    try {\n      const updated = await api(`/orders/${order.id}/status`, { method: 'PATCH', body: { status: newStatus } })\n      // Butun ro'yxatni qayta yuklamasdan, faqat o'zgargan buyurtmani almashtiramiz\n      setOrders((list) => list.map((o) => (o.id === updated.id ? updated : o)))\n      toast(`#${order.id}: ${ORDER_STATUSES[newStatus]}`)\n    } catch (err) {\n      toast(err.message, 'error')\n    }\n  }\n\n  return (\n    <>\n      <div className=\"page-head\">\n        <h1>Buyurtmalar</h1>\n        <select value={status} onChange={(e) => setStatus(e.target.value)}>\n          <option value=\"\">Barcha holatlar</option>\n          {Object.entries(ORDER_STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}\n        </select>\n      </div>\n\n      {!orders ? (\n        <p className=\"muted\">Yuklanmoqda...</p>\n      ) : orders.length === 0 ? (\n        <div className=\"card center muted\">Buyurtma yo'q.</div>\n      ) : (\n        <div className=\"card table-wrap\">\n          <table className=\"table\">\n            <thead>\n              <tr><th>#</th><th>Mijoz</th><th>Kitoblar</th><th>Summa</th><th>Yetkazish</th><th>Holat</th></tr>\n            </thead>\n            <tbody>\n              {orders.map((order) => (\n                <tr key={order.id}>\n                  <td>\n                    <strong>{order.id}</strong>\n                    <div className=\"muted small\">{formatDate(order.created_at)}</div>\n                  </td>\n                  <td>\n                    {order.user.full_name}\n                    <div className=\"muted small\">{order.user.email}</div>\n                  </td>\n                  <td>\n                    {order.items.map((item, index) => (\n                      <div key={index} className=\"small\">{item.title} × {item.quantity}</div>\n                    ))}\n                  </td>\n                  <td className=\"nowrap\"><strong>{formatPrice(order.total)}</strong></td>\n                  <td className=\"small\">\n                    {order.address}\n                    <div className=\"muted\">{order.phone}</div>\n                  </td>\n                  <td>\n                    <select\n                      className={`status-select status-${order.status}`}\n                      value={order.status}\n                      disabled={order.status === 'cancelled'}\n                      onChange={(e) => changeStatus(order, e.target.value)}\n                    >\n                      {Object.entries(ORDER_STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}\n                    </select>\n                  </td>\n                </tr>\n              ))}\n            </tbody>\n          </table>\n        </div>\n      )}\n    </>\n  )\n}",
     "mode": "new",
     "hl": [],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<ul><li><strong>Filtr</strong> — <code>status</code> o'zgarsa, <code>useEffect</code> ro'yxatni <code>?status=new</code> kabi parametr bilan qayta oladi (11-dars).</li><li><strong>Holat <code>select</code> orqali</strong> o'zgartiriladi (<code>PATCH</code>). Bekor qilishdan oldin tasdiq so'raladi, chunki kitoblar omborga qaytadi.</li><li>Bekor qilingan buyurtmaning <code>select</code> i <code>disabled</code>: server ham uni qayta ochishga ruxsat bermaydi.</li><li><strong><code>.table-wrap</code></strong> — tor ekranda jadval gorizontal aylantiriladi.</li></ul>\n<h2>4-qadam: <code>App.jsx</code> ning yakuniy ko'rinishi</h2>"
    },
    {
     "type": "code",
     "path": "frontend/src/App.jsx",
     "lang": "jsx",
     "code": "// =====================================================================\n// App.jsx — SAHIFALAR XARITASI (marshrutlar / routes)\n// ---------------------------------------------------------------------\n// URL qaysi bo'lsa, qaysi komponent ko'rsatilishini belgilaydi.\n// Sahifa qayta yuklanmaydi — React faqat kerakli qismni almashtiradi (SPA).\n// =====================================================================\nimport { Link, Route, Routes } from 'react-router'\n\nimport Navbar from './components/Navbar.jsx'\nimport RequireAuth from './components/RequireAuth.jsx'\nimport AdminBooks from './pages/admin/AdminBooks.jsx'\nimport AdminCategories from './pages/admin/AdminCategories.jsx'\nimport AdminDashboard from './pages/admin/AdminDashboard.jsx'\nimport AdminLayout from './pages/admin/AdminLayout.jsx'\nimport AdminOrders from './pages/admin/AdminOrders.jsx'\nimport AdminUsers from './pages/admin/AdminUsers.jsx'\nimport BookDetail from './pages/BookDetail.jsx'\nimport Cart from './pages/Cart.jsx'\nimport Home from './pages/Home.jsx'\nimport Login from './pages/Login.jsx'\nimport MyOrders from './pages/MyOrders.jsx'\nimport Profile from './pages/Profile.jsx'\nimport Register from './pages/Register.jsx'\n\nexport default function App() {\n  return (\n    <>\n      <Navbar />\n      <main className=\"container\">\n        <Routes>\n          {/* Hamma uchun ochiq sahifalar */}\n          <Route path=\"/\" element={<Home />} />\n          <Route path=\"/books/:id\" element={<BookDetail />} />\n          <Route path=\"/cart\" element={<Cart />} />\n          <Route path=\"/login\" element={<Login />} />\n          <Route path=\"/register\" element={<Register />} />\n\n          {/* Faqat tizimga kirganlar */}\n          <Route path=\"/orders\" element={<RequireAuth><MyOrders /></RequireAuth>} />\n          <Route path=\"/profile\" element={<RequireAuth><Profile /></RequireAuth>} />\n\n          {/* Faqat admin. Ichki (nested) marshrutlar AdminLayout dagi <Outlet /> o'rnida chiqadi */}\n          <Route path=\"/admin\" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>\n            <Route index element={<AdminDashboard />} />\n            <Route path=\"books\" element={<AdminBooks />} />\n            <Route path=\"categories\" element={<AdminCategories />} />\n            <Route path=\"orders\" element={<AdminOrders />} />\n            <Route path=\"users\" element={<AdminUsers />} />\n          </Route>\n\n          {/* Boshqa har qanday manzil */}\n          <Route\n            path=\"*\"\n            element={\n              <div className=\"card center\">\n                <h2>404 — sahifa topilmadi</h2>\n                <Link to=\"/\">Katalogga qaytish</Link>\n              </div>\n            }\n          />\n        </Routes>\n      </main>\n      <footer className=\"footer\">React → FastAPI → PostgreSQL · o'quv loyihasi</footer>\n    </>\n  )\n}",
     "mode": "replace",
     "hl": [
      11,
      15,
      45,
      47
     ],
     "removed": 0
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Tekshiring</div><ol><li><strong>Admin panel → Kitoblar.</strong> 12 ta kitob jadvalda. Qidiruvga <code>python</code> yozing — bitta qoladi.</li><li><strong>+ Yangi kitob</strong> ni bosing va hech narsa yozmasdan saqlang. Maydonlar ostida server xatolari chiqadi.</li><li>Ma'lumotlarni to'ldiring, JPG yoki PNG muqova tanlang (tanlashingiz bilan rasm ko'rinadi) va saqlang. Kitob ro'yxatda va katalogda muqovasi bilan paydo bo'ladi.</li><li>2 MB dan katta rasm tanlang — darhol \"Rasm 2 MB dan oshmasin\" chiqadi.</li><li>Biror kitobni tahrirlang: narxini o'zgartiring. Katalogda yangi narx ko'rinadi.</li><li><strong>Buyurtmalar:</strong> holatni \"Tayyorlanmoqda\" ga o'zgartiring. Mijoz oynasida \"Buyurtmalarim\" ni yangilang — holat o'zgargan va bekor qilish tugmasi yo'q.</li><li>Filtrdan \"Yangi\" ni tanlang — faqat yangi buyurtmalar qoladi.</li><li>Katalogga 1–2 ta yangi kitob qo'shsangiz, ular 12 tadan oshadi va katalogda sahifalash tugmalari paydo bo'ladi (17-dars).</li></ol></div>\n<h2>Frontend tayyor! 🎉</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Sahifa</th><th>Manzil</th><th>Kim</th></tr></thead><tbody><tr><td>Katalog</td><td><code>/</code></td><td>hamma</td></tr><tr><td>Kitob</td><td><code>/books/:id</code></td><td>hamma (sharh yozish — tizimga kirganlar)</td></tr><tr><td>Savatcha</td><td><code>/cart</code></td><td>hamma (buyurtma — tizimga kirganlar)</td></tr><tr><td>Kirish / ro'yxatdan o'tish</td><td><code>/login</code>, <code>/register</code></td><td>mehmonlar</td></tr><tr><td>Buyurtmalarim, Profil</td><td><code>/orders</code>, <code>/profile</code></td><td>tizimga kirganlar</td></tr><tr><td>Admin panel</td><td><code>/admin/...</code></td><td>admin</td></tr></tbody></table></div>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx\n│   │   │   ├── Reviews.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── admin/\n│   │   │   │   ├── AdminBooks.jsx  ◀ shu darsda\n│   │   │   │   ├── AdminCategories.jsx\n│   │   │   │   ├── AdminDashboard.jsx\n│   │   │   │   ├── AdminLayout.jsx\n│   │   │   │   ├── AdminOrders.jsx  ◀ shu darsda\n│   │   │   │   └── AdminUsers.jsx\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx\n│   │   │   ├── Profile.jsx\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx  ◀ shu darsda\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": [
    "frontend/src/App.jsx",
    "frontend/src/pages/admin/AdminBooks.jsx",
    "frontend/src/pages/admin/AdminOrders.jsx"
   ]
  },
  {
   "n": 27,
   "slug": "27-yakun",
   "title": "Yakun: build, har kuni ishga tushirish va mashqlar",
   "module": "Yakun",
   "goal": "Frontend ni yakuniy fayllarga yig'ish, loyihani har kuni ishga tushirish tartibini bilish va keyingi qadamlarni tanlash.",
   "time": "30 daqiqa",
   "blocks": [
    {
     "type": "html",
     "html": "<p>Tabriklaymiz! Siz noldan to'liq veb-ilova qurdingiz: PostgreSQL bazasi, FastAPI backend, 139 ta avtomatik test va React frontend.</p>\n<h2>Build: yakuniy fayllar</h2>\n<p><code>npm run dev</code> faqat dasturlash uchun: u kodni har so'rovda qayta ishlaydi va o'zgarishlarni kuzatib turadi. Haqiqiy saytga qo'yish uchun kod <strong>yig'iladi</strong> (build): hamma JSX fayllar bitta kichik, siqilgan JavaScript fayliga aylanadi.</p>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "npm run build"
    },
    {
     "type": "html",
     "html": "<div class=\"callout callout-check\"><div class=\"callout-title\">Kutilgan natija</div><pre class=\"snippet\"><code data-lang=\"text\">vite v8.4.1 building client environment for production...\n✓ 118 modules transformed.\ndist/index.html                   0.63 kB │ gzip:  0.42 kB\ndist/assets/index-CmLgntO7.css   12.18 kB │ gzip:  3.34 kB\ndist/assets/index-RfMDVjA7.js   303.32 kB │ gzip: 93.08 kB\n✓ built in 231ms</code></pre>\n<p>Versiya, nomdagi tasodifiy belgilar va o'lchamlar sizda biroz boshqacha bo'lishi mumkin. <code>dist</code> papkasida faqat 3 ta fayl paydo bo'ladi va ular istalgan oddiy veb-serverda ishlaydi. <code>gzip</code> ustuni — server faylni siqib yuborganda brauzerga boradigan haqiqiy hajm.</p></div>\n<p>Yig'ilgan versiyani sinab ko'rish (backend ishlab turishi kerak):</p>"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "npm run preview"
    },
    {
     "type": "html",
     "html": "<p><a href=\"http://localhost:4173\" target=\"_blank\" rel=\"noopener\">http://localhost:4173</a> da xuddi shu do'kon ochiladi. <code>vite.config.js</code> dagi proxy <code>preview</code> da ham ishlaydi.</p>\n<div class=\"callout callout-info\"><div class=\"callout-title\">Haqiqiy serverga qo'yish (deploy)</div><p>Real serverda odatda shunday bo'ladi: <strong>nginx</strong> <code>dist</code> dagi fayllarni beradi va <code>/api</code>, <code>/uploads</code> so'rovlarini FastAPI ga (uvicorn) uzatadi. Bu xuddi Vite proxy siz qilgan ish. Bundan tashqari, <code>SECRET_KEY</code> va parollarni yangidan yaratish, HTTPS ulash va bazaning zaxira nusxasini (<code>pg_dump</code>) olib turish kerak bo'ladi.</p></div>\n<h2>Har kuni ishga tushirish</h2>\n<p>Har biri o'z PowerShell oynasida:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\n.\\scripts\\db-start.ps1"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\uvicorn app.main:app --reload"
    },
    {
     "type": "run",
     "where": "frontend",
     "code": "npm run dev"
    },
    {
     "type": "html",
     "html": "<div class=\"table-wrap\"><table><thead><tr><th>Manzil</th><th>Nima</th></tr></thead><tbody><tr><td><a href=\"http://localhost:5173\" target=\"_blank\" rel=\"noopener\">http://localhost:5173</a></td><td>Do'kon</td></tr><tr><td><a href=\"http://localhost:5173/admin\" target=\"_blank\" rel=\"noopener\">http://localhost:5173/admin</a></td><td>Admin panel</td></tr><tr><td><a href=\"http://127.0.0.1:8000/docs\" target=\"_blank\" rel=\"noopener\">http://127.0.0.1:8000/docs</a></td><td>Swagger</td></tr></tbody></table></div>\n<p>To'xtatish: backend va frontend oynalarida <code>Ctrl + C</code>, bazani esa:</p>"
    },
    {
     "type": "run",
     "where": "",
     "code": "cd D:\\loyihalar\\kitob-dokoni\n.\\scripts\\db-stop.ps1"
    },
    {
     "type": "html",
     "html": "<p>Kod o'zgartirgandan keyin testlarni ishga tushirishni unutmang:</p>"
    },
    {
     "type": "run",
     "where": "backend",
     "code": ".\\.venv\\Scripts\\python -m pytest"
    },
    {
     "type": "html",
     "html": "<h2>Bitta so'rovning to'liq yo'li</h2>\n<p>Kurs davomida yozgan hamma narsa bitta \"Buyurtma berish\" bosilishida ishlaydi:</p>\n<pre class=\"snippet\"><code data-lang=\"text\">Cart.jsx      handleOrder()  →  api('/orders', { method: 'POST', body })         21-dars\napi.js        fetch('/api/orders', Authorization: Bearer &lt;token&gt;)              15-dars\nVite proxy    localhost:5173/api/orders  →  127.0.0.1:8000/api/orders          15-dars\nFastAPI       errors.py: noto'g'ri JSON → 422 { detail, fields }               5-dars\nsecurity.py   get_current_user: token imzosi, muddati, pwd, ver → User         6-dars\norders.py     FOR UPDATE, ombor, expected_total, OrderItem nusxasi, COMMIT     11-dars\nPostgreSQL    CHECK (stock &gt;= 0), tranzaksiya                                  4-dars\n              ← 201 { id, total, items, status: \"new\" }\nCart.jsx      clear(), toast, navigate('/orders')                              21-dars</code></pre>\n<h2>O'zingizni tekshiring</h2>\n<p>Quyidagi savollarga javob bera olsangiz, kurs maqsadiga erishdingiz:</p>\n<ol><li>Nega narxni frontend emas, backend hisoblaydi? <code>expected_total</code> nima uchun kerak?</li><li><code>FOR UPDATE</code> bo'lmasa, oxirgi kitobni ikki kishi sotib olganda nima bo'ladi?</li><li>Parol bazada qanday saqlanadi? Nega uni \"ochib\" bo'lmaydi?</li><li>Parol o'zgarganda boshqa qurilmalardagi tokenlar qanday qilib yaroqsiz bo'ladi?</li><li><code>RequireAuth</code> nega xavfsizlik emas? Haqiqiy himoya qayerda?</li><li>Filtrlar nega <code>useState</code> da emas, URL da saqlanadi?</li><li><code>useEffect</code> ichidagi <code>ignore</code> o'zgaruvchisi qaysi muammoni hal qiladi?</li><li>Testlar nega alohida bazada ishlaydi?</li></ol>\n<h2>Mashqlar</h2>\n<p>Endi loyihani o'zingiz kengaytiring. Har bir mashqni <strong>test bilan</strong> boshlang: avval yangi xatti-harakat uchun test yozing (u yiqiladi), keyin kodni yozing (test o'tadi).</p>\n<ol><li><strong>Sevimlilar (♡).</strong> <code>favorites</code> jadvali (<code>user_id</code>, <code>book_id</code>, ikkalasi birga <code>UniqueConstraint</code>, <code>reviews</code> dagi kabi), <code>PUT</code> va <code>DELETE /api/books/{id}/favorite</code>, <code>GET /api/favorites/my</code>. Frontendda kartochkada ♡/♥ tugmasi va \"Sevimlilar\" sahifasi. Kitob o'chirilsa, sevimlilardan ham o'chsin (<code>ondelete=\"CASCADE\"</code>).</li><li><strong>Bekor qilish sababi.</strong> Mijoz yoki admin bekor qilganda sababini yozsin: <code>orders</code> ga <code>cancel_reason</code> ustuni.</li><li><strong>Faqat xaridorlar sharh yozsin.</strong> <code>save_my_review</code> da kitobni sotib olmaganlarga <code>403</code> qaytaring (<code>Review.purchased</code> dagi shartdan foydalaning) va <code>test_reviews.py</code> ni yangi qoidaga moslang.</li><li><strong>Admin: foydalanuvchini admin qilish.</strong> <code>PATCH /api/admin/users/{id}</code>. Admin o'zini adminlikdan chiqara olmasin.</li><li><strong>Alembic.</strong> <code>create_all</code> o'rniga migratsiyalar. Masalan, <code>books</code> ga <code>pages</code> (sahifalar soni) ustunini migratsiya bilan qo'shing.</li><li><strong>Test qamrovi.</strong> <code>pip install pytest-cov</code>, keyin <code>python -m pytest --cov=app --cov-report=term-missing</code>. Birorta testda ishlamagan qatorlar ko'rsatiladi. Ular uchun test yozing.</li></ol>\n<div class=\"callout callout-tip\"><div class=\"callout-title\">Tayyor loyiha bilan solishtiring</div><p>Biror narsa ishlamasa yoki boshqacha bo'lib chiqsa, o'z faylingizni tayyor loyihadagi bilan solishtiring. VS Code da ikkita faylni tanlab, sichqonchaning o'ng tugmasi → <strong>Compare Selected</strong>: farq qilgan qatorlar rangli ko'rinadi. Kursdagi barcha kod tayyor loyihadan avtomatik olingan, shuning uchun hamma darsni bajargan bo'lsangiz, fayllaringiz u bilan bir xil bo'ladi.</p></div>\n<p>Loyihaning yakuniy tuzilmasi:</p>"
    },
    {
     "type": "tree",
     "tree": "kitob-dokoni/\n├── backend/\n│   ├── app/\n│   │   ├── routers/\n│   │   │   ├── __init__.py\n│   │   │   ├── admin.py\n│   │   │   ├── auth.py\n│   │   │   ├── books.py\n│   │   │   ├── categories.py\n│   │   │   ├── orders.py\n│   │   │   └── reviews.py\n│   │   ├── __init__.py\n│   │   ├── config.py\n│   │   ├── database.py\n│   │   ├── errors.py\n│   │   ├── main.py\n│   │   ├── models.py\n│   │   ├── schemas.py\n│   │   └── security.py\n│   ├── tests/\n│   │   ├── conftest.py\n│   │   ├── test_admin.py\n│   │   ├── test_auth.py\n│   │   ├── test_books.py\n│   │   ├── test_categories.py\n│   │   ├── test_health.py\n│   │   ├── test_orders.py\n│   │   └── test_reviews.py\n│   ├── .env.example\n│   ├── pytest.ini\n│   ├── requirements-dev.txt\n│   ├── requirements.txt\n│   └── seed.py\n├── frontend/\n│   ├── src/\n│   │   ├── components/\n│   │   │   ├── BookCard.jsx\n│   │   │   ├── BookCover.jsx\n│   │   │   ├── Field.jsx\n│   │   │   ├── Navbar.jsx\n│   │   │   ├── RequireAuth.jsx\n│   │   │   ├── Reviews.jsx\n│   │   │   └── Stars.jsx\n│   │   ├── context/\n│   │   │   ├── AuthContext.jsx\n│   │   │   ├── CartContext.jsx\n│   │   │   └── ToastContext.jsx\n│   │   ├── pages/\n│   │   │   ├── admin/\n│   │   │   │   ├── AdminBooks.jsx\n│   │   │   │   ├── AdminCategories.jsx\n│   │   │   │   ├── AdminDashboard.jsx\n│   │   │   │   ├── AdminLayout.jsx\n│   │   │   │   ├── AdminOrders.jsx\n│   │   │   │   └── AdminUsers.jsx\n│   │   │   ├── BookDetail.jsx\n│   │   │   ├── Cart.jsx\n│   │   │   ├── Home.jsx\n│   │   │   ├── Login.jsx\n│   │   │   ├── MyOrders.jsx\n│   │   │   ├── Profile.jsx\n│   │   │   └── Register.jsx\n│   │   ├── api.js\n│   │   ├── App.jsx\n│   │   ├── index.css\n│   │   ├── main.jsx\n│   │   └── utils.js\n│   ├── index.html\n│   ├── package.json\n│   └── vite.config.js\n├── scripts/\n│   ├── db-init.ps1\n│   ├── db-start.ps1\n│   ├── db-stop.ps1\n│   └── db-test-create.ps1\n└── .gitignore"
    }
   ],
   "files": []
  }
 ]
};
