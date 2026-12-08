// POO Master – Logica aplicației de învățare
(function () {
  "use strict";

  const LANG_KEY = "poo_master_lang_v2";
  const STORAGE_KEYS = { both: "poo_master_v1", cpp: "poo_master_v1", py: "poo_master_py_v1" };
  const BOX_DAYS = [0, 0, 1, 3, 7, 14]; // intervale Leitner în zile (box 1..5)

  let lang = (function () {
    try {
      const v = localStorage.getItem(LANG_KEY);
      return ["both", "cpp", "py"].includes(v) ? v : "both";
    } catch { return "both"; }
  })();

  const getCourses  = () => lang === "py" ? window.COURSES_PY  : window.COURSES;
  const getQuiz     = () => lang === "py" ? window.QUIZ_PY     : window.QUIZ;
  const getCards    = () => lang === "py" ? window.CARDS_PY    : window.CARDS;
  const getPractice = () => lang === "py" ? window.PRACTICE_PY : window.PRACTICE;
  const langLabel   = () => lang === "both" ? "C++ ∥ Python" : (lang === "py" ? "Python" : "C++");

  // ---------- Stare persistentă ----------
  function defaultState() {
    return {
      doneSections: {},     // { "c2-0": true }
      cards: {},            // { idx: { box: 1..5, next: timestamp } }
      quizStats: { answered: 0, correct: 0, wrongIds: {} },
      exams: [],            // [{ date, score, total, grade }]
      practiceDone: {},     // { idx: true }
      scratch: {},          // { idx: "cod..." }
      streak: { count: 0, lastDay: null }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS[lang]);
      if (!raw) return defaultState();
      const s = JSON.parse(raw);
      return Object.assign(defaultState(), s);
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEYS[lang], JSON.stringify(state)); } catch {}
  }

  function touchActivity() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.streak.lastDay === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.streak.lastDay === yesterday) state.streak.count += 1;
    else state.streak.count = 1;
    state.streak.lastDay = today;
    saveState();
    renderStreak();
  }

  function renderStreak() {
    const el = document.getElementById("streakBox");
    if (!el) return;
    const n = state.streak.count || 0;
    el.textContent = `🔥 ${n} ${n === 1 ? "zi" : "zile"}`;
  }

  // ---------- Utilitare ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightCpp(code) {
    let s = esc(code);
    const placeholders = [];
    const toTag = (n) => {
      let t = "";
      let x = n + 1;
      while (x > 0) { t = String.fromCharCode(65 + ((x - 1) % 26)) + t; x = Math.floor((x - 1) / 26); }
      return `\u0001${t}\u0002`;
    };
    const hold = (html) => {
      const id = toTag(placeholders.length);
      placeholders.push([id, html]);
      return id;
    };

    // Comentarii pe linie și bloc
    s = s.replace(/\/\*[\s\S]*?\*\//g, m => hold(`<span class="tk-c">${m}</span>`));
    s = s.replace(/\/\/[^\n]*/g, m => hold(`<span class="tk-c">${m}</span>`));
    // Șiruri și caractere
    s = s.replace(/&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;/g, m => hold(`<span class="tk-s">${m}</span>`));
    s = s.replace(/'(?:\\.|[^'])*?'/g, m => hold(`<span class="tk-s">${m}</span>`));
    // Directive preprocesor
    s = s.replace(/(^|\n)(#\w+(?:[ \t]+&lt;[^&\n]+&gt;)?)/g, (_, a, b) => a + hold(`<span class="tk-p">${b}</span>`));

    // Cuvinte cheie C++
    const kw = /\b(class|struct|public|private|protected|virtual|static|const|friend|operator|new|delete|return|if|else|for|while|inline|template|typedef|using|namespace|this|NULL|true|false)\b/g;
    s = s.replace(kw, '<span class="tk-k">$1</span>');
    // Tipuri
    const tp = /\b(int|float|double|char|void|long|unsigned|size_t|string|istream|ostream|bool)\b/g;
    s = s.replace(tp, '<span class="tk-t">$1</span>');
    // Numere
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tk-n">$1</span>');

    for (const [id, html] of placeholders) s = s.split(id).join(html);
    return s;
  }

  function highlightPy(code) {
    let s = esc(code);
    const placeholders = [];
    const toTag = (n) => {
      let t = "";
      let x = n + 1;
      while (x > 0) { t = String.fromCharCode(65 + ((x - 1) % 26)) + t; x = Math.floor((x - 1) / 26); }
      return `\u0001${t}\u0002`;
    };
    const hold = (html) => {
      const id = toTag(placeholders.length);
      placeholders.push([id, html]);
      return id;
    };

    // Comentarii (# ...)
    s = s.replace(/#[^\n]*/g, m => hold(`<span class="tk-c">${m}</span>`));
    // Șiruri f-string / ghilimele
    s = s.replace(/f?&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;/g, m => hold(`<span class="tk-s">${m}</span>`));
    s = s.replace(/f?'(?:\\.|[^'])*?'/g, m => hold(`<span class="tk-s">${m}</span>`));
    // Decoratori (@property, @abstractmethod etc.)
    s = s.replace(/(^|\n)([ \t]*@[\w.]+)/g, (_, a, b) => a + hold(`<span class="tk-p">${b}</span>`));

    const kw = /\b(class|def|return|if|elif|else|for|while|in|is|not|and|or|import|from|as|with|pass|raise|del|global|nonlocal|lambda|None|True|False)\b/g;
    s = s.replace(kw, '<span class="tk-k">$1</span>');
    const tp = /\b(self|cls|int|float|str|bool|list|dict|set|tuple|object|super|print|len|isinstance|issubclass|type|range|iter|getattr|ABC|Generic|TypeVar|List)\b/g;
    s = s.replace(tp, '<span class="tk-t">$1</span>');
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tk-n">$1</span>');

    for (const [id, html] of placeholders) s = s.split(id).join(html);
    return s;
  }

  function codeBlock(code, forcedLang) {
    const l = forcedLang || (lang === "py" ? "py" : "cpp");
    return `<pre class="code"><code>${l === "py" ? highlightPy(code) : highlightCpp(code)}</code></pre>`;
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function courseById(id) {
    return getCourses().find(c => c.id === id);
  }

  function courseProgress(course) {
    const total = course.sections.length;
    let done = 0;
    course.sections.forEach((_, i) => {
      if (state.doneSections[`${course.id}-${i}`]) done++;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function totalSectionsProgress() {
    let done = 0, total = 0;
    getCourses().forEach(c => {
      const p = courseProgress(c);
      done += p.done;
      total += p.total;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function cardMeta(idx) {
    return state.cards[idx] || { box: 1, next: 0 };
  }

  function getDueCardIndices(courseFilter = "all") {
    const now = Date.now();
    const out = [];
    getCards().forEach((c, i) => {
      if (courseFilter !== "all" && c.c !== courseFilter) return;
      const m = cardMeta(i);
      if (m.next <= now) out.push(i);
    });
    return out;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- Navigare & Stare UI ----------
  let currentView = "home";
  let activeCourseId = null;
  let examTimer = null;

  function clearExamTimer() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }

  function go(view, opts = {}) {
    clearExamTimer();
    currentView = view;
    if (opts.courseId !== undefined) activeCourseId = opts.courseId;
    $$(".nav a").forEach(a => a.classList.toggle("active", a.dataset.view === view));
    $("#sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "instant" });

    const main = $("#main");
    main.classList.toggle("wide", lang === "both" && ((view === "lessons" && !!activeCourseId) || view === "practice" || view === "cheat"));
    if (view === "home") renderHome(main);
    else if (view === "lessons") activeCourseId ? renderLessonDetail(main, activeCourseId) : renderLessonsList(main);
    else if (view === "cards") renderCards(main, opts.filter || "all");
    else if (view === "quiz") renderQuizSetup(main, opts.preselect);
    else if (view === "exam") renderExamIntro(main);
    else if (view === "practice") renderPractice(main, opts.filter || "all");
    else if (view === "cheat") renderCheat(main);
  }

  // ---------- 1. ACASĂ (Dashboard) ----------
  function renderHome(main) {
    const courses = getCourses();
    const cards = getCards();
    const quiz = getQuiz();
    const practice = getPractice();
    const sec = totalSectionsProgress();
    const due = getDueCardIndices("all").length;
    const mastered = cards.filter((_, i) => cardMeta(i).box >= 4).length;
    const acc = state.quizStats.answered
      ? Math.round((state.quizStats.correct / state.quizStats.answered) * 100)
      : 0;
    const pracDone = Object.values(state.practiceDone).filter(Boolean).length;

    // Următorul curs neterminat
    const nextCourse = courses.find(c => courseProgress(c).pct < 100) || courses[0];

    main.innerHTML = `
      <div class="hero">
        <h1>Bun venit la POO Master (${langLabel()})!</h1>
        <p class="lead" style="color:#d6dcff;margin-bottom:16px">
          ${lang === "both"
            ? `Studiază <b>C++ și Python în paralel</b> pe toate cele 10 cursuri (Curs 2 – Curs 11). Examenul, quiz-urile și flashcards-urile sunt orientate pe <b>C++</b> (materia de examen), cu echivalentele Python alături.`
            : `Toate cele 10 cursuri (Curs 2 – Curs 11) în <b>${langLabel()}</b>: lecții structurate, ${cards.length} flashcards cu repetiție spațiată, ${quiz.length} grile cu explicații și simulare de examen (C++).`}
        </p>
        <div class="row">
          <button class="btn" id="btnContinue">📖 Continuă: Curs ${nextCourse.nr} – ${nextCourse.title}</button>
          <button class="btn sec" id="btnQuickCards">🃏 Revizuiește flashcards (${due} scadente)</button>
          <button class="btn sec" id="btnQuickExam">🎓 Simulare examen (C++)</button>
        </div>
      </div>

      <div class="grid g4">
        <div class="card stat">
          <div class="num">${sec.pct}%</div>
          <div class="lbl">Lecții parcurse (${sec.done}/${sec.total})</div>
        </div>
        <div class="card stat">
          <div class="num">${mastered}/${cards.length}</div>
          <div class="lbl">Flashcards stăpânite (cutia 4–5)</div>
        </div>
        <div class="card stat">
          <div class="num">${acc}%</div>
          <div class="lbl">Acuratețe quiz (${state.quizStats.correct}/${state.quizStats.answered})</div>
        </div>
        <div class="card stat">
          <div class="num">${pracDone}/${practice.length}</div>
          <div class="lbl">Exerciții practice rezolvate</div>
        </div>
      </div>

      <h2>Harta cursurilor (${langLabel()})</h2>
      <div class="grid g2">
        ${courses.map(c => {
          const p = courseProgress(c);
          return `
            <div class="card click course-card" data-cid="${c.id}">
              <div class="row" style="margin-bottom:6px">
                <span class="icon">${c.icon}</span>
                <div>
                  <div class="nr">Cursul ${c.nr}</div>
                  <h3>${c.title}</h3>
                </div>
              </div>
              <p>${c.subtitle}</p>
              <div class="bar"><i style="width:${p.pct}%"></i></div>
              <div class="row small muted" style="margin-top:6px">
                <span>${p.done}/${p.total} secțiuni</span>
                <span class="spacer"></span>
                <span>${p.pct}%</span>
              </div>
            </div>`;
        }).join("")}
      </div>
    `;

    $("#btnContinue", main).onclick = () => go("lessons", { courseId: nextCourse.id });
    $("#btnQuickCards", main).onclick = () => go("cards");
    $("#btnQuickExam", main).onclick = () => go("exam");
    $$(".course-card", main).forEach(el => {
      el.onclick = () => go("lessons", { courseId: el.dataset.cid });
    });
  }

  // ---------- 2. LECȚII ----------
  function renderLessonsList(main) {
    const courses = getCourses();
    main.innerHTML = `
      <h1>Lecții POO (${langLabel()})</h1>
      <p class="lead">Alege un curs pentru a studia teoria, exemplele de cod comentate și observațiile importante de examen.</p>
      <input class="search" id="lessonSearch" placeholder="Caută un concept (ex: ${lang === "py" ? "self, super, MRO, ABC, Abstract Factory" : "virtual, this, copiere, Abstract Factory, friend"})...">
      <div class="grid g2" id="coursesGrid"></div>
    `;

    function draw(q = "") {
      const ql = q.trim().toLowerCase();
      const list = courses.filter(c => {
        if (!ql) return true;
        if (c.title.toLowerCase().includes(ql) || c.subtitle.toLowerCase().includes(ql)) return true;
        return c.sections.some(s =>
          s.t.toLowerCase().includes(ql) ||
          (s.p && s.p.toLowerCase().includes(ql))
        );
      });

      const grid = $("#coursesGrid", main);
      if (!list.length) {
        grid.innerHTML = `<div class="card muted">Niciun curs nu corespunde căutării „${esc(q)}”.</div>`;
        return;
      }
      grid.innerHTML = list.map(c => {
        const p = courseProgress(c);
        return `
          <div class="card click course-card" data-cid="${c.id}">
            <div class="row" style="margin-bottom:6px">
              <span class="icon">${c.icon}</span>
              <div>
                <div class="nr">Cursul ${c.nr}</div>
                <h3>${c.title}</h3>
              </div>
            </div>
            <p>${c.subtitle}</p>
            <div class="bar"><i style="width:${p.pct}%"></i></div>
            <div class="row small muted" style="margin-top:6px">
              <span>${p.done}/${p.total} secțiuni parcurse</span>
              <span class="spacer"></span>
              <span>${p.pct}%</span>
            </div>
          </div>`;
      }).join("");

      $$(".course-card", grid).forEach(el => {
        el.onclick = () => go("lessons", { courseId: el.dataset.cid });
      });
    }

    draw();
    $("#lessonSearch", main).oninput = (e) => draw(e.target.value);
  }

  function renderLessonDetail(main, cid) {
    const courses = getCourses();
    const idx = courses.findIndex(c => c.id === cid);
    const c = courses[idx];
    if (!c) return go("lessons", { courseId: null });
    const prev = courses[idx - 1];
    const next = courses[idx + 1];
    const p = courseProgress(c);
    const pyCourse = lang === "both" ? window.COURSES_PY.find(x => x.id === cid) : null;

    const renderSectionCard = (s, i, lng, withCheck) => {
      const done = withCheck && !!state.doneSections[`${c.id}-${i}`];
      return `
        <section class="section" ${withCheck ? `id="sec-${i}"` : ""}>
          <h3>
            <span>${s.t}</span>
            ${withCheck ? `<label class="check"><input type="checkbox" data-key="${c.id}-${i}" data-idx="${i}" ${done ? "checked" : ""}> Parcurs</label>` : ""}
          </h3>
          ${s.p ? `<div class="body">${s.p}</div>` : ""}
          ${s.code ? codeBlock(s.code, lng) : ""}
          ${s.tip ? `<div class="note tip">💡 <b>De reținut:</b> ${s.tip}</div>` : ""}
          ${s.warn ? `<div class="note warn">⚠️ <b>Atenție:</b> ${s.warn}</div>` : ""}
        </section>`;
    };

    const bodyHtml = lang === "both" && pyCourse
      ? `
        <div class="parallel-grid">
          <div>
            <div class="col-head cpp">⚡ C++ <span class="badge">Pentru examen</span></div>
            ${c.sections.map((s, i) => renderSectionCard(s, i, "cpp", true)).join("")}
          </div>
          <div>
            <div class="col-head py">🐍 Python <span class="badge">Echivalent</span></div>
            ${pyCourse.sections.map((s, i) => renderSectionCard(s, i, "py", false)).join("")}
          </div>
        </div>`
      : `
        <div class="lesson-layout">
          <aside class="toc">
            <div class="small muted" style="padding:4px 8px 8px;font-weight:700">CUPRINS (<span id="tocPct">${p.pct}%</span>)</div>
            ${c.sections.map((s, i) => {
              const done = !!state.doneSections[`${c.id}-${i}`];
              return `<a href="#sec-${i}" id="toc-${i}" class="${done ? "done" : ""}"><span>${done ? "✓" : "•"}</span><span>${s.t}</span></a>`;
            }).join("")}
          </aside>
          <div>
            ${c.sections.map((s, i) => renderSectionCard(s, i, lang === "py" ? "py" : "cpp", true)).join("")}
          </div>
        </div>`;

    main.innerHTML = `
      <div class="row" style="margin-bottom:14px">
        <button class="btn sec" id="backLessons">← Toate cursurile</button>
        <span class="spacer"></span>
        <button class="btn sec" id="goCardsC">🃏 Flashcards Curs ${c.nr}</button>
        <button class="btn" id="goQuizC">✅ Quiz Curs ${c.nr}</button>
      </div>

      <div class="row" style="margin-bottom:4px">
        <span style="font-size:32px">${c.icon}</span>
        <div>
          <div class="small" style="color:var(--accent2);font-weight:700">CURSUL ${c.nr} · ${langLabel()} · <span id="hdrPct">${p.pct}%</span> parcurs</div>
          <h1>${c.title}</h1>
        </div>
      </div>
      <p class="lead">${c.subtitle}</p>

      ${bodyHtml}

      <div class="row" style="margin-top:20px">
        ${prev ? `<button class="btn sec" id="prevC">← Curs ${prev.nr}: ${prev.title}</button>` : "<span></span>"}
        <span class="spacer"></span>
        <button class="btn ok" id="markAllDone">✓ Marchează tot cursul parcurs</button>
        ${next ? `<button class="btn" id="nextC">Curs ${next.nr}: ${next.title} →</button>` : ""}
      </div>
    `;

    $("#backLessons", main).onclick = () => go("lessons", { courseId: null });
    $("#goCardsC", main).onclick = () => go("cards", { filter: c.id });
    $("#goQuizC", main).onclick = () => go("quiz", { preselect: c.id });
    if (prev) $("#prevC", main).onclick = () => go("lessons", { courseId: prev.id });
    if (next) $("#nextC", main).onclick = () => go("lessons", { courseId: next.id });

    function refreshToc() {
      const pr = courseProgress(c);
      const t = $("#tocPct", main);
      if (t) t.textContent = `${pr.pct}%`;
      const h = $("#hdrPct", main);
      if (h) h.textContent = `${pr.pct}%`;
    }

    $$(".check input", main).forEach(cb => {
      cb.onchange = () => {
        const key = cb.dataset.key;
        const i = cb.dataset.idx;
        if (cb.checked) { state.doneSections[key] = true; touchActivity(); }
        else delete state.doneSections[key];
        saveState();
        const a = $(`#toc-${i}`, main);
        if (a) {
          a.classList.toggle("done", cb.checked);
          a.firstElementChild.textContent = cb.checked ? "✓" : "•";
        }
        refreshToc();
      };
    });

    $("#markAllDone", main).onclick = () => {
      c.sections.forEach((_, i) => {
        state.doneSections[`${c.id}-${i}`] = true;
      });
      touchActivity();
      saveState();
      toast(`Cursul ${c.nr} a fost marcat ca parcurs!`);
      renderLessonDetail(main, cid);
    };
  }

  // ---------- 3. FLASHCARDS (Leitner) ----------
  function renderCards(main, initialFilter = "all") {
    const allCards = getCards();
    const courses = getCourses();
    let filter = initialFilter;
    let onlyDue = true;
    let queue = [];
    let pos = 0;
    let flipped = false;

    function buildQueue() {
      const now = Date.now();
      queue = [];
      allCards.forEach((c, i) => {
        if (filter !== "all" && c.c !== filter) return;
        const m = cardMeta(i);
        if (!onlyDue || m.next <= now) queue.push(i);
      });
      queue = shuffle(queue);
      pos = 0;
      flipped = false;
    }

    function boxCounts() {
      const counts = [0, 0, 0, 0, 0, 0];
      allCards.forEach((c, i) => {
        if (filter !== "all" && c.c !== filter) return;
        counts[cardMeta(i).box]++;
      });
      return counts;
    }

    function rate(delta) {
      if (pos >= queue.length) return;
      const idx = queue[pos];
      const cur = cardMeta(idx);
      let nextBox;
      if (delta === 0) nextBox = 1;
      else nextBox = Math.max(1, Math.min(5, cur.box + delta));
      const waitDays = BOX_DAYS[nextBox];
      state.cards[idx] = {
        box: nextBox,
        next: waitDays === 0 ? Date.now() + 60 * 1000 : Date.now() + waitDays * 86400000
      };
      touchActivity();
      saveState();

      if (delta === 0) {
        // re-inserează mai târziu în sesiune ca să îl fixezi
        queue.push(idx);
      }
      pos++;
      flipped = false;
      draw();
    }

    function draw() {
      const counts = boxCounts();
      const totalInFilter = counts.slice(1).reduce((a, b) => a + b, 0);
      const dueCount = getDueCardIndices(filter).length;

      let stageHtml = "";
      if (queue.length === 0 || pos >= queue.length) {
        stageHtml = `
          <div class="card" style="text-align:center;padding:42px 24px;max-width:640px;margin:16px auto">
            <div style="font-size:46px;margin-bottom:8px">🎉</div>
            <h3>${queue.length === 0 ? "Nu ai carduri scadente acum!" : "Sesiune terminată!"}</h3>
            <p class="muted">${dueCount} carduri scadente din ${totalInFilter} în selecția curentă.</p>
            <div class="row" style="justify-content:center;margin-top:16px">
              <button class="btn" id="practiceAll">Repetă toate (${totalInFilter})</button>
              ${dueCount > 0 ? `<button class="btn sec" id="restartDue">Continuă scadentele (${dueCount})</button>` : ""}
            </div>
          </div>`;
      } else {
        const idx = queue[pos];
        const card = allCards[idx];
        const meta = cardMeta(idx);
        const crs = courseById(card.c);
        stageHtml = `
          <div class="row small muted" style="max-width:640px;margin:10px auto 4px">
            <span>Card ${pos + 1} din ${queue.length}</span>
            <span class="spacer"></span>
            <span>Cutia Leitner ${meta.box}/5</span>
          </div>
          <div class="fc-wrap">
            <div class="fc ${flipped ? "flip" : ""}" id="fcCard">
              <div class="fc-face fc-front">
                <span class="pill tag">Curs ${crs.nr} · ${crs.title}</span>
                <div>${card.q}</div>
                <div class="hint">Click sau <kbd>Space</kbd> pentru a întoarce</div>
              </div>
              <div class="fc-face fc-back">
                <span class="pill tag">Răspuns</span>
                <div>${card.a}</div>
                <div class="hint">Evaluează cât de ușor ți-ai amintit</div>
              </div>
            </div>
          </div>
          <div class="rate" style="visibility:${flipped ? "visible" : "hidden"}">
            <button class="btn bad" data-r="0">1 · Nu știu</button>
            <button class="btn warn" data-r="0.5">2 · Greu</button>
            <button class="btn" data-r="1">3 · Bine</button>
            <button class="btn ok" data-r="2">4 · Ușor</button>
          </div>
          <div class="small muted" style="text-align:center;margin-top:10px">
            Taste rapide: <kbd>Space</kbd> întoarce · <kbd>1</kbd>–<kbd>4</kbd> evaluare
          </div>`;
      }

      main.innerHTML = `
        <h1>Flashcards (${langLabel()})</h1>
        <p class="lead">Sistem Leitner în 5 cutii: cardurile grele revin imediat, cele știute se programează la 1, 3, 7 și 14 zile.</p>

        <div class="card" style="margin-bottom:16px">
          <div class="row" style="margin-bottom:12px">
            <div class="chips" id="fcChips">
              <span class="chip ${filter === "all" ? "on" : ""}" data-f="all">Toate (${allCards.length})</span>
              ${courses.map(c => `<span class="chip ${filter === c.id ? "on" : ""}" data-f="${c.id}">C${c.nr}</span>`).join("")}
            </div>
            <span class="spacer"></span>
            <label class="small muted" style="display:flex;align-items:center;gap:6px;cursor:pointer">
              <input type="checkbox" id="chkDue" ${onlyDue ? "checked" : ""}> Doar scadente (${dueCount})
            </label>
          </div>
          <div class="boxes">
            <div><b>${counts[1]}</b>Cutia 1 (azi)</div>
            <div><b>${counts[2]}</b>Cutia 2 (1 zi)</div>
            <div><b>${counts[3]}</b>Cutia 3 (3 zile)</div>
            <div><b>${counts[4]}</b>Cutia 4 (7 zile)</div>
            <div><b>${counts[5]}</b>Cutia 5 (14 zile)</div>
          </div>
        </div>

        ${stageHtml}
      `;

      $$("#fcChips .chip", main).forEach(ch => {
        ch.onclick = () => { filter = ch.dataset.f; buildQueue(); draw(); };
      });
      $("#chkDue", main).onchange = (e) => { onlyDue = e.target.checked; buildQueue(); draw(); };

      const fc = $("#fcCard", main);
      if (fc) {
        fc.onclick = () => { flipped = !flipped; draw(); };
        $$(".rate button", main).forEach(b => {
          b.onclick = () => {
            const v = Number(b.dataset.r);
            if (v === 0.5) {
              // Greu: păstrează cutia sau duce în cutia 2, 1 zi
              const idx = queue[pos];
              const cur = cardMeta(idx);
              const nb = Math.min(2, cur.box);
              state.cards[idx] = { box: nb, next: Date.now() + 86400000 };
              touchActivity(); saveState();
              pos++; flipped = false; draw();
            } else {
              rate(v);
            }
          };
        });
      }

      const pAll = $("#practiceAll", main);
      if (pAll) pAll.onclick = () => { onlyDue = false; buildQueue(); draw(); };
      const rDue = $("#restartDue", main);
      if (rDue) rDue.onclick = () => { onlyDue = true; buildQueue(); draw(); };
    }

    buildQueue();
    draw();

    // Shortcut-uri tastatură pentru flashcards
    window._keyHandler = (e) => {
      if (currentView !== "cards") return;
      if (e.code === "Space") {
        e.preventDefault();
        if (pos < queue.length) { flipped = !flipped; draw(); }
      } else if (flipped && ["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code)) {
        const map = { Digit1: 0, Digit2: 0.5, Digit3: 1, Digit4: 2 };
        const v = map[e.code];
        if (v === 0.5) {
          const idx = queue[pos];
          const nb = Math.min(2, cardMeta(idx).box);
          state.cards[idx] = { box: nb, next: Date.now() + 86400000 };
          touchActivity(); saveState();
          pos++; flipped = false; draw();
        } else rate(v);
      }
    };
  }

  // ---------- 4. QUIZ ----------
  function renderQuizSetup(main, preselect) {
    const courses = getCourses();
    const allQuiz = getQuiz();
    const selected = new Set(preselect ? [preselect] : courses.map(c => c.id));
    let count = 10;
    let onlyWrong = false;

    function draw() {
      const wrongCount = Object.keys(state.quizStats.wrongIds || {}).length;
      const pool = allQuiz.map((q, i) => ({ ...q, _id: i })).filter(q => {
        if (onlyWrong) return !!state.quizStats.wrongIds[q._id];
        return selected.has(q.c);
      });

      main.innerHTML = `
        <h1>Quiz pe capitole (${langLabel()})</h1>
        <p class="lead">Testează-ți cunoștințele cu feedback imediat și explicații pentru fiecare întrebare.</p>

        <div class="card" style="max-width:760px">
          <h3>1. Alege cursurile</h3>
          <div class="row" style="margin-bottom:10px">
            <button class="btn sec small" id="selAll">Selectează toate</button>
            <button class="btn sec small" id="selNone">Deselectează</button>
            ${wrongCount > 0 ? `<button class="btn ${onlyWrong ? "warn" : "sec"} small" id="btnWrong">🔁 Doar greșite anterior (${wrongCount})</button>` : ""}
          </div>
          <div class="chips" id="qChips">
            ${courses.map(c => `
              <span class="chip ${!onlyWrong && selected.has(c.id) ? "on" : ""}" data-c="${c.id}">
                C${c.nr}: ${c.title}
              </span>`).join("")}
          </div>

          <h3 style="margin-top:20px">2. Număr de întrebări</h3>
          <div class="chips" id="cntChips">
            ${[5, 10, 20, 999].map(n => `
              <span class="chip ${count === n ? "on" : ""}" data-n="${n}">
                ${n === 999 ? `Toate (${pool.length})` : n}
              </span>`).join("")}
          </div>

          <div class="row" style="margin-top:22px">
            <button class="btn" id="startQuiz" ${pool.length === 0 ? "disabled" : ""}>
              Începe quiz-ul (${Math.min(count, pool.length)} întrebări) →
            </button>
            <span class="small muted">${pool.length} întrebări disponibile în selecție</span>
          </div>
        </div>
      `;

      $("#selAll", main).onclick = () => { onlyWrong = false; courses.forEach(c => selected.add(c.id)); draw(); };
      $("#selNone", main).onclick = () => { onlyWrong = false; selected.clear(); draw(); };
      const bw = $("#btnWrong", main);
      if (bw) bw.onclick = () => { onlyWrong = !onlyWrong; draw(); };

      $$("#qChips .chip", main).forEach(ch => {
        ch.onclick = () => {
          onlyWrong = false;
          const id = ch.dataset.c;
          if (selected.has(id)) selected.delete(id); else selected.add(id);
          draw();
        };
      });
      $$("#cntChips .chip", main).forEach(ch => {
        ch.onclick = () => { count = Number(ch.dataset.n); draw(); };
      });
      $("#startQuiz", main).onclick = () => {
        const items = shuffle(pool).slice(0, Math.min(count, pool.length));
        runQuizSession(main, items);
      };
    }

    draw();
  }

  function runQuizSession(main, items) {
    let i = 0;
    let picked = null;
    let score = 0;
    const wrongList = [];

    function pick(optIdx) {
      if (picked !== null) return;
      picked = optIdx;
      const q = items[i];
      const ok = optIdx === q.a;
      state.quizStats.answered++;
      if (ok) {
        score++;
        state.quizStats.correct++;
        delete state.quizStats.wrongIds[q._id];
      } else {
        state.quizStats.wrongIds[q._id] = true;
        wrongList.push({ q, chosen: optIdx });
      }
      touchActivity();
      saveState();
      draw();
    }

    function next() {
      if (picked === null) return;
      i++;
      picked = null;
      if (i >= items.length) drawResult();
      else draw();
    }

    function draw() {
      const q = items[i];
      const crs = courseById(q.c);
      const pct = Math.round(((i + (picked !== null ? 1 : 0)) / items.length) * 100);
      const letters = ["A", "B", "C", "D"];

      main.innerHTML = `
        <div class="q-card">
          <div class="row" style="margin-bottom:10px">
            <span class="pill">Întrebarea ${i + 1} / ${items.length}</span>
            <span class="pill">Curs ${crs.nr}: ${crs.title}</span>
            <span class="spacer"></span>
            <span class="small muted">Scor: <b>${score}</b></span>
          </div>
          <div class="bar" style="margin-bottom:18px"><i style="width:${pct}%"></i></div>

          <div class="card">
            <div class="q-text">${esc(q.q)}</div>
            ${q.code ? codeBlock(q.code) : ""}
            <div class="opts">
              ${q.o.map((opt, idx) => {
                let cls = "opt";
                if (picked !== null) {
                  cls += " locked";
                  if (idx === q.a) cls += " correct";
                  else if (idx === picked) cls += " wrong";
                }
                return `<div class="${cls}" data-idx="${idx}"><span class="key">${letters[idx]}</span><span>${esc(opt)}</span></div>`;
              }).join("")}
            </div>
            ${picked !== null ? `<div class="explain"><b>${picked === q.a ? "✅ Corect!" : "❌ Greșit."}</b> ${esc(q.e)}</div>` : ""}
          </div>

          <div class="row" style="margin-top:16px">
            <button class="btn sec" id="quitQ">Renunță</button>
            <span class="spacer"></span>
            ${picked !== null ? `<button class="btn" id="nextQ">${i + 1 < items.length ? "Următoarea →" : "Vezi rezultatul →"}</button>` : `<span class="small muted">Taste: <kbd>1</kbd>–<kbd>4</kbd> alege · <kbd>Enter</kbd> continuă</span>`}
          </div>
        </div>
      `;

      $$(".opt", main).forEach(el => {
        el.onclick = () => pick(Number(el.dataset.idx));
      });
      $("#quitQ", main).onclick = () => renderQuizSetup(main);
      const nBtn = $("#nextQ", main);
      if (nBtn) nBtn.onclick = next;
    }

    function drawResult() {
      const pct = Math.round((score / items.length) * 100);
      main.innerHTML = `
        <div class="q-card">
          <div class="card" style="text-align:center;padding:30px">
            <div class="result-big">${pct}%</div>
            <h2>${score} din ${items.length} răspunsuri corecte</h2>
            <p class="muted">${pct >= 85 ? "Excelent! Ești pregătit pe aceste capitole." : pct >= 60 ? "Bine, dar mai merită revizuite întrebările greșite." : "Recomand să reiei lecțiile și flashcard-urile de pe aceste capitole."}</p>
            <div class="row" style="justify-content:center;margin-top:18px">
              <button class="btn" id="againBtn">Alt quiz</button>
              ${wrongList.length ? `<button class="btn warn" id="retryWrong">Reia greșelile (${wrongList.length})</button>` : ""}
              <button class="btn sec" id="homeBtn">Acasă</button>
            </div>
          </div>

          ${wrongList.length ? `
            <h2>Întrebări greșite</h2>
            ${wrongList.map(({ q, chosen }) => `
              <div class="review-item">
                <div><b>${esc(q.q)}</b></div>
                <div class="small" style="color:var(--bad);margin-top:4px">Răspunsul tău: ${esc(q.o[chosen])}</div>
                <div class="small" style="color:var(--ok)">Corect: ${esc(q.o[q.a])}</div>
                <div class="small muted" style="margin-top:4px">${esc(q.e)}</div>
              </div>`).join("")}
          ` : ""}
        </div>
      `;

      $("#againBtn", main).onclick = () => renderQuizSetup(main);
      $("#homeBtn", main).onclick = () => go("home");
      const rw = $("#retryWrong", main);
      if (rw) rw.onclick = () => runQuizSession(main, wrongList.map(w => w.q));
    }

    draw();
    window._keyHandler = (e) => {
      if (currentView !== "quiz" || i >= items.length) return;
      if (picked === null && ["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code)) {
        const k = Number(e.code.slice(-1)) - 1;
        if (k < items[i].o.length) pick(k);
      } else if (picked !== null && e.code === "Enter") {
        next();
      }
    };
  }

  // ---------- 5. SIMULARE EXAMEN (întotdeauna în C++) ----------
  function renderExamIntro(main) {
    const allQuiz = window.QUIZ;
    const examN = Math.min(25, allQuiz.length);
    const history = state.exams.slice().reverse().slice(0, 8);
    main.innerHTML = `
      <div class="row" style="margin-bottom:6px">
        <h1 style="margin:0">Simulare examen POO</h1>
        <span class="pill" style="border-color:var(--accent);color:var(--text)">⚡ Examen oficial: C++</span>
      </div>
      <p class="lead">${examN} de întrebări aleatorii în <b>C++</b> din toate cursurile (2–11), limită de timp 20 de minute, notare pe scara 1–10. Răspunsurile pot fi modificate înainte de predare.</p>

      <div class="card" style="max-width:680px;margin-bottom:20px">
        <div class="row">
          <div>
            <h3>Pregătit pentru testare?</h3>
            <p class="small muted" style="margin:0">Nota se calculează: 1 punct din oficiu + 9 × (corecte / ${examN}).</p>
          </div>
          <span class="spacer"></span>
          <button class="btn" id="startExam">🎓 Începe simularea (C++)</button>
        </div>
      </div>

      ${history.length ? `
        <h2>Ultimele simulări</h2>
        <div class="card" style="max-width:680px">
          <table class="tbl" style="margin:0">
            <tr><th>Data</th><th>Scor</th><th>Notă</th></tr>
            ${history.map(h => `<tr><td>${h.date}</td><td>${h.score}/${h.total}</td><td><b>${h.grade.toFixed(2)}</b></td></tr>`).join("")}
          </table>
        </div>` : ""}
    `;

    $("#startExam", main).onclick = () => {
      const items = shuffle(allQuiz.map((q, i) => ({ ...q, _id: i }))).slice(0, examN);
      runExam(main, items);
    };
  }

  function runExam(main, items) {
    const answers = new Array(items.length).fill(null);
    let idx = 0;
    let secLeft = 20 * 60;

    function fmtTime(s) {
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function finish() {
      clearExamTimer();
      let score = 0;
      const wrong = [];
      items.forEach((q, k) => {
        if (answers[k] === q.a) {
          score++;
          delete state.quizStats.wrongIds[q._id];
        } else {
          state.quizStats.wrongIds[q._id] = true;
          wrong.push({ q, chosen: answers[k] });
        }
      });
      const grade = 1 + 9 * (score / items.length);
      state.exams.push({
        date: new Date().toLocaleString("ro-RO"),
        score,
        total: items.length,
        grade
      });
      touchActivity();
      saveState();

      main.innerHTML = `
        <div class="q-card">
          <div class="card" style="text-align:center;padding:30px">
            <div class="small muted">NOTA OBȚINUTĂ</div>
            <div class="result-big">${grade.toFixed(2)}</div>
            <h2>${score} din ${items.length} răspunsuri corecte</h2>
            <p class="muted">${grade >= 9 ? "Nivel de nota 10!" : grade >= 5 ? "Promovat! Analizează greșelile de mai jos pentru o notă și mai mare." : "Sub nota 5 — recapitulare necesară pe capitolele cu greșeli."}</p>
            <div class="row" style="justify-content:center;margin-top:16px">
              <button class="btn" id="newExam">Simulare nouă</button>
              <button class="btn sec" id="goHome">Acasă</button>
            </div>
          </div>

          ${wrong.length ? `
            <h2>Corectare (${wrong.length} greșite / necompletate)</h2>
            ${wrong.map(({ q, chosen }) => `
              <div class="review-item">
                <div><b>${esc(q.q)}</b></div>
                <div class="small" style="color:var(--bad);margin-top:4px">Răspunsul tău: ${chosen === null ? "<i>necompletat</i>" : esc(q.o[chosen])}</div>
                <div class="small" style="color:var(--ok)">Corect: ${esc(q.o[q.a])}</div>
                <div class="small muted" style="margin-top:4px">${esc(q.e)}</div>
              </div>`).join("")}
          ` : ""}
        </div>
      `;

      $("#newExam", main).onclick = () => renderExamIntro(main);
      $("#goHome", main).onclick = () => go("home");
    }

    function draw() {
      const q = items[idx];
      const crs = courseById(q.c);
      const answeredCount = answers.filter(x => x !== null).length;
      const letters = ["A", "B", "C", "D"];

      main.innerHTML = `
        <div class="q-card">
          <div class="row" style="margin-bottom:12px">
            <span class="pill">Întrebarea ${idx + 1} / ${items.length}</span>
            <span class="pill">Curs ${crs.nr}</span>
            <span class="pill">${answeredCount}/${items.length} completate</span>
            <span class="spacer"></span>
            <span class="timer ${secLeft < 120 ? "low" : ""}" id="examTimer">${fmtTime(secLeft)}</span>
          </div>

          <div class="card">
            <div class="q-text">${esc(q.q)}</div>
            ${q.code ? codeBlock(q.code, "cpp") : ""}
            <div class="opts">
              ${q.o.map((opt, k) => `
                <div class="opt ${answers[idx] === k ? "sel" : ""}" data-k="${k}">
                  <span class="key">${letters[k]}</span><span>${esc(opt)}</span>
                </div>`).join("")}
            </div>
          </div>

          <div class="row" style="margin-top:14px">
            <button class="btn sec" id="prevE" ${idx === 0 ? "disabled" : ""}>← Înapoi</button>
            <button class="btn sec" id="nextE" ${idx === items.length - 1 ? "disabled" : ""}>Înainte →</button>
            <span class="spacer"></span>
            <button class="btn ok" id="submitE">Predă lucrarea</button>
          </div>

          <div class="qnav">
            ${items.map((_, k) => `<button data-k="${k}" class="${answers[k] !== null ? "ans" : ""} ${k === idx ? "cur" : ""}">${k + 1}</button>`).join("")}
          </div>
        </div>
      `;

      $$(".opt", main).forEach(el => {
        el.onclick = () => { answers[idx] = Number(el.dataset.k); draw(); };
      });
      $("#prevE", main).onclick = () => { if (idx > 0) { idx--; draw(); } };
      $("#nextE", main).onclick = () => { if (idx < items.length - 1) { idx++; draw(); } };
      $("#submitE", main).onclick = () => {
        const left = answers.filter(x => x === null).length;
        if (left > 0 && !confirm(`Mai ai ${left} întrebări necompletate. Predai lucrarea?`)) return;
        finish();
      };
      $$(".qnav button", main).forEach(b => {
        b.onclick = () => { idx = Number(b.dataset.k); draw(); };
      });
    }

    draw();
    examTimer = setInterval(() => {
      secLeft--;
      const t = document.getElementById("examTimer");
      if (t) {
        t.textContent = fmtTime(Math.max(0, secLeft));
        t.classList.toggle("low", secLeft < 120);
      }
      if (secLeft <= 0) {
        toast("Timpul a expirat! Lucrarea a fost predată.");
        finish();
      }
    }, 1000);
  }

  // ---------- 6. EXERCIȚII PRACTICE ----------
  function findMatchingPyPractice(cppItem) {
    const sameCourse = window.PRACTICE_PY.filter(x => x.c === cppItem.c);
    if (sameCourse.length === 1) return sameCourse[0];
    const words = cppItem.title.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    return sameCourse.find(x => words.some(w => x.title.toLowerCase().includes(w))) || null;
  }

  function renderPractice(main, initialFilter = "all") {
    const allPrac = getPractice();
    const courses = getCourses();
    let filter = initialFilter;

    function draw() {
      const list = allPrac.map((p, i) => ({ ...p, _i: i }))
        .filter(p => filter === "all" || p.c === filter);

      main.innerHTML = `
        <h1>Exerciții practice (${langLabel()})</h1>
        <p class="lead">${lang === "both" ? "Scrie rezolvarea în <b>C++</b> (pentru examen), apoi compară soluția model <b>C++ și Python în paralel</b>." : "Scrie schița de rezolvare în caseta de cod (se salvează automat în browser), apoi compară cu soluția model."}</p>

        <div class="chips" id="prChips" style="margin-bottom:18px">
          <span class="chip ${filter === "all" ? "on" : ""}" data-f="all">Toate (${allPrac.length})</span>
          ${courses.filter(c => allPrac.some(p => p.c === c.id)).map(c =>
            `<span class="chip ${filter === c.id ? "on" : ""}" data-f="${c.id}">C${c.nr}</span>`).join("")}
        </div>

        ${list.map(p => {
          const crs = courseById(p.c);
          const done = !!state.practiceDone[p._i];
          const saved = state.scratch[p._i] || "";
          const pyMatch = lang === "both" ? findMatchingPyPractice(p) : null;
          const solHtml = pyMatch
            ? `<div class="parallel-grid" style="margin-top:10px">
                 <div><div class="col-head cpp">⚡ C++ <span class="badge">Examen</span></div>${codeBlock(p.sol, "cpp")}</div>
                 <div><div class="col-head py">🐍 Python <span class="badge">Echivalent</span></div>${codeBlock(pyMatch.sol, "py")}</div>
               </div>`
            : codeBlock(p.sol, lang === "py" ? "py" : "cpp");
          return `
            <div class="card" style="margin-bottom:16px">
              <div class="row" style="margin-bottom:8px">
                <span class="pill">Curs ${crs.nr}</span>
                <h3 style="margin:0">${p.title}</h3>
                <span class="spacer"></span>
                <label class="check">
                  <input type="checkbox" class="pr-done" data-i="${p._i}" ${done ? "checked" : ""}>
                  Rezolvat
                </label>
              </div>
              <div class="small" style="color:#d6dcff">${p.task}</div>
              <textarea class="scratch" data-i="${p._i}" placeholder="${lang === "py" ? "# Scrie aici rezolvarea ta Python..." : "// Scrie aici rezolvarea ta C++..."}">${esc(saved)}</textarea>
              <details class="sol">
                <summary>${pyMatch ? "Vezi soluția model (C++ ∥ Python)" : "Vezi soluția model"}</summary>
                ${solHtml}
              </details>
            </div>`;
        }).join("")}
      `;

      $$("#prChips .chip", main).forEach(ch => {
        ch.onclick = () => { filter = ch.dataset.f; draw(); };
      });
      $$(".pr-done", main).forEach(cb => {
        cb.onchange = () => {
          const i = cb.dataset.i;
          if (cb.checked) { state.practiceDone[i] = true; touchActivity(); }
          else delete state.practiceDone[i];
          saveState();
        };
      });
      $$("textarea.scratch", main).forEach(ta => {
        ta.oninput = () => {
          state.scratch[ta.dataset.i] = ta.value;
          saveState();
        };
      });
    }

    draw();
  }

  // ---------- 7. FIȘĂ RAPIDĂ (Cheat Sheet) ----------
  const CHEAT_BLOCKS = [
    { h: "Modificatori de protecție & derivare", items: [
      "<code>class</code> → implicit <b>private</b>; <code>struct</code> → implicit <b>public</b>.",
      "<code>private</code>: doar clasa; <code>protected</code>: clasa + derivatele; <code>public</code>: oricine.",
      "Derivare <b>public</b>: protected→protected, public→public (private rămâne inaccesibil).",
      "Derivare <b>private</b>: protected→private, public→private (private rămâne inaccesibil)."
    ]},
    { h: "Constructori, copiere & destructor", items: [
      "Fără tip returnat, nu se moștenesc, fără pointeri la ei.",
      "Definești un constructor cu parametri ⇒ compilatorul <b>nu</b> mai generează constructorul implicit.",
      "Copiere: <code>X(const X &amp;ref)</code> – obligatoriu pentru atribute pointer (copiere adâncă).",
      "Destructor: <code>~X()</code>, unul singur, fără parametri. Obiecte <code>new</code> ⇒ <code>delete</code>."
    ]},
    { h: "const & pointeri", items: [
      "<code>const char *p</code> → date constante, pointer mobil.",
      "<code>char * const p</code> → pointer constant, date modificabile.",
      "Dată membră <code>const</code> → se inițializează prin <b>lista de inițializare</b>; diferă între obiecte.",
      "<code>int f() const;</code> → metodă const (apelabilă pe obiecte const). <code>const int f();</code> → returnează const."
    ]},
    { h: "static, this & friend", items: [
      "<code>this</code>: <code>Clasa *const this</code> – lipsește în funcțiile statice.",
      "Dată <code>static</code>: un singur exemplar comun; se definește în afara clasei: <code>int C::x = 0;</code>.",
      "Metodă <code>static</code>: accesează doar date statice, apel <code>C::f()</code>.",
      "<code>friend</code>: nu e reflexivă/simetrică, nu e tranzitivă, nu se moștenește."
    ]},
    { h: "Supraîncărcarea operatorilor", items: [
      "Membru: <b>aritatea − 1</b> parametri; Friend: <b>aritatea</b> parametri.",
      "Nu se pot supraîncărca: <code>.</code> , <code>::</code> , <code>?:</code>.",
      "<code>=</code>: doar membru nestatic, verifică <code>this != &amp;dr</code>, eliberează, copiază, <code>return *this;</code>.",
      "<code>++</code> post: parametru convențional <code>int</code>, returnează copia veche.",
      "<code>&lt;&lt;</code> și <code>&gt;&gt;</code>: funcții globale <b>friend</b>; returnează <code>ostream&amp;</code> / <code>istream&amp;</code>."
    ]},
    { h: "Conversii utilizator", items: [
      "predefinit → TAD: <b>implicită</b>, prin constructor cu 1 parametru (sau restul impliciți).",
      "TAD → predefinit: <b>explicită</b>, prin <code>operator tip()</code> (fără tip returnat în antet).",
      "TAD → TAD: prin constructor (în destinație) sau prin operator (în sursă).",
      "Derivată → bază: permis (<code>a = b</code>); Bază → derivată: doar cu constructor <code>B(A)</code>."
    ]},
    { h: "Relații între clase (UML)", items: [
      "<b>a fi</b> (IsA) → derivare; <b>a avea</b> (HasA) → agregare; alt verb → asociere.",
      "Asociere: pointer(i) sau clasă nouă (m:n bidirecțional / atribute proprii).",
      "Agregare: fixă, variabilă (tablou), recursivă (pointer la propria clasă)."
    ]},
    { h: "Virtual, polimorfism & abstracte", items: [
      "Diamant (moștenire multiplă) ⇒ <code>virtual public Baza</code>.",
      "<code>virtual</code> în bază ⇒ legare dinamică (late binding) prin pointeri.",
      "Constructorii și metodele statice <b>nu</b> pot fi virtuale.",
      "<code>virtual tip f() = 0;</code> ⇒ virtuală pură ⇒ clasă <b>abstractă</b> (nu se instanțiază)."
    ]},
    { h: "Template & Abstract Factory", items: [
      "<code>template &lt;class T&gt; class C { ... };</code> · metodă externă: <code>template &lt;class T&gt; void C&lt;T&gt;::f()</code>.",
      "Clasă generică (template) ≠ clasă abstractă.",
      "Design Pattern = nume + problemă + soluție + costuri–beneficii. Scop: creaționale, structurale, comportamentale.",
      "Abstract Factory: FabricaAbstractă, FabricaConcretă, ProdusAbstract, ProdusConcret, Client. Dezavantaj: greu de adăugat produse noi."
    ]}
  ];

  const CHEAT_BLOCKS_PY = [
    { h: "Acces, încapsulare & @property", items: [
      "<code>x</code> public · <code>_x</code> protected (convenție) · <code>__x</code> private (<b>name mangling</b> <code>_Clasa__x</code>).",
      "<code>@property</code> = getter; <code>@x.setter</code> = setter cu validare.",
      "<code>self</code> = referința la obiectul curent (echivalentul <code>this</code>)."
    ]},
    { h: "Constructori, copiere & imutabilitate", items: [
      "<code>__new__</code> alocă; <code>__init__</code> inițializează. Nu pune liste goale <code>=[]</code> ca parametri impliciți!",
      "<code>p2 = p1</code> (referință) · <code>copy.copy</code> (superficială) · <code>copy.deepcopy</code> (adâncă).",
      "<code>__del__</code> destructor; pentru resurse folosește <code>with</code> (context managers).",
      "Imutabilitate: <code>@property</code> fără setter sau <code>@dataclass(frozen=True)</code>."
    ]},
    { h: "Atribute de clasă & metode statice", items: [
      "Atribut de clasă (static): definit direct în corpul clasei; modifică-l prin <code>Clasa.x</code> sau <code>cls.x</code>.",
      "<code>@staticmethod</code>: fără <code>self</code>/<code>cls</code>.",
      "<code>@classmethod</code>: primește <code>cls</code>, bun pentru constructori alternativi."
    ]},
    { h: "Operatori speciali (Dunder Methods)", items: [
      "<code>__add__</code> (+), <code>__radd__</code> (operanzi inversați: <code>2 + z</code>), <code>__iadd__</code> (+=).",
      "<code>__getitem__</code> / <code>__setitem__</code> (<code>[]</code>) · <code>__call__</code> (<code>()</code>).",
      "Python <b>nu</b> are <code>++</code> / <code>--</code> și nu permite supraîncărcarea lui <code>=</code>.",
      "<code>__str__</code> (pentru <code>print</code>) · <code>__repr__</code> (debug) · <code>__float__</code> / <code>__int__</code>."
    ]},
    { h: "Relații, moștenire & MRO", items: [
      "Asociere multiplă: <code>list</code> (ordonată) / <code>set</code> (neordonată) / clasă nouă (m:n).",
      "Derivare: <code>class D(B):</code> · apelează explicit <code>super().__init__(...)</code>.",
      "Diamant (moștenire multiplă) ⇒ <b>MRO (C3)</b> (<code>Clasa.mro()</code>) + <code>super()</code> cooperativ.",
      "<code>isinstance(obj, Clasa)</code> și <code>issubclass(D, B)</code>."
    ]},
    { h: "Polimorfism, ABC, Generice & Abstract Factory", items: [
      "Toate metodele sunt <b>virtuale implicit</b> (legare dinamică); suportă <b>Duck Typing</b>.",
      "Clasă abstractă: <code>class Figura(ABC):</code> + <code>@abstractmethod</code> (instanțierea dă <code>TypeError</code>).",
      "Generice: <code>T = TypeVar('T')</code> + <code>class Triplet(Generic[T]):</code>.",
      "Abstract Factory: FabricaAbstractă, FabricaConcretă, ProdusAbstract, ProdusConcret, Client."
    ]}
  ];

  function renderCheat(main) {
    main.innerHTML = `
      <h1>Fișă rapidă de examen (${langLabel()})</h1>
      <p class="lead">Toate regulile, formulele și capcanele din Cursurile 2–11, într-un singur loc.</p>
      <input class="search" id="cheatSearch" placeholder="Filtrează rapid (ex: virtual, MRO, static, super, const, ABC)...">
      <div id="cheatGrid"></div>
    `;

    function draw(q = "") {
      const ql = q.trim().toLowerCase();
      const filterList = (arr) => arr.filter(b =>
        !ql || b.h.toLowerCase().includes(ql) || b.items.some(x => x.toLowerCase().includes(ql))
      );
      const renderList = (arr) => arr.map(b => `
        <div class="card" style="margin-bottom:14px">
          <h3>${b.h}</h3>
          <ul>${b.items.map(x => `<li>${x}</li>`).join("")}</ul>
        </div>`).join("") || `<div class="card muted">Nimic găsit pentru „${esc(q)}”.</div>`;

      const container = $("#cheatGrid", main);
      if (lang === "both") {
        container.className = "parallel-grid cheat";
        container.innerHTML = `
          <div>
            <div class="col-head cpp">⚡ C++ <span class="badge">Pentru examen</span></div>
            ${renderList(filterList(CHEAT_BLOCKS))}
          </div>
          <div>
            <div class="col-head py">🐍 Python <span class="badge">Echivalent</span></div>
            ${renderList(filterList(CHEAT_BLOCKS_PY))}
          </div>`;
      } else {
        const source = lang === "py" ? CHEAT_BLOCKS_PY : CHEAT_BLOCKS;
        container.className = "grid g2 cheat";
        container.innerHTML = renderList(filterList(source));
      }
    }

    draw();
    $("#cheatSearch", main).oninput = (e) => draw(e.target.value);
  }

  // ---------- Inițializare ----------
  function syncLangButtons() {
    $$("#langSwitch button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  }

  $$("#langSwitch button").forEach(b => {
    b.onclick = () => {
      const next = b.dataset.lang;
      if (next === lang) return;
      saveState();
      lang = next;
      try { localStorage.setItem(LANG_KEY, lang); } catch {}
      state = loadState();
      syncLangButtons();
      renderStreak();
      toast(`Mod schimbat pe ${langLabel()}`);
      go(currentView, currentView === "lessons" ? { courseId: activeCourseId } : {});
    };
  });

  $$(".nav a").forEach(a => {
    a.onclick = () => {
      if (a.dataset.view === "lessons") activeCourseId = null;
      go(a.dataset.view);
    };
  });

  $("#menuToggle").onclick = () => $("#sidebar").classList.toggle("open");

  $("#resetBtn").onclick = () => {
    if (!confirm(`Sigur vrei să ștergi tot progresul pentru ${langLabel()} (lecții, flashcards, scoruri, simulări)?`)) return;
    state = defaultState();
    saveState();
    renderStreak();
    toast(`Progresul pentru ${langLabel()} a fost resetat.`);
    go("home");
  };

  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (window._keyHandler) window._keyHandler(e);
  });

  syncLangButtons();
  renderStreak();
  go("home");
})();
