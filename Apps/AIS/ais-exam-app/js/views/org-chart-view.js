/* ==========================================================================
   Org Chart & SoD Lab View — English-First + Optional Arabic Alongside
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let tab = 'chart';
  let activeCycle = 'revenue';
  let selectedNodeId = 'cashier-rev';

  let sodFilter = 'all';
  let sodIdx = 0;
  let sodGuess = null;
  let sodRevealed = false;
  let cardArOverride = null;
  let orgDetailArOverride = null;

  let currentContainer = null;
  let currentCtx = null;

  function showArabicForCard() {
    if (cardArOverride !== null) return cardArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function showArabicForOrgDetail() {
    if (orgDetailArOverride !== null) return orgDetailArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    if (opts && opts.translationRefresh) {
      cardArOverride = null;
      orgDetailArOverride = null;
    }
    document.getElementById('main-content').classList.add('wide');
    draw();
  }

  function unmount() {
    const mc = document.getElementById('main-content');
    if (mc) mc.classList.remove('wide');
  }

  function getAncestorIds(nodes, nodeId) {
    const map = new Map(nodes.map((n) => [n.id, n]));
    const path = new Set();
    let curr = map.get(nodeId);
    while (curr) {
      path.add(curr.id);
      curr = curr.parentId ? map.get(curr.parentId) : null;
    }
    return path;
  }

  function renderDesktopNode(node, childrenMap, pathSet, esc) {
    const kids = childrenMap.get(node.id) || [];
    const isSel = node.id === selectedNodeId;
    const onPath = pathSet.has(node.id);
    const cls = `org-node-btn ${isSel ? 'is-selected' : onPath ? 'on-path' : ''}`;

    return `
      <div class="org-branch-item">
        <button class="${cls}" data-org-node="${node.id}" aria-pressed="${isSel}">
          ${esc(node.label)}
        </button>
        ${
          kids.length > 0
            ? `<div class="org-branch-list">
                 ${kids.map((k) => renderDesktopNode(k, childrenMap, pathSet, esc)).join('')}
               </div>`
            : ''
        }
      </div>
    `;
  }

  function renderMobileNode(node, childrenMap, pathSet, esc) {
    const kids = childrenMap.get(node.id) || [];
    const isSel = node.id === selectedNodeId;
    const onPath = pathSet.has(node.id);
    const rowCls = `org-mobile-row ${isSel ? 'is-selected' : onPath ? 'on-path' : ''}`;

    return `
      <div class="org-mobile-item">
        <button class="${rowCls}" data-org-node="${node.id}" aria-pressed="${isSel}">
          <span>${esc(node.label)}</span>
          <span class="badge ${isSel ? 'badge-warning' : 'badge-neutral'} text-xs">${esc(node.roleType)}</span>
        </button>
        ${
          kids.length > 0
            ? `<div class="org-mobile-children">
                 ${kids.map((k) => renderMobileNode(k, childrenMap, pathSet, esc)).join('')}
               </div>`
            : ''
        }
      </div>
    `;
  }

  function draw() {
    if (!currentContainer || !currentCtx) return;
    const { data, app } = currentCtx;
    const esc = window.AIS.mdRenderer.escapeHtml;

    currentContainer.innerHTML = `
      ${app.renderLabsSubnav('org')}

      <div class="section-header">
        <div>
          <h2 style="margin:0;">Org Charts & SoD</h2>
          <p>Tap any department to see its duties and who it must be separated from.</p>
        </div>
        <div class="segmented" role="tablist">
          <button class="segmented-btn" data-org-tab="chart" role="tab" aria-selected="${tab === 'chart'}">Org Charts</button>
          <button class="segmented-btn" data-org-tab="sod" role="tab" aria-selected="${tab === 'sod'}">SoD Quiz (${data.orgCharts.sodScenarios.length})</button>
        </div>
      </div>

      ${tab === 'chart' ? renderOrgExplorer(data.orgCharts, esc) : renderSodQuiz(data.orgCharts.sodScenarios, esc)}
    `;

    bindEvents(data.orgCharts);
    app.bindSlideRefPills(currentContainer);
  }

  function renderOrgExplorer(orgData, esc) {
    const cycle = orgData.cycles[activeCycle];
    if (!cycle) return '';
    const nodes = cycle.nodes || [];
    if (!nodes.some((n) => n.id === selectedNodeId)) {
      selectedNodeId = activeCycle === 'revenue' ? 'cashier-rev' : 'ap';
    }

    const childrenMap = new Map();
    nodes.forEach((n) => {
      if (n.parentId) {
        if (!childrenMap.has(n.parentId)) childrenMap.set(n.parentId, []);
        childrenMap.get(n.parentId).push(n);
      }
    });

    const root = nodes.find((n) => n.id === cycle.rootId) || nodes[0];
    const selected = nodes.find((n) => n.id === selectedNodeId) || root;
    const pathSet = getAncestorIds(nodes, selected.id);
    const { arInline } = window.AIS.i18n;
    const showAr = showArabicForOrgDetail() && Boolean(selected._ar);
    const ar = selected._ar || {};

    return `
      <div class="filter-bar justify-between">
        <div class="segmented" role="group" aria-label="Select Accounting Cycle">
          <button class="segmented-btn" data-org-cycle="revenue" aria-pressed="${activeCycle === 'revenue'}">Ch. 12 Revenue Chart (12-10)</button>
          <button class="segmented-btn" data-org-cycle="expenditure" aria-pressed="${activeCycle === 'expenditure'}">Ch. 13 Expenditure Chart (13-55)</button>
        </div>
        <button class="slide-pill" data-slide-ref="${esc(cycle.slideRef)}">Slides ${esc(cycle.slideRef)} ↗</button>
      </div>

      <section class="card mb-4">
        <div class="text-xs text-muted mb-2">Click any unit below to highlight its reporting chain and inspect Custody / Recording / Authorization duties:</div>

        <div class="org-tree-desktop" role="tree" aria-label="${esc(cycle.title)}">
          <div class="org-tree-inner">
            <button class="org-node-btn ${root.id === selectedNodeId ? 'is-selected' : 'on-path'}" data-org-node="${root.id}">
              ${esc(root.label)}
            </button>
            <div class="org-branch-list">
              ${(childrenMap.get(root.id) || []).map((k) => renderDesktopNode(k, childrenMap, pathSet, esc)).join('')}
            </div>
          </div>
        </div>

        <div class="org-tree-mobile" role="tree" aria-label="${esc(cycle.title)}">
          ${renderMobileNode(root, childrenMap, pathSet, esc)}
        </div>
      </section>

      <section class="card" aria-live="polite" style="border-left: 4px solid var(--color-accent);">
        <div class="flex flex-wrap justify-between items-center gap-2 mb-3">
          <div>
            <div class="text-xs text-muted mono">${esc(selected.branch)}</div>
            <h3 style="margin:2px 0 0;">
              ${esc(selected.label)}
              ${showAr && ar.label ? `<span class="ar-trans-meta" dir="rtl" lang="ar">(${esc(ar.label)})</span>` : ''}
            </h3>
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            ${
              selected._ar
                ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="org-detail-ar" aria-pressed="${showAr}" style="min-height:32px;padding:0 10px;">
                     ${showAr ? 'عربي ✓' : '+ عربي'}
                   </button>`
                : ''
            }
            <span class="badge badge-purple">${esc(selected.roleType)}</span>
            <span class="badge badge-ch12">${esc(selected.custodyType)}</span>
            <button class="slide-pill" data-slide-ref="${esc(selected.slideRef)}">Slide ${esc(selected.slideRef)} ↗</button>
          </div>
        </div>

        <div class="matcher-grid">
          <div class="card-subtle">
            <h4 class="mb-2">Key Duties & Responsibilities</h4>
            <ul style="margin:0;padding-left:1.2rem;font-size:var(--fs-sm);display:flex;flex-direction:column;gap:8px;">
              ${selected.duties
                .map((d, i) => `<li>${esc(d)}${arInline(ar.duties && ar.duties[i], showAr)}</li>`)
                .join('')}
            </ul>
            ${
              selected.documents && selected.documents.length
                ? `<div class="mt-3"><span class="text-xs text-strong">Key Documents:</span> <div class="flex flex-wrap gap-1 mt-2">${selected.documents
                    .map((doc, i) => `<span class="badge badge-neutral">${esc(doc)}${showAr && ar.documents && ar.documents[i] ? ` · ${esc(ar.documents[i])}` : ''}</span>`)
                    .join('')}</div></div>`
                : ''
            }
          </div>

          <div class="card-subtle" style="border-color: var(--color-incorrect-border);">
            <h4 class="mb-2" style="color:var(--color-incorrect);">Segregation of Duties — Must Separate From</h4>
            ${
              selected.segregateFrom && selected.segregateFrom.length
                ? `<ul style="margin:0;padding-left:1.2rem;font-size:var(--fs-sm);display:flex;flex-direction:column;gap:8px;">
                     ${selected.segregateFrom
                       .map((s, i) => `<li>${esc(s)}${arInline(ar.segregateFrom && ar.segregateFrom[i], showAr)}</li>`)
                       .join('')}
                   </ul>`
                : `<p class="text-sm text-muted" style="margin:0;">Executive governance node — ensures clean separation among reporting branches beneath it.</p>`
            }
          </div>
        </div>
      </section>
    `;
  }

  function getFilteredScenarios(allScenarios) {
    if (sodFilter === 'all') return allScenarios;
    return allScenarios.filter((s) => s.cycle === sodFilter);
  }

  function renderSodQuiz(allScenarios, esc) {
    const list = getFilteredScenarios(allScenarios);
    if (sodIdx >= list.length) sodIdx = 0;
    const sc = list[sodIdx];
    if (!sc) return '';

    const { arInline, arBlock } = window.AIS.i18n;
    const showAr = showArabicForCard() && Boolean(sc._ar);
    const ar = sc._ar || {};
    const isRight = sodGuess !== null && sodGuess === sc.isViolation;

    return `
      <div class="filter-bar justify-between">
        <div class="segmented" role="group" aria-label="Filter SoD Scenarios">
          <button class="segmented-btn" data-sod-filter="all" aria-pressed="${sodFilter === 'all'}">All (${allScenarios.length})</button>
          <button class="segmented-btn" data-sod-filter="revenue" aria-pressed="${sodFilter === 'revenue'}">Ch. 12 Revenue</button>
          <button class="segmented-btn" data-sod-filter="expenditure" aria-pressed="${sodFilter === 'expenditure'}">Ch. 13 Expenditure</button>
        </div>
        <span class="text-xs text-muted">Scenario <strong>${sodIdx + 1}</strong> of <strong>${list.length}</strong> · <kbd>Space</kbd> reveals</span>
      </div>

      <article class="question-card">
        <div class="question-meta">
          <div class="flex flex-wrap gap-2">
            <span class="badge ${sc.cycle === 'revenue' ? 'badge-ch12' : 'badge-ch13'}">${sc.cycle === 'revenue' ? 'Ch. 12 Revenue' : 'Ch. 13 Expenditure'}</span>
            <span class="badge badge-purple">SoD Audit Case</span>
          </div>
          <div class="flex gap-2 items-center">
            ${
              sc._ar
                ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="sod-card-ar" aria-pressed="${showAr}" style="padding:0 10px;">
                     ${showAr ? 'عربي ✓' : '+ عربي'}
                   </button>`
                : ''
            }
            <button class="slide-pill" data-slide-ref="${esc(sc.slideRef)}">Slide ${esc(sc.slideRef)} ↗</button>
          </div>
        </div>

        <h3 class="mb-2">
          ${esc(sc.title)}
          ${arInline(ar.title, showAr)}
        </h3>
        <div class="scenario-box">
          ${esc(sc.scenario)}
          ${arBlock(ar.scenario, showAr, 'subtle')}
        </div>

        <div class="flex flex-wrap gap-2 mb-3">
          <button
            class="btn ${sodRevealed && sc.isViolation ? 'btn-danger' : sodGuess === true ? 'btn-navy' : 'btn-secondary'} btn-lg"
            data-sod-guess="true"
            style="flex: 1 1 200px;"
          >
            ⚠ Segregation Violation
          </button>
          <button
            class="btn ${sodRevealed && !sc.isViolation ? 'btn-primary' : sodGuess === false ? 'btn-navy' : 'btn-secondary'} btn-lg"
            data-sod-guess="false"
            style="flex: 1 1 200px;"
          >
            ✓ Proper Controls (No Violation)
          </button>
        </div>

        <button class="btn btn-reveal w-full" id="btn-sod-reveal" aria-expanded="${sodRevealed}">
          ${sodRevealed ? 'Hide Answer' : 'Show Answer'}
        </button>

        <div aria-live="polite">
          ${
            sodRevealed
              ? `<div class="reveal-panel">
                  <div class="reveal-header ${sodGuess !== null && !isRight ? 'result-wrong' : ''}">
                    <strong>
                      ${
                        sodGuess !== null
                          ? isRight
                            ? '✓ Correct Diagnosis!'
                            : '✕ Not Quite — See Audit Ruling'
                          : sc.isViolation
                          ? '⚠ Segregation of Duties VIOLATION'
                          : '✓ Proper Segregation (No Violation)'
                      }
                    </strong>
                    <button class="slide-pill" data-slide-ref="${esc(sc.slideRef)}">Slide ${esc(sc.slideRef)} ↗</button>
                  </div>
                  <div class="reveal-body">
                    <div class="reveal-answer-box">
                      Verdict: ${sc.isViolation ? 'SoD Violation Detected' : 'Controls Properly Segregated (No Violation)'}
                    </div>
                    ${
                      sc.conflictingUnits && sc.conflictingUnits.length
                        ? `<div class="flex flex-wrap gap-2 items-center">
                             <span class="text-xs text-strong">Conflicting Duties:</span>
                             ${sc.conflictingUnits
                               .map((u, i) => `<span class="badge badge-incorrect">${esc(u)}${showAr && ar.conflictingUnits && ar.conflictingUnits[i] ? ` · ${esc(ar.conflictingUnits[i])}` : ''}</span>`)
                               .join('')}
                           </div>`
                        : ''
                    }
                    <div class="text-sm">
                      <strong>Risk / Assessment:</strong> ${esc(sc.risk)}
                      ${arInline(ar.risk, showAr)}
                    </div>
                    <div class="study-tip-callout">
                      <span>🛠</span>
                      <div style="flex:1;">
                        <strong>Recommended Fix / Control:</strong> ${esc(sc.fix)}
                        ${arInline(ar.fix, showAr)}
                      </div>
                    </div>
                  </div>
                </div>`
              : ''
          }
        </div>

        <div class="flex justify-between gap-2 mt-4">
          <button class="btn btn-secondary" id="sod-prev" ${sodIdx === 0 ? 'disabled' : ''}>← Previous Case</button>
          <button class="btn btn-navy" id="sod-next">${sodIdx < list.length - 1 ? 'Next Case →' : 'Restart Cases ↺'}</button>
        </div>
      </article>
    `;
  }

  function bindEvents(orgData) {
    currentCtx.app.bindLabsSubnav(currentContainer);

    currentContainer.querySelectorAll('[data-org-tab]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.getAttribute('data-org-tab'); draw(); });
    });

    currentContainer.querySelectorAll('[data-org-cycle]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCycle = b.getAttribute('data-org-cycle');
        selectedNodeId = activeCycle === 'revenue' ? 'cashier-rev' : 'ap';
        draw();
      });
    });

    currentContainer.querySelectorAll('[data-org-node]').forEach((b) => {
      b.addEventListener('click', () => { selectedNodeId = b.getAttribute('data-org-node'); draw(); });
    });

    currentContainer.querySelectorAll('[data-sod-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        sodFilter = b.getAttribute('data-sod-filter');
        sodIdx = 0;
        sodGuess = null;
        sodRevealed = false;
        cardArOverride = null;
        draw();
      });
    });

    const orgArBtn = currentContainer.querySelector('#org-detail-ar');
    if (orgArBtn) orgArBtn.addEventListener('click', () => { orgDetailArOverride = !showArabicForOrgDetail(); draw(); });

    const arBtn = currentContainer.querySelector('#sod-card-ar');
    if (arBtn) arBtn.addEventListener('click', () => { cardArOverride = !showArabicForCard(); draw(); });

    currentContainer.querySelectorAll('[data-sod-guess]').forEach((b) => {
      b.addEventListener('click', () => {
        sodGuess = b.getAttribute('data-sod-guess') === 'true';
        sodRevealed = true;
        draw();
      });
    });

    const revBtn = currentContainer.querySelector('#btn-sod-reveal');
    if (revBtn) revBtn.addEventListener('click', () => { sodRevealed = !sodRevealed; draw(); });

    const list = getFilteredScenarios(orgData.sodScenarios);
    const prevBtn = currentContainer.querySelector('#sod-prev');
    const nextBtn = currentContainer.querySelector('#sod-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (sodIdx > 0) { sodIdx--; sodGuess = null; sodRevealed = false; cardArOverride = null; draw(); }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        sodIdx = sodIdx < list.length - 1 ? sodIdx + 1 : 0;
        sodGuess = null;
        sodRevealed = false;
        cardArOverride = null;
        draw();
      });
    }
  }

  function handleKey(key) {
    if (tab !== 'sod') return false;
    const list = getFilteredScenarios(currentCtx.data.orgCharts.sodScenarios);
    if (!list.length) return false;
    if (key === ' ') { sodRevealed = !sodRevealed; draw(); return true; }
    if (key === 'ArrowRight') {
      sodIdx = sodIdx < list.length - 1 ? sodIdx + 1 : 0;
      sodGuess = null;
      sodRevealed = false;
      cardArOverride = null;
      draw();
      return true;
    }
    if (key === 'ArrowLeft' && sodIdx > 0) {
      sodIdx--;
      sodGuess = null;
      sodRevealed = false;
      cardArOverride = null;
      draw();
      return true;
    }
    return false;
  }

  window.AIS.views.org = {
    title: 'Org Chart & SoD Lab',
    render,
    unmount,
    handleKey
  };
})();
