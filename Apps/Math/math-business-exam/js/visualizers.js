/* ==========================================================================
   js/visualizers.js — 5 Lightweight Interactive Math Visualizers (SVG/DOM)
   1. limit-hole-graph  (Lesson 2.1)
   2. limit-flowchart   (Lesson 2.3)
   3. sarrus-visualizer (Lesson 3.4)
   4. adjoint-visualizer(Lesson 3.7)
   5. cramer-visualizer (Lesson 3.8)
   ========================================================================== */
(function (App) {
  'use strict';

  function createHeader(titleEn, titleAr) {
    const header = document.createElement('div');
    header.className = 'visualizer-header';

    const titleWrap = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.className = 'visualizer-title';
    const badge = document.createElement('span');
    badge.className = 'viz-badge';
    badge.textContent = 'Interactive';
    h3.appendChild(badge);
    h3.appendChild(document.createTextNode(' ' + titleEn));
    titleWrap.appendChild(h3);

    if (titleAr) {
      const ar = document.createElement('div');
      ar.className = 'ar-text lang-ar-only';
      ar.setAttribute('dir', 'rtl');
      ar.style.fontSize = '0.84rem';
      ar.style.color = 'var(--text-muted)';
      ar.appendChild(App.MathBidi.renderBilingualInline(titleAr, true));
      titleWrap.appendChild(ar);
    }

    header.appendChild(titleWrap);
    return header;
  }

  /* ------------------------------------------------------------------------
     1. Lesson 2.1: Limit Hole Graph — f(x) = (sqrt(x) - 2) / (x - 4)
     ------------------------------------------------------------------------ */
  function mountLimitHoleGraph(container) {
    const card = document.createElement('section');
    card.className = 'visualizer-card';
    card.appendChild(
      createHeader(
        'Explore the Hole at x = 4',
        'استكشف الفجوة عند $x = 4$ واقتراب القيمة من اليسار واليمين'
      )
    );

    const stage = document.createElement('div');
    stage.className = 'viz-stage';

    const layout = document.createElement('div');
    layout.className = 'viz-limit-layout';

    // SVG plot
    const svgNS = 'http://www.w3.org/2000/svg';
    const W = 420;
    const H = 250;
    const padL = 48;
    const padR = 20;
    const padT = 22;
    const padB = 38;
    const xMin = 0;
    const xMax = 9;
    const yMin = 0;
    const yMax = 0.55;

    const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const mapY = (y) => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    const evalF = (x) => 1 / (Math.sqrt(x) + 2);

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('class', 'viz-limit-svg');
    svg.setAttribute('dir', 'ltr');

    function addEl(tag, attrs, parent) {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      (parent || svg).appendChild(el);
      return el;
    }

    // Grid lines
    for (let gx = 1; gx <= 9; gx += 1) {
      const px = mapX(gx);
      addEl('line', { x1: px, y1: padT, x2: px, y2: H - padB, stroke: 'var(--border-subtle)', 'stroke-width': 1 });
      const lbl = addEl('text', { x: px, y: H - padB + 16, 'text-anchor': 'middle', fill: 'var(--text-muted)', 'font-size': 11 });
      lbl.textContent = String(gx);
    }
    [0.1, 0.25, 0.4, 0.5].forEach((gy) => {
      const py = mapY(gy);
      addEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: 'var(--border-subtle)', 'stroke-width': 1 });
      const lbl = addEl('text', { x: padL - 8, y: py + 4, 'text-anchor': 'end', fill: 'var(--text-muted)', 'font-size': 11 });
      lbl.textContent = gy.toFixed(2);
    });

    // Axes
    addEl('line', { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: 'var(--text-secondary)', 'stroke-width': 1.6 });
    addEl('line', { x1: padL, y1: padT, x2: padL, y2: H - padB, stroke: 'var(--text-secondary)', 'stroke-width': 1.6 });

    // Curve path (left of 4 and right of 4)
    const buildPath = (start, end) => {
      const pts = [];
      const steps = 60;
      for (let i = 0; i <= steps; i += 1) {
        const x = start + ((end - start) * i) / steps;
        pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(evalF(x)).toFixed(1)}`);
      }
      return pts.join(' ');
    };

    addEl('path', { d: buildPath(0.05, 3.92), fill: 'none', stroke: 'var(--math-blue)', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
    addEl('path', { d: buildPath(4.08, 8.95), fill: 'none', stroke: 'var(--math-blue)', 'stroke-width': 2.6, 'stroke-linecap': 'round' });

    // Dashed guide lines to hole (4, 0.25)
    addEl('line', { x1: mapX(4), y1: H - padB, x2: mapX(4), y2: mapY(0.25), stroke: 'var(--math-crimson)', 'stroke-dasharray': '4 4', 'stroke-width': 1.4 });
    addEl('line', { x1: padL, y1: mapY(0.25), x2: mapX(4), y2: mapY(0.25), stroke: 'var(--math-emerald)', 'stroke-dasharray': '4 4', 'stroke-width': 1.4 });

    // Open hole at (4, 0.25)
    addEl('circle', { cx: mapX(4), cy: mapY(0.25), r: 6, fill: 'var(--bg-surface)', stroke: 'var(--math-crimson)', 'stroke-width': 2.6 });
    const holeText = addEl('text', { x: mapX(4) + 10, y: mapY(0.25) - 10, fill: 'var(--math-crimson)', 'font-size': 11, 'font-weight': 700 });
    holeText.textContent = 'Hole (4, 0.25)';

    // Moving point crosshair + marker
    const guideV = addEl('line', { x1: mapX(3.5), y1: H - padB, x2: mapX(3.5), y2: mapY(evalF(3.5)), stroke: 'var(--math-blue)', 'stroke-dasharray': '2 3', 'stroke-width': 1.2 });
    const guideH = addEl('line', { x1: padL, y1: mapY(evalF(3.5)), x2: mapX(3.5), y2: mapY(evalF(3.5)), stroke: 'var(--math-blue)', 'stroke-dasharray': '2 3', 'stroke-width': 1.2 });
    const movingDot = addEl('circle', { cx: mapX(3.5), cy: mapY(evalF(3.5)), r: 5.5, fill: 'var(--math-blue)', stroke: '#fff', 'stroke-width': 1.8 });

    layout.appendChild(svg);

    // Controls & live readouts
    const panel = document.createElement('div');
    panel.className = 'viz-readout-panel';

    const fnFormula = App.MathBidi.renderMathBlock('f(x) = \\frac{\\sqrt{x} - 2}{x - 4}', null, { plain: true });
    panel.appendChild(fnFormula);

    const xStat = document.createElement('div');
    xStat.className = 'viz-stat-box';
    xStat.setAttribute('dir', 'ltr');

    const yStat = document.createElement('div');
    yStat.className = 'viz-stat-box';
    yStat.setAttribute('dir', 'ltr');

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.className = 'viz-slider';
    slider.min = '0.5';
    slider.max = '8.5';
    slider.step = '0.01';
    slider.value = '3.50';
    slider.setAttribute('aria-label', 'Drag x value toward 4');

    const presets = document.createElement('div');
    presets.className = 'viz-controls';

    const presetVals = [
      { label: 'x = 3.999 (4⁻)', val: 3.999 },
      { label: 'x = 4 (Hole)', val: 4 },
      { label: 'x = 4.001 (4⁺)', val: 4.001 }
    ];

    function updatePlot(xVal) {
      const isHole = Math.abs(xVal - 4) < 0.0001;
      const fx = evalF(xVal);
      const px = mapX(xVal);
      const py = mapY(fx);

      guideV.setAttribute('x1', px);
      guideV.setAttribute('x2', px);
      guideV.setAttribute('y2', py);
      guideH.setAttribute('y1', py);
      guideH.setAttribute('y2', py);
      guideH.setAttribute('x2', px);
      movingDot.setAttribute('cx', px);
      movingDot.setAttribute('cy', py);

      if (isHole) {
        movingDot.setAttribute('fill', 'var(--math-crimson)');
        xStat.innerHTML = '<span>x = 4</span><span style="color:var(--math-crimson)">Exact Hole</span>';
        yStat.innerHTML = '<span>f(4)</span><span style="color:var(--math-crimson)">0 / 0 (Undefined)</span>';
      } else {
        const side = xVal < 4 ? 'From Left (4⁻)' : 'From Right (4⁺)';
        const color = xVal < 4 ? 'var(--math-blue)' : 'var(--math-emerald)';
        movingDot.setAttribute('fill', color);
        xStat.innerHTML = `<span>x = ${xVal.toFixed(3)}</span><span style="color:${color}">${side}</span>`;
        yStat.innerHTML = `<span>f(x)</span><span style="color:var(--math-emerald)">${fx.toFixed(6)}</span>`;
      }
    }

    presetVals.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        slider.value = String(p.val);
        updatePlot(p.val);
      });
      presets.appendChild(btn);
    });

    slider.addEventListener('input', () => {
      updatePlot(parseFloat(slider.value));
    });

    panel.appendChild(xStat);
    panel.appendChild(yStat);
    panel.appendChild(slider);
    panel.appendChild(presets);

    layout.appendChild(panel);
    stage.appendChild(layout);
    card.appendChild(stage);
    container.appendChild(card);

    updatePlot(3.5);
  }

  /* ------------------------------------------------------------------------
     2. Lesson 2.3: Interactive Limit Method Decision Flowchart
     ------------------------------------------------------------------------ */
  function mountLimitFlowchart(container) {
    const card = document.createElement('section');
    card.className = 'visualizer-card';
    card.appendChild(
      createHeader(
        'Limit Method Decision Flowchart',
        'مخطط اختيار طريقة حل النهاية (اضغط على أي فرع للانتقال للدرس)'
      )
    );

    const stage = document.createElement('div');
    stage.className = 'viz-stage';

    const tree = document.createElement('div');
    tree.className = 'flowchart-tree';

    const startNode = document.createElement('div');
    startNode.className = 'flow-node flow-node-start';
    startNode.appendChild(
      App.MathBidi.createBilingualBlock({
        en: 'Step 1: Direct Substitution — plug in $x = a$',
        ar: 'الخطوة 1: التعويض المباشر بقيمة $x = a$'
      })
    );
    tree.appendChild(startNode);

    const arrow = document.createElement('div');
    arrow.style.color = 'var(--text-muted)';
    arrow.style.fontWeight = '800';
    arrow.textContent = '↓';
    tree.appendChild(arrow);

    const split = document.createElement('div');
    split.className = 'flow-split';

    const doneBox = document.createElement('div');
    doneBox.className = 'flow-done-box';
    const doneMath = App.MathBidi.renderMathInline('\\in \\mathbb{R}');
    const doneTitle = document.createElement('div');
    doneTitle.style.fontWeight = '800';
    doneTitle.style.color = 'var(--success)';
    doneTitle.appendChild(document.createTextNode('Finite Real Number '));
    doneTitle.appendChild(doneMath);
    doneBox.appendChild(doneTitle);
    doneBox.appendChild(
      App.MathBidi.createBilingualBlock({
        en: 'DONE! That value is the limit.',
        ar: 'انتهى الحل! هذا الرقم هو النهاية.'
      })
    );
    split.appendChild(doneBox);

    const zeroBox = document.createElement('div');
    zeroBox.style.display = 'flex';
    zeroBox.style.flexDirection = 'column';
    zeroBox.style.gap = '0.55rem';

    const zeroHead = document.createElement('div');
    zeroHead.className = 'flow-node';
    zeroHead.style.borderColor = 'var(--math-crimson)';
    zeroHead.appendChild(
      App.MathBidi.createBilingualBlock({
        en: 'Got $\\frac{0}{0}$ (Indeterminate) → Click a method:',
        ar: 'ناتج $\\frac{0}{0}$ (حل غير مقبول) ← اختر الطريقة:'
      })
    );
    zeroBox.appendChild(zeroHead);

    const branches = [
      { trigger: 'Polynomial / Powers', method: '2.4 Factoring & GCF', ar: 'التحليل والعامل المشترك', route: '#ch2-l4' },
      { trigger: 'Square Root √', method: '2.5 Conjugates', ar: 'الضرب بالمرافق', route: '#ch2-l5' },
      { trigger: '4-Term Cubic', method: '2.6 Segmentation', ar: 'تجزئة البسط', route: '#ch2-l6' },
      { trigger: 'Cube Root ∛', method: '2.7 Replacement', ar: 'طريقة الاستبدال', route: '#ch2-l7' },
      { trigger: 'Fractions in Num.', method: '2.8 Common Denom.', ar: 'توحيد المقامات', route: '#ch2-l8' },
      { trigger: 'Any 0/0 Shortcut', method: '2.9 L\'Hôpital\'s Rule', ar: 'قاعدة لوبيتال', route: '#ch2-l9' }
    ];

    const grid = document.createElement('div');
    grid.className = 'flow-branches-grid';

    branches.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flow-branch-btn';
      btn.innerHTML = '';

      const trig = document.createElement('span');
      trig.className = 'flow-branch-trigger';
      trig.textContent = b.trigger;

      const meth = document.createElement('span');
      meth.className = 'flow-branch-method';
      meth.textContent = b.method + ' →';

      const ar = document.createElement('span');
      ar.className = 'ar-text lang-ar-only';
      ar.setAttribute('dir', 'rtl');
      ar.style.fontSize = '0.76rem';
      ar.style.color = 'var(--text-muted)';
      ar.textContent = b.ar;

      btn.appendChild(trig);
      btn.appendChild(meth);
      btn.appendChild(ar);

      btn.addEventListener('click', () => {
        window.location.hash = b.route;
      });
      grid.appendChild(btn);
    });

    zeroBox.appendChild(grid);
    split.appendChild(zeroBox);
    tree.appendChild(split);
    stage.appendChild(tree);
    card.appendChild(stage);
    container.appendChild(card);
  }

  /* ------------------------------------------------------------------------
     3. Lesson 3.4: Sarrus 3x3 Determinant Visualizer (Copy 2 Columns)
     ------------------------------------------------------------------------ */
  function mountSarrusVisualizer(container) {
    const card = document.createElement('section');
    card.className = 'visualizer-card';
    card.appendChild(
      createHeader(
        '3×3 Determinant — Sarrus Diagonal Rule',
        'قاعدة ساروس لمحدد $3 \\times 3$ (تكرار أول عمودين)'
      )
    );

    // Textbook p.55 matrix: [[4,3,1],[3,5,0],[8,6,7]] -> det = 55
    // Second preset: Ch.3 Ex Q(2) matrix A = [[3,5,8],[1,10,6],[4,12,9]] -> det = -95
    const presets = [
      {
        label: 'Textbook p.55',
        m: [
          [4, 3, 1],
          [3, 5, 0],
          [8, 6, 7]
        ]
      },
      {
        label: 'Ex Q(2) Matrix A',
        m: [
          [3, 5, 8],
          [1, 10, 6],
          [4, 12, 9]
        ]
      }
    ];

    let presetIdx = 0;
    let showDown = true;
    let showUp = true;

    const controls = document.createElement('div');
    controls.className = 'viz-controls';

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn btn-sm btn-primary';
    btnDown.textContent = 'Show (+) Down-Diagonals';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn btn-sm';
    btnUp.style.borderColor = 'var(--math-crimson)';
    btnUp.style.color = 'var(--math-crimson)';
    btnUp.textContent = 'Show (−) Up-Diagonals';

    const btnPreset = document.createElement('button');
    btnPreset.type = 'button';
    btnPreset.className = 'btn btn-sm btn-ghost';
    btnPreset.textContent = 'Switch Matrix (p.56)';

    controls.appendChild(btnDown);
    controls.appendChild(btnUp);
    controls.appendChild(btnPreset);
    card.appendChild(controls);

    const stage = document.createElement('div');
    stage.className = 'viz-stage';

    const svgHolder = document.createElement('div');
    svgHolder.className = 'viz-matrix-wrap';
    const formulaHolder = document.createElement('div');
    formulaHolder.className = 'viz-formula-output';

    stage.appendChild(svgHolder);
    stage.appendChild(formulaHolder);
    card.appendChild(stage);
    container.appendChild(card);

    function renderSarrus() {
      const M = presets[presetIdx].m;
      // 5 columns: col 0, 1, 2, copy 0, copy 1
      const cols = [0, 1, 2, 0, 1];
      const svgNS = 'http://www.w3.org/2000/svg';
      const W = 400;
      const H = 200;
      const colX = [60, 125, 190, 275, 340];
      const rowY = [46, 102, 158];

      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('class', 'viz-sarrus-svg');
      svg.setAttribute('dir', 'ltr');

      const add = (tag, attrs) => {
        const el = document.createElementNS(svgNS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
        svg.appendChild(el);
        return el;
      };

      // Determinant bars around original 3x3
      add('line', { x1: 28, y1: 22, x2: 28, y2: 182, stroke: 'var(--text-primary)', 'stroke-width': 2.5 });
      add('line', { x1: 224, y1: 22, x2: 224, y2: 182, stroke: 'var(--text-primary)', 'stroke-width': 2.5 });

      // Copy columns shaded background
      add('rect', { x: 242, y: 20, width: 132, height: 164, rx: 8, fill: 'var(--bg-surface)', stroke: 'var(--border-strong)', 'stroke-dasharray': '4 4' });
      const copyLbl = add('text', { x: 308, y: 14, 'text-anchor': 'middle', fill: 'var(--text-muted)', 'font-size': 10, 'font-weight': 700 });
      copyLbl.textContent = 'Copied Col 1 & Col 2';

      // Down-diagonals (+) Blue
      if (showDown) {
        [0, 1, 2].forEach((s) => {
          add('line', {
            x1: colX[s] - 10,
            y1: rowY[0] - 10,
            x2: colX[s + 2] + 10,
            y2: rowY[2] + 10,
            stroke: '#2563eb',
            'stroke-width': 12,
            'stroke-opacity': 0.16,
            'stroke-linecap': 'round'
          });
          add('line', {
            x1: colX[s] - 6,
            y1: rowY[0] - 6,
            x2: colX[s + 2] + 6,
            y2: rowY[2] + 6,
            stroke: '#2563eb',
            'stroke-width': 2,
            'stroke-opacity': 0.75
          });
        });
      }

      // Up-diagonals (-) Crimson
      if (showUp) {
        [0, 1, 2].forEach((s) => {
          add('line', {
            x1: colX[s] - 10,
            y1: rowY[2] + 10,
            x2: colX[s + 2] + 10,
            y2: rowY[0] - 10,
            stroke: '#e11d48',
            'stroke-width': 12,
            'stroke-opacity': 0.15,
            'stroke-linecap': 'round'
          });
          add('line', {
            x1: colX[s] - 6,
            y1: rowY[2] + 6,
            x2: colX[s + 2] + 6,
            y2: rowY[0] - 6,
            stroke: '#e11d48',
            'stroke-width': 2,
            'stroke-dasharray': '5 3',
            'stroke-opacity': 0.78
          });
        });
      }

      // Numbers
      for (let r = 0; r < 3; r += 1) {
        for (let c = 0; c < 5; c += 1) {
          const val = M[r][cols[c]];
          const t = add('text', {
            x: colX[c],
            y: rowY[r] + 6,
            'text-anchor': 'middle',
            fill: c >= 3 ? 'var(--text-muted)' : 'var(--text-primary)',
            'font-size': 18,
            'font-weight': 700
          });
          t.textContent = String(val);
        }
      }

      svgHolder.innerHTML = '';
      svgHolder.appendChild(svg);

      // Compute exact Sarrus arithmetic
      const d1 = M[0][0] * M[1][1] * M[2][2];
      const d2 = M[0][1] * M[1][2] * M[2][0];
      const d3 = M[0][2] * M[1][0] * M[2][1];
      const downSum = d1 + d2 + d3;

      const u1 = M[2][0] * M[1][1] * M[0][2];
      const u2 = M[2][1] * M[1][2] * M[0][0];
      const u3 = M[2][2] * M[1][0] * M[0][1];
      const upSum = u1 + u2 + u3;

      const det = downSum - upSum;
      const fmt = (n) => (n < 0 ? `(${n})` : String(n));

      let latex = '';
      if (showDown && showUp) {
        latex = `|A| = \\color{#2563eb}{(${d1} + ${fmt(d2)} + ${fmt(d3)})} - \\color{#e11d48}{(${u1} + ${fmt(u2)} + ${fmt(u3)})} = \\color{#2563eb}{${downSum}} - \\color{#e11d48}{${fmt(upSum)}} = \\color{#059669}{${det}}`;
      } else if (showDown) {
        latex = `\\text{Down (+) Sum} = \\color{#2563eb}{${d1} + ${fmt(d2)} + ${fmt(d3)} = ${downSum}}`;
      } else if (showUp) {
        latex = `\\text{Up (−) Sum} = \\color{#e11d48}{${u1} + ${fmt(u2)} + ${fmt(u3)} = ${upSum}}`;
      } else {
        latex = `\\text{Toggle (+) or (−) diagonals above to inspect each product.}`;
      }

      formulaHolder.innerHTML = '';
      App.MathBidi.renderMathBlock(latex, formulaHolder);

      btnDown.className = showDown ? 'btn btn-sm btn-primary' : 'btn btn-sm';
      btnUp.style.background = showUp ? 'var(--math-crimson)' : 'var(--bg-surface)';
      btnUp.style.color = showUp ? '#ffffff' : 'var(--math-crimson)';
      btnPreset.textContent = presetIdx === 0 ? 'Switch to Ex Q(2) A' : 'Switch to Textbook p.55';
    }

    btnDown.addEventListener('click', () => {
      showDown = !showDown;
      renderSarrus();
    });

    btnUp.addEventListener('click', () => {
      showUp = !showUp;
      renderSarrus();
    });

    btnPreset.addEventListener('click', () => {
      presetIdx = (presetIdx + 1) % presets.length;
      renderSarrus();
    });

    renderSarrus();
  }

  /* ------------------------------------------------------------------------
     4. Lesson 3.7: 2x2 Adjoint & Inverse Visualizer (Swap & Negate)
     ------------------------------------------------------------------------ */
  function mountAdjointVisualizer(container) {
    const card = document.createElement('section');
    card.className = 'visualizer-card';
    card.appendChild(
      createHeader(
        '2×2 Adjoint: Swap Main Diagonal & Flip Other Signs',
        'المصفوفة المرافقة $adj(A)$: بدّل القطر الرئيسي واعكس إشارات القطر الآخر'
      )
    );

    let isAdjoint = false;
    let useNumeric = false;

    const controls = document.createElement('div');
    controls.className = 'viz-controls';

    const btnAnim = document.createElement('button');
    btnAnim.type = 'button';
    btnAnim.className = 'btn btn-sm btn-primary';
    btnAnim.textContent = 'Animate adj(A)';

    const btnMode = document.createElement('button');
    btnMode.type = 'button';
    btnMode.className = 'btn btn-sm btn-ghost';
    btnMode.textContent = 'Try Numbers (5, 3 / 3, 4)';

    controls.appendChild(btnAnim);
    controls.appendChild(btnMode);
    card.appendChild(controls);

    const stage = document.createElement('div');
    stage.className = 'viz-stage';

    const wrap = document.createElement('div');
    wrap.className = 'viz-matrix-wrap';

    const grid = document.createElement('div');
    grid.className = 'viz-matrix-grid';
    grid.setAttribute('dir', 'ltr');

    const cells = [0, 1, 2, 3].map(() => {
      const c = document.createElement('div');
      c.className = 'viz-cell';
      grid.appendChild(c);
      return c;
    });

    const legendBox = document.createElement('div');
    legendBox.style.display = 'flex';
    legendBox.style.flexDirection = 'column';
    legendBox.style.gap = '0.45rem';
    legendBox.style.fontSize = '0.84rem';

    const formulaOut = document.createElement('div');
    formulaOut.className = 'viz-formula-output';

    wrap.appendChild(grid);
    wrap.appendChild(legendBox);
    stage.appendChild(wrap);
    stage.appendChild(formulaOut);
    card.appendChild(stage);
    container.appendChild(card);

    function renderAdjoint() {
      const vals = useNumeric
        ? isAdjoint
          ? ['4', '-3', '-3', '5']
          : ['5', '3', '3', '4']
        : isAdjoint
          ? ['d', '-b', '-c', 'a']
          : ['a', 'b', 'c', 'd'];

      cells[0].textContent = vals[0];
      cells[1].textContent = vals[1];
      cells[2].textContent = vals[2];
      cells[3].textContent = vals[3];

      cells[0].className = 'viz-cell viz-cell-blue';
      cells[3].className = 'viz-cell viz-cell-blue';
      cells[1].className = 'viz-cell viz-cell-crimson';
      cells[2].className = 'viz-cell viz-cell-crimson';

      if (isAdjoint) {
        cells[0].style.transform = 'scale(1.06)';
        cells[3].style.transform = 'scale(1.06)';
        cells[1].style.transform = 'rotate(-2deg)';
        cells[2].style.transform = 'rotate(2deg)';
      } else {
        cells.forEach((c) => { c.style.transform = 'none'; });
      }

      legendBox.innerHTML = '';
      const l1 = document.createElement('div');
      l1.style.color = 'var(--math-blue)';
      l1.style.fontWeight = '700';
      l1.textContent = isAdjoint ? '✓ Main diagonal SWAPPED (a ↔ d)' : '• Main diagonal (blue): will swap';
      const l2 = document.createElement('div');
      l2.style.color = 'var(--math-crimson)';
      l2.style.fontWeight = '700';
      l2.textContent = isAdjoint ? '✓ Secondary diagonal NEGATED (−b, −c)' : '• Secondary diagonal (red): will flip signs';
      legendBox.appendChild(l1);
      legendBox.appendChild(l2);

      formulaOut.innerHTML = '';
      let latex;
      if (useNumeric) {
        latex = isAdjoint
          ? `\\text{adj}(A) = \\begin{bmatrix} \\color{#2563eb}{4} & \\color{#e11d48}{-3} \\\\ \\color{#e11d48}{-3} & \\color{#2563eb}{5} \\end{bmatrix}, \\quad |A| = 20 - 9 = 11 \\implies A^{-1} = \\frac{1}{11}\\begin{bmatrix} 4 & -3 \\\\ -3 & 5 \\end{bmatrix}`
          : `A = \\begin{bmatrix} \\color{#2563eb}{5} & \\color{#e11d48}{3} \\\\ \\color{#e11d48}{3} & \\color{#2563eb}{4} \\end{bmatrix} \\quad \\text{(Click "Animate adj(A)" to transform)}`;
      } else {
        latex = isAdjoint
          ? `\\text{adj}(A) = \\begin{bmatrix} \\color{#2563eb}{d} & \\color{#e11d48}{-b} \\\\ \\color{#e11d48}{-c} & \\color{#2563eb}{a} \\end{bmatrix} \\implies A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}`
          : `A = \\begin{bmatrix} \\color{#2563eb}{a} & \\color{#e11d48}{b} \\\\ \\color{#e11d48}{c} & \\color{#2563eb}{d} \\end{bmatrix} \\quad \\text{(Click "Animate adj(A)" to transform)}`;
      }
      App.MathBidi.renderMathBlock(latex, formulaOut);

      btnAnim.textContent = isAdjoint ? 'Reset to Original A' : 'Animate adj(A)';
      btnMode.textContent = useNumeric ? 'Switch to Formula (a,b,c,d)' : 'Try Numbers (5, 3 / 3, 4)';
    }

    btnAnim.addEventListener('click', () => {
      isAdjoint = !isAdjoint;
      renderAdjoint();
    });

    btnMode.addEventListener('click', () => {
      useNumeric = !useNumeric;
      renderAdjoint();
    });

    renderAdjoint();
  }

  /* ------------------------------------------------------------------------
     5. Lesson 3.8: Cramer's Rule Column Replacement Visualizer
     ------------------------------------------------------------------------ */
  function mountCramerVisualizer(container) {
    const card = document.createElement('section');
    card.className = 'visualizer-card';
    card.appendChild(
      createHeader(
        'Cramer\'s Rule — Column Replacement Visualizer',
        'قاعدة كرامر: استبدال العمود 1 أو العمود 2 بعمود الثوابت'
      )
    );

    // System: 2x + y = 7, 5x - 3y = 12 (Ch.3 Ex Q(5) #2)
    let mode = 'D'; // 'D' | 'Dx' | 'Dy'

    const controls = document.createElement('div');
    controls.className = 'viz-controls';

    const modes = [
      { id: 'D', label: 'D (Coefficients)' },
      { id: 'Dx', label: 'Dₓ (Constants → Col 1)' },
      { id: 'Dy', label: 'Dᵧ (Constants → Col 2)' }
    ];

    const buttons = {};
    modes.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-sm';
      b.textContent = m.label;
      b.addEventListener('click', () => {
        mode = m.id;
        renderCramer();
      });
      buttons[m.id] = b;
      controls.appendChild(b);
    });

    card.appendChild(controls);

    const stage = document.createElement('div');
    stage.className = 'viz-stage';

    const sysHeader = App.MathBidi.renderMathBlock(
      '\\begin{cases} 2x + 1y = \\color{#2563eb}{7} \\\\ 5x - 3y = \\color{#2563eb}{12} \\end{cases}',
      null,
      { plain: true }
    );
    stage.appendChild(sysHeader);

    const wrap = document.createElement('div');
    wrap.className = 'viz-matrix-wrap';

    const grid = document.createElement('div');
    grid.className = 'viz-matrix-grid';
    grid.setAttribute('dir', 'ltr');

    const cells = [0, 1, 2, 3].map(() => {
      const c = document.createElement('div');
      c.className = 'viz-cell';
      grid.appendChild(c);
      return c;
    });

    const constCol = document.createElement('div');
    constCol.style.display = 'flex';
    constCol.style.flexDirection = 'column';
    constCol.style.alignItems = 'center';
    constCol.style.gap = '0.35rem';

    const constLabel = document.createElement('span');
    constLabel.style.fontSize = '0.75rem';
    constLabel.style.fontWeight = '700';
    constLabel.style.color = 'var(--math-blue)';
    constLabel.textContent = 'Constants b';

    const constBox = document.createElement('div');
    constBox.className = 'viz-matrix-grid';
    constBox.style.gridTemplateColumns = '60px';
    constBox.setAttribute('dir', 'ltr');
    ['7', '12'].forEach((v) => {
      const c = document.createElement('div');
      c.className = 'viz-cell viz-cell-blue';
      c.textContent = v;
      constBox.appendChild(c);
    });
    constCol.appendChild(constLabel);
    constCol.appendChild(constBox);

    wrap.appendChild(grid);
    wrap.appendChild(constCol);
    stage.appendChild(wrap);

    const formulaOut = document.createElement('div');
    formulaOut.className = 'viz-formula-output';
    stage.appendChild(formulaOut);

    card.appendChild(stage);
    container.appendChild(card);

    function renderCramer() {
      Object.entries(buttons).forEach(([id, btn]) => {
        btn.className = id === mode ? 'btn btn-sm btn-primary' : 'btn btn-sm';
      });

      let vals;
      let colHighlight = -1;
      let latex = '';

      if (mode === 'D') {
        vals = ['2', '1', '5', '-3'];
        latex = `|D| = \\begin{vmatrix} 2 & 1 \\\\ 5 & -3 \\end{vmatrix} = (2)(-3) - (1)(5) = -6 - 5 = \\color{#059669}{-11} \\neq 0`;
      } else if (mode === 'Dx') {
        vals = ['7', '1', '12', '-3'];
        colHighlight = 0;
        latex = `|D_x| = \\begin{vmatrix} \\color{#2563eb}{7} & 1 \\\\ \\color{#2563eb}{12} & -3 \\end{vmatrix} = -21 - 12 = -33 \\implies x = \\frac{|D_x|}{|D|} = \\frac{-33}{-11} = \\color{#059669}{3}`;
      } else {
        vals = ['2', '7', '5', '12'];
        colHighlight = 1;
        latex = `|D_y| = \\begin{vmatrix} 2 & \\color{#2563eb}{7} \\\\ 5 & \\color{#2563eb}{12} \\end{vmatrix} = 24 - 35 = -11 \\implies y = \\frac{|D_y|}{|D|} = \\frac{-11}{-11} = \\color{#059669}{1}`;
      }

      cells.forEach((cell, idx) => {
        cell.textContent = vals[idx];
        const col = idx % 2;
        cell.className = col === colHighlight ? 'viz-cell viz-cell-blue' : 'viz-cell';
      });

      formulaOut.innerHTML = '';
      App.MathBidi.renderMathBlock(latex, formulaOut);
    }

    renderCramer();
  }

  const REGISTRY = {
    'limit-hole-graph': mountLimitHoleGraph,
    'limit-flowchart': mountLimitFlowchart,
    'sarrus-visualizer': mountSarrusVisualizer,
    'adjoint-visualizer': mountAdjointVisualizer,
    'cramer-visualizer': mountCramerVisualizer
  };

  App.Visualizers = {
    mount(name, container) {
      const fn = REGISTRY[name];
      if (typeof fn === 'function') {
        fn(container);
      }
    }
  };
})(window.MathExam = window.MathExam || {});
