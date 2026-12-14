/* ==========================================================================
   IELTS 6.0 Coach Studio v2 — Neural Voice, AI Speaking, Listening Lab, .ics
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.IELTS_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "ielts_coach_v2_state";
  const THEME_KEY = "ielts_coach_theme";
  const RING_CIRC = 2 * Math.PI * 28; // 175.93

  const defaultState = {
    selectedWeekId: DATA.weeks[0].id,
    selectedDayId: DATA.weeks[0].days[0].id,
    checks: {},
    freezes: {},
    scores: {},
    knownVocab: {},
    vocabBand: "all",
    vocabTopic: "all",
    fcIndex: 0,
    fcFlipped: false,
    voicePreset: "uk-f",
    voiceName: "",
    voiceRate: 0.95,
    selectedDrillId: DATA.speakingDrills[0].id,
    selectedLabId: DATA.listeningLabs[0].id,
    labInputs: {},
    labChecked: {}
  };

  let state = loadState();
  let timerMinutes = 90;
  let timerRemainingMs = 90 * 60 * 1000;
  let timerEndAt = null;
  let timerInterval = null;
  let toastTimeout = null;

  // Audio / Recording / Speech state
  let availableVoices = [];
  const dictAudioCache = new Map();
  let dialogueAbort = false;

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

  // ---------- Storage & Utils ----------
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
        scores: parsed.scores || {},
        knownVocab: parsed.knownVocab || {},
        labInputs: parsed.labInputs || {},
        labChecked: parsed.labChecked || {}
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
    toastTimeout = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "Đã sao chép.");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg || "Đã sao chép.");
    }
  }

  function getActiveWeek() {
    return DATA.weeks.find((w) => w.id === state.selectedWeekId) || DATA.weeks[0];
  }

  function getAllDays() {
    return DATA.weeks.flatMap((w) => w.days);
  }

  function getActiveDay() {
    const week = getActiveWeek();
    return week.days.find((d) => d.id === state.selectedDayId) || week.days[0];
  }

  // ---------- Theme ----------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      const next = curr === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // ---------- Timer & Chime ----------
  function playChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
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

  function formatMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    const display = document.getElementById("timer-display");
    const icon = document.getElementById("timer-icon-play");
    if (timerEndAt) {
      timerRemainingMs = Math.max(0, timerEndAt - Date.now());
      if (timerRemainingMs === 0) {
        stopTimer();
        playChime();
        showToast("Hết giờ block! Chuyển ngay sang block tiếp theo.");
      }
    }
    display.textContent = formatMs(timerRemainingMs);
    icon.innerHTML = timerEndAt
      ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
      : '<polygon points="6 4 20 12 6 20 6 4"/>';
  }

  function startTimer() {
    if (timerRemainingMs <= 0) timerRemainingMs = timerMinutes * 60 * 1000;
    timerEndAt = Date.now() + timerRemainingMs;
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimerUI, 500);
    updateTimerUI();
  }

  function stopTimer() {
    if (timerEndAt) {
      timerRemainingMs = Math.max(0, timerEndAt - Date.now());
      timerEndAt = null;
    }
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerUI();
  }

  function initTimer() {
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopTimer();
        timerMinutes = Number(btn.dataset.minutes) || 90;
        timerRemainingMs = timerMinutes * 60 * 1000;
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        updateTimerUI();
      });
    });

    document.getElementById("timer-toggle").addEventListener("click", () => {
      if (timerEndAt) stopTimer();
      else startTimer();
    });

    document.getElementById("timer-reset").addEventListener("click", () => {
      stopTimer();
      timerRemainingMs = timerMinutes * 60 * 1000;
      updateTimerUI();
    });

    updateTimerUI();
  }

  // ---------- Tabs ----------
  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === `panel-${tabId}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
  }

  // ---------- Neural Voice Studio Engine ----------
  function scoreVoice(v) {
    const name = (v.name || "").toLowerCase();
    let score = 0;
    if (name.includes("natural") || name.includes("online") || name.includes("neural")) score += 50;
    if (name.includes("google")) score += 35;
    if (name.includes("libby") || name.includes("sonia") || name.includes("ryan") || name.includes("aria") || name.includes("jenny") || name.includes("natasha")) score += 20;
    if ((v.lang || "").startsWith("en-GB")) score += 10;
    return score;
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
      const female = pool.find((v) => /libby|sonia|hazel|aria|jenny|samantha|zira|natasha|female/i.test(v.name));
      if (female) return female;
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
    const utter = new SpeechSynthesisUtterance(text);
    const voice = presetOverride ? pickVoiceForPreset(presetOverride) : pickVoiceForPreset(state.voicePreset);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "en-GB";
    }
    utter.rate = customRate || state.voiceRate || 0.95;
    window.speechSynthesis.speak(utter);
  }

  async function playRealWordAudio(headword, fallbackText) {
    if (!headword) {
      speakText(fallbackText);
      return;
    }
    const key = headword.toLowerCase();
    try {
      let audioUrl = dictAudioCache.get(key);
      if (audioUrl === undefined) {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`);
        if (res.ok) {
          const json = await res.json();
          const phonetics = (json[0] && json[0].phonetics) || [];
          const uk = phonetics.find((p) => p.audio && p.audio.includes("-uk")) || phonetics.find((p) => p.audio);
          audioUrl = uk ? uk.audio : null;
        } else {
          audioUrl = null;
        }
        dictAudioCache.set(key, audioUrl);
      }
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        await audio.play();
        return;
      }
    } catch {
      // Fallback gracefully to Neural TTS
    }
    speakText(fallbackText || headword);
  }

  function renderVoiceBarInto(containerId) {
    const slot = document.getElementById(containerId);
    if (!slot) return;
    const presets = [
      { id: "uk-f", label: "Anh-Anh Nữ (IELTS)" },
      { id: "uk-m", label: "Anh-Anh Nam" },
      { id: "us-f", label: "Anh-Mỹ Nữ" },
      { id: "au-f", label: "Anh-Úc" }
    ];
    const rates = [0.75, 0.9, 1.0, 1.15];
    const optionsHtml = availableVoices.length
      ? ['<option value="">Tự chọn giọng HD tốt nhất</option>']
          .concat(
            availableVoices.slice(0, 20).map(
              (v) => `<option value="${esc(v.name)}" ${state.voiceName === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`
            )
          )
          .join("")
      : '<option value="">Đang dùng giọng mặc định thiết bị</option>';

    slot.innerHTML = `
      <div class="voice-bar-group">
        <span class="muted-sm" style="font-weight:700">Giọng chuẩn:</span>
        ${presets
          .map(
            (p) =>
              `<button type="button" class="chip ${state.voicePreset === p.id && !state.voiceName ? "is-active" : ""}" data-vpreset="${p.id}">${esc(p.label)}</button>`
          )
          .join("")}
      </div>
      <div class="voice-bar-group">
        <select class="studio-select voice-select-el" aria-label="Chọn giọng cụ thể">${optionsHtml}</select>
        ${rates
          .map(
            (r) =>
              `<button type="button" class="chip ${Number(state.voiceRate) === r ? "is-active" : ""}" data-vrate="${r}">${r}x</button>`
          )
          .join("")}
      </div>`;

    slot.querySelectorAll("[data-vpreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.voicePreset = btn.dataset.vpreset;
        state.voiceName = "";
        saveState();
        renderVoiceBars();
        speakText("Good morning, let's practice IELTS speaking clearly today.");
      });
    });

    slot.querySelector(".voice-select-el").addEventListener("change", (e) => {
      state.voiceName = e.target.value;
      saveState();
      renderVoiceBars();
    });

    slot.querySelectorAll("[data-vrate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.voiceRate = Number(btn.dataset.vrate);
        saveState();
        renderVoiceBars();
      });
    });
  }

  function renderVoiceBars() {
    renderVoiceBarInto("voice-bar-slot");
    renderVoiceBarInto("voice-bar-slot-2");
  }

  // ---------- Streak & Day Engine ----------
  function getDayStatus(dayId) {
    if (state.freezes[dayId]) return "freeze";
    const dayChecks = state.checks[dayId] || {};
    const doneCount = Object.values(dayChecks).filter(Boolean).length;
    const hasCore = Boolean(dayChecks.anki) && (Boolean(dayChecks.speak) || Boolean(dayChecks.listen));
    if (doneCount >= 3 && hasCore) return "pass";
    if (doneCount > 0) return "partial";
    return "none";
  }

  function computeStreakSummary() {
    let current = 0;
    let best = 0;
    let passedDays = 0;
    let consecutiveMiss = 0;
    const week = getActiveWeek();
    let freezeUsedThisWeek = 0;

    for (const d of week.days) {
      if (state.freezes[d.id]) freezeUsedThisWeek++;
    }

    for (const d of getAllDays()) {
      const st = getDayStatus(d.id);
      if (st === "pass") {
        passedDays++;
        current++;
        best = Math.max(best, current);
        consecutiveMiss = 0;
      } else if (st === "freeze") {
        consecutiveMiss = 0;
      } else {
        consecutiveMiss++;
        if (current > 0 && consecutiveMiss >= 2) current = 0;
      }
    }
    return { current, best, passedDays, freezeUsedThisWeek };
  }

  function statusLabel(st) {
    if (st === "pass") return { text: "Đạt KPI", cls: "status-ok" };
    if (st === "freeze") return { text: "Đóng băng", cls: "status-ice" };
    if (st === "partial") return { text: "Đang làm", cls: "status-warn" };
    return { text: "Chưa tick", cls: "" };
  }

  // ---------- Render Tab 1: Today ----------
  function renderTodayHero() {
    const week = getActiveWeek();
    const day = getActiveDay();
    const dayChecks = state.checks[day.id] || {};
    const doneCount = day.blocks.filter((b) => dayChecks[b.id]).length;

    const ring = document.getElementById("today-ring-fg");
    const offset = RING_CIRC * (1 - doneCount / day.blocks.length);
    ring.style.strokeDashoffset = offset.toFixed(2);
    document.getElementById("today-ring-text").textContent = `${doneCount}/${day.blocks.length}`;

    document.getElementById("week-heading").textContent = week.title;
    const daysLeft = Math.max(
      0,
      Math.ceil((new Date(DATA.meta.examTargetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    );
    document.getElementById("week-sub").innerHTML =
      `${esc(week.subtitle)} · Còn <strong>${daysLeft}</strong> ngày tới tháng 06/2027`;

    const ws = document.getElementById("week-switch");
    ws.innerHTML = DATA.weeks
      .map(
        (w) =>
          `<button type="button" class="chip ${w.id === week.id ? "is-active" : ""}" data-wid="${w.id}">Tuần ${w.weekNumber}</button>`
      )
      .join("");

    ws.querySelectorAll("[data-wid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedWeekId = btn.dataset.wid;
        const nextWeek = getActiveWeek();
        state.selectedDayId = nextWeek.days[0].id;
        saveState();
        renderTodayHero();
        renderDayStrip();
        renderDayWorkspace();
        renderStreakTab();
      });
    });
  }

  function renderDayStrip() {
    const week = getActiveWeek();
    const strip = document.getElementById("day-strip");
    strip.innerHTML = week.days
      .map((d) => {
        const st = getDayStatus(d.id);
        const lbl = statusLabel(st);
        const selected = state.selectedDayId === d.id;
        return `
          <button type="button" class="day-pill ${selected ? "is-selected" : ""}" data-day="${d.id}" role="tab" aria-selected="${selected}">
            <span class="day-pill-top"><span>${esc(d.date)}</span><span class="status-dot ${lbl.cls}">${esc(lbl.text)}</span></span>
            <span class="day-pill-name">${esc(d.dayLabel.split("·")[0].trim())}</span>
          </button>`;
      })
      .join("");

    strip.querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDayId = btn.dataset.day;
        saveState();
        renderTodayHero();
        renderDayStrip();
        renderDayWorkspace();
      });
    });
  }

  function renderDayWorkspace() {
    const week = getActiveWeek();
    const day = getActiveDay();
    const dayChecks = state.checks[day.id] || {};
    const isFrozen = Boolean(state.freezes[day.id]);
    const freezeCount = week.days.filter((d) => state.freezes[d.id]).length;
    const doneCount = day.blocks.filter((b) => dayChecks[b.id]).length;

    const blocksHtml = day.blocks
      .map((b) => {
        const checked = Boolean(dayChecks[b.id]);
        const linksHtml = (b.links || [])
          .map((lnk) =>
            lnk.url
              ? `<a class="btn btn-sm" href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer">${esc(lnk.label)}</a>`
              : `<button type="button" class="btn btn-sm" data-action="${esc(lnk.action)}">${esc(lnk.label)}</button>`
          )
          .join("");

        return `
          <div class="block-row ${checked ? "is-done" : ""}">
            <input type="checkbox" class="block-check" data-day="${day.id}" data-block="${b.id}" ${checked ? "checked" : ""} aria-label="Hoàn thành ${esc(b.title)}" />
            <div>
              <div class="block-meta">
                <span class="mono block-time">${esc(b.time)}</span>
                <span class="block-skill">${esc(b.skill)}</span>
              </div>
              <p class="block-title">${esc(b.title)}</p>
              <p class="block-detail">${esc(b.detail)}</p>
              <div class="block-links">${linksHtml}</div>
            </div>
          </div>`;
      })
      .join("");

    const scoreHtml = (day.scoreInputs || [])
      .map((sc) => {
        const val = state.scores[sc.key] ?? "";
        return `
          <label class="score-field">
            <span>${esc(sc.label)} (≥ ${sc.minPass}/${sc.max}):</span>
            <input type="number" min="0" max="${sc.max}" step="1" value="${esc(val)}" data-score-key="${esc(sc.key)}" placeholder="0-${sc.max}" />
          </label>`;
      })
      .join("");

    const box = document.getElementById("day-workspace");
    box.innerHTML = `
      <div class="day-banner">
        <div>
          <h2>${esc(day.dayLabel)} (${esc(day.date)}) — ${esc(day.theme)}</h2>
          <span class="kpi-chip">KPI sàn: ${esc(day.kpiSummary)} · Đã xong ${doneCount}/${day.blocks.length} block</span>
        </div>
        <button type="button" class="btn btn-sm ${isFrozen ? "btn-primary" : ""}" id="toggle-freeze-btn">
          ${isFrozen ? "Bỏ Đóng băng" : `Đóng băng ngày (${freezeCount}/1 tuần)`}
        </button>
      </div>
      <div class="blocks-list">${blocksHtml}</div>
      <div class="day-footer">
        <div class="scores-form">${scoreHtml || '<span class="muted-sm">Ngày này không có ô nhập điểm Study4.</span>'}</div>
        <button type="button" class="btn btn-primary btn-sm" id="day-copy-report-btn">Copy Check-in ngày này</button>
      </div>`;

    box.querySelectorAll(".block-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (!state.checks[day.id]) state.checks[day.id] = {};
        state.checks[day.id][cb.dataset.block] = cb.checked;
        saveState();
        renderTodayHero();
        renderDayStrip();
        renderDayWorkspace();
        renderStreakTab();
      });
    });

    box.querySelectorAll("[data-score-key]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.scores[inp.dataset.scoreKey] = inp.value;
        saveState();
      });
    });

    box.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => handleAction(btn.dataset.action));
    });

    document.getElementById("toggle-freeze-btn").addEventListener("click", () => {
      if (!isFrozen && freezeCount >= 1) {
        showToast("Đã dùng hết 1 lượt Đóng băng tuần này (Luật kỷ luật).");
        return;
      }
      state.freezes[day.id] = !isFrozen;
      saveState();
      renderTodayHero();
      renderDayStrip();
      renderDayWorkspace();
      renderStreakTab();
    });

    document.getElementById("day-copy-report-btn").addEventListener("click", copyReport);
  }

  function handleAction(action) {
    if (!action) return;
    if (action.startsWith("tab:")) {
      switchTab(action.slice(4));
    } else if (action.startsWith("voice:")) {
      const target = action.slice(6);
      switchTab("voice");
      setTimeout(() => {
        const el = target === "recorder"
          ? document.getElementById("voice-recorder-box")
          : document.getElementById(`voice-${target}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
    } else if (action === "copy:report") {
      copyReport();
    }
  }

  function copyReport() {
    const week = getActiveWeek();
    const day = getActiveDay();
    const dayChecks = state.checks[day.id] || {};
    const doneBlocks = day.blocks.filter((b) => dayChecks[b.id]).map((b) => b.skill);
    const streak = computeStreakSummary();
    const knownCount = Object.values(state.knownVocab).filter(Boolean).length;
    const scoreLines = (day.scoreInputs || [])
      .map((s) => `${s.label}: ${state.scores[s.key] || "?"}/${s.max}`)
      .join(" | ");

    const msg = `Check-in Tuần ${week.weekNumber} - ${day.dayLabel} (${day.date}):
- Đã xong ${doneBlocks.length}/4 block: ${doneBlocks.join(", ") || "Chưa tick"}
- Điểm Study4: ${scoreLines || "Không có"}
- Từ vựng thuộc trên web: ${knownCount}/${DATA.vocabCards.length} (${Math.round((knownCount / DATA.vocabCards.length) * 100)}%)
- Chuỗi hiện tại: ${streak.current} ngày`;

    copyText(msg, "Đã copy Check-in! Dán vào Antigravity để thầy chấm & tick.");
  }

  // ---------- Tab 2: AI Speaking Studio & Voice Reset ----------
  function renderSpeakingDrillBox() {
    const sel = document.getElementById("speaking-drill-select");
    sel.innerHTML = DATA.speakingDrills
      .map((d) => `<option value="${esc(d.id)}" ${state.selectedDrillId === d.id ? "selected" : ""}>[${esc(d.part)}] ${esc(d.title)}</option>`)
      .join("");

    const drill = DATA.speakingDrills.find((d) => d.id === state.selectedDrillId) || DATA.speakingDrills[0];
    document.getElementById("speaking-drill-box").innerHTML = `
      <span class="tag-mini">${esc(drill.part)}</span>
      <p class="drill-q">${esc(drill.question)}</p>
      <p class="muted-sm"><strong>Cụm từ nên cài vào câu nói:</strong> ${drill.targetPhrases.map((p) => `<span class="tag-mini">${esc(p)}</span>`).join(" ")}</p>
      <p class="muted-sm"><strong>Gợi ý trả lời:</strong> ${esc(drill.hint)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
        <button type="button" class="btn btn-sm" id="speak-question-btn">Nghe giám khảo hỏi</button>
      </div>`;

    document.getElementById("speak-question-btn").addEventListener("click", () => speakText(drill.question));

    sel.onchange = () => {
      state.selectedDrillId = sel.value;
      targetCheckSentence = "";
      document.getElementById("pronun-match-box").hidden = true;
      saveState();
      renderSpeakingDrillBox();
    };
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

    const box = document.getElementById("live-transcript-box");
    box.innerHTML = combined
      ? `<p style="margin:0"><strong>Bạn vừa nói:</strong> ${esc(liveTranscript)} <span class="muted-sm">${esc(interimTranscript)}</span></p>`
      : '<p class="muted-sm">Đang lắng nghe... Hãy nói rõ âm cuối và ngắt theo cụm.</p>';

    if (targetCheckSentence) {
      const spokenSet = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, "")));
      const htmlMatch = targetCheckSentence
        .split(/\s+/)
        .map((w) => {
          const clean = w.toLowerCase().replace(/[^a-z']/g, "");
          const hit = clean && spokenSet.has(clean);
          return `<span class="${hit ? "word-hit" : "word-miss"}">${esc(w)}</span>`;
        })
        .join(" ");
      const matchBox = document.getElementById("pronun-match-box");
      matchBox.hidden = false;
      matchBox.innerHTML = `<strong>So khớp câu mẫu (Xanh = khớp · Đỏ = đọc sót/sai):</strong><br>${htmlMatch}`;
    }
  }

  function drawWaveform() {
    const canvas = document.getElementById("rec-waveform");
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d");
    const buf = new Uint8Array(analyser.frequencyBinCount);

    const renderFrame = () => {
      if (!analyser) return;
      analyser.getByteTimeDomainData(buf);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#c2410c";
      ctx.beginPath();
      const slice = canvas.width / buf.length;
      for (let i = 0; i < buf.length; i++) {
        const y = (buf[i] / 128.0) * (canvas.height / 2);
        if (i === 0) ctx.moveTo(0, y);
        else ctx.lineTo(i * slice, y);
      }
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();
      waveRaf = requestAnimationFrame(renderFrame);
    };
    renderFrame();
  }

  function stopWaveform() {
    cancelAnimationFrame(waveRaf);
    analyser = null;
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  function startSpeechToText() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      recognition = new SR();
      recognition.lang = state.voicePreset.startsWith("us") ? "en-US" : "en-GB";
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event) => {
        let finalStr = "";
        let interimStr = "";
        for (let i = 0; i < event.results.length; i++) {
          const r = event.results[i];
          if (r.isFinal) finalStr += `${r[0].transcript} `;
          else interimStr += `${r[0].transcript} `;
        }
        liveTranscript = finalStr.trim();
        interimTranscript = interimStr.trim();
        updateSpeechMetrics(Date.now() - recStartAt);
      };
      recognition.start();
    } catch {
      recognition = null;
    }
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
        statusEl.textContent = "Trình duyệt/kết nối hiện tại cần HTTPS (GitHub Pages) hoặc localhost để mở Mic.";
        return;
      }
      try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRecorder = new MediaRecorder(recStream);

        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          audioCtx = new Ctx();
          const source = audioCtx.createMediaStreamSource(recStream);
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);
          drawWaveform();
        }

        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) recChunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          stopWaveform();
          if (recognition) {
            try { recognition.stop(); } catch {}
          }
          const mime = mediaRecorder.mimeType || "audio/webm";
          const ext = mime.includes("mp4") ? "m4a" : "webm";
          const blob = new Blob(recChunks, { type: mime });
          const url = URL.createObjectURL(blob);
          audioEl.src = url;
          dlLink.href = url;
          dlLink.download = `ielts_speaking_${new Date().toISOString().slice(0, 10)}.${ext}`;
          playbackEl.hidden = false;
          copyPkgBtn.disabled = false;
          updateSpeechMetrics(Date.now() - recStartAt);
          statusEl.textContent = "Đã thu xong! Nghe lại kiểm tra âm cuối, hoặc tải file + Copy Gói Chấm gửi Antigravity.";
          if (recStream) {
            recStream.getTracks().forEach((t) => t.stop());
            recStream = null;
          }
        };

        mediaRecorder.start();
        recStartAt = Date.now();
        startBtn.disabled = true;
        stopBtn.disabled = false;
        playbackEl.hidden = true;
        updateSpeechMetrics(0);
        startSpeechToText();
        statusEl.textContent = targetCheckSentence
          ? `Đang kiểm âm câu mẫu: "${targetCheckSentence}"`
          : "Đang thu âm & gỡ băng trực tiếp... Bấm Dừng thu khi nói xong.";
        clearInterval(recInterval);
        recInterval = setInterval(() => {
          const elapsed = Date.now() - recStartAt;
          timerEl.textContent = formatMs(elapsed);
          updateSpeechMetrics(elapsed);
        }, 500);
      } catch {
        statusEl.textContent = "Chưa được cấp quyền Microphone trên trình duyệt.";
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
      const drill = DATA.speakingDrills.find((d) => d.id === state.selectedDrillId) || DATA.speakingDrills[0];
      const wpm = document.getElementById("metric-wpm").textContent;
      const words = document.getElementById("metric-words").textContent;
      const fillers = document.getElementById("metric-fillers").textContent;
      const textFinal = `${liveTranscript} ${interimTranscript}`.trim() || "(Đã đính kèm file ghi âm tải từ web)";
      const pkg = `Nhờ thầy chấm gắt Speaking (${drill.part} — ${drill.title}):
- Câu hỏi: ${drill.question}
- Thời lượng: ${timerEl.textContent} · Tổng từ: ${words} · Tốc độ: ${wpm} WPM · Từ ngập ngừng: ${fillers}
- Bản gỡ băng thô trên web: "${textFinal}"
- Tôi đã tải file ghi âm kèm theo (đưa vào Lo_trinh_IELTS_6_0/recordings/ để thầy nghe chấm phát âm).`;
      copyText(pkg, "Đã copy Gói Chấm AI Speaking! Gửi vào Antigravity ngay.");
    });

    return beginRecording;
  }

  function renderVoiceLessonsAndPrompts(beginRecording) {
    const lessonsEl = document.getElementById("voice-lessons");
    lessonsEl.innerHTML = DATA.voiceLessons
      .map((lesson) => {
        const drillsHtml = lesson.drills
          .map(
            (dr) => `
            <div class="drill-row">
              <p class="drill-text">${esc(dr.text)}</p>
              <p class="drill-ipa mono">${esc(dr.ipa)}</p>
              <div class="drill-actions">
                <button type="button" class="btn btn-sm btn-primary speak-btn" data-text="${esc(dr.text)}" data-rate="1.0">Nghe 1.0x</button>
                <button type="button" class="btn btn-sm speak-btn" data-text="${esc(dr.text)}" data-rate="0.75">Chậm 0.75x</button>
                <button type="button" class="btn btn-sm check-mic-btn" data-text="${esc(dr.text)}">Kiểm âm bằng Mic</button>
                <span class="drill-note">${esc(dr.note)}</span>
              </div>
            </div>`
          )
          .join("");

        return `
          <article class="voice-card" id="voice-${lesson.id}">
            <div class="voice-head">
              <h3>${esc(lesson.title)}</h3>
              <span class="voice-focus mono">${esc(lesson.focus)}</span>
            </div>
            <p class="voice-rule">${esc(lesson.rule)}</p>
            ${drillsHtml}
          </article>`;
      })
      .join("");

    lessonsEl.querySelectorAll(".speak-btn").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.text, Number(btn.dataset.rate)));
    });

    lessonsEl.querySelectorAll(".check-mic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("voice-recorder-box").scrollIntoView({ behavior: "smooth", block: "start" });
        beginRecording(btn.dataset.text);
      });
    });

    const promptsEl = document.getElementById("prompt-list");
    promptsEl.innerHTML = DATA.prompts
      .map(
        (p) => `
        <article class="prompt-card">
          <h3>${esc(p.title)}</h3>
          <p class="muted-sm">${esc(p.tag)}</p>
          <pre>${esc(p.content)}</pre>
          <button type="button" class="btn btn-sm btn-primary copy-prompt-btn" data-pid="${esc(p.id)}">Copy Prompt này</button>
        </article>`
      )
      .join("");

    promptsEl.querySelectorAll(".copy-prompt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = DATA.prompts.find((x) => x.id === btn.dataset.pid);
        if (p) copyText(p.content, "Đã copy Prompt! Mở app Gemini Live và dán vào.");
      });
    });
  }

  // ---------- Tab 3: Listening Lab + Intro & Resources ----------
  async function playDialogueLines(lines, statusNode) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ phát thoại.");
      return;
    }
    dialogueAbort = false;
    window.speechSynthesis.cancel();

    for (let i = 0; i < lines.length; i++) {
      if (dialogueAbort) break;
      const line = lines[i];
      if (statusNode) statusNode.textContent = `Đang phát lượt ${i + 1}/${lines.length} (${line.speaker === "M" ? "Giọng Nam" : "Giọng Nữ"})...`;
      await new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(line.text);
        const v = pickVoiceForPreset(line.speaker === "M" ? "uk-m" : "uk-f");
        if (v) {
          u.voice = v;
          u.lang = v.lang;
        } else {
          u.lang = "en-GB";
        }
        u.rate = state.voiceRate || 0.95;
        u.onend = resolve;
        u.onerror = resolve;
        window.speechSynthesis.speak(u);
      });
    }
    if (statusNode && !dialogueAbort) statusNode.textContent = "Đã phát xong đoạn băng!";
  }

  function renderListeningLabs() {
    const lab = DATA.listeningLabs.find((l) => l.id === state.selectedLabId) || DATA.listeningLabs[0];
    const inputs = state.labInputs[lab.id] || {};
    const checked = Boolean(state.labChecked[lab.id]);

    let correctCount = 0;
    const qsHtml = lab.questions
      .map((q) => {
        const val = inputs[q.id] || "";
        const norm = val.trim().toLowerCase().replace(/\s+/g, " ");
        const isOk = checked && q.answers.includes(norm);
        if (isOk) correctCount++;
        const rowCls = checked ? (isOk ? "is-correct" : "is-wrong") : "";
        return `
          <div class="lab-q-row ${rowCls}">
            <span>${esc(q.prompt)}</span>
            <input type="text" value="${esc(val)}" data-qid="${esc(q.id)}" placeholder="Nhập đáp án..." aria-label="${esc(q.prompt)}" />
            ${checked ? `<div class="lab-explain"><strong>${isOk ? "Đúng" : `Sai (Đáp án: ${esc(q.answers[0])})`}:</strong> ${esc(q.explain)}</div>` : ""}
          </div>`;
      })
      .join("");

    const box = document.getElementById("listening-lab-box");
    box.innerHTML = `
      <div class="lab-sidebar">
        ${DATA.listeningLabs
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
            <p class="muted-sm">${esc(lab.level)} · ${esc(lab.instruction)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm btn-primary" id="lab-play-btn">Phát đoạn băng (2 giọng)</button>
            <button type="button" class="btn btn-sm" id="lab-stop-btn">Dừng</button>
          </div>
        </div>
        <p class="muted-sm" id="lab-play-status" style="margin-bottom:8px">Mẹo: Nghe 1 lần rồi bấm Chấm gắt trước khi mở Transcript.</p>
        ${qsHtml}
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px">
          <button type="button" class="btn btn-sm btn-primary" id="lab-grade-btn">Chấm gắt theo luật Cambridge</button>
          <button type="button" class="btn btn-sm" id="lab-script-toggle">Xem / Ẩn Transcript</button>
          ${checked ? `<strong class="mono">Kết quả: ${correctCount}/${lab.questions.length}</strong>` : ""}
        </div>
        <div class="lab-script" id="lab-script-box" hidden>
          ${lab.dialogue.map((line) => `<p><strong>${line.speaker === "M" ? "Nam" : "Nữ"}:</strong> ${esc(line.text)}</p>`).join("")}
        </div>
      </article>`;

    box.querySelectorAll("[data-lid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dialogueAbort = true;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        state.selectedLabId = btn.dataset.lid;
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
      playDialogueLines(lab.dialogue, document.getElementById("lab-play-status"));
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

  function renderIntroAndResources() {
    const L = DATA.introGuides.listening;
    const W = DATA.introGuides.writing;
    document.getElementById("intro-content").innerHTML = `
      <article class="intro-card">
        <h3>${esc(L.title)}</h3>
        <ul class="intro-list">
          ${L.parts.map((p) => `<li><strong>${esc(p.name)}:</strong> ${esc(p.desc)} <em>(Mục tiêu: ${esc(p.target)})</em></li>`).join("")}
        </ul>
        <p class="section-title" style="margin:14px 0 6px;font-size:0.9rem">Luật phòng thi Nghe</p>
        <ul class="intro-list">
          ${L.rules.map((r) => `<li>${esc(r)}</li>`).join("")}
        </ul>
      </article>
      <article class="intro-card">
        <h3>${esc(W.title)}</h3>
        <ul class="intro-list">
          ${W.tasks.map((t) => `<li><strong>${esc(t.name)}:</strong> ${esc(t.desc)}</li>`).join("")}
        </ul>
        <p class="section-title" style="margin:14px 0 6px;font-size:0.9rem">Luật &amp; Lộ trình Viết</p>
        <ul class="intro-list">
          ${W.rules.map((r) => `<li>${esc(r)}</li>`).join("")}
        </ul>
      </article>`;

    document.getElementById("resource-list").innerHTML = DATA.resources
      .map(
        (grp) => `
        <article class="resource-card">
          <h3>${esc(grp.group)}</h3>
          <div>
            ${grp.items
              .map(
                (it) => `
                <div class="res-item">
                  <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(it.name)}</a>
                  <span class="tag-mini">${esc(it.badge)}</span>
                </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  // ---------- Tab 4: Vocabulary 60 Cards ----------
  function getFilteredCards() {
    return DATA.vocabCards.filter((c) => {
      const bandOk = state.vocabBand === "all" || c.band === state.vocabBand;
      const topicOk = state.vocabTopic === "all" || c.topic === state.vocabTopic;
      return bandOk && topicOk;
    });
  }

  function renderVocab() {
    const bands = ["4.5", "5.5", "6.0"];
    document.getElementById("band-bars").innerHTML = bands
      .map((b) => {
        const list = DATA.vocabCards.filter((c) => c.band === b);
        const known = list.filter((c) => state.knownVocab[c.id]).length;
        const pct = Math.round((known / list.length) * 100);
        return `
          <div class="band-bar-card">
            <div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:700">
              <span>Tầng Band ${esc(b)}</span>
              <span class="mono">${known}/${list.length} (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

    const cards = getFilteredCards();
    if (state.fcIndex >= cards.length) state.fcIndex = 0;

    const totalKnown = DATA.vocabCards.filter((c) => state.knownVocab[c.id]).length;
    document.getElementById("vocab-progress-line").textContent =
      `Tổng đã thuộc: ${totalKnown}/${DATA.vocabCards.length} · Đạt ≥ 85% Band 4.5 trước khi mở Band 5.5.`;

    const stage = document.getElementById("flashcard-stage");
    if (cards.length === 0) {
      stage.innerHTML = "<p>Không có thẻ nào khớp bộ lọc.</p>";
    } else {
      const card = cards[state.fcIndex];
      const known = Boolean(state.knownVocab[card.id]);
      const frontHtml = `
        <p class="fc-term">${esc(card.term)}</p>
        <p class="fc-gap">${esc(card.gap)}</p>
        <p class="muted-sm" style="margin-top:10px">Chạm vào thẻ để lật xem nghĩa, IPA và ví dụ</p>`;
      const backHtml = `
        <p class="fc-back-line"><strong>Nghĩa:</strong> ${esc(card.meaning)}</p>
        <p class="fc-back-line"><strong>IPA:</strong> <span class="mono">${esc(card.ipa)}</span></p>
        <p class="fc-back-line"><strong>Ví dụ:</strong> ${esc(card.example)}</p>
        <p class="fc-back-line"><strong>Dùng cho:</strong> ${esc(card.usage)}</p>`;

      stage.innerHTML = `
        <div class="fc-top">
          <span>Thẻ ${state.fcIndex + 1} / ${cards.length} · <strong>Band ${esc(card.band)}</strong> · ${esc(card.topic)}</span>
          <span class="tag-mini">${known ? "Đã thuộc" : "Đang học"}</span>
        </div>
        <div class="fc-body" id="fc-card-face" tabindex="0" role="button" aria-label="Lật thẻ từ vựng">
          ${state.fcFlipped ? backHtml : frontHtml}
        </div>
        <div class="fc-controls">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="fc-prev">Trước</button>
            <button type="button" class="btn btn-sm btn-primary" id="fc-speak-native">Giọng người thật</button>
            <button type="button" class="btn btn-sm" id="fc-speak">Nghe cả câu ví dụ</button>
            <button type="button" class="btn btn-sm" id="fc-next">Tiếp</button>
          </div>
          <button type="button" class="btn btn-sm ${known ? "" : "btn-primary"}" id="fc-mark-known">${known ? "Chuyển Cần ôn" : "Đánh dấu Đã thuộc"}</button>
        </div>`;

      document.getElementById("fc-card-face").addEventListener("click", () => {
        state.fcFlipped = !state.fcFlipped;
        renderVocab();
      });
      document.getElementById("fc-prev").addEventListener("click", () => {
        state.fcIndex = (state.fcIndex - 1 + cards.length) % cards.length;
        state.fcFlipped = false;
        renderVocab();
      });
      document.getElementById("fc-next").addEventListener("click", () => {
        state.fcIndex = (state.fcIndex + 1) % cards.length;
        state.fcFlipped = false;
        renderVocab();
      });
      document.getElementById("fc-speak-native").addEventListener("click", () => {
        playRealWordAudio(card.headword, card.term);
      });
      document.getElementById("fc-speak").addEventListener("click", () => {
        speakText(card.example, state.voiceRate);
      });
      document.getElementById("fc-mark-known").addEventListener("click", () => {
        state.knownVocab[card.id] = !known;
        if (!known && state.fcIndex < cards.length - 1) {
          state.fcIndex++;
          state.fcFlipped = false;
        }
        saveState();
        renderVocab();
        renderStreakTab();
      });
    }

    const listEl = document.getElementById("vocab-list");
    listEl.innerHTML = cards
      .map((c) => {
        const known = Boolean(state.knownVocab[c.id]);
        return `
          <article class="vocab-item ${known ? "is-known" : ""}">
            <div class="vocab-item-head">
              <strong>${esc(c.term)}</strong>
              <span class="tag-mini">Band ${esc(c.band)} · ${esc(c.topic)}</span>
            </div>
            <div class="muted-sm mono">${esc(c.ipa)}</div>
            <p style="margin:6px 0;font-size:0.84rem">${esc(c.meaning)}</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm v-native" data-hw="${esc(c.headword)}" data-term="${esc(c.term)}">Giọng thật</button>
              <button type="button" class="btn btn-sm v-speak" data-txt="${esc(c.example)}">Nghe ví dụ</button>
              <button type="button" class="btn btn-sm v-toggle" data-vid="${esc(c.id)}">${known ? "Đã thuộc" : "Đánh dấu thuộc"}</button>
            </div>
          </article>`;
      })
      .join("");

    listEl.querySelectorAll(".v-native").forEach((b) => {
      b.addEventListener("click", () => playRealWordAudio(b.dataset.hw, b.dataset.term));
    });
    listEl.querySelectorAll(".v-speak").forEach((b) => {
      b.addEventListener("click", () => speakText(b.dataset.txt, state.voiceRate));
    });
    listEl.querySelectorAll(".v-toggle").forEach((b) => {
      b.addEventListener("click", () => {
        state.knownVocab[b.dataset.vid] = !state.knownVocab[b.dataset.vid];
        saveState();
        renderVocab();
        renderStreakTab();
      });
    });
  }

  function initVocabFilters() {
    document.querySelectorAll("[data-band]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.vocabBand = chip.dataset.band;
        state.fcIndex = 0;
        state.fcFlipped = false;
        document.querySelectorAll("[data-band]").forEach((x) => x.classList.remove("is-active"));
        chip.classList.add("is-active");
        saveState();
        renderVocab();
      });
    });

    document.querySelectorAll("[data-topic]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.vocabTopic = chip.dataset.topic;
        state.fcIndex = 0;
        state.fcFlipped = false;
        document.querySelectorAll("[data-topic]").forEach((x) => x.classList.remove("is-active"));
        chip.classList.add("is-active");
        saveState();
        renderVocab();
      });
    });

    document.getElementById("download-tsv-btn").addEventListener("click", () => {
      const lines = DATA.vocabCards.map((c) => {
        const front = `${c.term}<br><i>${c.gap}</i>`;
        const back = `<b>Nghĩa:</b> ${c.meaning}<br><b>IPA:</b> ${c.ipa}<br><b>Ví dụ:</b> ${c.example}<br><b>Dùng cho:</b> ${c.usage}`;
        const tags = `Band_${c.band} Topic_${c.topic}`;
        return `${front}\t${back}\t${tags}`;
      });
      const blob = new Blob([lines.join("\n")], { type: "text/tab-separated-values;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ielts_60_cards_band_topic.tsv";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải trọn bộ 60 thẻ Anki (.tsv 3 cột)!");
    });
  }

  // ---------- Tab 5: Streak, Gates & .ics Phone Reminder ----------
  function downloadIcsReminder() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//VKU IELTS 6.0 Coach Studio//VI",
      "BEGIN:VEVENT",
      "UID:ielts-60-daily-1000@deltapclqddanang.github.io",
      "DTSTAMP:20261214T100000Z",
      "DTSTART;TZID=Asia/Ho_Chi_Minh:20261214T100000",
      "DTEND;TZID=Asia/Ho_Chi_Minh:20261214T113000",
      "RRULE:FREQ=DAILY;COUNT=182",
      "SUMMARY:Học IELTS 6.0 (Anki + Nói + Nghe + Đọc/Viết)",
      "DESCRIPTION:Mở app web IELTS 6.0 Studio học 90 phút theo 4 block 10:00–11:30 để giữ Streak!",
      "BEGIN:VALARM",
      "TRIGGER:-PT5M",
      "ACTION:DISPLAY",
      "DESCRIPTION:Còn 5 phút tới giờ học IELTS 6.0 (10:00–11:30)!",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Nhac_Hoc_IELTS_10h_hang_ngay.ics";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã tải lịch nhắc .ics! Mở file trên điện thoại để cài báo thức 09:55 mỗi ngày.");
  }

  function buildGoogleCalendarUrl() {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: "Học IELTS 6.0 (10:00–11:30)",
      details: "Mở IELTS 6.0 Coach Studio hoàn thành 4 block Anki + Luyện giọng/Nói + Nghe + Đọc/Viết.",
      dates: "20261214T100000/20261214T113000",
      recur: "RRULE:FREQ=DAILY;COUNT=182",
      ctz: "Asia/Ho_Chi_Minh"
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function initReminders() {
    const gcalUrl = buildGoogleCalendarUrl();
    document.getElementById("gcal-link").href = gcalUrl;
    document.getElementById("dlg-gcal-link").href = gcalUrl;

    document.getElementById("download-ics-btn").addEventListener("click", downloadIcsReminder);
    document.getElementById("dlg-download-ics").addEventListener("click", downloadIcsReminder);

    document.getElementById("enable-web-notif-btn").addEventListener("click", async () => {
      if (!("Notification" in window)) {
        showToast("Trình duyệt không hỗ trợ Web Notification. Hãy dùng file .ics!");
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        new Notification("IELTS 6.0 Studio đã bật thông báo", {
          body: "Nhớ cài thêm file .ics để điện thoại nhắc lúc 09:55 ngay cả khi tắt máy tính!"
        });
      } else {
        showToast("Bạn chưa cấp quyền thông báo trình duyệt.");
      }
    });

    const dlg = document.getElementById("reminder-dialog");
    document.getElementById("open-reminder-btn").addEventListener("click", () => {
      if (dlg.showModal) dlg.showModal();
      else dlg.setAttribute("open", "");
    });
    document.getElementById("close-reminder-btn").addEventListener("click", () => {
      if (dlg.close) dlg.close();
      else dlg.removeAttribute("open");
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg && dlg.close) dlg.close();
    });
  }

  function renderStreakTab() {
    const week = getActiveWeek();
    const streak = computeStreakSummary();
    const totalKnown = Object.values(state.knownVocab).filter(Boolean).length;

    document.getElementById("streak-count").textContent = `${streak.current} ngày`;
    document.getElementById("matrix-heading").textContent = `Bảng Tick ${week.title}`;

    document.getElementById("streak-stats").innerHTML = `
      <div class="kpi-box"><div class="kpi-label">Streak hiện tại</div><div class="kpi-value mono">${streak.current} ngày</div></div>
      <div class="kpi-box"><div class="kpi-label">Kỷ lục đạt được</div><div class="kpi-value mono">${streak.best} ngày</div></div>
      <div class="kpi-box"><div class="kpi-label">Đóng băng tuần này</div><div class="kpi-value mono">${streak.freezeUsedThisWeek} / 1</div></div>
      <div class="kpi-box"><div class="kpi-label">Từ vựng thuộc</div><div class="kpi-value mono">${totalKnown} / ${DATA.vocabCards.length}</div></div>`;

    document.getElementById("week-matrix").innerHTML = `
      <table class="matrix-table">
        <thead>
          <tr><th>Ngày</th><th>10:00 Anki</th><th>10:15 Giọng &amp; Nói</th><th>10:40 Nghe</th><th>11:05 Đọc/Viết</th><th>Trạng thái</th></tr>
        </thead>
        <tbody>
          ${week.days
            .map((d) => {
              const c = state.checks[d.id] || {};
              const st = getDayStatus(d.id);
              const lbl = statusLabel(st);
              return `
                <tr>
                  <td><strong>${esc(d.dayLabel)}</strong> (${esc(d.date)})</td>
                  <td>${c.anki ? "Xong" : "—"}</td>
                  <td>${c.speak ? "Xong" : "—"}</td>
                  <td>${c.listen ? "Xong" : "—"}</td>
                  <td>${c.rw ? "Xong" : "—"}</td>
                  <td class="${lbl.cls}"><strong>${esc(lbl.text)}</strong></td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>`;

    document.getElementById("gates-list").innerHTML = DATA.gates
      .map(
        (g) => `
        <article class="gate-card">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h3>${esc(g.name)}</h3>
            <span class="tag-mini">${esc(g.week)}</span>
          </div>
          <p class="muted-sm">${esc(g.req)}</p>
        </article>`
      )
      .join("");

    document.getElementById("strict-rules-list").innerHTML = DATA.strictRules
      .map((r) => `<li>${esc(r)}</li>`)
      .join("");
  }

  function initBackupControls() {
    document.getElementById("export-json-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ielts_coach_backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã xuất file sao lưu tiến độ JSON!");
    });

    document.getElementById("import-json-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = { ...structuredClone(defaultState), ...parsed };
          saveState();
          renderTodayHero();
          renderDayStrip();
          renderDayWorkspace();
          renderVocab();
          renderStreakTab();
          showToast("Đã khôi phục tiến độ thành công!");
        } catch {
          showToast("File JSON không hợp lệ.");
        }
      };
      reader.readAsText(file);
    });
  }

  // ---------- Boot ----------
  initTheme();
  initTimer();
  initTabs();
  initReminders();
  initVocabFilters();
  initBackupControls();

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  }
  renderVoiceBars();

  document.getElementById("copy-report-btn").addEventListener("click", copyReport);

  const beginRecording = initRecorder();
  renderTodayHero();
  renderDayStrip();
  renderDayWorkspace();
  renderSpeakingDrillBox();
  renderVoiceLessonsAndPrompts(beginRecording);
  renderListeningLabs();
  renderIntroAndResources();
  renderVocab();
  renderStreakTab();
})();
