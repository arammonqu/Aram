/* ==========================================================================
   Study Reference & Cheat Sheets View — English Primary + Side-by-Side Arabic
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let activeDoc = 'ch12';
  let searchQuery = '';
  let pendingAnchor = null;
  let localArOverride = null;
  let currentContainer = null;
  let currentCtx = null;

  const DOC_META = [
    { key: 'ch12', label: 'Ch. 12 Revenue' },
    { key: 'ch13', label: 'Ch. 13 Expenditure' },
    { key: 'comparison', label: 'Ch. 12 vs. Ch. 13' }
  ];

  function showArabicNotes() {
    if (localArOverride !== null) return localArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function openAt(docKey, headingId) {
    if (['ch12', 'ch13', 'comparison'].includes(docKey)) activeDoc = docKey;
    pendingAnchor = headingId || null;
    searchQuery = '';
  }

  function filterMarkdownByQuery(md, query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return { md, matchCount: 0, filtered: false, matchedIndices: [] };

    const sections = window.AIS.mdRenderer.splitSections(md);
    const matchedIndices = [];
    const matched = [];
    sections.forEach((s, idx) => {
      if (s.lines.join('\n').toLowerCase().includes(q)) {
        matchedIndices.push(idx);
        matched.push(s);
      }
    });
    if (matched.length === 0) {
      return { md: '', matchCount: 0, filtered: true, matchedIndices: [] };
    }
    const combined = matched.map((s) => s.lines.join('\n')).join('\n\n---\n\n');
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const hits = (combined.match(regex) || []).length;
    return { md: combined, matchCount: hits, filtered: true, matchedIndices };
  }

  function extractSectionsByIndices(md, indices) {
    if (!indices || !indices.length) return '';
    const sections = window.AIS.mdRenderer.splitSections(md);
    const picked = indices.map((i) => sections[i]).filter(Boolean);
    return picked.map((s) => s.lines.join('\n')).join('\n\n---\n\n');
  }

  function countHitsInDoc(md, query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return 0;
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    return (String(md || '').match(regex) || []).length;
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    if (opts && opts.translationRefresh) {
      localArOverride = null;
    }
    draw();
  }

  function unmount() {
    const mc = document.getElementById('main-content');
    if (mc) mc.classList.remove('wide');
  }

  function draw() {
    if (!currentContainer || !currentCtx) return;
    const { data } = currentCtx;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const showAr = showArabicNotes() && Boolean(data.contentAr && data.contentAr[activeDoc]);

    const mc = document.getElementById('main-content');
    if (mc) mc.classList.toggle('wide', showAr);

    const rawEn = data.content[activeDoc] || '';
    const rawAr = (data.contentAr && data.contentAr[activeDoc]) || '';
    const searchEn = filterMarkdownByQuery(rawEn, searchQuery);
    const searchAr = showAr ? filterMarkdownByQuery(rawAr, searchQuery) : { md: '', filtered: false, matchedIndices: [] };

    // Sync matched section indices across languages so EN search still shows matching AR sections (and vice versa)
    let displayEnMd = searchEn.md;
    let displayArMd = showAr ? searchAr.md : '';
    if (showAr && searchEn.filtered) {
      const unionIndices = Array.from(new Set([...searchEn.matchedIndices, ...searchAr.matchedIndices])).sort((a, b) => a - b);
      if (unionIndices.length > 0) {
        displayEnMd = extractSectionsByIndices(rawEn, unionIndices);
        displayArMd = extractSectionsByIndices(rawAr, unionIndices);
      }
    }

    const renderedEn = window.AIS.mdRenderer.render(displayEnMd, { highlightQuery: searchQuery });
    const renderedArHtml = showAr
      ? window.AIS.mdRenderer.render(displayArMd, { highlightQuery: searchQuery, idPrefix: 'ar-' }).html
      : '';

    const crossHits =
      searchQuery.trim().length >= 2
        ? DOC_META.map((d) => ({
            ...d,
            hits: countHitsInDoc(data.content[d.key], searchQuery) + (showAr ? countHitsInDoc(data.contentAr[d.key], searchQuery) : 0)
          }))
        : [];

    const queryHasArabic = /[\u0600-\u06FF]/.test(searchQuery);

    currentContainer.innerHTML = `
      <div class="section-header">
        <div>
          <h2 style="margin:0;">Study Notes</h2>
          <p>Complete chapter summaries with optional side-by-side Arabic translation.</p>
        </div>
        <button class="btn ${showAr ? 'btn-primary' : 'btn-secondary'} btn-sm" id="ref-toggle-ar" aria-pressed="${showAr}">
          ${showAr ? 'Arabic Side-by-Side: ON ✓' : '+ Arabic Side-by-Side (عربي)'}
        </button>
      </div>

      <div class="card card-compact mb-4">
        <div class="segmented w-full mb-3" role="tablist" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));">
          ${DOC_META.map(
            (d) => `
            <button class="segmented-btn" data-ref-doc="${d.key}" role="tab" aria-selected="${activeDoc === d.key}" style="white-space:normal;line-height:1.25;">
              ${esc(d.label)}
            </button>
          `
          ).join('')}
        </div>

        <div class="flex gap-2 items-center">
          <input
            type="search"
            class="text-input"
            id="ref-search-input"
            value="${esc(searchQuery)}"
            placeholder="Search notes (e.g., ERS, Bill of Lading, Positive Pay, 12-34)…"
            aria-label="Search study notes"
          />
          ${
            searchQuery
              ? `<button class="btn btn-secondary btn-sm" id="ref-search-clear">Clear</button>`
              : ''
          }
        </div>

        ${
          crossHits.length > 0
            ? `<div class="flex flex-wrap gap-2 mt-3 items-center text-xs">
                 <span class="text-muted">Matches:</span>
                 ${crossHits
                   .map(
                     (h) => `
                   <button class="badge ${h.key === activeDoc ? 'badge-ch12' : 'badge-neutral'}" data-ref-doc="${h.key}">
                     ${esc(h.label)}: <strong>${h.hits}</strong>
                   </button>
                 `
                   )
                   .join('')}
               </div>`
            : ''
        }
      </div>

      ${
        !searchEn.filtered && renderedEn.toc.length > 1
          ? `<details class="collapsible-panel mb-4">
               <summary>
                 <span>Jump to Section (${renderedEn.toc.filter((h) => h.level === 2).length} topics)</span>
                 <span aria-hidden="true">▾</span>
               </summary>
               <div class="collapsible-body">
                 <div class="flex flex-wrap gap-2">
                   ${renderedEn.toc
                     .filter((h) => h.level === 2)
                     .map((h) => `<button class="btn btn-secondary btn-sm" data-toc-jump="${esc(h.id)}" style="white-space:normal;text-align:left;">${esc(h.text)}</button>`)
                     .join('')}
                 </div>
               </div>
             </details>`
          : ''
      }

      <div class="notes-bilingual-grid ${showAr ? 'split-active' : ''}">
        <article class="card md-content" id="ref-article">
          ${
            searchEn.filtered && !renderedEn.html
              ? `<div class="empty-state">
                   <h3>No matches in ${esc(DOC_META.find((d) => d.key === activeDoc).label)}</h3>
                   <p class="mb-3">${queryHasArabic && !showAr ? 'You searched in Arabic while Arabic notes are hidden.' : 'Try another keyword or switch guides above.'}</p>
                   ${queryHasArabic && !showAr ? '<button class="btn btn-primary btn-sm" id="ref-enable-ar-search">Show Arabic Notes & Search (+ عربي)</button>' : ''}
                 </div>`
              : renderedEn.html
          }
        </article>

        ${
          showAr
            ? `<article class="card md-content" id="ref-article-ar" dir="rtl" lang="ar" style="border-top: 3px solid var(--color-accent);">
                 <div class="text-xs text-strong mb-2" style="color:var(--color-accent);">الترجمة العربية للملخص</div>
                 ${
                   renderedArHtml ||
                   `<div class="empty-state"><p>لا توجد نتائج مطابقة لهذا البحث في النص العربي.</p></div>`
                 }
               </article>`
            : ''
        }
      </div>
    `;

    bindEvents();

    if (pendingAnchor) {
      const target = document.getElementById(pendingAnchor);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      }
      pendingAnchor = null;
    }
  }

  function bindEvents() {
    currentContainer.querySelector('#ref-toggle-ar').addEventListener('click', () => {
      localArOverride = !showArabicNotes();
      draw();
    });

    currentContainer.querySelectorAll('[data-ref-doc]').forEach((b) => {
      b.addEventListener('click', () => { activeDoc = b.getAttribute('data-ref-doc'); draw(); });
    });

    const input = currentContainer.querySelector('#ref-search-input');
    input.addEventListener('input', () => {
      const pos = input.selectionStart;
      searchQuery = input.value;
      draw();
      const refreshed = currentContainer.querySelector('#ref-search-input');
      if (refreshed) {
        refreshed.focus();
        try { refreshed.setSelectionRange(pos, pos); } catch (_) {}
      }
    });

    const clearBtn = currentContainer.querySelector('#ref-search-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => { searchQuery = ''; draw(); });

    const enableArSearch = currentContainer.querySelector('#ref-enable-ar-search');
    if (enableArSearch) {
      enableArSearch.addEventListener('click', () => {
        localArOverride = true;
        draw();
      });
    }

    currentContainer.querySelectorAll('[data-toc-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        const el = document.getElementById(b.getAttribute('data-toc-jump'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  window.AIS.views.reference = {
    title: 'Study Notes',
    render,
    unmount,
    openAt
  };
})();
