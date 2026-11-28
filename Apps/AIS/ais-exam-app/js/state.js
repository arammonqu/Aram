/* ==========================================================================
   Reactive State Store + Versioned localStorage Persistence + Export/Import
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  const STORAGE_KEY = 'ais_exam_app_v1';
  const FONT_SCALES = ['sm', 'md', 'lg', 'xl'];

  function createDefaultState(preservePrefs) {
    const prefs = preservePrefs || {
      theme: 'light',
      fontScale: 'md',
      allowExamPeek: false,
      showArabic: false
    };
    return {
      version: 1,
      masteryByQuestionId: {},
      flaggedIds: [],
      flashcardStatus: {},
      examHistory: [],
      activeExam: null,
      studySession: {
        chapter: 'all',
        module: 'all',
        type: 'all',
        status: 'all',
        currentQuestionId: null
      },
      preferences: {
        theme: prefs.theme === 'dark' ? 'dark' : 'light',
        fontScale: FONT_SCALES.includes(prefs.fontScale) ? prefs.fontScale : 'md',
        allowExamPeek: Boolean(prefs.allowExamPeek),
        showArabic: Boolean(prefs.showArabic)
      }
    };
  }

  function loadFromStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (_) {
      return createDefaultState();
    }
  }

  function normalizeActiveExam(ex) {
    if (!ex || typeof ex !== 'object' || !Array.isArray(ex.questionIds) || ex.questionIds.length === 0) {
      return null;
    }
    const qIds = ex.questionIds.filter((id) => typeof id === 'string');
    if (qIds.length === 0) return null;
    const maxIdx = qIds.length - 1;
    const rawIdx = Number.isFinite(Number(ex.currentIndex)) ? Math.floor(Number(ex.currentIndex)) : 0;
    return {
      id: typeof ex.id === 'string' ? ex.id : 'exam-' + Date.now(),
      title: typeof ex.title === 'string' ? ex.title : 'AIS Practice Exam',
      scopeLabel: typeof ex.scopeLabel === 'string' ? ex.scopeLabel : 'Custom Scope',
      startedAt: typeof ex.startedAt === 'string' ? ex.startedAt : new Date().toISOString(),
      durationSec: Math.max(0, Number(ex.durationSec) || 0),
      remainingSec: Math.max(0, Number(ex.remainingSec) || 0),
      allowPeek: Boolean(ex.allowPeek),
      currentIndex: Math.max(0, Math.min(maxIdx, rawIdx)),
      questionIds: qIds,
      answers: ex.answers && typeof ex.answers === 'object' ? ex.answers : {},
      peekedIds: Array.isArray(ex.peekedIds) ? ex.peekedIds.filter((id) => typeof id === 'string') : [],
      flaggedIds: Array.isArray(ex.flaggedIds) ? ex.flaggedIds.filter((id) => typeof id === 'string') : [],
      submitted: Boolean(ex.submitted),
      elapsedSec: Math.max(0, Number(ex.elapsedSec) || 0)
    };
  }

  function normalizeState(raw) {
    const base = createDefaultState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      version: 1,
      masteryByQuestionId: raw.masteryByQuestionId && typeof raw.masteryByQuestionId === 'object' ? raw.masteryByQuestionId : {},
      flaggedIds: Array.isArray(raw.flaggedIds) ? Array.from(new Set(raw.flaggedIds.filter((x) => typeof x === 'string'))) : [],
      flashcardStatus: raw.flashcardStatus && typeof raw.flashcardStatus === 'object' ? raw.flashcardStatus : {},
      examHistory: Array.isArray(raw.examHistory) ? raw.examHistory.slice(0, 50) : [],
      activeExam: normalizeActiveExam(raw.activeExam),
      studySession: Object.assign({}, base.studySession, raw.studySession || {}),
      preferences: {
        theme: raw.preferences && raw.preferences.theme === 'dark' ? 'dark' : 'light',
        fontScale: raw.preferences && FONT_SCALES.includes(raw.preferences.fontScale) ? raw.preferences.fontScale : 'md',
        allowExamPeek: Boolean(raw.preferences && raw.preferences.allowExamPeek),
        showArabic: Boolean(raw.preferences && raw.preferences.showArabic)
      }
    };
  }

  let currentState = loadFromStorage();
  const listeners = new Set();

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
    } catch (_) {
      // Ignore quota / restricted storage environments gracefully
    }
  }

  function notify() {
    listeners.forEach((fn) => {
      try {
        fn(currentState);
      } catch (err) {
        console.error('State listener error:', err);
      }
    });
  }

  function get() {
    return currentState;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function mutate(updater) {
    updater(currentState);
    persist();
    notify();
  }

  function recordAttempt(questionId, isCorrect, explicitStatus) {
    mutate((s) => {
      const prev = s.masteryByQuestionId[questionId] || {
        status: 'unseen',
        attempts: 0,
        correctCount: 0,
        lastSeen: null
      };
      const nextStatus = explicitStatus || (isCorrect ? 'mastered' : 'missed');
      s.masteryByQuestionId[questionId] = {
        status: nextStatus,
        attempts: prev.attempts + 1,
        correctCount: prev.correctCount + (isCorrect ? 1 : 0),
        lastSeen: new Date().toISOString()
      };
    });
  }

  function setMastery(questionId, status) {
    if (!['unseen', 'missed', 'hard', 'mastered'].includes(status)) return;
    mutate((s) => {
      const prev = s.masteryByQuestionId[questionId] || {
        status: 'unseen',
        attempts: 0,
        correctCount: 0,
        lastSeen: null
      };
      s.masteryByQuestionId[questionId] = {
        status,
        attempts: Math.max(prev.attempts, status === 'unseen' ? 0 : 1),
        correctCount: status === 'mastered' ? Math.max(prev.correctCount, 1) : prev.correctCount,
        lastSeen: new Date().toISOString()
      };
    });
  }

  function toggleFlag(questionId) {
    let isNowFlagged = false;
    mutate((s) => {
      const idx = s.flaggedIds.indexOf(questionId);
      if (idx >= 0) {
        s.flaggedIds.splice(idx, 1);
        isNowFlagged = false;
      } else {
        s.flaggedIds.push(questionId);
        isNowFlagged = true;
      }
    });
    return isNowFlagged;
  }

  function isFlagged(questionId) {
    return currentState.flaggedIds.includes(questionId);
  }

  function setFlashcardStatus(cardId, status) {
    mutate((s) => {
      if (!status) {
        delete s.flashcardStatus[cardId];
      } else {
        s.flashcardStatus[cardId] = status;
      }
    });
  }

  function saveActiveExam(examObj) {
    mutate((s) => {
      s.activeExam = examObj;
    });
  }

  function clearActiveExam() {
    mutate((s) => {
      s.activeExam = null;
    });
  }

  function addExamHistory(summary) {
    mutate((s) => {
      s.examHistory.unshift(summary);
      if (s.examHistory.length > 40) s.examHistory.length = 40;
    });
  }

  function updateStudySession(patch) {
    mutate((s) => {
      s.studySession = Object.assign({}, s.studySession, patch);
    });
  }

  function setPreference(key, value) {
    mutate((s) => {
      s.preferences[key] = value;
    });
  }

  function stepFontScale(delta) {
    const idx = FONT_SCALES.indexOf(currentState.preferences.fontScale);
    const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, (idx < 0 ? 1 : idx) + delta));
    setPreference('fontScale', FONT_SCALES[nextIdx]);
    return FONT_SCALES[nextIdx];
  }

  function exportJSON() {
    return JSON.stringify(
      {
        app: 'ais-exam-app',
        exportedAt: new Date().toISOString(),
        storageKey: STORAGE_KEY,
        state: currentState
      },
      null,
      2
    );
  }

  function importJSON(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      const payload = parsed && parsed.state ? parsed.state : parsed;
      if (!payload || typeof payload !== 'object' || (!payload.masteryByQuestionId && !payload.preferences)) {
        return { ok: false, message: 'Invalid AIS progress file format.' };
      }
      currentState = normalizeState(payload);
      persist();
      notify();
      return { ok: true, message: 'Progress imported successfully!' };
    } catch (_) {
      return { ok: false, message: 'Could not parse JSON file.' };
    }
  }

  function resetAll() {
    const preserved = Object.assign({}, currentState.preferences);
    currentState = createDefaultState(preserved);
    persist();
    notify();
  }

  window.AIS.state = {
    STORAGE_KEY,
    FONT_SCALES,
    get,
    subscribe,
    recordAttempt,
    setMastery,
    toggleFlag,
    isFlagged,
    setFlashcardStatus,
    saveActiveExam,
    clearActiveExam,
    addExamHistory,
    updateStudySession,
    setPreference,
    stepFontScale,
    exportJSON,
    importJSON,
    resetAll
  };
})();
