/* ==========================================================================
   js/math-bidi.js — Safe KaTeX Renderer + Strict BiDi & Always-LTR Isolation
   - Never uses blind DOM auto-render.
   - Splits inline $...$ safely into <bdi class="math-inline" dir="ltr">.
   - Escapes all prose via text nodes (zero innerHTML risk).
   ========================================================================== */
(function (App) {
  'use strict';

  const pendingQueue = [];
  let retryScheduled = false;

  function flushPendingMath() {
    if (!window.katex || typeof window.katex.render !== 'function') return;
    while (pendingQueue.length > 0) {
      const item = pendingQueue.shift();
      if (item.el && item.el.isConnected) {
        renderKatexNow(item.latex, item.el, item.displayMode);
      }
    }
  }

  function scheduleKatexRetry() {
    if (retryScheduled) return;
    retryScheduled = true;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (window.katex && typeof window.katex.render === 'function') {
        window.clearInterval(timer);
        retryScheduled = false;
        flushPendingMath();
      } else if (attempts >= 40) {
        window.clearInterval(timer);
        retryScheduled = false;
      }
    }, 100);
  }

  function renderKatexNow(latex, el, displayMode) {
    el.setAttribute('dir', 'ltr');
    try {
      window.katex.render(String(latex || ''), el, {
        throwOnError: false,
        displayMode: Boolean(displayMode),
        strict: false,
        trust: false
      });
    } catch (_err) {
      el.textContent = String(latex || '');
      el.classList.add('math-fallback');
    }
  }

  function renderMath(latex, el, displayMode) {
    const clean = String(latex == null ? '' : latex);
    el.setAttribute('dir', 'ltr');
    if (window.katex && typeof window.katex.render === 'function') {
      renderKatexNow(clean, el, displayMode);
    } else {
      el.textContent = clean;
      el.classList.add('math-fallback');
      pendingQueue.push({ latex: clean, el, displayMode: Boolean(displayMode) });
      scheduleKatexRetry();
    }
    return el;
  }

  /**
   * Renders a display-mode LaTeX block strictly isolated LTR.
   */
  function renderMathBlock(latex, container, opts) {
    const options = opts || {};
    const div = document.createElement('div');
    div.className = 'math-block' +
      (options.plain ? ' math-block-plain' : '') +
      (options.left ? ' math-block-left' : '') +
      (options.className ? ' ' + options.className : '');
    div.setAttribute('dir', 'ltr');
    renderMath(latex, div, true);
    if (container) container.appendChild(div);
    return div;
  }

  /**
   * Renders an inline LaTeX expression wrapped in <bdi class="math-inline" dir="ltr">.
   */
  function renderMathInline(latex) {
    const bdi = document.createElement('bdi');
    bdi.className = 'math-inline';
    bdi.setAttribute('dir', 'ltr');
    renderMath(latex, bdi, false);
    return bdi;
  }

  /**
   * Safely parses text containing inline $...$ math segments.
   * All prose is inserted via TextNodes; all math is wrapped in <bdi dir="ltr">.
   */
  function renderBilingualInline(text, _isArabic) {
    const frag = document.createDocumentFragment();
    const raw = String(text == null ? '' : text);
    const parts = raw.split(/\$([^$]+)\$/g);

    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      if (!part) continue;
      if (i % 2 === 1) {
        frag.appendChild(renderMathInline(part));
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    }
    return frag;
  }

  /**
   * Renders a bilingual { en, ar } object respecting global language mode (EN | EN+AR | AR)
   * and per-card Arabic peek toggles via CSS classes.
   */
  function createBilingualBlock(obj, opts) {
    const options = opts || {};
    const tag = options.tag || (options.inline ? 'span' : 'div');
    const wrapper = document.createElement(tag);
    wrapper.className = (options.inline ? 'bilingual-inline' : 'bilingual-stack') +
      (options.className ? ' ' + options.className : '');

    if (typeof obj === 'string') {
      const enEl = document.createElement(options.inline ? 'span' : 'div');
      enEl.className = 'en-text' + (options.enClass ? ' ' + options.enClass : '');
      enEl.setAttribute('dir', 'ltr');
      enEl.appendChild(renderBilingualInline(obj, false));
      wrapper.appendChild(enEl);
      return wrapper;
    }

    if (!obj) return wrapper;

    if (obj.en) {
      const enEl = document.createElement(options.inline ? 'span' : 'div');
      enEl.className = 'en-text' +
        (options.keepEnInAr ? '' : ' lang-en-only') +
        (options.enClass ? ' ' + options.enClass : '');
      enEl.setAttribute('dir', 'ltr');
      enEl.appendChild(renderBilingualInline(obj.en, false));
      wrapper.appendChild(enEl);
    }

    if (obj.ar) {
      const arEl = document.createElement(options.inline ? 'span' : 'div');
      arEl.className = 'ar-text ar-line lang-ar-only' + (options.arClass ? ' ' + options.arClass : '');
      arEl.setAttribute('dir', 'rtl');
      arEl.appendChild(renderBilingualInline(obj.ar, true));
      wrapper.appendChild(arEl);
    }

    return wrapper;
  }

  /**
   * Creates a compact per-card Arabic peek toggle button (visible in global EN mode).
   */
  function createArPeekButton(cardEl) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ar-peek-btn';
    btn.title = 'Toggle Arabic translation for this card';
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = 'AR ع';
    btn.addEventListener('click', () => {
      const showing = cardEl.getAttribute('data-card-ar') === 'show';
      if (showing) {
        cardEl.removeAttribute('data-card-ar');
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        cardEl.setAttribute('data-card-ar', 'show');
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
      }
    });
    return btn;
  }

  window.addEventListener('load', flushPendingMath);

  App.MathBidi = {
    renderMath,
    renderMathBlock,
    renderMathInline,
    renderBilingualInline,
    createBilingualBlock,
    createArPeekButton,
    flushPendingMath
  };
})(window.MathExam = window.MathExam || {});
