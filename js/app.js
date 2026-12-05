// =====================================================================
// app.js — kurs sahifasini chizuvchi dastur
// Ma'lumotlar: window.COURSE (js/course.js, manba/build.py yaratadi)
// Manzil: #/dars/5 — 5-dars. Tugatilgan darslar localStorage da saqlanadi.
// =====================================================================
(function () {
  'use strict'

  const COURSE = window.COURSE
  const lessons = COURSE.lessons
  const DONE_KEY = 'kitob-kurs-done'
  const LAST_KEY = 'kitob-kurs-last'
  const done = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]'))

  const $ = (sel) => document.querySelector(sel)
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  // ============================ SINTAKSIS ============================
  // Har til uchun qoidalar: [klass, regex]. Har pozitsiyada birinchi mos kelgani olinadi.
  const ID = ['', /[A-Za-z_$][\w$]*/y]
  const NUM = ['num', /\b\d[\d_]*(?:\.\d+)?\b/y]
  const JS_KW = /\b(?:import|from|export|default|function|return|const|let|var|if|else|for|of|in|while|do|switch|case|break|continue|new|class|extends|super|this|try|catch|finally|throw|async|await|typeof|instanceof|null|undefined|true|false)\b/y
  const RULES = {
    python: [
      ['com', /#[^\n]*/y],
      ['str', /[rbfRBF]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?''')/y],
      ['str', /[rbfRBF]{0,2}(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/y],
      ['dec', /@[\w.]+/y],
      ['kw', /\b(?:def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|with|try|except|finally|raise|yield|lambda|pass|break|continue|global|async|await|del|assert)\b/y],
      NUM,
      ['fn', /[A-Za-z_]\w*(?=\()/y],
      ID,
    ],
    js: [
      ['com', /\/\/[^\n]*/y],
      ['com', /\/\*[\s\S]*?\*\//y],
      ['str', /`(?:[^`\\]|\\.)*`/y],
      ['str', /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y],
      ['tag', /<\/?[A-Za-z][\w.-]*(?=[\s>/])|\/>/y],
      ['kw', JS_KW],
      NUM,
      ['fn', /[A-Za-z_$][\w$]*(?=\()/y],
      ID,
    ],
    css: [
      ['com', /\/\*[\s\S]*?\*\//y],
      ['str', /"[^"\n]*"|'[^'\n]*'/y],
      ['var', /--[\w-]+/y],
      ['num', /#[0-9a-fA-F]{3,8}\b/y],
      ['sel', /[.#][A-Za-z_][\w-]*/y],
      ['prop', /(?<=[{;]\s*)[a-z-]+(?=\s*:)/y],
      ['num', /-?\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|fr|deg)?\b/y],
      ID,
    ],
    powershell: [
      ['com', /<#[\s\S]*?#>/y],
      ['com', /#[^\n]*/y],
      ['str', /@"[\s\S]*?"@|@'[\s\S]*?'@/y],
      ['str', /"(?:[^"`\n]|`.)*"|'[^'\n]*'/y],
      ['var', /\$[\w:]+/y],
      ['kw', /\b(?:if|else|elseif|foreach|function|try|catch|finally|throw|exit|return|param|in)\b/y],
      ['fn', /\b[A-Z][a-z]+-[A-Z][A-Za-z]+\b/y],
      ['prop', /(?<=\s)-[A-Za-z][\w]*/y],
      NUM,
      ID,
    ],
    json: [
      ['prop', /"(?:[^"\\]|\\.)*"(?=\s*:)/y],
      ['str', /"(?:[^"\\]|\\.)*"/y],
      ['kw', /\b(?:true|false|null)\b/y],
      NUM,
    ],
    ini: [
      ['com', /#[^\n]*/y],
      ['sel', /\[[^\]\n]+\]/y],
      ['prop', /^[A-Za-z_][\w.-]*(?=\s*=)/my],
      ID,
    ],
    html: [
      ['com', /<!--[\s\S]*?-->/y],
      ['tag', /<\/?[\w-]+|\/?>/y],
      ['str', /"[^"]*"/y],
      ID,
    ],
    sql: [
      ['com', /--[^\n]*/y],
      ['str', /'(?:[^'\n])*'/y],
      ['kw', /\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|JOIN|LEFT|ON|GROUP|BY|ORDER|LIMIT|OFFSET|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DATABASE|ROLE|ALTER|ADD|COLUMN|IF|EXISTS|AS|COUNT|SUM|AVG|DESC|ASC|NULL|FOR|BEGIN|COMMIT|ROLLBACK|CONFLICT|DO|RETURNING|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|LOGIN|PASSWORD|OWNER|TRUNCATE|CASCADE|BETWEEN)\b/iy],
      NUM,
      ID,
    ],
  }
  RULES.jsx = RULES.js
  RULES.bash = RULES.powershell

  // Kodni tokenlarga bo'ladi: [[klass, matn], ...]
  function tokenize(code, lang) {
    const rules = RULES[lang]
    if (!rules) return [['', code]]
    const out = []
    let i = 0
    let plain = ''
    while (i < code.length) {
      let hit = null
      for (const [cls, re] of rules) {
        re.lastIndex = i
        const m = re.exec(code)
        if (m && m[0].length) {
          hit = [cls, m[0]]
          break
        }
      }
      if (hit) {
        if (plain) out.push(['', plain])
        plain = ''
        out.push(hit)
        i += hit[1].length
      } else {
        plain += code[i++]
      }
    }
    if (plain) out.push(['', plain])
    return out
  }

  // Tokenlarni QATORLARGA bo'lib HTML qiladi (ko'p qatorli satr/izoh ham to'g'ri bo'linadi)
  function highlightLines(code, lang) {
    const lines = ['']
    for (const [cls, text] of tokenize(code, lang)) {
      text.split('\n').forEach((piece, k) => {
        if (k > 0) lines.push('')
        if (piece) lines[lines.length - 1] += cls ? `<span class="t-${cls}">${esc(piece)}</span>` : esc(piece)
      })
    }
    return lines
  }

  function codeHtml(code, lang, { numbered = false, hl = [] } = {}) {
    const marks = new Set(hl)
    const lines = highlightLines(code, lang)
    const body = lines
      .map((html, k) => `<span class="ln${marks.has(k + 1) ? ' hl' : ''}" data-n="${k + 1}">${html || ' '}</span>`)
      .join('')
    return { html: body, count: lines.length }
  }

  // ============================ NUSXA OLISH ============================
  function copyText(text, btn) {
    const ok = () => {
      const old = btn.textContent
      btn.textContent = '✓ Nusxa olindi'
      btn.classList.add('copied')
      setTimeout(() => {
        btn.textContent = old
        btn.classList.remove('copied')
      }, 1500)
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok)
    } else {
      const area = document.createElement('textarea')
      area.value = text
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
      ok()
    }
  }

  // ============================ BLOKLAR ============================
  const BADGES = {
    new: ['badge-new', 'Yangi fayl'],
    replace: ['badge-replace', 'Faylni almashtiring'],
    part: ['badge-part', "Faylga qo'shing"],
  }

  function hintText(block) {
    if (block.mode === 'replace') {
      const removed = block.removed ? ` ${block.removed} ta eski qator olib tashlangan.` : ''
      return block.hl.length
        ? `Faylning butun matnini shu bilan almashtiring. <b>Yashil</b> qatorlar — yangi yoki o'zgargan.${removed}`
        : `Faylning butun matnini shu bilan almashtiring.${removed}`
    }
    if (block.mode !== 'part') return ''
    if (block.hint === 'new') return "Yangi fayl yarating — bu uning <b>birinchi qismi</b>, davomi keyinroq qo'shiladi."
    if (block.hint === 'end') return "Faylning <b>oxiriga</b> qo'shing."
    return `Shu qatordan <b>oldin</b> qo'shing: <code>${esc(block.hint.slice(7))}</code>`
  }

  function renderCode(block) {
    const [badgeCls, badgeText] = block.mode === 'part' && block.hint === 'new' ? BADGES.new : BADGES[block.mode]
    const numbered = block.mode !== 'part'
    const { html, count } = codeHtml(block.code, block.lang, { numbered, hl: block.hl })
    const long = count > 50 && block.hl.length === 0
    const hint = hintText(block)
    const wrap = document.createElement('div')
    wrap.className = 'file-block'
    wrap.innerHTML = `
      <div class="file-head">
        <span>📄</span><span class="file-path">${esc(block.path)}</span>
        <span class="badge ${badgeCls}">${badgeText}</span>
        <span class="head-space"></span>
        <button type="button" class="copy-btn">Nusxa olish</button>
      </div>
      ${hint ? `<div class="file-hint ${block.mode === 'replace' ? 'replace' : ''}">${hint}</div>` : ''}
      <pre class="${numbered ? 'numbered' : ''} ${long ? 'collapsed' : ''}"><code>${html}</code></pre>
      ${long ? `<button type="button" class="code-more">▼ Yana ${count - 40} qatorni ko'rsatish</button>` : ''}`
    wrap.querySelector('.copy-btn').onclick = (e) => copyText(block.code + '\n', e.currentTarget)
    const more = wrap.querySelector('.code-more')
    if (more) {
      more.onclick = () => {
        const pre = wrap.querySelector('pre')
        const collapsed = pre.classList.toggle('collapsed')
        more.textContent = collapsed ? `▼ Yana ${count - 40} qatorni ko'rsatish` : '▲ Yig\'ish'
      }
    }
    return wrap
  }

  function renderRun(block) {
    const wrap = document.createElement('div')
    wrap.className = 'run-block'
    const where = block.where ? `<span>📁 <b>${esc(block.where)}</b> papkasida</span>` : ''
    wrap.innerHTML = `
      <div class="run-head">
        <span class="badge badge-run">PowerShell</span>${where}
        <span class="head-space"></span>
        <button type="button" class="copy-btn">Nusxa olish</button>
      </div>
      <pre><code>${codeHtml(block.code, 'powershell').html}</code></pre>`
    wrap.querySelector('.copy-btn').onclick = (e) => copyText(block.code, e.currentTarget)
    return wrap
  }

  function renderTree(block) {
    const pre = document.createElement('pre')
    pre.className = 'tree'
    pre.innerHTML = esc(block.tree).replace(/◀ shu darsda/g, '<span class="tree-mark">◀ shu darsda</span>')
    return pre
  }

  function renderHtml(block) {
    const div = document.createElement('div')
    div.innerHTML = block.html
    // Matn ichidagi ``` kod bloklarini ham ranglaymiz
    div.querySelectorAll('pre.snippet code').forEach((code) => {
      code.innerHTML = codeHtml(code.textContent, code.dataset.lang).html
    })
    return div
  }

  // ============================ SAHIFA ============================
  function saveDone() {
    localStorage.setItem(DONE_KEY, JSON.stringify([...done]))
  }

  function renderList(filter = '') {
    const nav = $('#lessonList')
    nav.innerHTML = ''
    const q = filter.trim().toLowerCase()
    let module = null
    lessons.forEach((L) => {
      if (q && !(`${L.n} ${L.title}`.toLowerCase().includes(q))) return
      if (L.module !== module) {
        module = L.module
        const t = document.createElement('div')
        t.className = 'module-title'
        t.textContent = module
        nav.appendChild(t)
      }
      const a = document.createElement('a')
      a.href = `#/dars/${L.n}`
      a.className = 'lesson-link' + (done.has(L.n) ? ' done' : '') + (L.n === current ? ' active' : '')
      a.innerHTML = `<span class="lesson-num">${done.has(L.n) ? '✓' : L.n}</span><span>${esc(L.title)}</span>`
      nav.appendChild(a)
    })
    const percent = Math.round((done.size / lessons.length) * 100)
    $('#progressBar').style.width = percent + '%'
    $('#progressText').textContent = `${done.size} / ${lessons.length} dars tugatildi (${percent}%)`
  }

  let current = 1

  function render(n) {
    const L = lessons[n - 1]
    if (!L) return render(1)
    current = n
    localStorage.setItem(LAST_KEY, String(n))
    document.title = `${n}. ${L.title} — Kitob do'koni kursi`

    const root = document.createElement('article')
    root.className = 'lesson'
    root.innerHTML = `
      <div class="crumbs">${esc(L.module)} · ${n}-dars${L.time ? ` · ⏱ ${esc(L.time)}` : ''}</div>
      <h1>${esc(L.title)}</h1>
      ${L.goal ? `<div class="goal"><span class="goal-label">Maqsad:</span>${esc(L.goal)}</div>` : ''}
      ${L.files.length ? `<div class="lesson-files">${L.files.map((f) => `<span>${esc(f)}</span>`).join('')}</div>` : ''}`

    for (const block of L.blocks) {
      if (block.type === 'html') root.appendChild(renderHtml(block))
      else if (block.type === 'code') root.appendChild(renderCode(block))
      else if (block.type === 'run') root.appendChild(renderRun(block))
      else if (block.type === 'tree') root.appendChild(renderTree(block))
    }

    const prev = lessons[n - 2]
    const next = lessons[n]
    const end = document.createElement('div')
    end.className = 'lesson-end'
    end.innerHTML = `
      ${prev ? `<a class="nav-btn" href="#/dars/${prev.n}">← ${prev.n}-dars</a>` : ''}
      <button type="button" class="done-btn ${done.has(n) ? 'on' : ''}">${done.has(n) ? '✓ Tugatildi' : 'Darsni tugatdim'}</button>
      ${next ? `<a class="nav-btn next" href="#/dars/${next.n}">${next.n}-dars: ${esc(next.title)} →</a>` : ''}`
    end.querySelector('.done-btn').onclick = (e) => {
      if (done.has(n)) done.delete(n)
      else done.add(n)
      saveDone()
      e.currentTarget.classList.toggle('on', done.has(n))
      e.currentTarget.textContent = done.has(n) ? '✓ Tugatildi' : 'Darsni tugatdim'
      renderList($('#search').value)
    }
    root.appendChild(end)

    const content = $('#content')
    content.innerHTML = ''
    content.appendChild(root)
    renderList($('#search').value)
    document.body.classList.remove('menu-open')
    window.scrollTo(0, 0)
  }

  function route() {
    const m = location.hash.match(/^#\/dars\/(\d+)/)
    if (m) render(Number(m[1]))
    else location.replace(`#/dars/${Number(localStorage.getItem(LAST_KEY)) || 1}`)
  }

  $('#search').addEventListener('input', (e) => renderList(e.target.value))
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('menu-open'))
  window.addEventListener('hashchange', route)
  route()
})()
