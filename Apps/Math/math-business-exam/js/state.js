/* ==========================================================================
   js/state.js — Persistent localStorage State (theme, language, mastery)
   ========================================================================== */
(function (App) {
  'use strict';

  const STORAGE_KEY = 'math_business_exam_v1';
  const listeners = new Set();

  const DEFAULT_STATE = {
    theme: 'light',
    lang: 'both', // 'en' | 'both' | 'ar'
    progress: {}, // { [questionId]: 'mastered' | 'review' }
    lastRoute: 'ch2-l1'
  };

  function loadStored() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE, progress: {} };
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        lang: ['en', 'both', 'ar'].includes(parsed.lang) ? parsed.lang : 'both',
        progress: parsed.progress && typeof parsed.progress === 'object' ? { ...parsed.progress } : {},
        lastRoute: typeof parsed.lastRoute === 'string' ? parsed.lastRoute : 'ch2-l1'
      };
    } catch (_err) {
      return { ...DEFAULT_STATE, progress: {} };
    }
  }

  let state = loadStored();

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota or private-mode restriction
    }
  }

  function applyDocumentAttributes() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-lang', state.lang);
    // Strict BiDi contract: <html> ALWAYS remains dir="ltr"
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');
  }

  function notify(changeType) {
    listeners.forEach((fn) => {
      try {
        fn(state, changeType);
      } catch (err) {
        console.error('[State listener error]', err);
      }
    });
  }

  applyDocumentAttributes();

  App.State = {
    get() {
      return state;
    },

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    setTheme(theme) {
      const next = theme === 'dark' ? 'dark' : 'light';
      if (state.theme === next) return;
      state.theme = next;
      applyDocumentAttributes();
      persist();
      notify('theme');
    },

    toggleTheme() {
      this.setTheme(state.theme === 'dark' ? 'light' : 'dark');
    },

    setLang(lang) {
      if (!['en', 'both', 'ar'].includes(lang) || state.lang === lang) return;
      state.lang = lang;
      applyDocumentAttributes();
      persist();
      notify('lang');
    },

    setLastRoute(route) {
      if (!route || state.lastRoute === route) return;
      state.lastRoute = route;
      persist();
    },

    getQuestionStatus(qId) {
      return state.progress[qId] || null;
    },

    setQuestionStatus(qId, status) {
      if (!qId) return;
      if (status === null || state.progress[qId] === status) {
        delete state.progress[qId];
      } else if (status === 'mastered' || status === 'review') {
        state.progress[qId] = status;
      }
      persist();
      notify('progress');
    },

    getReviewIds(validQuestionIdSet) {
      return Object.keys(state.progress).filter(
        (id) => state.progress[id] === 'review' && (!validQuestionIdSet || validQuestionIdSet.has(id))
      );
    },

    getStats(questionIds) {
      let mastered = 0;
      let review = 0;
      for (const id of questionIds) {
        if (state.progress[id] === 'mastered') mastered += 1;
        else if (state.progress[id] === 'review') review += 1;
      }
      return {
        total: questionIds.length,
        mastered,
        review,
        percent: questionIds.length ? Math.round((mastered / questionIds.length) * 100) : 0
      };
    },

    resetProgress() {
      state.progress = {};
      persist();
      notify('progress');
    }
  };
})(window.MathExam = window.MathExam || {});
