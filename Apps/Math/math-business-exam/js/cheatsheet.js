/* ==========================================================================
   js/cheatsheet.js — Searchable Slide-Over Formula Cheat Sheet Drawer + Print
   ========================================================================== */
(function (App) {
  'use strict';

  let indexData = null;
  let activeFilter = 'all';
  let searchQuery = '';

  const drawer = () => document.getElementById('cheatsheet-drawer');
  const backdrop = () => document.getElementById('drawer-backdrop');
  const bodyEl = () => document.getElementById('cheatsheet-body');
  const searchEl = () => document.getElementById('cheatsheet-search');

  function flattenRules() {
    const items = [];
    if (!indexData) return items;
    for (const lesson of indexData.lessons) {
      (lesson.rules || []).forEach((rule) => {
        const hay = [
          lesson.code,
          lesson.title.en,
          lesson.title.ar,
          rule.label && rule.label.en,
          rule.label && rule.label.ar,
          rule.formula,
          rule.condition && rule.condition.en,
          rule.condition && rule.condition.ar,
          rule.tip && rule.tip.en,
          rule.tip && rule.tip.ar
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        items.push({
          chapterId: lesson.chapterId,
          chapterNumber: lesson.chapterNumber,
          lessonId: lesson.id,
          lessonCode: lesson.code,
          lessonTitle: lesson.title,
          rule,
          searchHay: hay
        });
      });
    }
    return items;
  }

  function renderDrawerBody() {
    const mount = bodyEl();
    if (!mount || !indexData) return;
    mount.innerHTML = '';

    const q = searchQuery.trim().toLowerCase();
    const all = flattenRules().filter((item) => {
      if (activeFilter !== 'all' && item.chapterId !== activeFilter) return false;
      if (q && !item.searchHay.includes(q)) return false;
      return true;
    });

    if (all.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'loading-state';
      empty.textContent = 'No matching formulas found.';
      mount.appendChild(empty);
      return;
    }

    let lastCh = null;
    all.forEach((item) => {
      if (item.chapterId !== lastCh) {
        lastCh = item.chapterId;
        const h = document.createElement('h3');
        h.className = 'sheet-group-title';
        h.textContent = item.chapterId === 'ch2' ? 'Chapter 2 — Limits' : 'Chapter 3 — Matrices';
        mount.appendChild(h);
      }

      const card = document.createElement('div');
      card.className = 'sheet-rule-card';

      const top = document.createElement('div');
      top.className = 'sheet-rule-top';
      top.appendChild(App.MathBidi.createBilingualBlock(item.rule.label, { enClass: 'rule-label-en' }));

      const jump = document.createElement('a');
      jump.href = `#${item.lessonId}`;
      jump.className = 'sheet-jump-link';
      jump.textContent = `${item.lessonCode} →`;
      jump.addEventListener('click', () => close());
      top.appendChild(jump);
      card.appendChild(top);

      App.MathBidi.renderMathBlock(item.rule.formula, card);

      if (item.rule.condition) {
        const cond = document.createElement('div');
        cond.style.fontSize = '0.78rem';
        cond.style.color = 'var(--text-secondary)';
        cond.appendChild(App.MathBidi.createBilingualBlock(item.rule.condition));
        card.appendChild(cond);
      }

      mount.appendChild(card);
    });
  }

  function buildPrintableSheet() {
    const mount = document.getElementById('print-sheet-mount');
    if (!mount || !indexData) return;
    mount.innerHTML = '';

    const title = document.createElement('h1');
    title.style.margin = '0 0 0.75rem';
    title.style.fontSize = '1.35rem';
    title.textContent = 'Mathematics for Business — Formula Cheat Sheet (Ch. 2 Limits & Ch. 3 Matrices)';
    mount.appendChild(title);

    for (const ch of indexData.chapters) {
      const chH = document.createElement('h2');
      chH.style.margin = '1rem 0 0.5rem';
      chH.style.fontSize = '1.08rem';
      chH.textContent = `Chapter ${ch.number}: ${ch.title.en}`;
      mount.appendChild(chH);

      for (const lesson of ch.lessons) {
        (lesson.rules || []).forEach((rule) => {
          const card = document.createElement('div');
          card.className = 'print-rule-card';

          const lbl = document.createElement('div');
          lbl.style.fontWeight = '700';
          lbl.style.fontSize = '0.9rem';
          lbl.textContent = `${lesson.code} — ${rule.label.en}`;
          card.appendChild(lbl);

          App.MathBidi.renderMathBlock(rule.formula, card);

          if (rule.condition) {
            const c = document.createElement('div');
            c.style.fontSize = '0.8rem';
            c.appendChild(App.MathBidi.createBilingualBlock(rule.condition));
            card.appendChild(c);
          }

          mount.appendChild(card);
        });
      }
    }
  }

  function open() {
    const d = drawer();
    const b = backdrop();
    if (!d || !b) return;
    renderDrawerBody();
    d.hidden = false;
    b.hidden = false;
    d.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      const s = searchEl();
      if (s) s.focus();
    }, 40);
  }

  function close() {
    const d = drawer();
    const b = backdrop();
    if (!d || !b) return;
    d.hidden = true;
    b.hidden = true;
    d.setAttribute('aria-hidden', 'true');
  }

  function toggle() {
    const d = drawer();
    if (!d) return;
    if (d.hidden) open();
    else close();
  }

  function init(data) {
    indexData = data;

    const openBtn = document.getElementById('btn-open-cheatsheet');
    const closeBtn = document.getElementById('btn-close-cheatsheet');
    const printBtn = document.getElementById('btn-print-cheatsheet');
    const bDrop = backdrop();
    const search = searchEl();

    if (openBtn) openBtn.addEventListener('click', toggle);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (bDrop) bDrop.addEventListener('click', close);

    if (printBtn) {
      printBtn.addEventListener('click', () => {
        buildPrintableSheet();
        window.print();
      });
    }

    if (search) {
      search.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderDrawerBody();
      });
    }

    document.querySelectorAll('[data-sheet-filter]').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeFilter = tab.getAttribute('data-sheet-filter') || 'all';
        document.querySelectorAll('[data-sheet-filter]').forEach((t) => {
          const isAct = t === tab;
          t.classList.toggle('active', isAct);
          t.setAttribute('aria-selected', String(isAct));
        });
        renderDrawerBody();
      });
    });
  }

  App.Cheatsheet = {
    init,
    open,
    close,
    toggle
  };
})(window.MathExam = window.MathExam || {});
