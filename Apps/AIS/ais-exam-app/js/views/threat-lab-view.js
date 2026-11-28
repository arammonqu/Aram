/* ==========================================================================
   Threat <-> Control Lab View — English-First + Optional Arabic Alongside
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let mode = 'recall';
  let direction = 'threat-to-control';
  let activityFilter = 'all';
  let recallIdx = 0;
  let recallRevealed = false;
  let cardArOverride = null;
  let showFullTable = false;

  let drillThreatIds = [];
  let drillControlIds = [];
  let selectedThreatId = null;
  let pairs = {};
  let matchChecked = false;

  let currentContainer = null;
  let currentCtx = null;

  function showArabicForCard() {
    if (cardArOverride !== null) return cardArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function getFlatItems(activities) {
    const out = [];
    activities.forEach((act) => {
      if (activityFilter !== 'all' && act.id !== activityFilter) return;
      act.items.forEach((item) => {
        out.push({ ...item, activityId: act.id, activityTitle: act.title, chapter: act.chapter });
      });
    });
    return out;
  }

  function getAllFlatMap(activities) {
    const map = new Map();
    activities.forEach((act) => {
      act.items.forEach((item) => {
        map.set(item.id, { ...item, activityId: act.id, activityTitle: act.title, chapter: act.chapter });
      });
    });
    return map;
  }

  function startMatchRound(activities) {
    let pool = getFlatItems(activities);
    if (pool.length < 4) {
      const chosenAct = activities.find((a) => a.id === activityFilter);
      const targetCh = chosenAct ? chosenAct.chapter : null;
      pool = [];
      activities.forEach((act) => {
        if (targetCh && act.chapter !== targetCh) return;
        act.items.forEach((item) => pool.push({ ...item, activityId: act.id, activityTitle: act.title, chapter: act.chapter }));
      });
    }
    const picked = window.AIS.examEngine.shuffle(pool).slice(0, 4);
    drillThreatIds = picked.map((x) => x.id);
    drillControlIds = window.AIS.examEngine.shuffle(picked).map((x) => x.id);
    selectedThreatId = drillThreatIds[0] || null;
    pairs = {};
    matchChecked = false;
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    if (opts && opts.translationRefresh) {
      cardArOverride = null;
    }
    if (drillThreatIds.length === 0) {
      startMatchRound(ctx.data.threatsControls);
    }
    draw();
  }

  function draw() {
    if (!currentContainer || !currentCtx) return;
    const { data, app } = currentCtx;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const activities = data.threatsControls;
    const items = getFlatItems(activities);
    if (recallIdx >= items.length) recallIdx = 0;

    currentContainer.innerHTML = `
      ${app.renderLabsSubnav('threats')}

      <div class="section-header">
        <div>
          <h2 style="margin:0;">Threats & Controls</h2>
          <p>Practice matching AIS threats with their controls.</p>
        </div>
        <div class="segmented" role="tablist" aria-label="Lab Mode">
          <button class="segmented-btn" data-tc-mode="recall" role="tab" aria-selected="${mode === 'recall'}">Study Cards</button>
          <button class="segmented-btn" data-tc-mode="match" role="tab" aria-selected="${mode === 'match'}">Match Game</button>
        </div>
      </div>

      <div class="filter-bar">
        <select class="filter-select" id="tc-act-select" aria-label="Filter by AIS Activity">
          <option value="all" ${activityFilter === 'all' ? 'selected' : ''}>All 10 Activities (Ch. 12 & 13)</option>
          ${activities
            .map((a) => `<option value="${a.id}" ${activityFilter === a.id ? 'selected' : ''}>${esc(a.title)} (${a.items.length})</option>`)
            .join('')}
        </select>

        ${
          mode === 'recall'
            ? `<div class="segmented" role="group" aria-label="Recall Direction">
                <button class="segmented-btn" data-tc-dir="threat-to-control" aria-pressed="${direction === 'threat-to-control'}">Threat → Controls</button>
                <button class="segmented-btn" data-tc-dir="control-to-threat" aria-pressed="${direction === 'control-to-threat'}">Controls → Threat</button>
              </div>
              <button class="btn btn-secondary btn-sm" id="tc-toggle-table">${showFullTable ? 'Card View' : 'Table View'}</button>`
            : `<button class="btn btn-secondary btn-sm" id="tc-new-round">↻ New Round</button>`
        }
      </div>

      <div id="tc-stage">
        ${mode === 'recall' ? renderRecall(items, esc) : renderMatcher(activities, esc)}
      </div>
    `;

    bindEvents(activities, items);
    app.bindSlideRefPills(currentContainer);
  }

  function renderRecall(items, esc) {
    if (!items.length) return `<div class="card empty-state"><p>No threat items found.</p></div>`;
    const { arInline, arBlock } = window.AIS.i18n;
    const globalAr = window.AIS.i18n.isArabicOn();

    if (showFullTable) {
      return `
        <div class="card">
          <div class="flex justify-between items-center mb-3">
            <strong class="text-sm">Complete Matrix (${items.length} Threats)</strong>
            <span class="text-xs text-muted">Click any slide pill to inspect notes</span>
          </div>
          <div class="md-table-wrap" style="margin:0;">
            <table>
              <thead><tr><th>Activity</th><th>Threat</th><th>Slide-Specified Controls</th><th>Slide</th></tr></thead>
              <tbody>
                ${items
                  .map((it) => {
                    const ar = it._ar || {};
                    return `
                  <tr>
                    <td><span class="badge ${it.chapter === 12 ? 'badge-ch12' : 'badge-ch13'}">Ch.${it.chapter}</span><div class="text-xs mt-2">${esc(it.activityTitle.replace(/^.*—\s*/, ''))}</div></td>
                    <td><strong>${esc(it.threat)}</strong>${arInline(ar.threat, globalAr)}<div class="text-xs text-muted mt-2">${esc(it.whyItMatters)}${arInline(ar.whyItMatters, globalAr)}</div></td>
                    <td><ul style="margin:0;padding-left:1.1rem;">${it.controls
                      .map((c, idx) => `<li>${esc(c)}${arInline(ar.controls && ar.controls[idx], globalAr)}</li>`)
                      .join('')}</ul></td>
                    <td><button class="slide-pill" data-slide-ref="${esc(it.slideRef)}">${esc(it.slideRef)}</button></td>
                  </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    const item = items[recallIdx];
    const isForward = direction === 'threat-to-control';
    const showAr = showArabicForCard() && Boolean(item._ar);
    const ar = item._ar || {};

    return `
      <div class="flex justify-between items-center mb-2 text-xs text-muted">
        <span>Item <strong class="text-strong">${recallIdx + 1}</strong> of <strong>${items.length}</strong></span>
        <span>Press <kbd>Space</kbd> to reveal · <kbd>T</kbd> Arabic translation</span>
      </div>

      <article class="question-card">
        <div class="question-meta">
          <div class="flex flex-wrap gap-2">
            <span class="badge ${item.chapter === 12 ? 'badge-ch12' : 'badge-ch13'}">Ch. ${item.chapter}</span>
            <span class="badge badge-neutral">${esc(item.activityTitle)}</span>
          </div>
          <div class="flex gap-2 items-center">
            ${
              item._ar
                ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="tc-card-ar" aria-pressed="${showAr}" style="padding:0 10px;">
                     ${showAr ? 'عربي ✓' : '+ عربي'}
                   </button>`
                : ''
            }
            <button class="slide-pill" data-slide-ref="${esc(item.slideRef)}">Slide ${esc(item.slideRef)} ↗</button>
          </div>
        </div>

        ${
          isForward
            ? `<div class="text-xs text-strong mb-2" style="color:var(--color-incorrect);letter-spacing:0.04em;">IDENTIFY THE CONTROLS FOR THIS THREAT</div>
               <div class="question-prompt">${esc(item.threat)}${arBlock(ar.threat, showAr)}</div>
               <p class="text-sm text-muted mb-4">${esc(item.whyItMatters)}${arInline(ar.whyItMatters, showAr)}</p>`
            : `<div class="text-xs text-strong mb-2" style="color:var(--color-accent);letter-spacing:0.04em;">WHICH AIS THREAT DO THESE CONTROLS MITIGATE?</div>
               <div class="card-subtle mb-4">
                 <ul style="margin:0;padding-left:1.25rem;display:flex;flex-direction:column;gap:8px;">
                   ${item.controls
                     .map((c, idx) => `<li><strong>${esc(c)}</strong>${arInline(ar.controls && ar.controls[idx], showAr)}</li>`)
                     .join('')}
                 </ul>
               </div>`
        }

        <button class="btn btn-reveal btn-lg w-full" id="tc-reveal-btn" aria-expanded="${recallRevealed}">
          ${
            recallRevealed
              ? 'Hide Answer'
              : isForward
              ? `Show ${item.controls.length} Control${item.controls.length > 1 ? 's' : ''}`
              : 'Show Threat'
          }
        </button>

        <div aria-live="polite">
          ${
            recallRevealed
              ? `<div class="reveal-panel">
                  <div class="reveal-header">
                    <strong>${isForward ? `Slide-Specified Controls (${item.controls.length})` : 'Target Threat'}</strong>
                    <button class="slide-pill" data-slide-ref="${esc(item.slideRef)}">Slide ${esc(item.slideRef)} ↗</button>
                  </div>
                  <div class="reveal-body">
                    ${
                      isForward
                        ? `<ul style="margin:0;padding-left:1.25rem;display:flex;flex-direction:column;gap:8px;">
                             ${item.controls
                               .map((c, idx) => `<li><strong>${esc(c)}</strong>${arInline(ar.controls && ar.controls[idx], showAr)}</li>`)
                               .join('')}
                           </ul>`
                        : `<div class="reveal-answer-box">${esc(item.threat)}${arInline(ar.threat, showAr)}</div>
                           <p style="margin:0;" class="text-sm text-muted">${esc(item.whyItMatters)}${arInline(ar.whyItMatters, showAr)}</p>`
                    }
                  </div>
                </div>`
              : ''
          }
        </div>

        <div class="flex justify-between gap-2 mt-4">
          <button class="btn btn-secondary" id="tc-prev" ${recallIdx === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-navy" id="tc-next">${recallIdx < items.length - 1 ? 'Next Threat →' : 'Restart ↺'}</button>
        </div>
      </article>
    `;
  }

  function renderMatcher(activities, esc) {
    const { arInline } = window.AIS.i18n;
    const showAr = window.AIS.i18n.isArabicOn();
    const map = getAllFlatMap(activities);
    const drillThreats = drillThreatIds.map((id) => map.get(id)).filter(Boolean);
    const drillControls = drillControlIds.map((id) => map.get(id)).filter(Boolean);

    const pairNumbers = {};
    drillThreats.forEach((t, i) => { pairNumbers[t.id] = i + 1; });

    const controlPairedBy = {};
    Object.entries(pairs).forEach(([tId, cId]) => { controlPairedBy[cId] = pairNumbers[tId]; });

    const pairedCount = Object.keys(pairs).length;
    let score = 0;
    if (matchChecked) {
      drillThreats.forEach((t) => { if (pairs[t.id] === t.id) score++; });
    }

    return `
      <div class="card">
        <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
          <div>
            <strong class="text-sm">Match Each Threat (Left) to Its Exact Controls (Right)</strong>
            <div class="text-xs text-muted">Tap a Threat, then tap its matching Control card. (${pairedCount}/4 paired)</div>
          </div>
          ${
            matchChecked
              ? `<span class="badge ${score === drillThreats.length ? 'badge-correct' : 'badge-warning'} mono">Score: ${score} / ${drillThreats.length}</span>`
              : ''
          }
        </div>

        <div class="matcher-grid mb-4">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="text-xs text-strong text-muted">THREATS</div>
            ${drillThreats
              .map((t, i) => {
                const ar = t._ar || {};
                const isSel = selectedThreatId === t.id && !matchChecked;
                const assigned = pairs[t.id];
                let cls = 'match-item';
                if (matchChecked) cls += assigned === t.id ? ' is-correct' : ' is-wrong';
                else if (isSel) cls += ' selected';
                else if (assigned) cls += ' paired';
                return `
                  <button class="${cls}" data-match-threat="${t.id}">
                    <div class="flex justify-between items-center gap-2 w-full">
                      <span class="badge badge-neutral mono">#${i + 1}</span>
                      <span class="text-xs text-muted">Ch.${t.chapter}</span>
                    </div>
                    <strong class="text-sm">${esc(t.threat)}</strong>
                    ${arInline(ar.threat, showAr)}
                    ${
                      assigned
                        ? `<span class="text-xs" style="color:var(--color-accent);">Paired with Control Card ${drillControls.findIndex((c) => c.id === assigned) + 1}</span>`
                        : '<span class="text-xs text-muted">Not paired yet</span>'
                    }
                  </button>
                `;
              })
              .join('')}
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="text-xs text-strong text-muted">CONTROL PACKAGES</div>
            ${drillControls
              .map((c, idx) => {
                const ar = c._ar || {};
                const pairedNum = controlPairedBy[c.id];
                let cls = 'match-item';
                if (matchChecked) cls += pairs[c.id] === c.id ? ' is-correct' : ' is-wrong';
                else if (pairedNum) cls += ' paired';
                const correctThreatNum = pairNumbers[c.id];
                return `
                  <button class="${cls}" data-match-control="${c.id}">
                    <div class="flex justify-between items-center gap-2 w-full">
                      <span class="badge badge-purple mono">Control ${idx + 1}</span>
                      ${
                        matchChecked
                          ? `<span class="badge badge-correct mono">Belongs to #${correctThreatNum}</span>`
                          : pairedNum
                          ? `<span class="badge badge-ch12 mono">Paired → #${pairedNum}</span>`
                          : '<span class="text-xs text-muted">Tap to pair</span>'
                      }
                    </div>
                    <ul style="margin:4px 0 0;padding-left:1.15rem;font-size:var(--fs-xs);">
                      ${c.controls
                        .slice(0, 4)
                        .map((ctrl, ci) => `<li>${esc(ctrl)}${arInline(ar.controls && ar.controls[ci], showAr)}</li>`)
                        .join('')}
                      ${c.controls.length > 4 ? `<li class="text-muted">+ ${c.controls.length - 4} more controls (Slide ${esc(c.slideRef)})</li>` : ''}
                    </ul>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <button class="btn btn-primary" id="btn-check-matches" ${pairedCount === 0 || matchChecked ? 'disabled' : ''}>Check Matches</button>
          <button class="btn btn-reveal" id="btn-reveal-matches">⚡ Reveal All Answers (1 Click)</button>
          <button class="btn btn-secondary" id="btn-reset-matches">↻ Next 4 Threats</button>
        </div>
      </div>
    `;
  }

  function bindEvents(activities, items) {
    currentCtx.app.bindLabsSubnav(currentContainer);

    currentContainer.querySelectorAll('[data-tc-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.getAttribute('data-tc-mode');
        if (mode === 'match' && drillThreatIds.length === 0) startMatchRound(activities);
        draw();
      });
    });

    currentContainer.querySelector('#tc-act-select').addEventListener('change', (e) => {
      activityFilter = e.target.value;
      recallIdx = 0;
      recallRevealed = false;
      cardArOverride = null;
      startMatchRound(activities);
      draw();
    });

    currentContainer.querySelectorAll('[data-tc-dir]').forEach((b) => {
      b.addEventListener('click', () => { direction = b.getAttribute('data-tc-dir'); recallRevealed = false; draw(); });
    });

    const tblBtn = currentContainer.querySelector('#tc-toggle-table');
    if (tblBtn) tblBtn.addEventListener('click', () => { showFullTable = !showFullTable; draw(); });

    const arBtn = currentContainer.querySelector('#tc-card-ar');
    if (arBtn) arBtn.addEventListener('click', () => { cardArOverride = !showArabicForCard(); draw(); });

    const revBtn = currentContainer.querySelector('#tc-reveal-btn');
    if (revBtn) revBtn.addEventListener('click', () => { recallRevealed = !recallRevealed; draw(); });

    const prevBtn = currentContainer.querySelector('#tc-prev');
    const nextBtn = currentContainer.querySelector('#tc-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (recallIdx > 0) { recallIdx--; recallRevealed = false; cardArOverride = null; draw(); }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        recallIdx = recallIdx < items.length - 1 ? recallIdx + 1 : 0;
        recallRevealed = false;
        cardArOverride = null;
        draw();
      });
    }

    const newRoundBtn = currentContainer.querySelector('#tc-new-round');
    if (newRoundBtn) newRoundBtn.addEventListener('click', () => { startMatchRound(activities); draw(); });

    currentContainer.querySelectorAll('[data-match-threat]').forEach((b) => {
      b.addEventListener('click', () => { if (matchChecked) return; selectedThreatId = b.getAttribute('data-match-threat'); draw(); });
    });

    currentContainer.querySelectorAll('[data-match-control]').forEach((b) => {
      b.addEventListener('click', () => {
        if (matchChecked) return;
        if (!selectedThreatId) {
          currentCtx.app.toast('Tap a Threat on the left first');
          return;
        }
        const cId = b.getAttribute('data-match-control');
        Object.keys(pairs).forEach((k) => { if (pairs[k] === cId) delete pairs[k]; });
        pairs[selectedThreatId] = cId;
        const nextUnpaired = drillThreatIds.find((id) => !pairs[id]);
        selectedThreatId = nextUnpaired || null;
        draw();
      });
    });

    const checkMatchBtn = currentContainer.querySelector('#btn-check-matches');
    if (checkMatchBtn) checkMatchBtn.addEventListener('click', () => { matchChecked = true; draw(); });

    const revealMatchBtn = currentContainer.querySelector('#btn-reveal-matches');
    if (revealMatchBtn) {
      revealMatchBtn.addEventListener('click', () => {
        drillThreatIds.forEach((id) => { pairs[id] = id; });
        matchChecked = true;
        draw();
      });
    }

    const resetMatchBtn = currentContainer.querySelector('#btn-reset-matches');
    if (resetMatchBtn) resetMatchBtn.addEventListener('click', () => { startMatchRound(activities); draw(); });
  }

  function handleKey(key) {
    if (mode !== 'recall' || showFullTable) return false;
    const items = getFlatItems(currentCtx.data.threatsControls);
    if (!items.length) return false;
    if (key === ' ') { recallRevealed = !recallRevealed; draw(); return true; }
    if (key === 'ArrowRight') {
      recallIdx = recallIdx < items.length - 1 ? recallIdx + 1 : 0;
      recallRevealed = false;
      cardArOverride = null;
      draw();
      return true;
    }
    if (key === 'ArrowLeft' && recallIdx > 0) {
      recallIdx--;
      recallRevealed = false;
      cardArOverride = null;
      draw();
      return true;
    }
    return false;
  }

  window.AIS.views.threats = {
    title: 'Threats & Controls',
    render,
    handleKey
  };
})();
