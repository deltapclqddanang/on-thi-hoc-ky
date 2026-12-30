/* ==========================================================================
   Database Systems 10/10 Studio — English-Only Data Aggregator (v16)
   915 Unique English MCQs:
     - Slides & Keywords Bank: 320 Qs (250 Slide Ch 1–4 + 70 VKU SQL / Web Traps)
     - Section 1 (PDF 1 PTIT): 345 Qs (Q1–Q345)
     - Section 2 (PDF 2 CSDL): 250 Qs (Q1–Q250)
     - Section 3 (6 Exam Sets × 50 Qs = 300 Qs, modeled on LetQA 6 Sets + Exam Blueprint)
   ========================================================================== */

(function () {
  "use strict";

  const VN_REGEX = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

  function cleanRef(ref) {
    if (!ref) return "Database Systems Slides (Ch 1–4)";
    return String(ref)
      .replace(/Chuyên đề/gi, "Topic")
      .replace(/Note buổi giảng/gi, "Lecture Notes")
      .replace(/Chương/gi, "Chapter")
      .replace(/Trang/gi, "Page");
  }

  function normalizeSlideQ(raw) {
    const prompt = raw.promptEn || raw.prompt || "";
    const options = raw.optionsEn || raw.options || [];
    const ans = typeof raw.answer === "number" ? raw.answer : 0;
    const ref = cleanRef(raw.ref);
    let explain = raw.explainEn || raw.explain || "";
    if (!explain || VN_REGEX.test(explain)) {
      explain = `Key concept: "${options[ans] || ""}". Review this keyword and rule in ${ref}.`;
    }
    const chVal = typeof raw.ch === "number" ? raw.ch : 7;
    return {
      id: raw.id,
      bank: "slides",
      ch: chVal,
      topic: chVal === 0 ? "Teacher's Review Guide" : "Ch " + chVal,
      kind: raw.kind || "theory",
      diff: raw.diff || "medium",
      hot: Boolean(raw.hot),
      prompt: prompt.replace(/\(in Vietnamese lab exercises\)/gi, "(SQL Lab)"),
      code: raw.code || "",
      options,
      answer: ans,
      explain,
      ref
    };
  }

  function normalizeTupleQ(tuple, bankKey, prefix, sourceLabel) {
    const [num, topic, prompt, options, answer, explain] = tuple;
    return {
      id: `${prefix}_${String(num).padStart(3, "0")}`,
      num,
      bank: bankKey,
      ch: 0,
      topic: topic || "General",
      kind: /SQL|Query|Queries|Algebra/i.test(topic || "") ? "code" : "theory",
      diff: "medium",
      hot: false,
      prompt,
      code: "",
      options,
      answer,
      explain,
      ref: `${sourceLabel} · Q${num}`
    };
  }

  const slidesBase = [
    ...(window.DB_Q_TEACHER || []),
    ...(window.DB_Q_CH1_2 || []),
    ...(window.DB_Q_CH3 || []),
    ...(window.DB_Q_CH4 || []),
    ...(window.DB_Q_EXTRA || [])
  ].map(normalizeSlideQ);

  const pdf1List = [
    ...(window.DB_PDF1_PART1 || []),
    ...(window.DB_PDF1_PART2 || [])
  ].map((t) => normalizeTupleQ(t, "pdf1", "p1", "Section 1 · PDF 345 Bank"));

  const pdf2List = [
    ...(window.DB_PDF2_PART1 || []),
    ...(window.DB_PDF2_PART2 || [])
  ].map((t) => normalizeTupleQ(t, "pdf2", "p2", "Section 2 · PDF 250 Bank"));

  // Build Section 3: 6 Curated 50-Question Practice Sets (LetQA 6-Set Blueprint + Slides + PDF 2 + VKU SQL Traps)
  // Zero question overlap across the 6 sets (6 x 50 = 300 distinct questions).
  const extraOnly = slidesBase.filter((q) => q.id.startsWith("db_tg_") || q.id.startsWith("db_ex_"));
  const slideCore = slidesBase.filter((q) => !q.id.startsWith("db_tg_") && !q.id.startsWith("db_ex_"));

  const setTitles = [
    { id: "set1", label: "Set 1", subtitle: "LetQA Exam 1 + Ch 1–4 & SQL Traps (50 Qs)" },
    { id: "set2", label: "Set 2", subtitle: "LetQA Exam 2 + Keys, Mapping & Joins (50 Qs)" },
    { id: "set3", label: "Set 3", subtitle: "LetQA Exam 3 + Relational Algebra & FDs (50 Qs)" },
    { id: "set4", label: "Set 4", subtitle: "LetQA Exam 4 + Normalization 1NF–BCNF (50 Qs)" },
    { id: "set5", label: "Set 5", subtitle: "LetQA Exam 5 + SQL Subqueries & Views (50 Qs)" },
    { id: "set6", label: "Set 6", subtitle: "LetQA Exam 6 + Comprehensive 10/10 Sprint (50 Qs)" }
  ];

  // Deterministic stride selection so each set spans all chapters/topics cleanly without overlap
  const examSets = setTitles.map((meta, sIdx) => {
    const qs = [];
    // 20 questions from LetQA / PDF 1 (stride 6 across 345 Qs -> 20 distinct per set)
    for (let k = 0; k < 20; k++) {
      const q = pdf1List[(sIdx + k * 6) % pdf1List.length];
      if (q) qs.push(q);
    }
    // 12 questions from PDF 2 (SQL, FDs, Normalization, ER -> stride 6)
    for (let k = 0; k < 12; k++) {
      const q = pdf2List[(sIdx + k * 6) % pdf2List.length];
      if (q) qs.push(q);
    }
    // 8 questions from Slide Ch 1–4 Core (stride 6)
    for (let k = 0; k < 8; k++) {
      const q = slideCore[(sIdx + k * 6) % slideCore.length];
      if (q) qs.push(q);
    }
    // 10 high-yield VKU SQL / Web Trap questions (non-overlapping slices of 10 from 70)
    for (let k = 0; k < 10; k++) {
      const q = extraOnly[(sIdx * 10 + k) % extraOnly.length];
      if (q) qs.push(q);
    }
    return {
      ...meta,
      questions: qs.slice(0, 50)
    };
  });

  const allQuestions = [...slidesBase, ...pdf1List, ...pdf2List];
  const allById = {};
  allQuestions.forEach((q) => {
    allById[q.id] = q;
  });

  window.DB_DATA = {
    chapters: window.DB_LECTURES || [],
    lectureNotes: window.DB_LECTURE_NOTES || null,
    glossary: window.DB_GLOSSARY || {},
    keywords: window.DB_KEYWORDS || [],
    banks: {
      slides: slidesBase,
      pdf1: pdf1List,
      pdf2: pdf2List,
      sets6: examSets
    },
    allQuestions,
    allById
  };
})();
