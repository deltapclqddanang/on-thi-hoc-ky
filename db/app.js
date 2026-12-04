/* ==========================================================================
   Database Systems Exam Studio — Application Logic (EN | VI, 50Q / 70 Min)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.DB_DATA;
  const MISTAKES_KEY = "db_exam_mistakes_v1";
  const PRACTICE_KEY = "db_exam_practice_v1";
  const THEME_KEY = "db_exam_theme_v1";
  const LANG_KEY = "study_portal_lang_v1";
  const PAGE_SIZE = 30;
  const MOCK_DURATION_SEC = 70 * 60;
  const MOCK_WEIGHTS = { 1: 3, 2: 6, 3: 9, 4: 6, 5: 8, 6: 8, 7: 10 };

  const state = {
    view: "lecture",
    lang: "en", // "en" (Đề thi EN) | "vi" (Tiếng Việt)
    activeChapter: 1,
    filterChapter: "all",
    filterKind: "all",
    filterDiff: "all",
    practiceOrder: [],
    practiceLimit: PAGE_SIZE,
    practiceAnswers: {},
    mistakes: new Set(),

    mockMode: "standard",
    mockQuestions: [],
    mockAnswers: {},
    mockSubmitted: false,
    mockSeconds: MOCK_DURATION_SEC,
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

  function tickClassAndPrefix(tag) {
    if (!tag) return { cls: "", prefix: "✓" };
    if (tag.includes("rất nhiều") || tag.includes("nhiều") || tag.includes("Khó")) {
      return { cls: "is-hot", prefix: "✓" };
    }
    if (tag.includes("ít") || tag.includes("Tự đọc")) {
      return { cls: "is-low", prefix: "○" };
    }
    return { cls: "", prefix: "✓" };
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
    renderChapterNav();
    renderLecture();
    renderPractice();
    renderMockList();
    if (state.view === "mistakes") renderMistakes();
  }

  function savePractice() {
    try { localStorage.setItem(PRACTICE_KEY, JSON.stringify(state.practiceAnswers)); } catch (_) {}
  }

  function saveMistakes() {
    try { localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes])); } catch (_) {}
    document.getElementById("mistake-count").textContent = String(state.mistakes.size);
  }

  /* ==================== LECTURE VIEW (7 CHAPTERS) ==================== */
  function renderChapterNav() {
    const nav = document.getElementById("chapter-nav");
    nav.innerHTML = DATA.chapters
      .map((ch) => {
        const meta = tickClassAndPrefix(ch.examTag);
        const tickHtml = ch.examTag
          ? `<span class="exam-tick ${meta.cls}">${meta.prefix} ${escapeHtml(ch.examTag)}</span>`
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
    if (!ch) return;
    const chIdx = DATA.chapters.findIndex((c) => c.id === ch.id);
    const chCount = DATA.questions.filter((q) => q.ch === ch.id).length;
    const container = document.getElementById("lecture-content");

    const headMeta = tickClassAndPrefix(ch.examTag);
    const isLowTopic = headMeta.cls === "is-low";
    const focusHtml = ch.teacherFocus
      ? `<div class="teacher-focus-box ${isLowTopic ? "is-low" : ""}"><strong>${headMeta.prefix} Mức độ ra thi (${escapeHtml(ch.examTag || "Có thi")}):</strong> ${escapeHtml(ch.teacherFocus)}</div>`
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
        let badgeHtml = "";
        if (sec.hot) {
          badgeHtml = `<span class="exam-tick is-hot">✓ ${escapeHtml(sec.hot)}</span>`;
        } else if (sec.low) {
          badgeHtml = `<span class="exam-tick is-low">○ ${escapeHtml(sec.low)}</span>`;
        }
        return `<div class="lecture-sec"><div class="sec-head-row"><h3>${escapeHtml(sec.heading)}</h3>${badgeHtml}</div>${bullets}${tableHtml}${codeHtml}</div>`;
      })
      .join("");

    const glossaryRows = (DATA.glossary && DATA.glossary[ch.id]) || [];
    const glossaryHtml = glossaryRows.length
      ? `<div class="glossary-box">
           <h3>${state.lang === "en" ? `Exam Terminology Glossary — Topic ${ch.id} (EN ↔ VI)` : `Bảng Thuật Ngữ Chuẩn Đi Thi — Chuyên đề ${ch.id} (EN ↔ VI)`}</h3>
           <p class="glossary-sub">Ghi nhớ đúng từ khóa gốc tiếng Anh trong đề thi để không chọn nhầm đáp án.</p>
           <div class="table-wrap">
             <table class="compare-table">
               <thead><tr><th>Thuật ngữ tiếng Anh (Exam Term)</th><th>Nghĩa chuẩn tiếng Việt</th><th>Lưu ý / Bẫy thi</th></tr></thead>
               <tbody>${glossaryRows.map((g) => `<tr><td>${escapeHtml(g[0])}</td><td>${escapeHtml(g[1])}</td><td>${escapeHtml(g[2])}</td></tr>`).join("")}</tbody>
             </table>
           </div>
         </div>`
      : "";

    const trapsHtml = `
      <div class="trap-box">
        <h4>Cảnh báo Bẫy thi Chuyên đề ${ch.id}</h4>
        <ul>${ch.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>`;

    const headTick = ch.examTag
      ? `<span class="exam-tick ${headMeta.cls}">${headMeta.prefix} ${escapeHtml(ch.examTag)}</span>`
      : "";

    container.innerHTML = `
      <div class="lecture-head">
        <div class="sec-head-row">
          <p class="section-tag" style="margin:0">CHUYÊN ĐỀ 0${ch.id} · ${escapeHtml(ch.source)}</p>
          ${headTick}
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
      </div>
      ${focusHtml}
      ${sectionsHtml}
      ${glossaryHtml}
      ${trapsHtml}
      <div class="lecture-footer">
        <button type="button" class="btn-ghost" id="lec-prev" ${chIdx <= 0 ? "disabled" : ""}>← Chuyên đề trước</button>
        <button type="button" class="btn-subtle" data-jump-practice="${ch.id}">Làm ${chCount} câu trắc nghiệm C${ch.id} →</button>
        <button type="button" class="btn-primary" id="lec-next" ${chIdx >= DATA.chapters.length - 1 ? "disabled" : ""}>Chuyên đề tiếp theo →</button>
      </div>`;
  }

  /* ==================== NOTE BUỔI GIẢNG VIEW ==================== */
  function renderNotes() {
    const notes = DATA.lectureNotes;
    const container = document.getElementById("notes-content");
    if (!notes || !container) return;

    const hotCount = DATA.questions.filter((q) => q.hot).length;

    const mapRows = (notes.examMap || [])
      .map((r) => {
        const meta = tickClassAndPrefix(r[1]);
        return `<tr>
          <td><strong>${escapeHtml(r[0])}</strong></td>
          <td><span class="exam-tick ${meta.cls}">${meta.prefix} ${escapeHtml(r[1])}</span></td>
          <td>${escapeHtml(r[2])}</td>
        </tr>`;
      })
      .join("");

    const corrRows = (notes.corrections || [])
      .map((r) => `<tr><td>${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`)
      .join("");

    const theoryHtml = (notes.theoryBlocks || [])
      .map((blk) => {
        const bullets = blk.bullets ? `<ul>${blk.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : "";
        const codeHtml = blk.code ? `<pre class="java-code"><code>${escapeHtml(blk.code)}</code></pre>` : "";
        const meta = tickClassAndPrefix(blk.badge);
        return `
          <div class="lecture-sec">
            <div class="sec-head-row">
              <h3>${escapeHtml(blk.heading)}</h3>
              <span class="exam-tick ${meta.cls}">${meta.prefix} ${escapeHtml(blk.badge)}</span>
            </div>
            ${bullets}
            ${codeHtml}
          </div>`;
      })
      .join("");

    const exercisesHtml = (notes.exercises || [])
      .map(
        (ex) => `
        <div class="ex-card">
          <span class="exam-tick is-hot">✓ ${escapeHtml(ex.tag)}</span>
          <h4>${escapeHtml(ex.title)}</h4>
          <p>${escapeHtml(ex.question)}</p>
          ${ex.code ? `<pre class="java-code"><code>${escapeHtml(ex.code)}</code></pre>` : ""}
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
          <p class="section-tag" style="margin:0">NOTE BUỔI GIẢNG 9/10 – 13/11 · MA TRẬN RA THI + BÀI TẬP 10 ĐIỂM</p>
          <span class="exam-tick is-hot">✓ Thầy dặn 50 câu / 70 phút</span>
        </div>
        <h1>${escapeHtml(notes.title)}</h1>
        <p class="section-desc">${escapeHtml(notes.subtitle)}</p>
        <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-primary" data-jump-practice="hot">Luyện ngay ${hotCount} câu Trọng tâm (Hot) →</button>
          <a class="btn-subtle" style="text-decoration:none;" href="#notes-exercises">Tới ${notes.exercises.length} Bài tập Giải chi tiết ↓</a>
        </div>
      </div>

      <div class="lecture-sec">
        <div class="sec-head-row">
          <h3>Bản đồ Phân bổ Trọng tâm Thi (Ra rất nhiều / Ra nhiều / Ra ít)</h3>
          <span class="exam-tick is-hot">✓ Tổng hợp từ Note &amp; Slide</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead><tr><th>Chủ đề / Chương</th><th>Mức độ ra thi</th><th>Ghi chú từ buổi giảng thầy dặn</th></tr></thead>
            <tbody>${mapRows}</tbody>
          </table>
        </div>
      </div>

      <div class="lecture-sec">
        <div class="sec-head-row">
          <h3>Đính chính &amp; Chốt chuẩn 4 chỗ dễ nhầm từ Note trên lớp</h3>
          <span class="exam-tick is-hot">✓ Đọc kỹ trước khi thi EN</span>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead><tr><th>Điểm dễ nhầm trong Note</th><th>Chuẩn 100% Slide &amp; Giáo trình</th><th>Mẹo nhớ chắc điểm</th></tr></thead>
            <tbody>${corrRows}</tbody>
          </table>
        </div>
      </div>

      ${theoryHtml}

      <div class="lecture-sec" id="notes-exercises">
        <div class="sec-head-row">
          <h3>Bộ ${notes.exercises.length} Bài Tập Tự Luận &amp; Tính Nhanh (Keys · Mapping · Đại số · FD · Bao đóng · 1NF→BCNF · SQL)</h3>
          <span class="exam-tick is-hot">✓ Tự giải rồi bấm xem lời giải</span>
        </div>
        ${exercisesHtml}
      </div>

      ${glossaryHtml}

      <div class="lecture-footer">
        <button type="button" class="btn-subtle" data-jump-practice="hot">Luyện ${hotCount} câu Trọng tâm (Hot) →</button>
        <button type="button" class="btn-primary" data-jump-chapter="5">Ôn Chuyên đề 5 (FD, Armstrong &amp; Tìm khóa) →</button>
      </div>`;
  }

  /* ==================== QUESTION RENDERER (EN | VI) ==================== */
  function diffLabel(d) {
    if (d === "easy") return { text: state.lang === "en" ? "Basic" : "Cơ bản", cls: "tag-diff-easy" };
    if (d === "medium") return { text: state.lang === "en" ? "Medium" : "Trung bình", cls: "tag-diff-medium" };
    return { text: state.lang === "en" ? "Hard / Trap" : "Bẫy thi / Khó", cls: "tag-diff-hard" };
  }

  function renderQuestionCard(q, index, scope, instantCheck) {
    const saved = scope === "mock" ? state.mockAnswers[q.id] : state.practiceAnswers[q.id];
    const reveal = (scope === "mock" && state.mockSubmitted) || (instantCheck && saved !== undefined);
    const d = diffLabel(q.diff);
    const promptText = state.lang === "vi" ? q.promptVi : q.promptEn;
    const opts = state.lang === "vi" ? q.optionsVi : q.optionsEn;

    const codeBlock = q.code ? `<pre class="java-code"><code>${escapeHtml(q.code)}</code></pre>` : "";
    const optsHtml = opts
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        let cls = "opt-label";
        if (saved === idx) cls += " is-selected";
        if (reveal) {
          if (idx === q.answer) cls += " is-correct";
          else if (saved === idx && idx !== q.answer) cls += " is-wrong";
        }
        return `
          <label class="${cls}">
            <input type="radio" name="${scope}_${q.id}" value="${idx}" ${saved === idx ? "checked" : ""} data-qid="${q.id}" data-scope="${scope}" />
            <span class="opt-body"><span class="opt-main"><strong>${letter}.</strong> ${escapeHtml(opt)}</span></span>
          </label>`;
      })
      .join("");

    const isOk = saved === q.answer;
    const expCls = reveal ? `explain-box is-visible ${isOk ? "is-ok" : "is-err"}` : "explain-box";
    const correctAnsDisplay = opts[q.answer];
    const kindText = q.kind === "code"
      ? (state.lang === "en" ? "Problem / SQL" : "Bài tập / SQL")
      : (state.lang === "en" ? "Theory" : "Lý thuyết");
    const hotBadge = q.hot ? `<span class="tag-10pt">Trọng tâm</span>` : "";

    return `
      <article class="q-item">
        <div class="q-badges">
          <span class="tag-ch">${state.lang === "en" ? `Q${index + 1}` : `Câu ${index + 1}`} · C${q.ch}</span>
          <span class="tag-kind">${kindText}</span>
          <span class="${d.cls}">${d.text}</span>
          ${hotBadge}
        </div>
        <div class="q-prompt-wrap"><p class="q-prompt-main">${escapeHtml(promptText)}</p></div>
        ${codeBlock}
        <div class="options-grid">${optsHtml}</div>
        <div class="${expCls}">
          <strong>${isOk ? (state.lang === "en" ? "Correct!" : "Chính xác!") : `${state.lang === "en" ? "Correct Answer" : "Đáp án đúng"}: ${String.fromCharCode(65 + q.answer)}. ${escapeHtml(correctAnsDisplay)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  /* ==================== PRACTICE VIEW ==================== */
  function renderChapterChips() {
    const wrap = document.getElementById("filter-chapter");
    const hotCount = DATA.questions.filter((q) => q.hot).length;
    const chips = [
      `<button type="button" class="chip ${state.filterChapter === "all" ? "is-active" : ""}" data-fch="all">Tất cả (${DATA.questions.length})</button>`,
      `<button type="button" class="chip ${state.filterChapter === "hot" ? "is-active" : ""}" data-fch="hot">Trọng tâm (${hotCount})</button>`,
      ...DATA.chapters.map(
        (c) => `<button type="button" class="chip ${String(state.filterChapter) === String(c.id) ? "is-active" : ""}" data-fch="${c.id}">C${c.id}</button>`
      )
    ];
    wrap.innerHTML = chips.join("");
  }

  function getFilteredPractice() {
    return state.practiceOrder.filter((q) => {
      if (state.filterChapter === "hot" && !q.hot) return false;
      else if (state.filterChapter !== "all" && state.filterChapter !== "hot" && String(q.ch) !== String(state.filterChapter)) return false;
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
      list.innerHTML = '<div class="empty-state"><h3>Không có câu hỏi khớp bộ lọc</h3><p>Thử chọn lại Chuyên đề, Dạng câu hoặc Độ khó khác.</p></div>';
      moreWrap.classList.add("is-hidden");
      return;
    }

    list.innerHTML = visible.map((q, i) => renderQuestionCard(q, i, "practice", true)).join("");
    moreWrap.classList.toggle("is-hidden", visible.length >= filtered.length);
  }

  /* ==================== MOCK EXAM (50 QUESTIONS / 70 MINUTES) ==================== */
  function generateMockExam() {
    clearInterval(state.mockInterval);
    state.mockRunning = false;
    state.mockSeconds = MOCK_DURATION_SEC;
    state.mockAnswers = {};
    state.mockSubmitted = false;

    const isHard = state.mockMode === "hard10";
    if (isHard) {
      const hardFirst = shuffle(DATA.questions.filter((q) => q.diff === "hard"));
      const hotFallback = shuffle(DATA.questions.filter((q) => q.diff !== "hard" && q.hot));
      state.mockQuestions = shuffle([...hardFirst, ...hotFallback].slice(0, 50));
    } else {
      const picked = [];
      const pickedIds = new Set();
      DATA.chapters.forEach((c) => {
        const count = MOCK_WEIGHTS[c.id] || 5;
        const qs = shuffle(DATA.questions.filter((q) => q.ch === c.id)).slice(0, count);
        qs.forEach((q) => {
          picked.push(q);
          pickedIds.add(q.id);
        });
      });
      if (picked.length < 50) {
        const extra = shuffle(DATA.questions.filter((q) => !pickedIds.has(q.id)));
        picked.push(...extra.slice(0, 50 - picked.length));
      }
      state.mockQuestions = shuffle(picked.slice(0, 50));
    }

    document.querySelectorAll("[data-mock-mode]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.mockMode === state.mockMode);
    });

    const railMeta = document.getElementById("mock-rail-meta");
    const paperTag = document.getElementById("mock-paper-tag");
    const paperTitle = document.getElementById("mock-paper-title");
    const paperDesc = document.getElementById("mock-paper-desc");
    if (railMeta) {
      railMeta.textContent = isHard
        ? "50 câu Bẫy thi / Trọng tâm · 70 phút"
        : "50 câu phân bổ theo ma trận trọng tâm Ch 1–4 · 70 phút";
    }
    if (paperTag) {
      paperTag.textContent = isHard
        ? "ĐỀ THỬ MỨC 10 ĐIỂM · 50 CÂU HARD · 70 PHÚT"
        : "ĐỀ THI THỬ CHUẨN · 50 CÂU · 70 PHÚT";
    }
    if (paperTitle) {
      paperTitle.textContent = isHard
        ? "Đề Thi Thử Thách Mức 10 Điểm Database Systems (50 câu Hard / 70 phút)"
        : "Trắc nghiệm Tổng hợp Database Systems (50 câu / 70 phút)";
    }
    if (paperDesc) {
      paperDesc.innerHTML = isHard
        ? "Lọc toàn câu <strong>Đánh đố &amp; Trọng tâm</strong> (Relation Keys, Step 3/6/7 Mapping, Đại số quan hệ &amp; Phép chia, Armstrong/Bao đóng/Tìm khóa, 2NF/3NF/BCNF, SQL Subquery). Nên để <strong>EN</strong> làm như thi thật!"
        : `Rút 50 câu theo tỉ trọng thầy dặn (ít ở Ch 1, tập trung Khóa, Mapping, Đại số quan hệ, FD/Tìm khóa, Chuẩn hóa 1NF–BCNF và SQL) từ ngân hàng ${DATA.questions.length} câu. Giữ <strong>EN</strong> để luyện đọc đề thật, cần hiểu sâu bấm <strong>VI</strong>.`;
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
    document.getElementById("mock-timer-box").classList.toggle("is-warn", state.mockSeconds <= 600);
    document.getElementById("mock-timer-toggle").textContent = state.mockRunning ? "Tạm dừng" : "Bắt đầu";
  }

  function toggleMockTimer() {
    if (state.mockRunning) {
      clearInterval(state.mockInterval);
      state.mockRunning = false;
    } else {
      if (state.mockSeconds === 0) state.mockSeconds = MOCK_DURATION_SEC;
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
    list.innerHTML = state.mockQuestions.map((q, i) => renderQuestionCard(q, i, "mock", false)).join("");
  }

  function updateMockProgress() {
    const answered = state.mockQuestions.filter((q) => state.mockAnswers[q.id] !== undefined).length;
    document.getElementById("mock-progress-text").textContent = `${answered} / ${state.mockQuestions.length}`;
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
      } else {
        state.mistakes.add(q.id);
      }
    });

    saveMistakes();
    renderMockList();

    const score10 = (correct / state.mockQuestions.length) * 10;
    document.getElementById("mock-score-summary").classList.remove("is-hidden");
    document.getElementById("mock-score-total").textContent = `${score10.toFixed(2)} / 10`;
    document.getElementById("mock-score-note").textContent = `Đúng ${correct} / ${state.mockQuestions.length} câu. Các câu sai đã tự lưu vào Sổ câu sai.`;

    document.getElementById("mock-chapter-bars").innerHTML = Object.keys(byCh)
      .map(Number)
      .sort((a, b) => a - b)
      .map((ch) => {
        const [ok, tot] = byCh[ch];
        const p = tot ? Math.round((ok / tot) * 100) : 0;
        return `
          <div class="unit-bar-row">
            <span>C${ch}</span>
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

    const fab = document.getElementById("fab-top");
    window.addEventListener("scroll", () => {
      fab.classList.toggle("is-hidden", window.scrollY < 360);
    }, { passive: true });
    fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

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
      } else if (e.target.dataset.jumpChapter) {
        state.activeChapter = parseInt(e.target.dataset.jumpChapter, 10);
        renderChapterNav();
        renderLecture();
        switchView("lecture");
      }
    });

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

    document.querySelectorAll("[data-mock-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.mockMode === btn.dataset.mockMode) return;
        state.mockMode = btn.dataset.mockMode;
        generateMockExam();
      });
    });
    document.getElementById("mock-timer-toggle").addEventListener("click", toggleMockTimer);
    document.getElementById("mock-new-btn").addEventListener("click", generateMockExam);
    document.getElementById("mock-submit-btn").addEventListener("click", gradeMockExam);

    document.getElementById("clear-mistakes-btn").addEventListener("click", () => {
      state.mistakes.clear();
      saveMistakes();
      renderMistakes();
    });

    document.getElementById("main-content").addEventListener("change", (e) => {
      const radio = e.target.closest('input[type="radio"]');
      if (!radio) return;
      const qid = radio.dataset.qid;
      const scope = radio.dataset.scope;
      const val = parseInt(radio.value, 10);

      if (scope === "mock") {
        state.mockAnswers[qid] = val;
        const grid = radio.closest(".options-grid");
        if (grid) {
          grid.querySelectorAll(".opt-label").forEach((l) => l.classList.remove("is-selected"));
          radio.closest(".opt-label").classList.add("is-selected");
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
            state.mistakes.add(q.id);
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
    renderNotes();
    renderChapterChips();
    generateMockExam();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
