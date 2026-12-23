/* ==========================================================================
   UDN A2.2 Exam Studio — Core Application Logic (Ma trận 65 phút · 3 Đề)
   Timer 65m, Web Speech API Listening (MCQ/Gap/TF/Matching), Instant Check,
   Exact 10-pt Weighted Grading (1.5 + 6.0 + 1.0 + 1.5), 120 Drill & Mistake Bank
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.EXAM_DATA;
  const DRILL_BANK = window.A2_DRILL_BANK || [];
  const STORAGE_KEY = "udn_a22_state_v3";
  const MISTAKES_KEY = "udn_a22_mistakes_v3";
  const THEME_KEY = "udn_a22_theme_v1";
  const SECTIONS = ["listening", "grammar", "reading", "writing"];
  const DRILL_PAGE_SIZE = 20;
  const EXAM_SECONDS = 65 * 60;
  const AUDIO_VER = "20261223-17";

  const audioPlayer = {
    el: null,
    partId: null,
    freeMode: false
  };

  const state = {
    currentView: "guide",
    currentSection: "listening",
    activeTheoryId: "overview",
    ivFilter: "all",
    ivSearch: "",
    ivMask: false,
    ivRevealed: {},
    activeExamId: (DATA.exams && DATA.exams[0] && DATA.exams[0].id) || "exam1",
    instantCheck: true,
    submittedByExam: {},
    checkedGaps: {},
    answers: {},
    essayChoice: (DATA.writingPart2 && DATA.writingPart2[0] && DATA.writingPart2[0].id) || "essay_dest",
    essays: {},
    playCounts: {},
    timerSeconds: EXAM_SECONDS,
    timerRunning: false,
    timerInterval: null,
    drillFilter: "all",
    drillSkill: "all",
    drillOrder: [],
    drillLimit: DRILL_PAGE_SIZE,
    drillAnswers: {},
    activePart: "g1",
    w1FormatFilter: "all",
    partAnswers: {},
    partCheckedGaps: {},
    partPlayCounts: {},
    mistakes: new Set(),
    voices: []
  };

  function getVocabGrammarPool() {
    const extra = [];
    (DATA.exams || []).forEach((ex) => {
      (ex.grammar || []).forEach((q) => {
        extra.push({ ...q, skill: q.skill || "grammar" });
      });
    });
    return DRILL_BANK.concat(extra);
  }

  function getWritingPart1Pool() {
    const list = [];
    (DATA.exams || []).forEach((ex) => {
      if (ex.writingPart1Type === "mcq") return;
      (ex.writingPart1 || []).forEach((q) => list.push({ ...q, format: q.format || "transformation" }));
    });
    (DATA.writingExtra || []).forEach((q) => list.push(q));
    return list;
  }

  function getActiveExamEssayPrompt() {
    const ex = getActiveExam();
    if (ex && ex.writingPart2) return ex.writingPart2;
    return DATA.writingPart2.find((p) => p.id === state.essayChoice) || DATA.writingPart2[0];
  }

  function getActiveExam() {
    return (DATA.exams || []).find((e) => e.id === state.activeExamId) || DATA.exams[0];
  }

  function isExamSubmitted() {
    return Boolean(state.submittedByExam[state.activeExamId]);
  }

  /* -------------------- HELPERS -------------------- */
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[’‘\u0060]/g, "'")
      .replace(/don't/g, "do not")
      .replace(/doesn't/g, "does not")
      .replace(/didn't/g, "did not")
      .replace(/can't/g, "cannot")
      .replace(/won't/g, "will not")
      .replace(/isn't/g, "is not")
      .replace(/aren't/g, "are not")
      .replace(/there's/g, "there is")
      .replace(/what's/g, "what is")
      .replace(/i'm/g, "i am")
      .replace(/it's/g, "it is")
      .replace(/[.,?!;:"()]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isGapCorrect(userVal, acceptedList) {
    const norm = normalizeText(userVal);
    if (!norm) return false;
    return (acceptedList || []).some((acc) => normalizeText(acc) === norm);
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
    (DATA.exams || []).forEach((ex) => {
      ex.listening.forEach((p) => {
        if (p.type === "mcq" || p.type === "tf") p.questions.forEach((q) => list.push(q));
      });
      ex.grammar.forEach((q) => list.push(q));
      ex.reading.forEach((p) => {
        if (p.type === "mcq" || p.type === "tf") p.questions.forEach((q) => list.push(q));
      });
      if (ex.writingPart1Type === "mcq") {
        (ex.writingPart1 || []).forEach((q) => list.push(q));
      }
    });
    DRILL_BANK.forEach((q) => list.push(q));
    return list;
  }

  function getActiveGradableQuestions() {
    const ex = getActiveExam();
    const list = [];
    if (!ex) return list;
    ex.listening.forEach((p) => p.questions.forEach((q) => list.push({ ...q, section: "listening", qType: p.type })));
    ex.grammar.forEach((q) => list.push({ ...q, section: "grammar", qType: "mcq" }));
    ex.reading.forEach((p) => p.questions.forEach((q) => list.push({ ...q, section: "reading", qType: p.type })));
    const wType = ex.writingPart1Type === "mcq" ? "mcq" : "gap";
    ex.writingPart1.forEach((q) => list.push({ ...q, section: "writing", qType: wType }));
    return list;
  }

  /* -------------------- PERSISTENCE -------------------- */
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved) {
        state.answers = saved.answers || {};
        state.checkedGaps = saved.checkedGaps || {};
        state.submittedByExam = saved.submittedByExam || {};
        state.drillAnswers = saved.drillAnswers || {};
        state.partAnswers = saved.partAnswers || {};
        state.partCheckedGaps = saved.partCheckedGaps || {};
        state.essays = saved.essays || {};
        if (saved.essayChoice && (DATA.writingPart2 || []).some((w) => w.id === saved.essayChoice)) {
          state.essayChoice = saved.essayChoice;
        }
        if (saved.activeExamId && (DATA.exams || []).some((e) => e.id === saved.activeExamId)) {
          state.activeExamId = saved.activeExamId;
        }
        if (typeof saved.instantCheck === "boolean") {
          state.instantCheck = saved.instantCheck;
        }
        if (["guide", "drill", "exam", "mistakes"].includes(saved.currentView)) {
          state.currentView = saved.currentView;
        }
        if (SECTIONS.includes(saved.currentSection)) {
          state.currentSection = saved.currentSection;
        }
        if (["l1", "l2", "l3", "g1", "r2", "r3", "r4", "w1", "w2"].includes(saved.activePart)) {
          state.activePart = saved.activePart;
        }
        if (
          saved.activeTheoryId === "irregulars" ||
          (DATA.theoryLessons || []).some((l) => l.id === saved.activeTheoryId)
        ) {
          state.activeTheoryId = saved.activeTheoryId;
        }
      }
      const savedMistakes = JSON.parse(localStorage.getItem(MISTAKES_KEY) || "[]");
      state.mistakes = new Set(savedMistakes);

      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeExamId: state.activeExamId,
          instantCheck: state.instantCheck,
          answers: state.answers,
          checkedGaps: state.checkedGaps,
          submittedByExam: state.submittedByExam,
          drillAnswers: state.drillAnswers,
          partAnswers: state.partAnswers,
          partCheckedGaps: state.partCheckedGaps,
          essays: state.essays,
          essayChoice: state.essayChoice,
          currentView: state.currentView,
          currentSection: state.currentSection,
          activePart: state.activePart,
          activeTheoryId: state.activeTheoryId
        })
      );
      localStorage.setItem(MISTAKES_KEY, JSON.stringify([...state.mistakes]));
    } catch (_) {}
  }

  /* -------------------- TIMER (65 MINUTES) -------------------- */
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
      if (state.timerSeconds === 0) state.timerSeconds = EXAM_SECONDS;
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
    state.timerSeconds = EXAM_SECONDS;
    renderTimer();
  }

  /* -------------------- STUDIO MP3 AUDIO PLAYER (CAMBRIDGE / IELTS) -------------------- */
  function initVoices() {
    const rateSel = document.getElementById("tts-rate-select");
    if (rateSel) {
      rateSel.addEventListener("change", () => {
        if (audioPlayer.el) {
          audioPlayer.el.playbackRate = parseFloat(rateSel.value) || 1;
        }
      });
    }
  }

  function formatAudioTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getAudioIds(partId, freeMode) {
    const pfx = freeMode ? "part-" : "";
    return {
      statusId: `${pfx}audio-status-${partId}`,
      countId: `${pfx}play-count-${partId}`,
      playBtnId: `${pfx}play-btn-${partId}`,
      seekId: `${pfx}audio-seek-${partId}`,
      timeId: `${pfx}audio-time-${partId}`
    };
  }

  function stopAudio() {
    if (audioPlayer.el) {
      try {
        audioPlayer.el.pause();
        audioPlayer.el.currentTime = 0;
      } catch (_) {}
      if (audioPlayer.partId) {
        const ids = getAudioIds(audioPlayer.partId, audioPlayer.freeMode);
        const btn = document.getElementById(ids.playBtnId);
        if (btn) btn.textContent = "▶ Phát bài nghe";
        const seek = document.getElementById(ids.seekId);
        if (seek) seek.value = "0";
      }
      audioPlayer.el = null;
      audioPlayer.partId = null;
    }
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

  function playListeningPart(partObj, freeMode) {
    if (!partObj) return;
    const partId = partObj.id;
    const strict = !freeMode && document.getElementById("strict-listening-toggle").checked;
    const ids = getAudioIds(partId, freeMode);
    const countStore = freeMode ? state.partPlayCounts : state.playCounts;
    const statusEl = document.getElementById(ids.statusId);
    const playBtn = document.getElementById(ids.playBtnId);
    const seekEl = document.getElementById(ids.seekId);
    const timeEl = document.getElementById(ids.timeId);
    const submitted = isExamSubmitted();

    // Pause / Resume if already loaded on this exact track
    if (audioPlayer.el && audioPlayer.partId === partId && audioPlayer.freeMode === Boolean(freeMode)) {
      if (!audioPlayer.el.paused) {
        audioPlayer.el.pause();
        if (playBtn) playBtn.textContent = "▶ Tiếp tục";
        if (statusEl) {
          statusEl.dataset.playing = "false";
          statusEl.textContent = "Đang tạm dừng...";
        }
        return;
      } else {
        audioPlayer.el.play().catch(() => {});
        if (playBtn) playBtn.textContent = "⏸ Tạm dừng";
        if (statusEl) {
          statusEl.dataset.playing = "true";
          statusEl.textContent = "Đang phát audio chuẩn phòng thi...";
        }
        return;
      }
    }

    if (strict && !submitted && (countStore[partId] || 0) >= 2) {
      if (statusEl) statusEl.textContent = "Đã hết 2 lượt nghe chuẩn phòng thi (bỏ tích giới hạn ở cột trái nếu muốn nghe thêm).";
      return;
    }

    stopAudio();
    countStore[partId] = (countStore[partId] || 0) + 1;
    const countEl = document.getElementById(ids.countId);
    if (countEl) countEl.textContent = `Lượt nghe: ${countStore[partId]}${strict && !submitted ? "/2" : ""}`;

    const rateSel = document.getElementById("tts-rate-select");
    const rate = rateSel ? (parseFloat(rateSel.value) || 1) : 1;

    if (partObj.audioFile) {
      const audio = new Audio(`${partObj.audioFile}?v=${AUDIO_VER}`);
      audio.playbackRate = rate;
      audioPlayer.el = audio;
      audioPlayer.partId = partId;
      audioPlayer.freeMode = Boolean(freeMode);

      if (playBtn) playBtn.textContent = "⏸ Tạm dừng";
      if (statusEl) {
        statusEl.dataset.playing = "true";
        statusEl.textContent = "Đang tải & phát audio chuẩn phòng thi...";
      }

      audio.addEventListener("loadedmetadata", () => {
        if (timeEl) timeEl.textContent = `00:00 / ${formatAudioTime(audio.duration)}`;
      });

      audio.addEventListener("timeupdate", () => {
        if (audioPlayer.el !== audio) return;
        const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
        if (seekEl) seekEl.value = String(pct);
        if (timeEl) timeEl.textContent = `${formatAudioTime(audio.currentTime)} / ${formatAudioTime(audio.duration)}`;
      });

      audio.addEventListener("playing", () => {
        if (statusEl) {
          statusEl.dataset.playing = "true";
          statusEl.textContent = "Đang phát audio bản xứ (Anh–Úc–Mỹ)...";
        }
      });

      audio.addEventListener("ended", () => {
        if (audioPlayer.el === audio) {
          audioPlayer.el = null;
          audioPlayer.partId = null;
        }
        if (playBtn) playBtn.textContent = "▶ Phát lại";
        if (seekEl) seekEl.value = "100";
        if (statusEl) {
          statusEl.dataset.playing = "false";
          statusEl.textContent = "Đã phát xong lượt nghe.";
        }
      });

      audio.addEventListener("error", () => {
        if (audioPlayer.el === audio) {
          audioPlayer.el = null;
          audioPlayer.partId = null;
        }
        if (playBtn) playBtn.textContent = "▶ Phát bài nghe";
        if (statusEl) {
          statusEl.dataset.playing = "false";
          statusEl.textContent = "Không tải được MP3 — đang chuyển giọng dự phòng...";
        }
        playFallbackSpeech(partObj.script, rate, statusEl);
      });

      audio.play().catch(() => {
        if (statusEl) statusEl.textContent = "Bấm lại nút Phát để trình duyệt cho phép phát âm thanh.";
        if (playBtn) playBtn.textContent = "▶ Phát bài nghe";
      });
      return;
    }

    playFallbackSpeech(partObj.script, rate, statusEl);
  }

  function playFallbackSpeech(scriptText, rate, statusEl) {
    if (!("speechSynthesis" in window)) {
      if (statusEl) statusEl.textContent = "Trình duyệt không hỗ trợ âm thanh. Hãy mở Transcript.";
      return;
    }
    const utter = new SpeechSynthesisUtterance(scriptText || "");
    utter.lang = "en-GB";
    utter.rate = rate || 0.95;
    utter.onend = () => {
      if (statusEl) {
        statusEl.dataset.playing = "false";
        statusEl.textContent = "Đã đọc xong đoạn nghe.";
      }
    };
    window.speechSynthesis.speak(utter);
  }

  /* -------------------- EXAM SWITCHER & QUESTION RENDERERS -------------------- */
  function renderExamSwitcher() {
    const wrap = document.getElementById("exam-switcher");
    if (!wrap) return;
    wrap.innerHTML = (DATA.exams || [])
      .map(
        (ex) => `
        <button type="button" class="exam-pill ${ex.id === state.activeExamId ? "is-active" : ""}" data-switch-exam="${ex.id}" role="tab" aria-selected="${ex.id === state.activeExamId}">
          ${escapeHtml(ex.shortLabel)}
        </button>`
      )
      .join("");
  }

  function renderMcqItem(q, scopePrefix, instantCheck) {
    const inputName = `${scopePrefix}_${q.id}`;
    const savedVal =
      scopePrefix === "exam"
        ? state.answers[q.id]
        : scopePrefix === "part"
          ? state.partAnswers[q.id]
          : state.drillAnswers[q.id];
    const submitted = scopePrefix === "exam" && isExamSubmitted();
    const reveal = submitted || (instantCheck && savedVal !== undefined);

    const optsHtml = q.options
      .map((opt, idx) => {
        const letter = q.options.length === 2 ? "" : `${String.fromCharCode(65 + idx)}. `;
        const checked = savedVal === idx ? "checked" : "";
        let cls = "opt-label";
        if (savedVal === idx) cls += " is-selected";
        if (reveal) {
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

    const isCorrect = savedVal === q.answer;
    const explainCls = reveal ? `explain-box is-visible ${isCorrect ? "is-ok" : "is-err"}` : "explain-box";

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
    const reveal = isExamSubmitted() || Boolean(state.checkedGaps[q.id]);
    const ok = reveal ? isGapCorrect(val, q.accepted) : false;
    const inputCls = reveal ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
    const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
    const checkBtnHtml = state.instantCheck
      ? `<button type="button" class="check-one-btn" data-check-gap="${q.id}">Kiểm tra</button>`
      : "";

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
          <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Nhập đáp án (≤ 3 từ / 1 số)..." data-gap-qid="${q.id}" aria-label="${escapeHtml(q.prompt)}" />
          ${checkBtnHtml}
        </div>
        <div class="${explainCls}">
          <strong>${ok ? "Chính xác!" : `Đáp án chấp nhận: ${escapeHtml(q.displayAnswer)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  function renderMatchingPart(part) {
    const poolHtml = (part.matchOptions || [])
      .map((opt) => `<div class="match-pool-item"><strong>${escapeHtml(opt.code)}.</strong> ${escapeHtml(opt.label)}</div>`)
      .join("");

    const submitted = isExamSubmitted();

    const qsHtml = part.questions
      .map((q) => {
        const val = state.answers[q.id] || "";
        const reveal = submitted || (state.instantCheck && Boolean(val));
        const ok = val === q.answerCode;
        const selCls = reveal ? `match-select ${ok ? "is-correct" : "is-wrong"}` : "match-select";
        const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
        const matchLabel = (part.matchOptions || []).find((m) => m.code === q.answerCode);
        const ansText = matchLabel ? `${q.answerCode}. ${matchLabel.label}` : q.answerCode;

        const opts = [
          `<option value="">-- Chọn hoạt động phù hợp (A–G) --</option>`,
          ...(part.matchOptions || []).map(
            (opt) => `<option value="${opt.code}" ${val === opt.code ? "selected" : ""}>${opt.code}. ${escapeHtml(opt.label)}</option>`
          )
        ].join("");

        return `
          <article class="q-item" data-qid="${q.id}">
            <div class="q-top">
              <div class="q-badges">
                <span class="q-unit">Unit ${q.unit}</span>
                ${q.trap ? '<span class="q-trap-badge">Bẫy sâu</span>' : ""}
              </div>
            </div>
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            <div class="match-row">
              <select class="${selCls}" data-match-qid="${q.id}" aria-label="${escapeHtml(q.prompt)}">${opts}</select>
            </div>
            <div class="${explainCls}">
              <strong>${ok ? "Chính xác!" : `Đáp án đúng: ${escapeHtml(ansText)}`}</strong>
              <div>${escapeHtml(q.explain)}</div>
              <span class="explain-ref">${escapeHtml(q.ref)}</span>
            </div>
          </article>`;
      })
      .join("");

    return `
      <div class="match-box">
        <p class="match-box-title">Bảng lựa chọn nối thông tin (A–G — có 2 phương án thừa):</p>
        <div class="match-pool">${poolHtml}</div>
      </div>
      <div class="question-list">${qsHtml}</div>`;
  }

  function renderListening() {
    const ex = getActiveExam();
    const container = document.getElementById("listening-container");
    const strict = document.getElementById("strict-listening-toggle").checked;
    const submitted = isExamSubmitted();

    const titleEl = document.getElementById("listening-exam-title");
    const subEl = document.getElementById("listening-exam-subtitle");
    if (titleEl && ex) titleEl.textContent = ex.title;
    if (subEl && ex) subEl.textContent = ex.subtitle;

    container.innerHTML = ex.listening
      .map((part) => {
        let bodyHtml = "";
        if (part.type === "matching") {
          bodyHtml = renderMatchingPart(part);
        } else {
          const qsHtml = part.questions
            .map((q) => (part.type === "gap" ? renderGapItem(q) : renderMcqItem(q, "exam", state.instantCheck)))
            .join("");
          bodyHtml = `<div class="question-list">${qsHtml}</div>`;
        }
        const countText = `Lượt nghe: ${state.playCounts[part.id] || 0}${strict && !submitted ? "/2" : ""}`;
        const seekDisabled = strict && !submitted ? "disabled" : "";
        return `
          <div class="part-block">
            <div class="part-header">
              <h3>${escapeHtml(part.title)}</h3>
              <span class="part-rule">${escapeHtml(part.rule)}</span>
            </div>
            <div class="audio-bar">
              <div class="audio-top-row">
                <div class="audio-left">
                  <button type="button" class="btn-primary" id="play-btn-${part.id}" data-play-part="${part.id}">▶ Phát bài nghe</button>
                  <button type="button" class="btn-subtle" data-stop-audio>■ Dừng</button>
                  <span class="mono" id="play-count-${part.id}" style="font-size:0.8rem;color:var(--ink-muted)">${countText}</span>
                </div>
                <div class="audio-left">
                  <span class="audio-status" id="audio-status-${part.id}">Audio MP3 chuẩn phòng thi · Sẵn sàng</span>
                  <button type="button" class="btn-subtle" data-toggle-transcript="${part.id}">
                    ${submitted || !strict ? "Hiện / Ẩn Transcript" : "Transcript (tắt giới hạn để xem)"}
                  </button>
                </div>
              </div>
              <div class="audio-seek-row">
                <input type="range" class="audio-seek" id="audio-seek-${part.id}" data-seek-part="${part.id}" data-seek-free="0" min="0" max="100" step="0.5" value="0" ${seekDisabled} aria-label="Tiến độ bài nghe" />
                <span class="audio-time" id="audio-time-${part.id}">00:00 / --:--</span>
              </div>
            </div>
            <div class="transcript-box is-hidden" id="transcript-${part.id}">
              <strong>Lời thoại (Transcript):</strong>
              <p>${escapeHtml(part.script)}</p>
            </div>
            ${bodyHtml}
          </div>`;
      })
      .join("");
  }

  function renderGrammar() {
    const ex = getActiveExam();
    const container = document.getElementById("grammar-container");
    container.innerHTML = ex.grammar.map((q) => renderMcqItem(q, "exam", state.instantCheck)).join("");
  }

  function renderReading() {
    const ex = getActiveExam();
    const container = document.getElementById("reading-container");
    container.innerHTML = ex.reading
      .map((part) => {
        const paras = part.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const qsHtml = part.questions
          .map((q) => (part.type === "gap" ? renderGapItem(q) : renderMcqItem(q, "exam", state.instantCheck)))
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
    const ex = getActiveExam();
    const container = document.getElementById("writing-container");
    const submitted = isExamSubmitted();

    const p1Html = ex.writingPart1Type === "mcq"
      ? ex.writingPart1.map((q) => renderMcqItem(q, "exam", state.instantCheck)).join("")
      : ex.writingPart1
          .map((q, idx) => {
            const val = state.answers[q.id] || "";
            const reveal = submitted || Boolean(state.checkedGaps[q.id]);
            const ok = reveal ? isGapCorrect(val, q.accepted) : false;
            const inputCls = reveal ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
            const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
            const checkBtnHtml = state.instantCheck
              ? `<button type="button" class="check-one-btn" data-check-gap="${q.id}">Kiểm tra</button>`
              : "";
            return `
              <article class="q-item" data-qid="${q.id}">
                <div class="q-top">
                  <div class="q-badges">
                    <span class="q-num">Câu ${46 + idx}</span>
                    <span class="q-unit">Unit ${q.unit}</span>
                    <span class="q-trap-badge">${escapeHtml(q.kind)}</span>
                  </div>
                </div>
                <div class="cue-box">${escapeHtml(q.cue).replace(/\n/g, "<br>")}</div>
                <div class="gap-row">
                  <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Viết câu hoàn chỉnh vào đây..." data-gap-qid="${q.id}" aria-label="Câu viết ${46 + idx}" />
                  ${checkBtnHtml}
                </div>
                <div class="${explainCls}">
                  <strong>${ok ? "Chính xác!" : `Đáp án chuẩn: ${escapeHtml(q.displayAnswer)}`}</strong>
                  <div>${escapeHtml(q.explain)}</div>
                  <span class="explain-ref">${escapeHtml(q.ref)}</span>
                </div>
              </article>`;
          })
          .join("");

    const activePrompt = getActiveExamEssayPrompt();
    const essayText = state.essays[activePrompt.id] || "";
    const wc = countWords(essayText);

    const rubricHtml = activePrompt.rubric
      .map((r) => {
        const met = r.check(essayText, wc);
        return `<div class="rubric-item ${met ? "is-met" : ""}" data-rubric-id="${r.id}">${met ? "✓" : "○"} ${escapeHtml(r.label)}</div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="part-block">
        <div class="part-header">
          <h3>${escapeHtml(ex.writingPart1Title || "Phần 1: Viết 5 câu hoàn chỉnh (5 × 0.2 = 1.0 điểm)")}</h3>
          <span class="part-rule">${escapeHtml(ex.writingPart1Rule || "Chấm tự động linh hoạt cả dạng viết tắt (don't / do not)")}</span>
        </div>
        <div class="question-list">${p1Html}</div>
      </div>

      <div class="part-block">
        <div class="part-header">
          <h3>WRITING · Part 2 · Question 51 — ${escapeHtml(activePrompt.title)} (1.5 điểm)</h3>
          <span class="part-rule">Ít nhất 50 từ · Tự động đếm từ &amp; chấm 5 tiêu chí email chuẩn đề cô</span>
        </div>
        <div class="essay-prompt-box" style="white-space:pre-line"><strong>Yêu cầu đề bài (Q51):</strong>\n${escapeHtml(activePrompt.instruction)}</div>
        <textarea class="essay-area" id="essay-textarea" placeholder="Start with Hi / Hello / Dear ..., write at least 50 words with full sentences, and finish with Best wishes / See you soon / Love ...">${escapeHtml(essayText)}</textarea>
        <div class="essay-toolbar">
          <span class="word-counter ${wc >= 50 ? "is-ok" : ""}" id="essay-word-counter">Số từ: ${wc} / 50+</span>
          <button type="button" class="btn-subtle" id="toggle-sample-btn">Xem / Ẩn Bài mẫu Band 10</button>
        </div>
        <div class="rubric-list" id="essay-rubric">${rubricHtml}</div>
        <div class="sample-box is-hidden" id="essay-sample-box">
          <strong>Bài mẫu tham khảo (Band 10):</strong>
          <p style="white-space:pre-line;margin:8px 0">${escapeHtml(activePrompt.sample)}</p>
          <div style="color:var(--ink-secondary);font-size:0.85rem;border-top:1px solid var(--border-subtle);padding-top:10px;margin-top:10px">
            <strong>Phân tích cấu trúc ăn điểm:</strong> ${escapeHtml(activePrompt.sampleNotes)}
          </div>
        </div>
      </div>`;
  }

  /* -------------------- PROGRESS & MATRIX SCORING (1.5 + 6.0 + 1.0 + 1.5 = 10) -------------------- */
  function updateProgress() {
    const all = getActiveGradableQuestions();
    const bySec = { listening: [0, 15], grammar: [0, 12], reading: [0, 18], writing: [0, 5] };
    let totalAnswered = 0;

    all.forEach((q) => {
      const val = state.answers[q.id];
      const answered = q.qType === "gap" || q.qType === "matching"
        ? Boolean((val || "").trim())
        : val !== undefined;
      if (answered) {
        totalAnswered += 1;
        bySec[q.section][0] += 1;
      }
    });

    document.getElementById("progress-text").textContent = `${totalAnswered} / ${all.length}`;
    const pct = all.length ? Math.round((totalAnswered / all.length) * 100) : 0;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-bar-wrap").setAttribute("aria-valuenow", String(totalAnswered));
    document.getElementById("progress-bar-wrap").setAttribute("aria-valuemax", String(all.length));

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(`sec-count-${sec}`);
      if (el) el.textContent = `${bySec[sec][0]}/${bySec[sec][1]}`;
    });

    document.getElementById("mistake-count").textContent = String(state.mistakes.size);
  }

  function gradeExam() {
    state.submittedByExam[state.activeExamId] = true;
    stopAudio();

    const all = getActiveGradableQuestions();
    const secScore = { listening: [0, 15], grammar: [0, 12], reading: [0, 18], writing: [0, 5] };
    const unitStats = { 7: [0, 0], 8: [0, 0], 9: [0, 0], 10: [0, 0], 11: [0, 0], 12: [0, 0] };

    all.forEach((q) => {
      const val = state.answers[q.id];
      let correct = false;
      if (q.qType === "gap") correct = isGapCorrect(val, q.accepted);
      else if (q.qType === "matching") correct = val === q.answerCode;
      else correct = val === q.answer;

      if (unitStats[q.unit]) unitStats[q.unit][1] += 1;
      if (correct) {
        secScore[q.section][0] += 1;
        if (unitStats[q.unit]) unitStats[q.unit][0] += 1;
      } else if (q.qType === "mcq" || q.qType === "tf") {
        state.mistakes.add(q.id);
      }
    });

    // Exact Matrix Weights (Total 10.00):
    // Listening: 15 * 0.1 = 1.50 | TV-NP + Reading: (12 + 18) * 0.2 = 6.00
    // Writing P1: 5 * 0.2 = 1.00 | Writing P2 (>= 50w): 1.50
    const activePrompt = getActiveExamEssayPrompt();
    const essayText = state.essays[activePrompt.id] || "";
    const wc = countWords(essayText);
    const rubricMet = activePrompt.rubric.filter((r) => r.check(essayText, wc)).length;

    const listeningPts = secScore.listening[0] * 0.1;
    const vocabReadingPts = (secScore.grammar[0] + secScore.reading[0]) * 0.2;
    const writingP1Pts = secScore.writing[0] * 0.2;
    const writingP2Pts = (rubricMet / activePrompt.rubric.length) * 1.5;
    const totalScore = listeningPts + vocabReadingPts + writingP1Pts + writingP2Pts;

    saveState();
    renderAllExamSections();
    updateProgress();

    const summary = document.getElementById("score-summary");
    summary.classList.remove("is-hidden");
    document.getElementById("score-total").textContent = `${totalScore.toFixed(2)} / 10`;
    document.getElementById("score-note").textContent =
      `Nghe ${secScore.listening[0]}/15 (${listeningPts.toFixed(2)}đ) · TV-NP + Đọc ${secScore.grammar[0] + secScore.reading[0]}/30 (${vocabReadingPts.toFixed(2)}đ) · Viết P1 ${secScore.writing[0]}/5 (${writingP1Pts.toFixed(2)}đ) · Viết P2 ${writingP2Pts.toFixed(2)}/1.5đ.`;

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

  /* -------------------- 9-PART MATRIX PRACTICE HUB -------------------- */
  function renderPartTip() {
    const tipBox = document.getElementById("part-tip-box");
    const info = DATA.partTips && DATA.partTips[state.activePart];
    if (!tipBox || !info) return;
    const pb = DATA.partPlaybooks && DATA.partPlaybooks[state.activePart];
    const pbHtml = pb
      ? `
        <details class="playbook-details" open>
          <summary>${escapeHtml(pb.heading)}</summary>
          <ul class="playbook-list">${(pb.bullets || []).map((b) => `<li>${b}</li>`).join("")}</ul>
        </details>`
      : "";
    tipBox.innerHTML = `
      <div class="part-tip-head">
        <h3>${escapeHtml(info.title)}</h3>
        <span class="ph-tag is-hot">${escapeHtml(info.badge)}</span>
        <span class="ph-tag">${escapeHtml(info.weight)}</span>
      </div>
      <p>${escapeHtml(info.tip)}</p>
      ${pbHtml}`;
  }

  function renderPartGapItem(q) {
    const val = state.partAnswers[q.id] || "";
    const reveal = Boolean(state.partCheckedGaps[q.id]);
    const ok = reveal ? isGapCorrect(val, q.accepted) : false;
    const inputCls = reveal ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
    const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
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
          <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Nhập đáp án (≤ 3 từ / 1 số)..." data-part-gap-qid="${q.id}" aria-label="${escapeHtml(q.prompt)}" />
          <button type="button" class="check-one-btn" data-check-part-gap="${q.id}">Kiểm tra</button>
        </div>
        <div class="${explainCls}">
          <strong>${ok ? "Chính xác!" : `Đáp án chấp nhận: ${escapeHtml(q.displayAnswer)}`}</strong>
          <div>${escapeHtml(q.explain)}</div>
          <span class="explain-ref">${escapeHtml(q.ref)}</span>
        </div>
      </article>`;
  }

  function renderPartMatchingBlock(part) {
    const poolHtml = (part.matchOptions || [])
      .map((opt) => `<div class="match-pool-item"><strong>${escapeHtml(opt.code)}.</strong> ${escapeHtml(opt.label)}</div>`)
      .join("");
    const qsHtml = part.questions
      .map((q) => {
        const val = state.partAnswers[q.id] || "";
        const reveal = Boolean(val);
        const ok = val === q.answerCode;
        const selCls = reveal ? `match-select ${ok ? "is-correct" : "is-wrong"}` : "match-select";
        const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
        const matchLabel = (part.matchOptions || []).find((m) => m.code === q.answerCode);
        const ansText = matchLabel ? `${q.answerCode}. ${matchLabel.label}` : q.answerCode;
        const opts = [
          `<option value="">-- Chọn hoạt động phù hợp (A–G) --</option>`,
          ...(part.matchOptions || []).map(
            (opt) => `<option value="${opt.code}" ${val === opt.code ? "selected" : ""}>${opt.code}. ${escapeHtml(opt.label)}</option>`
          )
        ].join("");
        return `
          <article class="q-item" data-qid="${q.id}">
            <div class="q-top">
              <div class="q-badges">
                <span class="q-unit">Unit ${q.unit}</span>
                ${q.trap ? '<span class="q-trap-badge">Bẫy sâu</span>' : ""}
              </div>
            </div>
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            <div class="match-row">
              <select class="${selCls}" data-part-match-qid="${q.id}" aria-label="${escapeHtml(q.prompt)}">${opts}</select>
            </div>
            <div class="${explainCls}">
              <strong>${ok ? "Chính xác!" : `Đáp án đúng: ${escapeHtml(ansText)}`}</strong>
              <div>${escapeHtml(q.explain)}</div>
              <span class="explain-ref">${escapeHtml(q.ref)}</span>
            </div>
          </article>`;
      })
      .join("");
    return `
      <div class="match-box">
        <p class="match-box-title">Bảng lựa chọn nối thông tin (A–G — có 2 phương án thừa):</p>
        <div class="match-pool">${poolHtml}</div>
      </div>
      <div class="question-list">${qsHtml}</div>`;
  }

  function renderPartPractice() {
    document.querySelectorAll("#part-hub-nav .part-hub-btn").forEach((b) => {
      const active = b.dataset.part === state.activePart;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    renderPartTip();

    const g1Controls = document.getElementById("drill-g1-controls");
    const drillCont = document.getElementById("drill-container");
    const moreWrap = document.getElementById("drill-more-wrap");
    const shuffleBtn = document.getElementById("shuffle-drill-btn");
    const statsEl = document.getElementById("drill-stats");
    const stage = document.getElementById("part-stage");

    const isG1 = state.activePart === "g1";
    if (g1Controls) g1Controls.classList.toggle("is-hidden", !isG1);
    if (drillCont) drillCont.classList.toggle("is-hidden", !isG1);
    if (moreWrap && !isG1) moreWrap.classList.add("is-hidden");
    if (shuffleBtn) shuffleBtn.classList.toggle("is-hidden", !isG1);
    if (stage) stage.classList.toggle("is-hidden", isG1);

    if (isG1) {
      renderDrill();
      return;
    }

    const exams = DATA.exams || [];

    if (state.activePart === "l1" || state.activePart === "l2" || state.activePart === "l3") {
      const idx = state.activePart === "l1" ? 0 : state.activePart === "l2" ? 1 : 2;
      if (statsEl) statsEl.textContent = `Tổng hợp: ${exams.length} bài Nghe (15 câu)`;
      stage.innerHTML = exams
        .map((ex, eIdx) => {
          const part = ex.listening[idx];
          if (!part) return "";
          const bodyHtml =
            part.type === "matching"
              ? renderPartMatchingBlock(part)
              : `<div class="question-list">${part.questions
                  .map((q) => (part.type === "gap" ? renderPartGapItem(q) : renderMcqItem(q, "part", true)))
                  .join("")}</div>`;
          return `
            <div class="part-exam-group">
              <span class="part-group-badge">Trích từ Đề ${eIdx + 1}: ${escapeHtml(ex.shortLabel)}</span>
              <div class="part-header">
                <h3>${escapeHtml(part.title)}</h3>
                <span class="part-rule">${escapeHtml(part.rule)}</span>
              </div>
              <div class="audio-bar">
                <div class="audio-top-row">
                  <div class="audio-left">
                    <button type="button" class="btn-primary" id="part-play-btn-${part.id}" data-play-part-practice="${part.id}">▶ Phát bài nghe</button>
                    <button type="button" class="btn-subtle" data-stop-audio>■ Dừng</button>
                    <span class="mono" id="part-play-count-${part.id}" style="font-size:0.8rem;color:var(--ink-muted)">Lượt nghe: ${state.partPlayCounts[part.id] || 0}</span>
                  </div>
                  <div class="audio-left">
                    <span class="audio-status" id="part-audio-status-${part.id}">Audio MP3 chuẩn phòng thi · Tự do tua &amp; xem Transcript</span>
                    <button type="button" class="btn-subtle" data-toggle-part-transcript="${part.id}">Hiện / Ẩn Transcript</button>
                  </div>
                </div>
                <div class="audio-seek-row">
                  <input type="range" class="audio-seek" id="part-audio-seek-${part.id}" data-seek-part="${part.id}" data-seek-free="1" min="0" max="100" step="0.5" value="0" aria-label="Tua bài nghe" />
                  <span class="audio-time" id="part-audio-time-${part.id}">00:00 / --:--</span>
                </div>
              </div>
              <div class="transcript-box is-hidden" id="part-transcript-${part.id}">
                <strong>Lời thoại (Transcript):</strong>
                <p>${escapeHtml(part.script)}</p>
              </div>
              ${bodyHtml}
            </div>`;
        })
        .join("");
      return;
    }

    if (state.activePart === "r2" || state.activePart === "r3" || state.activePart === "r4") {
      const idx = state.activePart === "r2" ? 0 : state.activePart === "r3" ? 1 : 2;
      const totalQ = exams.reduce((s, ex) => s + ((ex.reading[idx] && ex.reading[idx].questions.length) || 0), 0);
      if (statsEl) statsEl.textContent = `Tổng hợp: ${exams.length} bài Đọc (${totalQ} câu)`;
      stage.innerHTML = exams
        .map((ex, eIdx) => {
          const part = ex.reading[idx];
          if (!part) return "";
          const paras = part.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
          const qsHtml = part.questions
            .map((q) => (part.type === "gap" ? renderPartGapItem(q) : renderMcqItem(q, "part", true)))
            .join("");
          return `
            <div class="part-exam-group">
              <span class="part-group-badge">Trích từ Đề ${eIdx + 1}: ${escapeHtml(ex.shortLabel)}</span>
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
      return;
    }

    if (state.activePart === "w1") {
      const allW1 = getWritingPart1Pool();
      const filteredW1 = state.w1FormatFilter === "all"
        ? allW1
        : allW1.filter((q) => q.format === state.w1FormatFilter);
      if (statsEl) statsEl.textContent = `Hiển thị: ${filteredW1.length} / ${allW1.length} câu Viết`;

      const counts = {
        all: allW1.length,
        building: allW1.filter((q) => q.format === "building").length,
        reordering: allW1.filter((q) => q.format === "reordering").length,
        transformation: allW1.filter((q) => q.format === "transformation").length
      };

      const cardsHtml = filteredW1
        .map((q, idx) => {
          const val = state.partAnswers[q.id] || "";
          const reveal = Boolean(state.partCheckedGaps[q.id]);
          const ok = reveal ? isGapCorrect(val, q.accepted) : false;
          const inputCls = reveal ? `text-input ${ok ? "is-correct" : "is-wrong"}` : "text-input";
          const explainCls = reveal ? `explain-box is-visible ${ok ? "is-ok" : "is-err"}` : "explain-box";
          return `
            <article class="q-item" data-qid="${q.id}">
              <div class="q-top">
                <div class="q-badges">
                  <span class="q-num">Câu ${idx + 1}</span>
                  <span class="q-unit">Unit ${q.unit}</span>
                  <span class="q-trap-badge">${escapeHtml(q.kind)}</span>
                </div>
              </div>
              <div class="cue-box">${escapeHtml(q.cue).replace(/\n/g, "<br>")}</div>
              <div class="gap-row">
                <input type="text" class="${inputCls}" value="${escapeHtml(val)}" placeholder="Viết câu hoàn chỉnh rồi bấm Kiểm tra..." data-part-gap-qid="${q.id}" aria-label="Câu viết ${idx + 1}" />
                <button type="button" class="check-one-btn" data-check-part-gap="${q.id}">Kiểm tra</button>
              </div>
              <div class="${explainCls}">
                <strong>${ok ? "Chính xác!" : `Đáp án chuẩn: ${escapeHtml(q.displayAnswer)}`}</strong>
                <div>${escapeHtml(q.explain)}</div>
                <span class="explain-ref">${escapeHtml(q.ref)}</span>
              </div>
            </article>`;
        })
        .join("");

      stage.innerHTML = `
        <div class="filter-panel">
          <div class="filter-bar chip-scroll" role="toolbar" aria-label="Lọc 3 dạng viết câu">
            <button type="button" class="chip ${state.w1FormatFilter === "all" ? "is-active" : ""}" data-w1-fmt="all">Tất cả 3 dạng (${counts.all})</button>
            <button type="button" class="chip ${state.w1FormatFilter === "building" ? "is-active" : ""}" data-w1-fmt="building">1. Sentence Building (${counts.building})</button>
            <button type="button" class="chip ${state.w1FormatFilter === "reordering" ? "is-active" : ""}" data-w1-fmt="reordering">2. Word Reordering (${counts.reordering})</button>
            <button type="button" class="chip ${state.w1FormatFilter === "transformation" ? "is-active" : ""}" data-w1-fmt="transformation">3. Sentence Transformation (${counts.transformation})</button>
          </div>
        </div>
        <div class="part-exam-group"><div class="question-list">${cardsHtml}</div></div>`;
      return;
    }

    if (state.activePart === "w2") {
      if (statsEl) statsEl.textContent = "5 Chủ đề viết >= 50 từ · Kèm khung học thuộc";
      const activePrompt = DATA.writingPart2.find((p) => p.id === state.essayChoice) || DATA.writingPart2[0];
      const essayText = state.essays[activePrompt.id] || "";
      const wc = countWords(essayText);

      const tabsHtml = DATA.writingPart2
        .map(
          (p) =>
            `<button type="button" class="chip ${p.id === activePrompt.id ? "is-active" : ""}" data-part-essay-tab="${p.id}">${escapeHtml(p.title)}</button>`
        )
        .join("");

      const tplHtml = (activePrompt.template || []).length
        ? `<div class="template-box">
             <h4>Khung dàn ý 4 câu học thuộc nhanh (viết 65–85 từ là đạt tối đa):</h4>
             <ul>${activePrompt.template.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
             ${(activePrompt.keyVocab || []).length ? `<div class="vocab-pills">${activePrompt.keyVocab.map((v) => `<span class="vocab-pill">${escapeHtml(v)}</span>`).join("")}</div>` : ""}
           </div>`
        : "";

      const rubricHtml = activePrompt.rubric
        .map((r) => {
          const met = r.check(essayText, wc);
          return `<div class="rubric-item ${met ? "is-met" : ""}" data-part-rubric-id="${r.id}">${met ? "✓" : "○"} ${escapeHtml(r.label)}</div>`;
        })
        .join("");

      stage.innerHTML = `
        <div class="part-exam-group">
          <div class="prompt-tabs chip-scroll">${tabsHtml}</div>
          <div class="essay-prompt-box"><strong>Yêu cầu đề bài:</strong> ${escapeHtml(activePrompt.instruction)}</div>
          ${tplHtml}
          <textarea class="essay-area" id="part-essay-textarea" placeholder="Luyện viết theo khung 4 câu phía trên tại đây (ít nhất 50 từ)...">${escapeHtml(essayText)}</textarea>
          <div class="essay-toolbar">
            <span class="word-counter ${wc >= 50 ? "is-ok" : ""}" id="part-essay-word-counter">Số từ: ${wc} / 50+</span>
            <button type="button" class="btn-subtle" id="part-toggle-sample-btn">Xem / Ẩn Bài mẫu Band 10</button>
          </div>
          <div class="rubric-list">${rubricHtml}</div>
          <div class="sample-box is-hidden" id="part-essay-sample-box">
            <strong>Bài mẫu tham khảo (Band 10):</strong>
            <p style="white-space:pre-line;margin:8px 0">${escapeHtml(activePrompt.sample)}</p>
            <div style="color:var(--ink-secondary);font-size:0.85rem;border-top:1px solid var(--border-subtle);padding-top:10px;margin-top:10px">
              <strong>Phân tích cấu trúc ăn điểm:</strong> ${escapeHtml(activePrompt.sampleNotes)}
            </div>
          </div>
        </div>`;
    }
  }

  /* -------------------- DRILL G1 (156 QUESTIONS + PAGINATION), MISTAKES, GUIDE -------------------- */
  function renderDrill() {
    const container = document.getElementById("drill-container");
    const moreWrap = document.getElementById("drill-more-wrap");
    const poolSize = state.drillOrder.length || getVocabGrammarPool().length;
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
          ? `Hiện ${visible.length} / ${filtered.length} câu (tổng ${poolSize})`
          : `Đang hiển thị: ${filtered.length} / ${poolSize} câu`;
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
          <p>Bạn chưa có câu trắc nghiệm nào bị sai. Hãy làm 3 bộ đề thi thử hoặc ngân hàng 120 câu để hệ thống tự lưu các lỗ hổng cần ôn lại.</p>
        </div>`;
      return;
    }

    container.innerHTML = `<div class="drill-surface">${list
      .map((q) => renderMcqItem(q, "mistake", true))
      .join("")}</div>`;
  }

  function getFilteredIrregularVerbs() {
    const verbs = DATA.irregularVerbs || [];
    const q = (state.ivSearch || "").trim().toLowerCase();
    return verbs.filter((row) => {
      if (state.ivFilter !== "all" && row[4] !== state.ivFilter) return false;
      if (!q) return true;
      return row.some((cell) => String(cell).toLowerCase().includes(q));
    });
  }

  function buildIrregularRowsHtml(rows) {
    if (!rows.length) {
      return `<tr><td colspan="5">Không tìm thấy động từ phù hợp từ khóa "<strong>${escapeHtml(state.ivSearch)}</strong>".</td></tr>`;
    }
    return rows
      .map((row) => {
        const [inf, past, pp, vi, grp] = row;
        const hidden = state.ivMask && !state.ivRevealed[inf];
        const v2Cell = hidden
          ? `<button type="button" class="iv-masked" data-iv-reveal="${escapeHtml(inf)}">Xem V2</button>`
          : `<strong>${escapeHtml(past)}</strong>`;
        const v3Cell = hidden
          ? `<button type="button" class="iv-masked" data-iv-reveal="${escapeHtml(inf)}">Xem V3</button>`
          : `<strong>${escapeHtml(pp)}</strong>`;
        return `
          <tr>
            <td><strong>${escapeHtml(inf)}</strong></td>
            <td class="mono">${v2Cell}</td>
            <td class="mono">${v3Cell}</td>
            <td>${escapeHtml(vi)}</td>
            <td><span class="iv-group-badge">${escapeHtml(grp)}</span></td>
          </tr>`;
      })
      .join("");
  }

  function renderTheoryStudio() {
    document.querySelectorAll("#theory-nav .theory-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.theoryId === state.activeTheoryId);
    });

    const content = document.getElementById("theory-content");
    if (!content) return;

    if (state.activeTheoryId === "irregulars") {
      const total = (DATA.irregularVerbs || []).length;
      const filtered = getFilteredIrregularVerbs();
      const groups = [
        ["all", `Tất cả (${total})`],
        ["A-A-A", "A–A–A (5)"],
        ["A-B-B", "A–B–B (24)"],
        ["A-B-A", "A–B–A (3)"],
        ["A-B-C", "A–B–C (20)"]
      ];
      const chipsHtml = groups
        .map(
          ([gKey, label]) =>
            `<button type="button" class="chip ${state.ivFilter === gKey ? "is-active" : ""}" data-iv-group="${gKey}">${escapeHtml(label)}</button>`
        )
        .join("");

      content.innerHTML = `
        <div class="theory-paper-head">
          <span class="theory-paper-kicker">Irregular Verb Table · Trang 182 Life 2E</span>
          <h2>52 Động từ Bất quy tắc Bắt buộc Thuộc (V1 – V2 – V3)</h2>
          <p class="theory-paper-sub">Dùng trực tiếp cho thì Quá khứ đơn (Unit 10) và Hiện tại hoàn thành (have/has + V3). Bật chế độ <strong>Che cột V2/V3</strong> để tự dò bài trước khi thi.</p>
        </div>
        <div class="theory-body">
          <div class="iv-toolbar">
            <input type="search" class="iv-search" id="iv-search-input" value="${escapeHtml(state.ivSearch)}" placeholder="Tìm nhanh động từ (vd: go, viết, buy, taken)..." aria-label="Tìm động từ bất quy tắc" />
            <button type="button" class="btn-subtle" id="iv-mask-toggle">${state.ivMask ? "Hiện toàn bộ V2/V3" : "Che V2/V3 để tự kiểm tra"}</button>
          </div>
          <div class="iv-chip-row">${chipsHtml}</div>
          <p style="margin:10px 0 6px;color:var(--ink-secondary);font-size:0.86rem;" id="iv-count-label">Đang hiển thị ${filtered.length} / ${total} động từ</p>
          <div class="theory-table-wrap">
            <table class="theory-table">
              <thead>
                <tr>
                  <th>Infinitive (V1)</th>
                  <th>Past Simple (V2)</th>
                  <th>Past Participle (V3)</th>
                  <th>Nghĩa tiếng Việt</th>
                  <th>Nhóm nhớ nhanh</th>
                </tr>
              </thead>
              <tbody id="iv-table-body">${buildIrregularRowsHtml(filtered)}</tbody>
            </table>
          </div>
          <div class="theory-footer-cta">
            <button type="button" class="btn-primary" data-jump-unit-drill="10">Luyện ngay trắc nghiệm Unit 10 (V2/V3) →</button>
            <button type="button" class="btn-ghost" data-jump-exam="exam1">Thử sức Đề thi 65p →</button>
          </div>
        </div>`;
      return;
    }

    const lesson = (DATA.theoryLessons || []).find((l) => l.id === state.activeTheoryId) || (DATA.theoryLessons && DATA.theoryLessons[0]);
    if (!lesson) return;

    const unitNum = lesson.jumpUnit ? lesson.jumpUnit.replace(/[^0-9]/g, "") : "";
    const ctaHtml = unitNum
      ? `
        <button type="button" class="btn-primary" data-jump-unit-drill="${unitNum}">Luyện ngay bài tập Unit ${unitNum} →</button>
        <button type="button" class="btn-subtle" data-jump-part="w1">Luyện Viết câu Phần 1 →</button>
        <button type="button" class="btn-ghost" data-jump-exam="exam1">Vào Thi 65p →</button>`
      : `
        <button type="button" class="btn-primary" data-jump-part="g1">Vào Ôn từng phần (9/9 mục) →</button>
        <button type="button" class="btn-subtle" data-jump-theory="irregulars">Học 52 ĐT Bất quy tắc →</button>
        <button type="button" class="btn-ghost" data-jump-exam="exam1">Vào Thi 65p →</button>`;

    content.innerHTML = `
      <div class="theory-paper-head">
        <span class="theory-paper-kicker">${escapeHtml(lesson.badge)} · ${escapeHtml(lesson.unitTag)}</span>
        <h2>${escapeHtml(lesson.title)}</h2>
        <p class="theory-paper-sub">${escapeHtml(lesson.subtitle)}</p>
      </div>
      <div class="theory-body">
        ${lesson.html}
        <div class="theory-footer-cta">${ctaHtml}</div>
      </div>`;

    const vocabCountEl = document.getElementById("unit-vocab-count");
    if (vocabCountEl) {
      const totalRows = content.querySelectorAll("tr[data-vocab-row]").length;
      vocabCountEl.textContent = `Tổng ${totalRows} mục từ vựng`;
    }
  }

  function renderGuide() {
    renderTheoryStudio();
  }

  function renderAllExamSections() {
    renderListening();
    renderGrammar();
    renderReading();
    renderWriting();
  }

  /* -------------------- NAVIGATION -------------------- */
  function switchView(viewName, skipSave) {
    state.currentView = viewName;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === `view-${viewName}`);
    });
    if (viewName === "guide") renderTheoryStudio();
    if (viewName === "drill") renderPartPractice();
    if (viewName === "mistakes") renderMistakes();
    if (!skipSave) saveState();
  }

  function switchSection(secName, skipScroll) {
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
    if (!skipScroll) {
      saveState();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* -------------------- EVENT DELEGATION -------------------- */
  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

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

    // Exam switcher
    const switcher = document.getElementById("exam-switcher");
    if (switcher) {
      switcher.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-switch-exam]");
        if (!pill) return;
        const nextId = pill.dataset.switchExam;
        if (nextId === state.activeExamId) return;
        state.activeExamId = nextId;
        stopAudio();
        saveState();
        renderExamSwitcher();
        document.getElementById("score-summary").classList.add("is-hidden");
        renderAllExamSections();
        updateProgress();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Instant check toggle
    const instantToggle = document.getElementById("instant-check-toggle");
    if (instantToggle) {
      instantToggle.checked = state.instantCheck;
      instantToggle.addEventListener("change", () => {
        state.instantCheck = instantToggle.checked;
        saveState();
        renderAllExamSections();
      });
    }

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

    document.getElementById("submit-exam-btn").addEventListener("click", gradeExam);
    document.getElementById("reset-exam-btn").addEventListener("click", () => {
      const ex = getActiveExam();
      state.submittedByExam[state.activeExamId] = false;
      getActiveGradableQuestions().forEach((q) => {
        delete state.answers[q.id];
        delete state.checkedGaps[q.id];
      });
      if (ex) ex.listening.forEach((p) => { state.playCounts[p.id] = 0; });
      document.getElementById("score-summary").classList.add("is-hidden");
      saveState();
      renderAllExamSections();
      updateProgress();
      resetTimer();
    });

    document.getElementById("strict-listening-toggle").addEventListener("change", renderListening);

    // Lesson Studio (Tab 1 Lý thuyết)
    const theoryNav = document.getElementById("theory-nav");
    if (theoryNav) {
      theoryNav.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-theory-id]");
        if (!btn) return;
        state.activeTheoryId = btn.dataset.theoryId;
        saveState();
        renderTheoryStudio();
        const paper = document.getElementById("theory-content");
        if (paper && window.innerWidth <= 960) {
          paper.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    const theoryContent = document.getElementById("theory-content");
    if (theoryContent) {
      theoryContent.addEventListener("input", (e) => {
        if (e.target.id === "iv-search-input") {
          state.ivSearch = e.target.value;
          const tbody = document.getElementById("iv-table-body");
          const countEl = document.getElementById("iv-count-label");
          const filtered = getFilteredIrregularVerbs();
          const total = (DATA.irregularVerbs || []).length;
          if (tbody) tbody.innerHTML = buildIrregularRowsHtml(filtered);
          if (countEl) countEl.textContent = `Đang hiển thị ${filtered.length} / ${total} động từ`;
          return;
        }
        if (e.target.id === "unit-vocab-search") {
          const q = (e.target.value || "").trim().toLowerCase();
          const rows = theoryContent.querySelectorAll("tr[data-vocab-row]");
          let shown = 0;
          rows.forEach((row) => {
            const matched = !q || row.textContent.toLowerCase().includes(q);
            row.classList.toggle("is-hidden", !matched);
            if (matched) shown += 1;
          });
          const countEl = document.getElementById("unit-vocab-count");
          if (countEl) {
            countEl.textContent = q
              ? `Hiển thị ${shown} / ${rows.length} từ`
              : `Tổng ${rows.length} mục từ vựng`;
          }
        }
      });

      theoryContent.addEventListener("click", (e) => {
        const anchorBtn = e.target.closest("[data-unit-anchor]");
        if (anchorBtn) {
          const targetEl = document.getElementById(anchorBtn.dataset.unitAnchor);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        const grpBtn = e.target.closest("[data-iv-group]");
        if (grpBtn) {
          state.ivFilter = grpBtn.dataset.ivGroup;
          renderTheoryStudio();
          return;
        }
        if (e.target.id === "iv-mask-toggle") {
          state.ivMask = !state.ivMask;
          state.ivRevealed = {};
          renderTheoryStudio();
          return;
        }
        const revBtn = e.target.closest("[data-iv-reveal]");
        if (revBtn) {
          state.ivRevealed[revBtn.dataset.ivReveal] = true;
          renderTheoryStudio();
          return;
        }
        const jumpUnitBtn = e.target.closest("[data-jump-unit-drill]");
        if (jumpUnitBtn) {
          const u = jumpUnitBtn.dataset.jumpUnitDrill;
          state.activePart = "g1";
          state.drillFilter = String(u);
          state.drillSkill = "all";
          state.drillLimit = DRILL_PAGE_SIZE;
          document.querySelectorAll('.filter-bar [data-unit]').forEach((c) => {
            c.classList.toggle("is-active", c.dataset.unit === state.drillFilter);
          });
          document.querySelectorAll('#skill-filter-bar [data-skill]').forEach((c) => {
            c.classList.toggle("is-active", c.dataset.skill === "all");
          });
          switchView("drill");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const jumpPartBtn = e.target.closest("[data-jump-part]");
        if (jumpPartBtn) {
          state.activePart = jumpPartBtn.dataset.jumpPart;
          switchView("drill");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const jumpTheoryBtn = e.target.closest("[data-jump-theory]");
        if (jumpTheoryBtn) {
          state.activeTheoryId = jumpTheoryBtn.dataset.jumpTheory;
          saveState();
          renderTheoryStudio();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const jumpExamBtn = e.target.closest("[data-jump-exam]");
        if (jumpExamBtn) {
          state.activeExamId = jumpExamBtn.dataset.jumpExam;
          saveState();
          renderExamSwitcher();
          renderAllExamSections();
          updateProgress();
          switchView("exam");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    // 9-Part Hub Navigation
    const partNav = document.getElementById("part-hub-nav");
    if (partNav) {
      partNav.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-part]");
        if (!btn) return;
        state.activePart = btn.dataset.part;
        stopAudio();
        saveState();
        renderPartPractice();
      });
    }

    const resetPartBtn = document.getElementById("reset-part-btn");
    if (resetPartBtn) {
      resetPartBtn.addEventListener("click", () => {
        const ap = state.activePart;
        if (ap === "g1") {
          state.drillAnswers = {};
        } else if (ap === "w2") {
          state.essays[state.essayChoice] = "";
        } else {
          const ids = [];
          const exams = DATA.exams || [];
          if (ap === "l1" || ap === "l2" || ap === "l3") {
            const idx = ap === "l1" ? 0 : ap === "l2" ? 1 : 2;
            exams.forEach((ex) => {
              const part = ex.listening && ex.listening[idx];
              if (part) (part.questions || []).forEach((q) => ids.push(q.id));
            });
          } else if (ap === "r2" || ap === "r3" || ap === "r4") {
            const idx = ap === "r2" ? 0 : ap === "r3" ? 1 : 2;
            exams.forEach((ex) => {
              const part = ex.reading && ex.reading[idx];
              if (part) (part.questions || []).forEach((q) => ids.push(q.id));
            });
          } else if (ap === "w1") {
            getWritingPart1Pool().forEach((q) => ids.push(q.id));
          }
          ids.forEach((id) => {
            delete state.partAnswers[id];
            delete state.partCheckedGaps[id];
          });
        }
        saveState();
        updateProgress();
        renderPartPractice();
      });
    }

    // Drill filters & pagination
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
        state.drillOrder = shuffle(getVocabGrammarPool());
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
        state.drillLimit = state.drillOrder.length;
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

    // Delegated change events (MCQ radios & Matching selects)
    document.getElementById("main-content").addEventListener("change", (e) => {
      const radio = e.target.closest('input[type="radio"]');
      if (radio) {
        const qid = radio.dataset.qid;
        const scope = radio.dataset.scope;
        const val = parseInt(radio.value, 10);

        if (scope === "exam") {
          state.answers[qid] = val;
          const qObj = getActiveGradableQuestions().find((x) => x.id === qid);
          if (qObj && state.instantCheck && val !== qObj.answer) {
            state.mistakes.add(qid);
          }
          saveState();
          const card = radio.closest(".q-item");
          if (card && qObj && state.instantCheck) {
            card.outerHTML = renderMcqItem(qObj, "exam", true);
          } else {
            const grid = radio.closest(".options-grid");
            if (grid) {
              grid.querySelectorAll(".opt-label").forEach((l) => l.classList.remove("is-selected"));
              radio.closest(".opt-label").classList.add("is-selected");
            }
          }
          updateProgress();
        } else if (scope === "part") {
          state.partAnswers[qid] = val;
          const qObj = getAllMcqQuestions().find((x) => x.id === qid);
          if (qObj) {
            if (val !== qObj.answer) state.mistakes.add(qid);
            saveState();
            updateProgress();
            const card = radio.closest(".q-item");
            if (card) card.outerHTML = renderMcqItem(qObj, "part", true);
          }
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
        return;
      }

      const partMatchSelect = e.target.closest("select[data-part-match-qid]");
      if (partMatchSelect) {
        state.partAnswers[partMatchSelect.dataset.partMatchQid] = partMatchSelect.value;
        saveState();
        renderPartPractice();
        return;
      }

      const matchSelect = e.target.closest("select[data-match-qid]");
      if (matchSelect) {
        const qid = matchSelect.dataset.matchQid;
        state.answers[qid] = matchSelect.value;
        saveState();
        renderListening();
        updateProgress();
      }
    });

    // Delegated input events (Gap-fill & Essay)
    document.getElementById("main-content").addEventListener("input", (e) => {
      const partGapInput = e.target.closest("input[data-part-gap-qid]");
      if (partGapInput) {
        const qid = partGapInput.dataset.partGapQid;
        state.partAnswers[qid] = partGapInput.value;
        if (state.partCheckedGaps[qid]) delete state.partCheckedGaps[qid];
        saveState();
        return;
      }

      const gapInput = e.target.closest("input[data-gap-qid]");
      if (gapInput) {
        const qid = gapInput.dataset.gapQid;
        state.answers[qid] = gapInput.value;
        if (state.checkedGaps[qid]) delete state.checkedGaps[qid];
        saveState();
        updateProgress();
        return;
      }

      if (e.target.matches("input.audio-seek")) {
        const pid = e.target.dataset.seekPart;
        const isFree = e.target.dataset.seekFree === "1";
        if (audioPlayer.el && audioPlayer.partId === pid && audioPlayer.freeMode === isFree && isFinite(audioPlayer.el.duration)) {
          audioPlayer.el.currentTime = (parseFloat(e.target.value) / 100) * audioPlayer.el.duration;
        }
        return;
      }

      if (e.target.id === "essay-textarea" || e.target.id === "part-essay-textarea") {
        const isPart = e.target.id === "part-essay-textarea";
        const activePrompt = isPart
          ? (DATA.writingPart2.find((p) => p.id === state.essayChoice) || DATA.writingPart2[0])
          : getActiveExamEssayPrompt();
        const text = e.target.value;
        if (activePrompt) state.essays[activePrompt.id] = text;
        saveState();
        const wc = countWords(text);
        const counter = document.getElementById(isPart ? "part-essay-word-counter" : "essay-word-counter");
        if (counter) {
          counter.textContent = `Số từ: ${wc} / 50+`;
          counter.classList.toggle("is-ok", wc >= 50);
        }

        if (activePrompt) {
          const attr = isPart ? "data-part-rubric-id" : "data-rubric-id";
          activePrompt.rubric.forEach((r) => {
            const el = document.querySelector(`[${attr}="${r.id}"]`);
            if (el) {
              const met = r.check(text, wc);
              el.classList.toggle("is-met", met);
              el.textContent = `${met ? "✓" : "○"} ${r.label}`;
            }
          });
        }
      }
    });

    // Delegated clicks (Play audio, transcript, check single gap, essay tabs, sample toggle)
    document.getElementById("main-content").addEventListener("click", (e) => {
      const partFmtChip = e.target.closest("[data-w1-fmt]");
      if (partFmtChip) {
        state.w1FormatFilter = partFmtChip.dataset.w1Fmt;
        renderPartPractice();
        return;
      }

      const checkPartBtn = e.target.closest("[data-check-part-gap]");
      if (checkPartBtn) {
        state.partCheckedGaps[checkPartBtn.dataset.checkPartGap] = true;
        saveState();
        renderPartPractice();
        return;
      }

      const playPartBtn = e.target.closest("[data-play-part-practice]");
      if (playPartBtn) {
        const pid = playPartBtn.dataset.playPartPractice;
        let foundPart = null;
        (DATA.exams || []).forEach((ex) => {
          const p = (ex.listening || []).find((x) => x.id === pid);
          if (p) foundPart = p;
        });
        if (foundPart) playListeningPart(foundPart, true);
        return;
      }

      const transPartBtn = e.target.closest("[data-toggle-part-transcript]");
      if (transPartBtn) {
        const box = document.getElementById(`part-transcript-${transPartBtn.dataset.togglePartTranscript}`);
        if (box) box.classList.toggle("is-hidden");
        return;
      }

      const partEssayTab = e.target.closest("[data-part-essay-tab]");
      if (partEssayTab) {
        state.essayChoice = partEssayTab.dataset.partEssayTab;
        saveState();
        renderPartPractice();
        return;
      }

      if (e.target.id === "part-toggle-sample-btn") {
        const box = document.getElementById("part-essay-sample-box");
        if (box) box.classList.toggle("is-hidden");
        return;
      }

      const checkBtn = e.target.closest("[data-check-gap]");
      if (checkBtn) {
        const qid = checkBtn.dataset.checkGap;
        state.checkedGaps[qid] = true;
        saveState();
        if (state.currentSection === "listening") renderListening();
        else if (state.currentSection === "reading") renderReading();
        else if (state.currentSection === "writing") renderWriting();
        return;
      }

      const playBtn = e.target.closest("[data-play-part]");
      if (playBtn) {
        const pid = playBtn.dataset.playPart;
        const ex = getActiveExam();
        const part = ex && ex.listening.find((p) => p.id === pid);
        if (part) playListeningPart(part, false);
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
        if (strict && !isExamSubmitted()) {
          const st = document.getElementById(`audio-status-${pid}`);
          if (st) st.textContent = "Hãy bỏ tích 'Giới hạn nghe 2 lần' ở cột trái hoặc bấm Tổng kết để xem Transcript.";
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
    state.drillOrder = getVocabGrammarPool();
    loadState();
    initVoices();
    renderTimer();
    renderExamSwitcher();
    renderAllExamSections();
    renderTheoryStudio();
    updateProgress();
    bindEvents();
    const instantToggle = document.getElementById("instant-check-toggle");
    if (instantToggle) instantToggle.checked = state.instantCheck;
    switchSection(state.currentSection || "listening", true);
    switchView(state.currentView || "guide", true);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
