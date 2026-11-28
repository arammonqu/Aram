/* ==========================================================================
   Exam Engine — Question Filtering, Shuffling, Checking, Grading & Spaced Queue
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function filterQuestions(questions, filters, state) {
    const f = filters || {};
    const mastery = (state && state.masteryByQuestionId) || {};
    const flagged = new Set((state && state.flaggedIds) || []);

    return questions.filter((q) => {
      if (f.chapter && f.chapter !== 'all' && Number(q.chapter) !== Number(f.chapter)) {
        return false;
      }
      if (f.module && f.module !== 'all' && q.module !== f.module) {
        return false;
      }
      if (f.type && f.type !== 'all' && q.type !== f.type) {
        return false;
      }
      if (f.status && f.status !== 'all') {
        const m = mastery[q.id];
        const st = m ? m.status : 'unseen';
        if (f.status === 'flagged') {
          if (!flagged.has(q.id)) return false;
        } else if (f.status === 'missed-or-flagged') {
          if (st !== 'missed' && !flagged.has(q.id)) return false;
        } else if (st !== f.status) {
          return false;
        }
      }
      return true;
    });
  }

  function sortForSpacedStudy(questions, state) {
    const mastery = (state && state.masteryByQuestionId) || {};
    const weight = { missed: 0, hard: 1, unseen: 2, mastered: 3 };
    return questions.slice().sort((a, b) => {
      const sa = mastery[a.id] ? mastery[a.id].status : 'unseen';
      const sb = mastery[b.id] ? mastery[b.id].status : 'unseen';
      return weight[sa] - weight[sb];
    });
  }

  function checkAnswer(question, selectedIds) {
    const sel = Array.isArray(selectedIds) ? selectedIds.slice().sort() : [];
    if (question.type === 'short-recall') {
      return {
        isCorrect: sel.includes('self-mastered'),
        isAnswered: sel.length > 0,
        partial: false
      };
    }
    const corr = (question.correct || []).slice().sort();
    const isExact = sel.length === corr.length && sel.every((val, idx) => val === corr[idx]);
    const overlap = sel.filter((val) => corr.includes(val)).length;
    return {
      isCorrect: isExact,
      isAnswered: sel.length > 0,
      partial: !isExact && overlap > 0
    };
  }

  function createExamSession(opts) {
    const allQuestions = opts.questions || [];
    let pool = [];

    if (Array.isArray(opts.customQuestionIds) && opts.customQuestionIds.length > 0) {
      const set = new Set(opts.customQuestionIds);
      pool = allQuestions.filter((q) => set.has(q.id));
    } else if (Array.isArray(opts.modules) && opts.modules.length > 0) {
      const modSet = new Set(opts.modules);
      pool = allQuestions.filter((q) => modSet.has(q.module));
    } else {
      pool = allQuestions.slice();
    }

    // In strict exam simulator, exclude open-ended short-recall unless explicitly small custom set
    if (!opts.includeShortRecall) {
      const gradable = pool.filter((q) => q.type !== 'short-recall');
      if (gradable.length > 0) pool = gradable;
    }

    const shuffled = shuffle(pool);
    const limit = opts.count === 'all' || !opts.count ? shuffled.length : Math.min(Number(opts.count), shuffled.length);
    const selected = shuffled.slice(0, limit);
    const durationSec = opts.durationMinutes ? Number(opts.durationMinutes) * 60 : 0;

    return {
      id: 'exam-' + Date.now(),
      title: opts.title || 'AIS Practice Exam',
      scopeLabel: opts.scopeLabel || 'Custom Scope',
      startedAt: new Date().toISOString(),
      durationSec,
      remainingSec: durationSec,
      allowPeek: Boolean(opts.allowPeek),
      currentIndex: 0,
      questionIds: selected.map((q) => q.id),
      answers: {},       // { [qId]: string[] }
      peekedIds: [],     // string[]
      flaggedIds: [],    // string[]
      submitted: false,
      elapsedSec: 0
    };
  }

  function letterGrade(pct) {
    if (pct >= 93) return 'A';
    if (pct >= 90) return 'A-';
    if (pct >= 87) return 'B+';
    if (pct >= 83) return 'B';
    if (pct >= 80) return 'B-';
    if (pct >= 77) return 'C+';
    if (pct >= 73) return 'C';
    if (pct >= 70) return 'C-';
    if (pct >= 60) return 'D';
    return 'F';
  }

  function gradeExam(examSession, allQuestions) {
    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    const moduleStats = {};
    const items = [];
    let correctCount = 0;
    const missedIds = [];

    examSession.questionIds.forEach((qId) => {
      const q = qMap.get(qId);
      if (!q) return;
      const selected = examSession.answers[qId] || [];
      const res = checkAnswer(q, selected);
      if (res.isCorrect) {
        correctCount++;
      } else {
        missedIds.push(qId);
      }
      if (!moduleStats[q.module]) {
        moduleStats[q.module] = { moduleId: q.module, total: 0, correct: 0 };
      }
      moduleStats[q.module].total++;
      if (res.isCorrect) moduleStats[q.module].correct++;

      items.push({
        question: q,
        selected,
        isCorrect: res.isCorrect,
        isAnswered: res.isAnswered,
        isFlagged: examSession.flaggedIds.includes(qId),
        wasPeeked: examSession.peekedIds.includes(qId)
      });
    });

    const total = items.length || 1;
    const scorePct = Math.round((correctCount / total) * 100);

    return {
      id: examSession.id,
      date: new Date().toISOString(),
      title: examSession.title,
      scopeLabel: examSession.scopeLabel,
      total: items.length,
      correct: correctCount,
      missedCount: missedIds.length,
      scorePct,
      grade: letterGrade(scorePct),
      elapsedSec: examSession.elapsedSec || 0,
      missedIds,
      flaggedIds: examSession.flaggedIds.slice(),
      moduleBreakdown: Object.values(moduleStats),
      items
    };
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  window.AIS.examEngine = {
    shuffle,
    filterQuestions,
    sortForSpacedStudy,
    checkAnswer,
    createExamSession,
    gradeExam,
    letterGrade,
    formatDuration
  };
})();
