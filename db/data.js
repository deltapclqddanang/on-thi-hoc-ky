/* ==========================================================================
   Database Systems Exam Studio — Data Aggregator
   ========================================================================== */

window.DB_DATA = {
  chapters: window.DB_LECTURES || [],
  lectureNotes: window.DB_LECTURE_NOTES || null,
  glossary: window.DB_GLOSSARY || {},
  questions: [
    ...(window.DB_Q_CH1_2 || []),
    ...(window.DB_Q_CH3 || []),
    ...(window.DB_Q_CH4 || [])
  ]
};
