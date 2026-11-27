/* ==========================================================================
   js/render-lesson.js — Lesson Stage & Progressive-Reveal Practice Cards
   ========================================================================== */
(function (App) {
  'use strict';

  function createStepChain(steps) {
    const chain = document.createElement('div');
    chain.className = 'step-chain';

    (steps || []).forEach((step, idx) => {
      const row = document.createElement('div');
      row.className = 'step-row';

      const num = document.createElement('span');
      num.className = 'step-num';
      num.textContent = String(idx + 1);

      const mathCell = document.createElement('div');
      mathCell.className = 'step-math';
      App.MathBidi.renderMathBlock(step.math, mathCell, { plain: true, left: true });

      const noteCell = document.createElement('div');
      noteCell.className = 'step-note';
      noteCell.appendChild(App.MathBidi.createBilingualBlock(step.note));

      row.appendChild(num);
      row.appendChild(mathCell);
      row.appendChild(noteCell);
      chain.appendChild(row);
    });

    return chain;
  }

  /**
   * Renders a single practice question card with STRICTLY HIDDEN hint/solution.
   * Reused across Lesson Practice, Review List, and Mock Exam Mode.
   */
  function renderPracticeCard(q, displayIndex, opts) {
    const options = opts || {};
    const card = document.createElement('article');
    const currentStatus = App.State.getQuestionStatus(q.id);
    card.className = 'practice-card' +
      (currentStatus === 'mastered' ? ' state-mastered' : currentStatus === 'review' ? ' state-review' : '');
    card.dataset.questionId = q.id;

    // Header row
    const header = document.createElement('div');
    header.className = 'practice-header';

    const meta = document.createElement('div');
    meta.className = 'practice-meta';

    const qNum = document.createElement('span');
    qNum.className = 'practice-qnum';
    qNum.textContent = `Q${displayIndex + 1}`;
    meta.appendChild(qNum);

    if (options.showLessonBadge && q.lessonCode) {
      const lBadge = document.createElement('a');
      lBadge.href = `#${q.lessonId}`;
      lBadge.className = 'badge badge-chapter';
      lBadge.textContent = `Lesson ${q.lessonCode}`;
      meta.appendChild(lBadge);
    }

    if (q.source) {
      const src = document.createElement('span');
      src.className = 'badge badge-source';
      src.textContent = q.source;
      meta.appendChild(src);
    }

    if (q.difficulty) {
      const diff = document.createElement('span');
      diff.className = `badge badge-${q.difficulty}`;
      diff.textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
      meta.appendChild(diff);
    }

    const statusBadge = document.createElement('span');
    statusBadge.className = 'badge';
    function refreshStatusBadge(st) {
      card.classList.remove('state-mastered', 'state-review');
      if (st === 'mastered') {
        card.classList.add('state-mastered');
        statusBadge.className = 'badge badge-easy';
        statusBadge.textContent = '✓ Mastered';
        statusBadge.hidden = false;
      } else if (st === 'review') {
        card.classList.add('state-review');
        statusBadge.className = 'badge badge-medium';
        statusBadge.textContent = '↻ Review Later';
        statusBadge.hidden = false;
      } else {
        statusBadge.hidden = true;
      }
    }
    refreshStatusBadge(currentStatus);
    meta.appendChild(statusBadge);

    header.appendChild(meta);
    header.appendChild(App.MathBidi.createArPeekButton(card));
    card.appendChild(header);

    // Optional Shared Given Box (e.g., matrices A, B or limit givens)
    if (q.given) {
      const givenBox = document.createElement('div');
      givenBox.className = 'practice-given-box';
      if (q.givenLabel) {
        givenBox.appendChild(App.MathBidi.createBilingualBlock(q.givenLabel));
      }
      App.MathBidi.renderMathBlock(q.given, givenBox, { plain: true, left: true });
      card.appendChild(givenBox);
    }

    // Prompt + Problem Math
    if (q.prompt) {
      const promptEl = document.createElement('div');
      promptEl.className = 'practice-prompt';
      promptEl.appendChild(App.MathBidi.createBilingualBlock(q.prompt));
      card.appendChild(promptEl);
    }

    if (q.math) {
      App.MathBidi.renderMathBlock(q.math, card);
    }

    // Action Row: [Show Hint] | [Show Solution] | [Hide All]
    const actions = document.createElement('div');
    actions.className = 'practice-actions';

    const btnHint = document.createElement('button');
    btnHint.type = 'button';
    btnHint.className = 'btn btn-sm btn-hint';
    btnHint.textContent = 'Show Hint';
    btnHint.setAttribute('aria-expanded', 'false');

    const btnSol = document.createElement('button');
    btnSol.type = 'button';
    btnSol.className = 'btn btn-sm btn-primary';
    btnSol.textContent = options.examMode ? 'Reveal Solution & Grade' : 'Show Solution';
    btnSol.setAttribute('aria-expanded', 'false');

    const btnHide = document.createElement('button');
    btnHide.type = 'button';
    btnHide.className = 'btn btn-sm btn-ghost';
    btnHide.textContent = 'Hide All';
    btnHide.hidden = true;

    if (q.hint) actions.appendChild(btnHint);
    actions.appendChild(btnSol);
    actions.appendChild(btnHide);
    card.appendChild(actions);

    // Hidden Hint Panel
    const hintPanel = document.createElement('div');
    hintPanel.className = 'hint-panel';
    hintPanel.hidden = true;
    if (q.hint) {
      const hLbl = document.createElement('div');
      hLbl.className = 'hint-panel-label';
      hLbl.textContent = 'Hint';
      hintPanel.appendChild(hLbl);
      hintPanel.appendChild(App.MathBidi.createBilingualBlock(q.hint));
      card.appendChild(hintPanel);
    }

    // Hidden Solution Panel
    const solPanel = document.createElement('div');
    solPanel.className = 'solution-panel';
    solPanel.hidden = true;

    const solHead = document.createElement('div');
    solHead.className = 'solution-panel-header';
    solHead.textContent = 'Step-by-Step Solution';
    solPanel.appendChild(solHead);

    solPanel.appendChild(createStepChain(q.steps));

    // Final Answer Box
    const ansBox = document.createElement('div');
    ansBox.className = 'final-answer-box';

    const ansLabel = document.createElement('div');
    ansLabel.className = 'final-answer-label';
    ansLabel.textContent = 'Final Answer';

    const ansMath = document.createElement('div');
    ansMath.className = 'final-answer-math';
    if (q.answerText) {
      ansMath.appendChild(App.MathBidi.createBilingualBlock(q.answerText));
    } else {
      App.MathBidi.renderMathBlock(q.answer, ansMath, { plain: true });
    }

    ansBox.appendChild(ansLabel);
    ansBox.appendChild(ansMath);
    solPanel.appendChild(ansBox);

    // Self-Grade Bar
    const gradeBar = document.createElement('div');
    gradeBar.className = 'self-grade-bar';

    const gradePrompt = document.createElement('span');
    gradePrompt.className = 'self-grade-prompt';
    gradePrompt.textContent = options.examMode ? 'Grade your answer:' : 'How did you do?';

    const gradeBtns = document.createElement('div');
    gradeBtns.className = 'self-grade-buttons';

    const btnGotIt = document.createElement('button');
    btnGotIt.type = 'button';
    btnGotIt.className = 'btn btn-sm btn-success' + (currentStatus === 'mastered' ? ' is-selected' : '');
    btnGotIt.textContent = '✓ Got It';

    const btnReview = document.createElement('button');
    btnReview.type = 'button';
    btnReview.className = 'btn btn-sm btn-review' + (currentStatus === 'review' ? ' is-selected' : '');
    btnReview.textContent = '↻ Review Later';

    function updateGradeButtons(st) {
      btnGotIt.classList.toggle('is-selected', st === 'mastered');
      btnReview.classList.toggle('is-selected', st === 'review');
      refreshStatusBadge(st);
    }

    btnGotIt.addEventListener('click', () => {
      App.State.setQuestionStatus(q.id, 'mastered');
      const next = App.State.getQuestionStatus(q.id);
      if (options.onGrade) {
        options.onGrade(q, next);
      }
      updateGradeButtons(next);
    });

    btnReview.addEventListener('click', () => {
      App.State.setQuestionStatus(q.id, 'review');
      const next = App.State.getQuestionStatus(q.id);
      if (options.onGrade) {
        options.onGrade(q, next);
      }
      updateGradeButtons(next);
    });

    gradeBtns.appendChild(btnGotIt);
    gradeBtns.appendChild(btnReview);
    gradeBar.appendChild(gradePrompt);
    gradeBar.appendChild(gradeBtns);
    solPanel.appendChild(gradeBar);
    card.appendChild(solPanel);

    // Toggle handlers
    function syncButtons() {
      const hintOpen = !hintPanel.hidden;
      const solOpen = !solPanel.hidden;
      btnHint.textContent = hintOpen ? 'Hide Hint' : 'Show Hint';
      btnHint.setAttribute('aria-expanded', String(hintOpen));
      btnSol.textContent = solOpen
        ? 'Hide Solution'
        : options.examMode
          ? 'Reveal Solution & Grade'
          : 'Show Solution';
      btnSol.setAttribute('aria-expanded', String(solOpen));
      btnHide.hidden = !(hintOpen || solOpen);
    }

    btnHint.addEventListener('click', () => {
      hintPanel.hidden = !hintPanel.hidden;
      syncButtons();
    });

    btnSol.addEventListener('click', () => {
      solPanel.hidden = !solPanel.hidden;
      syncButtons();
    });

    btnHide.addEventListener('click', () => {
      hintPanel.hidden = true;
      solPanel.hidden = true;
      syncButtons();
    });

    card._hideAll = () => {
      hintPanel.hidden = true;
      solPanel.hidden = true;
      syncButtons();
    };

    return card;
  }

  function createSectionHeading(en, ar) {
    const row = document.createElement('div');
    row.className = 'section-heading-row';

    const h2 = document.createElement('h2');
    h2.className = 'section-heading';
    h2.appendChild(document.createTextNode(en));

    if (ar) {
      const arSpan = document.createElement('span');
      arSpan.className = 'section-heading-ar ar-text lang-ar-only';
      arSpan.setAttribute('dir', 'rtl');
      arSpan.textContent = ar;
      h2.appendChild(arSpan);
    }

    row.appendChild(h2);
    return row;
  }

  function renderLesson(lesson, indexData, mountEl) {
    mountEl.innerHTML = '';

    const lessonIdx = indexData.lessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = lessonIdx > 0 ? indexData.lessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx >= 0 && lessonIdx < indexData.lessons.length - 1 ? indexData.lessons[lessonIdx + 1] : null;

    // 0. Lesson Hero Header Card
    const hero = document.createElement('header');
    hero.className = 'lesson-header-card';

    const heroTop = document.createElement('div');
    heroTop.className = 'lesson-header-top';

    const metaPills = document.createElement('div');
    metaPills.className = 'lesson-meta-pills';

    const chBadge = document.createElement('span');
    chBadge.className = 'badge badge-chapter';
    chBadge.textContent = `Chapter ${lesson.chapterNumber} · ${lesson.chapterTitle.en}`;

    const codeBadge = document.createElement('span');
    codeBadge.className = 'badge badge-source';
    codeBadge.textContent = `Lesson ${lesson.code}`;

    const qIds = (lesson.questions || []).map((q) => q.id);
    const stats = App.State.getStats(qIds);
    const progBadge = document.createElement('span');
    progBadge.className = stats.mastered === stats.total && stats.total > 0 ? 'badge badge-easy' : 'badge badge-source';
    progBadge.id = 'lesson-progress-badge';
    progBadge.textContent = `${stats.mastered} / ${stats.total} mastered`;

    metaPills.appendChild(chBadge);
    metaPills.appendChild(codeBadge);
    metaPills.appendChild(progBadge);

    const navInline = document.createElement('div');
    navInline.className = 'lesson-nav-inline';

    const prevBtn = document.createElement('a');
    prevBtn.className = 'btn btn-sm btn-ghost';
    prevBtn.textContent = '← Prev';
    if (prevLesson) {
      prevBtn.href = `#${prevLesson.id}`;
      prevBtn.title = `${prevLesson.code} ${prevLesson.title.en}`;
    } else {
      prevBtn.setAttribute('aria-disabled', 'true');
      prevBtn.style.opacity = '0.4';
      prevBtn.style.pointerEvents = 'none';
    }

    const nextBtn = document.createElement('a');
    nextBtn.className = 'btn btn-sm btn-ghost';
    nextBtn.textContent = 'Next →';
    if (nextLesson) {
      nextBtn.href = `#${nextLesson.id}`;
      nextBtn.title = `${nextLesson.code} ${nextLesson.title.en}`;
    } else {
      nextBtn.setAttribute('aria-disabled', 'true');
      nextBtn.style.opacity = '0.4';
      nextBtn.style.pointerEvents = 'none';
    }

    navInline.appendChild(prevBtn);
    navInline.appendChild(nextBtn);
    heroTop.appendChild(metaPills);
    heroTop.appendChild(navInline);
    hero.appendChild(heroTop);

    // Keep English heading always visible even in AR mode (per spec 3.4)
    const h1 = document.createElement('h1');
    h1.className = 'lesson-title-en';
    h1.textContent = `${lesson.code}  ${lesson.title.en}`;
    hero.appendChild(h1);

    if (lesson.title.ar) {
      const arTitle = document.createElement('div');
      arTitle.className = 'lesson-title-ar ar-text lang-ar-only';
      arTitle.setAttribute('dir', 'rtl');
      arTitle.appendChild(App.MathBidi.renderBilingualInline(lesson.title.ar, true));
      hero.appendChild(arTitle);
    }

    // Compact color-coding legend
    const legend = document.createElement('div');
    legend.className = 'color-legend';
    const legendItems = [
      { color: '#2563eb', text: 'Blue: Substitute / Main Diag / Replaced Col' },
      { color: '#e11d48', text: 'Red: Canceled / Secondary Diag / Negated' },
      { color: '#059669', text: 'Green: Simplified Result / Answer' },
      { color: '#d97706', text: 'Amber: Conjugate / Derivative' }
    ];
    legendItems.forEach((item) => {
      const span = document.createElement('span');
      span.className = 'color-legend-item';
      const sw = document.createElement('span');
      sw.className = 'legend-swatch';
      sw.style.background = item.color;
      span.appendChild(sw);
      span.appendChild(document.createTextNode(item.text));
      legend.appendChild(span);
    });
    hero.appendChild(legend);

    mountEl.appendChild(hero);

    // 1. Symbol Legend Strip
    if (Array.isArray(lesson.symbols) && lesson.symbols.length > 0) {
      const symSec = document.createElement('section');
      symSec.className = 'section-block';
      symSec.appendChild(createSectionHeading('Symbols & Notation', 'الرموز والمصطلحات'));

      const strip = document.createElement('div');
      strip.className = 'symbol-strip';

      lesson.symbols.forEach((sym) => {
        const chip = document.createElement('div');
        chip.className = 'symbol-chip';

        const m = document.createElement('div');
        m.className = 'symbol-chip-math';
        m.setAttribute('dir', 'ltr');
        App.MathBidi.renderMath(sym.math, m, false);

        const desc = document.createElement('div');
        desc.className = 'symbol-chip-desc';
        desc.appendChild(App.MathBidi.createBilingualBlock({ en: sym.en, ar: sym.ar }));

        chip.appendChild(m);
        chip.appendChild(desc);
        strip.appendChild(chip);
      });

      symSec.appendChild(strip);
      mountEl.appendChild(symSec);
    }

    // 2. Core Rules & Formulas
    if (Array.isArray(lesson.rules) && lesson.rules.length > 0) {
      const rulesSec = document.createElement('section');
      rulesSec.className = 'section-block';
      rulesSec.appendChild(createSectionHeading('Rules & Formulas', 'القوانين والقواعد الأساسية'));

      const grid = document.createElement('div');
      grid.className = 'rules-grid';

      lesson.rules.forEach((rule) => {
        const rc = document.createElement('article');
        rc.className = 'rule-card' +
          (rule.variant === 'warning' ? ' rule-warning' : rule.variant === 'success' ? ' rule-success' : '') +
          (rule.fullWidth ? ' rule-full' : '');

        const rHead = document.createElement('div');
        rHead.className = 'rule-card-header';
        rHead.appendChild(
          App.MathBidi.createBilingualBlock(rule.label, { enClass: 'rule-label-en' })
        );
        rHead.appendChild(App.MathBidi.createArPeekButton(rc));
        rc.appendChild(rHead);

        App.MathBidi.renderMathBlock(rule.formula, rc);

        if (rule.condition) {
          const cond = document.createElement('div');
          cond.className = 'rule-condition';
          cond.appendChild(App.MathBidi.createBilingualBlock(rule.condition));
          rc.appendChild(cond);
        }

        if (rule.tip) {
          const tip = document.createElement('div');
          tip.className = 'rule-tip';
          tip.appendChild(App.MathBidi.createBilingualBlock(rule.tip));
          rc.appendChild(tip);
        }

        grid.appendChild(rc);
      });

      rulesSec.appendChild(grid);
      mountEl.appendChild(rulesSec);
    }

    // 2b. Optional Visual Reference Grid (Matrix Taxonomy 3.1 / Factoring Toolbox 2.4 / Mini-Derivative Box 2.9)
    if (Array.isArray(lesson.referenceGrid) && lesson.referenceGrid.length > 0) {
      const refSec = document.createElement('section');
      refSec.className = 'section-block';
      const refTitle = lesson.referenceGridTitle || { en: 'Quick Visual Toolbox', ar: 'صندوق الأدوات السريع' };
      refSec.appendChild(createSectionHeading(refTitle.en, refTitle.ar));

      const tGrid = document.createElement('div');
      tGrid.className = 'taxonomy-grid';

      lesson.referenceGrid.forEach((item) => {
        const tc = document.createElement('div');
        tc.className = 'taxonomy-card';

        const titleRow = document.createElement('div');
        titleRow.className = 'taxonomy-card-title';
        titleRow.appendChild(App.MathBidi.createBilingualBlock(item.title, { keepEnInAr: true }));
        if (item.tag) {
          const tag = document.createElement('span');
          tag.className = 'taxonomy-card-tag';
          tag.textContent = item.tag;
          titleRow.appendChild(tag);
        }
        tc.appendChild(titleRow);

        App.MathBidi.renderMathBlock(item.math, tc);

        if (item.note) {
          const noteEl = document.createElement('div');
          noteEl.style.fontSize = '0.79rem';
          noteEl.style.color = 'var(--text-secondary)';
          noteEl.appendChild(App.MathBidi.createBilingualBlock(item.note));
          tc.appendChild(noteEl);
        }

        tGrid.appendChild(tc);
      });

      refSec.appendChild(tGrid);
      mountEl.appendChild(refSec);
    }

    // 3. Interactive Visualizer (if lesson.visualizer is set)
    if (lesson.visualizer) {
      App.Visualizers.mount(lesson.visualizer, mountEl);
    }

    // 4. Worked Examples (Step Chains)
    if (Array.isArray(lesson.examples) && lesson.examples.length > 0) {
      const exSec = document.createElement('section');
      exSec.className = 'section-block';
      exSec.appendChild(createSectionHeading(`Worked Examples (${lesson.examples.length})`, 'أمثلة محلولة بالخطوات'));

      const stack = document.createElement('div');
      stack.className = 'examples-stack';

      lesson.examples.forEach((ex, idx) => {
        const card = document.createElement('article');
        card.className = 'example-card';

        const eHead = document.createElement('div');
        eHead.className = 'example-header';

        const left = document.createElement('div');
        left.className = 'example-header-left';

        const idxEl = document.createElement('span');
        idxEl.className = 'example-index';
        idxEl.textContent = `Example ${idx + 1}`;
        left.appendChild(idxEl);

        if (ex.methodTag) {
          const tag = document.createElement('span');
          tag.className = 'badge badge-method';
          tag.textContent = ex.methodTag.en || ex.methodTag;
          left.appendChild(tag);
        }

        if (ex.source) {
          const src = document.createElement('span');
          src.className = 'badge badge-source';
          src.textContent = ex.source;
          left.appendChild(src);
        }

        eHead.appendChild(left);
        eHead.appendChild(App.MathBidi.createArPeekButton(card));
        card.appendChild(eHead);

        const probBox = document.createElement('div');
        probBox.className = 'example-problem-box';
        if (ex.given) {
          const g = document.createElement('div');
          g.className = 'practice-given-box';
          g.style.marginBottom = '0.5rem';
          App.MathBidi.renderMathBlock(ex.given, g, { plain: true, left: true });
          probBox.appendChild(g);
        }
        App.MathBidi.renderMathBlock(ex.problem, probBox, { plain: true, left: true });
        card.appendChild(probBox);

        card.appendChild(createStepChain(ex.steps));
        stack.appendChild(card);
      });

      exSec.appendChild(stack);
      mountEl.appendChild(exSec);
    }

    // 5. Practice Test Section (Hidden Solutions)
    if (Array.isArray(lesson.questions) && lesson.questions.length > 0) {
      const prSec = document.createElement('section');
      prSec.className = 'section-block';

      const headRow = createSectionHeading(
        `Practice Questions (${lesson.questions.length})`,
        'تمارين للتدريب — الحلول مخفية حتى تضغط للإظهار'
      );

      const hideAllBtn = document.createElement('button');
      hideAllBtn.type = 'button';
      hideAllBtn.className = 'btn btn-sm btn-ghost';
      hideAllBtn.textContent = 'Collapse All Solutions';
      headRow.appendChild(hideAllBtn);
      prSec.appendChild(headRow);

      const stack = document.createElement('div');
      stack.className = 'practice-stack';
      const cards = [];

      lesson.questions.forEach((q, idx) => {
        const card = renderPracticeCard(q, idx);
        cards.push(card);
        stack.appendChild(card);
      });

      hideAllBtn.addEventListener('click', () => {
        cards.forEach((c) => c._hideAll && c._hideAll());
      });

      prSec.appendChild(stack);
      mountEl.appendChild(prSec);
    }

    // Footer Lesson Navigation
    const footerNav = document.createElement('nav');
    footerNav.className = 'lesson-footer-nav';
    footerNav.setAttribute('aria-label', 'Lesson pagination');

    if (prevLesson) {
      const a = document.createElement('a');
      a.href = `#${prevLesson.id}`;
      a.className = 'btn';
      a.textContent = `← ${prevLesson.code} ${prevLesson.title.en}`;
      footerNav.appendChild(a);
    } else {
      footerNav.appendChild(document.createElement('span'));
    }

    if (nextLesson) {
      const a = document.createElement('a');
      a.href = `#${nextLesson.id}`;
      a.className = 'btn btn-primary';
      a.textContent = `${nextLesson.code} ${nextLesson.title.en} →`;
      footerNav.appendChild(a);
    } else {
      const a = document.createElement('a');
      a.href = '#exam';
      a.className = 'btn btn-primary';
      a.textContent = 'Ready? Take a Mock Exam →';
      footerNav.appendChild(a);
    }

    mountEl.appendChild(footerNav);
  }

  App.RenderLesson = {
    renderLesson,
    renderPracticeCard,
    createStepChain
  };
})(window.MathExam = window.MathExam || {});
