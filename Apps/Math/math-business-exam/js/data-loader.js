/* ==========================================================================
   js/data-loader.js — Loads data/*.json via fetch() with transparent
   fallback to window.__EXAM_DATA__ (js/data-bundle.js) for file:// usage
   ========================================================================== */
(function (App) {
  'use strict';

  async function fetchJson(url) {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} loading ${url}`);
    }
    return res.json();
  }

  function buildIndex(raw) {
    const chapters = [raw.ch2, raw.ch3];
    const lessons = [];
    const lessonById = new Map();
    const allQuestions = [];
    const questionById = new Map();

    for (const ch of chapters) {
      if (!ch || !Array.isArray(ch.lessons)) continue;
      for (const lesson of ch.lessons) {
        const enrichedLesson = {
          ...lesson,
          chapterId: ch.id,
          chapterNumber: ch.number,
          chapterTitle: ch.title
        };
        lessons.push(enrichedLesson);
        lessonById.set(lesson.id, enrichedLesson);

        if (Array.isArray(lesson.questions)) {
          for (const q of lesson.questions) {
            const enrichedQ = {
              ...q,
              lessonId: lesson.id,
              lessonCode: lesson.code,
              lessonTitle: lesson.title,
              chapterId: ch.id,
              chapterNumber: ch.number,
              chapterTitle: ch.title
            };
            allQuestions.push(enrichedQ);
            questionById.set(q.id, enrichedQ);
          }
        }
      }
    }

    return {
      syllabus: raw.syllabus,
      ch2: raw.ch2,
      ch3: raw.ch3,
      chapters,
      lessons,
      lessonById,
      allQuestions,
      questionById,
      allQuestionIds: allQuestions.map((q) => q.id),
      allQuestionIdSet: new Set(allQuestions.map((q) => q.id))
    };
  }

  async function loadAllData() {
    // Avoid triggering browser CORS console errors when double-clicking index.html (file://)
    if (window.location.protocol === 'file:' && window.__EXAM_DATA__) {
      return buildIndex(window.__EXAM_DATA__);
    }

    try {
      const [syllabus, ch2, ch3] = await Promise.all([
        fetchJson('data/syllabus.json'),
        fetchJson('data/ch2-limits.json'),
        fetchJson('data/ch3-matrices.json')
      ]);
      return buildIndex({ syllabus, ch2, ch3 });
    } catch (_err) {
      if (window.__EXAM_DATA__) {
        return buildIndex(window.__EXAM_DATA__);
      }
      throw new Error('Unable to load syllabus data from JSON or fallback bundle.');
    }
  }

  App.DataLoader = {
    loadAllData,
    buildIndex
  };
})(window.MathExam = window.MathExam || {});
