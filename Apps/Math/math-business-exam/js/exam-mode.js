/* ==========================================================================
   js/exam-mode.js — Randomized Mock Exam Generator, Timer & Topic Summary
   ========================================================================== */
(function (App) {
  'use strict';

  let activeTimerId = null;
  let config = {
    scope: 'mix',   // 'ch2' | 'ch3' | 'mix'
    count: 10,      // 5 | 10 | 15
    timer: 'up'     // 'up' | 'down15' | 'down30' | 'none'
  };

  let session = null; // { questions, grades: { [qId]: 'mastered'|'review' }, startedAt, elapsedSec, finished }

  function stopTimer() {
    if (activeTimerId !== null) {
      window.clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function pickQuestions(indexData) {
    const ch2Pool = indexData.allQuestions.filter((q) => q.chapterId === 'ch2');
    const ch3Pool = indexData.allQuestions.filter((q) => q.chapterId === 'ch3');

    if (config.scope === 'ch2') {
      return shuffle(ch2Pool).slice(0, config.count);
    }
    if (config.scope === 'ch3') {
      return shuffle(ch3Pool).slice(0, config.count);
    }

    // Balanced full exam mix across Ch. 2 and Ch. 3
    const halfA = Math.ceil(config.count / 2);
    const halfB = config.count - halfA;
    const combined = [
      ...shuffle(ch2Pool).slice(0, halfA),
      ...shuffle(ch3Pool).slice(0, halfB)
    ];
    return shuffle(combined);
  }

  function createPillGroup(options, currentVal, onSelect) {
    const wrap = document.createElement('div');
    wrap.className = 'pill-selector';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-option' + (opt.value === currentVal ? ' active' : '');
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.pill-option').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        onSelect(opt.value);
      });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function renderSetup(indexData, mountEl) {
    stopTimer();
    mountEl.innerHTML = '';

    const card = document.createElement('section');
    card.className = 'exam-setup-card';

    const title = document.createElement('h1');
    title.className = 'lesson-title-en';
    title.textContent = 'Mock Exam Generator';
    card.appendChild(title);

    card.appendChild(
      App.MathBidi.createBilingualBlock({
        en: 'Generate a randomized exam sheet with all hints and solutions hidden until you grade yourself.',
        ar: 'أنشئ نموذج امتحان عشوائي مع إخفاء جميع التلميحات والحلول حتى تقيّم إجابتك.'
      })
    );

    const optGrid = document.createElement('div');
    optGrid.className = 'exam-options-grid';

    // Scope
    const gScope = document.createElement('div');
    gScope.className = 'option-group';
    const lScope = document.createElement('span');
    lScope.className = 'option-label';
    lScope.textContent = '1. Exam Scope';
    gScope.appendChild(lScope);
    gScope.appendChild(
      createPillGroup(
        [
          { value: 'ch2', label: 'Ch. 2 Only (Limits)' },
          { value: 'ch3', label: 'Ch. 3 Only (Matrices)' },
          { value: 'mix', label: 'Full Exam Mix' }
        ],
        config.scope,
        (v) => { config.scope = v; }
      )
    );
    optGrid.appendChild(gScope);

    // Count
    const gCount = document.createElement('div');
    gCount.className = 'option-group';
    const lCount = document.createElement('span');
    lCount.className = 'option-label';
    lCount.textContent = '2. Question Count';
    gCount.appendChild(lCount);
    gCount.appendChild(
      createPillGroup(
        [
          { value: 5, label: '5 Questions' },
          { value: 10, label: '10 Questions' },
          { value: 15, label: '15 Questions' }
        ],
        config.count,
        (v) => { config.count = v; }
      )
    );
    optGrid.appendChild(gCount);

    // Timer
    const gTimer = document.createElement('div');
    gTimer.className = 'option-group';
    const lTimer = document.createElement('span');
    lTimer.className = 'option-label';
    lTimer.textContent = '3. Timer Mode';
    gTimer.appendChild(lTimer);
    gTimer.appendChild(
      createPillGroup(
        [
          { value: 'up', label: 'Stopwatch' },
          { value: 'down15', label: '15 min' },
          { value: 'down30', label: '30 min' },
          { value: 'none', label: 'No Timer' }
        ],
        config.timer,
        (v) => { config.timer = v; }
      )
    );
    optGrid.appendChild(gTimer);

    card.appendChild(optGrid);

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '0.75rem';
    actions.style.flexWrap = 'wrap';

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'btn btn-primary';
    startBtn.textContent = 'Start Mock Exam →';
    startBtn.addEventListener('click', () => {
      session = {
        questions: pickQuestions(indexData),
        grades: {},
        startedAt: Date.now(),
        elapsedSec: 0,
        finished: false
      };
      renderActiveExam(indexData, mountEl);
    });
    actions.appendChild(startBtn);
    card.appendChild(actions);

    mountEl.appendChild(card);
  }

  function renderSummary(indexData, mountEl) {
    stopTimer();
    mountEl.innerHTML = '';

    const total = session.questions.length;
    let correct = 0;
    let review = 0;

    // Group by lesson for topic breakdown
    const byLesson = new Map();
    session.questions.forEach((q) => {
      const g = session.grades[q.id];
      if (g === 'mastered') correct += 1;
      else if (g === 'review') review += 1;

      if (!byLesson.has(q.lessonId)) {
        byLesson.set(q.lessonId, {
          lessonId: q.lessonId,
          code: q.lessonCode,
          title: q.lessonTitle,
          total: 0,
          correct: 0,
          needsRevision: 0
        });
      }
      const entry = byLesson.get(q.lessonId);
      entry.total += 1;
      if (g === 'mastered') entry.correct += 1;
      else entry.needsRevision += 1;
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;

    const card = document.createElement('section');
    card.className = 'exam-summary-card';

    const h1 = document.createElement('h1');
    h1.className = 'lesson-title-en';
    h1.textContent = `Exam Summary — ${correct} / ${total} (${pct}%)`;
    card.appendChild(h1);

    const meta = document.createElement('div');
    meta.style.display = 'flex';
    meta.style.gap = '0.6rem';
    meta.style.flexWrap = 'wrap';

    const b1 = document.createElement('span');
    b1.className = 'badge badge-easy';
    b1.textContent = `✓ Got It: ${correct}`;

    const b2 = document.createElement('span');
    b2.className = 'badge badge-medium';
    b2.textContent = `↻ Review Later: ${review}`;

    const b3 = document.createElement('span');
    b3.className = 'badge badge-source';
    b3.textContent = `Time: ${formatTime(session.elapsedSec)}`;

    meta.appendChild(b1);
    meta.appendChild(b2);
    meta.appendChild(b3);
    card.appendChild(meta);

    const breakdownTitle = document.createElement('h2');
    breakdownTitle.className = 'section-heading';
    breakdownTitle.textContent = 'Topic-by-Topic Mastery Breakdown';
    card.appendChild(breakdownTitle);

    const list = document.createElement('div');
    list.className = 'topic-breakdown-list';

    Array.from(byLesson.values())
      .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }))
      .forEach((entry) => {
        const row = document.createElement('div');
        row.className = 'topic-breakdown-row';

        const left = document.createElement('div');
        left.style.fontWeight = '600';
        left.textContent = `${entry.code} — ${entry.title.en}`;

        const right = document.createElement('div');
        right.style.display = 'flex';
        right.style.alignItems = 'center';
        right.style.gap = '0.6rem';

        const scoreBadge = document.createElement('span');
        scoreBadge.className = entry.correct === entry.total ? 'badge badge-easy' : 'badge badge-medium';
        scoreBadge.textContent = `${entry.correct} / ${entry.total}`;

        const link = document.createElement('a');
        link.href = `#${entry.lessonId}`;
        link.className = 'btn btn-sm btn-ghost';
        link.textContent = entry.needsRevision > 0 ? 'Revise Lesson →' : 'Open →';

        right.appendChild(scoreBadge);
        right.appendChild(link);
        row.appendChild(left);
        row.appendChild(right);
        list.appendChild(row);
      });

    card.appendChild(list);

    const btnRow = document.createElement('div');
    btnRow.style.display = 'flex';
    btnRow.style.gap = '0.65rem';
    btnRow.style.flexWrap = 'wrap';

    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'btn btn-primary';
    againBtn.textContent = 'Generate New Mock Exam';
    againBtn.addEventListener('click', () => {
      session = null;
      renderSetup(indexData, mountEl);
    });

    const revBtn = document.createElement('a');
    revBtn.href = '#review';
    revBtn.className = 'btn';
    revBtn.textContent = 'Open Review List';

    btnRow.appendChild(againBtn);
    btnRow.appendChild(revBtn);
    card.appendChild(btnRow);

    mountEl.appendChild(card);
  }

  function renderActiveExam(indexData, mountEl) {
    stopTimer();
    mountEl.innerHTML = '';

    // Sticky Exam HUD
    const hud = document.createElement('div');
    hud.className = 'exam-hud';

    const hudLeft = document.createElement('div');
    hudLeft.style.display = 'flex';
    hudLeft.style.alignItems = 'center';
    hudLeft.style.gap = '0.75rem';
    hudLeft.style.flexWrap = 'wrap';

    const title = document.createElement('strong');
    title.textContent = `Mock Exam (${session.questions.length} Qs)`;

    const progressEl = document.createElement('span');
    progressEl.className = 'badge badge-chapter';
    function updateHudProgress() {
      const graded = Object.keys(session.grades).length;
      const gotIt = Object.values(session.grades).filter((v) => v === 'mastered').length;
      progressEl.textContent = `Graded ${graded}/${session.questions.length} · ✓ ${gotIt}`;
    }
    updateHudProgress();

    hudLeft.appendChild(title);
    hudLeft.appendChild(progressEl);

    if (config.timer !== 'none') {
      const timerEl = document.createElement('span');
      timerEl.className = 'exam-timer';
      const limitSec = config.timer === 'down15' ? 900 : config.timer === 'down30' ? 1800 : 0;

      const tick = () => {
        session.elapsedSec = Math.floor((Date.now() - session.startedAt) / 1000);
        if (limitSec > 0) {
          const rem = Math.max(0, limitSec - session.elapsedSec);
          timerEl.textContent = `⏱ ${formatTime(rem)}`;
          if (rem === 0) {
            timerEl.style.color = 'var(--danger)';
          }
        } else {
          timerEl.textContent = `⏱ ${formatTime(session.elapsedSec)}`;
        }
      };
      tick();
      activeTimerId = window.setInterval(tick, 1000);
      hudLeft.appendChild(timerEl);
    }

    const hudRight = document.createElement('div');
    hudRight.style.display = 'flex';
    hudRight.style.gap = '0.5rem';

    const finishBtn = document.createElement('button');
    finishBtn.type = 'button';
    finishBtn.className = 'btn btn-sm btn-primary';
    finishBtn.textContent = 'Finish & View Summary';
    finishBtn.addEventListener('click', () => {
      session.finished = true;
      renderSummary(indexData, mountEl);
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-sm btn-ghost';
    resetBtn.textContent = 'New Exam';
    resetBtn.addEventListener('click', () => {
      session = null;
      renderSetup(indexData, mountEl);
    });

    hudRight.appendChild(finishBtn);
    hudRight.appendChild(resetBtn);

    hud.appendChild(hudLeft);
    hud.appendChild(hudRight);
    mountEl.appendChild(hud);

    // Question cards (all hidden by default)
    const stack = document.createElement('div');
    stack.className = 'practice-stack';

    session.questions.forEach((q, idx) => {
      const card = App.RenderLesson.renderPracticeCard(q, idx, {
        examMode: true,
        showLessonBadge: true,
        onGrade: (question, grade) => {
          if (grade) session.grades[question.id] = grade;
          else delete session.grades[question.id];
          updateHudProgress();
        }
      });
      stack.appendChild(card);
    });

    mountEl.appendChild(stack);

    // Bottom Finish Button
    const bottomWrap = document.createElement('div');
    bottomWrap.style.display = 'flex';
    bottomWrap.style.justifyContent = 'flex-end';
    const finishBottom = document.createElement('button');
    finishBottom.type = 'button';
    finishBottom.className = 'btn btn-primary';
    finishBottom.textContent = 'Finish Exam & View Breakdown →';
    finishBottom.addEventListener('click', () => {
      session.finished = true;
      renderSummary(indexData, mountEl);
    });
    bottomWrap.appendChild(finishBottom);
    mountEl.appendChild(bottomWrap);
  }

  function render(indexData, mountEl) {
    if (session && !session.finished) {
      renderActiveExam(indexData, mountEl);
    } else if (session && session.finished) {
      renderSummary(indexData, mountEl);
    } else {
      renderSetup(indexData, mountEl);
    }
  }

  App.ExamMode = {
    render,
    stopTimer
  };
})(window.MathExam = window.MathExam || {});
