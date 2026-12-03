/* ==========================================================================
   Java OOP Exam Studio — Aggregator (Note + 10 Chapters + 360 Bilingual EN/VI MCQs)
   ========================================================================== */

window.OOP_DATA = {
  chapters: window.OOP_LECTURES || [],
  enMap: Object.assign(
    {},
    window.OOP_EN_1 || {},
    window.OOP_EN_2 || {},
    window.OOP_EN_3 || {},
    window.OOP_EN_4 || {}
  ),
  glossary: window.OOP_GLOSSARY || {},
  questions: [
    ...(window.OOP_Q_CH1_3 || []),
    ...(window.OOP_Q_CH4_6 || []),
    ...(window.OOP_Q_CH7_9 || []),
    ...(window.OOP_Q_EXTRA_90 || []),
    ...(window.OOP_Q_HARD_10PT || [])
  ]
};
