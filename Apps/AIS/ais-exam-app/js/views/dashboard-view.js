/* ==========================================================================
   Home (Dashboard) View — Simple, Clear Entry Point for AIS Chapters 12 & 13
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};
  window.AIS.views = window.AIS.views || {};

  const MODULE_AR_TITLES = {
    'ch12-overview': 'نظرة عامة والضوابط العامة',
    'ch12-order': '١. إدخال أوامر البيع',
    'ch12-shipping': '٢. الشحن والتسليم',
    'ch12-billing': '٣. الفوترة والذمم المدينة',
    'ch12-cash': '٤. تحصيل النقدية',
    'ch13-overview': 'نظرة عامة والضوابط العامة',
    'ch13-ordering': '١. طلب المواد والمستلزمات والخدمات',
    'ch13-receiving': '٢. الاستلام وتخزين البضائع',
    'ch13-invoices': '٣. اعتماد فواتير الموردين',
    'ch13-disbursements': '٤. المدفوعات النقدية'
  };

  function render(container, ctx) {
    const { data, state, app } = ctx;
    const esc = window.AIS.mdRenderer.escapeHtml;
    const showAr = window.AIS.i18n.isArabicOn();
    const overview = window.AIS.analytics.computeOverview(data.questions, data.flashcards, state);
    const modules = window.AIS.analytics.computeModuleBreakdown(data.questions, state);
    const weakest = window.AIS.analytics.findWeakestModule(data.questions, state);
    const types = window.AIS.analytics.computeTypeBreakdown(data.questions, state);
    const ch12Mods = modules.filter((m) => m.chapter === 12);
    const ch13Mods = modules.filter((m) => m.chapter === 13);

    const activeExamBanner = state.activeExam
      ? `<div class="card mb-4" style="border-color: var(--color-warning); background: var(--color-warning-bg);">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-strong" style="color: var(--color-warning-text);">Unfinished Exam Saved</div>
              <div class="text-sm" style="color: var(--color-warning-text);">
                ${esc(state.activeExam.title)} — Question ${(state.activeExam.currentIndex || 0) + 1} of ${state.activeExam.questionIds.length}
              </div>
            </div>
            <button class="btn btn-navy btn-sm" id="dash-resume-exam">Resume Exam →</button>
          </div>
        </div>`
      : '';

    container.innerHTML = `
      ${activeExamBanner}

      <section class="card mb-4">
        <div class="section-header" style="margin-bottom: var(--space-3);">
          <div>
            <h2 style="margin:0;">AIS Exam Prep — Chapters 12 & 13</h2>
            <p>Revenue Cycle & Expenditure Cycle · ${overview.total} questions, ${overview.fcTotal} flashcards & labs.${showAr ? ' <span class="ar-trans-meta" dir="rtl">(الترجمة العربية مفعّلة)</span>' : ''}</p>
          </div>
          <span class="badge ${overview.overallPct >= 75 ? 'badge-correct' : 'badge-ch12'} mono">${overview.overallPct}% Mastered</span>
        </div>

        <div class="progress-track mb-4" aria-label="Overall mastery ${overview.overallPct}%">
          <div class="progress-fill ${overview.overallPct >= 75 ? 'good' : ''}" style="width: ${overview.overallPct}%;"></div>
        </div>

        <div class="hero-actions mb-4">
          <button class="btn btn-primary btn-lg" id="ql-continue">
            ${overview.seen > 0 ? 'Continue Studying →' : 'Start Studying →'}
          </button>
          <button class="btn btn-navy btn-lg" id="ql-quick-quiz">
            Quick 15-Question Quiz
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">Ch. 12 Revenue</div>
            <div class="stat-value">${overview.ch12Pct}%</div>
            <div class="stat-sub">${overview.ch12Mastered} / ${overview.ch12Total} mastered</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Ch. 13 Expenditure</div>
            <div class="stat-value">${overview.ch13Pct}%</div>
            <div class="stat-sub">${overview.ch13Mastered} / ${overview.ch13Total} mastered</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Missed / Flagged</div>
            <div class="stat-value">${overview.missedOrFlaggedCount}</div>
            <div class="stat-sub">${overview.missed} missed · ${overview.flaggedCount} flagged</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Cards & Exams</div>
            <div class="stat-value">${overview.avgExamScore !== null ? overview.avgExamScore + '%' : overview.fcKnown + '/' + overview.fcTotal}</div>
            <div class="stat-sub">${overview.avgExamScore !== null ? `${overview.examCount} exam(s) · ${overview.fcKnown}/${overview.fcTotal} cards` : 'Flashcards known'}</div>
          </div>
        </div>

        <div class="quick-pill-row">
          <button class="btn btn-secondary btn-sm" id="ql-missed">
            ⚑ Review Missed & Flagged (${overview.missedOrFlaggedCount})
          </button>
          ${
            weakest
              ? `<button class="btn btn-secondary btn-sm" id="ql-weakest">
                   🎯 Practice Weakest: Ch.${weakest.chapter} ${esc(weakest.shortLabel)}
                 </button>`
              : ''
          }
          <button class="btn btn-secondary btn-sm" id="ql-go-flashcards">🃏 Flashcards</button>
          <button class="btn btn-secondary btn-sm" id="ql-go-notes">📄 Study Notes</button>
        </div>
      </section>

      <section class="mb-4">
        <div class="section-header">
          <div>
            <h2 style="margin:0;">Study by Topic</h2>
            <p>Click any topic to practice its questions.</p>
          </div>
        </div>

        <h3 class="mb-2"><span class="badge badge-ch12">Chapter 12</span> The Revenue Cycle ${showAr ? '<span class="ar-trans-meta" dir="rtl">دورة الإيرادات</span>' : ''}</h3>
        <div class="module-grid mb-4">
          ${ch12Mods.map((m) => renderModuleTile(m, esc, showAr)).join('')}
        </div>

        <h3 class="mb-2"><span class="badge badge-ch13">Chapter 13</span> The Expenditure Cycle ${showAr ? '<span class="ar-trans-meta" dir="rtl">دورة النفقات</span>' : ''}</h3>
        <div class="module-grid">
          ${ch13Mods.map((m) => renderModuleTile(m, esc, showAr)).join('')}
        </div>
      </section>

      <details class="collapsible-panel mb-4">
        <summary>
          <span>Progress by Question Type</span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div class="collapsible-body">
          <div class="flex flex-wrap gap-3">
            ${types
              .map(
                (t) => `
              <div class="card-subtle" style="flex: 1 1 150px;">
                <div class="flex justify-between items-center mb-2">
                  <span class="text-xs text-strong">${esc(t.label)}</span>
                  <span class="text-xs mono text-muted">${t.mastered}/${t.total}</span>
                </div>
                <div class="progress-track" style="height:7px;">
                  <div class="progress-fill ${t.pct >= 75 ? 'good' : ''}" style="width:${t.pct}%;"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </details>

      ${
        state.examHistory.length > 0
          ? `<section class="card">
              <div class="section-header" style="margin-bottom: var(--space-3);">
                <div>
                  <h3 style="margin:0;">Recent Practice Exams</h3>
                  <p>Your latest completed scores.</p>
                </div>
                <button class="btn btn-secondary btn-sm" id="dash-go-exam">New Exam</button>
              </div>
              <div class="md-table-wrap" style="margin:0;">
                <table>
                  <thead>
                    <tr>
                      <th>Exam</th>
                      <th>Score</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${state.examHistory
                      .slice(0, 5)
                      .map(
                        (h, idx) => `
                      <tr>
                        <td><strong>${esc(h.title)}</strong><div class="text-xs text-muted">${esc(h.scopeLabel || '')}</div></td>
                        <td><span class="badge ${h.scorePct >= 80 ? 'badge-correct' : h.scorePct >= 65 ? 'badge-warning' : 'badge-incorrect'} mono">${h.scorePct}% (${h.correct}/${h.total})</span></td>
                        <td class="text-xs text-muted">${new Date(h.date).toLocaleDateString()}</td>
                        <td>${
                          h.missedIds && h.missedIds.length
                            ? `<button class="btn btn-secondary btn-sm" data-retry-history="${idx}">Retry ${h.missedIds.length} Missed</button>`
                            : '<span class="badge badge-correct">Perfect</span>'
                        }</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>`
          : ''
      }
    `;

    const resumeBtn = container.querySelector('#dash-resume-exam');
    if (resumeBtn) resumeBtn.addEventListener('click', () => app.navigate('exam'));

    container.querySelector('#ql-continue').addEventListener('click', () => app.navigate('study'));

    const weakBtn = container.querySelector('#ql-weakest');
    if (weakBtn) {
      weakBtn.addEventListener('click', () => {
        if (weakest) {
          window.AIS.state.updateStudySession({
            chapter: String(weakest.chapter),
            module: weakest.id,
            type: 'all',
            status: 'all',
            currentQuestionId: null
          });
        }
        app.navigate('study');
      });
    }

    container.querySelector('#ql-missed').addEventListener('click', () => {
      window.AIS.state.updateStudySession({
        chapter: 'all',
        module: 'all',
        type: 'all',
        status: overview.missedOrFlaggedCount > 0 ? 'missed-or-flagged' : 'unseen',
        currentQuestionId: null
      });
      app.navigate('study');
    });

    container.querySelector('#ql-go-flashcards').addEventListener('click', () => app.navigate('flashcards'));
    container.querySelector('#ql-go-notes').addEventListener('click', () => app.navigate('reference'));

    container.querySelector('#ql-quick-quiz').addEventListener('click', () => {
      const session = window.AIS.examEngine.createExamSession({
        questions: data.questions,
        modules: data.modules.map((m) => m.id),
        count: 15,
        durationMinutes: 15,
        allowPeek: state.preferences.allowExamPeek,
        title: 'Quick 15-Question Quiz',
        scopeLabel: 'Ch. 12 & Ch. 13 Mixed'
      });
      window.AIS.state.saveActiveExam(session);
      app.navigate('exam');
    });

    container.querySelectorAll('[data-open-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AIS.state.updateStudySession({
          chapter: btn.getAttribute('data-open-chapter'),
          module: btn.getAttribute('data-open-module'),
          type: 'all',
          status: 'all',
          currentQuestionId: null
        });
        app.navigate('study');
      });
    });

    const goExam = container.querySelector('#dash-go-exam');
    if (goExam) goExam.addEventListener('click', () => app.navigate('exam'));

    container.querySelectorAll('[data-retry-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-retry-history'));
        const item = state.examHistory[idx];
        if (!item || !item.missedIds || !item.missedIds.length) return;
        const session = window.AIS.examEngine.createExamSession({
          questions: data.questions,
          customQuestionIds: item.missedIds,
          count: 'all',
          durationMinutes: 0,
          allowPeek: true,
          includeShortRecall: false,
          title: 'Missed Questions Retry',
          scopeLabel: `${item.missedIds.length} missed from ${item.title}`
        });
        window.AIS.state.saveActiveExam(session);
        app.navigate('exam');
      });
    });
  }

  function renderModuleTile(m, esc, showAr) {
    const barClass = m.tone === 'good' ? 'good' : m.tone === 'bad' ? 'bad' : m.tone === 'warn' ? 'warn' : '';
    return `
      <button class="module-tile" data-open-module="${m.id}" data-open-chapter="${m.chapter}">
        <div class="flex justify-between items-center gap-2 mb-1">
          <strong class="text-sm">${esc(m.label)}</strong>
          <span class="badge badge-neutral mono">${m.mastered}/${m.total}</span>
        </div>
        ${showAr && MODULE_AR_TITLES[m.id] ? `<div class="ar-trans mb-2" dir="rtl" lang="ar" style="margin-top:0;font-size:0.8rem;">${esc(MODULE_AR_TITLES[m.id])}</div>` : '<div style="height:4px;"></div>'}
        <div class="progress-track mb-2" style="height:8px;">
          <div class="progress-fill ${barClass}" style="width:${m.masteryPct}%;"></div>
        </div>
        <div class="flex justify-between items-center text-xs text-muted">
          <span>Slides ${esc(m.slideRange)}</span>
          <span>${m.missed > 0 ? `<strong style="color:var(--color-incorrect);">${m.missed} missed</strong>` : m.masteryPct + '% mastered'}</span>
        </div>
      </button>
    `;
  }

  window.AIS.views.dashboard = {
    title: 'Home',
    render
  };
})();
