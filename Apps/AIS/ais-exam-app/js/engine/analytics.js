/* ==========================================================================
   Analytics Engine — Accuracy & Mastery Breakdown by Chapter, Module & Type
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  function computeOverview(questions, flashcards, state) {
    const mastery = (state && state.masteryByQuestionId) || {};
    const flagged = (state && state.flaggedIds) || [];
    const fcStatus = (state && state.flashcardStatus) || {};
    const history = (state && state.examHistory) || [];

    const total = questions.length;
    let seen = 0;
    let mastered = 0;
    let missed = 0;
    let hard = 0;
    let ch12Total = 0;
    let ch12Mastered = 0;
    let ch13Total = 0;
    let ch13Mastered = 0;

    questions.forEach((q) => {
      const m = mastery[q.id];
      const st = m ? m.status : 'unseen';
      if (st !== 'unseen') seen++;
      if (st === 'mastered') mastered++;
      if (st === 'missed') missed++;
      if (st === 'hard') hard++;
      if (q.chapter === 12) {
        ch12Total++;
        if (st === 'mastered') ch12Mastered++;
      } else if (q.chapter === 13) {
        ch13Total++;
        if (st === 'mastered') ch13Mastered++;
      }
    });

    const fcTotal = flashcards.length;
    const fcKnown = flashcards.filter((c) => fcStatus[c.id] === 'known').length;

    const avgExamScore =
      history.length > 0
        ? Math.round(history.reduce((sum, h) => sum + (h.scorePct || 0), 0) / history.length)
        : null;

    const missedOrFlaggedCount = questions.filter((q) => {
      const st = mastery[q.id] ? mastery[q.id].status : 'unseen';
      return st === 'missed' || flagged.includes(q.id);
    }).length;

    return {
      total,
      seen,
      unseen: total - seen,
      mastered,
      missed,
      hard,
      flaggedCount: flagged.length,
      missedOrFlaggedCount,
      overallPct: total ? Math.round((mastered / total) * 100) : 0,
      ch12Pct: ch12Total ? Math.round((ch12Mastered / ch12Total) * 100) : 0,
      ch13Pct: ch13Total ? Math.round((ch13Mastered / ch13Total) * 100) : 0,
      ch12Mastered,
      ch12Total,
      ch13Mastered,
      ch13Total,
      fcTotal,
      fcKnown,
      examCount: history.length,
      avgExamScore
    };
  }

  function computeModuleBreakdown(questions, state) {
    const modules = window.AIS.dataLoader.MODULES.map((m) => window.AIS.dataLoader.getModuleById(m.id));
    const mastery = (state && state.masteryByQuestionId) || {};

    return modules.map((mod) => {
      const qs = questions.filter((q) => q.module === mod.id);
      let seen = 0;
      let mastered = 0;
      let missed = 0;
      let hard = 0;
      let attempts = 0;
      let correct = 0;

      qs.forEach((q) => {
        const m = mastery[q.id];
        if (!m || m.status === 'unseen') return;
        seen++;
        if (m.status === 'mastered') mastered++;
        if (m.status === 'missed') missed++;
        if (m.status === 'hard') hard++;
        attempts += m.attempts || 0;
        correct += m.correctCount || 0;
      });

      const masteryPct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
      const accuracyPct = attempts ? Math.round((correct / attempts) * 100) : null;

      let tone = 'neutral';
      if (missed > 0 || (accuracyPct !== null && accuracyPct < 65)) tone = 'bad';
      else if (masteryPct >= 75) tone = 'good';
      else if (seen > 0) tone = 'warn';

      return {
        ...mod,
        total: qs.length,
        seen,
        mastered,
        missed,
        hard,
        masteryPct,
        accuracyPct,
        tone
      };
    });
  }

  function findWeakestModule(questions, state) {
    const list = computeModuleBreakdown(questions, state);
    if (!list.length) return null;
    const sorted = list.slice().sort((a, b) => {
      if (b.missed !== a.missed) return b.missed - a.missed;
      if (a.masteryPct !== b.masteryPct) return a.masteryPct - b.masteryPct;
      return a.seen - b.seen;
    });
    return sorted[0];
  }

  function computeTypeBreakdown(questions, state) {
    const mastery = (state && state.masteryByQuestionId) || {};
    const types = ['mcq', 'multi', 'tf', 'scenario', 'short-recall'];
    const labels = {
      mcq: 'Multiple Choice',
      multi: 'Select All That Apply',
      tf: 'True / False',
      scenario: 'AIS Audit Scenarios',
      'short-recall': 'Short Recall'
    };
    return types.map((t) => {
      const qs = questions.filter((q) => q.type === t);
      const mastered = qs.filter((q) => mastery[q.id] && mastery[q.id].status === 'mastered').length;
      return {
        type: t,
        label: labels[t],
        total: qs.length,
        mastered,
        pct: qs.length ? Math.round((mastered / qs.length) * 100) : 0
      };
    });
  }

  window.AIS.analytics = {
    computeOverview,
    computeModuleBreakdown,
    findWeakestModule,
    computeTypeBreakdown
  };
})();
