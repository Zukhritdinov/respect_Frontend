r"""
build.py — KURS GENERATORI
==========================
darslar/*.md  +  tayyor loyiha (../../kitob-dokoni)  ->  ../js/course.js

Ishga tushirish (kitob-kurs papkasida):
    python manba\build.py                       # faqat js/course.js
    python manba\build.py --snapshots D:\tmp\s  # + har dars oxiridagi loyiha nusxasi (tekshirish uchun)

Dars fayli tuzilishi:
    ---
    title: Dars nomi
    module: Backend
    goal: Bu darsda nima qilamiz (bir gap)
    ---
    Oddiy Markdown matn ...

    @file backend/app/config.py        <- tayyor loyihadagi fayl TO'LIQ
    @part backend/app/schemas.py 1     <- fayl bo'lagi (CHUNKS dagi chegaralar bo'yicha)
  git  @code backend/app/main.py          <- qo'lda yozilgan oraliq versiya (to'liq fayl)
    ...kod...
    @end
    @run backend                       <- PowerShell buyruqlari (ixtiyoriy: qaysi papkada)
    ...buyruqlar...
    @end
    @tree                              <- shu paytdagi papka tuzilmasi

    ::: tip Sarlavha                   <- rangli quti: tip | info | warn | check | error
    matn
    :::

Oxirida kurs bo'yicha yig'ilgan fayllar tayyor loyihadagi bilan BAYTMA-BAYT
solishtiriladi: farq bo'lsa — generator xato beradi.
"""

import difflib
import html
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
COURSE = HERE.parent
PROJECT = COURSE.parent / "kitob-dokoni"
LESSONS_DIR = HERE / "darslar"
OUT = COURSE / "js" / "course.js"

# Kurs yakunida tayyor loyihadagi bilan bir xil bo'lishi SHART bo'lmagan fayllar
NOT_TAUGHT = {"README.md", "backend/.env", "db/postgres-parol.txt"}

# Katta fayllarni darslarga bo'lib berish uchun chegaralar: har bir satr — yangi
# bo'lak shu satr bilan BOSHLANADI (0-bo'lak — fayl boshidan birinchi chegaragacha).
CHUNKS = {
    "backend/app/schemas.py": [
        "# ============================ AUTH",
        "# ========================= KATEGORIYALAR",
        "# ============================ KITOBLAR",
        "# ============================ SHARHLAR",
        "# ============================ BUYURTMALAR",
        "# ============================ ADMIN",
    ],
    "backend/app/models.py": [
        "class User(Base):",
        "class Category(Base):",
        "class Order(Base):",
        "class Review(Base):",
        "# O'rtacha baho va sharhlar soni",
    ],
    "backend/app/security.py": [
        "# ------------------------------ PAROL",
        "# ------------------------------ TOKEN",
        "# \"Authorization: Bearer <token>\"",
    ],
    "backend/app/routers/auth.py": [
        "@router.post(\"/register\"",
        "@router.get(\"/me\"",
        "@router.put(\"/me/password\"",
    ],
    "backend/app/routers/books.py": [
        "# ------------------------------ RO'YXAT",
        "# ------------------------------ ADMIN: CRUD",
        "# ------------------------------ ADMIN: MUQOVA",
    ],
    "backend/app/routers/orders.py": [
        "def _lock_books(",
        "@router.post(\"\", response_model=OrderOut",
        "@router.get(\"/my\"",
        "@router.get(\"\", response_model=list[OrderAdminOut]",
    ],
    "backend/app/routers/reviews.py": [
        "@router.get(\"/api/books/{book_id}/reviews\"",
        "@router.put(\"/api/books/{book_id}/reviews/me\"",
        "@router.delete(\"/api/books/{book_id}/reviews/me\"",
    ],
    "backend/seed.py": ["def main()"],
    "backend/tests/conftest.py": [
        "# ----------------------------------------------------------------------\n# 1) TEST BAZASI",
        "# ----------------------------------------------------------------------\n# 2) BUTUN TEST",
        "# ----------------------------------------------------------------------\n# 3) HAR BIR TEST",
        "@pytest.fixture\ndef client()",
        "@pytest.fixture\ndef make_category(",
    ],
    "frontend/src/components/Stars.jsx": ["const LABELS"],
    "frontend/src/pages/Home.jsx": ["export default function Home()", "  return ("],
    "frontend/src/pages/Cart.jsx": ["export default function Cart()", "  async function handleOrder(", "  return ("],
    "frontend/src/pages/Profile.jsx": [
        "// ------------------------- Shaxsiy",
        "// ------------------------- Parolni",
        "// ------------------------- Sessiyalar",
    ],
    "frontend/src/pages/admin/AdminBooks.jsx": ["// ----------------------- Qo'shish / tahrirlash formasi"],
    "frontend/src/components/Reviews.jsx": ["  async function handleSubmit(", "  return ("],
}

LANG_BY_EXT = {
    ".py": "python", ".js": "js", ".jsx": "jsx", ".css": "css", ".ps1": "powershell",
    ".html": "html", ".json": "json", ".ini": "ini", ".txt": "ini", ".example": "ini",
    ".gitignore": "ini", ".md": "text", ".sql": "sql",
}

CALLOUT_TITLES = {"tip": "Maslahat", "info": "Bilib qo'ying", "warn": "Diqqat", "check": "Tekshiring", "error": "Xato chiqsa"}


class BuildError(Exception):
    pass


# =============================== FAYLLAR ===============================
def read_project(path: str) -> str:
    file = PROJECT / path
    if not file.exists():
        raise BuildError(f"Tayyor loyihada fayl yo'q: {path}")
    return file.read_text(encoding="utf-8").replace("\r\n", "\n")


def lang_of(path: str) -> str:
    name = Path(path).name
    if name in (".gitignore",) or name.startswith(".env"):
        return "ini"
    return LANG_BY_EXT.get(Path(path).suffix, "text")


def split_chunks(path: str) -> list[str]:
    text = read_project(path)
    anchors = CHUNKS.get(path)
    if not anchors:
        raise BuildError(f"{path}: CHUNKS da bo'laklar belgilanmagan")
    bounds, pos = [0], 0
    for anchor in anchors:
        # chegara satr boshida bo'lishi kerak
        idx = text.find("\n" + anchor, pos)
        if idx == -1:
            raise BuildError(f"{path}: chegara topilmadi: {anchor!r}")
        pos = idx + 1
        bounds.append(pos)
    bounds.append(len(text))
    return [text[bounds[i]:bounds[i + 1]] for i in range(len(bounds) - 1)]


class Project:
    """Kurs bo'yicha yig'ilayotgan loyiha holati: yo'l -> matn (bo'lakli fayllar alohida)."""

    def __init__(self):
        self.files: dict[str, str] = {}
        self.parts: dict[str, set[int]] = {}  # bo'lakli fayllar: qaysi bo'laklar qo'shilgan

    def content(self, path: str) -> str | None:
        if path in self.parts:
            chunks = split_chunks(path)
            return "".join(chunks[i] for i in sorted(self.parts[path]))
        return self.files.get(path)

    def set_full(self, path: str, text: str):
        self.parts.pop(path, None)
        self.files[path] = text

    def add_part(self, path: str, index: int) -> str:
        """Bo'lakni qo'shadi va o'quvchi uchun "qayerga qo'shish" maslahatini qaytaradi."""
        chunks = split_chunks(path)
        if not 0 <= index < len(chunks):
            raise BuildError(f"{path}: {index}-bo'lak yo'q (jami {len(chunks)})")
        if path in self.files and path not in self.parts:
            raise BuildError(f"{path}: fayl to'liq yozilgan, unga bo'lak qo'shib bo'lmaydi")
        applied = self.parts.setdefault(path, set())
        if index in applied:
            raise BuildError(f"{path}: {index}-bo'lak ikki marta qo'shildi")
        later = sorted(i for i in applied if i > index)
        applied.add(index)
        self.files[path] = ""  # mavjudligini belgilash
        if len(applied) == 1:
            return "new"
        if not later:
            return "end"
        first_line = chunks[later[0]].lstrip("\n").split("\n", 1)[0].strip()
        return "before:" + first_line


# =============================== MARKDOWN ===============================
def inline(text: str) -> str:
    """Satr ichidagi Markdown: `kod`, **qalin**, *qiya*, [havola](url)."""
    codes = []

    def keep_code(m):
        codes.append(html.escape(m.group(1), quote=False))
        return f"\x00{len(codes) - 1}\x00"

    text = re.sub(r"`([^`]+)`", keep_code, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*])", r"<em>\1</em>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: link(m.group(1), m.group(2)), text)
    text = re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{codes[int(m.group(1))]}</code>", text)
    return text


def link(label: str, url: str) -> str:
    if url.startswith("#"):
        return f'<a href="{url}">{label}</a>'
    return f'<a href="{url}" target="_blank" rel="noopener">{label}</a>'


def markdown(src: str) -> str:
    lines = src.split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        if not stripped:
            i += 1
            continue
        # --- kod bloki ---
        if stripped.startswith("```"):
            lang = stripped[3:].strip() or "text"
            body = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                body.append(lines[i])
                i += 1
            i += 1
            code = html.escape("\n".join(body), quote=False)
            out.append(f'<pre class="snippet"><code data-lang="{lang}">{code}</code></pre>')
            continue
        # --- rangli quti ---
        m = re.match(r":::\s*(\w+)\s*(.*)$", stripped)
        if m:
            kind, title = m.group(1), m.group(2).strip()
            if kind not in CALLOUT_TITLES:
                raise BuildError(f"Noma'lum quti turi: {kind}")
            body, depth = [], 1
            i += 1
            while i < len(lines):
                s = lines[i].strip()
                if re.match(r":::\s*\w+", s):
                    depth += 1
                elif s == ":::":
                    depth -= 1
                    if depth == 0:
                        break
                body.append(lines[i])
                i += 1
            i += 1
            title = title or CALLOUT_TITLES[kind]
            out.append(f'<div class="callout callout-{kind}"><div class="callout-title">{inline(title)}</div>'
                       f'{markdown(chr(10).join(body))}</div>')
            continue
        # --- sarlavhalar ---
        m = re.match(r"(#{2,4})\s+(.*)$", stripped)
        if m:
            level = len(m.group(1))
            out.append(f"<h{level}>{inline(m.group(2))}</h{level}>")
            i += 1
            continue
        if stripped == "---":
            out.append("<hr>")
            i += 1
            continue
        # --- jadval ---
        if stripped.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i].strip())
                i += 1
            out.append(table(rows))
            continue
        # --- ro'yxat ---
        if re.match(r"(?:[-*]|\d+\.)\s+", stripped):
            block = []
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith("```"):
                block.append(lines[i])
                i += 1
            out.append(md_list(block))
            continue
        # --- paragraf ---
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(
            r"(```|:::|#{2,4}\s|\||(?:[-*]|\d+\.)\s)", lines[i].strip()
        ):
            para.append(lines[i].strip())
            i += 1
        out.append(f"<p>{inline(' '.join(para))}</p>")
    return "\n".join(out)


def table(rows: list[str]) -> str:
    def cells(row):
        return [c.strip() for c in row.strip("|").split("|")]

    head = cells(rows[0])
    body = [cells(r) for r in rows[2:]] if len(rows) > 1 and set(rows[1]) <= set("|-: ") else [cells(r) for r in rows[1:]]
    th = "".join(f"<th>{inline(c)}</th>" for c in head)
    trs = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body)
    return f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></div>'


def md_list(block: list[str]) -> str:
    """Ro'yxat: 2+ bo'shliq bilan surilgan qatorlar — ichki ro'yxat yoki davomi."""
    items = []  # [(matn qatorlari, ichki qatorlar)]
    ordered = bool(re.match(r"\d+\.", block[0].strip()))
    for line in block:
        indent = len(line) - len(line.lstrip())
        s = line.strip()
        marker = re.match(r"(?:[-*]|\d+\.)\s+(.*)$", s)
        if indent < 2 and marker:
            items.append([[marker.group(1)], []])
        elif items:
            if marker or items[-1][1]:
                items[-1][1].append(line[2:] if indent >= 2 else line)
            else:
                items[-1][0].append(s)
    tag = "ol" if ordered else "ul"
    parts = []
    for text, nested in items:
        inner = inline(" ".join(text))
        if nested:
            inner += md_list(nested) if re.match(r"\s*(?:[-*]|\d+\.)\s", nested[0]) else f"<p>{inline(' '.join(n.strip() for n in nested))}</p>"
        parts.append(f"<li>{inner}</li>")
    return f"<{tag}>{''.join(parts)}</{tag}>"


# =============================== DARSLAR ===============================
def parse_front_matter(text: str, name: str) -> tuple[dict, str]:
    if not text.startswith("---\n"):
        raise BuildError(f"{name}: '---' bilan boshlanmagan")
    end = text.index("\n---\n", 4)
    meta = {}
    for line in text[4:end].split("\n"):
        if line.strip():
            key, value = line.split(":", 1)
            meta[key.strip()] = value.strip()
    return meta, text[end + 5:]


def changed_lines(old: str | None, new: str) -> list[int]:
    """Yangi matndagi qo'shilgan/o'zgargan qatorlar raqamlari (1 dan)."""
    if old is None:
        return []
    a, b = old.split("\n"), new.split("\n")
    marked = []
    for tag, _, _, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag in ("replace", "insert"):
            marked.extend(range(j1 + 1, j2 + 1))
    return marked


def removed_count(old: str | None, new: str) -> int:
    if old is None:
        return 0
    a, b = old.split("\n"), new.split("\n")
    count = 0
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "delete":
            count += i2 - i1
        elif tag == "replace":
            count += max(0, (i2 - i1) - (j2 - j1))
    return count


def build_lesson(path: Path, number: int, project: Project) -> dict:
    meta, body = parse_front_matter(path.read_text(encoding="utf-8").replace("\r\n", "\n"), path.name)
    lines = body.split("\n")
    blocks, md_buf, touched = [], [], []

    def flush():
        text = "\n".join(md_buf).strip()
        md_buf.clear()
        if text:
            blocks.append({"type": "html", "html": markdown(text)})

    def take_until_end(i):
        buf = []
        while i < len(lines) and lines[i].rstrip() != "@end":
            buf.append(lines[i])
            i += 1
        if i >= len(lines):
            raise BuildError(f"{path.name}: @end topilmadi")
        return "\n".join(buf), i + 1

    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("@file ") or line.startswith("@code "):
            flush()
            kind, rel = line.split(None, 1)
            rel = rel.strip()
            if kind == "@file":
                text = read_project(rel)
                i += 1
            else:
                text, i = take_until_end(i + 1)
                text = text + "\n"
            old = project.content(rel)
            blocks.append({
                "type": "code", "path": rel, "lang": lang_of(rel), "code": text.rstrip("\n"),
                "mode": "new" if old is None else "replace",
                "hl": changed_lines(old, text), "removed": removed_count(old, text),
            })
            project.set_full(rel, text)
            touched.append(rel)
            continue
        if line.startswith("@part "):
            flush()
            _, rel, idx = line.split()
            hint = project.add_part(rel, int(idx))
            chunk = split_chunks(rel)[int(idx)]
            blocks.append({"type": "code", "path": rel, "lang": lang_of(rel),
                           "code": chunk.strip("\n"), "mode": "part", "hint": hint, "hl": []})
            touched.append(rel)
            i += 1
            continue
        if line.startswith("@run"):
            flush()
            where = line[4:].strip()
            text, i = take_until_end(i + 1)
            blocks.append({"type": "run", "where": where, "code": text.strip("\n")})
            continue
        if line.strip() == "@tree":
            flush()
            blocks.append({"type": "tree", "tree": tree(project, touched)})
            i += 1
            continue
        if line.startswith("@"):
            raise BuildError(f"{path.name}: noma'lum buyruq: {line}")
        md_buf.append(line)
        i += 1
    flush()
    return {
        "n": number,
        "slug": path.stem,
        "title": meta["title"],
        "module": meta["module"],
        "goal": meta.get("goal", ""),
        "time": meta.get("time", ""),
        "blocks": blocks,
        "files": sorted(set(touched)),
    }


def tree(project: Project, touched: list[str]) -> str:
    """Papka tuzilmasi matni; shu darsda o'zgargan fayllar '◀' bilan belgilanadi."""
    paths = sorted(project.files)
    root: dict = {}
    for p in paths:
        node = root
        for part in p.split("/"):
            node = node.setdefault(part, {})
    out = ["kitob-dokoni/"]

    def walk(node, prefix, base):
        entries = sorted(node.items(), key=lambda kv: (not kv[1], kv[0].lower()))
        for k, (name, child) in enumerate(entries):
            last = k == len(entries) - 1
            full = f"{base}/{name}" if base else name
            mark = "  ◀ shu darsda" if full in touched else ""
            out.append(f"{prefix}{'└── ' if last else '├── '}{name}{'/' if child else ''}{mark}")
            if child:
                walk(child, prefix + ("    " if last else "│   "), full)

    walk(root, "", "")
    return "\n".join(out)


def write_snapshot(project: Project, target: Path):
    if target.exists():
        shutil.rmtree(target)
    for rel in project.files:
        dest = target / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(project.content(rel), encoding="utf-8", newline="\n")


def compare_with_project(project: Project) -> list[str]:
    problems = []
    for rel in sorted(project.files):
        if read_project(rel) != project.content(rel):
            problems.append(f"FARQ: {rel}")
    skip_dirs = ("node_modules", ".venv", "pgdata", "__pycache__", ".pytest_cache", "dist", "uploads")
    for file in PROJECT.rglob("*"):
        rel = file.relative_to(PROJECT).as_posix()
        if file.is_dir() or any(part in skip_dirs for part in file.relative_to(PROJECT).parts):
            continue
        if rel in NOT_TAUGHT or rel.endswith((".log", "package-lock.json")):
            continue
        if rel not in project.files:
            problems.append(f"KURSDA YO'Q: {rel}")
    return problems


def main():
    snapshots = None
    if "--snapshots" in sys.argv:
        snapshots = Path(sys.argv[sys.argv.index("--snapshots") + 1])
    project = Project()
    lessons = []
    files = sorted(LESSONS_DIR.glob("*.md"))
    for number, path in enumerate(files, start=1):
        lessons.append(build_lesson(path, number, project))
        if snapshots:
            write_snapshot(project, snapshots / f"{number:02d}")
    problems = compare_with_project(project)
    data = {"title": "Kitob do'koni: React + FastAPI + PostgreSQL", "lessons": lessons}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("// Avtomatik yaratilgan fayl (manba/build.py). Qo'lda o'zgartirmang.\n"
                   "window.COURSE = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"{len(lessons)} ta dars -> {OUT}")
    if problems:
        print("\n".join(problems))
        print(f"\nOGOHLANTIRISH: {len(problems)} ta fayl tayyor loyihadan farq qiladi yoki kursda yo'q.")
        sys.exit(2)
    print("Kurs yakunidagi fayllar tayyor loyiha bilan bir xil.")


if __name__ == "__main__":
    try:
        main()
    except BuildError as err:
        print("XATO:", err)
        sys.exit(1)
