/* ==========================================================================
   Database Systems 10/10 Studio — English-Only Controller (v16)
   - 100% English Exam Mode (50 Qs / 75 min target, 915 unique MCQs)
   - Instant check right below each question on click (no submit button needed)
   - Full localStorage persistence across page reloads (view, answers, mistakes, sets)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.DB_DATA;
  if (!DATA) return;

  const THEME_KEY = "db_exam_theme_v1";
  const STATE_KEY = "db_studio_v16_state";
  const MISTAKES_KEY = "db_studio_v16_mistakes";
  const LETTERS = ["A", "B", "C", "D"];
  const VALID_VIEWS = ["lecture", "slides", "pdf1", "pdf2", "sets6", "mistakes"];

  const PDF1_RANGES = [
    { key: "all", label: "All (345)", min: 1, max: 345 },
    { key: "1-50", label: "Q1–50", min: 1, max: 50 },
    { key: "51-100", label: "Q51–100", min: 51, max: 100 },
    { key: "101-150", label: "Q101–150", min: 101, max: 150 },
    { key: "151-200", label: "Q151–200", min: 151, max: 200 },
    { key: "201-250", label: "Q201–250", min: 201, max: 250 },
    { key: "251-300", label: "Q251–300", min: 251, max: 300 },
    { key: "301-345", label: "Q301–345", min: 301, max: 345 }
  ];

  const PDF2_RANGES = [
    { key: "all", label: "All (250)", min: 1, max: 250 },
    { key: "1-50", label: "Q1–50", min: 1, max: 50 },
    { key: "51-100", label: "Q51–100", min: 51, max: 100 },
    { key: "101-150", label: "Q101–150", min: 101, max: 150 },
    { key: "151-200", label: "Q151–200", min: 151, max: 200 },
    { key: "201-250", label: "Q201–250", min: 201, max: 250 }
  ];

  const state = {
    view: "lecture",
    activeChapter: "notes", // "notes", 1..7, or "keywords"
    kwQuery: "",

    // Slides bank (320)
    slidesCh: "all",
    slidesDiff: "all",
    slidesQuery: "",
    slidesShuffled: false,
    slidesOrder: null,
    slidesVisible: 30,

    // Section 1: PDF 345
    pdf1Range: "all",
    pdf1Topic: "all",
    pdf1Query: "",
    pdf1Shuffled: false,
    pdf1Order: null,
    pdf1Visible: 50,

    // Section 2: PDF 250
    pdf2Range: "all",
    pdf2Topic: "all",
    pdf2Query: "",
    pdf2Shuffled: false,
    pdf2Order: null,
    pdf2Visible: 50,

    // Section 3: 6 Sets
    activeSetId: "set1",
    timerRemaining: 75 * 60,
    timerId: null,
    timerRunning: false,

    // Persistent answers by scope: { slides: {qid: idx}, pdf1: {...}, pdf2: {...}, set1: {...}..set6: {...} }
    answers: {
      slides: {},
      pdf1: {},
      pdf2: {},
      set1: {},
      set2: {},
      set3: {},
      set4: {},
      set5: {},
      set6: {}
    },
    mistakes: loadMistakes()
  };

  /* ==================== STORAGE HELPERS ==================== */
  function loadMistakes() {
    try {
      const raw = JSON.parse(localStorage.getItem(MISTAKES_KEY) || "[]");
      if (Array.isArray(raw)) {
        return new Set(raw.filter((id) => Boolean(DATA.allById[id])));
      }
    } catch (_) { /* ignore */ }
    return new Set();
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes]));
    } catch (_) { /* ignore */ }
    const badge = document.getElementById("mistake-count");
    if (badge) badge.textContent = String(state.mistakes.size);
  }

  function saveState() {
    try {
      const payload = {
        view: state.view,
        activeChapter: state.activeChapter,
        activeSetId: state.activeSetId,
        slidesCh: state.slidesCh,
        slidesDiff: state.slidesDiff,
        pdf1Range: state.pdf1Range,
        pdf1Topic: state.pdf1Topic,
        pdf2Range: state.pdf2Range,
        pdf2Topic: state.pdf2Topic,
        answers: state.answers
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
    } catch (_) { /* ignore */ }
  }

  function restoreState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if (!raw || typeof raw !== "object") return;
      if (VALID_VIEWS.includes(raw.view)) state.view = raw.view;
      if (raw.activeChapter === "notes" || raw.activeChapter === "keywords" || DATA.chapters.some((c) => c.id === raw.activeChapter)) {
        state.activeChapter = raw.activeChapter;
      }
      if (DATA.banks.sets6.some((s) => s.id === raw.activeSetId)) {
        state.activeSetId = raw.activeSetId;
      }
      if (typeof raw.slidesCh === "string" || typeof raw.slidesCh === "number") state.slidesCh = raw.slidesCh;
      if (typeof raw.slidesDiff === "string") state.slidesDiff = raw.slidesDiff;
      if (typeof raw.pdf1Range === "string") state.pdf1Range = raw.pdf1Range;
      if (typeof raw.pdf1Topic === "string") state.pdf1Topic = raw.pdf1Topic;
      if (typeof raw.pdf2Range === "string") state.pdf2Range = raw.pdf2Range;
      if (typeof raw.pdf2Topic === "string") state.pdf2Topic = raw.pdf2Topic;
      if (raw.answers && typeof raw.answers === "object") {
        Object.keys(state.answers).forEach((scope) => {
          if (raw.answers[scope] && typeof raw.answers[scope] === "object") {
            const clean = {};
            Object.entries(raw.answers[scope]).forEach(([qid, val]) => {
              if (typeof val === "number" && DATA.allById[qid]) clean[qid] = val;
            });
            state.answers[scope] = clean;
          }
        });
      }
    } catch (_) { /* ignore */ }
  }

  /* ==================== UTILS ==================== */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ==================== THEME & NAVIGATION ==================== */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
      });
    }
  }

  function setView(viewName, skipScroll) {
    if (!VALID_VIEWS.includes(viewName)) viewName = "lecture";
    state.view = viewName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `view-${viewName}`);
    });
    saveState();

    if (viewName === "lecture") renderLecture();
    if (viewName === "slides") renderSlides();
    if (viewName === "pdf1") renderPdf1();
    if (viewName === "pdf2") renderPdf2();
    if (viewName === "sets6") renderSets6();
    if (viewName === "mistakes") renderMistakes();

    if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initNav() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });
    const fab = document.getElementById("fab-top");
    if (fab) {
      window.addEventListener("scroll", () => {
        fab.classList.toggle("is-hidden", window.scrollY < 320);
      }, { passive: true });
      fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  /* ==================== VIEW 1: TEACHER NOTES, SLIDE LECTURES & KEYWORDS ==================== */
  function examTagClass(tag) {
    if (/Ra rất nhiều|Trọng tâm|VERY HIGH|HIGH YIELD/i.test(tag || "")) return " is-hot";
    if (/Ra ít|Tự đọc|Low Weight/i.test(tag || "")) return " is-low";
    return "";
  }

  function renderChapterNav() {
    const nav = document.getElementById("chapter-nav");
    if (!nav) return;

    const buttons = [];

    if (DATA.lectureNotes) {
      const noteActive = state.activeChapter === "notes" ? " is-active" : "";
      buttons.push(`<button type="button" class="ch-btn${noteActive}" data-ch="notes" role="tab" aria-selected="${state.activeChapter === "notes"}">
        <span class="ch-num">Dặn</span>
        <span class="ch-btn-text">
          <span>Thầy dặn dò (Đề cương + Note)</span>
          <span class="exam-tick is-hot">60 câu EN · 12 BT</span>
        </span>
      </button>`);
    }

    DATA.chapters.forEach((ch) => {
      const active = state.activeChapter === ch.id ? " is-active" : "";
      const tickCls = examTagClass(ch.examTag);
      buttons.push(`<button type="button" class="ch-btn${active}" data-ch="${ch.id}" role="tab" aria-selected="${state.activeChapter === ch.id}">
        <span class="ch-num">${esc(ch.badge)}</span>
        <span class="ch-btn-text">
          <span>${esc(ch.short)}</span>
          <span class="exam-tick${tickCls}">${esc(ch.examTag)}</span>
        </span>
      </button>`);
    });

    const kwActive = state.activeChapter === "keywords" ? " is-active" : "";
    buttons.push(`<button type="button" class="ch-btn${kwActive}" data-ch="keywords" role="tab" aria-selected="${state.activeChapter === "keywords"}">
      <span class="ch-num">Keys</span>
      <span class="ch-btn-text">
        <span>${DATA.keywords.length} English Exam Keywords</span>
        <span class="exam-tick is-hot">Searchable A–Z</span>
      </span>
    </button>`);

    nav.innerHTML = buttons.join("");
    nav.querySelectorAll(".ch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.ch;
        state.activeChapter = (val === "notes" || val === "keywords") ? val : Number(val);
        saveState();
        renderChapterNav();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderGlossaryBlock(glossaryId, label) {
    const rows = (DATA.glossary && DATA.glossary[glossaryId]) || [];
    if (!rows.length) return "";
    return `<div class="glossary-box">
      <h3>Bảng Từ Khóa Tiếng Anh – Tiếng Việt (${esc(label)})</h3>
      <p class="glossary-sub">Ghi nhớ đúng thuật ngữ tiếng Anh xuất hiện trong đề thi 50 câu / 75 phút.</p>
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th style="width: 32%;">English Exam Term</th>
              <th style="width: 28%;">Nghĩa tiếng Việt</th>
              <th>Bẫy / Ghi chú nhanh</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(([en, vi, note]) => `<tr>
              <td><strong>${esc(en)}</strong></td>
              <td>${esc(vi)}</td>
              <td>${esc(note)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderTeacherNotes(container) {
    const notes = DATA.lectureNotes;
    if (!notes) return;

    const checklistRows = (notes.reviewChecklist || []).map(([sec, freq, detail]) => {
      const cls = examTagClass(freq);
      return `<tr>
        <td><strong>${esc(sec)}</strong></td>
        <td><span class="exam-tick${cls}">${esc(freq)}</span></td>
        <td>${esc(detail)}</td>
      </tr>`;
    }).join("");

    const vocabRows = (notes.vocabHighlight || []).map(([en, vi, note]) => `<tr>
      <td><strong>${esc(en)}</strong></td>
      <td>${esc(vi)}</td>
      <td>${esc(note)}</td>
    </tr>`).join("");

    const mapRows = (notes.examMap || []).map(([topic, freq, detail]) => {
      const cls = examTagClass(freq);
      return `<tr>
        <td><strong>${esc(topic)}</strong></td>
        <td><span class="exam-tick${cls}">${esc(freq)}</span></td>
        <td>${esc(detail)}</td>
      </tr>`;
    }).join("");

    const corrRows = (notes.corrections || []).map(([mistake, fix, rule]) => `<tr>
      <td>${esc(mistake)}</td>
      <td><strong>${esc(fix)}</strong></td>
      <td><code>${esc(rule)}</code></td>
    </tr>`).join("");

    const blocksHtml = (notes.theoryBlocks || []).map((blk) => `
      <section class="lecture-sec">
        <div class="sec-head-row">
          <h3>${esc(blk.heading)}</h3>
          ${blk.badge ? `<span class="exam-tick${examTagClass(blk.badge)}">${esc(blk.badge)}</span>` : ""}
        </div>
        <ul>${(blk.bullets || []).map((b) => `<li>${b}</li>`).join("")}</ul>
      </section>
    `).join("");

    const exHtml = (notes.exercises || []).map((ex) => `
      <div class="ex-card">
        <span class="kw-badge">${esc(ex.tag)}</span>
        <h4>${esc(ex.title)}</h4>
        <p style="white-space:pre-line">${esc(ex.question)}</p>
        ${ex.code ? `<pre class="java-code"><code>${esc(ex.code)}</code></pre>` : ""}
        <details class="ex-details">
          <summary>Xem lời giải từng bước</summary>
          <div class="ex-answer">${esc(ex.answer)}</div>
        </details>
      </div>
    `).join("");

    const tgCount = DATA.banks.slides.filter((q) => q.ch === 0).length;

    container.innerHTML = `
      <div class="lecture-head">
        <p class="section-tag">ĐỀ CƯƠNG ÔN TẬP 3 TRANG + ONENOTE 9/10–13/11 · 50 CÂU / 75 PHÚT</p>
        <h1>${esc(notes.title)}</h1>
        <p class="section-desc">${esc(notes.subtitle)}</p>
      </div>

      ${checklistRows ? `<section class="lecture-sec">
        <div class="sec-head-row">
          <h3>Đề Cương Thầy Dặn Dò (Trích Đủ 3 Trang PDF + Điểm Tô Vàng)</h3>
          <span class="exam-tick is-hot">⭐ Bám sát đề thi</span>
        </div>
        <div class="teacher-focus-box">
          <strong>Lời dặn đầu trang của thầy:</strong> DỊCH TOÀN BỘ BỘ SLIDE ĐỂ CÓ TỪ VỰNG, MỚI CÓ THỂ ĐỌC HIỂU ĐỀ (TIẾNG ANH).
          <div style="margin-top:10px;">
            <button type="button" class="btn-primary" id="note-go-teacher-qs">Luyện ngay ${tgCount} câu Trắc nghiệm "Thầy dặn dò" (EN) →</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width: 28%;">Mục đề cương</th>
                <th style="width: 16%;">Mức độ</th>
                <th>Chi tiết thầy dặn &amp; nội dung cần thuộc</th>
              </tr>
            </thead>
            <tbody>${checklistRows}</tbody>
          </table>
        </div>
      </section>` : ""}

      ${vocabRows ? `<section class="lecture-sec">
        <div class="sec-head-row">
          <h3>8 Từ Vựng Tiếng Anh Thầy Dặn Học Thuộc (Trang 2 Đề Cương)</h3>
          <span class="exam-tick is-hot">Rất hay gặp trong câu hỏi EN</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width: 24%;">English Word</th>
                <th style="width: 26%;">Nghĩa tiếng Việt</th>
                <th>Ngữ cảnh trong đề thi CSDL</th>
              </tr>
            </thead>
            <tbody>${vocabRows}</tbody>
          </table>
        </div>
      </section>` : ""}

      <section class="lecture-sec">
        <div class="sec-head-row">
          <h3>Bản Đồ Trọng Tâm Ra Thi (Ghi Chú Buổi Giảng 9/10 – 13/11)</h3>
          <span class="exam-tick is-hot">Đọc trước khi ôn</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width: 34%;">Chủ đề / Nội dung</th>
                <th style="width: 18%;">Mật độ ra thi</th>
                <th>Ghi chú từ buổi giảng của thầy</th>
              </tr>
            </thead>
            <tbody>${mapRows}</tbody>
          </table>
        </div>
      </section>

      <section class="lecture-sec">
        <div class="sec-head-row">
          <h3>4 Chỗ Bẫy &amp; Đính Chính Quan Trọng (Tránh Mất Điểm Oan)</h3>
          <span class="exam-tick is-hot">Rất hay sai</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="width: 26%;">Hiểu nhầm dễ mắc</th>
                <th style="width: 44%;">Đính chính chuẩn Slide &amp; Giáo trình</th>
                <th>Công thức nhớ nhanh</th>
              </tr>
            </thead>
            <tbody>${corrRows}</tbody>
          </table>
        </div>
      </section>

      ${blocksHtml}

      <section class="lecture-sec">
        <div class="sec-head-row">
          <h3>12 Bài Tập Thực Chiến Thầy Giảng (Kèm Lời Giải Từng Bước)</h3>
          <span class="exam-tick is-hot">Keys · Mapping · FD · 1NF–BCNF · SQL</span>
        </div>
        ${exHtml}
      </section>

      ${renderGlossaryBlock(0, "Từ khóa Cốt lõi trong Note Thầy Giảng")}

      <div class="lecture-footer">
        <button type="button" class="btn-ghost" id="note-next-c1">Đọc Lý thuyết Slide C1 →</button>
        <button type="button" class="btn-primary" id="note-go-slides">Luyện ${DATA.banks.slides.length} Câu Slides &amp; Thầy dặn dò →</button>
      </div>
    `;

    const goTg = document.getElementById("note-go-teacher-qs");
    if (goTg) {
      goTg.addEventListener("click", () => {
        state.slidesCh = 0;
        state.slidesDiff = "all";
        state.slidesQuery = "";
        const sInput = document.getElementById("slides-search");
        if (sInput) sInput.value = "";
        setView("slides");
      });
    }

    const nextC1 = document.getElementById("note-next-c1");
    if (nextC1) {
      nextC1.addEventListener("click", () => {
        state.activeChapter = 1;
        saveState();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const goSlides = document.getElementById("note-go-slides");
    if (goSlides) {
      goSlides.addEventListener("click", () => setView("slides"));
    }
  }

  function renderKeywordGlossary(container) {
    const q = state.kwQuery.trim().toLowerCase();
    const filtered = DATA.keywords.filter(([term, ch, def]) => {
      if (!q) return true;
      return term.toLowerCase().includes(q) || ch.toLowerCase().includes(q) || def.toLowerCase().includes(q);
    });

    const rowsHtml = filtered.length
      ? filtered.map(([term, ch, def]) => `<tr>
          <td><strong>${esc(term)}</strong></td>
          <td><span class="kw-badge">${esc(ch)}</span></td>
          <td>${esc(def)}</td>
        </tr>`).join("")
      : `<tr><td colspan="3">No matching keyword found for "<strong>${esc(state.kwQuery)}</strong>".</td></tr>`;

    container.innerHTML = `
      <div class="lecture-head">
        <p class="section-tag">MASTER ENGLISH EXAM GLOSSARY · CH 1–4 + VKU SQL LAB</p>
        <h1>${DATA.keywords.length} High-Yield Database Exam Keywords</h1>
        <p class="section-desc">Exact English terms tested in 50-question Database Systems final exams. Search any term below to lock in the keyword definition and avoid false distractors.</p>
      </div>
      <div class="kw-search-row">
        <input type="search" class="bank-search" id="kw-search" value="${esc(state.kwQuery)}" placeholder="Filter keywords (e.g., BCNF, Closure, Division, Trigger, ACID, Weak)..." aria-label="Search Database Keywords" />
        <span class="mono stat-mini" id="kw-count">${filtered.length} / ${DATA.keywords.length} terms</span>
      </div>
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th style="width: 28%;">English Exam Term</th>
              <th style="width: 12%;">Chapter</th>
              <th>Exact Definition &amp; Key Rule</th>
            </tr>
          </thead>
          <tbody id="kw-tbody">${rowsHtml}</tbody>
        </table>
      </div>
      <div class="lecture-footer">
        <button type="button" class="btn-ghost" id="kw-prev-ch">← Back to C7 (SQL)</button>
        <button type="button" class="btn-primary" id="kw-go-slides">Practice Slide &amp; Keyword MCQs (320) →</button>
      </div>
    `;

    const input = document.getElementById("kw-search");
    if (input) {
      input.addEventListener("input", (e) => {
        state.kwQuery = e.target.value;
        const termQ = state.kwQuery.trim().toLowerCase();
        const matches = DATA.keywords.filter(([term, ch, def]) =>
          !termQ || term.toLowerCase().includes(termQ) || ch.toLowerCase().includes(termQ) || def.toLowerCase().includes(termQ)
        );
        const tbody = document.getElementById("kw-tbody");
        const cnt = document.getElementById("kw-count");
        if (cnt) cnt.textContent = `${matches.length} / ${DATA.keywords.length} terms`;
        if (tbody) {
          tbody.innerHTML = matches.length
            ? matches.map(([term, ch, def]) => `<tr>
                <td><strong>${esc(term)}</strong></td>
                <td><span class="kw-badge">${esc(ch)}</span></td>
                <td>${esc(def)}</td>
              </tr>`).join("")
            : `<tr><td colspan="3">No matching keyword found for "<strong>${esc(state.kwQuery)}</strong>".</td></tr>`;
        }
      });
    }

    const prevBtn = document.getElementById("kw-prev-ch");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.activeChapter = DATA.chapters[DATA.chapters.length - 1].id;
        saveState();
        renderChapterNav();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const goBtn = document.getElementById("kw-go-slides");
    if (goBtn) {
      goBtn.addEventListener("click", () => setView("slides"));
    }
  }

  function renderLecture() {
    renderChapterNav();
    const container = document.getElementById("lecture-content");
    if (!container) return;

    if (state.activeChapter === "notes" && DATA.lectureNotes) {
      renderTeacherNotes(container);
      return;
    }

    if (state.activeChapter === "keywords") {
      renderKeywordGlossary(container);
      return;
    }

    const ch = DATA.chapters.find((c) => c.id === state.activeChapter) || DATA.chapters[0];
    if (!ch) return;

    const isLow = /Ra ít|Tự đọc|Low Weight/i.test(ch.examTag || "");
    const focusText = ch.teacherFocus || ch.focus || "";
    const sectionsHtml = (ch.sections || []).map((sec) => {
      const bulletsHtml = sec.bullets && sec.bullets.length
        ? `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
        : "";
      let tableHtml = "";
      if (sec.table && sec.table.headers && sec.table.rows) {
        tableHtml = `<div class="table-wrap"><table class="compare-table">
          <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>${sec.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
      }
      const codeHtml = sec.code ? `<pre class="java-code"><code>${esc(sec.code)}</code></pre>` : "";
      const secBadge = sec.hot
        ? `<span class="exam-tick is-hot">${esc(sec.hot)}</span>`
        : sec.low
          ? `<span class="exam-tick is-low">${esc(sec.low)}</span>`
          : "";
      return `<section class="lecture-sec">
        <div class="sec-head-row">
          <h3>${esc(sec.heading)}</h3>
          ${secBadge}
        </div>
        ${bulletsHtml}
        ${tableHtml}
        ${codeHtml}
      </section>`;
    }).join("");

    const trapsHtml = ch.traps && ch.traps.length
      ? `<div class="trap-box">
          <h4>Bẫy Thi Trắc Nghiệm Cần Né (${esc(ch.badge)})</h4>
          <ul>${ch.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>`
      : "";

    const glossaryHtml = renderGlossaryBlock(ch.id, `${ch.badge}: ${ch.short}`);

    const idx = DATA.chapters.findIndex((c) => c.id === ch.id);
    const prevCh = idx > 0 ? DATA.chapters[idx - 1] : null;
    const nextCh = idx < DATA.chapters.length - 1 ? DATA.chapters[idx + 1] : null;
    const chMcqCount = DATA.banks.slides.filter((q) => q.ch === ch.id).length;

    container.innerHTML = `
      <div class="lecture-head">
        <p class="section-tag">${esc(ch.badge)} · ${esc(ch.examTag)} · Nguồn NotebookLM: ${esc(ch.source)}</p>
        <h1>${esc(ch.title)}</h1>
      </div>
      ${focusText ? `<div class="teacher-focus-box${isLow ? " is-low" : ""}">
        <strong>Thầy dặn &amp; Trọng tâm ra thi:</strong> ${esc(focusText)}
      </div>` : ""}
      ${sectionsHtml}
      ${trapsHtml}
      ${glossaryHtml}
      <div class="lecture-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${prevCh
            ? `<button type="button" class="btn-ghost" id="lec-prev">← ${esc(prevCh.badge)}</button>`
            : `<button type="button" class="btn-ghost" id="lec-prev-note">← Note buổi giảng</button>`}
          ${nextCh
            ? `<button type="button" class="btn-ghost" id="lec-next">${esc(nextCh.badge)} →</button>`
            : `<button type="button" class="btn-ghost" id="lec-go-kw">${DATA.keywords.length} English Keywords →</button>`}
        </div>
        <button type="button" class="btn-primary" id="lec-practice-ch">Practice ${esc(ch.badge)} English MCQs (${chMcqCount}) →</button>
      </div>
    `;

    const prevNote = document.getElementById("lec-prev-note");
    if (prevNote) {
      prevNote.addEventListener("click", () => {
        state.activeChapter = "notes";
        saveState();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const prevBtn = document.getElementById("lec-prev");
    if (prevBtn && prevCh) {
      prevBtn.addEventListener("click", () => {
        state.activeChapter = prevCh.id;
        saveState();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const nextBtn = document.getElementById("lec-next");
    if (nextBtn && nextCh) {
      nextBtn.addEventListener("click", () => {
        state.activeChapter = nextCh.id;
        saveState();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const goKwBtn = document.getElementById("lec-go-kw");
    if (goKwBtn) {
      goKwBtn.addEventListener("click", () => {
        state.activeChapter = "keywords";
        saveState();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const pracBtn = document.getElementById("lec-practice-ch");
    if (pracBtn) {
      pracBtn.addEventListener("click", () => {
        state.slidesCh = ch.id;
        state.slidesDiff = "all";
        state.slidesQuery = "";
        const sInput = document.getElementById("slides-search");
        if (sInput) sInput.value = "";
        setView("slides");
      });
    }
  }

  /* ==================== SHARED QUESTION CARD RENDERER ==================== */
  function getTopicBadge(q) {
    if (q.bank === "slides") {
      if (q.ch === 0) return "Thầy dặn dò";
      const chObj = DATA.chapters.find((c) => c.id === q.ch);
      return chObj ? chObj.badge : `Topic ${q.ch}`;
    }
    return q.topic || "General";
  }

  function renderQuestionCardHtml(q, displayIndex, scope, selectedIdx) {
    const answered = typeof selectedIdx === "number";
    const isCorrect = answered && selectedIdx === q.answer;
    const radioName = `q_${scope}_${q.id}`;

    const badges = [];
    badges.push(`<span class="tag-ch">#${displayIndex} · ${esc(getTopicBadge(q))}</span>`);
    if (q.bank === "slides") {
      badges.push(`<span class="tag-kind">${q.kind === "code" ? "SQL / Problem" : "Theory"}</span>`);
      if (q.id && q.id.startsWith("db_tg_")) {
        badges.push(`<span class="tag-10pt">⭐ Thầy dặn dò</span>`);
      } else if (q.diff === "hard" || q.hot) {
        badges.push(`<span class="tag-diff-hard">High-Yield Trap</span>`);
      }
    } else if (q.num) {
      badges.push(`<span class="tag-kind">Original Q${q.num}</span>`);
    }
    if (q.id && q.id.startsWith("db_ex_")) {
      badges.push(`<span class="tag-10pt">VKU SQL Lab</span>`);
    }

    const codeHtml = q.code ? `<pre class="java-code"><code>${esc(q.code)}</code></pre>` : "";

    const optsHtml = (q.options || []).map((opt, idx) => {
      let cls = "opt-label";
      if (answered) {
        if (idx === q.answer) cls += " is-correct";
        else if (idx === selectedIdx) cls += " is-wrong";
      }
      const checked = answered && idx === selectedIdx ? " checked" : "";
      return `<label class="${cls}">
        <input type="radio" name="${esc(radioName)}" value="${idx}"${checked} />
        <span class="opt-body"><span class="opt-main"><strong>${LETTERS[idx] || idx}.</strong> ${esc(opt)}</span></span>
      </label>`;
    }).join("");

    const expCls = answered
      ? (isCorrect ? "explain-box is-visible is-ok" : "explain-box is-visible is-err")
      : "explain-box";
    const verdict = answered
      ? (isCorrect
          ? `<strong>✓ Correct (${LETTERS[q.answer]}):</strong> `
          : `<strong>✗ Incorrect — Correct Answer is ${LETTERS[q.answer]}:</strong> `)
      : "";

    return `<article class="q-item" data-qid="${esc(q.id)}" data-scope="${esc(scope)}" data-didx="${displayIndex}">
      <div class="q-badges">${badges.join("")}</div>
      <div class="q-prompt-wrap"><p class="q-prompt-main">${esc(q.prompt)}</p></div>
      ${codeHtml}
      <div class="options-grid">${optsHtml}</div>
      <div class="${expCls}">
        <div>${verdict}${esc(q.explain || "")}</div>
        <span class="explain-ref">${esc(q.ref || "")}</span>
      </div>
    </article>`;
  }

  function handleAnswerSelection(scope, qid, chosenIdx, articleEl) {
    const q = DATA.allById[qid];
    if (!q) return;

    if (scope === "mistakes") {
      // Mistake review mode: check answer; if right, clear from mistakes after showing green feedback
      const ok = chosenIdx === q.answer;
      if (ok) {
        state.mistakes.delete(qid);
        saveMistakes();
      }
      const dIdx = Number(articleEl.dataset.didx) || 1;
      articleEl.outerHTML = renderQuestionCardHtml(q, dIdx, "mistakes", chosenIdx);
      return;
    }

    if (!state.answers[scope]) state.answers[scope] = {};
    state.answers[scope][qid] = chosenIdx;
    saveState();

    if (chosenIdx !== q.answer) {
      state.mistakes.add(qid);
      saveMistakes();
    } else if (state.mistakes.has(qid)) {
      state.mistakes.delete(qid);
      saveMistakes();
    }

    const dIdx = Number(articleEl.dataset.didx) || 1;
    const wrapper = document.createElement("div");
    wrapper.innerHTML = renderQuestionCardHtml(q, dIdx, scope, chosenIdx);
    const replacement = wrapper.firstElementChild;
    articleEl.replaceWith(replacement);

    if (scope === "slides") updateSlidesScore();
    else if (scope === "pdf1") updatePdfScore("pdf1", DATA.banks.pdf1, "pdf1-score-pill");
    else if (scope === "pdf2") updatePdfScore("pdf2", DATA.banks.pdf2, "pdf2-score-pill");
    else if (scope.startsWith("set")) {
      updateSets6Header();
      renderSets6Switcher();
    }
  }

  function bindQuizContainer(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.addEventListener("change", (e) => {
      const input = e.target;
      if (!input || input.type !== "radio") return;
      const article = input.closest(".q-item");
      if (!article) return;
      const qid = article.dataset.qid;
      const scope = article.dataset.scope;
      const chosenIdx = Number(input.value);
      handleAnswerSelection(scope, qid, chosenIdx, article);
    });
  }

  /* ==================== VIEW 2: SLIDE & KEYWORD MCQS (320) ==================== */
  function getFilteredSlides() {
    const base = state.slidesShuffled && state.slidesOrder ? state.slidesOrder : DATA.banks.slides;
    const qStr = state.slidesQuery.trim().toLowerCase();
    return base.filter((q) => {
      if (state.slidesCh !== "all" && q.ch !== Number(state.slidesCh)) return false;
      if (state.slidesDiff === "hard" && !(q.diff === "hard" || q.hot)) return false;
      if (state.slidesDiff === "theory" && q.kind !== "theory") return false;
      if (state.slidesDiff === "code" && q.kind !== "code") return false;
      if (qStr) {
        const hay = `${q.prompt} ${(q.options || []).join(" ")} ${q.explain || ""} ${q.ref || ""}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
  }

  function updateSlidesScore() {
    const ans = state.answers.slides || {};
    let done = 0;
    let right = 0;
    DATA.banks.slides.forEach((q) => {
      if (typeof ans[q.id] === "number") {
        done++;
        if (ans[q.id] === q.answer) right++;
      }
    });
    const wrong = done - right;
    const pill = document.getElementById("slides-score-pill");
    if (pill) pill.textContent = `Done ${done} / ${DATA.banks.slides.length} · ✓ ${right} · ✗ ${wrong}`;
  }

  function renderSlidesFilters() {
    const chWrap = document.getElementById("slides-filter-ch");
    if (chWrap) {
      const chips = [`<button type="button" class="chip${state.slidesCh === "all" ? " is-active" : ""}" data-s-ch="all">All (${DATA.banks.slides.length})</button>`];
      const tgCnt = DATA.banks.slides.filter((q) => q.ch === 0).length;
      if (tgCnt > 0) {
        const tgActive = String(state.slidesCh) === "0" ? " is-active" : "";
        chips.push(`<button type="button" class="chip${tgActive}" data-s-ch="0">⭐ Thầy dặn dò (${tgCnt})</button>`);
      }
      DATA.chapters.forEach((ch) => {
        const cnt = DATA.banks.slides.filter((q) => q.ch === ch.id).length;
        const active = String(state.slidesCh) === String(ch.id) ? " is-active" : "";
        chips.push(`<button type="button" class="chip${active}" data-s-ch="${ch.id}">${esc(ch.badge)} (${cnt})</button>`);
      });
      chWrap.innerHTML = chips.join("");
      chWrap.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.slidesCh = btn.dataset.sCh === "all" ? "all" : Number(btn.dataset.sCh);
          state.slidesVisible = 30;
          saveState();
          renderSlides();
        });
      });
    }

    document.querySelectorAll("#slides-filter-extra .chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sDiff === state.slidesDiff);
    });
  }

  function renderSlides() {
    renderSlidesFilters();
    updateSlidesScore();

    const filtered = getFilteredSlides();
    const countLabel = document.getElementById("slides-count-label");
    if (countLabel) countLabel.textContent = `${filtered.length} questions`;

    const listEl = document.getElementById("slides-list");
    const moreWrap = document.getElementById("slides-more-wrap");
    if (!listEl) return;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><h3>No matching Slide MCQs</h3><p>Try clearing your search keyword or switching topic filters.</p></div>`;
      if (moreWrap) moreWrap.classList.add("is-hidden");
      return;
    }

    const slice = filtered.slice(0, state.slidesVisible);
    const ans = state.answers.slides || {};
    listEl.innerHTML = slice.map((q, idx) => renderQuestionCardHtml(q, idx + 1, "slides", ans[q.id])).join("");

    if (moreWrap) {
      moreWrap.classList.toggle("is-hidden", filtered.length <= state.slidesVisible);
    }
  }

  function initSlidesControls() {
    bindQuizContainer("slides-list");

    const search = document.getElementById("slides-search");
    if (search) {
      search.addEventListener("input", (e) => {
        state.slidesQuery = e.target.value;
        state.slidesVisible = 30;
        renderSlides();
      });
    }

    document.querySelectorAll("#slides-filter-extra .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.slidesDiff = btn.dataset.sDiff;
        state.slidesVisible = 30;
        saveState();
        renderSlides();
      });
    });

    const shuffleBtn = document.getElementById("slides-shuffle-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        state.slidesShuffled = true;
        state.slidesOrder = shuffleArray(DATA.banks.slides);
        state.slidesVisible = 30;
        renderSlides();
      });
    }

    const resetBtn = document.getElementById("slides-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.answers.slides = {};
        state.slidesShuffled = false;
        state.slidesOrder = null;
        saveState();
        renderSlides();
      });
    }

    const loadMore = document.getElementById("slides-load-more");
    if (loadMore) {
      loadMore.addEventListener("click", () => {
        state.slidesVisible += 30;
        renderSlides();
      });
    }

    const showAll = document.getElementById("slides-show-all");
    if (showAll) {
      showAll.addEventListener("click", () => {
        state.slidesVisible = DATA.banks.slides.length;
        renderSlides();
      });
    }
  }

  /* ==================== VIEWS 3 & 4: SECTION 1 (PDF 345) & SECTION 2 (PDF 250) ==================== */
  function updatePdfScore(scope, list, pillId) {
    const ans = state.answers[scope] || {};
    let done = 0;
    let right = 0;
    list.forEach((q) => {
      if (typeof ans[q.id] === "number") {
        done++;
        if (ans[q.id] === q.answer) right++;
      }
    });
    const wrong = done - right;
    const pill = document.getElementById(pillId);
    if (pill) pill.textContent = `Done ${done} / ${list.length} · ✓ ${right} · ✗ ${wrong}`;
  }

  function getUniqueTopics(list) {
    const counts = {};
    list.forEach((q) => {
      const t = q.topic || "General";
      counts[t] = (counts[t] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }

  function filterPdfList(scope, list, ranges) {
    const is1 = scope === "pdf1";
    const shuffled = is1 ? state.pdf1Shuffled : state.pdf2Shuffled;
    const order = is1 ? state.pdf1Order : state.pdf2Order;
    const rangeKey = is1 ? state.pdf1Range : state.pdf2Range;
    const topicKey = is1 ? state.pdf1Topic : state.pdf2Topic;
    const qStr = (is1 ? state.pdf1Query : state.pdf2Query).trim().toLowerCase();

    const base = shuffled && order ? order : list;
    const rObj = ranges.find((r) => r.key === rangeKey) || ranges[0];

    return base.filter((q) => {
      if (rObj && rObj.key !== "all") {
        if (q.num < rObj.min || q.num > rObj.max) return false;
      }
      if (topicKey !== "all" && q.topic !== topicKey) return false;
      if (qStr) {
        const hay = `q${q.num} ${q.topic} ${q.prompt} ${(q.options || []).join(" ")} ${q.explain || ""}`.toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
  }

  function renderPdfSection(scope, list, ranges, ids) {
    const is1 = scope === "pdf1";
    const rangeKey = is1 ? state.pdf1Range : state.pdf2Range;
    const topicKey = is1 ? state.pdf1Topic : state.pdf2Topic;
    const visible = is1 ? state.pdf1Visible : state.pdf2Visible;

    updatePdfScore(scope, list, ids.scorePill);

    // Range chips
    const rWrap = document.getElementById(ids.ranges);
    if (rWrap) {
      rWrap.innerHTML = ranges.map((r) =>
        `<button type="button" class="chip${rangeKey === r.key ? " is-active" : ""}" data-range="${r.key}">${esc(r.label)}</button>`
      ).join("");
      rWrap.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (is1) { state.pdf1Range = btn.dataset.range; state.pdf1Visible = 50; }
          else { state.pdf2Range = btn.dataset.range; state.pdf2Visible = 50; }
          saveState();
          is1 ? renderPdf1() : renderPdf2();
        });
      });
    }

    // Topic chips
    const tWrap = document.getElementById(ids.topics);
    if (tWrap) {
      const topics = getUniqueTopics(list);
      const chips = [`<button type="button" class="chip${topicKey === "all" ? " is-active" : ""}" data-topic="all">All Topics</button>`];
      topics.forEach(([topic, cnt]) => {
        chips.push(`<button type="button" class="chip${topicKey === topic ? " is-active" : ""}" data-topic="${esc(topic)}">${esc(topic)} (${cnt})</button>`);
      });
      tWrap.innerHTML = chips.join("");
      tWrap.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (is1) { state.pdf1Topic = btn.dataset.topic; state.pdf1Visible = 50; }
          else { state.pdf2Topic = btn.dataset.topic; state.pdf2Visible = 50; }
          saveState();
          is1 ? renderPdf1() : renderPdf2();
        });
      });
    }

    const filtered = filterPdfList(scope, list, ranges);
    const cntEl = document.getElementById(ids.countLabel);
    if (cntEl) cntEl.textContent = `${filtered.length} questions`;

    const listEl = document.getElementById(ids.list);
    const moreWrap = document.getElementById(ids.moreWrap);
    if (!listEl) return;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><h3>No matching questions</h3><p>Try resetting the range, topic, or search query.</p></div>`;
      if (moreWrap) moreWrap.classList.add("is-hidden");
      return;
    }

    const slice = filtered.slice(0, visible);
    const ans = state.answers[scope] || {};
    listEl.innerHTML = slice.map((q) => renderQuestionCardHtml(q, q.num, scope, ans[q.id])).join("");

    if (moreWrap) {
      moreWrap.classList.toggle("is-hidden", filtered.length <= visible);
    }
  }

  function renderPdf1() {
    renderPdfSection("pdf1", DATA.banks.pdf1, PDF1_RANGES, {
      scorePill: "pdf1-score-pill",
      ranges: "pdf1-ranges",
      topics: "pdf1-topics",
      countLabel: "pdf1-count-label",
      list: "pdf1-list",
      moreWrap: "pdf1-more-wrap"
    });
  }

  function renderPdf2() {
    renderPdfSection("pdf2", DATA.banks.pdf2, PDF2_RANGES, {
      scorePill: "pdf2-score-pill",
      ranges: "pdf2-ranges",
      topics: "pdf2-topics",
      countLabel: "pdf2-count-label",
      list: "pdf2-list",
      moreWrap: "pdf2-more-wrap"
    });
  }

  function initPdfControls(scope) {
    const is1 = scope === "pdf1";
    const list = is1 ? DATA.banks.pdf1 : DATA.banks.pdf2;
    const renderFn = is1 ? renderPdf1 : renderPdf2;

    bindQuizContainer(`${scope}-list`);

    const search = document.getElementById(`${scope}-search`);
    if (search) {
      search.addEventListener("input", (e) => {
        if (is1) { state.pdf1Query = e.target.value; state.pdf1Visible = 50; }
        else { state.pdf2Query = e.target.value; state.pdf2Visible = 50; }
        renderFn();
      });
    }

    const shuffleBtn = document.getElementById(`${scope}-shuffle-btn`);
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        if (is1) { state.pdf1Shuffled = true; state.pdf1Order = shuffleArray(list); state.pdf1Visible = 50; }
        else { state.pdf2Shuffled = true; state.pdf2Order = shuffleArray(list); state.pdf2Visible = 50; }
        renderFn();
      });
    }

    const resetBtn = document.getElementById(`${scope}-reset-btn`);
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.answers[scope] = {};
        if (is1) { state.pdf1Shuffled = false; state.pdf1Order = null; }
        else { state.pdf2Shuffled = false; state.pdf2Order = null; }
        saveState();
        renderFn();
      });
    }

    const loadMore = document.getElementById(`${scope}-load-more`);
    if (loadMore) {
      loadMore.addEventListener("click", () => {
        if (is1) state.pdf1Visible += 50;
        else state.pdf2Visible += 50;
        renderFn();
      });
    }

    const showAll = document.getElementById(`${scope}-show-all`);
    if (showAll) {
      showAll.addEventListener("click", () => {
        if (is1) state.pdf1Visible = list.length;
        else state.pdf2Visible = list.length;
        renderFn();
      });
    }
  }

  /* ==================== VIEW 5: SECTION 3 — 6 PRACTICE SETS (50 Qs EACH) ==================== */
  function getActiveSet() {
    return DATA.banks.sets6.find((s) => s.id === state.activeSetId) || DATA.banks.sets6[0];
  }

  function updateSets6Header() {
    const activeSet = getActiveSet();
    if (!activeSet) return;
    const ans = state.answers[activeSet.id] || {};
    let done = 0;
    let right = 0;
    activeSet.questions.forEach((q) => {
      if (typeof ans[q.id] === "number") {
        done++;
        if (ans[q.id] === q.answer) right++;
      }
    });
    const wrong = done - right;
    const pill = document.getElementById("sets6-score-pill");
    if (pill) {
      pill.textContent = `${activeSet.label} · ${done} / ${activeSet.questions.length} · ✓ ${right} · ✗ ${wrong}`;
    }
    const meta = document.getElementById("sets6-meta");
    if (meta) {
      const score10 = done > 0 ? ((right / activeSet.questions.length) * 10).toFixed(1) : "0.0";
      meta.textContent = `${activeSet.subtitle} · Current estimated score: ${score10} / 10.0 · Answers save automatically on reload.`;
    }
  }

  function renderSets6Switcher() {
    const wrap = document.getElementById("sets6-switcher");
    if (!wrap) return;
    wrap.innerHTML = DATA.banks.sets6.map((s) => {
      const ans = state.answers[s.id] || {};
      const done = s.questions.filter((q) => typeof ans[q.id] === "number").length;
      const active = s.id === state.activeSetId ? " is-active" : "";
      return `<button type="button" class="set-pill${active}" data-set="${s.id}" role="tab" aria-selected="${s.id === state.activeSetId}">
        <span>${esc(s.label)}</span>
        <span class="set-pill-prog">${done}/${s.questions.length}</span>
      </button>`;
    }).join("");

    wrap.querySelectorAll(".set-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSetId = btn.dataset.set;
        saveState();
        renderSets6();
      });
    });
  }

  function renderSets6() {
    const activeSet = getActiveSet();
    if (!activeSet) return;
    renderSets6Switcher();
    updateSets6Header();

    const listEl = document.getElementById("sets6-list");
    if (!listEl) return;
    const ans = state.answers[activeSet.id] || {};
    listEl.innerHTML = activeSet.questions
      .map((q, idx) => renderQuestionCardHtml(q, idx + 1, activeSet.id, ans[q.id]))
      .join("");
  }

  function updateTimerButton() {
    const btn = document.getElementById("sets6-timer-btn");
    if (!btn) return;
    btn.classList.toggle("is-running", state.timerRunning);
    btn.textContent = state.timerRunning
      ? `⏸ ${formatTime(state.timerRemaining)}`
      : `⏱ ${formatTime(state.timerRemaining)}`;
  }

  function initSets6Controls() {
    bindQuizContainer("sets6-list");

    const timerBtn = document.getElementById("sets6-timer-btn");
    if (timerBtn) {
      timerBtn.addEventListener("click", () => {
        if (state.timerRunning) {
          clearInterval(state.timerId);
          state.timerId = null;
          state.timerRunning = false;
          updateTimerButton();
        } else {
          if (state.timerRemaining <= 0) state.timerRemaining = 75 * 60;
          state.timerRunning = true;
          updateTimerButton();
          state.timerId = setInterval(() => {
            state.timerRemaining--;
            if (state.timerRemaining <= 0) {
              state.timerRemaining = 0;
              clearInterval(state.timerId);
              state.timerId = null;
              state.timerRunning = false;
            }
            updateTimerButton();
          }, 1000);
        }
      });
    }

    const resetBtn = document.getElementById("sets6-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const activeSet = getActiveSet();
        if (!activeSet) return;
        state.answers[activeSet.id] = {};
        if (state.timerId) {
          clearInterval(state.timerId);
          state.timerId = null;
          state.timerRunning = false;
        }
        state.timerRemaining = 75 * 60;
        updateTimerButton();
        saveState();
        renderSets6();
      });
    }
  }

  /* ==================== VIEW 6: MISTAKE NOTEBOOK ==================== */
  function renderMistakes() {
    const listEl = document.getElementById("mistakes-list");
    if (!listEl) return;

    const items = [...state.mistakes]
      .map((id) => DATA.allById[id])
      .filter(Boolean);

    if (!items.length) {
      listEl.innerHTML = `<div class="empty-state">
        <h3>Zero Unresolved Mistakes</h3>
        <p>Every question you miss across Slides, Section 1 (PDF 345), Section 2 (PDF 250), or Section 3 (6 Sets) will automatically appear here for targeted review.</p>
      </div>`;
      return;
    }

    listEl.innerHTML = `<div class="quiz-surface">
      ${items.map((q, idx) => renderQuestionCardHtml(q, idx + 1, "mistakes", undefined)).join("")}
    </div>`;
  }

  function initMistakesControls() {
    bindQuizContainer("mistakes-list");

    const clearBtn = document.getElementById("clear-mistakes-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.mistakes.clear();
        saveMistakes();
        renderMistakes();
      });
    }
  }

  /* ==================== BOOT ==================== */
  function init() {
    initTheme();
    restoreState();
    saveMistakes();
    initNav();
    initSlidesControls();
    initPdfControls("pdf1");
    initPdfControls("pdf2");
    initSets6Controls();
    initMistakesControls();
    setView(state.view, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
