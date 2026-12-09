/* ==========================================================================
   Java OOP Exam Studio — Aggregator (12 Chapters + 60 All-Theory + 520 EN · VI MCQs)
   ========================================================================== */

window.OOP_DATA = {
  chapters: window.OOP_LECTURES || [],
  lectureNotes: window.OOP_LECTURE_NOTES || null,
  slideExercises: window.OOP_SLIDE_EXERCISES || [],
  enMap: Object.assign(
    {},
    window.OOP_EN_1 || {},
    window.OOP_EN_2 || {},
    window.OOP_EN_3 || {},
    window.OOP_EN_4 || {},
    window.OOP_EN_5 || {},
    window.OOP_EN_6 || {}
  ),
  glossary: window.OOP_GLOSSARY || {},
  questions: [
    ...(window.OOP_Q_CH1_3 || []),
    ...(window.OOP_Q_CH4_6 || []),
    ...(window.OOP_Q_CH7_9 || []),
    ...(window.OOP_Q_EXTRA_90 || []),
    ...(window.OOP_Q_HARD_10PT || []),
    ...(window.OOP_Q_CH10_11 || []),
    ...(window.OOP_Q_THEORY_60 || [])
  ]
};
