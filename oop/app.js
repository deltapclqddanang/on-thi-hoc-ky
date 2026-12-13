/* ==========================================================================
   Java OOP Exam Studio — Application Logic (Mobile-First + 460 Questions)
   12-Chapter Lecture Reader (Ch 10 GUI + Ch 11 JDBC), Slide Exercises Ch 1–11, 45-Min Mock Exam
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.OOP_DATA;
  const MISTAKES_KEY = "oop_java_mistakes_v1";
  const PRACTICE_KEY = "oop_java_practice_v1";
  const THEME_KEY = "oop_java_theme_v1";
  const LANG_KEY = "study_portal_lang_v1";
  const PAGE_SIZE = 30;

  const state = {
    view: "lecture",
    lectureMode: "theory", // "theory" | "slideEx"
    slideExChapter: "all",
    slideExExpanded: false,
    lang: "en", // "en" (Đề thi EN) | "vi" (Tiếng Việt)
    activeChapter: 1,
    filterChapter: "all",
    filterKind: "all",
    filterDiff: "all",
    practiceOrder: [],
    practiceLimit: PAGE_SIZE,
    practiceAnswers: {},
    mistakes: new Set(),

    // Mock exam ("standard": 50 random 5/ch, "hard10": 40 hard/10pt)
    mockMode: "standard",
    mockQuestions: [],
    mockAnswers: {},
    mockSubmitted: false,
    mockSeconds: 45 * 60,
    mockRunning: false,
    mockInterval: null
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function loadStorage() {
    try {
      const m = JSON.parse(localStorage.getItem(MISTAKES_KEY) || "[]");
      state.mistakes = new Set(m);
      const p = JSON.parse(localStorage.getItem(PRACTICE_KEY) || "{}");
      if (p && typeof p === "object") state.practiceAnswers = p;
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") {
        document.documentElement.setAttribute("data-theme", t);
      }
      const l = localStorage.getItem(LANG_KEY);
      if (l === "en" || l === "vi") {
        state.lang = l;
      } else {
        state.lang = "en";
        if (l === "bi") localStorage.setItem(LANG_KEY, "en");
      }
    } catch (_) {}
  }

  function applyLangUI() {
    document.documentElement.setAttribute("data-lang", state.lang);
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === state.lang);
      b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang));
    });
    document.querySelectorAll("[data-i18n-en]").forEach((el) => {
      el.textContent = state.lang === "en" ? el.dataset.i18nEn : el.dataset.i18nVi;
    });
  }

  function setLang(nextLang) {
    if (nextLang !== "en" && nextLang !== "vi") return;
    state.lang = nextLang;
    try { localStorage.setItem(LANG_KEY, nextLang); } catch (_) {}
    applyLangUI();
    renderLecture();
    renderPractice();
    renderMockList();
    if (state.view === "mistakes") renderMistakes();
  }

  function savePractice() {
    try {
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(state.practiceAnswers));
    } catch (_) {}
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes]));
    } catch (_) {}
    document.getElementById("mistake-count").textContent = String(state.mistakes.size);
  }

  /* ==================== LECTURE VIEW (10 CHAPTERS WITH TEACHER TICKS) ==================== */
  function renderChapterNav() {
    const nav = document.getElementById("chapter-nav");
    nav.innerHTML = DATA.chapters
      .map((ch) => {
        const isHot = ch.examTag && (ch.examTag.includes("nhiều") || ch.examTag.includes("Khó"));
        const tickHtml = ch.examTag
          ? `<span class="exam-tick ${isHot ? "is-hot" : ""}">✓ ${escapeHtml(ch.examTag)}</span>`
          : "";
        return `
        <button type="button" class="ch-btn ${ch.id === state.activeChapter ? "is-active" : ""}" data-ch="${ch.id}" role="tab" aria-selected="${ch.id === state.activeChapter}">
          <span class="ch-num">${escapeHtml(ch.badge || ("C" + ch.id))}</span>
          <span class="ch-btn-text">
            <span>${escapeHtml(ch.short)}</span>
            ${tickHtml}
          </span>
        </button>`;
      })
      .join("");
  }

  function renderLecture() {
    const ch = DATA.chapters.find((c) => c.id === state.activeChapter) || DATA.chapters[0];
    const chIdx = DATA.chapters.findIndex((c) => c.id === ch.id);
    const chCount = DATA.questions.filter((q) => q.ch === ch.id).length;
    const container = document.getElementById("lecture-content");

    const focusHtml = ch.teacherFocus
      ? `<div class="teacher-focus-box"><strong>✓ Trọng tâm thầy dặn (${escapeHtml(ch.examTag || "Có thi")}):</strong> ${escapeHtml(ch.teacherFocus)}</div>`
      : "";

    const sectionsHtml = ch.sections
      .map((sec) => {
        const bullets = sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : "";
        let tableHtml = "";
        if (sec.table) {
          const ths = sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
          const trs = sec.table.rows
            .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
            .join("");
          tableHtml = `<div class="table-wrap"><table class="compare-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        const codeHtml = sec.code ? `<pre class="java-code"><code>${escapeHtml(sec.code)}</code></pre>` : "";
        const hotBadge = sec.hot ? `<span class="exam-tick is-hot">✓ ${escapeHtml(sec.hot)}</span>` : "";
        return `<div class="lecture-sec"><div class="sec-head-row"><h3>${escapeHtml(sec.heading)}</h3>${hotBadge}</div>${bullets}${tableHtml}${codeHtml}</div>`;
      })
      .join("");

    const glossaryRows = (DATA.glossary && DATA.glossary[ch.id]) || [];
    const glossaryHtml = glossaryRows.length
      ? `<div class="glossary-box">
           <h3>${state.lang === "en" ? `Exam Terminology Glossary — Chapter ${ch.id} (EN ↔ VI)` : `Bảng Thuật Ngữ Chuẩn Đi Thi — Chương ${ch.id} (EN ↔ VI)`}</h3>
           <p class="glossary-sub">Ghi nhớ chính xác thuật ngữ gốc Java OOP trong đề thi tiếng Anh để không khoanh nhầm.</p>
           <div class="table-wrap">
             <table class="compare-table">
               <thead><tr><th>Thuật ngữ tiếng Anh (Exam Term)</th><th>Nghĩa chuẩn tiếng Việt</th><th>Lưu ý bẫy thi</th></tr></thead>
               <tbody>${glossaryRows.map((g) => `<tr><td>${escapeHtml(g[0])}</td><td>${escapeHtml(g[1])}</td><td>${escapeHtml(g[2])}</td></tr>`).join("")}</tbody>
             </table>
           </div>
         </div>`
      : "";

    const trapsHtml = `
      <div class="trap-box">
        <h4>Cảnh báo Bẫy thi Chương ${ch.id}</h4>
        <ul>${ch.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>`;

    const tagPrefix = `CHƯƠNG ${String(ch.id).padStart(2, "0")}`;
    const headTick = ch.examTag ? `<span class="exam-tick is-hot">✓ ${escapeHtml(ch.examTag)}</span>` : "";

    container.innerHTML = `
      <div class="lecture-head">
        <div class="sec-head-row">
          <p class="section-tag" style="margin:0">${tagPrefix} · ${escapeHtml(ch.source)}</p>
          ${headTick}
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
      </div>
      ${focusHtml}
      ${sectionsHtml}
      ${glossaryHtml}
      ${trapsHtml}
      <div class="lecture-footer">
        <button type="button" class="btn-ghost" id="lec-prev" ${chIdx <= 0 ? "disabled" : ""}>← Chương trước</button>
        ${ch.id >= 1 && ch.id <= 11 ? `<button type="button" class="btn-subtle" data-jump-slide-ex="${ch.id}">BT cuối chương slide C${ch.id} →</button>` : ""}
        <button type="button" class="btn-subtle" data-jump-practice="${ch.id}">Làm ${chCount} câu trắc nghiệm C${ch.id} →</button>
        <button type="button" class="btn-primary" id="lec-next" ${chIdx >= DATA.chapters.length - 1 ? "disabled" : ""}>Chương tiếp theo →</button>
      </div>`;
  }

  /* ==================== BÀI TẬP CUỐI CHƯƠNG SLIDE THẦY THÌN (CH 1–9) ==================== */
  function setLectureMode(mode) {
    state.lectureMode = mode === "slideEx" ? "slideEx" : "theory";
    document.querySelectorAll("[data-lec-mode]").forEach((btn) => {
      const active = btn.dataset.lecMode === state.lectureMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const theoryWrap = document.getElementById("lecture-theory-wrap");
    const slideWrap = document.getElementById("lecture-slide-ex-wrap");
    if (theoryWrap) theoryWrap.classList.toggle("is-hidden", state.lectureMode !== "theory");
    if (slideWrap) slideWrap.classList.toggle("is-hidden", state.lectureMode !== "slideEx");
    if (state.lectureMode === "slideEx") renderSlideExercises();
  }

  function renderSlideExercises() {
    const container = document.getElementById("slide-ex-content");
    const all = DATA.slideExercises || [];
    if (!container || !all.length) return;

    const filtered = state.slideExChapter === "all"
      ? all
      : all.filter((item) => String(item.ch) === String(state.slideExChapter));

    const chipsHtml = [
      `<button type="button" class="chip ${state.slideExChapter === "all" ? "is-active" : ""}" data-slide-ch="all">Tất cả (${all.length} chương)</button>`,
      ...all.map(
        (item) => `<button type="button" class="chip ${String(state.slideExChapter) === String(item.ch) ? "is-active" : ""}" data-slide-ch="${item.ch}">Ch ${item.ch}</button>`
      )
    ].join("");

    const cardsHtml = filtered
      .map((item) => {
        const promptHtml = item.prompt.map((line) => `<p>${escapeHtml(line)}</p>`).join("");
        const hintsHtml = item.hints && item.hints.length
          ? `<div class="slide-ex-hints"><strong>Gợi ý từ slide thầy Thìn:</strong><ul>${item.hints.map((h) => `<li>${h}</li>`).join("")}</ul></div>`
          : "";
        const explainHtml = item.explanation && item.explanation.length
          ? `<div class="slide-ex-explain"><h5>Phân tích trọng tâm &amp; Bẫy thi cần tránh</h5><ul>${item.explanation.map((e) => `<li>${e}</li>`).join("")}</ul></div>`
          : "";
        const bonusHtml = item.bonus && item.bonus.length
          ? item.bonus
              .map(
                (b) => `
                <details class="ex-details slide-ex-bonus">
                  <summary>Xem thêm bài tập nhỏ trong slide Chương ${item.ch}</summary>
                  <div class="slide-ex-sol-body">
                    <p class="slide-ex-sol-title" style="color:var(--accent)">${escapeHtml(b.title)}</p>
                    <pre class="java-code"><code>${escapeHtml(b.code)}</code></pre>
                  </div>
                </details>`
              )
              .join("")
          : "";

        return `
          <div class="ex-card" id="slide-ex-ch-${item.ch}">
            <div class="sec-head-row" style="margin-bottom:4px;">
              <span class="tag-ch">Chương ${item.ch}</span>
              <span class="exam-tick is-hot">✓ ${escapeHtml(item.examTag)}</span>
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <div class="slide-ex-meta">${escapeHtml(item.slideRef)}</div>
            <div class="slide-ex-prompt">${promptHtml}</div>
            ${hintsHtml}
            <details class="ex-details" ${state.slideExExpanded ? "open" : ""}>
              <summary>Xem lời giải Java hoàn chỉnh &amp; Giải thích</summary>
              <div class="slide-ex-sol-body">
                <div class="slide-ex-sol-head">
                  <span class="slide-ex-sol-title">${escapeHtml(item.solutionTitle)}</span>
                  <button type="button" class="btn-subtle" data-copy-ch="${item.ch}">Sao chép code</button>
                </div>
                <pre class="java-code"><code>${escapeHtml(item.code)}</code></pre>
                ${explainHtml}
              </div>
            </details>
            ${bonusHtml}
          </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="lecture-head">
        <div class="sec-head-row">
          <p class="section-tag" style="margin:0">BÀI TẬP CUỐI CHƯƠNG SLIDE THẦY THÌN · CHƯƠNG 1 – CHƯƠNG 11</p>
          <span class="exam-tick is-hot">✓ Đủ 11/11 Slide PDF NotebookLM</span>
        </div>
        <h1>Bài Tập Cuối Chương Slide Thầy Thìn</h1>
        <p class="section-desc">Trích nguyên văn đề bài thực hành cuối chương từ 11 bộ slide của <strong>TS. Nguyễn Sĩ Thìn</strong> (Chương 1 đến Chương 11, gồm Máy tính GUI &amp; Quản lý students bằng JDBC), kèm mã nguồn Java chạy được ngay, giải thích thuật toán và các bẫy hay gặp khi thi.</p>
      </div>

      <div class="slide-ex-toolbar">
        <div class="chip-row chip-scroll" id="slide-ex-chips">${chipsHtml}</div>
        <button type="button" class="btn-subtle" id="slide-ex-toggle-all">${state.slideExExpanded ? "Thu gọn tất cả lời giải" : "Mở tất cả lời giải"}</button>
      </div>

      <div id="slide-ex-list">${cardsHtml}</div>

      <div class="lecture-footer">
        <button type="button" class="btn-ghost" data-lec-mode-jump="theory">← Quay lại Lý thuyết 12 Chương</button>
        <button type="button" class="btn-primary" data-jump-practice-all="1">Luyện ${DATA.questions.length} câu trắc nghiệm EN · VI →</button>
      </div>`;
  }

  /* ==================== NOTE BUỔI GIẢNG VIEW (TOP-LEVEL TAB) ==================== */
  function renderNotes() {
    const notes = DATA.lectureNotes;
    const container = document.getElementById("notes-content");
    if (!notes || !container) return;

    const count10pt = DATA.questions.filter((q) => q.tier === "10pt").length;

    const corrRows = notes.corrections
      .map((r) => `<tr><td>${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`)
      .join("");

    const theoryHtml = notes.theoryBlocks
      .map((blk) => {
        const bullets = blk.bullets ? `<ul>${blk.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : "";
        const codeHtml = blk.code ? `<pre class="java-code"><code>${escapeHtml(blk.code)}</code></pre>` : "";
        return `
          <div class="lecture-sec">
            <div class="sec-head-row">
              <h3>${escapeHtml(blk.heading)}</h3>
              <span class="exam-tick is-hot">✓ ${escapeHtml(blk.badge)}</span>
            </div>
            ${bullets}
            ${codeHtml}
          </div>`;
      })
      .join("");

    const exercisesHtml = notes.exercises
      .map(
        (ex) => `
        <div class="ex-card">
          <span class="exam-tick is-hot">✓ ${escapeHtml(ex.tag)}</span>
          <h4>${escapeHtml(ex.title)}</h4>
          <p>${escapeHtml(ex.question)}</p>
          <pre class="java-code"><code>${escapeHtml(ex.code)}</code></pre>
          <details class="ex-details">
            <summary>Xem đáp án &amp; phân tích chi tiết</summary>
            <div class="ex-answer">${escapeHtml(ex.answer)}</div>
          </details>
        </div>`
      )
      .join("");

    const glossaryRows = (DATA.glossary && DATA.glossary[0]) || [];
    const glossaryHtml = glossaryRows.length
      ? `<div class="glossary-box">
           <h3>Bảng Thuật Ngữ Trọng Tâm Từ Note Buổi Giảng (EN ↔ VI)</h3>
           <div class="table-wrap">
             <table class="compare-table">
               <thead><tr><th>Thuật ngữ tiếng Anh</th><th>Nghĩa chuẩn tiếng Việt</th><th>Lưu ý tránh nhầm</th></tr></thead>
               <tbody>${glossaryRows.map((g) => `<tr><td>${escapeHtml(g[0])}</td><td>${escapeHtml(g[1])}</td><td>${escapeHtml(g[2])}</td></tr>`).join("")}</tbody>
             </table>
           </div>
         </div>`
      : "";

    container.innerHTML = `
      <div class="lecture-head">
        <div class="sec-head-row">
          <p class="section-tag" style="margin:0">NOTE BUỔI GIẢNG · CHẮT LỌC ONENOTE + BÀI TẬP 10 ĐIỂM</p>
          <span class="exam-tick is-hot">✓ Thầy dặn ra thi</span>
        </div>
        <h1>${escapeHtml(notes.title)}</h1>
        <p class="section-desc">${escapeHtml(notes.subtitle)}</p>
        <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-primary" data-jump-practice="10pt">Luyện ngay ${count10pt} câu Gói 10 điểm →</button>
          <button type="button" class="btn-subtle" data-jump-slide-ex="all">Bài tập cuối chương slide thầy Thìn (Ch 1–11) →</button>
          <a class="btn-subtle" style="text-decoration:none;" href="#notes-exercises">Tới 10 Bài tập Code có lời giải ↓</a>
        </div>
      </div>

      <div class="lecture-sec">
        <div class="sec-head-row">
          <h3>⚠️ Đính chính 6 chỗ dễ khoanh nhầm từ Note ghi chép trên lớp</h3>
          <span class="exam-tick is-hot">✓ Bắt buộc đọc trước khi thi EN</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead><tr><th>Ghi nhầm / Nghe nhầm trong Note</th><th>Chuẩn 100% Oracle Java (Đề thi EN)</th><th>Mẹo nhớ không bao giờ lẫn</th></tr></thead>
            <tbody>${corrRows}</tbody>
          </table>
        </div>
      </div>

      ${theoryHtml}

      <div class="lecture-sec" id="notes-exercises">
        <div class="sec-head-row">
          <h3>Bộ 10 Bài Tập Đọc Code &amp; Tìm Lỗi Logic (Đúng 2 dạng thầy dặn ra đề 10 điểm)</h3>
          <span class="exam-tick is-hot">✓ Tự giải rồi bấm xem lời giải</span>
        </div>
        ${exercisesHtml}
      </div>

      ${glossaryHtml}

      <div class="lecture-footer">
        <button type="button" class="btn-subtle" data-jump-practice="10pt">Làm ${count10pt} câu trắc nghiệm Gói 10 điểm →</button>
        <button type="button" class="btn-primary" data-jump-chapter="12">Đọc Chuyên đề 12 (Vector / Hashtable / Comparable) →</button>
      </div>`;
  }

  /* ==================== QUESTION RENDERER (EN | VI) ==================== */
  function diffLabel(d) {
    if (d === "easy") return { text: state.lang === "en" ? "Easy" : "Dễ", cls: "tag-diff-easy" };
    if (d === "medium") return { text: state.lang === "en" ? "Medium" : "Trung bình", cls: "tag-diff-medium" };
    return { text: state.lang === "en" ? "Hard / Trap" : "Đánh đố", cls: "tag-diff-hard" };
  }

  function renderPromptBlock(enText, viText) {
    if (state.lang === "en" && enText) {
      return `<div class="q-prompt-wrap"><p class="q-prompt-main">${escapeHtml(enText)}</p></div>`;
    }
    return `<div class="q-prompt-wrap"><p class="q-prompt-main">${escapeHtml(viText)}</p></div>`;
  }

  function renderOptionText(enText, viText) {
    if (state.lang === "en" && enText) {
      return `<span class="opt-main">${escapeHtml(enText)}</span>`;
    }
    return `<span class="opt-main">${escapeHtml(viText)}</span>`;
  }

  function renderQuestionCard(q, index, scope, instantCheck) {
    const saved = scope === "mock" ? state.mockAnswers[q.id] : state.practiceAnswers[q.id];
    const reveal = (scope === "mock" && state.mockSubmitted) || (instantCheck && saved !== undefined);
    const d = diffLabel(q.diff);
    const tr = (DATA.enMap && DATA.enMap[q.id]) || null;
    const enPrompt = tr ? tr.p : null;
    const enOpts = tr ? tr.o : null;

    const codeBlock = q.code ? `<pre class="java-code"><code>${escapeHtml(q.code)}</code></pre>` : "";
    const optsHtml = q.options
      .map((opt, idx) => {
        const enOpt = enOpts ? enOpts[idx] : null;
        const letter = String.fromCharCode(65 + idx);
        let cls = "opt-label";
        if (saved === idx) cls += " is-selected";
        if (reveal) {
          if (idx === q.answer) cls += " is-correct";
          else if (saved === idx && idx !== q.answer) cls += " is-wrong";
        }
        const primaryText = (state.lang === "vi" || !enOpt) ? opt : enOpt;
        return `
          <label class="${cls}">
            <input type="radio" name="${scope}_${q.id}" value="${idx}" ${saved === idx ? "checked" : ""} data-qid="${q.id}" data-scope="${scope}" />
            <span class="opt-body"><span class="opt-main"><strong>${letter}.</strong> ${escapeHtml(primaryText)}</span></span>
          </label>`;
      })
      .join("");

    const isOk = saved === q.answer;
    const expCls = reveal ? `explain-box is-visible ${isOk ? "is-ok" : "is-err"}` : "explain-box";
    const correctAnsDisplay = (state.lang !== "vi" && enOpts) ? enOpts[q.answer] : q.options[q.answer];
    const kindText = q.kind === "code"
      ? (state.lang === "en" ? "Code Trace" : "Đọc Code")
      : (state.lang === "en" ? "Theory" : "Lý thuyết");

    const packBadge = q.tier === "10pt" ? `<span class="tag-10pt">10đ</span>` : "";

    return `
      <article class="q-item">
        <div class="q-badges">
          <span class="tag-ch">${state.lang === "en" ? `Q${index + 1}` : `Câu ${index + 1}`} · C${q.ch}</span>
          <span class="tag-kind">${kindText}</span>
          <span class="${d.cls}">${d.text}</span>
          ${packBadge}
        </div>
        ${renderPromptBlock(enPrompt, q.prompt)}
        ${codeBlock}
        <div class="options-grid">${optsHtml}</div>
        <div class="${expCls}">
          <strong>${isOk ? (state.lang === "en" ? "Correct!" : "Chính xác!") : `${state.lang === "en" ? "Correct Answer" : "Đáp án đúng"}: ${String.fromCharCode(65 + q.answer)}. ${escapeHtml(correctAnsDisplay)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  /* ==================== PRACTICE VIEW (520 QUESTIONS + PAGINATION) ==================== */
  function renderChapterChips() {
    const wrap = document.getElementById("filter-chapter");
    const count10pt = DATA.questions.filter((q) => q.tier === "10pt").length;
    const countTheory60 = DATA.questions.filter((q) => q.pack === "theory60").length;
    const chips = [
      `<button type="button" class="chip ${state.filterChapter === "all" ? "is-active" : ""}" data-fch="all">Tất cả (${DATA.questions.length})</button>`,
      `<button type="button" class="chip ${state.filterChapter === "theory60" ? "is-active" : ""}" data-fch="theory60">Lý thuyết 11Ch (${countTheory60})</button>`,
      `<button type="button" class="chip ${state.filterChapter === "10pt" ? "is-active" : ""}" data-fch="10pt">Gói 10đ (${count10pt})</button>`,
      ...DATA.chapters
        .filter((c) => c.id > 0)
        .map(
          (c) => `<button type="button" class="chip ${String(state.filterChapter) === String(c.id) ? "is-active" : ""}" data-fch="${c.id}">C${c.id}</button>`
        )
    ];
    wrap.innerHTML = chips.join("");
  }

  function getFilteredPractice() {
    return state.practiceOrder.filter((q) => {
      if (state.filterChapter === "10pt" && q.tier !== "10pt") return false;
      else if (state.filterChapter === "theory60" && q.pack !== "theory60") return false;
      else if (state.filterChapter !== "all" && state.filterChapter !== "10pt" && state.filterChapter !== "theory60" && String(q.ch) !== String(state.filterChapter)) return false;
      if (state.filterKind !== "all" && q.kind !== state.filterKind) return false;
      if (state.filterDiff !== "all" && q.diff !== state.filterDiff) return false;
      return true;
    });
  }

  function renderPractice() {
    const filtered = getFilteredPractice();
    const visible = filtered.slice(0, state.practiceLimit);

    document.getElementById("practice-stats").textContent =
      visible.length < filtered.length
        ? `Hiện ${visible.length} / ${filtered.length} câu (tổng ${DATA.questions.length})`
        : `Đang hiển thị: ${filtered.length} / ${DATA.questions.length} câu`;

    const list = document.getElementById("practice-list");
    const moreWrap = document.getElementById("practice-more-wrap");

    if (!filtered.length) {
      list.innerHTML = '<div class="empty-state"><h3>Không có câu hỏi khớp bộ lọc</h3><p>Thử chọn lại Chương, Loại câu hoặc Độ khó khác.</p></div>';
      moreWrap.classList.add("is-hidden");
      return;
    }

    list.innerHTML = visible.map((q, i) => renderQuestionCard(q, i, "practice", true)).join("");
    moreWrap.classList.toggle("is-hidden", visible.length >= filtered.length);
  }

  /* ==================== MOCK EXAM (STANDARD 50Q, HARD 10PT 40Q, ALL-THEORY 60Q) ==================== */
  function generateMockExam(forceShuffle) {
    clearInterval(state.mockInterval);
    state.mockRunning = false;
    state.mockSeconds = state.mockMode === "theory60" ? 50 * 60 : 45 * 60;
    state.mockAnswers = {};
    state.mockSubmitted = false;

    const isHard = state.mockMode === "hard10";
    const isTheory60 = state.mockMode === "theory60";
    if (isTheory60) {
      const theoryPool = DATA.questions.filter((q) => q.pack === "theory60");
      state.mockQuestions = forceShuffle ? shuffle(theoryPool) : theoryPool.slice();
    } else if (isHard) {
      const pool = shuffle(DATA.questions.filter((q) => q.diff === "hard" || q.tier === "10pt"));
      state.mockQuestions = pool.slice(0, 40);
    } else {
      const MOCK_WEIGHTS = { 1: 3, 2: 3, 3: 3, 4: 4, 5: 4, 6: 4, 7: 4, 8: 6, 9: 5, 10: 4, 11: 6, 12: 4 };
      const picked = [];
      DATA.chapters
        .filter((c) => c.id > 0)
        .forEach((c) => {
          const take = MOCK_WEIGHTS[c.id] || 4;
          const qs = shuffle(DATA.questions.filter((q) => q.ch === c.id));
          picked.push(...qs.slice(0, take));
        });
      state.mockQuestions = shuffle(picked);
    }

    document.querySelectorAll("[data-mock-mode]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.mockMode === state.mockMode);
    });

    const railMeta = document.getElementById("mock-rail-meta");
    const paperTag = document.getElementById("mock-paper-tag");
    const paperTitle = document.getElementById("mock-paper-title");
    const paperDesc = document.getElementById("mock-paper-desc");
    if (railMeta) {
      railMeta.textContent = isTheory60
        ? "60 câu thuần lý thuyết tổng hợp 100% slide Chương 1 → Chương 11"
        : isHard
          ? "40 câu Hard / 10 điểm (gồm cả bẫy JDBC & OOP)"
          : "50 câu phân bổ 12 chương (ưu tiên C8 OOP, C9 Ngoại lệ & C11 JDBC)";
    }
    if (paperTag) {
      paperTag.textContent = isTheory60
        ? "ĐỀ TỔNG ÔN THUẦN LÝ THUYẾT · 60 CÂU CH 1–11 · 50 PHÚT"
        : isHard
          ? "ĐỀ THỬ MỨC 10 ĐIỂM · 40 CÂU HARD · 45 PHÚT"
          : "ĐỀ THI TỔNG HỢP · 50 CÂU · 45 PHÚT";
    }
    if (paperTitle) {
      paperTitle.textContent = isTheory60
        ? "Đề Tổng Hợp Thuần Lý Thuyết 11 Chương Slide Java OOP (60 câu)"
        : isHard
          ? "Đề Thi Thử Thách Mức 10 Điểm Java OOP (40 câu Hard)"
          : "Trắc nghiệm Tổng hợp Java OOP (50 câu / 12 chương, có GUI & JDBC)";
    }
    if (paperDesc) {
      paperDesc.innerHTML = isTheory60
        ? "Bộ <strong>60 câu thuần lý thuyết</strong> chắt lọc toàn bộ định nghĩa, bảng so sánh, quy tắc và chi tiết dễ sót từ 11 slide của TS. Nguyễn Sĩ Thìn (Ch 1 → Ch 11). Mặc định xếp theo thứ tự Ch 1 → 11 để bạn học thuộc lòng; bấm <strong>Đổi đề mới</strong> để xáo trộn như đi thi!"
        : isHard
          ? "Đề lọc toàn câu <strong>Đánh đố &amp; Gói 10đ</strong> (Stack/Heap, Vector, Hashtable, Comparable, Đa hình, Lỗi logic, try-catch &amp; JDBC). Nên bật <strong>EN</strong> để luyện như phòng thi!"
          : `Đề rút ngẫu nhiên 50 câu có trọng số phủ đủ 12 chương (ưu tiên C8 OOP, C9 Ngoại lệ &amp; C11 JDBC) từ ngân hàng ${DATA.questions.length} câu. Bấm <strong>Đề Lý thuyết 11Ch (60 câu)</strong> để ôn trọn bộ lý thuyết 11 slide!`;
    }

    document.getElementById("mock-score-summary").classList.add("is-hidden");
    renderMockTimer();
    renderMockList();
    updateMockProgress();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderMockTimer() {
    document.getElementById("mock-timer-display").textContent = formatTime(state.mockSeconds);
    document.getElementById("mock-timer-box").classList.toggle("is-warn", state.mockSeconds <= 300);
    document.getElementById("mock-timer-toggle").textContent = state.mockRunning ? "Tạm dừng" : "Bắt đầu";
  }

  function toggleMockTimer() {
    if (state.mockRunning) {
      clearInterval(state.mockInterval);
      state.mockRunning = false;
    } else {
      if (state.mockSeconds === 0) state.mockSeconds = state.mockMode === "theory60" ? 50 * 60 : 45 * 60;
      state.mockRunning = true;
      state.mockInterval = setInterval(() => {
        if (state.mockSeconds > 0) {
          state.mockSeconds -= 1;
          renderMockTimer();
          if (state.mockSeconds === 0) {
            clearInterval(state.mockInterval);
            state.mockRunning = false;
            renderMockTimer();
          }
        }
      }, 1000);
    }
    renderMockTimer();
  }

  function renderMockList() {
    const list = document.getElementById("mock-list");
    list.innerHTML = state.mockQuestions.map((q, i) => renderQuestionCard(q, i, "mock", true)).join("");
  }

  function updateMockProgress() {
    const answered = state.mockQuestions.filter((q) => state.mockAnswers[q.id] !== undefined).length;
    const correct = state.mockQuestions.filter((q) => state.mockAnswers[q.id] === q.answer).length;
    document.getElementById("mock-progress-text").textContent =
      answered > 0
        ? `${answered} / ${state.mockQuestions.length} (Đúng ${correct})`
        : `0 / ${state.mockQuestions.length}`;
    document.getElementById("mock-progress-fill").style.width = `${Math.round((answered / state.mockQuestions.length) * 100)}%`;
  }

  function gradeMockExam() {
    state.mockSubmitted = true;
    clearInterval(state.mockInterval);
    state.mockRunning = false;
    renderMockTimer();

    let correct = 0;
    const byCh = {};
    state.mockQuestions.forEach((q) => {
      if (!byCh[q.ch]) byCh[q.ch] = [0, 0];
      byCh[q.ch][1] += 1;
      if (state.mockAnswers[q.id] === q.answer) {
        correct += 1;
        byCh[q.ch][0] += 1;
      } else if (state.mockAnswers[q.id] !== undefined) {
        state.mistakes.add(q.id);
      }
    });

    saveMistakes();
    renderMockList();

    const score10 = (correct / state.mockQuestions.length) * 10;
    document.getElementById("mock-score-summary").classList.remove("is-hidden");
    document.getElementById("mock-score-total").textContent = `${score10.toFixed(2)} / 10`;
    document.getElementById("mock-score-note").textContent = `Đúng ${correct} / ${state.mockQuestions.length} câu. Các câu chọn sai đã tự lưu vào Sổ câu sai.`;

    document.getElementById("mock-chapter-bars").innerHTML = Object.keys(byCh)
      .map(Number)
      .sort((a, b) => a - b)
      .map((ch) => {
        const [ok, tot] = byCh[ch];
        const p = tot ? Math.round((ok / tot) * 100) : 0;
        return `
          <div class="unit-bar-row">
            <span>Chương ${ch}</span>
            <div class="unit-bar-track"><div class="unit-bar-fill" style="width:${p}%"></div></div>
            <span class="mono" style="text-align:right">${ok}/${tot}</span>
          </div>`;
      })
      .join("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==================== MISTAKES VIEW ==================== */
  function renderMistakes() {
    const list = DATA.questions.filter((q) => state.mistakes.has(q.id));
    const wrap = document.getElementById("mistakes-list");
    if (!list.length) {
      wrap.innerHTML = '<div class="empty-state"><h3>Sổ câu sai đang trống</h3><p>Tuyệt vời! Bạn chưa có câu sai nào cần ôn lại.</p></div>';
      return;
    }
    wrap.innerHTML = `<div class="quiz-surface">${list.map((q, i) => renderQuestionCard(q, i, "mistake", true)).join("")}</div>`;
  }

  /* ==================== NAVIGATION & EVENTS ==================== */
  function switchView(name) {
    state.view = name;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.view === name));
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.toggle("is-active", p.id === `view-${name}`));
    if (name === "practice") renderPractice();
    if (name === "mistakes") renderMistakes();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.addEventListener("click", () => switchView(b.dataset.view));
    });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    });

    // Scroll-to-top FAB
    const fab = document.getElementById("fab-top");
    window.addEventListener("scroll", () => {
      fab.classList.toggle("is-hidden", window.scrollY < 360);
    }, { passive: true });
    fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Lecture submode bar (Lý thuyết 10 Chương vs Bài tập cuối chương slide thầy Thìn)
    document.querySelectorAll("[data-lec-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLectureMode(btn.dataset.lecMode);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Slide Exercises events (filter chips, expand/collapse all, copy code, footer jumps)
    const slideExEl = document.getElementById("slide-ex-content");
    if (slideExEl) {
      slideExEl.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-slide-ch]");
        if (chip) {
          state.slideExChapter = chip.dataset.slideCh;
          renderSlideExercises();
          return;
        }
        if (e.target.id === "slide-ex-toggle-all") {
          state.slideExExpanded = !state.slideExExpanded;
          renderSlideExercises();
          return;
        }
        const copyBtn = e.target.closest("[data-copy-ch]");
        if (copyBtn) {
          const item = (DATA.slideExercises || []).find((x) => String(x.ch) === String(copyBtn.dataset.copyCh));
          if (item && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(item.code).then(() => {
              const prev = copyBtn.textContent;
              copyBtn.textContent = "Đã sao chép!";
              setTimeout(() => { copyBtn.textContent = prev; }, 1400);
            }).catch(() => {});
          }
          return;
        }
        if (e.target.dataset.lecModeJump) {
          setLectureMode(e.target.dataset.lecModeJump);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (e.target.dataset.jumpPracticeAll) {
          switchView("practice");
        }
      });
    }

    // Lecture navigation
    document.getElementById("chapter-nav").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ch]");
      if (!btn) return;
      state.activeChapter = parseInt(btn.dataset.ch, 10);
      renderChapterNav();
      renderLecture();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("lecture-content").addEventListener("click", (e) => {
      const idx = DATA.chapters.findIndex((c) => c.id === state.activeChapter);
      if (e.target.id === "lec-prev" && idx > 0) {
        state.activeChapter = DATA.chapters[idx - 1].id;
        renderChapterNav();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.target.id === "lec-next" && idx >= 0 && idx < DATA.chapters.length - 1) {
        state.activeChapter = DATA.chapters[idx + 1].id;
        renderChapterNav();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.target.dataset.jumpSlideEx) {
        state.slideExChapter = e.target.dataset.jumpSlideEx;
        state.slideExExpanded = true;
        setLectureMode("slideEx");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.target.dataset.jumpPractice) {
        state.filterChapter = e.target.dataset.jumpPractice;
        state.filterKind = "all";
        state.filterDiff = "all";
        state.practiceLimit = PAGE_SIZE;
        renderChapterChips();
        document.querySelectorAll("#filter-kind .chip").forEach((c) => c.classList.toggle("is-active", c.dataset.kind === "all"));
        document.querySelectorAll("#filter-diff .chip").forEach((c) => c.classList.toggle("is-active", c.dataset.diff === "all"));
        switchView("practice");
      }
    });

    document.getElementById("notes-content").addEventListener("click", (e) => {
      if (e.target.dataset.jumpPractice) {
        state.filterChapter = e.target.dataset.jumpPractice;
        state.filterKind = "all";
        state.filterDiff = "all";
        state.practiceLimit = PAGE_SIZE;
        renderChapterChips();
        document.querySelectorAll("#filter-kind .chip").forEach((c) => c.classList.toggle("is-active", c.dataset.kind === "all"));
        document.querySelectorAll("#filter-diff .chip").forEach((c) => c.classList.toggle("is-active", c.dataset.diff === "all"));
        switchView("practice");
      } else if (e.target.dataset.jumpSlideEx) {
        state.slideExChapter = e.target.dataset.jumpSlideEx;
        setLectureMode("slideEx");
        switchView("lecture");
      } else if (e.target.dataset.jumpChapter) {
        state.activeChapter = parseInt(e.target.dataset.jumpChapter, 10);
        setLectureMode("theory");
        renderChapterNav();
        renderLecture();
        switchView("lecture");
      }
    });

    // Practice filters & pagination
    document.getElementById("filter-chapter").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-fch]");
      if (!chip) return;
      state.filterChapter = chip.dataset.fch;
      state.practiceLimit = PAGE_SIZE;
      renderChapterChips();
      renderPractice();
    });

    document.getElementById("filter-kind").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-kind]");
      if (!chip) return;
      state.filterKind = chip.dataset.kind;
      state.practiceLimit = PAGE_SIZE;
      document.querySelectorAll("#filter-kind .chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      renderPractice();
    });

    document.getElementById("filter-diff").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-diff]");
      if (!chip) return;
      state.filterDiff = chip.dataset.diff;
      state.practiceLimit = PAGE_SIZE;
      document.querySelectorAll("#filter-diff .chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      renderPractice();
    });

    document.getElementById("shuffle-practice-btn").addEventListener("click", () => {
      state.practiceOrder = shuffle(DATA.questions);
      state.practiceLimit = PAGE_SIZE;
      renderPractice();
    });

    const resetPracticeBtn = document.getElementById("reset-practice-btn");
    if (resetPracticeBtn) {
      resetPracticeBtn.addEventListener("click", () => {
        state.practiceAnswers = {};
        savePractice();
        renderPractice();
      });
    }

    document.getElementById("practice-load-more").addEventListener("click", () => {
      state.practiceLimit += PAGE_SIZE;
      renderPractice();
    });

    document.getElementById("practice-show-all").addEventListener("click", () => {
      state.practiceLimit = DATA.questions.length;
      renderPractice();
    });

    // Mock buttons
    document.querySelectorAll("[data-mock-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mockMode === btn.dataset.mockMode) return;
        state.mockMode = btn.dataset.mockMode;
        generateMockExam(false);
      });
    });
    document.getElementById("mock-timer-toggle").addEventListener("click", toggleMockTimer);
    document.getElementById("mock-new-btn").addEventListener("click", () => generateMockExam(true));
    document.getElementById("mock-submit-btn").addEventListener("click", gradeMockExam);

    document.getElementById("clear-mistakes-btn").addEventListener("click", () => {
      state.mistakes.clear();
      saveMistakes();
      renderMistakes();
    });

    // Radio selection across Practice, Mock, Mistakes
    document.getElementById("main-content").addEventListener("change", (e) => {
      const radio = e.target.closest('input[type="radio"]');
      if (!radio) return;
      const qid = radio.dataset.qid;
      const scope = radio.dataset.scope;
      const val = parseInt(radio.value, 10);

      if (scope === "mock") {
        state.mockAnswers[qid] = val;
        const q = state.mockQuestions.find((x) => x.id === qid) || DATA.questions.find((x) => x.id === qid);
        if (q) {
          if (val !== q.answer) {
            state.mistakes.add(qid);
            saveMistakes();
          }
          const card = radio.closest(".q-item");
          if (card) {
            const allCards = [...document.querySelectorAll("#mock-list .q-item")];
            const idx = allCards.indexOf(card);
            card.outerHTML = renderQuestionCard(q, idx >= 0 ? idx : 0, "mock", true);
          } else {
            renderMockList();
          }
        }
        updateMockProgress();
      } else {
        state.practiceAnswers[qid] = val;
        savePractice();
        const q = DATA.questions.find((x) => x.id === qid);
        if (q) {
          if (val === q.answer) {
            if (scope === "mistake") state.mistakes.delete(qid);
          } else {
            state.mistakes.add(qid);
          }
          saveMistakes();
          if (scope === "practice") {
            const card = radio.closest(".q-item");
            if (card) {
              const allCards = [...document.querySelectorAll("#practice-list .q-item")];
              const idx = allCards.indexOf(card);
              card.outerHTML = renderQuestionCard(q, idx >= 0 ? idx : 0, "practice", true);
            } else {
              renderPractice();
            }
          }
          if (scope === "mistake") renderMistakes();
        }
      }
    });
  }

  function init() {
    state.practiceOrder = DATA.questions.slice();
    loadStorage();
    applyLangUI();
    saveMistakes();
    renderChapterNav();
    renderLecture();
    renderSlideExercises();
    renderNotes();
    renderChapterChips();
    generateMockExam();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
