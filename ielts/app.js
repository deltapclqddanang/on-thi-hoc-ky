/* ==========================================================================
   IELTS 6.0 Exam Studio v4 — Computer-Delivered 4 Skills + 192 CEFR + .ics
   ========================================================================== */

(function () {
  "use strict";

  const CORE = window.IELTS_CORE;
  const VOCAB = window.IELTS_VOCAB || [];
  const VOCAB_META = window.IELTS_VOCAB_META || null;
  const EXAMS = window.IELTS_EXAMS;
  if (!CORE || !EXAMS) return;

  const STORAGE_KEY = "ielts_exam_studio_v3";
  const THEME_KEY = "ielts_coach_theme";
  const RING_CIRC = 2 * Math.PI * 28;

  const defaultState = {
    selectedWeekId: CORE.weeks[0].id,
    selectedDayId: CORE.weeks[0].days[0].id,
    checks: {},
    freezes: {},
    knownVocab: {},
    vocabLevel: "all",
    vocabTopic: "all",
    fcIndex: 0,
    fcFlipped: false,
    voicePreset: "uk-f",
    voiceName: "",
    voiceRate: 0.95,
    listenPartFilter: "all",
    listenExamMode: false,
    selectedLabId: EXAMS.listeningLabs[0].id,
    labInputs: {},
    labChecked: {},
    labPlayedCount: {},
    selectedReadingId: EXAMS.readingPassages[0].id,
    readingAnswers: {},
    readingChecked: {},
    readingHighlights: {},
    selectedWritingId: EXAMS.writingPrompts[0].id,
    writingDrafts: {},
    selectedSpeakingId: EXAMS.speakingSets[0].id,
    selectedSpeakingPart: "p1",
    speakingSubMode: "exam",
    speakingPrepNote: ""
  };

  let state = loadState();
  let availableVoices = [];
  const dictAudioCache = new Map();
  let dialogueAbort = false;
  let toastTimeout = null;

  // Timers
  let mainTimer = createTimer(90, "timer-display", "timer-icon-play", "Hết giờ block học!");
  let readTimer = createTimer(20, "reading-timer-val", null, "Hết 20 phút làm Reading!");
  let writeTimer = createTimer(40, "writing-timer-val", null, "Hết giờ làm bài Writing!");
  let part2PrepInterval = null;

  // Audio / Mic / Speech state
  let mediaRecorder = null;
  let recChunks = [];
  let recStream = null;
  let recInterval = null;
  let recStartAt = 0;
  let audioCtx = null;
  let analyser = null;
  let waveRaf = null;
  let recognition = null;
  let liveTranscript = "";
  let interimTranscript = "";
  let targetCheckSentence = "";

  // ---------- Storage & Helpers ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        checks: parsed.checks || {},
        freezes: parsed.freezes || {},
        knownVocab: parsed.knownVocab || {},
        labInputs: parsed.labInputs || {},
        labChecked: parsed.labChecked || {},
        labPlayedCount: parsed.labPlayedCount || {},
        readingAnswers: parsed.readingAnswers || {},
        readingChecked: parsed.readingChecked || {},
        readingHighlights: parsed.readingHighlights || {},
        writingDrafts: parsed.writingDrafts || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Trình duyệt không đủ bộ nhớ lưu tạm.");
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { el.hidden = true; }, 2800);
  }

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg || "Đã sao chép.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(msg || "Đã sao chép.");
    }
  }

  function formatMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(totalSec / 60)).padStart(2, "0")}:${String(totalSec % 60).padStart(2, "0")}`;
  }

  function playChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.22;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    } catch {
      // Ignore audio policy block
    }
  }

  function createTimer(defaultMin, displayId, iconId, endMsg) {
    let minutes = defaultMin;
    let remainingMs = defaultMin * 60 * 1000;
    let endAt = null;
    let interval = null;

    function update() {
      const el = document.getElementById(displayId);
      if (endAt) {
        remainingMs = Math.max(0, endAt - Date.now());
        if (remainingMs === 0) {
          stop();
          playChime();
          showToast(endMsg);
        }
      }
      if (el) el.textContent = formatMs(remainingMs);
      if (iconId) {
        const icon = document.getElementById(iconId);
        if (icon) {
          icon.innerHTML = endAt
            ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
            : '<polygon points="6 4 20 12 6 20 6 4"/>';
        }
      }
    }

    function start() {
      if (remainingMs <= 0) remainingMs = minutes * 60 * 1000;
      endAt = Date.now() + remainingMs;
      clearInterval(interval);
      interval = setInterval(update, 500);
      update();
    }

    function stop() {
      if (endAt) {
        remainingMs = Math.max(0, endAt - Date.now());
        endAt = null;
      }
      clearInterval(interval);
      interval = null;
      update();
    }

    function reset(newMin) {
      stop();
      if (newMin) minutes = newMin;
      remainingMs = minutes * 60 * 1000;
      update();
    }

    function toggle() {
      if (endAt) stop();
      else start();
      return Boolean(endAt);
    }

    return { start, stop, reset, toggle, update, isRunning: () => Boolean(endAt) };
  }

  // ---------- Theme & Tabs ----------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === `panel-${tabId}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Neural Voice Studio Engine ----------
  function scoreVoice(v) {
    const n = (v.name || "").toLowerCase();
    let s = 0;
    if (n.includes("natural") || n.includes("online") || n.includes("neural")) s += 50;
    if (n.includes("google")) s += 35;
    if (n.includes("libby") || n.includes("sonia") || n.includes("ryan") || n.includes("aria") || n.includes("jenny")) s += 20;
    if ((v.lang || "").startsWith("en-GB")) s += 10;
    return s;
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    availableVoices = (window.speechSynthesis.getVoices() || [])
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));
    renderVoiceBars();
  }

  function pickVoiceForPreset(preset) {
    if (!availableVoices.length) return null;
    if (state.voiceName) {
      const exact = availableVoices.find((v) => v.name === state.voiceName);
      if (exact) return exact;
    }
    const wantLang = preset.startsWith("uk") ? "en-GB" : preset.startsWith("au") ? "en-AU" : "en-US";
    const wantMale = preset.endsWith("-m");
    const byLang = availableVoices.filter((v) => v.lang.toLowerCase().startsWith(wantLang.toLowerCase()));
    const pool = byLang.length ? byLang : availableVoices;
    if (wantMale) {
      const male = pool.find((v) => /ryan|george|daniel|david|guy|mark|male/i.test(v.name));
      if (male) return male;
    } else {
      const fem = pool.find((v) => /libby|sonia|hazel|aria|jenny|samantha|zira|natasha|female/i.test(v.name));
      if (fem) return fem;
    }
    return pool[0];
  }

  function speakText(text, customRate, presetOverride) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
      return;
    }
    dialogueAbort = true;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoiceForPreset(presetOverride || state.voicePreset);
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-GB"; }
    u.rate = customRate || state.voiceRate || 0.95;
    window.speechSynthesis.speak(u);
  }

  async function playRealWordAudio(headword, fallbackText) {
    if (!headword) { speakText(fallbackText); return; }
    const key = headword.toLowerCase();
    try {
      let url = dictAudioCache.get(key);
      if (url === undefined) {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`);
        if (res.ok) {
          const json = await res.json();
          const ph = (json[0] && json[0].phonetics) || [];
          const uk = ph.find((p) => p.audio && p.audio.includes("-uk")) || ph.find((p) => p.audio);
          url = uk ? uk.audio : null;
        } else { url = null; }
        dictAudioCache.set(key, url);
      }
      if (url) { await new Audio(url).play(); return; }
    } catch { /* fallback below */ }
    speakText(fallbackText || headword);
  }

  function renderVoiceBarInto(slotId) {
    const slot = document.getElementById(slotId);
    if (!slot) return;
    const presets = [
      { id: "uk-f", label: "Anh-Anh Nữ (IELTS)" },
      { id: "uk-m", label: "Anh-Anh Nam" },
      { id: "us-f", label: "Anh-Mỹ Nữ" },
      { id: "au-f", label: "Anh-Úc" }
    ];
    const rates = [0.75, 0.9, 1.0, 1.15];
    const opts = availableVoices.length
      ? ['<option value="">Tự chọn giọng HD tốt nhất</option>']
          .concat(availableVoices.slice(0, 20).map((v) => `<option value="${esc(v.name)}" ${state.voiceName === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`))
          .join("")
      : '<option value="">Giọng mặc định thiết bị</option>';

    slot.innerHTML = `
      <div class="voice-bar-group">
        <span class="muted-sm" style="font-weight:700">Giọng đọc:</span>
        ${presets.map((p) => `<button type="button" class="chip ${state.voicePreset === p.id && !state.voiceName ? "is-active" : ""}" data-vpreset="${p.id}">${esc(p.label)}</button>`).join("")}
      </div>
      <div class="voice-bar-group">
        <select class="studio-select v-sel" aria-label="Chọn giọng cụ thể">${opts}</select>
        ${rates.map((r) => `<button type="button" class="chip ${Number(state.voiceRate) === r ? "is-active" : ""}" data-vrate="${r}">${r}x</button>`).join("")}
      </div>`;

    slot.querySelectorAll("[data-vpreset]").forEach((b) => {
      b.addEventListener("click", () => {
        state.voicePreset = b.dataset.vpreset;
        state.voiceName = "";
        saveState();
        renderVoiceBars();
        speakText("Good morning, let us begin your IELTS practice clearly.");
      });
    });
    slot.querySelector(".v-sel").addEventListener("change", (e) => {
      state.voiceName = e.target.value;
      saveState();
      renderVoiceBars();
    });
    slot.querySelectorAll("[data-vrate]").forEach((b) => {
      b.addEventListener("click", () => {
        state.voiceRate = Number(b.dataset.vrate);
        saveState();
        renderVoiceBars();
      });
    });
  }

  function renderVoiceBars() {
    renderVoiceBarInto("voice-bar-listen");
    renderVoiceBarInto("voice-bar-speak");
  }

  // ---------- TAB 1: Today & Streak ----------
  function getActiveWeek() { return CORE.weeks.find((w) => w.id === state.selectedWeekId) || CORE.weeks[0]; }
  function getAllDays() { return CORE.weeks.flatMap((w) => w.days); }
  function getActiveDay() {
    const w = getActiveWeek();
    return w.days.find((d) => d.id === state.selectedDayId) || w.days[0];
  }

  function getDayStatus(dayId) {
    if (state.freezes[dayId]) return "freeze";
    const c = state.checks[dayId] || {};
    const n = Object.values(c).filter(Boolean).length;
    if (n >= 3 && c.anki && (c.speak || c.listen)) return "pass";
    if (n > 0) return "partial";
    return "none";
  }

  function computeStreakSummary() {
    let current = 0, best = 0, passedDays = 0, miss = 0;
    const week = getActiveWeek();
    const freezeWeek = week.days.filter((d) => state.freezes[d.id]).length;
    for (const d of getAllDays()) {
      const st = getDayStatus(d.id);
      if (st === "pass") { passedDays++; current++; best = Math.max(best, current); miss = 0; }
      else if (st === "freeze") { miss = 0; }
      else { miss++; if (current > 0 && miss >= 2) current = 0; }
    }
    return { current, best, passedDays, freezeWeek };
  }

  function statusLabel(st) {
    if (st === "pass") return { text: "Đạt KPI", cls: "status-ok" };
    if (st === "freeze") return { text: "Đóng băng", cls: "status-ice" };
    if (st === "partial") return { text: "Đang làm", cls: "status-warn" };
    return { text: "Chưa tick", cls: "" };
  }

  function renderTodayTab() {
    const week = getActiveWeek();
    const day = getActiveDay();
    const c = state.checks[day.id] || {};
    const doneCount = day.blocks.filter((b) => c[b.id]).length;
    const streak = computeStreakSummary();
    const knownCount = Object.values(state.knownVocab).filter(Boolean).length;
    const daysLeft = Math.max(0, Math.ceil((new Date(CORE.meta.examTargetDate).getTime() - Date.now()) / 86400000));

    document.getElementById("streak-count").textContent = `${streak.current} ngày`;
    document.getElementById("today-ring-fg").style.strokeDashoffset = (RING_CIRC * (1 - doneCount / day.blocks.length)).toFixed(2);
    document.getElementById("today-ring-text").textContent = `${doneCount}/${day.blocks.length}`;
    document.getElementById("week-heading").textContent = week.title;
    document.getElementById("week-sub").innerHTML = `${esc(week.subtitle)} · Còn <strong>${daysLeft}</strong> ngày tới 06/2027`;

    document.getElementById("week-switch").innerHTML = CORE.weeks
      .map((w) => `<button type="button" class="chip ${w.id === week.id ? "is-active" : ""}" data-wid="${w.id}">Tuần ${w.weekNumber}</button>`)
      .join("");
    document.querySelectorAll("[data-wid]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedWeekId = b.dataset.wid;
        state.selectedDayId = getActiveWeek().days[0].id;
        saveState();
        renderTodayTab();
      });
    });

    document.getElementById("today-overview-strip").innerHTML = `
      <div class="ov-card"><span>Hôm nay học gì</span><strong>${esc(day.dayLabel)} (${doneCount}/4 block)</strong></div>
      <div class="ov-card"><span>Chuỗi tới đâu</span><strong>${streak.current} ngày (Kỷ lục: ${streak.best})</strong></div>
      <div class="ov-card"><span>Từ vựng (Anki + Web)</span><strong>${knownCount} / ${VOCAB.length} cụm</strong></div>
      <div class="ov-card"><span>Cổng Band hiện tại</span><strong>${esc(CORE.meta.currentGate)}</strong></div>`;

    document.getElementById("day-strip").innerHTML = week.days
      .map((d) => {
        const lbl = statusLabel(getDayStatus(d.id));
        const sel = d.id === day.id;
        return `
          <button type="button" class="day-pill ${sel ? "is-selected" : ""}" data-day="${d.id}" role="tab" aria-selected="${sel}">
            <span class="day-pill-top"><span>${esc(d.date)}</span><span class="status-dot ${lbl.cls}">${esc(lbl.text)}</span></span>
            <span class="day-pill-name">${esc(d.dayLabel.split("·")[0].trim())}</span>
          </button>`;
      })
      .join("");
    document.querySelectorAll(".day-pill").forEach((b) => {
      b.addEventListener("click", () => { state.selectedDayId = b.dataset.day; saveState(); renderTodayTab(); });
    });

    const isFrozen = Boolean(state.freezes[day.id]);
    const blocksHtml = day.blocks
      .map((b) => `
        <div class="block-row ${c[b.id] ? "is-done" : ""}">
          <input type="checkbox" class="block-check" data-block="${b.id}" ${c[b.id] ? "checked" : ""} aria-label="Xong ${esc(b.title)}" />
          <div>
            <div class="block-meta"><span class="mono block-time">${esc(b.time)}</span><span class="block-skill">${esc(b.skill)}</span></div>
            <p class="block-title">${esc(b.title)}</p>
            <p class="block-detail">${esc(b.detail)}</p>
          </div>
          <button type="button" class="btn btn-sm btn-primary jump-tab-btn" data-jump="${esc(b.tab)}">Vào phòng ${esc(b.skill)}</button>
        </div>`)
      .join("");

    const ws = document.getElementById("day-workspace");
    ws.innerHTML = `
      <div class="day-banner">
        <div>
          <h2>${esc(day.dayLabel)} (${esc(day.date)}) — ${esc(day.theme)}</h2>
          <span class="kpi-chip">KPI sàn: ${esc(day.kpiSummary)}</span>
        </div>
        <button type="button" class="btn btn-sm ${isFrozen ? "btn-primary" : ""}" id="toggle-freeze-btn">
          ${isFrozen ? "Bỏ Đóng băng" : `Đóng băng (${streak.freezeWeek}/1 tuần)`}
        </button>
      </div>
      <div class="blocks-list">${blocksHtml}</div>`;

    ws.querySelectorAll(".block-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (!state.checks[day.id]) state.checks[day.id] = {};
        state.checks[day.id][cb.dataset.block] = cb.checked;
        saveState();
        renderTodayTab();
        renderStreakDialog();
      });
    });
    ws.querySelectorAll(".jump-tab-btn").forEach((b) => {
      b.addEventListener("click", () => switchTab(b.dataset.jump));
    });
    document.getElementById("toggle-freeze-btn").addEventListener("click", () => {
      if (!isFrozen && streak.freezeWeek >= 1) {
        showToast("Đã dùng hết 1 lượt Đóng băng tuần này!");
        return;
      }
      state.freezes[day.id] = !isFrozen;
      saveState();
      renderTodayTab();
      renderStreakDialog();
    });

    const allDays = getAllDays();
    const idx = allDays.findIndex((x) => x.id === day.id);
    const nextDays = allDays.slice(idx + 1, idx + 4);
    document.getElementById("upcoming-days-grid").innerHTML = nextDays.length
      ? nextDays
          .map(
            (nd) => `
          <article class="upcoming-card">
            <h3>${esc(nd.dayLabel)} (${esc(nd.date)})</h3>
            <p class="muted-sm">${esc(nd.theme)}</p>
            <p class="muted-sm" style="margin-top:6px"><strong>KPI:</strong> ${esc(nd.kpiSummary)}</p>
          </article>`
          )
          .join("")
      : '<p class="muted-sm">Đã tới ngày cuối tuần 4 (chuẩn bị Sát hạch Cổng 1).</p>';
  }

  function copyTodayReport() {
    const week = getActiveWeek();
    const day = getActiveDay();
    const c = state.checks[day.id] || {};
    const done = day.blocks.filter((b) => c[b.id]).map((b) => b.skill);
    const streak = computeStreakSummary();
    const knownCount = Object.values(state.knownVocab).filter(Boolean).length;
    const msg = `Check-in Tuần ${week.weekNumber} - ${day.dayLabel} (${day.date}):
- Hoàn thành ${done.length}/4 block: ${done.join(", ") || "Chưa tick"}
- Từ vựng thuộc: ${knownCount}/${VOCAB.length} cụm
- Chuỗi Streak: ${streak.current} ngày (Tổng ngày đạt: ${streak.passedDays})`;
    copyText(msg, "Đã copy Báo cáo! Dán vào Antigravity để thầy cập nhật.");
  }

  // ---------- TAB 2: LISTENING ROOM (10 Labs = 40 Questions) ----------
  async function playDialogueLines(lines, statusNode, labId) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ phát thoại.");
      return;
    }
    if (state.listenExamMode && (state.labPlayedCount[labId] || 0) >= 1) {
      showToast("Chế độ Thi Thật: mỗi bài chỉ được nghe ĐÚNG 1 LẦN!");
      return;
    }
    state.labPlayedCount[labId] = (state.labPlayedCount[labId] || 0) + 1;
    saveState();

    dialogueAbort = false;
    window.speechSynthesis.cancel();
    for (let i = 0; i < lines.length; i++) {
      if (dialogueAbort) break;
      const line = lines[i];
      if (statusNode) statusNode.textContent = `Đang phát lượt ${i + 1}/${lines.length} (${line.speaker === "M" ? "Nam" : "Nữ"})...`;
      await new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(line.text);
        const v = pickVoiceForPreset(line.speaker === "M" ? "uk-m" : "uk-f");
        if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-GB"; }
        u.rate = state.voiceRate || 0.95;
        u.onend = resolve;
        u.onerror = resolve;
        window.speechSynthesis.speak(u);
      });
    }
    if (statusNode && !dialogueAbort) statusNode.textContent = "Đã phát xong đoạn băng!";
  }

  function renderListeningLabs() {
    const filtered = EXAMS.listeningLabs.filter((l) => state.listenPartFilter === "all" || l.part === state.listenPartFilter);
    const lab = filtered.find((l) => l.id === state.selectedLabId) || filtered[0];
    state.selectedLabId = lab.id;

    const inputs = state.labInputs[lab.id] || {};
    const checked = Boolean(state.labChecked[lab.id]);
    const played = state.labPlayedCount[lab.id] || 0;
    const lockedByExam = state.listenExamMode && played >= 1;

    let okCount = 0;
    const qsHtml = lab.questions
      .map((q) => {
        const val = inputs[q.id] || "";
        const norm = val.trim().toLowerCase().replace(/\s+/g, " ");
        const isOk = checked && q.answers.includes(norm);
        if (isOk) okCount++;
        return `
          <div class="lab-q-row ${checked ? (isOk ? "is-correct" : "is-wrong") : ""}">
            <span>${esc(q.prompt)}</span>
            <input type="text" value="${esc(val)}" data-qid="${esc(q.id)}" placeholder="Nhập đáp án..." aria-label="${esc(q.prompt)}" />
            ${checked ? `<div class="lab-explain"><strong>${isOk ? "Đúng" : `Sai (Đáp án: ${esc(q.answers[0])})`}:</strong> ${esc(q.explain)}</div>` : ""}
          </div>`;
      })
      .join("");

    const box = document.getElementById("listening-lab-box");
    box.innerHTML = `
      <div class="lab-sidebar">
        ${filtered
          .map(
            (item) => `
          <button type="button" class="lab-pick ${item.id === lab.id ? "is-active" : ""}" data-lid="${esc(item.id)}">
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.level)}</span>
          </button>`
          )
          .join("")}
      </div>
      <article class="lab-card">
        <div class="voice-head">
          <div>
            <h3>${esc(lab.title)}</h3>
            <p class="muted-sm">${esc(lab.level)} · <strong>${esc(lab.instruction)}</strong></p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm btn-primary" id="lab-play-btn" ${lockedByExam ? "disabled" : ""}>${lockedByExam ? "Đã nghe 1 lần (Thi Thật)" : "Phát đoạn băng"}</button>
            <button type="button" class="btn btn-sm" id="lab-stop-btn" ${state.listenExamMode ? "disabled" : ""}>Dừng</button>
          </div>
        </div>
        <p class="muted-sm" id="lab-play-status" style="margin-bottom:8px">${state.listenExamMode ? "Thi Thật ĐANG BẬT: mỗi đề chỉ phát 1 lần và khóa Transcript đến khi nộp." : "Chế độ Luyện Tập: có thể nghe lại và xem Transcript."}</p>
        ${qsHtml}
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px">
          <button type="button" class="btn btn-sm btn-primary" id="lab-grade-btn">Chấm gắt theo luật Cambridge</button>
          <button type="button" class="btn btn-sm" id="lab-script-toggle" ${state.listenExamMode && !checked ? "disabled" : ""}>Xem / Ẩn Transcript</button>
          ${checked ? `<strong class="mono">Điểm bài này: ${okCount}/${lab.questions.length}</strong>` : ""}
        </div>
        <div class="lab-script" id="lab-script-box" hidden>
          ${lab.dialogue.map((line) => `<p><strong>${line.speaker === "M" ? "Nam" : "Nữ"}:</strong> ${esc(line.text)}</p>`).join("")}
        </div>
      </article>`;

    box.querySelectorAll("[data-lid]").forEach((b) => {
      b.addEventListener("click", () => {
        dialogueAbort = true;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        state.selectedLabId = b.dataset.lid;
        saveState();
        renderListeningLabs();
      });
    });
    box.querySelectorAll("[data-qid]").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (!state.labInputs[lab.id]) state.labInputs[lab.id] = {};
        state.labInputs[lab.id][inp.dataset.qid] = inp.value;
        saveState();
      });
    });
    document.getElementById("lab-play-btn").addEventListener("click", () => {
      playDialogueLines(lab.dialogue, document.getElementById("lab-play-status"), lab.id).then(() => {
        if (state.listenExamMode) renderListeningLabs();
      });
    });
    document.getElementById("lab-stop-btn").addEventListener("click", () => {
      dialogueAbort = true;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      document.getElementById("lab-play-status").textContent = "Đã dừng phát.";
    });
    document.getElementById("lab-grade-btn").addEventListener("click", () => {
      state.labChecked[lab.id] = true;
      saveState();
      renderListeningLabs();
    });
    document.getElementById("lab-script-toggle").addEventListener("click", () => {
      const s = document.getElementById("lab-script-box");
      s.hidden = !s.hidden;
    });
  }

  function initListeningControls() {
    const modeBtn = document.getElementById("listen-exam-mode-btn");
    const syncBtn = () => {
      modeBtn.classList.toggle("is-active", state.listenExamMode);
      modeBtn.setAttribute("aria-pressed", state.listenExamMode ? "true" : "false");
      modeBtn.textContent = `Chế độ Thi Thật: ${state.listenExamMode ? "BẬT" : "TẮT"}`;
    };
    syncBtn();
    modeBtn.addEventListener("click", () => {
      state.listenExamMode = !state.listenExamMode;
      saveState();
      syncBtn();
      renderListeningLabs();
    });

    document.querySelectorAll("[data-lpart]").forEach((c) => {
      c.addEventListener("click", () => {
        state.listenPartFilter = c.dataset.lpart;
        document.querySelectorAll("[data-lpart]").forEach((x) => x.classList.remove("is-active"));
        c.classList.add("is-active");
        saveState();
        renderListeningLabs();
      });
    });
  }

  // ---------- TAB 3: READING SPLIT-SCREEN ROOM ----------
  function renderReadingRoom() {
    const passage = EXAMS.readingPassages.find((p) => p.id === state.selectedReadingId) || EXAMS.readingPassages[0];
    document.getElementById("reading-tabs").innerHTML = EXAMS.readingPassages
      .map((p, idx) => `<button type="button" class="chip ${p.id === passage.id ? "is-active" : ""}" data-rid="${p.id}">Passage ${idx + 1} (${p.questions.length} câu)</button>`)
      .join("");
    document.querySelectorAll("[data-rid]").forEach((b) => {
      b.addEventListener("click", () => { state.selectedReadingId = b.dataset.rid; saveState(); renderReadingRoom(); });
    });

    document.getElementById("reading-passage-title").textContent = passage.title;
    const bodyEl = document.getElementById("reading-passage-text");
    const savedHtml = state.readingHighlights[passage.id];
    bodyEl.innerHTML = savedHtml || passage.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");

    const ans = state.readingAnswers[passage.id] || {};
    const checked = Boolean(state.readingChecked[passage.id]);
    let okCount = 0;

    document.getElementById("reading-q-meta").textContent = `${passage.level}`;
    document.getElementById("reading-questions-list").innerHTML = passage.questions
      .map((q, idx) => {
        const val = ans[q.id] || "";
        const norm = val.trim().toLowerCase();
        const isOk = checked && (q.type === "gap" ? q.answers.includes(norm) : val === q.answer);
        if (isOk) okCount++;
        const cls = checked ? (isOk ? "is-correct" : "is-wrong") : "";

        let controlHtml = "";
        if (q.type === "gap") {
          controlHtml = `<input type="text" class="r-gap-input" data-rq="${q.id}" value="${esc(val)}" placeholder="Nhập 1 từ..." />`;
        } else {
          controlHtml = `<div class="r-opts">${q.options
            .map(
              (opt) => `
              <label class="r-opt-lbl">
                <input type="radio" name="rq_${passage.id}_${q.id}" value="${esc(opt)}" ${val === opt ? "checked" : ""} data-rq="${q.id}" />
                <span>${esc(opt)}</span>
              </label>`
            )
            .join("")}</div>`;
        }

        const correctStr = q.type === "gap" ? q.answers[0] : q.answer;
        return `
          <div class="r-question ${cls}" id="rq-node-${q.id}">
            <p class="r-q-prompt">${esc(q.prompt)}</p>
            ${controlHtml}
            ${checked ? `<p class="muted-sm" style="margin-top:6px"><strong>${isOk ? "Đúng" : `Sai (Đáp án: ${esc(correctStr)})`}:</strong> ${esc(q.explain)}</p>` : ""}
          </div>`;
      })
      .join("");

    document.getElementById("reading-q-nav").innerHTML = passage.questions
      .map((q, idx) => `<button type="button" class="q-num-pill ${ans[q.id] ? "is-answered" : ""}" data-scroll-rq="${q.id}">${idx + 1}</button>`)
      .join("");

    document.querySelectorAll("[data-scroll-rq]").forEach((b) => {
      b.addEventListener("click", () => {
        const target = document.getElementById(`rq-node-${b.dataset.scrollRq}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    document.querySelectorAll("[data-rq]").forEach((inp) => {
      const ev = inp.type === "text" ? "input" : "change";
      inp.addEventListener(ev, () => {
        if (!state.readingAnswers[passage.id]) state.readingAnswers[passage.id] = {};
        state.readingAnswers[passage.id][inp.dataset.rq] = inp.value;
        saveState();
        const navBtn = document.querySelector(`[data-scroll-rq="${inp.dataset.rq}"]`);
        if (navBtn) navBtn.classList.toggle("is-answered", Boolean(inp.value.trim()));
      });
    });

    const resBox = document.getElementById("reading-result-box");
    if (checked) {
      const estBand = okCount >= 9 ? "6.5+" : okCount >= 7 ? "5.5–6.0" : okCount >= 5 ? "4.5–5.0" : "4.0";
      resBox.hidden = false;
      resBox.innerHTML = `
        <div class="precheck-box">
          <strong>Kết quả: ${okCount}/${passage.questions.length} (Ước lượng Passage: Band ${estBand})</strong>
          <p class="muted-sm" style="margin:6px 0"><strong>Bảng Keyword Paraphrase bắt buộc học thuộc:</strong></p>
          <table class="data-table">
            <thead><tr><th>Từ trong câu hỏi</th><th>Từ đồng nghĩa trong bài đọc</th></tr></thead>
            <tbody>${passage.paraphraseTable.map((r) => `<tr><td>${esc(r.q)}</td><td>${esc(r.text)}</td></tr>`).join("")}</tbody>
          </table>
        </div>`;
    } else {
      resBox.hidden = true;
    }
  }

  function initReadingTools() {
    document.getElementById("reading-timer-toggle").addEventListener("click", () => {
      const running = readTimer.toggle();
      document.getElementById("reading-timer-toggle").textContent = running ? "Tạm dừng" : "Tiếp tục";
    });
    document.getElementById("reading-timer-reset").addEventListener("click", () => {
      readTimer.reset(20);
      document.getElementById("reading-timer-toggle").textContent = "Bắt đầu 20p";
    });

    document.getElementById("highlight-sel-btn").addEventListener("click", () => {
      const sel = window.getSelection();
      const bodyEl = document.getElementById("reading-passage-text");
      if (!sel || sel.isCollapsed || !bodyEl.contains(sel.anchorNode)) {
        showToast("Hãy bôi đen một cụm từ bên trong bài đọc trước.");
        return;
      }
      try {
        const range = sel.getRangeAt(0);
        const mark = document.createElement("mark");
        mark.className = "user-hl";
        range.surroundContents(mark);
        sel.removeAllRanges();
        state.readingHighlights[state.selectedReadingId] = bodyEl.innerHTML;
        saveState();
      } catch {
        showToast("Hãy bôi đen gọn trong cùng 1 đoạn văn.");
      }
    });

    document.getElementById("clear-hl-btn").addEventListener("click", () => {
      delete state.readingHighlights[state.selectedReadingId];
      saveState();
      renderReadingRoom();
    });

    document.getElementById("reading-submit-btn").addEventListener("click", () => {
      state.readingChecked[state.selectedReadingId] = true;
      saveState();
      renderReadingRoom();
    });
  }

  // ---------- TAB 4: WRITING SPLIT-SCREEN ROOM ----------
  function renderChartSvg(w) {
    if (w.visualType === "table") {
      return `
        <div class="chart-box">
          <table class="data-table">
            <thead><tr>${w.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${w.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>`;
    }
    if (w.visualType === "svg-line") {
      const W = 440, H = 220, padL = 36, padR = 16, padT = 20, padB = 34;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const xStep = plotW / (w.labels.length - 1);
      const yLines = [0, 25, 50, 75, 100].map((v) => {
        const y = padT + plotH - (v / 100) * plotH;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.15"/><text x="4" y="${y + 4}" font-size="10" fill="currentColor" opacity="0.65">${v}%</text>`;
      }).join("");
      const xLabels = w.labels.map((lb, i) => `<text x="${padL + i * xStep}" y="${H - 10}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">${esc(lb)}</text>`).join("");
      const lines = w.series.map((s) => {
        const pts = s.values.map((v, i) => `${(padL + i * xStep).toFixed(1)},${(padT + plotH - (v / 100) * plotH).toFixed(1)}`).join(" ");
        const dots = s.values.map((v, i) => `<circle cx="${(padL + i * xStep).toFixed(1)}" cy="${(padT + plotH - (v / 100) * plotH).toFixed(1)}" r="3.5" fill="${s.color}"/>`).join("");
        return `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${pts}"/>${dots}`;
      }).join("");
      const legend = w.series.map((s) => `<span style="display:inline-flex;align-items:center;gap:4px;font-size:0.76rem;margin-right:10px"><i style="width:10px;height:10px;background:${s.color};display:inline-block;border-radius:2px"></i>${esc(s.name)}</span>`).join("");
      return `<div class="chart-box"><p class="muted-sm" style="margin-bottom:6px"><strong>${esc(w.chartTitle)}</strong></p><svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;display:block">${yLines}${xLabels}${lines}</svg><div>${legend}</div></div>`;
    }
    if (w.visualType === "svg-bar") {
      const W = 440, H = 210, padL = 34, padB = 34, padT = 18, plotH = H - padT - padB;
      const groupW = (W - padL - 20) / w.categories.length;
      const barW = 22;
      const yLines = [0, 20, 40, 60].map((v) => {
        const y = padT + plotH - (v / 65) * plotH;
        return `<line x1="${padL}" y1="${y}" x2="${W - 10}" y2="${y}" stroke="currentColor" stroke-opacity="0.14"/><text x="4" y="${y + 4}" font-size="10" fill="currentColor" opacity="0.65">${v}%</text>`;
      }).join("");
      const bars = w.categories.map((cat, ci) => {
        const cx = padL + ci * groupW + groupW / 2;
        const rects = w.groups.map((g, gi) => {
          const val = g.values[ci];
          const bh = (val / 65) * plotH;
          const x = cx - barW + gi * (barW + 4);
          const y = padT + plotH - bh;
          return `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="3" fill="${g.color}"/><text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" font-size="9" fill="currentColor">${val}%</text>`;
        }).join("");
        return `${rects}<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="10" fill="currentColor">${esc(cat)}</text>`;
      }).join("");
      const legend = w.groups.map((g) => `<span style="display:inline-flex;align-items:center;gap:4px;font-size:0.76rem;margin-right:10px"><i style="width:10px;height:10px;background:${g.color};display:inline-block;border-radius:2px"></i>${esc(g.name)}</span>`).join("");
      return `<div class="chart-box"><p class="muted-sm" style="margin-bottom:6px"><strong>${esc(w.chartTitle)}</strong></p><svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;display:block">${yLines}${bars}</svg><div>${legend}</div></div>`;
    }
    return "";
  }

  function updateWritingCounters() {
    const w = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId) || EXAMS.writingPrompts[0];
    const text = document.getElementById("writing-editor").value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const paras = text.trim() ? text.trim().split(/\n\s*\n/).filter(Boolean).length : 0;
    const target = w.taskType === "Task 1" ? 150 : 250;
    document.getElementById("writing-word-count").textContent = String(words);
    document.getElementById("writing-word-target").textContent = `/ ${target}`;
    document.getElementById("writing-para-count").textContent = String(paras);
  }

  function renderWritingRoom() {
    const w = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId) || EXAMS.writingPrompts[0];
    document.getElementById("writing-picker").innerHTML = EXAMS.writingPrompts
      .map((p, idx) => `<button type="button" class="chip ${p.id === w.id ? "is-active" : ""}" data-wid-p="${p.id}">${esc(p.taskType)} · Đề ${idx + 1}</button>`)
      .join("");
    document.querySelectorAll("[data-wid-p]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedWritingId = b.dataset.widP;
        saveState();
        const nextW = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId);
        writeTimer.reset(nextW.taskType === "Task 1" ? 20 : 40);
        document.getElementById("writing-timer-toggle").textContent = "Bắt đầu bấm giờ";
        renderWritingRoom();
      });
    });

    document.getElementById("writing-task-badge").textContent = `${w.taskType} · ${w.badge}`;
    const chartHtml = w.visualType ? renderChartSvg(w) : "";
    document.getElementById("writing-prompt-content").innerHTML = `
      <h3 style="margin:0 0 8px;font-size:1rem">${esc(w.title)}</h3>
      <p style="margin:0 0 10px;font-size:0.9rem">${esc(w.prompt)}</p>
      ${chartHtml}
      <p class="muted-sm"><strong>Từ vựng nên cài vào bài:</strong> ${w.targetVocab.map((v) => `<span class="tag-mini">${esc(v)}</span>`).join(" ")}</p>
      <div id="writing-outline-box" class="precheck-box" hidden>
        <strong>Dàn ý chuẩn 4 đoạn:</strong>
        <ul class="rules-list">${w.outline.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      </div>
      <div id="writing-sample-box" class="precheck-box" hidden>
        <strong>Bài mẫu tham khảo (Band 6.0–6.5):</strong>
        <div style="white-space:pre-line;margin-top:6px;line-height:1.62">${esc(w.sampleEssay)}</div>
      </div>`;

    const ed = document.getElementById("writing-editor");
    ed.value = state.writingDrafts[w.id] || "";
    document.getElementById("writing-precheck-box").hidden = true;
    updateWritingCounters();
  }

  function initWritingTools() {
    document.getElementById("writing-timer-toggle").addEventListener("click", () => {
      const running = writeTimer.toggle();
      document.getElementById("writing-timer-toggle").textContent = running ? "Tạm dừng" : "Tiếp tục";
    });
    document.getElementById("writing-timer-reset").addEventListener("click", () => {
      const w = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId) || EXAMS.writingPrompts[0];
      writeTimer.reset(w.taskType === "Task 1" ? 20 : 40);
      document.getElementById("writing-timer-toggle").textContent = "Bắt đầu bấm giờ";
    });

    document.getElementById("toggle-outline-btn").addEventListener("click", () => {
      const el = document.getElementById("writing-outline-box");
      if (el) el.hidden = !el.hidden;
    });
    document.getElementById("toggle-sample-btn").addEventListener("click", () => {
      const el = document.getElementById("writing-sample-box");
      if (el) el.hidden = !el.hidden;
    });

    const ed = document.getElementById("writing-editor");
    ed.addEventListener("input", () => {
      state.writingDrafts[state.selectedWritingId] = ed.value;
      saveState();
      updateWritingCounters();
    });
    document.getElementById("writing-clear-btn").addEventListener("click", () => {
      ed.value = "";
      state.writingDrafts[state.selectedWritingId] = "";
      saveState();
      updateWritingCounters();
    });

    document.getElementById("writing-precheck-btn").addEventListener("click", () => {
      const w = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId) || EXAMS.writingPrompts[0];
      const text = ed.value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      const paras = text ? text.split(/\n\s*\n/).filter(Boolean).length : 0;
      const minW = w.taskType === "Task 1" ? 150 : 250;
      const contractions = text.match(/\b(don't|can't|won't|it's|they're|we're|i'm|isn't|aren't|doesn't|didn't)\b/gi) || [];
      const personalT1 = w.taskType === "Task 1" ? (text.match(/\b(i think|in my opinion|personally|i believe)\b/gi) || []) : [];
      const usedVocab = w.targetVocab.filter((v) => text.toLowerCase().includes(v.split(" ")[0].toLowerCase()));

      const issues = [];
      if (words < minW) issues.push(`Thiếu chữ (${words}/${minW} từ) — đi thi thật bị trừ nặng Task Achievement/Response.`);
      if (paras < 4) issues.push(`Mới chia ${paras} đoạn — bắt buộc xuống dòng tách đủ 4 đoạn.`);
      if (contractions.length) issues.push(`Dùng từ viết tắt (${[...new Set(contractions)].join(", ")}) — cấm trong Writing học thuật.`);
      if (personalT1.length) issues.push(`Task 1 cấm đưa ý kiến cá nhân (${personalT1.join(", ")}).`);

      const box = document.getElementById("writing-precheck-box");
      box.hidden = false;
      box.innerHTML = `
        <strong>Kiểm tra sơ bộ tức thì:</strong>
        <ul class="rules-list">
          ${issues.length ? issues.map((i) => `<li>${esc(i)}</li>`).join("") : "<li>Đạt chuẩn hình thức cơ bản (đủ chữ, chia đoạn, không viết tắt).</li>"}
          <li><strong>Từ vựng mục tiêu đã dùng (${usedVocab.length}):</strong> ${usedVocab.join(", ") || "Chưa cài từ nào trong danh sách gợi ý"}</li>
        </ul>`;
    });

    document.getElementById("writing-send-ai-btn").addEventListener("click", () => {
      const w = EXAMS.writingPrompts.find((x) => x.id === state.selectedWritingId) || EXAMS.writingPrompts[0];
      const text = ed.value.trim();
      if (!text) { showToast("Bạn chưa viết bài vào ô soạn thảo."); return; }
      const words = text.split(/\s+/).length;
      const pkg = `Chấm gắt ${w.taskType} (${w.title}) theo 4 tiêu chí IELTS Official (chặt hơn thi thật 0.5 band) và sửa từng câu giúp tôi:

Đề bài: ${w.prompt}
Số từ tôi viết: ${words} chữ

Bài làm của tôi:
${text}`;
      copyText(pkg, "Đã đóng gói bài Writing! Dán vào Antigravity để thầy chấm khắt khe ngay.");
    });
  }

  // ---------- TAB 5: SPEAKING STUDIO ----------
  function renderSpeakingSetBox(beginRecording) {
    const sel = document.getElementById("speaking-set-select");
    sel.innerHTML = EXAMS.speakingSets.map((s) => `<option value="${esc(s.id)}" ${state.selectedSpeakingId === s.id ? "selected" : ""}>${esc(s.title)}</option>`).join("");
    sel.onchange = () => {
      clearInterval(part2PrepInterval);
      state.selectedSpeakingId = sel.value;
      saveState();
      renderSpeakingSetBox(beginRecording);
    };

    const set = EXAMS.speakingSets.find((s) => s.id === state.selectedSpeakingId) || EXAMS.speakingSets[0];
    const part = state.selectedSpeakingPart;
    const box = document.getElementById("speaking-part-box");

    if (part === "p1" || part === "p3") {
      const qs = set[part];
      box.innerHTML = `
        <span class="tag-mini">${part === "p1" ? "Part 1 (Phỏng vấn · 4–5p)" : "Part 3 (Thảo luận O.R.E.C · 4–5p)"}</span>
        <ol class="intro-list" style="margin-top:6px">
          ${qs.map((q, i) => `<li>${esc(q)} <button type="button" class="btn btn-sm speak-q-btn" data-q="${esc(q)}" style="margin-left:6px">Nghe</button></li>`).join("")}
        </ol>
        <p class="muted-sm">Bấm Nghe từng câu rồi bấm <strong>Bắt đầu Thu</strong> bên phải để trả lời và đo WPM.</p>`;
      box.querySelectorAll(".speak-q-btn").forEach((b) => b.addEventListener("click", () => speakText(b.dataset.q)));
    } else {
      box.innerHTML = `
        <span class="tag-mini">Part 2 (Cue Card · 1p nháp + 2p nói)</span>
        <p class="drill-q">${esc(set.p2)}</p>
        <div class="prep-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <strong>Ghi nháp 1 phút (4 ý chính)</strong>
            <div style="display:flex;gap:6px;align-items:center">
              <span class="mono" id="p2-prep-timer">01:00</span>
              <button type="button" class="btn btn-sm btn-primary" id="p2-start-prep-btn">Bấm 1p Chuẩn bị → Tự Thu</button>
            </div>
          </div>
          <textarea id="p2-prep-note" placeholder="Ghi nhanh từ khóa: When / Where / What happened / How felt...">${esc(state.speakingPrepNote)}</textarea>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm" id="p2-hear-model-btn">Nghe Bài mẫu Band 6.0+</button>
          <button type="button" class="btn btn-sm" id="p2-toggle-model-btn">Xem chữ Bài mẫu</button>
        </div>
        <div id="p2-model-text" class="precheck-box" hidden>${esc(set.sampleP2)}</div>`;

      document.getElementById("p2-prep-note").addEventListener("input", (e) => {
        state.speakingPrepNote = e.target.value;
        saveState();
      });
      document.getElementById("p2-hear-model-btn").addEventListener("click", () => speakText(set.sampleP2));
      document.getElementById("p2-toggle-model-btn").addEventListener("click", () => {
        const el = document.getElementById("p2-model-text");
        el.hidden = !el.hidden;
      });
      document.getElementById("p2-start-prep-btn").addEventListener("click", () => {
        clearInterval(part2PrepInterval);
        let sec = 60;
        const lbl = document.getElementById("p2-prep-timer");
        part2PrepInterval = setInterval(() => {
          sec--;
          if (lbl) lbl.textContent = formatMs(sec * 1000);
          if (sec <= 0) {
            clearInterval(part2PrepInterval);
            playChime();
            showToast("Hết 1 phút chuẩn bị! Bắt đầu nói Part 2 ngay.");
            beginRecording("");
          }
        }, 1000);
      });
    }
  }

  function updateSpeechMetrics(elapsedMs) {
    const combined = `${liveTranscript} ${interimTranscript}`.trim();
    const words = combined ? combined.split(/\s+/).filter(Boolean) : [];
    const fillers = (combined.toLowerCase().match(/\b(um|uh|erm|ah|like|you know)\b/g) || []).length;
    const mins = Math.max(elapsedMs / 60000, 0.08);
    const wpm = Math.round(words.length / mins);

    document.getElementById("metric-words").textContent = String(words.length);
    document.getElementById("metric-wpm").textContent = String(words.length ? wpm : 0);
    document.getElementById("metric-fillers").textContent = String(fillers);

    const upgrades = EXAMS.upgradeMap.filter((u) => combined.toLowerCase().includes(u.weak));
    const upgHtml = upgrades.length
      ? `<div class="upgrade-hints"><strong>Phát hiện từ yếu — Nâng ngay lên Band 6.0:</strong><br>${upgrades.map((u) => `<code>${esc(u.weak)}</code> → <strong>${esc(u.better)}</strong>`).join(" · ")}</div>`
      : "";

    const box = document.getElementById("live-transcript-box");
    box.innerHTML = combined
      ? `<p style="margin:0"><strong>Gỡ băng:</strong> ${esc(liveTranscript)} <span class="muted-sm">${esc(interimTranscript)}</span></p>${upgHtml}`
      : '<p class="muted-sm">Đang lắng nghe... Hãy nói rõ âm cuối và ngắt theo cụm.</p>';

    if (targetCheckSentence) {
      const spokenSet = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")));
      const htmlMatch = targetCheckSentence
        .split(/\s+/)
        .map((w) => {
          const clean = w.toLowerCase().replace(/[^a-z']/g, "");
          return `<span class="${clean && spokenSet.has(clean) ? "word-hit" : "word-miss"}">${esc(w)}</span>`;
        })
        .join(" ");
      const mb = document.getElementById("pronun-match-box");
      mb.hidden = false;
      mb.innerHTML = `<strong>So khớp câu mẫu (Xanh = khớp · Đỏ = đọc sót/sai):</strong><br>${htmlMatch}`;
    }
  }

  function drawWaveform() {
    const canvas = document.getElementById("rec-waveform");
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d");
    const buf = new Uint8Array(analyser.frequencyBinCount);
    const frame = () => {
      if (!analyser) return;
      analyser.getByteTimeDomainData(buf);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#c2410c";
      ctx.beginPath();
      const slice = canvas.width / buf.length;
      for (let i = 0; i < buf.length; i++) {
        const y = (buf[i] / 128.0) * (canvas.height / 2);
        if (i === 0) ctx.moveTo(0, y); else ctx.lineTo(i * slice, y);
      }
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
      waveRaf = requestAnimationFrame(frame);
    };
    frame();
  }

  function stopWaveform() {
    cancelAnimationFrame(waveRaf);
    analyser = null;
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
  }

  function initRecorder() {
    const startBtn = document.getElementById("rec-start-btn");
    const stopBtn = document.getElementById("rec-stop-btn");
    const copyPkgBtn = document.getElementById("copy-speaking-pkg-btn");
    const timerEl = document.getElementById("rec-timer");
    const statusEl = document.getElementById("rec-status");
    const playbackEl = document.getElementById("rec-playback");
    const audioEl = document.getElementById("rec-audio");
    const dlLink = document.getElementById("rec-download");

    async function beginRecording(sentenceToMatch) {
      targetCheckSentence = sentenceToMatch || "";
      document.getElementById("pronun-match-box").hidden = !targetCheckSentence;
      liveTranscript = "";
      interimTranscript = "";

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = "Cần chạy qua HTTPS (GitHub Pages) hoặc localhost để mở Microphone.";
        return;
      }
      try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRecorder = new MediaRecorder(recStream);

        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          audioCtx = new Ctx();
          const src = audioCtx.createMediaStreamSource(recStream);
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          src.connect(analyser);
          drawWaveform();
        }
        mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
        mediaRecorder.onstop = () => {
          stopWaveform();
          if (recognition) { try { recognition.stop(); } catch {} }
          const mime = mediaRecorder.mimeType || "audio/webm";
          const ext = mime.includes("mp4") ? "m4a" : "webm";
          const url = URL.createObjectURL(new Blob(recChunks, { type: mime }));
          audioEl.src = url;
          dlLink.href = url;
          dlLink.download = `ielts_speaking_${new Date().toISOString().slice(0, 10)}.${ext}`;
          playbackEl.hidden = false;
          copyPkgBtn.disabled = false;
          updateSpeechMetrics(Date.now() - recStartAt);
          statusEl.textContent = "Đã thu xong! Nghe lại kiểm âm cuối hoặc tải file + Copy gửi Antigravity.";
          if (recStream) { recStream.getTracks().forEach((t) => t.stop()); recStream = null; }
        };

        mediaRecorder.start();
        recStartAt = Date.now();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        playbackEl.hidden = true;
        updateSpeechMetrics(0);

        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SR) {
          try {
            recognition = new SR();
            recognition.lang = state.voicePreset.startsWith("us") ? "en-US" : "en-GB";
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.onresult = (ev) => {
              let f = "", im = "";
              for (let i = 0; i < ev.results.length; i++) {
                if (ev.results[i].isFinal) f += `${ev.results[i][0].transcript} `;
                else im += `${ev.results[i][0].transcript} `;
              }
              liveTranscript = f.trim();
              interimTranscript = im.trim();
              updateSpeechMetrics(Date.now() - recStartAt);
            };
            recognition.start();
          } catch { recognition = null; }
        }

        statusEl.textContent = targetCheckSentence ? `Đang kiểm âm: "${targetCheckSentence}"` : "Đang thu âm & gỡ băng trực tiếp...";
        clearInterval(recInterval);
        recInterval = setInterval(() => {
          const el = Date.now() - recStartAt;
          timerEl.textContent = formatMs(el);
          updateSpeechMetrics(el);
        }, 500);
      } catch {
        statusEl.textContent = "Chưa được cấp quyền Microphone.";
      }
    }

    startBtn.addEventListener("click", () => beginRecording(""));
    stopBtn.addEventListener("click", () => {
      clearInterval(recInterval);
      if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
      startBtn.disabled = false;
      stopBtn.disabled = true;
    });

    copyPkgBtn.addEventListener("click", () => {
      const set = EXAMS.speakingSets.find((s) => s.id === state.selectedSpeakingId) || EXAMS.speakingSets[0];
      const wpm = document.getElementById("metric-wpm").textContent;
      const words = document.getElementById("metric-words").textContent;
      const fillers = document.getElementById("metric-fillers").textContent;
      const txt = `${liveTranscript} ${interimTranscript}`.trim() || "(Đã tải file audio đính kèm)";
      const msg = `Chấm gắt Speaking (${set.title} · ${state.selectedSpeakingPart.toUpperCase()}):
- Thời lượng: ${timerEl.textContent} · Tổng từ: ${words} · Tốc độ: ${wpm} WPM · Ngập ngừng: ${fillers}
- Gỡ băng thô: "${txt}"
- File ghi âm đã tải về để bỏ vào Lo_trinh_IELTS_6_0/recordings/ cho thầy nghe chấm phát âm.`;
      copyText(msg, "Đã copy Gói Chấm Speaking! Dán vào Antigravity ngay.");
    });

    return beginRecording;
  }

  function initSpeakingTabs(beginRecording) {
    const syncSubMode = () => {
      document.querySelectorAll("[data-smode]").forEach((c) => c.classList.toggle("is-active", c.dataset.smode === state.speakingSubMode));
      document.getElementById("speak-sub-exam").hidden = state.speakingSubMode !== "exam";
      document.getElementById("speak-sub-reset").hidden = state.speakingSubMode !== "reset";
      document.getElementById("speak-sub-prompts").hidden = state.speakingSubMode !== "prompts";
    };
    syncSubMode();

    document.querySelectorAll("[data-smode]").forEach((c) => {
      c.addEventListener("click", () => { state.speakingSubMode = c.dataset.smode; saveState(); syncSubMode(); });
    });
    document.querySelectorAll("[data-spart]").forEach((c) => {
      c.addEventListener("click", () => {
        state.selectedSpeakingPart = c.dataset.spart;
        document.querySelectorAll("[data-spart]").forEach((x) => x.classList.toggle("is-active", x.dataset.spart === state.selectedSpeakingPart));
        saveState();
        renderSpeakingSetBox(beginRecording);
      });
    });

    document.getElementById("voice-lessons").innerHTML = EXAMS.voiceLessons
      .map(
        (lesson) => `
        <article class="voice-card">
          <div class="voice-head"><h3>${esc(lesson.title)}</h3><span class="voice-focus mono">${esc(lesson.focus)}</span></div>
          <p class="voice-rule">${esc(lesson.rule)}</p>
          ${lesson.drills
            .map(
              (dr) => `
            <div class="drill-row">
              <p class="drill-text">${esc(dr.text)}</p>
              <p class="drill-ipa mono">${esc(dr.ipa)}</p>
              <div class="drill-actions">
                <button type="button" class="btn btn-sm btn-primary spk-btn" data-text="${esc(dr.text)}" data-rate="1.0">Nghe 1.0x</button>
                <button type="button" class="btn btn-sm spk-btn" data-text="${esc(dr.text)}" data-rate="0.75">Chậm 0.75x</button>
                <button type="button" class="btn btn-sm chk-mic-btn" data-text="${esc(dr.text)}">Kiểm âm bằng Mic</button>
                <span class="drill-note">${esc(dr.note)}</span>
              </div>
            </div>`
            )
            .join("")}
        </article>`
      )
      .join("");

    document.querySelectorAll(".spk-btn").forEach((b) => b.addEventListener("click", () => speakText(b.dataset.text, Number(b.dataset.rate))));
    document.querySelectorAll(".chk-mic-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.speakingSubMode = "exam";
        syncSubMode();
        document.getElementById("voice-recorder-box").scrollIntoView({ behavior: "smooth", block: "start" });
        beginRecording(b.dataset.text);
      });
    });

    document.getElementById("prompt-list").innerHTML = EXAMS.prompts
      .map(
        (p) => `
        <article class="prompt-card">
          <h3>${esc(p.title)}</h3>
          <p class="muted-sm">${esc(p.tag)}</p>
          <pre>${esc(p.content)}</pre>
          <button type="button" class="btn btn-sm btn-primary cp-pmt-btn" data-pid="${esc(p.id)}">Copy Prompt này</button>
        </article>`
      )
      .join("");
    document.querySelectorAll(".cp-pmt-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const p = EXAMS.prompts.find((x) => x.id === b.dataset.pid);
        if (p) copyText(p.content, "Đã copy Prompt! Dán vào Gemini Live.");
      });
    });
  }

  // ---------- TAB 6: VOCABULARY 192 CEFR CARDS (2-TIER + ANKI TEMPLATE) ----------
  function stripHtmlTags(s) {
    return String(s ?? "").replace(/<[^>]+>/g, "");
  }

  function renderBoldSafe(s) {
    // Allow only <b>...</b> inside curated example sentences
    return esc(String(s ?? ""))
      .replace(/&lt;b&gt;/g, "<strong>")
      .replace(/&lt;\/b&gt;/g, "</strong>");
  }

  function speechTextForTerm(term) {
    return String(term ?? "").replace(/\.\.\./g, "something").replace(/\s+/g, " ").trim();
  }

  function primaryHeadword(term) {
    const clean = String(term ?? "").trim().toLowerCase();
    const parts = clean.split(/[^a-z-]+/).filter(Boolean);
    return parts.length === 1 ? parts[0] : (parts[0] || "");
  }

  function speakExamplesSequential(examples) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói.");
      return;
    }
    dialogueAbort = false;
    window.speechSynthesis.cancel();
    let idx = 0;
    const next = () => {
      if (dialogueAbort || idx >= examples.length) return;
      const u = new SpeechSynthesisUtterance(stripHtmlTags(examples[idx].en));
      const v = pickVoiceForPreset(state.voicePreset);
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-GB"; }
      u.rate = state.voiceRate || 0.95;
      u.onend = () => {
        idx++;
        if (!dialogueAbort && idx < examples.length) setTimeout(next, 260);
      };
      window.speechSynthesis.speak(u);
    };
    next();
  }

  function getFilteredVocab() {
    return VOCAB.filter((c) => {
      const lvlOk = state.vocabLevel === "all" || c.level === state.vocabLevel;
      const topOk = state.vocabTopic === "all" || c.topicCode === state.vocabTopic;
      return lvlOk && topOk;
    });
  }

  function buildTopicDirectoryEntries() {
    const pool = state.vocabLevel === "all"
      ? VOCAB
      : VOCAB.filter((c) => c.level === state.vocabLevel);
    const map = new Map();
    for (const c of pool) {
      if (!map.has(c.topicCode)) {
        map.set(c.topicCode, { code: c.topicCode, vi: c.topicVi, level: c.level, list: [] });
      }
      map.get(c.topicCode).list.push(c);
    }
    return Array.from(map.values());
  }

  function renderVocab() {
    const levels = (VOCAB_META && VOCAB_META.levels) ? VOCAB_META.levels : [
      { key: "A2-B1", label: "A2–B1 Nền tảng (Band 4.0–4.5)" },
      { key: "B1", label: "B1 Cambridge (Band 5.0–5.5)" },
      { key: "B2", label: "B2 Cambridge (Band 5.5–6.5)" }
    ];

    // Sync top level chips active state
    document.querySelectorAll("[data-level]").forEach((x) => {
      x.classList.toggle("is-active", x.dataset.level === state.vocabLevel);
    });

    document.getElementById("band-bars").innerHTML = levels
      .map((lv) => {
        const list = VOCAB.filter((c) => c.level === lv.key);
        const known = list.filter((c) => state.knownVocab[c.id]).length;
        const pct = list.length ? Math.round((known / list.length) * 100) : 0;
        const activeCls = state.vocabLevel === lv.key ? "is-active" : "";
        return `
          <button type="button" class="band-bar-card ${activeCls}" data-level-pick="${esc(lv.key)}">
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;gap:6px">
              <span>${esc(lv.label)}</span><span class="mono">${known}/${list.length} (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          </button>`;
      })
      .join("");

    document.querySelectorAll("[data-level-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLvl = state.vocabLevel === btn.dataset.levelPick ? "all" : btn.dataset.levelPick;
        state.vocabLevel = nextLvl;
        state.vocabTopic = "all";
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderVocab();
      });
    });

    // 2-tier Topic Directory
    const topics = buildTopicDirectoryEntries();
    if (state.vocabTopic !== "all" && !topics.some((t) => t.code === state.vocabTopic)) {
      state.vocabTopic = "all";
    }
    const allKnownInScope = topics.reduce((sum, t) => sum + t.list.filter((c) => state.knownVocab[c.id]).length, 0);
    const allTotalInScope = topics.reduce((sum, t) => sum + t.list.length, 0);

    const dirEl = document.getElementById("vocab-topic-directory");
    dirEl.innerHTML = [
      `<button type="button" class="topic-dir-card ${state.vocabTopic === "all" ? "is-active" : ""}" data-tcode="all">
        <div class="topic-dir-top"><span>Tất cả chủ đề</span><span class="mono">${allKnownInScope}/${allTotalInScope}</span></div>
        <span class="topic-dir-name">Toàn bộ (${topics.length} mục lục)</span>
      </button>`
    ].concat(topics.map((t) => {
      const k = t.list.filter((c) => state.knownVocab[c.id]).length;
      const shortCode = t.code.replace(/^\d+_/, "").replace(/_/g, " & ");
      return `
        <button type="button" class="topic-dir-card ${state.vocabTopic === t.code ? "is-active" : ""}" data-tcode="${esc(t.code)}">
          <div class="topic-dir-top"><span>${esc(shortCode)}</span><span class="mono">${k}/${t.list.length}</span></div>
          <span class="topic-dir-name">${esc(t.vi)}</span>
        </button>`;
    })).join("");

    dirEl.querySelectorAll("[data-tcode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.vocabTopic = b.dataset.tcode;
        state.fcIndex = 0;
        state.fcFlipped = false;
        saveState();
        renderVocab();
      });
    });

    const cards = getFilteredVocab();
    if (state.fcIndex >= cards.length) state.fcIndex = 0;
    const totalKnown = VOCAB.filter((c) => state.knownVocab[c.id]).length;
    document.getElementById("vocab-progress-line").textContent =
      `Tổng đã thuộc: ${totalKnown}/${VOCAB.length} (Đồng bộ 100% với 24 subdeck Anki · A2–B1 / B1 / B2 Cambridge).`;

    const stage = document.getElementById("flashcard-stage");
    if (!cards.length) {
      stage.innerHTML = "<p>Không có thẻ nào khớp bộ lọc.</p>";
    } else {
      const card = cards[state.fcIndex];
      const known = Boolean(state.knownVocab[card.id]);
      const frontHtml = `
        <div class="fc-front-clean">
          <p class="fc-term">${esc(card.term)}</p>
          <p class="muted-sm">Bấm vào thẻ để lật xem IPA, trọng âm, 3 ví dụ song ngữ, Synonyms, Antonyms &amp; Collocation</p>
        </div>`;

      const exRows = (card.examples || []).map((ex, i) => `
        <div class="fc-ex-row">
          <p>${i + 1}. ${renderBoldSafe(ex.en)}</p>
          <p class="fc-ex-vi">→ ${esc(ex.vi)}</p>
        </div>`).join("");

      const backHtml = `
        <div class="fc-back-head">
          <p class="fc-ipa-line"><span class="mono">${esc(card.ipa)}</span> (${esc(card.stress)})</p>
          <p class="fc-meaning-line">(${esc(card.pos)}) ${esc(card.meaning)}</p>
        </div>
        <hr class="fc-hr" />
        <div class="fc-examples-list">${exRows}</div>
        <hr class="fc-hr" />
        <div class="fc-meta-footer">
          <div><strong>Synonyms:</strong> ${esc(card.synonyms)}</div>
          <div><strong>Antonyms:</strong> ${esc(card.antonyms)}</div>
          <div><strong>Collocation:</strong> ${esc(card.collocations)}</div>
        </div>`;

      stage.innerHTML = `
        <div class="fc-top">
          <span>Thẻ ${state.fcIndex + 1}/${cards.length} · <strong>${esc(card.level)}</strong> · ${esc(card.topicCode)} (${esc(card.topicVi)})</span>
          <span class="tag-mini">${known ? "Đã thuộc" : "Đang học"}</span>
        </div>
        <div class="fc-body" id="fc-card-face" tabindex="0" role="button">${state.fcFlipped ? backHtml : frontHtml}</div>
        <div class="fc-controls">
          <div style="display:flex;gap:7px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="fc-prev">Trước</button>
            <button type="button" class="btn btn-sm btn-primary" id="fc-speak-native">Nghe từ chuẩn</button>
            <button type="button" class="btn btn-sm" id="fc-speak">Nghe 3 ví dụ</button>
            <button type="button" class="btn btn-sm" id="fc-next">Tiếp</button>
          </div>
          <button type="button" class="btn btn-sm ${known ? "" : "btn-primary"}" id="fc-mark-known">${known ? "Chuyển Cần ôn" : "Đánh dấu Đã thuộc"}</button>
        </div>`;

      document.getElementById("fc-card-face").addEventListener("click", () => { state.fcFlipped = !state.fcFlipped; renderVocab(); });
      document.getElementById("fc-prev").addEventListener("click", () => { state.fcIndex = (state.fcIndex - 1 + cards.length) % cards.length; state.fcFlipped = false; renderVocab(); });
      document.getElementById("fc-next").addEventListener("click", () => { state.fcIndex = (state.fcIndex + 1) % cards.length; state.fcFlipped = false; renderVocab(); });
      document.getElementById("fc-speak-native").addEventListener("click", () => {
        const hw = primaryHeadword(card.term);
        const spoken = speechTextForTerm(card.term);
        if (card.term.trim().includes(" ")) speakText(spoken, state.voiceRate);
        else playRealWordAudio(hw, spoken);
      });
      document.getElementById("fc-speak").addEventListener("click", () => speakExamplesSequential(card.examples || []));
      document.getElementById("fc-mark-known").addEventListener("click", () => {
        state.knownVocab[card.id] = !known;
        if (!known && state.fcIndex < cards.length - 1) { state.fcIndex++; state.fcFlipped = false; }
        saveState();
        renderVocab();
        renderTodayTab();
      });
    }

    document.getElementById("vocab-list").innerHTML = cards
      .map((c) => {
        const known = Boolean(state.knownVocab[c.id]);
        const ex1 = (c.examples && c.examples[0]) ? c.examples[0] : { en: "", vi: "" };
        return `
          <article class="vocab-item ${known ? "is-known" : ""}">
            <div class="vocab-item-head">
              <strong>${esc(c.term)}</strong>
              <span class="tag-mini">${esc(c.level)} · ${esc(c.topicVi)}</span>
            </div>
            <div class="muted-sm"><span class="mono">${esc(c.ipa)}</span> (${esc(c.stress)}) · <strong>(${esc(c.pos)})</strong> ${esc(c.meaning)}</div>
            <div class="vocab-detail-block">
              <div><strong>1.</strong> ${renderBoldSafe(ex1.en)} <span class="fc-ex-vi">→ ${esc(ex1.vi)}</span></div>
              <div><strong>Synonyms:</strong> ${esc(c.synonyms)}</div>
              <div><strong>Antonyms:</strong> ${esc(c.antonyms)}</div>
              <div><strong>Collocation:</strong> ${esc(c.collocations)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px">
              <button type="button" class="btn btn-sm v-native" data-term="${esc(c.term)}">Nghe từ</button>
              <button type="button" class="btn btn-sm v-speak" data-vid="${esc(c.id)}">Nghe 3 ví dụ</button>
              <button type="button" class="btn btn-sm v-toggle" data-vid="${esc(c.id)}">${known ? "Đã thuộc" : "Thuộc"}</button>
            </div>
          </article>`;
      })
      .join("");

    document.querySelectorAll(".v-native").forEach((b) => b.addEventListener("click", () => {
      const t = b.dataset.term;
      const spoken = speechTextForTerm(t);
      if (t.trim().includes(" ")) speakText(spoken, state.voiceRate);
      else playRealWordAudio(primaryHeadword(t), spoken);
    }));
    document.querySelectorAll(".v-speak").forEach((b) => b.addEventListener("click", () => {
      const card = VOCAB.find((x) => x.id === b.dataset.vid);
      if (card) speakExamplesSequential(card.examples || []);
    }));
    document.querySelectorAll(".v-toggle").forEach((b) => {
      b.addEventListener("click", () => {
        state.knownVocab[b.dataset.vid] = !state.knownVocab[b.dataset.vid];
        saveState();
        renderVocab();
        renderTodayTab();
      });
    });
  }

  function initVocabControls() {
    document.querySelectorAll("[data-level]").forEach((c) => {
      c.addEventListener("click", () => {
        state.vocabLevel = c.dataset.level;
        state.vocabTopic = "all";
        state.fcIndex = 0; state.fcFlipped = false;
        saveState();
        renderVocab();
      });
    });
    document.getElementById("download-tsv-btn").addEventListener("click", () => {
      const lines = VOCAB.map((c) => {
        const front = `<div style="text-align:center;font-size:1.15em;font-weight:600;">${esc(c.term)}</div>`;
        const exHtml = (c.examples || []).map((ex, i) => `<div style="margin-bottom:8px;">${i + 1}. ${ex.en}<br><span style="opacity:0.88;">→ <i>${esc(ex.vi)}</i></span></div>`).join("");
        const back = `<div style="text-align:center;line-height:1.5;"><div style="font-size:1.05em;">${esc(c.ipa)} (${esc(c.stress)})</div><div style="margin-top:2px;">(${esc(c.pos)}) ${esc(c.meaning)}</div></div><hr><div style="text-align:left;line-height:1.55;margin:6px 0;">${exHtml}</div><hr><div style="text-align:center;font-size:0.93em;line-height:1.55;"><div><b>Synonyms:</b> ${esc(c.synonyms)}</div><div><b>Antonyms:</b> ${esc(c.antonyms)}</div><div><b>Collocation:</b> ${esc(c.collocations)}</div></div>`;
        const tags = `CEFR_${c.level.replace("-", "_")} Topic_${c.topicCode}`;
        return `${front}\t${back}\t${tags}`;
      });
      const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/tab-separated-values;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url; a.download = "ielts_192_cefr_anki.tsv"; a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải trọn bộ 192 thẻ CEFR (.tsv 3 cột)!");
    });
  }

  // ---------- Dialogs: Reminders (.ics) & Streak / Gates / Resources ----------
  function downloadIcsReminder() {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VKU IELTS 6.0 Exam Studio//VI", "BEGIN:VEVENT",
      "UID:ielts-60-daily-2200@deltapclqddanang.github.io", "DTSTAMP:20261214T150000Z",
      "DTSTART;TZID=Asia/Ho_Chi_Minh:20261214T220000", "DTEND;TZID=Asia/Ho_Chi_Minh:20261214T233000",
      "RRULE:FREQ=DAILY;COUNT=182",
      "SUMMARY:Học IELTS 6.0 (22:00–23:30 · Anki + Speaking + Listening + Reading/Writing)",
      "DESCRIPTION:Mở IELTS 6.0 Exam Studio hoàn thành 4 block 22:00–23:30 giữ Streak!",
      "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY",
      "DESCRIPTION:Đúng 22:00 giờ vào học IELTS 6.0 (22:00–23:30)!", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = "Nhac_Hoc_IELTS_22h00_hang_ngay.ics"; a.click();
    URL.revokeObjectURL(url);
    showToast("Đã tải lịch nhắc .ics! Mở trên điện thoại để cài báo thức đúng 22:00.");
  }

  function renderStreakDialog() {
    const s = computeStreakSummary();
    const known = Object.values(state.knownVocab).filter(Boolean).length;
    document.getElementById("streak-stats").innerHTML = `
      <div class="kpi-box"><div class="kpi-label">Streak hiện tại</div><div class="kpi-value mono">${s.current} ngày</div></div>
      <div class="kpi-box"><div class="kpi-label">Kỷ lục</div><div class="kpi-value mono">${s.best} ngày</div></div>
      <div class="kpi-box"><div class="kpi-label">Đóng băng tuần</div><div class="kpi-value mono">${s.freezeWeek} / 1</div></div>
      <div class="kpi-box"><div class="kpi-label">Từ vựng thuộc</div><div class="kpi-value mono">${known} / ${VOCAB.length}</div></div>`;

    document.getElementById("gates-list").innerHTML = CORE.gates
      .map((g) => `<article class="gate-card"><div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:5px"><h3>${esc(g.name)}</h3><span class="tag-mini">${esc(g.week)}</span></div><p class="muted-sm">${esc(g.req)}</p></article>`)
      .join("");
    document.getElementById("strict-rules-list").innerHTML = CORE.strictRules.map((r) => `<li>${esc(r)}</li>`).join("");
    document.getElementById("resource-list").innerHTML = CORE.resources
      .map((grp) => `<article class="resource-card"><h3>${esc(grp.group)}</h3>${grp.items.map((it) => `<div class="res-item"><a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.name)}</a><span class="tag-mini">${esc(it.badge)}</span></div>`).join("")}</article>`)
      .join("");
  }

  function initDialogsAndBackup() {
    const gcal = `https://calendar.google.com/calendar/render?${new URLSearchParams({
      action: "TEMPLATE", text: "Học IELTS 6.0 (22:00–23:30)",
      details: "Mở IELTS 6.0 Exam Studio học 4 kỹ năng.",
      dates: "20261214T220000/20261214T233000", recur: "RRULE:FREQ=DAILY;COUNT=182", ctz: "Asia/Ho_Chi_Minh"
    }).toString()}`;
    document.getElementById("dlg-gcal-link").href = gcal;
    document.getElementById("dlg-download-ics").addEventListener("click", downloadIcsReminder);

    document.getElementById("enable-web-notif-btn").addEventListener("click", async () => {
      if (!("Notification" in window)) { showToast("Hãy dùng file .ics cho điện thoại."); return; }
      const perm = await Notification.requestPermission();
      if (perm === "granted") new Notification("Đã bật thông báo IELTS 6.0", { body: "Hãy cài thêm .ics để điện thoại nhắc đúng 22:00 mỗi tối." });
    });

    const remDlg = document.getElementById("reminder-dialog");
    document.getElementById("open-reminder-btn").addEventListener("click", () => remDlg.showModal ? remDlg.showModal() : remDlg.setAttribute("open", ""));
    document.getElementById("close-reminder-btn").addEventListener("click", () => remDlg.close ? remDlg.close() : remDlg.removeAttribute("open"));
    remDlg.addEventListener("click", (e) => { if (e.target === remDlg && remDlg.close) remDlg.close(); });

    const strDlg = document.getElementById("streak-dialog");
    const openStreak = () => { renderStreakDialog(); if (strDlg.showModal) strDlg.showModal(); else strDlg.setAttribute("open", ""); };
    document.getElementById("open-streak-btn").addEventListener("click", openStreak);
    document.getElementById("dash-streak-btn").addEventListener("click", openStreak);
    document.getElementById("close-streak-btn").addEventListener("click", () => strDlg.close ? strDlg.close() : strDlg.removeAttribute("open"));
    strDlg.addEventListener("click", (e) => { if (e.target === strDlg && strDlg.close) strDlg.close(); });

    document.getElementById("export-json-btn").addEventListener("click", () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url; a.download = "ielts_studio_backup.json"; a.click();
      URL.revokeObjectURL(url);
      showToast("Đã xuất sao lưu JSON!");
    });
    document.getElementById("import-json-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          state = { ...structuredClone(defaultState), ...JSON.parse(String(r.result)) };
          saveState();
          renderTodayTab(); renderListeningLabs(); renderReadingRoom(); renderWritingRoom(); renderVocab(); renderStreakDialog();
          showToast("Khôi phục tiến độ thành công!");
        } catch { showToast("File JSON không hợp lệ."); }
      };
      r.readAsText(file);
    });
  }

  // ---------- Boot ----------
  initTheme();
  document.querySelectorAll(".preset-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".preset-btn").forEach((x) => x.classList.remove("is-selected"));
      b.classList.add("is-selected");
      mainTimer.reset(Number(b.dataset.minutes) || 90);
    });
  });
  document.getElementById("timer-toggle").addEventListener("click", () => mainTimer.toggle());
  document.getElementById("timer-reset").addEventListener("click", () => mainTimer.reset());
  mainTimer.update();

  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("copy-report-btn").addEventListener("click", copyTodayReport);

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }
  renderVoiceBars();

  const beginRecording = initRecorder();
  initListeningControls();
  initReadingTools();
  initWritingTools();
  initSpeakingTabs(beginRecording);
  initVocabControls();
  initDialogsAndBackup();

  renderTodayTab();
  renderListeningLabs();
  renderReadingRoom();
  renderWritingRoom();
  renderSpeakingSetBox(beginRecording);
  renderVocab();
  renderStreakDialog();
})();
