/* ==========================================================================
   Electronic Devices Studio — Bilingual (EN/VI · EN · VI) App Logic
   Chapters 4–8 (BJT, FET/MOSFET/IGBT, Optoelectronics, Power Amps, FinFET)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ED_DATA;
  const MISTAKES_KEY = "ed_exam_mistakes_v1";
  const PRACTICE_KEY = "ed_exam_practice_v1";
  const THEME_KEY = "ed_exam_theme_v1";
  const LANG_KEY = "study_portal_lang_v1";
  const PAGE_SIZE = 25;

  const state = {
    view: "lecture",
    lang: "bi", // "bi" (Song ngữ EN/VI), "en" (Đề thi EN), "vi" (Tiếng Việt)
    activeChapter: 4,
    filterChapter: "all",
    filterKind: "all",
    filterDiff: "all",
    practiceOrder: [],
    practiceLimit: PAGE_SIZE,
    practiceAnswers: {},
    mistakes: new Set(),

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
      if (l === "bi" || l === "en" || l === "vi") {
        state.lang = l;
      }
    } catch (_) {}
  }

  function savePractice() {
    try { localStorage.setItem(PRACTICE_KEY, JSON.stringify(state.practiceAnswers)); } catch (_) {}
  }

  function saveMistakes() {
    try { localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes])); } catch (_) {}
    document.getElementById("mistake-count").textContent = String(state.mistakes.size);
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
    if (nextLang !== "bi" && nextLang !== "en" && nextLang !== "vi") return;
    state.lang = nextLang;
    try { localStorage.setItem(LANG_KEY, nextLang); } catch (_) {}
    applyLangUI();
    renderChapterNav();
    renderLecture();
    renderPractice();
    renderMockList();
    if (state.view === "mistakes") renderMistakes();
  }

  /* ==================== LECTURE VIEW ==================== */
  function renderChapterNav() {
    const nav = document.getElementById("chapter-nav");
    nav.innerHTML = DATA.chapters
      .map((ch) => {
        const label = state.lang === "en" ? ch.shortEn : ch.short;
        return `
          <button type="button" class="ch-btn ${ch.id === state.activeChapter ? "is-active" : ""}" data-ch="${ch.id}" role="tab" aria-selected="${ch.id === state.activeChapter}">
            <span class="ch-num">C${ch.id}</span>
            <span>${escapeHtml(label)}</span>
          </button>`;
      })
      .join("");
  }

  function renderLecture() {
    const ch = DATA.chapters.find((c) => c.id === state.activeChapter) || DATA.chapters[0];
    if (!ch) return;
    const chCount = DATA.questions.filter((q) => q.ch === ch.id).length;
    const container = document.getElementById("lecture-content");

    const sourceNoteHtml = ch.sourceNote
      ? `<div class="source-note">${ch.sourceNote}</div>`
      : "";

    const enBriefHtml =
      ch.enSummary && (state.lang === "en" || state.lang === "bi")
        ? `<div class="en-brief-box">
             <h4>${state.lang === "en" ? "Key Exam Concepts (English)" : "Tóm tắt cốt lõi tiếng Anh (đọc nhanh trước khi thi)"}</h4>
             <ul>${ch.enSummary.map((item) => `<li>${item}</li>`).join("")}</ul>
           </div>`
        : "";

    const sectionsHtml = ch.sections
      .map((sec) => {
        const bullets = sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : "";
        const formulaHtml = sec.formula
          ? `<div class="formula-box">${escapeHtml(sec.formula)}</div>`
          : "";
        let tableHtml = "";
        if (sec.table) {
          const ths = sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
          const trs = sec.table.rows
            .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
            .join("");
          tableHtml = `<div class="table-wrap"><table class="compare-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        const exampleHtml = sec.example
          ? `<div class="example-box"><h4>${escapeHtml(sec.example.title)}</h4><p>${sec.example.problem}</p><div class="formula-box">${escapeHtml(sec.example.solution)}</div></div>`
          : "";

        const headingText =
          state.lang === "en" && sec.headingEn
            ? `${escapeHtml(sec.headingEn)} <span class="sec-en-tag">${escapeHtml(sec.heading)}</span>`
            : `${escapeHtml(sec.heading)}${sec.headingEn ? ` <span class="sec-en-tag">${escapeHtml(sec.headingEn)}</span>` : ""}`;

        return `<div class="lecture-sec"><h3>${headingText}</h3>${bullets}${formulaHtml}${tableHtml}${exampleHtml}</div>`;
      })
      .join("");

    const glossaryHtml = ch.glossary
      ? `<div class="glossary-box">
           <h3>${state.lang === "en" ? "Exam Terminology Glossary (EN ↔ VI)" : `Bảng Thuật Ngữ Chuẩn Đi Thi — Chương ${ch.id} (EN ↔ VI)`}</h3>
           <p class="glossary-sub">Ghi nhớ đúng từ khóa gốc trong đề thi tiếng Anh để không khoanh nhầm đáp án gần nghĩa.</p>
           <div class="table-wrap">
             <table class="compare-table">
               <thead><tr><th>Thuật ngữ tiếng Anh (Exam Term)</th><th>Nghĩa chuẩn tiếng Việt</th><th>Điểm cần nhớ / Tránh nhầm</th></tr></thead>
               <tbody>${ch.glossary.map((g) => `<tr><td>${escapeHtml(g[0])}</td><td>${escapeHtml(g[1])}</td><td>${escapeHtml(g[2])}</td></tr>`).join("")}</tbody>
             </table>
           </div>
         </div>`
      : "";

    const trapsHtml = `
      <div class="trap-box">
        <h4>${state.lang === "en" ? `Common Exam Traps — Chapter ${ch.id}` : `Cảnh báo Bẫy thi Chương ${ch.id}`}</h4>
        <ul>${ch.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>`;

    const ids = DATA.chapters.map((c) => c.id);
    const curIdx = ids.indexOf(ch.id);

    container.innerHTML = `
      <div class="lecture-head">
        <p class="section-tag">CHAPTER 0${ch.id} · ${escapeHtml(ch.source)}</p>
        <h1>${escapeHtml(state.lang === "en" ? ch.titleEn : ch.title)}</h1>
        <p class="lecture-en-sub">${escapeHtml(state.lang === "en" ? ch.title : ch.titleEn)}</p>
      </div>
      ${sourceNoteHtml}
      ${enBriefHtml}
      ${sectionsHtml}
      ${glossaryHtml}
      ${trapsHtml}
      <div class="lecture-footer">
        <button type="button" class="btn-ghost" id="lec-prev" ${curIdx <= 0 ? "disabled" : ""}>← Chương trước</button>
        <button type="button" class="btn-subtle" data-jump-practice="${ch.id}">Làm ${chCount} câu trắc nghiệm Chương ${ch.id} →</button>
        <button type="button" class="btn-primary" id="lec-next" ${curIdx >= ids.length - 1 ? "disabled" : ""}>Chương tiếp theo →</button>
      </div>`;
  }

  /* ==================== BILINGUAL QUESTION RENDERER ==================== */
  function diffLabel(d) {
    if (d === "easy") return { text: state.lang === "en" ? "Basic" : "Cơ bản", cls: "tag-diff-easy" };
    if (d === "medium") return { text: state.lang === "en" ? "Medium" : "Trung bình", cls: "tag-diff-medium" };
    return { text: state.lang === "en" ? "Exam Trap" : "Bẫy thi / Khó", cls: "tag-diff-hard" };
  }

  function renderPromptBlock(q) {
    if (state.lang === "en") {
      return `<div class="q-prompt-wrap"><p class="q-prompt-main">${escapeHtml(q.promptEn)}</p></div>`;
    }
    if (state.lang === "vi") {
      return `<div class="q-prompt-wrap"><p class="q-prompt-main">${escapeHtml(q.promptVi)}</p></div>`;
    }
    return `
      <div class="q-prompt-wrap">
        <p class="q-prompt-main">${escapeHtml(q.promptEn)}</p>
        <p class="q-prompt-sub">${escapeHtml(q.promptVi)}</p>
      </div>`;
  }

  function renderOptionText(enText, viText) {
    if (state.lang === "en") {
      return `<span class="opt-main">${escapeHtml(enText)}</span>`;
    }
    if (state.lang === "vi") {
      return `<span class="opt-main">${escapeHtml(viText)}</span>`;
    }
    if (enText.trim() === viText.trim()) {
      return `<span class="opt-main">${escapeHtml(enText)}</span>`;
    }
    return `<span class="opt-main">${escapeHtml(enText)}</span><span class="opt-sub">${escapeHtml(viText)}</span>`;
  }

  function renderQuestionCard(q, index, scope, instantCheck) {
    const saved = scope === "mock" ? state.mockAnswers[q.id] : state.practiceAnswers[q.id];
    const reveal = (scope === "mock" && state.mockSubmitted) || (instantCheck && saved !== undefined);
    const d = diffLabel(q.diff);

    const optsHtml = q.optionsEn
      .map((enOpt, idx) => {
        const viOpt = q.optionsVi[idx];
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
            <span class="opt-body">
              <span class="opt-main"><strong>${letter}.</strong> ${escapeHtml(state.lang === "vi" ? viOpt : enOpt)}</span>${state.lang === "bi" && enOpt.trim() !== viOpt.trim() ? `<span class="opt-sub">${escapeHtml(viOpt)}</span>` : ""}
            </span>
          </label>`;
      })
      .join("");

    const isOk = saved === q.answer;
    const expCls = reveal ? `explain-box is-visible ${isOk ? "is-ok" : "is-err"}` : "explain-box";
    const correctAnsDisplay = state.lang === "vi" ? q.optionsVi[q.answer] : q.optionsEn[q.answer];
    const kindText =
      q.kind === "calc"
        ? state.lang === "en" ? "Calculation / Circuit" : "Tính toán / Mạch"
        : state.lang === "en" ? "Theory & Terms" : "Lý thuyết";

    return `
      <article class="q-item">
        <div class="q-badges">
          <span class="tag-ch">${state.lang === "en" ? `Q${index + 1}` : `Câu ${index + 1}`} · Ch ${q.ch}</span>
          <span class="tag-kind">${kindText}</span>
          <span class="${d.cls}">${d.text}</span>
        </div>
        ${renderPromptBlock(q)}
        <div class="options-grid">${optsHtml}</div>
        <div class="${expCls}">
          <strong>${isOk ? (state.lang === "en" ? "Correct!" : "Chính xác!") : `${state.lang === "en" ? "Correct Answer" : "Đáp án đúng"}: ${String.fromCharCode(65 + q.answer)}. ${escapeHtml(correctAnsDisplay)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          ${q.terms ? `<div class="explain-terms">Keywords: ${escapeHtml(q.terms)}</div>` : ""}
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  /* ==================== PRACTICE VIEW ==================== */
  function renderChapterChips() {
    const wrap = document.getElementById("filter-chapter");
    const chips = [
      `<button type="button" class="chip ${state.filterChapter === "all" ? "is-active" : ""}" data-fch="all">Tất cả (${DATA.questions.length})</button>`,
      ...DATA.chapters.map(
        (c) => `<button type="button" class="chip ${String(state.filterChapter) === String(c.id) ? "is-active" : ""}" data-fch="${c.id}">Ch ${c.id}</button>`
      )
    ];
    wrap.innerHTML = chips.join("");
  }

  function getFilteredPractice() {
    return state.practiceOrder.filter((q) => {
      if (state.filterChapter !== "all" && String(q.ch) !== String(state.filterChapter)) return false;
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
      list.innerHTML = '<div class="empty-state"><h3>Không có câu hỏi khớp bộ lọc</h3><p>Thử chọn lại Chương, Dạng câu hoặc Độ khó khác.</p></div>';
      moreWrap.classList.add("is-hidden");
      return;
    }

    list.innerHTML = visible.map((q, i) => renderQuestionCard(q, i, "practice", true)).join("");
    moreWrap.classList.toggle("is-hidden", visible.length >= filtered.length);
  }

  /* ==================== MOCK EXAM (40 BALANCED QUESTIONS) ==================== */
  function generateMockExam() {
    clearInterval(state.mockInterval);
    state.mockRunning = false;
    state.mockSeconds = 45 * 60;
    state.mockAnswers = {};
    state.mockSubmitted = false;

    const picked = [];
    DATA.chapters.forEach((c) => {
      const qs = shuffle(DATA.questions.filter((q) => q.ch === c.id));
      picked.push(...qs.slice(0, 8));
    });
    state.mockQuestions = shuffle(picked);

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
      if (state.mockSeconds === 0) state.mockSeconds = 45 * 60;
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
    document.getElementById("mock-progress-fill").style.width = `${Math.round((answered / Math.max(1, state.mockQuestions.length)) * 100)}%`;
  }

  function gradeMockExam() {
    state.mockSubmitted = true;
    clearInterval(state.mockInterval);
    state.mockRunning = false;
    renderMockTimer();

    let correct = 0;
    const byCh = {};
    DATA.chapters.forEach((c) => { byCh[c.id] = [0, 0]; });

    state.mockQuestions.forEach((q) => {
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

    const score10 = (correct / Math.max(1, state.mockQuestions.length)) * 10;
    document.getElementById("mock-score-summary").classList.remove("is-hidden");
    document.getElementById("mock-score-total").textContent = `${score10.toFixed(2)} / 10`;
    document.getElementById("mock-score-note").textContent = `Đúng ${correct} / ${state.mockQuestions.length} câu. Các câu sai đã tự lưu vào Sổ câu sai.`;

    document.getElementById("mock-chapter-bars").innerHTML = Object.keys(byCh)
      .map((ch) => {
        const [ok, tot] = byCh[ch];
        const p = tot ? Math.round((ok / tot) * 100) : 0;
        return `
          <div class="unit-bar-row">
            <span>Ch ${ch}</span>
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
      const ids = DATA.chapters.map((c) => c.id);
      const curIdx = ids.indexOf(state.activeChapter);
      if (e.target.id === "lec-prev" && curIdx > 0) {
        state.activeChapter = ids[curIdx - 1];
        renderChapterNav();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.target.id === "lec-next" && curIdx < ids.length - 1) {
        state.activeChapter = ids[curIdx + 1];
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

    document.getElementById("reset-practice-btn").addEventListener("click", () => {
      state.practiceAnswers = {};
      savePractice();
      renderPractice();
    });

    document.getElementById("practice-load-more").addEventListener("click", () => {
      state.practiceLimit += PAGE_SIZE;
      renderPractice();
    });

    document.getElementById("practice-show-all").addEventListener("click", () => {
      state.practiceLimit = DATA.questions.length;
      renderPractice();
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
    renderChapterChips();
    generateMockExam();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
