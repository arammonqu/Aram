/* ==========================================================================
   js/app.js — Bootstrapping, Hash Routing, Sidebar Sync, Review List & Keys
   ========================================================================== */
(function (App) {
  'use strict';

  let indexData = null;
  let currentRoute = null;

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('btn-sidebar-toggle');
    if (sidebar) sidebar.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('btn-sidebar-toggle');
    if (!sidebar) return;
    const willOpen = !sidebar.classList.contains('is-open');
    sidebar.classList.toggle('is-open', willOpen);
    if (backdrop) backdrop.hidden = !willOpen;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(willOpen));
  }

  function buildSidebar() {
    const nav = document.getElementById('syllabus-nav');
    if (!nav || !indexData) return;
    nav.innerHTML = '';

    for (const ch of indexData.chapters) {
      const group = document.createElement('div');
      group.className = 'nav-chapter-group';

      const header = document.createElement('div');
      header.className = 'nav-chapter-header';
      const enH = document.createElement('span');
      enH.textContent = `Ch. ${ch.number} · ${ch.title.en}`;
      header.appendChild(enH);

      if (ch.title.ar) {
        const arH = document.createElement('span');
        arH.className = 'nav-chapter-ar ar-text lang-ar-only';
        arH.setAttribute('dir', 'rtl');
        arH.textContent = ch.title.ar;
        header.appendChild(arH);
      }
      group.appendChild(header);

      for (const lesson of ch.lessons) {
        const a = document.createElement('a');
        a.href = `#${lesson.id}`;
        a.className = 'nav-lesson-item';
        a.dataset.lessonNav = lesson.id;

        const code = document.createElement('span');
        code.className = 'nav-lesson-code';
        code.textContent = lesson.code;

        const titles = document.createElement('span');
        titles.className = 'nav-lesson-titles';

        const enT = document.createElement('span');
        enT.appendChild(App.MathBidi.renderBilingualInline(lesson.title.en, false));
        titles.appendChild(enT);

        if (lesson.title.ar) {
          const arT = document.createElement('span');
          arT.className = 'nav-lesson-ar ar-text lang-ar-only';
          arT.setAttribute('dir', 'rtl');
          arT.appendChild(App.MathBidi.renderBilingualInline(lesson.title.ar, true));
          titles.appendChild(arT);
        }

        const dot = document.createElement('span');
        dot.className = 'nav-status-dot';
        dot.dataset.lessonDot = lesson.id;
        dot.setAttribute('aria-hidden', 'true');

        a.appendChild(code);
        a.appendChild(titles);
        a.appendChild(dot);
        a.addEventListener('click', closeMobileSidebar);
        group.appendChild(a);
      }

      nav.appendChild(group);
    }
  }

  function syncProgressIndicators() {
    if (!indexData) return;

    // Top bar & mobile sidebar global readiness pill
    const stats = App.State.getStats(indexData.allQuestionIds);
    const label = document.getElementById('readiness-label');
    const fill = document.getElementById('readiness-bar-fill');
    if (label) label.textContent = `${stats.mastered} / ${stats.total} mastered`;
    if (fill) fill.style.width = `${stats.percent}%`;

    const mLabel = document.getElementById('mobile-readiness-label');
    const mFill = document.getElementById('mobile-readiness-fill');
    if (mLabel) mLabel.textContent = `${stats.mastered} / ${stats.total} mastered`;
    if (mFill) mFill.style.width = `${stats.percent}%`;

    // Review list count badge
    const reviewIds = App.State.getReviewIds(indexData.allQuestionIdSet);
    const revBadge = document.getElementById('review-count-badge');
    if (revBadge) {
      revBadge.textContent = String(reviewIds.length);
      revBadge.classList.toggle('is-zero', reviewIds.length === 0);
    }

    // Per-lesson completion dots
    for (const lesson of indexData.lessons) {
      const dot = document.querySelector(`[data-lesson-dot="${lesson.id}"]`);
      if (!dot) continue;
      const qIds = (lesson.questions || []).map((q) => q.id);
      const lStats = App.State.getStats(qIds);
      dot.classList.remove('status-done', 'status-partial', 'status-review');
      if (lStats.review > 0) {
        dot.classList.add('status-review');
        dot.title = `${lStats.review} marked for review`;
      } else if (lStats.total > 0 && lStats.mastered === lStats.total) {
        dot.classList.add('status-done');
        dot.title = 'All questions mastered';
      } else if (lStats.mastered > 0) {
        dot.classList.add('status-partial');
        dot.title = `${lStats.mastered}/${lStats.total} mastered`;
      } else {
        dot.title = 'Not started';
      }
    }

    // Current lesson hero progress badge (if viewing a lesson)
    if (currentRoute && indexData.lessonById.has(currentRoute)) {
      const lesson = indexData.lessonById.get(currentRoute);
      const lStats = App.State.getStats((lesson.questions || []).map((q) => q.id));
      const heroBadge = document.getElementById('lesson-progress-badge');
      if (heroBadge) {
        heroBadge.textContent = `${lStats.mastered} / ${lStats.total} mastered`;
        heroBadge.className = lStats.mastered === lStats.total && lStats.total > 0
          ? 'badge badge-easy'
          : 'badge badge-source';
      }
    }
  }

  function syncLangButtons() {
    const lang = App.State.get().lang;
    document.querySelectorAll('[data-lang-mode]').forEach((btn) => {
      const isAct = btn.getAttribute('data-lang-mode') === lang;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }

  function renderReviewView(mountEl) {
    mountEl.innerHTML = '';

    const reviewIds = App.State.getReviewIds(indexData.allQuestionIdSet);
    const header = document.createElement('header');
    header.className = 'lesson-header-card';

    const h1 = document.createElement('h1');
    h1.className = 'lesson-title-en';
    h1.textContent = `Review List (${reviewIds.length})`;
    header.appendChild(h1);

    header.appendChild(
      App.MathBidi.createBilingualBlock({
        en: 'Questions you flagged as "Review Later". Re-solve them and mark "Got It" to clear this list.',
        ar: 'الأسئلة التي حددتها للمراجعة لاحقاً. أعد حلها واضغط "Got It" عند إتقانها.'
      })
    );
    mountEl.appendChild(header);

    if (reviewIds.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state-card';
      empty.appendChild(
        App.MathBidi.createBilingualBlock({
          en: 'Your review list is empty! Mark any tough practice question with "Review Later" to collect it here.',
          ar: 'قائمة المراجعة فارغة! اضغط "Review Later" على أي سؤال صعب لتجميعه هنا.'
        })
      );
      const backBtn = document.createElement('a');
      backBtn.href = '#ch2-l1';
      backBtn.className = 'btn btn-primary';
      backBtn.style.alignSelf = 'flex-start';
      backBtn.textContent = 'Go to Lesson 2.1 →';
      empty.appendChild(backBtn);
      mountEl.appendChild(empty);
      return;
    }

    const stack = document.createElement('div');
    stack.className = 'practice-stack';
    reviewIds.forEach((id, idx) => {
      const q = indexData.questionById.get(id);
      if (!q) return;
      stack.appendChild(
        App.RenderLesson.renderPracticeCard(q, idx, { showLessonBadge: true })
      );
    });
    mountEl.appendChild(stack);
  }

  function highlightActiveNav(route) {
    document.querySelectorAll('[data-lesson-nav]').forEach((a) => {
      a.classList.toggle('active', a.dataset.lessonNav === route);
    });
    document.querySelectorAll('[data-route]').forEach((a) => {
      a.classList.toggle('active', a.dataset.route === route);
    });
  }

  function navigateFromHash() {
    if (!indexData) return;
    const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
    const fallbackRoute = indexData.lessonById.has(App.State.get().lastRoute)
      ? App.State.get().lastRoute
      : indexData.lessons[0].id;
    const route = rawHash || fallbackRoute;

    if (route !== 'exam') {
      App.ExamMode.stopTimer();
    }

    const stage = document.getElementById('stage-content');
    if (!stage) return;

    currentRoute = route;
    highlightActiveNav(route);
    closeMobileSidebar();

    if (route === 'exam') {
      App.ExamMode.render(indexData, stage);
    } else if (route === 'review') {
      renderReviewView(stage);
    } else if (indexData.lessonById.has(route)) {
      const lesson = indexData.lessonById.get(route);
      App.State.setLastRoute(route);
      App.RenderLesson.renderLesson(lesson, indexData, stage);
    } else {
      window.location.hash = `#${indexData.lessons[0].id}`;
      return;
    }

    syncProgressIndicators();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function wireControls() {
    // Language Switcher
    document.querySelectorAll('[data-lang-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.State.setLang(btn.getAttribute('data-lang-mode'));
      });
    });

    // Theme Toggle
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => App.State.toggleTheme());
    }

    // Mobile Sidebar
    const sidebarToggle = document.getElementById('btn-sidebar-toggle');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    if (sidebarToggle) sidebarToggle.addEventListener('click', toggleMobileSidebar);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    // Reset Progress
    const resetBtn = document.getElementById('btn-reset-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.confirm('Reset all mastered and review progress?')) {
          App.State.resetProgress();
          navigateFromHash();
        }
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (e.key === 'Escape') {
          App.Cheatsheet.close();
          closeMobileSidebar();
        }
        return;
      }

      if (e.key === 'Escape') {
        App.Cheatsheet.close();
        closeMobileSidebar();
        return;
      }

      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        App.Cheatsheet.toggle();
        return;
      }

      if (!indexData || !indexData.lessonById.has(currentRoute)) return;
      const idx = indexData.lessons.findIndex((l) => l.id === currentRoute);
      if (e.key === 'ArrowLeft' && idx > 0 && !e.altKey && !e.ctrlKey) {
        window.location.hash = `#${indexData.lessons[idx - 1].id}`;
      } else if (e.key === 'ArrowRight' && idx >= 0 && idx < indexData.lessons.length - 1 && !e.altKey && !e.ctrlKey) {
        window.location.hash = `#${indexData.lessons[idx + 1].id}`;
      }
    });

    window.addEventListener('hashchange', navigateFromHash);

    App.State.subscribe((_state, changeType) => {
      if (changeType === 'lang') syncLangButtons();
      if (changeType === 'progress') syncProgressIndicators();
    });
  }

  async function boot() {
    syncLangButtons();
    wireControls();

    try {
      indexData = await App.DataLoader.loadAllData();
      buildSidebar();
      App.Cheatsheet.init(indexData);
      syncProgressIndicators();
      navigateFromHash();
    } catch (err) {
      const stage = document.getElementById('stage-content');
      if (stage) {
        stage.innerHTML = `<div class="empty-state-card"><strong>Failed to load course data.</strong><p>${String(err.message || err)}</p></div>`;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.MathExam = window.MathExam || {});
