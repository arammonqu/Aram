/* ==========================================================================
   Exam Simulator View — English-First Runner + Optional Arabic Alongside
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let timerInterval = null;
  let lastReport = null;
  let reviewFilter = 'all';
  let paletteDrawerOpen = false;
  let confirmSubmitMode = false;
  let cardArOverride = null;
  let currentContainer = null;
  let currentCtx = null;

  let setupModules = null;
  let setupCount = '20';
  let setupMinutes = '30';
  let setupAllowPeek = false;

  function showArabicForCard() {
    if (cardArOverride !== null) return cardArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      const s = window.AIS.state.get();
      const ex = s.activeExam;
      if (!ex || ex.submitted) {
        stopTimer();
        return;
      }
      ex.elapsedSec = (ex.elapsedSec || 0) + 1;
      if (ex.durationSec > 0) {
        ex.remainingSec = Math.max(0, (ex.remainingSec || 0) - 1);
        const timerEl = document.getElementById('exam-timer-display');
        if (timerEl) {
          timerEl.textContent = window.AIS.examEngine.formatDuration(ex.remainingSec);
          timerEl.classList.toggle('urgent', ex.remainingSec <= 120);
        }
        if (ex.remainingSec === 0) {
          stopTimer();
          submitExam(true);
          return;
        }
      } else {
        const timerEl = document.getElementById('exam-timer-display');
        if (timerEl) timerEl.textContent = window.AIS.examEngine.formatDuration(ex.elapsedSec);
      }
      if (ex.elapsedSec % 5 === 0) {
        try {
          window.localStorage.setItem(window.AIS.state.STORAGE_KEY, JSON.stringify(s));
        } catch (_) {}
      }
    }, 1000);
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    if (opts && opts.translationRefresh) {
      cardArOverride = null;
    }
    if (setupModules === null) {
      setupModules = ctx.data.modules.map((m) => m.id);
      setupAllowPeek = Boolean(ctx.state.preferences.allowExamPeek);
    }

    const activeExam = window.AIS.state.get().activeExam;
    if (activeExam && !activeExam.submitted) {
      lastReport = null;
      document.body.classList.add('has-sticky-bar');
      document.getElementById('main-content').classList.add('wide');
      drawRunner();
      startTimer();
    } else if (lastReport) {
      stopTimer();
      document.body.classList.remove('has-sticky-bar');
      document.getElementById('main-content').classList.remove('wide');
      drawReport();
    } else {
      stopTimer();
      document.body.classList.remove('has-sticky-bar');
      document.getElementById('main-content').classList.remove('wide');
      drawSetup();
    }
  }

  function unmount() {
    stopTimer();
    document.body.classList.remove('has-sticky-bar');
    const mc = document.getElementById('main-content');
    if (mc) mc.classList.remove('wide');
  }

  function launchSession(opts) {
    const session = window.AIS.examEngine.createExamSession(opts);
    confirmSubmitMode = false;
    paletteDrawerOpen = false;
    cardArOverride = null;
    lastReport = null;
    window.AIS.state.saveActiveExam(session);
    render(currentContainer, { ...currentCtx, state: window.AIS.state.get() });
  }

  function drawSetup() {
    const { data } = currentCtx;
    const state = window.AIS.state.get();
    const esc = window.AIS.mdRenderer.escapeHtml;
    const availableCount = data.questions.filter(
      (q) => q.type !== 'short-recall' && setupModules.includes(q.module)
    ).length;

    currentContainer.innerHTML = `
      <section class="card mb-4">
        <div class="section-header" style="margin-bottom: var(--space-3);">
          <div>
            <h2 style="margin:0;">Start a Practice Exam</h2>
            <p>Pick a ready-made quiz below to begin immediately, or customize your own.</p>
          </div>
        </div>

        <div class="card-subtle mb-4">
          <div class="setting-row" style="padding:0; border:none;">
            <div>
              <div class="text-strong text-sm">Allow Answer Peek during exam</div>
              <div class="text-xs text-muted">OFF = real exam mode · ON = reveal answers & explanations as you go</div>
            </div>
            <label class="switch">
              <input type="checkbox" id="setup-peek-toggle" ${setupAllowPeek ? 'checked' : ''} />
              <span class="switch-track"></span>
            </label>
          </div>
        </div>

        <div class="preset-grid mb-4">
          <button class="preset-card" data-quick-exam="quick15">
            <span class="badge badge-ch12">15 Questions · 15 min</span>
            <h3>Quick Mixed Quiz</h3>
            <p>Balanced questions from both Ch. 12 & Ch. 13</p>
          </button>

          <button class="preset-card" data-quick-exam="ch12">
            <span class="badge badge-ch12">20 Questions · 25 min</span>
            <h3>Chapter 12: Revenue Cycle</h3>
            <p>Sales Order, Shipping, Billing & Cash Collections</p>
          </button>

          <button class="preset-card" data-quick-exam="ch13">
            <span class="badge badge-ch13">20 Questions · 25 min</span>
            <h3>Chapter 13: Expenditure Cycle</h3>
            <p>Ordering, Receiving, Supplier Invoices & Disbursements</p>
          </button>

          <button class="preset-card" data-quick-exam="full40">
            <span class="badge badge-purple">40 Questions · 45 min</span>
            <h3>Full Mock Exam</h3>
            <p>Comprehensive simulation covering all 10 AIS modules</p>
          </button>
        </div>

        <details class="collapsible-panel" id="custom-exam-panel">
          <summary>
            <span>Customize Exam (Choose Topics, Count & Timer)</span>
            <span aria-hidden="true">▾</span>
          </summary>
          <div class="collapsible-body">
            <div class="mb-4">
              <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
                <span class="text-sm text-strong">1. Topics</span>
                <span class="badge badge-neutral mono">${availableCount} questions available</span>
              </div>
              <div class="flex flex-wrap gap-2 mb-3">
                <button class="btn btn-secondary btn-sm" data-scope-preset="all">All Topics</button>
                <button class="btn btn-secondary btn-sm" data-scope-preset="12">Ch. 12 Only</button>
                <button class="btn btn-secondary btn-sm" data-scope-preset="13">Ch. 13 Only</button>
                <button class="btn btn-ghost btn-sm" data-scope-preset="none">Clear</button>
              </div>
              <div class="check-grid">
                ${data.modules
                  .map((m) => {
                    const cnt = data.questions.filter((q) => q.module === m.id && q.type !== 'short-recall').length;
                    const checked = setupModules.includes(m.id);
                    return `
                      <label class="check-chip">
                        <input type="checkbox" value="${m.id}" data-setup-mod ${checked ? 'checked' : ''} />
                        <span style="flex:1;"><strong>Ch.${m.chapter}</strong> · ${esc(m.label)}</span>
                        <span class="text-xs mono text-muted">${cnt}</span>
                      </label>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="flex flex-wrap gap-4 mb-4">
              <div style="flex: 1 1 200px;">
                <div class="text-sm text-strong mb-2">2. Number of Questions</div>
                <div class="segmented" role="group" aria-label="Exam Length">
                  ${['10', '20', '40', 'all']
                    .map((len) => `<button class="segmented-btn" data-setup-len="${len}" aria-pressed="${setupCount === len}">${len === 'all' ? 'All' : len}</button>`)
                    .join('')}
                </div>
              </div>

              <div style="flex: 1 1 220px;">
                <div class="text-sm text-strong mb-2">3. Timer</div>
                <div class="segmented" role="group" aria-label="Exam Timer">
                  ${[
                    { v: '0', label: 'No Timer' },
                    { v: '15', label: '15m' },
                    { v: '30', label: '30m' },
                    { v: '60', label: '60m' }
                  ]
                    .map((tm) => `<button class="segmented-btn" data-setup-time="${tm.v}" aria-pressed="${setupMinutes === tm.v}">${tm.label}</button>`)
                    .join('')}
                </div>
              </div>
            </div>

            <button class="btn btn-navy btn-lg w-full" id="btn-start-exam" ${availableCount === 0 ? 'disabled' : ''}>
              Start Custom Exam (${setupCount === 'all' ? availableCount : Math.min(Number(setupCount), availableCount)} Questions) →
            </button>
          </div>
        </details>
      </section>

      ${
        state.examHistory.length > 0
          ? `<section class="card">
              <h3 class="mb-3">Past Exam Results</h3>
              <div class="md-table-wrap" style="margin:0;">
                <table>
                  <thead><tr><th>Exam</th><th>Score</th><th>Grade</th><th>Duration</th><th>Action</th></tr></thead>
                  <tbody>
                    ${state.examHistory
                      .slice(0, 10)
                      .map(
                        (h, idx) => `
                      <tr>
                        <td><strong>${esc(h.title)}</strong><div class="text-xs text-muted">${new Date(h.date).toLocaleString()}</div></td>
                        <td class="mono">${h.scorePct}% (${h.correct}/${h.total})</td>
                        <td><span class="badge ${h.scorePct >= 80 ? 'badge-correct' : h.scorePct >= 65 ? 'badge-warning' : 'badge-incorrect'}">${esc(h.grade || window.AIS.examEngine.letterGrade(h.scorePct))}</span></td>
                        <td class="mono text-xs">${window.AIS.examEngine.formatDuration(h.elapsedSec)}</td>
                        <td>${
                          h.missedIds && h.missedIds.length
                            ? `<button class="btn btn-secondary btn-sm" data-retry-missed="${idx}">Retry ${h.missedIds.length} Missed</button>`
                            : '<span class="badge badge-correct">100%</span>'
                        }</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>`
          : ''
      }
    `;

    const reopenCustom = () => {
      const panel = currentContainer.querySelector('#custom-exam-panel');
      if (panel) panel.open = true;
    };

    currentContainer.querySelectorAll('[data-quick-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.getAttribute('data-quick-exam');
        const allMods = data.modules.map((m) => m.id);
        const ch12Mods = data.modules.filter((m) => m.chapter === 12).map((m) => m.id);
        const ch13Mods = data.modules.filter((m) => m.chapter === 13).map((m) => m.id);
        if (kind === 'quick15') {
          launchSession({ questions: data.questions, modules: allMods, count: 15, durationMinutes: 15, allowPeek: setupAllowPeek, title: 'Quick Mixed Quiz', scopeLabel: 'Ch. 12 & 13 Mixed' });
        } else if (kind === 'ch12') {
          launchSession({ questions: data.questions, modules: ch12Mods, count: 20, durationMinutes: 25, allowPeek: setupAllowPeek, title: 'Ch. 12 Revenue Exam', scopeLabel: 'Chapter 12: Revenue Cycle' });
        } else if (kind === 'ch13') {
          launchSession({ questions: data.questions, modules: ch13Mods, count: 20, durationMinutes: 25, allowPeek: setupAllowPeek, title: 'Ch. 13 Expenditure Exam', scopeLabel: 'Chapter 13: Expenditure Cycle' });
        } else {
          launchSession({ questions: data.questions, modules: allMods, count: 40, durationMinutes: 45, allowPeek: setupAllowPeek, title: 'Full Mock Exam', scopeLabel: 'All 10 AIS Modules' });
        }
      });
    });

    currentContainer.querySelectorAll('[data-scope-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-scope-preset');
        if (p === 'all') setupModules = data.modules.map((m) => m.id);
        else if (p === '12') setupModules = data.modules.filter((m) => m.chapter === 12).map((m) => m.id);
        else if (p === '13') setupModules = data.modules.filter((m) => m.chapter === 13).map((m) => m.id);
        else setupModules = [];
        drawSetup();
        reopenCustom();
      });
    });

    currentContainer.querySelectorAll('[data-setup-mod]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.value;
        if (cb.checked && !setupModules.includes(id)) setupModules.push(id);
        if (!cb.checked) setupModules = setupModules.filter((x) => x !== id);
        drawSetup();
        reopenCustom();
      });
    });

    currentContainer.querySelectorAll('[data-setup-len]').forEach((btn) => {
      btn.addEventListener('click', () => { setupCount = btn.getAttribute('data-setup-len'); drawSetup(); reopenCustom(); });
    });

    currentContainer.querySelectorAll('[data-setup-time]').forEach((btn) => {
      btn.addEventListener('click', () => { setupMinutes = btn.getAttribute('data-setup-time'); drawSetup(); reopenCustom(); });
    });

    currentContainer.querySelector('#setup-peek-toggle').addEventListener('change', (e) => {
      setupAllowPeek = e.target.checked;
    });

    currentContainer.querySelector('#btn-start-exam').addEventListener('click', () => {
      const hasCh12 = setupModules.some((m) => m.startsWith('ch12'));
      const hasCh13 = setupModules.some((m) => m.startsWith('ch13'));
      let scopeLabel = `${setupModules.length} Selected Topics`;
      let title = 'Custom AIS Exam';
      if (setupModules.length === data.modules.length) {
        scopeLabel = 'Full Combined (Ch. 12 & 13)';
        title = 'AIS Combined Exam';
      } else if (hasCh12 && !hasCh13) {
        scopeLabel = 'Chapter 12: Revenue Cycle';
        title = 'Ch. 12 Revenue Exam';
      } else if (hasCh13 && !hasCh12) {
        scopeLabel = 'Chapter 13: Expenditure Cycle';
        title = 'Ch. 13 Expenditure Exam';
      }

      launchSession({
        questions: data.questions,
        modules: setupModules,
        count: setupCount,
        durationMinutes: Number(setupMinutes),
        allowPeek: setupAllowPeek,
        title,
        scopeLabel
      });
    });

    currentContainer.querySelectorAll('[data-retry-missed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-retry-missed'));
        const item = state.examHistory[idx];
        if (!item || !item.missedIds || !item.missedIds.length) return;
        launchSession({
          questions: data.questions,
          customQuestionIds: item.missedIds,
          count: 'all',
          durationMinutes: 0,
          allowPeek: true,
          includeShortRecall: false,
          title: 'Missed Questions Retry',
          scopeLabel: `${item.missedIds.length} missed questions`
        });
      });
    });
  }

  function drawRunner() {
    const ex = window.AIS.state.get().activeExam;
    if (!ex) {
      drawSetup();
      return;
    }
    const { data, app } = currentCtx;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const { arInline, arBlock } = window.AIS.i18n;
    const qMap = new Map(data.questions.map((q) => [q.id, q]));
    const q = qMap.get(ex.questionIds[ex.currentIndex]);
    if (!q) return;

    const selected = ex.answers[q.id] || [];
    const isFlagged = ex.flaggedIds.includes(q.id);
    const isPeeked = ex.allowPeek && ex.peekedIds.includes(q.id);
    const answeredCount = ex.questionIds.filter((id) => (ex.answers[id] || []).length > 0).length;
    const unansweredCount = ex.questionIds.length - answeredCount;
    const timerVal = ex.durationSec > 0 ? ex.remainingSec : ex.elapsedSec;
    const urgent = ex.durationSec > 0 && ex.remainingSec <= 120;
    const modMeta = window.AIS.dataLoader.getModuleById(q.module);
    const showAr = showArabicForCard() && Boolean(q._ar);
    const ar = q._ar || {};

    const paletteHtml = `
      <div class="card card-compact">
        <div class="flex justify-between items-center mb-2">
          <strong class="text-sm">Question Palette</strong>
          <span class="text-xs mono text-muted">${answeredCount}/${ex.questionIds.length}</span>
        </div>
        <div class="palette-grid mb-3">
          ${ex.questionIds
            .map((id, i) => {
              const cls = ['palette-tile'];
              if ((ex.answers[id] || []).length > 0) cls.push('answered');
              if (i === ex.currentIndex) cls.push('current');
              if (ex.flaggedIds.includes(id)) cls.push('flagged');
              return `<button class="${cls.join(' ')}" data-jump-q="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
            })
            .join('')}
        </div>
        <div class="flex flex-wrap gap-2 text-xs text-muted mb-3">
          <span><span class="badge badge-ch12">■</span> Answered</span>
          <span><span class="badge badge-warning">●</span> Flagged</span>
        </div>
        ${
          confirmSubmitMode
            ? `<div class="card-subtle" style="border-color: var(--color-warning);">
                <div class="text-xs text-strong mb-2">${unansweredCount > 0 ? `${unansweredCount} unanswered question(s). Submit anyway?` : 'All questions answered. Submit exam?'}</div>
                <div class="flex gap-2">
                  <button class="btn btn-navy btn-sm" id="btn-confirm-submit" style="flex:1;">Submit Now</button>
                  <button class="btn btn-secondary btn-sm" id="btn-cancel-submit">Back</button>
                </div>
              </div>`
            : `<button class="btn btn-navy w-full btn-sm" id="btn-req-submit">Submit Exam</button>`
        }
        <button class="btn btn-ghost btn-sm w-full mt-2" id="btn-quit-exam" style="color:var(--color-incorrect);">Discard Exam</button>
      </div>
    `;

    const peekHtml = isPeeked
      ? `<div class="reveal-panel" id="exam-peek-panel">
          <div class="reveal-header">
            <strong>⚡ 1-Click Peek Answer</strong>
            <button class="slide-pill" data-slide-ref="${esc(q.slideRef)}">Slide ${esc(q.slideRef)} ↗</button>
          </div>
          <div class="reveal-body">
            <div class="reveal-answer-box">
              Correct: ${esc(q.answerSummary)}
              ${arInline(ar.answerSummary, showAr)}
            </div>
            <div>
              <p style="margin:0;">${esc(q.explanation)}</p>
              ${arBlock(ar.explanation, showAr, 'subtle')}
            </div>
            ${
              q.studyTip
                ? `<div class="study-tip-callout"><span>💡</span><div style="flex:1;"><strong>Tip:</strong> ${esc(q.studyTip)}${arInline(ar.studyTip, showAr)}</div></div>`
                : ''
            }
          </div>
        </div>`
      : '';

    currentContainer.innerHTML = `
      <div class="exam-sticky-header">
        <div class="flex items-center gap-2 flex-wrap">
          <strong class="text-sm">${esc(ex.title)}</strong>
          <span class="badge badge-neutral mono">Q ${ex.currentIndex + 1} / ${ex.questionIds.length}</span>
          ${ex.allowPeek ? '<span class="badge badge-purple">Peek ON</span>' : '<span class="badge badge-neutral">Strict Mode</span>'}
        </div>
        <div class="flex items-center gap-2">
          <span class="timer-badge ${urgent ? 'urgent' : ''}" id="exam-timer-display">
            ${window.AIS.examEngine.formatDuration(timerVal)}
          </span>
          <button class="icon-btn ${isFlagged ? 'active-flag' : ''}" id="btn-exam-flag" title="Flag (F)">${isFlagged ? '⚑' : '⚐'}</button>
          <button class="btn btn-secondary btn-sm" id="btn-open-palette">Grid (${answeredCount}/${ex.questionIds.length})</button>
        </div>
      </div>

      <div class="exam-layout with-palette">
        <div>
          <article class="question-card">
            <div class="question-meta">
              <div class="flex flex-wrap gap-2">
                <span class="badge ${q.chapter === 12 ? 'badge-ch12' : 'badge-ch13'}">Ch. ${q.chapter}</span>
                <span class="badge badge-neutral">${esc(modMeta ? modMeta.shortLabel : q.topic)}</span>
                ${q.type === 'multi' ? '<span class="badge badge-purple">Select All That Apply</span>' : ''}
              </div>
              <div class="flex gap-2 items-center">
                ${
                  q._ar
                    ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="btn-exam-ar" aria-pressed="${showAr}" style="padding:0 10px;">
                         ${showAr ? 'عربي ✓' : '+ عربي'}
                       </button>`
                    : ''
                }
                <span class="text-xs text-muted mono">#${ex.currentIndex + 1}</span>
              </div>
            </div>

            ${
              q.type === 'scenario'
                ? `<div class="scenario-box"><div class="text-xs text-strong mb-1" style="color:var(--color-accent);">AIS AUDIT SCENARIO</div>${esc(q.prompt)}${arBlock(ar.prompt, showAr, 'subtle')}</div>`
                : `<div class="question-prompt">${esc(q.prompt)}${arBlock(ar.prompt, showAr)}</div>`
            }

            <div class="options-list">
              ${(q.options || [])
                .map((opt, idx) => {
                  const isSel = selected.includes(opt.id);
                  const isCorr = (q.correct || []).includes(opt.id);
                  let cls = 'option-btn';
                  if (isPeeked && isCorr) cls += ' is-correct';
                  else if (isPeeked && isSel && !isCorr) cls += ' is-wrong';
                  else if (isSel) cls += ' selected';
                  const keyBadge = q.type === 'tf' ? (idx === 0 ? 'T' : 'F') : opt.id.toUpperCase();
                  return `
                    <button class="${cls}" data-exam-opt="${opt.id}" aria-pressed="${isSel}">
                      <span class="option-key">${keyBadge}</span>
                      <span class="option-text">
                        ${esc(opt.text)}
                        ${arInline(ar.options && ar.options[opt.id], showAr)}
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              ex.allowPeek
                ? `<div class="mt-4">
                    <button class="btn btn-reveal w-full" id="btn-exam-peek" aria-expanded="${isPeeked}">
                      ${isPeeked ? 'Hide Peek Answer (Space)' : '⚡ 1-Click Peek Answer (Space)'}
                    </button>
                  </div>`
                : ''
            }

            <div aria-live="polite">${peekHtml}</div>
          </article>

          <div class="mobile-sticky-bar">
            <button class="btn btn-secondary" id="btn-exam-prev" ${ex.currentIndex === 0 ? 'disabled' : ''}>← Prev</button>
            ${
              ex.allowPeek
                ? `<button class="btn btn-reveal" id="btn-exam-peek-bar" style="flex:1;">${isPeeked ? 'Hide Peek' : 'Peek'}</button>`
                : `<button class="btn btn-secondary" id="btn-exam-submit-bar" style="flex:1;">Submit (${answeredCount}/${ex.questionIds.length})</button>`
            }
            <button class="btn btn-navy" id="btn-exam-next">
              ${ex.currentIndex < ex.questionIds.length - 1 ? 'Next →' : 'Finish ✓'}
            </button>
          </div>
        </div>

        <aside class="exam-palette-side" aria-label="Exam Navigator">${paletteHtml}</aside>
      </div>

      ${
        paletteDrawerOpen
          ? `<div class="drawer-backdrop" id="palette-backdrop"></div>
             <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Question Navigator">
               <div class="flex justify-between items-center mb-3">
                 <h3 style="margin:0;">Exam Navigator</h3>
                 <button class="icon-btn" id="btn-close-palette" aria-label="Close Navigator">✕</button>
               </div>
               ${paletteHtml}
             </div>`
          : ''
      }
    `;

    currentContainer.querySelectorAll('[data-exam-opt]').forEach((btn) => {
      btn.addEventListener('click', () => selectExamOption(q, btn.getAttribute('data-exam-opt')));
    });

    const arBtn = currentContainer.querySelector('#btn-exam-ar');
    if (arBtn) {
      arBtn.addEventListener('click', () => {
        cardArOverride = !showArabicForCard();
        drawRunner();
      });
    }

    currentContainer.querySelector('#btn-exam-flag').addEventListener('click', () => toggleExamFlag(q.id));
    currentContainer.querySelector('#btn-open-palette').addEventListener('click', () => { paletteDrawerOpen = true; drawRunner(); });

    const closeDrawer = () => { paletteDrawerOpen = false; drawRunner(); };
    const closeBtn = currentContainer.querySelector('#btn-close-palette');
    const backdrop = currentContainer.querySelector('#palette-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    currentContainer.querySelectorAll('[data-jump-q]').forEach((tile) => {
      tile.addEventListener('click', () => {
        ex.currentIndex = Number(tile.getAttribute('data-jump-q'));
        paletteDrawerOpen = false;
        cardArOverride = null;
        window.AIS.state.saveActiveExam(ex);
        drawRunner();
      });
    });

    const togglePeekFn = () => toggleExamPeek(q.id);
    const peekBtn = currentContainer.querySelector('#btn-exam-peek');
    const peekBar = currentContainer.querySelector('#btn-exam-peek-bar');
    if (peekBtn) peekBtn.addEventListener('click', togglePeekFn);
    if (peekBar) peekBar.addEventListener('click', togglePeekFn);

    currentContainer.querySelector('#btn-exam-prev').addEventListener('click', () => moveExam(-1));
    currentContainer.querySelector('#btn-exam-next').addEventListener('click', () => {
      if (ex.currentIndex < ex.questionIds.length - 1) {
        moveExam(1);
      } else {
        confirmSubmitMode = true;
        paletteDrawerOpen = window.innerWidth < 1024;
        drawRunner();
      }
    });

    const subBar = currentContainer.querySelector('#btn-exam-submit-bar');
    if (subBar) subBar.addEventListener('click', () => { confirmSubmitMode = true; paletteDrawerOpen = window.innerWidth < 1024; drawRunner(); });

    currentContainer.querySelectorAll('#btn-req-submit').forEach((b) => b.addEventListener('click', () => { confirmSubmitMode = true; drawRunner(); }));
    currentContainer.querySelectorAll('#btn-cancel-submit').forEach((b) => b.addEventListener('click', () => { confirmSubmitMode = false; drawRunner(); }));
    currentContainer.querySelectorAll('#btn-confirm-submit').forEach((b) => b.addEventListener('click', () => submitExam(false)));
    currentContainer.querySelectorAll('#btn-quit-exam').forEach((b) =>
      b.addEventListener('click', () => {
        stopTimer();
        window.AIS.state.clearActiveExam();
        paletteDrawerOpen = false;
        confirmSubmitMode = false;
        currentCtx.app.toast('Exam discarded');
        render(currentContainer, { ...currentCtx, state: window.AIS.state.get() });
      })
    );

    app.bindSlideRefPills(currentContainer);
  }

  function selectExamOption(q, optId) {
    const ex = window.AIS.state.get().activeExam;
    if (!ex) return;
    const prev = ex.answers[q.id] || [];
    if (q.type === 'multi') {
      const idx = prev.indexOf(optId);
      ex.answers[q.id] = idx >= 0 ? prev.filter((x) => x !== optId) : [...prev, optId];
    } else {
      ex.answers[q.id] = [optId];
    }
    window.AIS.state.saveActiveExam(ex);
    drawRunner();
  }

  function toggleExamFlag(qId) {
    const ex = window.AIS.state.get().activeExam;
    if (!ex) return;
    const idx = ex.flaggedIds.indexOf(qId);
    if (idx >= 0) ex.flaggedIds.splice(idx, 1);
    else ex.flaggedIds.push(qId);
    window.AIS.state.saveActiveExam(ex);
    if (idx < 0 && !window.AIS.state.isFlagged(qId)) {
      window.AIS.state.toggleFlag(qId);
    }
    drawRunner();
  }

  function toggleExamPeek(qId) {
    const ex = window.AIS.state.get().activeExam;
    if (!ex || !ex.allowPeek) return;
    const idx = ex.peekedIds.indexOf(qId);
    if (idx >= 0) ex.peekedIds.splice(idx, 1);
    else ex.peekedIds.push(qId);
    window.AIS.state.saveActiveExam(ex);
    drawRunner();
  }

  function moveExam(delta) {
    const ex = window.AIS.state.get().activeExam;
    if (!ex) return;
    const next = ex.currentIndex + delta;
    if (next < 0 || next >= ex.questionIds.length) return;
    ex.currentIndex = next;
    cardArOverride = null;
    window.AIS.state.saveActiveExam(ex);
    drawRunner();
  }

  function submitExam(timedOut) {
    stopTimer();
    const ex = window.AIS.state.get().activeExam;
    if (!ex) return;
    const report = window.AIS.examEngine.gradeExam(ex, currentCtx.data.questions);

    report.items.forEach((item) => {
      if (item.isAnswered) {
        window.AIS.state.recordAttempt(item.question.id, item.isCorrect);
      } else {
        window.AIS.state.recordAttempt(item.question.id, false, 'missed');
      }
    });

    window.AIS.state.addExamHistory({
      id: report.id,
      date: report.date,
      title: report.title,
      scopeLabel: report.scopeLabel,
      total: report.total,
      correct: report.correct,
      scorePct: report.scorePct,
      grade: report.grade,
      elapsedSec: report.elapsedSec,
      missedIds: report.missedIds
    });

    window.AIS.state.clearActiveExam();
    lastReport = report;
    reviewFilter = 'all';
    paletteDrawerOpen = false;
    confirmSubmitMode = false;
    if (timedOut) currentCtx.app.toast('Time expired — exam auto-submitted!');
    else currentCtx.app.toast(`Exam scored: ${report.scorePct}% (${report.grade})`);

    render(currentContainer, { ...currentCtx, state: window.AIS.state.get() });
  }

  function drawReport() {
    const r = lastReport;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const { arInline, arBlock } = window.AIS.i18n;
    const showAr = window.AIS.i18n.isArabicOn();
    const { app } = currentCtx;

    const filteredItems = r.items.filter((item) => {
      if (reviewFilter === 'missed') return !item.isCorrect;
      if (reviewFilter === 'flagged') return item.isFlagged;
      return true;
    });

    currentContainer.innerHTML = `
      <section class="card mb-4">
        <div class="section-header">
          <div>
            <h2 style="margin:0;">${esc(r.title)} — Score Report</h2>
            <p>${esc(r.scopeLabel)} · Completed in ${window.AIS.examEngine.formatDuration(r.elapsedSec)}</p>
          </div>
          <span class="badge ${r.scorePct >= 80 ? 'badge-correct' : r.scorePct >= 65 ? 'badge-warning' : 'badge-incorrect'}" style="font-size:1rem;padding:0.4rem 0.9rem;">
            Grade: ${esc(r.grade)}
          </span>
        </div>

        <div class="stats-grid mb-4">
          <div class="stat-card">
            <div class="stat-label">Score</div>
            <div class="stat-value">${r.scorePct}%</div>
            <div class="stat-sub">${r.correct} of ${r.total} correct</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Missed</div>
            <div class="stat-value" style="color:var(--color-incorrect);">${r.missedCount}</div>
            <div class="stat-sub">Ready for targeted retry</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Flagged</div>
            <div class="stat-value" style="color:var(--color-warning);">${r.flaggedIds.length}</div>
            <div class="stat-sub">Bookmarked during exam</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Time Spent</div>
            <div class="stat-value mono">${window.AIS.examEngine.formatDuration(r.elapsedSec)}</div>
            <div class="stat-sub">Avg ${Math.round((r.elapsedSec || 0) / Math.max(1, r.total))}s / Q</div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2 mb-4">
          ${
            r.missedIds.length > 0
              ? `<button class="btn btn-primary" id="btn-retry-missed-report">↻ Retry ${r.missedIds.length} Missed Questions as New Quiz</button>`
              : ''
          }
          <button class="btn btn-navy" id="btn-new-exam">Build Another Exam</button>
          <button class="btn btn-secondary" id="btn-report-home">Back to Dashboard</button>
        </div>

        <h3 class="mb-2">Performance by Module</h3>
        <div class="md-table-wrap" style="margin:0;">
          <table>
            <thead><tr><th>Module</th><th>Correct</th><th>Accuracy</th></tr></thead>
            <tbody>
              ${r.moduleBreakdown
                .map((mb) => {
                  const mod = window.AIS.dataLoader.getModuleById(mb.moduleId);
                  const pct = Math.round((mb.correct / Math.max(1, mb.total)) * 100);
                  return `
                    <tr>
                      <td><strong>Ch.${mod ? mod.chapter : ''}</strong> · ${esc(mod ? mod.label : mb.moduleId)}</td>
                      <td class="mono">${mb.correct} / ${mb.total}</td>
                      <td><span class="badge ${pct >= 80 ? 'badge-correct' : pct >= 60 ? 'badge-warning' : 'badge-incorrect'} mono">${pct}%</span></td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div class="section-header">
          <h3 style="margin:0;">Detailed Question Review</h3>
          <div class="segmented" role="group" aria-label="Review Filter">
            <button class="segmented-btn" data-rev-filter="all" aria-pressed="${reviewFilter === 'all'}">All (${r.items.length})</button>
            <button class="segmented-btn" data-rev-filter="missed" aria-pressed="${reviewFilter === 'missed'}">Missed (${r.missedCount})</button>
            <button class="segmented-btn" data-rev-filter="flagged" aria-pressed="${reviewFilter === 'flagged'}">Flagged (${r.flaggedIds.length})</button>
          </div>
        </div>

        ${
          filteredItems.length === 0
            ? `<div class="card empty-state"><p>No questions in this filter.</p></div>`
            : filteredItems
                .map((item) => {
                  const q = item.question;
                  const ar = q._ar || {};
                  const examNum = r.items.indexOf(item) + 1;
                  const yourText =
                    item.selected.length > 0
                      ? item.selected
                          .map((id) => {
                            const o = (q.options || []).find((x) => x.id === id);
                            return o ? `${id.toUpperCase()}: ${o.text}` : id;
                          })
                          .join(' | ')
                      : 'No answer selected';
                  return `
                    <article class="card mb-3" style="border-left: 4px solid ${item.isCorrect ? 'var(--color-correct)' : 'var(--color-incorrect)'};">
                      <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
                        <div class="flex gap-2 items-center">
                          <span class="badge ${item.isCorrect ? 'badge-correct' : 'badge-incorrect'}">${item.isCorrect ? '✓ Correct' : '✕ Missed'}</span>
                          ${item.isFlagged ? '<span class="badge badge-warning">⚑ Flagged</span>' : ''}
                          <span class="text-xs text-muted">Q${examNum} · Ch.${q.chapter}</span>
                        </div>
                        <button class="slide-pill" data-slide-ref="${esc(q.slideRef)}">Slide ${esc(q.slideRef)} ↗</button>
                      </div>
                      <p class="text-strong mb-2">${esc(q.prompt)}${arInline(ar.prompt, showAr)}</p>
                      <div class="text-sm mb-1"><strong>Your Answer:</strong> ${esc(yourText)}</div>
                      <div class="text-sm mb-2" style="color:var(--color-correct-text);"><strong>Correct Answer:</strong> ${esc(q.answerSummary)}${arInline(ar.answerSummary, showAr)}</div>
                      <p class="text-sm text-muted" style="margin:0;">${esc(q.explanation)}</p>
                      ${arBlock(ar.explanation, showAr, 'subtle')}
                    </article>
                  `;
                })
                .join('')
        }
      </section>
    `;

    currentContainer.querySelectorAll('[data-rev-filter]').forEach((b) => {
      b.addEventListener('click', () => { reviewFilter = b.getAttribute('data-rev-filter'); drawReport(); });
    });

    const retryBtn = currentContainer.querySelector('#btn-retry-missed-report');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        const session = window.AIS.examEngine.createExamSession({
          questions: currentCtx.data.questions,
          customQuestionIds: r.missedIds,
          count: 'all',
          durationMinutes: 0,
          allowPeek: true,
          includeShortRecall: false,
          title: 'Missed Questions Retry',
          scopeLabel: `${r.missedIds.length} missed from ${r.title}`
        });
        lastReport = null;
        window.AIS.state.saveActiveExam(session);
        render(currentContainer, { ...currentCtx, state: window.AIS.state.get() });
      });
    }

    currentContainer.querySelector('#btn-new-exam').addEventListener('click', () => { lastReport = null; drawSetup(); });
    currentContainer.querySelector('#btn-report-home').addEventListener('click', () => { lastReport = null; app.navigate('dashboard'); });
    app.bindSlideRefPills(currentContainer);
  }

  function handleKey(key) {
    const ex = window.AIS.state.get().activeExam;
    if (!ex || ex.submitted) return false;
    const q = currentCtx.data.questions.find((x) => x.id === ex.questionIds[ex.currentIndex]);
    if (!q) return false;

    if (key === ' ' && ex.allowPeek) { toggleExamPeek(q.id); return true; }
    if (key === 'ArrowRight') { moveExam(1); return true; }
    if (key === 'ArrowLeft') { moveExam(-1); return true; }
    if (key.toLowerCase() === 'f') { toggleExamFlag(q.id); return true; }
    if (/^[1-5]$/.test(key) && q.options && q.options.length) {
      const opt = q.options[Number(key) - 1];
      if (opt) { selectExamOption(q, opt.id); return true; }
    }
    return false;
  }

  function resetTransient() {
    stopTimer();
    lastReport = null;
    paletteDrawerOpen = false;
    confirmSubmitMode = false;
    cardArOverride = null;
  }

  function syncDefaultPeek(val) {
    setupAllowPeek = Boolean(val);
    if (currentContainer && currentCtx && !window.AIS.state.get().activeExam && !lastReport) {
      const cb = currentContainer.querySelector('#setup-peek-toggle');
      if (cb) cb.checked = setupAllowPeek;
    }
  }

  function handleEscape() {
    if (paletteDrawerOpen) {
      paletteDrawerOpen = false;
      drawRunner();
      return true;
    }
    return false;
  }

  window.AIS.views.exam = {
    title: 'Practice Exam',
    render,
    unmount,
    handleKey,
    handleEscape,
    resetTransient,
    syncDefaultPeek
  };
})();
