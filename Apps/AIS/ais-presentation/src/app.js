/* =========================================================
   AIS Study Guide — Clean, Bug-Free Interactive Engine
   ========================================================= */

const STORAGE_KEY = 'ais_pres_v3_state';

const PARTS = [
  { id: 0, title: 'Overview', firstMod: 1 },
  { id: 1, title: 'Ch. 12 · Revenue Cycle', firstMod: 2 },
  { id: 2, title: 'Ch. 13 · Expenditure Cycle', firstMod: 11 },
  { id: 3, title: 'Exam Mastery Hub', firstMod: 19 }
];

const ALL_MODULES = [...MODULES_PART_0_1, ...MODULES_PART_2, ...MODULES_PART_3];

function loadState() {
  const defaultView = window.innerWidth < 1024 ? 'scroll' : 'slide';
  const base = {
    currentMod: 1,
    arabic: true,      // simple boolean: true ('en-ar') | false ('en')
    view: defaultView, // 'slide' | 'scroll'
    theme: 'light',    // 'light' | 'dark'
    recall: false,
    visited: [1],
    quizAnswers: {},
    quizFilter: 'all'
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    return {
      ...base,
      ...saved,
      arabic: typeof saved.arabic === 'boolean' ? saved.arabic : true,
      view: saved.view === 'scroll' || saved.view === 'slide' ? saved.view : defaultView,
      theme: saved.theme === 'dark' ? 'dark' : 'light',
      currentMod: Math.min(ALL_MODULES.length, Math.max(1, Number(saved.currentMod) || 1)),
      visited: Array.isArray(saved.visited) ? saved.visited : [1],
      quizAnswers: saved.quizAnswers && typeof saved.quizAnswers === 'object' ? saved.quizAnswers : {}
    };
  } catch (e) {
    return base;
  }
}

const state = loadState();
let scrollSpyBlockedUntil = 0;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* Ignore private-mode storage quotas */ }
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeSearch(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/* =========================================================
   Rendering Modules
   ========================================================= */
function renderBiHeading(sec) {
  const tone = sec.tone || 'blue';
  return `
    <div class="sec-heading-bar tone-${tone}">
      <h2 class="sec-h2"><span class="tone-dot"></span>${escapeHtml(sec.title.en)}</h2>
      <span class="sec-h2-ar" dir="rtl">${escapeHtml(sec.title.ar)}</span>
    </div>
  `;
}

function renderSection(sec, modId) {
  switch (sec.type) {
    case 'points': return renderPointsSection(sec);
    case 'callout': return renderCalloutSection(sec);
    case 'cards': return renderCardsSection(sec);
    case 'table': return renderTableSection(sec);
    case 'threats': return renderThreatsSection(sec, modId);
    case 'diagram': return `<section class="sec-block">${sec.title ? renderBiHeading(sec) : ''}${renderDiagram(sec.diagramId)}</section>`;
    case 'glossary': return renderGlossarySection(sec);
    case 'quiz': return renderQuizSection(sec);
    default: return '';
  }
}

function renderPointsSection(sec) {
  const tone = sec.tone || 'blue';
  const rows = sec.items.map(item => {
    const recGroup = item.recall ? ' recall-group' : '';
    const recBlur = item.recall ? ' recall-blur' : '';
    const subEn = item.sub ? `<ul class="point-sublist">${item.sub.map(s => `<li>${escapeHtml(s.en)}</li>`).join('')}</ul>` : '';
    const subAr = item.sub ? `<ul class="ar-sublist">${item.sub.map(s => `<li>${escapeHtml(s.ar)}</li>`).join('')}</ul>` : '';
    return `
      <div class="bi-card tone-${tone}${recGroup}">
        <div class="bi-en">
          ${item.lead ? `<span class="point-lead">${escapeHtml(item.lead.en)}</span> ` : ''}
          <span class="point-body${recBlur}">${escapeHtml(item.body.en)}</span>
          <button type="button" class="card-peek-btn" title="Show Arabic for this point">عربي</button>
          ${subEn}
        </div>
        <div class="bi-ar${recBlur}">
          ${item.lead ? `<strong>${escapeHtml(item.lead.ar)}</strong> ` : ''}
          <span>${escapeHtml(item.body.ar)}</span>
          ${subAr}
        </div>
      </div>
    `;
  }).join('');
  return `<section class="sec-block">${renderBiHeading(sec)}${rows}</section>`;
}

function renderCalloutSection(sec) {
  const tone = sec.tone || 'amber';
  const bulEn = sec.bullets ? `<ul class="point-sublist" style="margin-top:8px;">${sec.bullets.map(b => `<li>${escapeHtml(b.en)}</li>`).join('')}</ul>` : '';
  const bulAr = sec.bullets ? `<ul class="ar-sublist" style="margin-top:8px;">${sec.bullets.map(b => `<li>${escapeHtml(b.ar)}</li>`).join('')}</ul>` : '';
  return `
    <section class="sec-block">
      <div class="callout tone-${tone}">
        <div class="callout-grid">
          <div class="bi-en">
            <h3 class="callout-title">${escapeHtml(sec.title.en)} <button type="button" class="card-peek-btn">عربي</button></h3>
            <p class="callout-body">${escapeHtml(sec.body.en)}</p>
            ${bulEn}
          </div>
          <div class="bi-ar">
            <strong style="display:block;margin-bottom:4px;">${escapeHtml(sec.title.ar)}</strong>
            <div>${escapeHtml(sec.body.ar)}</div>
            ${bulAr}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCardsSection(sec) {
  const tone = sec.tone || 'amber';
  const cards = sec.cards.map(c => {
    const recGroup = c.recall ? ' recall-group' : '';
    const recBlur = c.recall ? ' recall-blur' : '';
    const bEn = c.bullets ? `<ul class="point-sublist">${c.bullets.map(b => `<li>${escapeHtml(b.en)}</li>`).join('')}</ul>` : '';
    const bAr = c.bullets ? `<ul class="ar-sublist">${c.bullets.map(b => `<li>${escapeHtml(b.ar)}</li>`).join('')}</ul>` : '';
    return `
      <div class="doc-card tone-${c.tone || tone}${recGroup}">
        ${c.badge ? `<span class="doc-card-badge">${escapeHtml(c.badge.en)}</span>` : ''}
        <div class="doc-card-title">${escapeHtml(c.title.en)} <button type="button" class="card-peek-btn">عربي</button></div>
        <div class="doc-card-body${recBlur}">${escapeHtml(c.body.en)}${bEn}</div>
        <div class="ar-block${recBlur}">
          <strong style="display:block;margin-bottom:2px;">${escapeHtml(c.title.ar)}</strong>
          <div>${escapeHtml(c.body.ar)}</div>
          ${bAr}
        </div>
      </div>
    `;
  }).join('');
  return `
    <section class="sec-block">
      ${renderBiHeading(sec)}
      <div class="doc-grid">${cards}</div>
    </section>
  `;
}

function renderTableSection(sec) {
  const recallCols = new Set(sec.recallCols || []);
  const ths = sec.headers.map(h => `
    <th>
      ${escapeHtml(h.en)}
      ${h.ar ? `<span class="ar-cell" style="border-top:none;padding-top:2px;margin-top:2px;">${escapeHtml(h.ar)}</span>` : ''}
    </th>
  `).join('');

  const trs = sec.rows.map(row => `
    <tr>
      ${row.map((cell, idx) => {
        const isRec = cell.recall || recallCols.has(idx);
        const tdCls = [idx === 0 ? 'col-key' : '', isRec ? 'recall-group' : ''].filter(Boolean).join(' ');
        const blurCls = isRec ? 'recall-blur' : '';
        return `
          <td class="${tdCls}">
            <div class="${blurCls}">
              <span>${escapeHtml(cell.en)}</span>
              ${cell.ar ? `<span class="ar-cell">${escapeHtml(cell.ar)}</span>` : ''}
            </div>
          </td>
        `;
      }).join('')}
    </tr>
  `).join('');

  return `
    <section class="sec-block">
      ${renderBiHeading(sec)}
      <div class="table-wrap">
        <table class="cmp-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderThreatsSection(sec, modId) {
  const totalControls = sec.items.reduce((acc, it) => acc + it.controls.length, 0);
  const showToolbar = sec.items.length >= 4;
  const cards = sec.items.map((it, idx) => `
    <details class="tc-card" open data-tc-mod="${modId}">
      <summary class="tc-summary">
        <div class="tc-threat-main">
          <div class="tc-threat-kicker">THREAT ${it.code || (idx + 1)} &middot; ${it.controls.length} ${it.controls.length === 1 ? 'CONTROL' : 'CONTROLS'}</div>
          <div class="tc-threat-grid">
            <div class="tc-threat-en">${escapeHtml(it.threat.en)}</div>
            <div class="tc-threat-ar">${escapeHtml(it.threat.ar)}</div>
          </div>
        </div>
        <span class="tc-chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </summary>
      <div class="tc-body">
        <div class="tc-controls-label">
          <span>Controls</span>
          <span class="ar-only" dir="rtl">الضوابط الرقابية</span>
        </div>
        ${it.controls.map(ctrl => `
          <div class="tc-ctrl-card recall-group">
            <div class="tc-ctrl-en recall-blur">
              ${escapeHtml(ctrl.en)}
              ${ctrl.tag ? `<span class="ctrl-tag">${escapeHtml(ctrl.tag.en)}</span>` : ''}
            </div>
            <div class="bi-ar recall-blur">
              ${escapeHtml(ctrl.ar)}
              ${ctrl.tag ? ` <strong>(${escapeHtml(ctrl.tag.ar)})</strong>` : ''}
            </div>
          </div>
        `).join('')}
        ${it.extra ? `
          <div class="tc-note">
            <strong>Note:</strong> ${escapeHtml(it.extra.en)}
            <span class="ar-inline" dir="rtl">${escapeHtml(it.extra.ar)}</span>
          </div>
        ` : ''}
      </div>
    </details>
  `).join('');

  return `
    <section class="sec-block">
      ${renderBiHeading({ ...sec, tone: 'red' })}
      ${showToolbar ? `
        <div class="tc-toolbar">
          <span class="tc-count">${sec.items.length} Threats &rarr; ${totalControls} Controls</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="mini-pill-btn" data-tc-toggle="open" data-mod="${modId}">Expand All</button>
            <button type="button" class="mini-pill-btn" data-tc-toggle="close" data-mod="${modId}">Collapse All</button>
          </div>
        </div>
      ` : ''}
      ${sec.note ? `
        <div class="callout tone-teal" style="margin-bottom:12px;">
          <div class="callout-grid">
            <div class="bi-en"><p class="callout-body"><strong>Cross-Reference:</strong> ${escapeHtml(sec.note.en)}</p></div>
            <div class="bi-ar">${escapeHtml(sec.note.ar)}</div>
          </div>
        </div>
      ` : ''}
      ${cards}
    </section>
  `;
}

function renderGlossarySection(sec) {
  return `
    <section class="sec-block">
      ${renderBiHeading({ ...sec, tone: 'amber' })}
      <div class="glossary-controls">
        <input id="glossary-filter" class="glossary-input" type="search" placeholder="Filter terms in English or عربي (e.g., Voucher, ERS, بوليصة)..." aria-label="Filter glossary terms" />
        <div class="segmented" role="group" aria-label="Filter glossary by chapter">
          <button type="button" class="seg-btn active" data-gloss-ch="all">All (${GLOSSARY_TERMS.length})</button>
          <button type="button" class="seg-btn" data-gloss-ch="ch12">Ch 12</button>
          <button type="button" class="seg-btn" data-gloss-ch="ch13">Ch 13</button>
          <button type="button" class="seg-btn" data-gloss-ch="both">Both</button>
        </div>
      </div>
      <div id="glossary-grid" class="glossary-grid">
        ${renderGlossaryCards(GLOSSARY_TERMS)}
      </div>
    </section>
  `;
}

function renderGlossaryCards(list) {
  if (!list.length) return `<div class="search-empty" style="grid-column:1/-1;">No matching terms found.</div>`;
  return list.map(t => `
    <div class="gloss-card recall-group">
      <div class="gloss-top">
        <span class="gloss-term">${escapeHtml(t.term.en)} <button type="button" class="card-peek-btn">عربي</button></span>
        <span class="gloss-tag ${t.ch}">${t.ch === 'ch12' ? 'Ch 12' : t.ch === 'ch13' ? 'Ch 13' : 'Both'}</span>
      </div>
      <div class="gloss-ar-term">${escapeHtml(t.term.ar)}</div>
      <div class="gloss-def recall-blur">${escapeHtml(t.def.en)}</div>
      <div class="ar-block recall-blur">${escapeHtml(t.def.ar)}</div>
    </div>
  `).join('');
}

function renderQuizSection(sec) {
  return `
    <section class="sec-block">
      ${renderBiHeading({ ...sec, tone: 'purple' })}
      <div class="quiz-header-bar">
        <div class="quiz-score-box">
          <span class="quiz-stat">Progress: <strong id="quiz-answered">0 / ${EXAM_QUESTIONS.length}</strong></span>
          <span class="quiz-stat">Score: <strong id="quiz-score">—</strong></span>
        </div>
        <div class="quiz-filters">
          <button type="button" class="mini-pill-btn ${state.quizFilter === 'all' ? 'accent' : ''}" data-qfilter="all">All (${EXAM_QUESTIONS.length})</button>
          <button type="button" class="mini-pill-btn ${state.quizFilter === 'ch12' ? 'accent' : ''}" data-qfilter="ch12">Ch 12</button>
          <button type="button" class="mini-pill-btn ${state.quizFilter === 'ch13' ? 'accent' : ''}" data-qfilter="ch13">Ch 13</button>
          <button type="button" class="mini-pill-btn ${state.quizFilter === 'both' ? 'accent' : ''}" data-qfilter="both">Mirror / SoD</button>
          <button type="button" id="btn-quiz-reset" class="mini-pill-btn">Reset All</button>
        </div>
      </div>
      <div id="quiz-list"></div>
    </section>
  `;
}

function renderQuizQuestions() {
  const container = document.getElementById('quiz-list');
  if (!container) return;

  const filtered = EXAM_QUESTIONS.filter(q => state.quizFilter === 'all' || q.cat === state.quizFilter);
  const letters = ['A', 'B', 'C', 'D'];

  container.innerHTML = filtered.map((q, i) => {
    const chosen = state.quizAnswers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = chosen === q.answer;
    return `
      <div class="quiz-card" data-qid="${q.id}">
        <div class="quiz-q-meta">
          <span class="quiz-q-num">Question ${i + 1} &middot; ${q.cat === 'ch12' ? 'Ch 12 Revenue' : q.cat === 'ch13' ? 'Ch 13 Expenditure' : 'Synthesis & SoD'}</span>
          <span class="slide-ref-pill">Slide ${escapeHtml(q.slide)}</span>
        </div>
        <div class="bi-card tone-purple" style="margin-bottom:0;">
          <div class="bi-en" style="font-weight:700;">${escapeHtml(q.q.en)} <button type="button" class="card-peek-btn">عربي</button></div>
          <div class="bi-ar" style="font-weight:700;">${escapeHtml(q.q.ar)}</div>
        </div>
        <div class="quiz-options">
          ${q.options.map((opt, oi) => {
            let cls = 'quiz-opt';
            if (isAnswered) {
              if (oi === q.answer) cls += ' is-correct';
              else if (oi === chosen) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-qopt="${q.id}:${oi}" ${isAnswered ? 'disabled' : ''}>
                <span class="quiz-opt-letter">${letters[oi]}</span>
                <span class="quiz-opt-text">
                  <span>${escapeHtml(opt.en)}</span>
                  <span class="quiz-opt-ar">${escapeHtml(opt.ar)}</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
        ${isAnswered ? `
          <div class="quiz-expl">
            <div class="callout-grid">
              <div class="bi-en">
                <strong>${isCorrect ? 'Correct!' : 'Review:'}</strong> ${escapeHtml(q.expl.en)}
              </div>
              <div class="bi-ar">
                <strong>${isCorrect ? 'إجابة صحيحة!' : 'للمراجعة:'}</strong> ${escapeHtml(q.expl.ar)}
              </div>
            </div>
            ${!isCorrect ? `<div class="quiz-expl-footer"><button type="button" class="mini-pill-btn" data-qretry="${q.id}">Try Again</button></div>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  updateQuizStats();
}

function updateQuizStats() {
  const validIds = new Set(EXAM_QUESTIONS.map(q => q.id));
  const answeredIds = Object.keys(state.quizAnswers).filter(id => validIds.has(id));
  const totalAns = answeredIds.length;
  let correct = 0;
  EXAM_QUESTIONS.forEach(q => {
    if (state.quizAnswers[q.id] === q.answer) correct++;
  });
  const ansEl = document.getElementById('quiz-answered');
  const scoreEl = document.getElementById('quiz-score');
  if (ansEl) ansEl.textContent = `${totalAns} / ${EXAM_QUESTIONS.length}`;
  if (scoreEl) scoreEl.textContent = totalAns ? `${Math.round((correct / totalAns) * 100)}% (${correct}/${totalAns})` : '—';
}

function renderAllModules() {
  const root = document.getElementById('modules-root');
  root.innerHTML = ALL_MODULES.map(mod => `
    <article id="module-${mod.id}" class="module-article${mod.id === state.currentMod ? ' is-current' : ''}" data-mod-id="${mod.id}">
      <header class="mod-head">
        <div class="mod-kicker">
          <span class="mod-part-dot part-dot-${mod.part}" aria-hidden="true"></span>
          <span>${escapeHtml(mod.partLabel.en)}</span>
          <span class="mod-kicker-sep">&bull;</span>
          <span>Module ${mod.id} of ${ALL_MODULES.length}</span>
          <span class="mod-kicker-sep">&bull;</span>
          <span>Slides ${escapeHtml(mod.slides)}</span>
        </div>
        <div class="mod-title-grid">
          <div>
            <h1 class="mod-title-en">${escapeHtml(mod.title.en)}</h1>
            <p class="mod-subtitle-en">${escapeHtml(mod.subtitle.en)}</p>
          </div>
          <div class="mod-title-ar-box">
            <div class="mod-title-ar">${escapeHtml(mod.title.ar)}</div>
            <div class="mod-subtitle-ar">${escapeHtml(mod.subtitle.ar)}</div>
          </div>
        </div>
      </header>
      ${mod.sections.map(sec => renderSection(sec, mod.id)).join('')}
    </article>
  `).join('');

  renderQuizQuestions();
}

function renderSidebarTOC() {
  const nav = document.getElementById('toc-nav');
  nav.innerHTML = PARTS.map(part => {
    const mods = ALL_MODULES.filter(m => m.part === part.id);
    return `
      <div class="toc-group">
        <div class="toc-group-title">${escapeHtml(part.title)}</div>
        ${mods.map(m => `
          <button type="button" class="toc-item${m.id === state.currentMod ? ' active' : ''}${state.visited.includes(m.id) ? ' visited' : ''}" data-nav-mod="${m.id}">
            <span class="toc-num">${m.id}</span>
            <span class="toc-label">
              ${escapeHtml(m.shortTitle.en)}
              <span class="toc-ar" dir="rtl">${escapeHtml(m.shortTitle.ar)}</span>
            </span>
          </button>
        `).join('')}
      </div>
    `;
  }).join('');
}

/* =========================================================
   State Application & Navigation
   ========================================================= */
function clearAllRevealed() {
  document.querySelectorAll('.recall-group.revealed').forEach(el => el.classList.remove('revealed'));
}

function clearAllPeekOverrides() {
  document.querySelectorAll('.peek-open').forEach(el => el.classList.remove('peek-open'));
}

function applyUIState() {
  const html = document.documentElement;
  html.setAttribute('data-theme', state.theme);
  html.setAttribute('data-lang', state.arabic ? 'en-ar' : 'en');
  html.setAttribute('data-view', state.view);
  html.setAttribute('data-recall', state.recall ? 'on' : 'off');

  if (state.arabic) clearAllPeekOverrides();

  const btnAr = document.getElementById('btn-arabic');
  if (btnAr) btnAr.setAttribute('aria-pressed', String(state.arabic));

  const btnRecTop = document.getElementById('btn-recall-top');
  const btnRecMenu = document.getElementById('btn-recall-menu');
  if (btnRecTop) btnRecTop.setAttribute('aria-pressed', String(state.recall));
  if (btnRecMenu) {
    btnRecMenu.setAttribute('aria-pressed', String(state.recall));
    btnRecMenu.textContent = state.recall ? 'Hide Answers: ON' : 'Hide Answers: OFF';
    btnRecMenu.classList.toggle('accent', state.recall);
  }
  document.getElementById('recall-banner').hidden = !state.recall;

  document.querySelectorAll('[data-set-view]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setView === state.view);
  });
  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setTheme === state.theme);
  });

  updateActiveModuleUI();
  saveState();
}

function updateActiveModuleUI() {
  const idx = state.currentMod - 1;
  const prevMod = ALL_MODULES[idx - 1];
  const nextMod = ALL_MODULES[idx + 1];

  document.querySelectorAll('.module-article').forEach(el => {
    el.classList.toggle('is-current', Number(el.dataset.modId) === state.currentMod);
  });

  let activeTocBtn = null;
  document.querySelectorAll('.toc-item').forEach(el => {
    const mId = Number(el.dataset.navMod);
    const isAct = mId === state.currentMod;
    el.classList.toggle('active', isAct);
    el.classList.toggle('visited', state.visited.includes(mId));
    if (isAct) activeTocBtn = el;
  });
  if (activeTocBtn) {
    activeTocBtn.scrollIntoView({ block: 'nearest' });
  }

  const pct = Math.round((state.currentMod / ALL_MODULES.length) * 100);
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('sidebar-progress-text').textContent = `${state.currentMod} / ${ALL_MODULES.length}`;
  document.getElementById('slide-counter').textContent = `${state.currentMod} / ${ALL_MODULES.length}`;
  const mobCounter = document.getElementById('mobile-counter');
  if (mobCounter) mobCounter.textContent = `${state.currentMod} / ${ALL_MODULES.length}`;

  document.getElementById('btn-prev-desktop').disabled = !prevMod;
  document.getElementById('btn-next-desktop').disabled = !nextMod;
  document.getElementById('btn-prev-mobile').disabled = !prevMod;
  document.getElementById('btn-next-mobile').disabled = !nextMod;

  document.getElementById('prev-label').textContent = prevMod ? `${prevMod.id}. ${prevMod.shortTitle.en}` : 'Start';
  document.getElementById('next-label').textContent = nextMod ? `${nextMod.id}. ${nextMod.shortTitle.en}` : 'End';
}

function goToModule(modId, options = {}) {
  const id = Math.min(ALL_MODULES.length, Math.max(1, Number(modId)));
  state.currentMod = id;
  if (!state.visited.includes(id)) state.visited.push(id);
  updateActiveModuleUI();
  saveState();
  closeDrawer();
  closeOptionsMenu();

  const targetEl = document.getElementById(`module-${id}`);
  if (state.view === 'scroll' && targetEl) {
    scrollSpyBlockedUntil = Date.now() + 750;
    targetEl.scrollIntoView({ behavior: options.instant ? 'auto' : 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
  }

  if (options.flash && targetEl) {
    targetEl.classList.remove('search-flash');
    void targetEl.offsetWidth;
    targetEl.classList.add('search-flash');
  }
}

function setViewMode(newView) {
  state.view = newView;
  applyUIState();
  if (state.view === 'scroll') {
    const el = document.getElementById(`module-${state.currentMod}`);
    if (el) {
      scrollSpyBlockedUntil = Date.now() + 300;
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

/* =========================================================
   Accurate Per-Piece Bilingual Search (EN + Arabic)
   ========================================================= */
let searchIndex = [];

function buildSearchIndex() {
  const skipKeys = new Set([
    'id', 'code', 'ch', 'cat', 'tone', 'sod', 'diagramId',
    'svgLines', 'x', 'y', 'w', 'h', 'answer', 'recall', 'recallCols', 'part', 'type', 'fixNote'
  ]);
  searchIndex = ALL_MODULES.map(mod => {
    const items = [];
    const addText = (txt) => {
      const clean = String(txt || '').trim();
      if (clean) items.push({ raw: clean, norm: normalizeSearch(clean) });
    };
    addText(mod.title.en);
    addText(mod.title.ar);
    addText(mod.subtitle.en);
    addText(mod.subtitle.ar);
    addText(mod.slides);

    const collect = (obj) => {
      if (!obj) return;
      if (typeof obj === 'string') { addText(obj); return; }
      if (Array.isArray(obj)) { obj.forEach(collect); return; }
      if (typeof obj === 'object') {
        Object.keys(obj).forEach(k => {
          if (!skipKeys.has(k)) collect(obj[k]);
        });
      }
    };
    mod.sections.forEach(sec => {
      collect(sec);
      if (sec.type === 'glossary') collect(GLOSSARY_TERMS);
      if (sec.type === 'quiz') collect(EXAM_QUESTIONS);
      if (sec.diagramId === 'rev-org') collect(ORG_CHARTS.revenue.nodes);
      if (sec.diagramId === 'exp-org') collect(ORG_CHARTS.expenditure.nodes);
    });
    return {
      modId: mod.id,
      title: mod.title.en,
      part: mod.partLabel.en,
      items
    };
  });
}

function buildHighlightedSnippet(rawText, queryRaw) {
  const maxLen = 115;
  const trimmed = rawText.length > maxLen ? rawText.slice(0, maxLen).trim() + '…' : rawText;
  const esc = escapeHtml(trimmed);
  const qEsc = queryRaw.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!qEsc) return esc;
  try {
    return esc.replace(new RegExp(`(${qEsc})`, 'ig'), '<mark>$1</mark>');
  } catch (e) {
    return esc;
  }
}

function runSearch(query, targetResultsEl) {
  const q = normalizeSearch(query);
  if (!q || q.length < 2) {
    targetResultsEl.hidden = true;
    targetResultsEl.innerHTML = '';
    return;
  }

  const hits = [];
  for (const entry of searchIndex) {
    const matched = entry.items.find(it => it.norm.includes(q));
    if (matched) {
      hits.push({
        modId: entry.modId,
        title: entry.title,
        part: entry.part,
        snippetHtml: buildHighlightedSnippet(matched.raw, query)
      });
    }
  }

  targetResultsEl.hidden = false;
  if (!hits.length) {
    targetResultsEl.innerHTML = `<div class="search-empty">No matches for "${escapeHtml(query)}". Try English or Arabic terms (e.g., Positive Pay, ERS, بوليصة).</div>`;
    return;
  }

  targetResultsEl.innerHTML = hits.slice(0, 10).map(h => `
    <button type="button" class="search-hit" data-hit-mod="${h.modId}">
      <div class="search-hit-top">
        <span class="search-hit-mod">Module ${h.modId}</span>
        <span class="slide-ref-pill">${escapeHtml(h.part)}</span>
      </div>
      <div class="search-hit-title">${escapeHtml(h.title)}</div>
      <span class="search-hit-snippet">${h.snippetHtml}</span>
    </button>
  `).join('');
}

/* =========================================================
   Menus, Drawer & Event Binding
   ========================================================= */
function openDrawer() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('drawer-backdrop').hidden = false;
  document.getElementById('btn-drawer').setAttribute('aria-expanded', 'true');
}
function closeDrawer() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('drawer-backdrop').hidden = true;
  document.getElementById('btn-drawer').setAttribute('aria-expanded', 'false');
}
function closeOptionsMenu() {
  document.getElementById('options-menu').hidden = true;
  document.getElementById('btn-options').setAttribute('aria-expanded', 'false');
}

function bindEvents() {
  // 1-Tap Arabic Toggle
  document.getElementById('btn-arabic').addEventListener('click', () => {
    state.arabic = !state.arabic;
    applyUIState();
  });

  // 1-Tap Hide Answers Toggle
  const toggleRecall = () => {
    state.recall = !state.recall;
    if (!state.recall) clearAllRevealed();
    applyUIState();
  };
  document.getElementById('btn-recall-top').addEventListener('click', toggleRecall);
  document.getElementById('btn-recall-menu').addEventListener('click', () => {
    toggleRecall();
    closeOptionsMenu();
  });
  document.getElementById('btn-recall-off').addEventListener('click', () => {
    state.recall = false;
    clearAllRevealed();
    applyUIState();
  });
  document.getElementById('btn-reveal-all').addEventListener('click', () => {
    const scope = state.view === 'slide' ? document.getElementById(`module-${state.currentMod}`) : document;
    scope.querySelectorAll('.recall-group').forEach(el => el.classList.add('revealed'));
  });
  document.getElementById('btn-hide-all').addEventListener('click', () => {
    const scope = state.view === 'slide' ? document.getElementById(`module-${state.currentMod}`) : document;
    scope.querySelectorAll('.recall-group').forEach(el => el.classList.remove('revealed'));
  });

  // Options Popover
  const optBtn = document.getElementById('btn-options');
  const optMenu = document.getElementById('options-menu');
  optBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = optMenu.hidden;
    optMenu.hidden = !opening;
    optBtn.setAttribute('aria-expanded', String(opening));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#options-wrap')) closeOptionsMenu();
    if (!e.target.closest('#search-wrap')) document.getElementById('search-results').hidden = true;
  });

  // View Mode & Theme inside Options Menu
  document.querySelectorAll('[data-set-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      setViewMode(btn.dataset.setView);
      closeOptionsMenu();
    });
  });
  document.querySelectorAll('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.theme = btn.dataset.setTheme;
      applyUIState();
    });
  });

  // Print / PDF (also works via Ctrl+P!)
  const expandForPrint = () => {
    document.querySelectorAll('.tc-card').forEach(d => { d.open = true; });
  };
  window.addEventListener('beforeprint', expandForPrint);
  document.getElementById('btn-print').addEventListener('click', () => {
    closeOptionsMenu();
    expandForPrint();
    setTimeout(() => window.print(), 60);
  });

  // Help Modal
  const helpModal = document.getElementById('help-modal');
  document.getElementById('btn-help').addEventListener('click', () => {
    closeOptionsMenu();
    helpModal.hidden = false;
  });
  document.getElementById('btn-help-close').addEventListener('click', () => { helpModal.hidden = true; });
  helpModal.addEventListener('click', (e) => { if (e.target === helpModal) helpModal.hidden = true; });

  // Brand Home
  const home = document.getElementById('brand-home');
  home.addEventListener('click', () => goToModule(1));
  home.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToModule(1); } });

  // TOC click
  document.getElementById('toc-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav-mod]');
    if (btn) goToModule(btn.dataset.navMod);
  });

  // Navigation (Desktop + Mobile)
  const goPrev = () => { if (state.currentMod > 1) goToModule(state.currentMod - 1); };
  const goNext = () => { if (state.currentMod < ALL_MODULES.length) goToModule(state.currentMod + 1); };
  document.getElementById('btn-prev-desktop').addEventListener('click', goPrev);
  document.getElementById('btn-next-desktop').addEventListener('click', goNext);
  document.getElementById('btn-prev-mobile').addEventListener('click', goPrev);
  document.getElementById('btn-next-mobile').addEventListener('click', goNext);
  document.getElementById('btn-mobile-toc').addEventListener('click', openDrawer);

  // Mobile Drawer
  document.getElementById('btn-drawer').addEventListener('click', openDrawer);
  document.getElementById('btn-drawer-close').addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);

  // Desktop Search
  const sInput = document.getElementById('search-input');
  const sClear = document.getElementById('search-clear');
  const sResults = document.getElementById('search-results');
  sInput.addEventListener('input', () => {
    sClear.hidden = !sInput.value;
    runSearch(sInput.value, sResults);
  });
  sClear.addEventListener('click', () => {
    sInput.value = '';
    sClear.hidden = true;
    sResults.hidden = true;
    sInput.focus();
  });
  sResults.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-hit-mod]');
    if (hit) {
      sResults.hidden = true;
      goToModule(hit.dataset.hitMod, { flash: true });
    }
  });

  // Mobile Search Sheet
  const mSearchBtn = document.getElementById('btn-mobile-search');
  const mSearchBar = document.getElementById('mobile-search-bar');
  const mSearchInput = document.getElementById('mobile-search-input');
  const mSearchRes = document.getElementById('mobile-search-results');
  mSearchBtn.addEventListener('click', () => {
    mSearchBar.hidden = !mSearchBar.hidden;
    if (!mSearchBar.hidden) mSearchInput.focus();
  });
  document.getElementById('mobile-search-close').addEventListener('click', () => {
    mSearchBar.hidden = true;
  });
  mSearchInput.addEventListener('input', () => runSearch(mSearchInput.value, mSearchRes));
  mSearchRes.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-hit-mod]');
    if (hit) {
      mSearchBar.hidden = true;
      goToModule(hit.dataset.hitMod, { flash: true });
    }
  });

  // Main Content Delegated Interactions
  const root = document.getElementById('modules-root');
  root.addEventListener('click', (e) => {
    // 1) Optional 1-card Arabic peek button (when Arabic is OFF)
    const peekBtn = e.target.closest('.card-peek-btn');
    if (peekBtn) {
      e.stopPropagation();
      const card = peekBtn.closest('.bi-card, .callout-grid, .doc-card, .gloss-card');
      if (card) card.classList.toggle('peek-open');
      return;
    }

    // 2) Hide Answers (Active Recall) — 1 click reveals BOTH EN & AR together!
    if (state.recall) {
      const rec = e.target.closest('.recall-group');
      if (rec && !e.target.closest('button, input, summary')) {
        rec.classList.toggle('revealed');
        return;
      }
    }

    // 3) Pipeline jump buttons
    const pipeBtn = e.target.closest('[data-jump-mod]');
    if (pipeBtn) {
      goToModule(pipeBtn.dataset.jumpMod);
      return;
    }

    // 4) Expand/Collapse All threats
    const tcBtn = e.target.closest('[data-tc-toggle]');
    if (tcBtn) {
      const open = tcBtn.dataset.tcToggle === 'open';
      document.querySelectorAll(`.tc-card[data-tc-mod="${tcBtn.dataset.mod}"]`).forEach(d => { d.open = open; });
      return;
    }

    // 5) Interactive Org Chart node selection
    const orgNode = e.target.closest('.org-node');
    if (orgNode) {
      const widget = orgNode.closest('.org-widget');
      const cycle = widget.dataset.orgCycle;
      const nodeId = orgNode.dataset.nodeId;
      widget.querySelectorAll('.org-node').forEach(n => n.classList.toggle('selected', n.dataset.nodeId === nodeId));
      const dataNode = ORG_CHARTS[cycle].nodes.find(n => n.id === nodeId);
      if (dataNode) {
        widget.querySelector(`[data-org-inspector="${cycle}"]`).innerHTML = renderOrgInspectorContent(dataNode);
      }
      return;
    }

    // 6) Org Chart SoD filter buttons
    const sodBtn = e.target.closest('.org-filter-btn');
    if (sodBtn) {
      const widget = sodBtn.closest('.org-widget');
      const sod = sodBtn.dataset.sod;
      widget.querySelectorAll('.org-filter-btn').forEach(b => b.classList.toggle('active', b === sodBtn));
      widget.querySelectorAll('.org-node').forEach(n => {
        n.classList.toggle('dimmed', sod !== 'all' && n.dataset.sod !== sod);
      });
      return;
    }

    // 7) Glossary chapter filter
    const glossBtn = e.target.closest('[data-gloss-ch]');
    if (glossBtn) {
      glossBtn.parentElement.querySelectorAll('[data-gloss-ch]').forEach(b => b.classList.toggle('active', b === glossBtn));
      filterGlossary();
      return;
    }

    // 8) Quiz option / retry / filter / reset
    const qOpt = e.target.closest('[data-qopt]');
    if (qOpt) {
      const [qId, optIdx] = qOpt.dataset.qopt.split(':');
      state.quizAnswers[qId] = Number(optIdx);
      saveState();
      renderQuizQuestions();
      return;
    }
    const qRetry = e.target.closest('[data-qretry]');
    if (qRetry) {
      delete state.quizAnswers[qRetry.dataset.qretry];
      saveState();
      renderQuizQuestions();
      return;
    }
    const qFilter = e.target.closest('[data-qfilter]');
    if (qFilter) {
      state.quizFilter = qFilter.dataset.qfilter;
      saveState();
      qFilter.parentElement.querySelectorAll('[data-qfilter]').forEach(b => b.classList.toggle('accent', b === qFilter));
      renderQuizQuestions();
      return;
    }
    if (e.target.closest('#btn-quiz-reset')) {
      state.quizAnswers = {};
      saveState();
      renderQuizQuestions();
    }
  });

  // Org chart keyboard activation
  root.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('org-node')) {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
  });

  // Glossary live filter
  root.addEventListener('input', (e) => {
    if (e.target.id === 'glossary-filter') filterGlossary();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

    if (e.key === 'Escape') {
      helpModal.hidden = true;
      sResults.hidden = true;
      mSearchBar.hidden = true;
      closeOptionsMenu();
      closeDrawer();
      return;
    }
    if (typing) return;

    if (e.key === '/') {
      e.preventDefault();
      if (window.innerWidth < 1024) {
        mSearchBar.hidden = false;
        mSearchInput.focus();
      } else {
        sInput.focus();
      }
    } else if (e.key === 'ArrowRight' && state.view === 'slide') {
      goNext();
    } else if (e.key === 'ArrowLeft' && state.view === 'slide') {
      goPrev();
    } else if (e.key === 'a' || e.key === 'A') {
      state.arabic = !state.arabic;
      applyUIState();
    } else if (e.key === 'r' || e.key === 'R') {
      toggleRecall();
    } else if (e.key === 'v' || e.key === 'V') {
      setViewMode(state.view === 'slide' ? 'scroll' : 'slide');
    } else if (e.key === 'd' || e.key === 'D') {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      applyUIState();
    } else if (e.key === '?') {
      helpModal.hidden = !helpModal.hidden;
    }
  });

  // Touch swipe in Slide Mode (ignoring horizontal scrollers)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnored = false;
  const stage = document.getElementById('main-content');
  stage.addEventListener('touchstart', (e) => {
    if (state.view !== 'slide' || e.touches.length !== 1) return;
    touchIgnored = Boolean(e.target.closest('.svg-scroll, .table-wrap'));
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (state.view !== 'slide' || touchIgnored || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) goNext();
      else goPrev();
    }
  }, { passive: true });

  // Scroll-spy for Full Scroll mode (suppressed during intentional TOC jumps)
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (state.view !== 'scroll' || scrollTicking || Date.now() < scrollSpyBlockedUntil) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const cards = document.querySelectorAll('.module-article');
      let activeId = state.currentMod;
      const offset = 130;
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        if (rect.top <= offset) activeId = Number(card.dataset.modId);
        else break;
      }
      if (activeId !== state.currentMod) {
        state.currentMod = activeId;
        if (!state.visited.includes(activeId)) state.visited.push(activeId);
        updateActiveModuleUI();
        saveState();
      }
      scrollTicking = false;
    });
  }, { passive: true });
}

function filterGlossary() {
  const input = document.getElementById('glossary-filter');
  const activeBtn = document.querySelector('[data-gloss-ch].active');
  const grid = document.getElementById('glossary-grid');
  if (!grid) return;

  const q = normalizeSearch(input ? input.value : '');
  const ch = activeBtn ? activeBtn.dataset.glossCh : 'all';

  const list = GLOSSARY_TERMS.filter(item => {
    if (ch !== 'all' && item.ch !== ch) return false;
    if (!q) return true;
    const hay = normalizeSearch(`${item.term.en} ${item.term.ar} ${item.def.en} ${item.def.ar}`);
    return hay.includes(q);
  });
  grid.innerHTML = renderGlossaryCards(list);
}

function init() {
  renderSidebarTOC();
  renderAllModules();
  buildSearchIndex();
  bindEvents();
  applyUIState();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
