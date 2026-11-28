/* ==========================================================================
   Flashcards View — English-First 1-Click Flip + Optional Arabic Alongside
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  let chapterFilter = 'all';
  let categoryFilter = 'all';
  let statusFilter = 'all';
  let deckIds = [];
  let idx = 0;
  let flipped = false;
  let cardArOverride = null;
  let currentContainer = null;
  let currentCtx = null;

  function showArabicForCard() {
    if (cardArOverride !== null) return cardArOverride;
    return window.AIS.i18n.isArabicOn();
  }

  function rebuildDeck(ctx, keepIndex) {
    const fcStatus = window.AIS.state.get().flashcardStatus || {};
    const matched = ctx.data.flashcards.filter((c) => {
      if (chapterFilter !== 'all' && String(c.chapter) !== chapterFilter) return false;
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      const st = fcStatus[c.id] || 'learning';
      if (statusFilter === 'learning' && st === 'known') return false;
      if (statusFilter === 'known' && st !== 'known') return false;
      return true;
    });
    deckIds = matched.map((c) => c.id);
    if (!keepIndex || idx >= deckIds.length) idx = 0;
    flipped = false;
    cardArOverride = null;
  }

  function currentCard() {
    if (!currentCtx || !deckIds.length) return null;
    return currentCtx.data.flashcards.find((c) => c.id === deckIds[idx]) || null;
  }

  function render(container, ctx, opts) {
    currentContainer = container;
    currentCtx = ctx;
    if (opts && opts.translationRefresh && deckIds.length > 0) {
      cardArOverride = null;
      draw();
      return;
    }
    rebuildDeck(ctx, false);
    draw();
  }

  function draw() {
    if (!currentContainer || !currentCtx) return;
    const { data, app } = currentCtx;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const { arInline, arBlock } = window.AIS.i18n;
    const fcStatus = window.AIS.state.get().flashcardStatus || {};
    const categories = Array.from(new Set(data.flashcards.map((c) => c.category)));
    const knownCount = data.flashcards.filter((c) => fcStatus[c.id] === 'known').length;
    const card = currentCard();
    const showAr = card ? showArabicForCard() && Boolean(card._ar) : false;
    const ar = (card && card._ar) || {};

    currentContainer.innerHTML = `
      ${app.renderLabsSubnav('flashcards')}

      <div class="section-header">
        <div>
          <h2 style="margin:0;">Flashcards</h2>
          <p>Tap any card to flip it and mark what you know.</p>
        </div>
        <span class="badge badge-correct mono">${knownCount} / ${data.flashcards.length} Known</span>
      </div>

      <div class="filter-bar">
        <select class="filter-select" id="fc-ch" aria-label="Filter Flashcards by Chapter">
          <option value="all" ${chapterFilter === 'all' ? 'selected' : ''}>All Chapters</option>
          <option value="12" ${chapterFilter === '12' ? 'selected' : ''}>Ch. 12 Revenue</option>
          <option value="13" ${chapterFilter === '13' ? 'selected' : ''}>Ch. 13 Expenditure</option>
        </select>

        <select class="filter-select" id="fc-cat" aria-label="Filter Flashcards by Category">
          <option value="all" ${categoryFilter === 'all' ? 'selected' : ''}>All Categories</option>
          ${categories.map((cat) => `<option value="${esc(cat)}" ${categoryFilter === cat ? 'selected' : ''}>${esc(cat)}</option>`).join('')}
        </select>

        <select class="filter-select" id="fc-status" aria-label="Filter Flashcards by Mastery">
          <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All Cards</option>
          <option value="learning" ${statusFilter === 'learning' ? 'selected' : ''}>Still Learning</option>
          <option value="known" ${statusFilter === 'known' ? 'selected' : ''}>Known Only</option>
        </select>

        <button class="btn btn-secondary btn-sm" id="fc-shuffle" ${deckIds.length <= 1 ? 'disabled' : ''}>Shuffle</button>
      </div>

      ${
        !card
          ? `<div class="card empty-state">
               <h3>Deck Complete!</h3>
               <p class="mb-4">Every card in this filter is mastered — switch back to "All Cards" to review again.</p>
               <button class="btn btn-primary" id="fc-show-all">Show All Cards</button>
             </div>`
          : `
            <div class="flex justify-between items-center text-xs text-muted mb-2">
              <span>Card <strong class="text-strong">${idx + 1}</strong> of <strong>${deckIds.length}</strong></span>
              <div class="flex gap-2 items-center">
                ${
                  card._ar
                    ? `<button class="icon-btn ${showAr ? 'ar-active' : ''}" id="fc-card-ar" aria-pressed="${showAr}" style="min-height:30px;padding:0 10px;">
                         ${showAr ? 'عربي ✓' : '+ عربي'}
                       </button>`
                    : ''
                }
                <span><kbd>Space</kbd> flips · <kbd>T</kbd> Arabic</span>
              </div>
            </div>
            <div class="progress-track mb-2" style="height:6px;">
              <div class="progress-fill" style="width:${Math.round(((idx + 1) / deckIds.length) * 100)}%;"></div>
            </div>

            <div class="flashcard-stage" id="fc-stage">
              <div
                class="flashcard-inner ${flipped ? 'flipped' : ''}"
                id="fc-card"
                role="button"
                tabindex="0"
                aria-pressed="${flipped}"
                aria-label="Flashcard: ${esc(card.front)}. Press Space or click to flip."
              >
                <div class="flashcard-face flashcard-front">
                  <div class="flex justify-between items-center gap-2">
                    <div class="flex gap-2">
                      <span class="badge ${card.chapter === 12 ? 'badge-ch12' : 'badge-ch13'}">Ch. ${card.chapter}</span>
                      <span class="badge badge-purple">${esc(card.category)}</span>
                    </div>
                    <span class="badge ${fcStatus[card.id] === 'known' ? 'badge-correct' : 'badge-neutral'}">
                      ${fcStatus[card.id] === 'known' ? '✓ Known' : 'Learning'}
                    </span>
                  </div>
                  <div class="flashcard-front-term">
                    ${esc(card.front)}
                    ${showAr && ar.front ? `<div class="ar-trans" dir="rtl" lang="ar" style="text-align:center;font-size:0.78em;margin-top:10px;">${esc(ar.front)}</div>` : ''}
                  </div>
                  <div class="text-center text-xs text-muted">Tap anywhere on card to flip ↻</div>
                </div>

                <div class="flashcard-face flashcard-back">
                  <div class="flex justify-between items-center gap-2">
                    <strong class="text-sm" style="color:var(--color-accent);">${esc(card.front)}</strong>
                    <button class="slide-pill" data-slide-ref="${esc(card.slideRef)}">Slide ${esc(card.slideRef)} ↗</button>
                  </div>
                  <div class="flashcard-back-body">
                    <p style="margin-bottom: var(--space-2);">${esc(card.back)}</p>
                    ${arBlock(ar.back, showAr, 'subtle')}
                    ${
                      card.example
                        ? `<div class="study-tip-callout mt-3"><span>💡</span><div style="flex:1;"><strong>Exam Context:</strong> ${esc(card.example)}${arInline(ar.example, showAr)}</div></div>`
                        : ''
                    }
                  </div>
                  <div class="text-center text-xs text-muted">Tap card to flip back ↺</div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 justify-between items-center mt-4">
              <button class="btn btn-secondary" id="fc-prev" ${idx === 0 ? 'disabled' : ''}>← Prev</button>
              <div class="flex gap-2" style="flex:1;justify-content:center;">
                <button class="btn btn-secondary btn-lg" id="fc-mark-learning" style="flex:1;max-width:190px;border-color:var(--color-warning-border);color:var(--color-warning);">
                  ↻ Still Learning
                </button>
                <button class="btn btn-primary btn-lg" id="fc-mark-known" style="flex:1;max-width:190px;background:var(--color-correct);border-color:var(--color-correct);color:#fff;">
                  ✓ Know It
                </button>
              </div>
              <button class="btn btn-navy" id="fc-next">Next →</button>
            </div>
          `
      }
    `;

    bindEvents(card);
    app.bindSlideRefPills(currentContainer);
  }

  function bindEvents(card) {
    currentCtx.app.bindLabsSubnav(currentContainer);

    currentContainer.querySelector('#fc-ch').addEventListener('change', (e) => { chapterFilter = e.target.value; rebuildDeck(currentCtx, false); draw(); });
    currentContainer.querySelector('#fc-cat').addEventListener('change', (e) => { categoryFilter = e.target.value; rebuildDeck(currentCtx, false); draw(); });
    currentContainer.querySelector('#fc-status').addEventListener('change', (e) => { statusFilter = e.target.value; rebuildDeck(currentCtx, false); draw(); });

    currentContainer.querySelector('#fc-shuffle').addEventListener('click', () => {
      if (deckIds.length <= 1) return;
      deckIds = window.AIS.examEngine.shuffle(deckIds);
      idx = 0;
      flipped = false;
      cardArOverride = null;
      draw();
      currentCtx.app.toast('Flashcards shuffled');
    });

    const showAllBtn = currentContainer.querySelector('#fc-show-all');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => { statusFilter = 'all'; rebuildDeck(currentCtx, false); draw(); });
      return;
    }

    if (!card) return;

    const arBtn = currentContainer.querySelector('#fc-card-ar');
    if (arBtn) arBtn.addEventListener('click', () => { cardArOverride = !showArabicForCard(); draw(); });

    const cardEl = currentContainer.querySelector('#fc-card');
    const flipCard = () => {
      flipped = !flipped;
      cardEl.classList.toggle('flipped', flipped);
      cardEl.setAttribute('aria-pressed', String(flipped));
    };
    cardEl.addEventListener('click', (e) => {
      if (e.target.closest('.slide-pill')) return;
      flipCard();
    });
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        flipCard();
      }
    });

    let sx = 0;
    let sy = 0;
    cardEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    cardEl.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) nextCard();
        else prevCard();
      }
    }, { passive: true });

    currentContainer.querySelector('#fc-prev').addEventListener('click', prevCard);
    currentContainer.querySelector('#fc-next').addEventListener('click', nextCard);

    currentContainer.querySelector('#fc-mark-learning').addEventListener('click', () => {
      window.AIS.state.setFlashcardStatus(card.id, 'learning');
      currentCtx.app.toast('Kept in Still Learning');
      nextCard();
    });

    currentContainer.querySelector('#fc-mark-known').addEventListener('click', () => {
      window.AIS.state.setFlashcardStatus(card.id, 'known');
      currentCtx.app.toast('Marked Known!');
      if (statusFilter === 'learning') {
        rebuildDeck(currentCtx, true);
        draw();
      } else {
        nextCard();
      }
    });
  }

  function prevCard() {
    if (idx > 0) { idx--; flipped = false; cardArOverride = null; draw(); }
  }

  function nextCard() {
    if (!deckIds.length) return;
    idx = idx < deckIds.length - 1 ? idx + 1 : 0;
    flipped = false;
    cardArOverride = null;
    draw();
  }

  function handleKey(key) {
    if (!deckIds.length) return false;
    if (key === ' ') {
      flipped = !flipped;
      const cardEl = currentContainer && currentContainer.querySelector('#fc-card');
      if (cardEl) {
        cardEl.classList.toggle('flipped', flipped);
        cardEl.setAttribute('aria-pressed', String(flipped));
      } else {
        draw();
      }
      return true;
    }
    if (key === 'ArrowRight') { nextCard(); return true; }
    if (key === 'ArrowLeft') { prevCard(); return true; }
    return false;
  }

  window.AIS.views.flashcards = {
    title: 'Flashcards',
    render,
    handleKey
  };
})();
