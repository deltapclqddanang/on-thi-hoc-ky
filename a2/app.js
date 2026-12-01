/* ==========================================================================
   UDN A2.2 Exam Studio — Core Application Logic
   Timer, Web Speech API Listening, Auto-Grading, Drill, Mistake Notebook
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.EXAM_DATA;
  const DRILL_BANK = window.A2_DRILL_BANK || [];
  const STORAGE_KEY = "udn_a22_state_v1";
  const MISTAKES_KEY = "udn_a22_mistakes_v1";
  const THEME_KEY = "udn_a22_theme_v1";
  const SECTIONS = ["listening", "grammar", "reading", "writing"];
  const DRILL_PAGE_SIZE = 20;

  const state = {
    currentView: "exam",
    currentSection: "listening",
    submitted: false,
    answers: {},
    essayChoice: "essay_a",
    essays: { essay_a: "", essay_b: "" },
    playCounts: { L1: 0, L2: 0, L3: 0 },
    timerSeconds: 80 * 60,
    timerRunning: false,
    timerInterval: null,
    drillFilter: "all",
    drillSkill: "all",
    drillOrder: [],
    drillLimit: DRILL_PAGE_SIZE,
    drillAnswers: {},
    mistakes: new Set(),
    voices: []
  };

  /* -------------------- HELPERS -------------------- */
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/don't/g, "do not")
      .replace(/doesn't/g, "does not")
      .replace(/can't/g, "cannot")
      .replace(/won't/g, "will not")
      .replace(/isn't/g, "is not")
      .replace(/aren't/g, "are not")
      .replace(/there's/g, "there is")
      .replace(/what's/g, "what is")
      .replace(/[.,?!;:"()]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isGapCorrect(userVal, acceptedList) {
    const norm = normalizeText(userVal);
    if (!norm) return false;
    return acceptedList.some((acc) => normalizeText(acc) === norm);
  }

  function countWords(text) {
    const clean = (text || "").trim();
    if (!clean) return 0;
    return clean.split(/\s+/).length;
  }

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

  function getAllMcqQuestions() {
    const list = [];
    DATA.listening.forEach((p) => {
      if (p.type !== "gap") p.questions.forEach((q) => list.push(q));
    });
    DATA.grammar.forEach((q) => list.push(q));
    DATA.reading.forEach((p) => {
      if (p.type !== "gap") p.questions.forEach((q) => list.push(q));
    });
    DRILL_BANK.forEach((q) => list.push(q));
    return list;
  }

  function getAllGradableQuestions() {
    const list = [];
    DATA.listening.forEach((p) => p.questions.forEach((q) => list.push({ ...q, section: "listening", qType: p.type })));
    DATA.grammar.forEach((q) => list.push({ ...q, section: "grammar", qType: "mcq" }));
    DATA.reading.forEach((p) => p.questions.forEach((q) => list.push({ ...q, section: "reading", qType: p.type })));
    DATA.writingPart1.forEach((q) => list.push({ ...q, section: "writing", qType: "gap" }));
    return list;
  }

  /* -------------------- PERSISTENCE -------------------- */
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved) {
        state.answers = saved.answers || {};
        state.essays = saved.essays || { essay_a: "", essay_b: "" };
        state.essayChoice = saved.essayChoice || "essay_a";
      }
      const savedMistakes = JSON.parse(localStorage.getItem(MISTAKES_KEY) || "[]");
      state.mistakes = new Set(savedMistakes);

      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers,
          essays: state.essays,
          essayChoice: state.essayChoice
        })
      );
      localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes]));
    } catch (_) {}
  }

  /* -------------------- TIMER -------------------- */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimer() {
    const display = document.getElementById("timer-display");
    const pill = document.getElementById("timer-pill");
    display.textContent = formatTime(state.timerSeconds);
    pill.classList.toggle("is-warning", state.timerSeconds > 0 && state.timerSeconds <= 600);
    pill.classList.toggle("is-expired", state.timerSeconds === 0);

    const icon = document.getElementById("timer-icon-play");
    if (state.timerRunning) {
      icon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
    } else {
      icon.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
    }
  }

  function toggleTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
    } else {
      if (state.timerSeconds === 0) state.timerSeconds = 80 * 60;
      state.timerRunning = true;
      state.timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds -= 1;
          renderTimer();
          if (state.timerSeconds === 0) {
            clearInterval(state.timerInterval);
            state.timerRunning = false;
            renderTimer();
          }
        }
      }, 1000);
    }
    renderTimer();
  }

  function resetTimer() {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    state.timerSeconds = 80 * 60;
    renderTimer();
  }

  /* -------------------- WEB SPEECH API (LISTENING) -------------------- */
  function initVoices() {
    const select = document.getElementById("tts-voice-select");
    if (!("speechSynthesis" in window)) {
      select.innerHTML = '<option value="">Trình duyệt không hỗ trợ TTS</option>';
      return;
    }
    function populate() {
      const all = window.speechSynthesis.getVoices();
      const enVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      state.voices = enVoices.length ? enVoices : all;
      if (!state.voices.length) {
        select.innerHTML = '<option value="">Giọng mặc định hệ thống</option>';
        return;
      }
      select.innerHTML = state.voices
        .map((v, idx) => `<option value="${idx}">${escapeHtml(v.name)} (${v.lang})</option>`)
        .join("");
      const ukIdx = state.voices.findIndex((v) => /en-gb|british|uk/i.test(v.lang + " " + v.name));
      if (ukIdx >= 0) select.value = String(ukIdx);
    }
    populate();
    window.speechSynthesis.onvoiceschanged = populate;
  }

  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    document.querySelectorAll(".audio-status").forEach((el) => {
      if (el.dataset.playing === "true") {
        el.dataset.playing = "false";
        el.textContent = "Đã dừng phát.";
      }
    });
  }

  function playListeningPart(partId, scriptText) {
    const strict = document.getElementById("strict-listening-toggle").checked;
    const statusEl = document.getElementById(`audio-status-${partId}`);

    if (strict && !state.submitted && state.playCounts[partId] >= 2) {
      statusEl.textContent = "Đã hết 2 lượt nghe chuẩn phòng thi (tắt giới hạn ở cột trái nếu muốn nghe thêm).";
      return;
    }
    if (!("speechSynthesis" in window)) {
      statusEl.textContent = "Trình duyệt không hỗ trợ phát giọng nói. Hãy nộp bài hoặc bấm hiện Transcript.";
      return;
    }

    stopAudio();
    state.playCounts[partId] = (state.playCounts[partId] || 0) + 1;
    const countEl = document.getElementById(`play-count-${partId}`);
    if (countEl) countEl.textContent = `Lượt nghe: ${state.playCounts[partId]}${strict && !state.submitted ? "/2" : ""}`;

    const utter = new SpeechSynthesisUtterance(scriptText);
    const voiceIdx = parseInt(document.getElementById("tts-voice-select").value, 10);
    if (!isNaN(voiceIdx) && state.voices[voiceIdx]) {
      utter.voice = state.voices[voiceIdx];
      utter.lang = state.voices[voiceIdx].lang;
    } else {
      utter.lang = "en-GB";
    }
    utter.rate = parseFloat(document.getElementById("tts-rate-select").value) || 0.95;

    statusEl.dataset.playing = "true";
    statusEl.textContent = "Đang đọc bài nghe...";

    utter.onend = () => {
      statusEl.dataset.playing = "false";
      statusEl.textContent = "Đã đọc xong đoạn nghe.";
    };
    utter.onerror = () => {
      statusEl.dataset.playing = "false";
      statusEl.textContent = "Không thể phát giọng nói trên trình duyệt này.";
    };
    window.speechSynthesis.speak(utter);
  }

  /* -------------------- RENDERING EXAM SECTIONS -------------------- */
  function renderMcqItem(q, scopePrefix, instantCheck) {
    const inputName = `${scopePrefix}_${q.id}`;
    const savedVal = scopePrefix === "exam" ? state.answers[q.id] : state.drillAnswers[q.id];

    const optsHtml = q.options
      .map((opt, idx) => {
        const letter = q.options.length === 2 ? "" : `${String.fromCharCode(65 + idx)}. `;
        const checked = savedVal === idx ? "checked" : "";
        let cls = "opt-label";
        if (savedVal === idx) cls += " is-selected";
        if ((scopePrefix === "exam" && state.submitted) || (instantCheck && savedVal !== undefined)) {
          if (idx === q.answer) cls += " is-correct";
          else if (savedVal === idx && idx !== q.answer) cls += " is-wrong";
        }
        return `
          <label class="${cls}">
            <input type="radio" name="${inputName}" value="${idx}" ${checked} data-qid="${q.id}" data-scope="${scopePrefix}" />
            <span>${letter}${escapeHtml(opt)}</span>
          </label>`;
      })
      .join("");

    const showExplain = (scopePrefix === "exam" && state.submitted) || (instantCheck && savedVal !== undefined);
    const isCorrect = savedVal === q.answer;
    const explainCls = showExplain ? `explain-box is-visible ${isCorrect ? "is-ok" : "is-err"}` : "explain-box";

    return `
      <article class="q-item" data-qid="${q.id}">
        <div class="q-top">
          <div class="q-badges">
            <span class="q-unit">Unit ${q.unit}</span>
            ${q.trap ? '<span class="q-trap-badge">Bẫy sâu</span>' : ""}
          </div>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <div class="options-grid">${optsHtml}</div>
        <div class="${explainCls}" id="exp-${scopePrefix}-${q.id}">
          <strong>${isCorrect ? "Chính xác!" : `Đáp án đúng: ${q.options.length === 2 ? q.options[q.answer] : String.fromCharCode(65 + q.answer) + ". " + q.options[q.answer]}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  function renderGapItem(q) {
    const val = state.answers[q.id] || "";
    const ok = state.submitted ? isGapCorrect(val, q.accepted) : false;
    const inputCls = state.submitted ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
    const explainCls = state.submitted ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";

    return `
      <article class="q-item" data-qid="${q.id}">
        <div class="q-top">
          <div class="q-badges">
            <span class="q-unit">Unit ${q.unit}</span>
            ${q.trap ? '<span class="q-trap-badge">Bẫy sâu</span>' : ""}
          </div>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <div class="gap-row">
          <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Nhập đáp án..." data-gap-qid="${q.id}" aria-label="${escapeHtml(q.prompt)}" />
        </div>
        <div class="${explainCls}">
          <strong>${ok ? "Chính xác!" : `Đáp án chấp nhận: ${escapeHtml(q.displayAnswer)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  function renderListening() {
    const container = document.getElementById("listening-container");
    const strict = document.getElementById("strict-listening-toggle").checked;

    container.innerHTML = DATA.listening
      .map((part) => {
        const qsHtml = part.questions
          .map((q) => (part.type === "gap" ? renderGapItem(q) : renderMcqItem(q, "exam", false)))
          .join("");
        const countText = `Lượt nghe: ${state.playCounts[part.id] || 0}${strict && !state.submitted ? "/2" : ""}`;
        return `
          <div class="part-block">
            <div class="part-header">
              <h3>${escapeHtml(part.title)}</h3>
              <span class="part-rule">${escapeHtml(part.rule)}</span>
            </div>
            <div class="audio-bar">
              <div class="audio-left">
                <button type="button" class="btn-primary" data-play-part="${part.id}">▶ Phát bài nghe</button>
                <button type="button" class="btn-subtle" data-stop-audio>■ Dừng</button>
                <span class="mono" id="play-count-${part.id}" style="font-size:0.8rem;color:var(--ink-muted)">${countText}</span>
              </div>
              <div class="audio-left">
                <span class="audio-status" id="audio-status-${part.id}">Sẵn sàng phát</span>
                <button type="button" class="btn-subtle" data-toggle-transcript="${part.id}">
                  ${state.submitted ? "Hiện / Ẩn Transcript" : "Transcript (khóa khi chưa nộp)"}
                </button>
              </div>
            </div>
            <div class="transcript-box is-hidden" id="transcript-${part.id}">
              <strong>Lời thoại (Transcript):</strong>
              <p>${escapeHtml(part.script)}</p>
            </div>
            <div class="question-list">${qsHtml}</div>
          </div>`;
      })
      .join("");
  }

  function renderGrammar() {
    const container = document.getElementById("grammar-container");
    container.innerHTML = DATA.grammar.map((q) => renderMcqItem(q, "exam", false)).join("");
  }

  function renderReading() {
    const container = document.getElementById("reading-container");
    container.innerHTML = DATA.reading
      .map((part) => {
        const paras = part.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const qsHtml = part.questions
          .map((q) => (part.type === "gap" ? renderGapItem(q) : renderMcqItem(q, "exam", false)))
          .join("");
        return `
          <div class="part-block">
            <div class="part-header">
              <h3>${escapeHtml(part.title)}</h3>
              <span class="part-rule">${escapeHtml(part.rule)}</span>
            </div>
            <div class="reading-passage">
              <h4>${escapeHtml(part.passageTitle)}</h4>
              ${paras}
            </div>
            <div class="question-list">${qsHtml}</div>
          </div>`;
      })
      .join("");
  }

  function renderWriting() {
    const container = document.getElementById("writing-container");

    const p1Html = DATA.writingPart1
      .map((q, idx) => {
        const val = state.answers[q.id] || "";
        const ok = state.submitted ? isGapCorrect(val, q.accepted) : false;
        const inputCls = state.submitted ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
        const explainCls = state.submitted ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
        return `
          <article class="q-item">
            <div class="q-top">
              <div class="q-badges">
                <span class="q-num">Câu ${49 + idx}</span>
                <span class="q-unit">Unit ${q.unit}</span>
                <span class="q-trap-badge">${escapeHtml(q.kind)}</span>
              </div>
            </div>
            <div class="cue-box">${escapeHtml(q.cue).replace(/\n/g, "<br>")}</div>
            <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Viết câu hoàn chỉnh vào đây..." data-gap-qid="${q.id}" aria-label="Câu viết ${49 + idx}" />
            <div class="${explainCls}">
              <strong>${ok ? "Chính xác!" : `Đáp án chuẩn: ${escapeHtml(q.displayAnswer)}`}</strong>
              <div>${escapeHtml(q.explain)}</div>
              <span class="explain-ref">${escapeHtml(q.ref)}</span>
            </div>
          </article>`;
      })
      .join("");

    const activePrompt = DATA.writingPart2.find((p) => p.id === state.essayChoice) || DATA.writingPart2[0];
    const essayText = state.essays[activePrompt.id] || "";
    const wc = countWords(essayText);

    const tabsHtml = DATA.writingPart2
      .map(
        (p) =>
          `<button type="button" class="chip ${p.id === activePrompt.id ? "is-active" : ""}" data-essay-tab="${p.id}">${escapeHtml(p.title)}</button>`
      )
      .join("");

    const rubricHtml = activePrompt.rubric
      .map((r) => {
        const met = r.check(essayText, wc);
        return `<div class="rubric-item ${met ? "is-met" : ""}" data-rubric-id="${r.id}">${met ? "✓" : "○"} ${escapeHtml(r.label)}</div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="part-block">
        <div class="part-header">
          <h3>Part 1: Hoàn thành câu &amp; Viết lại câu (8 câu · 1.0 điểm)</h3>
          <span class="part-rule">Chấm tự động linh hoạt cả dạng viết tắt (don't / do not)</span>
        </div>
        <div class="question-list">${p1Html}</div>
      </div>

      <div class="part-block">
        <div class="part-header">
          <h3>Part 2: Viết Email / Blog Review (Chọn 1 trong 2 đề · Tối thiểu 80 từ · 1.5 điểm)</h3>
          <span class="part-rule">Tự động quét cấu trúc ăn điểm A2.2</span>
        </div>
        <div class="prompt-tabs">${tabsHtml}</div>
        <div class="essay-prompt-box"><strong>Yêu cầu đề bài:</strong> ${escapeHtml(activePrompt.instruction)}</div>
        <textarea class="essay-area" id="essay-textarea" placeholder="Bắt đầu viết bài tiếng Anh của bạn tại đây (tối thiểu 80 từ)...">${escapeHtml(essayText)}</textarea>
        <div class="essay-toolbar">
          <span class="word-counter ${wc >= 80 ? "is-ok" : ""}" id="essay-word-counter">Số từ: ${wc} / 80+</span>
          <button type="button" class="btn-subtle" id="toggle-sample-btn">Xem / Ẩn Bài mẫu Band 9.5–10</button>
        </div>
        <div class="rubric-list" id="essay-rubric">${rubricHtml}</div>
        <div class="sample-box is-hidden" id="essay-sample-box">
          <strong>Bài mẫu tham khảo (Band 9.5–10):</strong>
          <p style="white-space:pre-line;margin:8px 0">${escapeHtml(activePrompt.sample)}</p>
          <div style="color:var(--ink-secondary);font-size:0.85rem;border-top:1px solid var(--border-subtle);padding-top:10px;margin-top:10px">
            <strong>Phân tích cấu trúc ăn điểm:</strong> ${escapeHtml(activePrompt.sampleNotes)}
          </div>
        </div>
      </div>`;
  }

  /* -------------------- PROGRESS & SCORING -------------------- */
  function updateProgress() {
    const all = getAllGradableQuestions();
    const bySec = { listening: [0, 15], grammar: [0, 18], reading: [0, 15], writing: [0, 8] };
    let totalAnswered = 0;

    all.forEach((q) => {
      const val = state.answers[q.id];
      const answered = q.qType === "gap" ? Boolean((val || "").trim()) : val !== undefined;
      if (answered) {
        totalAnswered += 1;
        bySec[q.section][0] += 1;
      }
    });

    document.getElementById("progress-text").textContent = `${totalAnswered} / ${all.length}`;
    const pct = Math.round((totalAnswered / all.length) * 100);
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-bar-wrap").setAttribute("aria-valuenow", String(totalAnswered));

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(`sec-count-${sec}`);
      if (el) el.textContent = `${bySec[sec][0]}/${bySec[sec][1]}`;
    });

    document.getElementById("mistake-count").textContent = String(state.mistakes.size);
  }

  function gradeExam() {
    state.submitted = true;
    stopAudio();

    const all = getAllGradableQuestions();
    const secScore = { listening: [0, 15], grammar: [0, 18], reading: [0, 15], writing: [0, 8] };
    const unitStats = { 7: [0, 0], 8: [0, 0], 9: [0, 0], 10: [0, 0], 11: [0, 0], 12: [0, 0] };

    all.forEach((q) => {
      const val = state.answers[q.id];
      const correct = q.qType === "gap" ? isGapCorrect(val, q.accepted) : val === q.answer;
      unitStats[q.unit][1] += 1;
      if (correct) {
        secScore[q.section][0] += 1;
        unitStats[q.unit][0] += 1;
      } else if (q.qType !== "gap") {
        state.mistakes.add(q.id);
      }
    });

    // UDN 10-point weighted calculation:
    // Listening: 2.5, Grammar: 2.5, Reading: 2.5, Writing P1: 1.0, Writing P2 rubric estimate: 1.5
    const activePrompt = DATA.writingPart2.find((p) => p.id === state.essayChoice) || DATA.writingPart2[0];
    const essayText = state.essays[activePrompt.id] || "";
    const wc = countWords(essayText);
    const rubricMet = activePrompt.rubric.filter((r) => r.check(essayText, wc)).length;
    const essayPoints = (rubricMet / activePrompt.rubric.length) * 1.5;

    const totalScore =
      (secScore.listening[0] / 15) * 2.5 +
      (secScore.grammar[0] / 18) * 2.5 +
      (secScore.reading[0] / 15) * 2.5 +
      (secScore.writing[0] / 8) * 1.0 +
      essayPoints;

    saveState();
    renderAllExamSections();
    updateProgress();

    const summary = document.getElementById("score-summary");
    summary.classList.remove("is-hidden");
    document.getElementById("score-total").textContent = `${totalScore.toFixed(2)} / 10`;
    document.getElementById("score-note").textContent =
      `Listening ${secScore.listening[0]}/15 · Grammar ${secScore.grammar[0]}/18 · Reading ${secScore.reading[0]}/15 · Writing P1 ${secScore.writing[0]}/8 · Essay rubric ${rubricMet}/${activePrompt.rubric.length}.`;

    const breakdown = document.getElementById("unit-breakdown");
    breakdown.innerHTML = [7, 8, 9, 10, 11, 12]
      .map((u) => {
        const [ok, tot] = unitStats[u];
        const p = tot ? Math.round((ok / tot) * 100) : 0;
        return `
          <div class="unit-bar-row">
            <span>Unit ${u}</span>
            <div class="unit-bar-track"><div class="unit-bar-fill" style="width:${p}%"></div></div>
            <span class="mono" style="text-align:right">${ok}/${tot}</span>
          </div>`;
      })
      .join("");
  }

  /* -------------------- DRILL (120 QUESTIONS + PAGINATION), MISTAKES, GUIDE -------------------- */
  function renderDrill() {
    const container = document.getElementById("drill-container");
    const moreWrap = document.getElementById("drill-more-wrap");
    const filtered = state.drillOrder.filter((q) => {
      if (state.drillFilter === "hard" && !q.trap) return false;
      if (state.drillFilter !== "all" && state.drillFilter !== "hard" && String(q.unit) !== String(state.drillFilter)) return false;
      if (state.drillSkill !== "all" && q.skill !== state.drillSkill) return false;
      return true;
    });

    const visible = filtered.slice(0, state.drillLimit);
    const statsEl = document.getElementById("drill-stats");
    if (statsEl) {
      statsEl.textContent =
        visible.length < filtered.length
          ? `Hiện ${visible.length} / ${filtered.length} câu (tổng ${DRILL_BANK.length})`
          : `Đang hiển thị: ${filtered.length} / ${DRILL_BANK.length} câu`;
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="empty-state"><h3>Không có câu hỏi khớp bộ lọc</h3><p>Hãy chọn Unit hoặc dạng bài khác.</p></div>';
      if (moreWrap) moreWrap.classList.add("is-hidden");
      return;
    }

    container.innerHTML = `<div class="drill-surface">${visible
      .map((q) => renderMcqItem(q, "drill", true))
      .join("")}</div>`;
    if (moreWrap) moreWrap.classList.toggle("is-hidden", visible.length >= filtered.length);
  }

  function renderMistakes() {
    const container = document.getElementById("mistakes-container");
    const allMcq = getAllMcqQuestions();
    const list = allMcq.filter((q) => state.mistakes.has(q.id));

    if (!list.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Sổ câu sai đang trống</h3>
          <p>Bạn chưa có câu trắc nghiệm nào bị sai. Hãy làm đề thi thử hoặc luyện bẫy Unit để hệ thống tự ghi nhận các lỗ hổng cần ôn lại.</p>
        </div>`;
      return;
    }

    container.innerHTML = `<div class="drill-surface">${list
      .map((q) => renderMcqItem(q, "mistake", true))
      .join("")}</div>`;
  }

  function renderGuide() {
    const container = document.getElementById("guide-container");
    container.innerHTML = DATA.guideUnits
      .map(
        (u) => `
        <article class="guide-unit">
          <div class="guide-unit-head">
            <h2>${escapeHtml(u.title)}</h2>
            <span class="q-unit">Unit ${u.unit}</span>
          </div>
          <div class="guide-cols">
            <div class="guide-col">
              <h3>Ngữ pháp trọng tâm</h3>
              <ul>${u.grammar.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
            <div class="guide-col">
              <h3>Từ vựng, Collocations &amp; Real life</h3>
              <ul>${u.vocab.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="trap-callout"><strong>Cảnh báo bẫy thi:</strong> ${u.trap}</div>
        </article>`
      )
      .join("");
  }

  function renderAllExamSections() {
    renderListening();
    renderGrammar();
    renderReading();
    renderWriting();
  }

  /* -------------------- NAVIGATION -------------------- */
  function switchView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === `view-${viewName}`);
    });
    if (viewName === "drill") renderDrill();
    if (viewName === "mistakes") renderMistakes();
  }

  function switchSection(secName) {
    state.currentSection = secName;
    document.querySelectorAll(".step-btn").forEach((b) => {
      const active = b.dataset.section === secName;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".exam-section").forEach((s) => {
      s.classList.toggle("is-active", s.id === `section-${secName}`);
    });
    const idx = SECTIONS.indexOf(secName);
    document.getElementById("prev-section-btn").disabled = idx === 0;
    document.getElementById("next-section-btn").disabled = idx === SECTIONS.length - 1;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------- EVENT DELEGATION -------------------- */
  function bindEvents() {
    // Top nav views
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Section tabs
    document.querySelectorAll(".step-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.dataset.section));
    });

    document.getElementById("prev-section-btn").addEventListener("click", () => {
      const i = SECTIONS.indexOf(state.currentSection);
      if (i > 0) switchSection(SECTIONS[i - 1]);
    });

    document.getElementById("next-section-btn").addEventListener("click", () => {
      const i = SECTIONS.indexOf(state.currentSection);
      if (i < SECTIONS.length - 1) switchSection(SECTIONS[i + 1]);
    });

    // Timer & Theme
    document.getElementById("timer-toggle").addEventListener("click", toggleTimer);
    document.getElementById("timer-reset").addEventListener("click", resetTimer);
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
    });

    // Submit & Reset Exam
    document.getElementById("submit-exam-btn").addEventListener("click", gradeExam);
    document.getElementById("reset-exam-btn").addEventListener("click", () => {
      state.submitted = false;
      state.answers = {};
      state.playCounts = { L1: 0, L2: 0, L3: 0 };
      document.getElementById("score-summary").classList.add("is-hidden");
      saveState();
      renderAllExamSections();
      updateProgress();
      resetTimer();
    });

    document.getElementById("strict-listening-toggle").addEventListener("change", renderListening);

    // Drill filters, skill filters, shuffle & pagination
    document.querySelectorAll('.filter-bar [data-unit]').forEach((chip) => {
      chip.addEventListener("click", () => {
        state.drillFilter = chip.dataset.unit;
        state.drillLimit = DRILL_PAGE_SIZE;
        document.querySelectorAll('.filter-bar [data-unit]').forEach((c) => c.classList.toggle("is-active", c === chip));
        renderDrill();
      });
    });

    document.querySelectorAll('#skill-filter-bar [data-skill]').forEach((chip) => {
      chip.addEventListener("click", () => {
        state.drillSkill = chip.dataset.skill;
        state.drillLimit = DRILL_PAGE_SIZE;
        document.querySelectorAll('#skill-filter-bar [data-skill]').forEach((c) => c.classList.toggle("is-active", c === chip));
        renderDrill();
      });
    });

    const shuffleBtn = document.getElementById("shuffle-drill-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        state.drillOrder = shuffle(DRILL_BANK);
        state.drillLimit = DRILL_PAGE_SIZE;
        renderDrill();
      });
    }

    const loadMoreBtn = document.getElementById("drill-load-more");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.drillLimit += DRILL_PAGE_SIZE;
        renderDrill();
      });
    }

    const showAllBtn = document.getElementById("drill-show-all");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        state.drillLimit = DRILL_BANK.length;
        renderDrill();
      });
    }

    const fab = document.getElementById("fab-top");
    if (fab) {
      window.addEventListener("scroll", () => {
        fab.classList.toggle("is-hidden", window.scrollY < 360);
      }, { passive: true });
      fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    document.getElementById("clear-mistakes-btn").addEventListener("click", () => {
      state.mistakes.clear();
      saveState();
      updateProgress();
      renderMistakes();
    });

    // Delegated clicks & inputs inside main
    document.getElementById("main-content").addEventListener("change", (e) => {
      const radio = e.target.closest('input[type="radio"]');
      if (radio) {
        const qid = radio.dataset.qid;
        const scope = radio.dataset.scope;
        const val = parseInt(radio.value, 10);

        if (scope === "exam") {
          state.answers[qid] = val;
          saveState();
          // Update selected visual
          const grid = radio.closest(".options-grid");
          if (grid) {
            grid.querySelectorAll(".opt-label").forEach((l) => l.classList.remove("is-selected"));
            radio.closest(".opt-label").classList.add("is-selected");
          }
          updateProgress();
        } else {
          state.drillAnswers[qid] = val;
          const qObj = getAllMcqQuestions().find((x) => x.id === qid);
          if (qObj) {
            if (val === qObj.answer) {
              if (scope === "mistake") state.mistakes.delete(qid);
            } else {
              state.mistakes.add(qid);
            }
            saveState();
            updateProgress();
            if (scope === "drill") renderDrill();
            if (scope === "mistake") renderMistakes();
          }
        }
      }
    });

    document.getElementById("main-content").addEventListener("input", (e) => {
      const gapInput = e.target.closest("input[data-gap-qid]");
      if (gapInput) {
        state.answers[gapInput.dataset.gapQid] = gapInput.value;
        saveState();
        updateProgress();
        return;
      }

      if (e.target.id === "essay-textarea") {
        const text = e.target.value;
        state.essays[state.essayChoice] = text;
        saveState();
        const wc = countWords(text);
        const counter = document.getElementById("essay-word-counter");
        counter.textContent = `Số từ: ${wc} / 80+`;
        counter.classList.toggle("is-ok", wc >= 80);

        const activePrompt = DATA.writingPart2.find((p) => p.id === state.essayChoice);
        if (activePrompt) {
          activePrompt.rubric.forEach((r) => {
            const el = document.querySelector(`[data-rubric-id="${r.id}"]`);
            if (el) {
              const met = r.check(text, wc);
              el.classList.toggle("is-met", met);
              el.textContent = `${met ? "✓" : "○"} ${r.label}`;
            }
          });
        }
      }
    });

    document.getElementById("main-content").addEventListener("click", (e) => {
      const playBtn = e.target.closest("[data-play-part]");
      if (playBtn) {
        const pid = playBtn.dataset.playPart;
        const part = DATA.listening.find((p) => p.id === pid);
        if (part) playListeningPart(pid, part.script);
        return;
      }

      if (e.target.closest("[data-stop-audio]")) {
        stopAudio();
        return;
      }

      const transBtn = e.target.closest("[data-toggle-transcript]");
      if (transBtn) {
        const pid = transBtn.dataset.toggleTranscript;
        const strict = document.getElementById("strict-listening-toggle").checked;
        if (strict && !state.submitted) {
          const st = document.getElementById(`audio-status-${pid}`);
          if (st) st.textContent = "Transcript sẽ mở sau khi nộp bài (hoặc tắt giới hạn phòng thi ở cột trái).";
          return;
        }
        const box = document.getElementById(`transcript-${pid}`);
        if (box) box.classList.toggle("is-hidden");
        return;
      }

      const essayTab = e.target.closest("[data-essay-tab]");
      if (essayTab) {
        state.essayChoice = essayTab.dataset.essayTab;
        saveState();
        renderWriting();
        return;
      }

      if (e.target.id === "toggle-sample-btn") {
        const box = document.getElementById("essay-sample-box");
        if (box) box.classList.toggle("is-hidden");
      }
    });
  }

  /* -------------------- BOOT -------------------- */
  function init() {
    state.drillOrder = DRILL_BANK.slice();
    loadState();
    initVoices();
    renderTimer();
    renderAllExamSections();
    renderGuide();
    updateProgress();
    bindEvents();
    switchSection("listening");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
