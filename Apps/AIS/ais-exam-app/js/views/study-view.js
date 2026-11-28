/* ==========================================================================
   Study Questions View — Clean, Simple Active Recall + Optional Arabic
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let queueIds = [];
  let currentIdx = 0;
  let revealed = false;
  let cardArOverride = null; // null = follow global, true/false = per-card override
  let selectedOptions = [];
  let checkedResult = null;
  let recallDraftText = '';
  let smartOrder = false;
  let filtersOpen = false;
  let currentContainer = null;
  let currentCtx = null;

  function showArabicForCard() {
    if (cardArOverride !== null) return cardArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function buildQueue(ctx, preserveCurrentId) {
    const s = ctx.state.studySession || { chapter: 'all', module: 'all', type: 'all', status: 'all' };
    let filtered = window.AIS.examEngine.filterQuestions(ctx.data.questions, s, ctx.state);
    if (smartOrder) {
      filtered = window.AIS.examEngine.sortForSpacedStudy(filtered, ctx.state);
    }
    queueIds = filtered.map((q) => q.id);

    const targetId = preserveCurrentId ? s.currentQuestionId : null;
    if (targetId) {
      const idx = queueIds.indexOf(targetId);
      currentIdx = idx >= 0 ? idx : 0;
    } else {
      currentIdx = 0;
    }
    resetCardInteraction();
  }

  function resetCardInteraction() {
    revealed = false;
    cardArOverride = null;
    selectedOptions = [];
    checkedResult = null;
    recallDraftText = '';
  }

  function currentQuestion() {
    if (!currentCtx || !queueIds.length) return null;
    const id = queueIds[currentIdx];
    return currentCtx.data.questions.find((q) => q.id === id) || null;
  }

  function persistCurrentQuestion() {
    const q = currentQuestion();
    window.AIS.state.updateStudySession({ currentQuestionId: q ? q.id : null });
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    document.body.classList.add('has-sticky-bar');

    if (opts && opts.translationRefresh && queueIds.length > 0) {
      cardArOverride = null;
      draw();
      return;
    }
    if (!opts || !opts.keepQueue) {
      buildQueue(ctx, true);
    }
    draw();
  }

  function unmount() {
    document.body.classList.remove('has-sticky-bar');
  }

  function countExtraFilters(filters) {
    let n = 0;
    if (filters.module && filters.module !== 'all') n++;
    if (filters.type && filters.type !== 'all') n++;
    if (filters.status && filters.status !== 'all') n++;
    if (smartOrder) n++;
    return n;
  }

  function draw() {
    if (!currentContainer || !currentCtx) return;
    const { data, app } = currentCtx;
    const state = window.AIS.state.get();
    const filters = state.studySession || { chapter: 'all', module: 'all', type: 'all', status: 'all' };
    const esc = window.AIS.mdRenderer.escapeHtml;
    const { arInline, arBlock } = window.AIS.i18n;
    const q = currentQuestion();

    const availableModules =
      filters.chapter === 'all'
        ? data.modules
        : data.modules.filter((m) => String(m.chapter) === String(filters.chapter));

    const extraCount = countExtraFilters(filters);

    const filterHtml = `
      <div class="filter-bar justify-between" role="region" aria-label="Chapter & Filter Controls">
        <div class="segmented" role="group" aria-label="Choose Chapter">
          <button class="segmented-btn" data-sf-ch="all" aria-pressed="${filters.chapter === 'all'}">All</button>
          <button class="segmented-btn" data-sf-ch="12" aria-pressed="${String(filters.chapter) === '12'}">Ch. 12</button>
          <button class="segmented-btn" data-sf-ch="13" aria-pressed="${String(filters.chapter) === '13'}">Ch. 13</button>
        </div>

        <div class="flex gap-2 items-center">
          <button class="btn ${extraCount > 0 ? 'btn-primary' : 'btn-secondary'} btn-sm" id="sf-toggle-more" aria-expanded="${filtersOpen}">
            Filters${extraCount > 0 ? ` (${extraCount})` : ''} ${filtersOpen ? '▴' : '▾'}
          </button>
          <button class="btn btn-secondary btn-sm" id="sf-shuffle" ${queueIds.length <= 1 ? 'disabled' : ''}>Shuffle</button>
        </div>
      </div>

      ${
        filtersOpen
          ? `<div class="card card-compact mb-4">
              <div class="filter-bar" style="margin-bottom:0;border:none;padding:0;background:transparent;">
                <select class="filter-select" id="sf-module" aria-label="Filter by Topic">
                  <option value="all" ${filters.module === 'all' ? 'selected' : ''}>All Topics</option>
                  ${availableModules
                    .map((m) => `<option value="${m.id}" ${filters.module === m.id ? 'selected' : ''}>Ch.${m.chapter}: ${esc(m.shortLabel)}</option>`)
                    .join('')}
                </select>

                <select class="filter-select" id="sf-type" aria-label="Filter by Question Type">
                  <option value="all" ${filters.type === 'all' ? 'selected' : ''}>All Types</option>
                  <option value="mcq" ${filters.type === 'mcq' ? 'selected' : ''}>Multiple Choice</option>
                  <option value="multi" ${filters.type === 'multi' ? 'selected' : ''}>Select All</option>
                  <option value="tf" ${filters.type === 'tf' ? 'selected' : ''}>True / False</option>
                  <option value="scenario" ${filters.type === 'scenario' ? 'selected' : ''}>Scenarios</option>
                  <option value="short-recall" ${filters.type === 'short-recall' ? 'selected' : ''}>Short Recall</option>
                </select>

                <select class="filter-select" id="sf-status" aria-label="Filter by Status">
                  <option value="all" ${filters.status === 'all' ? 'selected' : ''}>All Questions</option>
                  <option value="unseen" ${filters.status === 'unseen' ? 'selected' : ''}>Unseen</option>
                  <option value="missed" ${filters.status === 'missed' ? 'selected' : ''}>Missed</option>
                  <option value="hard" ${filters.status === 'hard' ? 'selected' : ''}>Hard</option>
                  <option value="flagged" ${filters.status === 'flagged' ? 'selected' : ''}>Flagged</option>
                  <option value="missed-or-flagged" ${filters.status === 'missed-or-flagged' ? 'selected' : ''}>Missed & Flagged</option>
                  <option value="mastered" ${filters.status === 'mastered' ? 'selected' : ''}>Mastered</option>
                </select>

                <button class="btn ${smartOrder ? 'btn-primary' : 'btn-secondary'} btn-sm" id="sf-smart" aria-pressed="${smartOrder}">
                  ${smartOrder ? '★ Weakest First: ON' : 'Weakest First'}
                </button>
                ${
                  extraCount > 0 || filters.chapter !== 'all'
                    ? `<button class="btn btn-ghost btn-sm" id="sf-clear-filters">Clear</button>`
                    : ''
                }
              </div>
            </div>`
          : ''
      }
    `;

    if (!q) {
      currentContainer.innerHTML = `
        ${filterHtml}
        <div class="card empty-state">
          <h3>No questions match these filters</h3>
          <p class="mb-4">Clear your filters to see all questions again.</p>
          <button class="btn btn-primary" id="sf-reset-filters">Show All Questions</button>
        </div>
      `;
      bindFilterEvents();
      const resetBtn = currentContainer.querySelector('#sf-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', clearAllFilters);
      }
      return;
    }

    const masteryRecord = state.masteryByQuestionId[q.id];
    const masteryStatus = masteryRecord ? masteryRecord.status : 'unseen';
    const flagged = state.flaggedIds.includes(q.id);
    const pct = Math.round(((currentIdx + 1) / queueIds.length) * 100);
    const modMeta = window.AIS.dataLoader.getModuleById(q.module);
    const showAr = showArabicForCard() && Boolean(q._ar);
    const ar = q._ar || {};

    const optionsHtml =
      q.type === 'short-recall'
        ? `<div class="card-subtle">
            <div class="text-sm text-strong mb-1">Active Recall</div>
            <p class="text-xs text-muted mb-2">Think of the answer (or type quick notes below), then click <strong>Show Answer</strong>.</p>
            <textarea class="text-input" id="study-recall-draft" rows="3" placeholder="Optional notes…" aria-label="Optional active recall notes">${esc(recallDraftText)}</textarea>
          </div>`
        : `<div class="options-list" role="group" aria-label="Answer Options">
            ${(q.options || [])
              .map((opt, idx) => {
                const isSelected = selectedOptions.includes(opt.id);
                const isCorrectOpt = (q.correct || []).includes(opt.id);
                let cls = 'option-btn';
                if (revealed) {
                  if (isCorrectOpt) cls += ' is-correct';
                  else if (isSelected && !isCorrectOpt) cls += ' is-wrong';
                } else if (isSelected) {
                  cls += ' selected';
                }
                const keyBadge = q.type === 'tf' ? (idx === 0 ? 'T' : 'F') : opt.id.toUpperCase();
                const arOpt = ar.options && ar.options[opt.id];
                return `
                  <button class="${cls}" data-opt-id="${opt.id}" aria-pressed="${isSelected}" style="${revealed ? 'cursor:default;' : ''}">
                    <span class="option-key">${keyBadge}</span>
                    <span class="option-text">
                      ${esc(opt.text)}
                      ${arInline(arOpt, showAr)}
                    </span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            q.type === 'multi' && !revealed
              ? `<div class="mt-3 flex flex-wrap gap-2 items-center">
                  <button class="btn btn-primary btn-sm" id="btn-check-multi" ${selectedOptions.length === 0 ? 'disabled' : ''}>Check Answer (${selectedOptions.length} selected)</button>
                  <span class="text-xs text-muted">Pick all that apply</span>
                </div>`
              : ''
          }`;

    const revealPanelHtml = revealed ? buildRevealPanel(q, masteryStatus, showAr, esc) : '';

    currentContainer.innerHTML = `
      ${filterHtml}

      <div class="flex items-center justify-between gap-2 mb-2 text-xs text-muted">
        <span>Question <strong class="text-strong">${currentIdx + 1}</strong> of <strong>${queueIds.length}</strong></span>
        ${
          masteryStatus !== 'unseen'
            ? `<span class="badge ${
                masteryStatus === 'mastered' ? 'badge-correct' : masteryStatus === 'missed' ? 'badge-incorrect' : 'badge-warning'
              }">${masteryStatus === 'mastered' ? 'Got It' : masteryStatus === 'missed' ? 'Missed' : 'Hard'}</span>`
            : `<span>${esc(modMeta ? `Ch. ${q.chapter} · ${modMeta.shortLabel}` : `Ch. ${q.chapter}`)}</span>`
        }
      </div>
      <div class="progress-track mb-4" style="height:6px;">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>

      <article class="question-card" id="study-swipe-card">
        <div class="question-meta">
          <div class="flex flex-wrap gap-2 items-center">
            <span class="badge ${q.chapter === 12 ? 'badge-ch12' : 'badge-ch13'}">Ch. ${q.chapter} · ${esc(modMeta ? modMeta.shortLabel : q.topic)}</span>
            ${q.type === 'multi' ? '<span class="badge badge-purple">Select All That Apply</span>' : ''}
            ${q.type === 'scenario' ? '<span class="badge badge-purple">Scenario</span>' : ''}
          </div>
          <div class="flex gap-2 items-center">
            ${
              q._ar
                ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="btn-card-ar" aria-pressed="${showAr}" title="Show/hide Arabic on this question" style="padding:0 10px;">
                     ${showAr ? 'عربي ✓' : '+ عربي'}
                   </button>`
                : ''
            }
            <button class="icon-btn ${flagged ? 'active-flag' : ''}" id="btn-flag-q" aria-pressed="${flagged}" title="Bookmark question (F)">
              ${flagged ? '⚑ Saved' : '⚐ Flag'}
            </button>
          </div>
        </div>

        ${
          q.type === 'scenario'
            ? `<div class="scenario-box">
                 ${esc(q.prompt)}
                 ${arBlock(ar.prompt, showAr, 'subtle')}
               </div>`
            : `<div class="question-prompt">
                 ${esc(q.prompt)}
                 ${arBlock(ar.prompt, showAr)}
               </div>`
        }

        ${optionsHtml}

        <div class="mt-4 flex flex-wrap gap-2 items-center justify-between">
          <button
            class="btn btn-reveal btn-lg"
            id="btn-toggle-reveal"
            aria-expanded="${revealed}"
            aria-controls="answer-reveal-panel"
            style="flex: 1 1 200px;"
          >
            ${revealed ? 'Hide Answer' : 'Show Answer'}
          </button>
          <button class="slide-pill" data-slide-ref="${esc(q.slideRef)}" title="View notes for Slide ${esc(q.slideRef)}">
            Slide ${esc(q.slideRef)} ↗
          </button>
        </div>

        <div aria-live="polite">
          ${revealPanelHtml}
        </div>
      </article>

      <div class="mobile-sticky-bar" role="region" aria-label="Question Navigation">
        <button class="btn btn-secondary" id="btn-prev-q" ${currentIdx === 0 ? 'disabled' : ''} style="min-width:86px;">← Prev</button>
        <button class="btn btn-reveal" id="btn-sticky-reveal" style="flex:1;" aria-expanded="${revealed}">
          ${revealed ? 'Hide Answer' : 'Show Answer'}
        </button>
        <button class="btn btn-navy" id="btn-next-q" style="min-width:86px;">${currentIdx < queueIds.length - 1 ? 'Next →' : 'Restart ↺'}</button>
      </div>
    `;

    bindFilterEvents();
    bindCardEvents(q);
    app.bindSlideRefPills(currentContainer);
  }

  function buildRevealPanel(q, masteryStatus, showAr, esc) {
    const { arInline, arBlock } = window.AIS.i18n;
    const ar = q._ar || {};

    let headerLabel = 'Answer & Explanation';
    let headerClass = 'reveal-header';
    if (checkedResult) {
      if (checkedResult.isCorrect) {
        headerLabel = '✓ Correct!';
      } else {
        headerLabel = checkedResult.partial ? '△ Almost — Review Full Answer' : '✕ Not Quite — See Answer';
        headerClass += ' result-wrong';
      }
    }

    const distractorEntries = q.distractorNotes ? Object.entries(q.distractorNotes) : [];
    const modelPointsHtml =
      Array.isArray(q.modelAnswerPoints) && q.modelAnswerPoints.length
        ? `<ul style="margin:0;padding-left:1.25rem;display:flex;flex-direction:column;gap:8px;">
            ${q.modelAnswerPoints
              .map(
                (pt, i) => `
              <li>
                ${esc(pt)}
                ${arInline(ar.modelAnswerPoints && ar.modelAnswerPoints[i], showAr)}
              </li>`
              )
              .join('')}
          </ul>`
        : '';

    return `
      <div class="reveal-panel" id="answer-reveal-panel">
        <div class="${headerClass}">
          <strong>${headerLabel}</strong>
          <button class="slide-pill" data-slide-ref="${esc(q.slideRef)}">Slide ${esc(q.slideRef)} ↗</button>
        </div>
        <div class="reveal-body">
          <div class="reveal-answer-box">
            ${esc(q.answerSummary)}
            ${arInline(ar.answerSummary, showAr)}
          </div>
          ${modelPointsHtml}
          <div>
            <p style="margin:0;">${esc(q.explanation)}</p>
            ${arBlock(ar.explanation, showAr, 'subtle')}
          </div>

          ${
            distractorEntries.length > 0
              ? `<details class="distractor-details">
                  <summary>
                    <span>Why other options are wrong (${distractorEntries.length})</span>
                    <span aria-hidden="true">▾</span>
                  </summary>
                  <ul class="distractor-list">
                    ${distractorEntries
                      .map(
                        ([k, note]) => `
                      <li>
                        <strong>Option ${k.toUpperCase()}:</strong> ${esc(note)}
                        ${arInline(ar.distractorNotes && ar.distractorNotes[k], showAr)}
                      </li>`
                      )
                      .join('')}
                  </ul>
                </details>`
              : ''
          }

          ${
            q.studyTip
              ? `<div class="study-tip-callout">
                  <span aria-hidden="true">💡</span>
                  <div style="flex:1;">
                    <strong>Tip:</strong> ${esc(q.studyTip)}
                    ${arInline(ar.studyTip, showAr)}
                  </div>
                </div>`
              : ''
          }

          <div>
            <div class="text-xs text-muted mb-2">How well did you know this?</div>
            <div class="rating-strip">
              <button class="rating-btn missed ${masteryStatus === 'missed' ? 'active' : ''}" data-rate="missed">
                <span>↻ Missed</span>
                <span class="text-xs" style="font-weight:500;">Ask again soon</span>
              </button>
              <button class="rating-btn hard ${masteryStatus === 'hard' ? 'active' : ''}" data-rate="hard">
                <span>△ Hard</span>
                <span class="text-xs" style="font-weight:500;">Needs review</span>
              </button>
              <button class="rating-btn mastered ${masteryStatus === 'mastered' ? 'active' : ''}" data-rate="mastered">
                <span>✓ Got It</span>
                <span class="text-xs" style="font-weight:500;">Mastered</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function clearAllFilters() {
    smartOrder = false;
    window.AIS.state.updateStudySession({ chapter: 'all', module: 'all', type: 'all', status: 'all', currentQuestionId: null });
    buildQueue({ ...currentCtx, state: window.AIS.state.get() }, false);
    draw();
  }

  function bindFilterEvents() {
    const applyFilterChange = (patch) => {
      window.AIS.state.updateStudySession({ ...patch, currentQuestionId: null });
      buildQueue({ ...currentCtx, state: window.AIS.state.get() }, false);
      draw();
    };

    currentContainer.querySelectorAll('[data-sf-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilterChange({ chapter: btn.getAttribute('data-sf-ch'), module: 'all' });
      });
    });

    const toggleMore = currentContainer.querySelector('#sf-toggle-more');
    if (toggleMore) {
      toggleMore.addEventListener('click', () => {
        filtersOpen = !filtersOpen;
        draw();
      });
    }

    const shufEl = currentContainer.querySelector('#sf-shuffle');
    if (shufEl) {
      shufEl.addEventListener('click', () => {
        if (queueIds.length <= 1) return;
        queueIds = window.AIS.examEngine.shuffle(queueIds);
        currentIdx = 0;
        resetCardInteraction();
        persistCurrentQuestion();
        draw();
        currentCtx.app.toast('Questions shuffled');
      });
    }

    const modEl = currentContainer.querySelector('#sf-module');
    const typeEl = currentContainer.querySelector('#sf-type');
    const stEl = currentContainer.querySelector('#sf-status');
    const smartEl = currentContainer.querySelector('#sf-smart');
    const clearEl = currentContainer.querySelector('#sf-clear-filters');

    if (modEl) modEl.addEventListener('change', () => applyFilterChange({ module: modEl.value }));
    if (typeEl) typeEl.addEventListener('change', () => applyFilterChange({ type: typeEl.value }));
    if (stEl) stEl.addEventListener('change', () => applyFilterChange({ status: stEl.value }));
    if (smartEl) {
      smartEl.addEventListener('click', () => {
        smartOrder = !smartOrder;
        buildQueue({ ...currentCtx, state: window.AIS.state.get() }, false);
        draw();
      });
    }
    if (clearEl) clearEl.addEventListener('click', clearAllFilters);
  }

  function bindCardEvents(q) {
    currentContainer.querySelectorAll('[data-opt-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectOption(q, btn.getAttribute('data-opt-id')));
    });

    const draftEl = currentContainer.querySelector('#study-recall-draft');
    if (draftEl) {
      draftEl.addEventListener('input', () => {
        recallDraftText = draftEl.value;
      });
    }

    const checkMultiBtn = currentContainer.querySelector('#btn-check-multi');
    if (checkMultiBtn) checkMultiBtn.addEventListener('click', () => checkMulti(q));

    const arBtn = currentContainer.querySelector('#btn-card-ar');
    if (arBtn) {
      arBtn.addEventListener('click', () => {
        cardArOverride = !showArabicForCard();
        draw();
      });
    }

    const toggleFn = () => {
      revealed = !revealed;
      draw();
    };
    currentContainer.querySelector('#btn-toggle-reveal').addEventListener('click', toggleFn);
    currentContainer.querySelector('#btn-sticky-reveal').addEventListener('click', toggleFn);

    currentContainer.querySelector('#btn-flag-q').addEventListener('click', () => {
      const nowFlagged = window.AIS.state.toggleFlag(q.id);
      currentCtx.app.toast(nowFlagged ? 'Question saved to Flagged' : 'Flag removed');
      draw();
    });

    currentContainer.querySelector('#btn-prev-q').addEventListener('click', goPrev);
    currentContainer.querySelector('#btn-next-q').addEventListener('click', goNext);

    currentContainer.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rating = btn.getAttribute('data-rate');
        window.AIS.state.setMastery(q.id, rating);
        if (rating === 'missed') {
          const alreadySoon = queueIds.slice(currentIdx + 1, currentIdx + 6).includes(q.id);
          if (!alreadySoon) {
            const insertPos = Math.min(queueIds.length, currentIdx + 3);
            queueIds.splice(insertPos, 0, q.id);
            currentCtx.app.toast('Marked Missed — will repeat in 3 questions');
          } else {
            currentCtx.app.toast('Marked Missed');
          }
        } else if (rating === 'hard') {
          currentCtx.app.toast('Marked Hard');
        } else {
          currentCtx.app.toast('Marked Got It!');
        }
        draw();
      });
    });

    const swipeCard = currentContainer.querySelector('#study-swipe-card');
    if (swipeCard) {
      let startX = 0;
      let startY = 0;
      swipeCard.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      swipeCard.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0) goNext();
          else goPrev();
        }
      }, { passive: true });
    }
  }

  function selectOption(q, optId) {
    // Prevent re-answering or overwriting mastery after answer is already revealed
    if (revealed) return;

    if (q.type === 'multi') {
      const idx = selectedOptions.indexOf(optId);
      if (idx >= 0) selectedOptions.splice(idx, 1);
      else selectedOptions.push(optId);
      draw();
      return;
    }

    selectedOptions = [optId];
    checkedResult = window.AIS.examEngine.checkAnswer(q, selectedOptions);
    revealed = true;
    window.AIS.state.recordAttempt(q.id, checkedResult.isCorrect);
    draw();
  }

  function checkMulti(q) {
    if (revealed) return;
    checkedResult = window.AIS.examEngine.checkAnswer(q, selectedOptions);
    revealed = true;
    window.AIS.state.recordAttempt(q.id, checkedResult.isCorrect);
    draw();
  }

  function goPrev() {
    if (currentIdx <= 0) return;
    currentIdx--;
    resetCardInteraction();
    persistCurrentQuestion();
    draw();
  }

  function goNext() {
    if (currentIdx < queueIds.length - 1) {
      currentIdx++;
    } else {
      currentIdx = 0;
      currentCtx.app.toast('Back to Question 1');
    }
    resetCardInteraction();
    persistCurrentQuestion();
    draw();
  }

  function handleKey(key) {
    const q = currentQuestion();
    if (!q) return false;
    if (key === ' ') {
      revealed = !revealed;
      draw();
      return true;
    }
    if (key === 'ArrowRight') {
      goNext();
      return true;
    }
    if (key === 'ArrowLeft') {
      goPrev();
      return true;
    }
    if (key.toLowerCase() === 'f') {
      const nowFlagged = window.AIS.state.toggleFlag(q.id);
      currentCtx.app.toast(nowFlagged ? 'Question flagged' : 'Flag removed');
      draw();
      return true;
    }
    if (/^[1-5]$/.test(key) && q.options && q.options.length && !revealed) {
      const opt = q.options[Number(key) - 1];
      if (opt) {
        selectOption(q, opt.id);
        return true;
      }
    }
    return false;
  }

  window.AIS.views.study = {
    title: 'Study Questions',
    render,
    unmount,
    handleKey
  };
})();
