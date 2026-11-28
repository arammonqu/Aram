/* ==========================================================================
   Application Entry Point — English-First Router + Optional Arabic Overlay
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  const LAB_VIEWS = ['threats', 'org', 'flashcards'];
  let activeView = 'dashboard';
  let lastLabView = 'threats';
  let loadedData = null;
  let lastShowArabic = false;
  let activeSlideJumpTarget = null;
  let currentModalSlideRef = null;
  let slideModalShowAr = false;

  function applyPreferences(prefs) {
    const theme = prefs.theme === 'dark' ? 'dark' : 'light';
    const scale = prefs.fontScale || 'md';
    const showAr = Boolean(prefs.showArabic);

    const prevTheme = document.documentElement.getAttribute('data-theme');
    if (prevTheme && prevTheme !== theme) {
      document.documentElement.classList.add('theme-switching');
      document.documentElement.setAttribute('data-theme', theme);
      void document.documentElement.offsetHeight;
      document.documentElement.classList.remove('theme-switching');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    document.documentElement.setAttribute('data-font-scale', scale);

    const icon = theme === 'dark' ? '☀' : '☾';
    const tBtn = document.getElementById('btn-theme-toggle');
    const sbBtn = document.getElementById('sb-theme-btn');
    if (tBtn) tBtn.textContent = icon;
    if (sbBtn) sbBtn.textContent = icon;

    // Arabic companion toggle pills
    ['btn-ar-toggle', 'sb-ar-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.classList.toggle('ar-active', showAr);
      btn.setAttribute('aria-pressed', String(showAr));
      btn.textContent = showAr ? 'عربي ✓' : 'عربي';
    });

    const arCb = document.getElementById('setting-arabic-toggle');
    if (arCb) arCb.checked = showAr;

    const darkCb = document.getElementById('setting-dark-toggle');
    if (darkCb) darkCb.checked = theme === 'dark';

    const peekCb = document.getElementById('setting-peek-toggle');
    if (peekCb) peekCb.checked = Boolean(prefs.allowExamPeek);

    const fLabel = document.getElementById('modal-font-label');
    if (fLabel) fLabel.textContent = scale.toUpperCase();
  }

  function updateSidebarProgress() {
    if (!loadedData) return;
    const overview = window.AIS.analytics.computeOverview(
      loadedData.questions,
      loadedData.flashcards,
      window.AIS.state.get()
    );
    const c12Pct = document.getElementById('sb-ch12-pct');
    const c12Bar = document.getElementById('sb-ch12-bar');
    const c13Pct = document.getElementById('sb-ch13-pct');
    const c13Bar = document.getElementById('sb-ch13-bar');
    const navCount = document.getElementById('nav-study-count');

    if (c12Pct) c12Pct.textContent = overview.ch12Pct + '%';
    if (c12Bar) c12Bar.style.width = overview.ch12Pct + '%';
    if (c13Pct) c13Pct.textContent = overview.ch13Pct + '%';
    if (c13Bar) c13Bar.style.width = overview.ch13Pct + '%';
    if (navCount) navCount.textContent = String(overview.total);
  }

  function toast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    region.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      if (!el.isConnected) return;
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    const closeBtn = el.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hidden');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
  }

  function anyModalOpen() {
    return Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.classList.contains('hidden'));
  }

  function renderSlideModalContent() {
    if (!loadedData || !currentModalSlideRef) return;
    const extractedEn = window.AIS.mdRenderer.extractSlideSection(loadedData.content, currentModalSlideRef);
    activeSlideJumpTarget = { docKey: extractedEn.docKey, headingId: extractedEn.headingId };

    const titleEl = document.getElementById('slide-ref-title');
    const bodyEl = document.getElementById('slide-ref-body');
    const arToggleBtn = document.getElementById('btn-slide-modal-ar');

    if (titleEl) titleEl.textContent = extractedEn.title;
    if (arToggleBtn) {
      arToggleBtn.classList.toggle('ar-active', slideModalShowAr);
      arToggleBtn.setAttribute('aria-pressed', String(slideModalShowAr));
      arToggleBtn.textContent = slideModalShowAr ? 'عربي ✓' : '+ عربي';
    }

    if (bodyEl) {
      const enHtml = window.AIS.mdRenderer.render(extractedEn.markdown, { highlightQuery: currentModalSlideRef }).html;
      if (slideModalShowAr && loadedData.contentAr) {
        const extractedAr = window.AIS.mdRenderer.extractSlideSection(loadedData.contentAr, currentModalSlideRef);
        const arHtml = window.AIS.mdRenderer.render(extractedAr.markdown, { highlightQuery: currentModalSlideRef }).html;
        const safeRef = window.AIS.mdRenderer.escapeHtml(currentModalSlideRef);
        bodyEl.innerHTML = `
          <div class="md-content">${enHtml}</div>
          <hr style="margin: var(--space-5) 0; border: 0; border-top: 2px dashed var(--color-accent-border);" />
          <div class="text-xs text-strong mb-2" dir="rtl" style="color:var(--color-accent);">الترجمة العربية للشريحة (${safeRef})</div>
          <div class="md-content" dir="rtl" lang="ar">${arHtml}</div>
        `;
      } else {
        bodyEl.innerHTML = `<div class="md-content">${enHtml}</div>`;
      }
    }
  }

  function openSlideReference(slideRef) {
    currentModalSlideRef = slideRef;
    slideModalShowAr = window.AIS.i18n.isArabicOn();
    renderSlideModalContent();
    openModal('slide-ref-modal');
  }

  function bindSlideRefPills(root) {
    if (!root) return;
    root.querySelectorAll('[data-slide-ref]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ref = btn.getAttribute('data-slide-ref');
        if (ref) openSlideReference(ref);
      });
    });
  }

  function renderLabsSubnav(activeLab) {
    return `
      <div class="labs-subnav" role="tablist" aria-label="AIS Labs Navigation">
        <button class="labs-subnav-btn" data-lab-switch="threats" role="tab" aria-selected="${activeLab === 'threats'}">Threat ↔ Control</button>
        <button class="labs-subnav-btn" data-lab-switch="org" role="tab" aria-selected="${activeLab === 'org'}">Org Chart & SoD</button>
        <button class="labs-subnav-btn" data-lab-switch="flashcards" role="tab" aria-selected="${activeLab === 'flashcards'}">Flashcards</button>
      </div>
    `;
  }

  function bindLabsSubnav(root) {
    if (!root) return;
    root.querySelectorAll('[data-lab-switch]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-lab-switch')));
    });
  }

  function updateNavHighlight(viewName) {
    document.querySelectorAll('#sidebar-nav [data-view], #tablet-nav [data-view]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-view') === viewName;
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const isLab = LAB_VIEWS.includes(viewName);
    document.querySelectorAll('#bottom-nav [data-view]').forEach((btn) => {
      const target = btn.getAttribute('data-view');
      const active = target === viewName || (target === 'labs-hub' && isLab);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function navigate(targetView, opts) {
    let viewName = targetView === 'labs-hub' ? lastLabView : targetView;
    if (!window.AIS.views[viewName]) viewName = 'dashboard';
    if (LAB_VIEWS.includes(viewName)) lastLabView = viewName;

    const prev = window.AIS.views[activeView];
    if (prev && typeof prev.unmount === 'function' && activeView !== viewName) {
      prev.unmount();
    }

    activeView = viewName;
    const view = window.AIS.views[viewName];
    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = view.title || 'AIS Study & Exam';

    updateNavHighlight(viewName);

    const mount = document.getElementById('main-content');
    if (mount && loadedData) {
      view.render(
        mount,
        {
          data: loadedData,
          state: window.AIS.state.get(),
          app: window.AIS.app
        },
        opts
      );
      if (!opts || !opts.preserveScroll) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }

  function toggleArabic() {
    const cur = Boolean(window.AIS.state.get().preferences.showArabic);
    window.AIS.state.setPreference('showArabic', !cur);
    toast(!cur ? 'Arabic translation ON (shown alongside English)' : 'Arabic translation OFF (English only)');
  }

  function wireShellControls() {
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.getAttribute('data-view')));
    });

    const on = (id, ev, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(ev, fn);
    };

    // Arabic companion toggles
    on('btn-ar-toggle', 'click', toggleArabic);
    on('sb-ar-btn', 'click', toggleArabic);
    on('setting-arabic-toggle', 'change', (e) => {
      window.AIS.state.setPreference('showArabic', e.target.checked);
      toast(e.target.checked ? 'Arabic translation ON' : 'Arabic translation OFF');
    });
    on('btn-slide-modal-ar', 'click', () => {
      slideModalShowAr = !slideModalShowAr;
      renderSlideModalContent();
    });

    // Theme toggles
    const toggleTheme = () => {
      const cur = window.AIS.state.get().preferences.theme;
      const next = cur === 'dark' ? 'light' : 'dark';
      window.AIS.state.setPreference('theme', next);
      toast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
    };
    on('btn-theme-toggle', 'click', toggleTheme);
    on('sb-theme-btn', 'click', toggleTheme);
    on('setting-dark-toggle', 'change', (e) => {
      window.AIS.state.setPreference('theme', e.target.checked ? 'dark' : 'light');
    });

    // Exam peek default toggle
    on('setting-peek-toggle', 'change', (e) => {
      window.AIS.state.setPreference('allowExamPeek', e.target.checked);
      if (window.AIS.views.exam && typeof window.AIS.views.exam.syncDefaultPeek === 'function') {
        window.AIS.views.exam.syncDefaultPeek(e.target.checked);
      }
      toast(e.target.checked ? 'Answer Peek ON by default' : 'Real Exam Mode ON by default');
    });

    // Font size controls
    const stepFont = (delta) => {
      const next = window.AIS.state.stepFontScale(delta);
      toast('Text size: ' + next.toUpperCase());
    };
    on('btn-font-dec', 'click', () => stepFont(-1));
    on('btn-font-inc', 'click', () => stepFont(1));
    on('modal-font-dec', 'click', () => stepFont(-1));
    on('modal-font-inc', 'click', () => stepFont(1));

    // Modal triggers
    on('btn-settings', 'click', () => openModal('settings-modal'));
    on('sb-settings-btn', 'click', () => openModal('settings-modal'));
    on('btn-shortcuts', 'click', () => openModal('shortcuts-modal'));
    on('sb-shortcuts-btn', 'click', () => openModal('shortcuts-modal'));
    on('btn-open-shortcuts-from-settings', 'click', () => {
      closeModal('settings-modal');
      openModal('shortcuts-modal');
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });

    document.getElementById('btn-open-full-notes').addEventListener('click', () => {
      closeModal('slide-ref-modal');
      if (activeSlideJumpTarget) {
        window.AIS.views.reference.openAt(activeSlideJumpTarget.docKey, activeSlideJumpTarget.headingId);
      }
      navigate('reference');
    });

    // Export progress JSON
    document.getElementById('btn-export-progress').addEventListener('click', () => {
      const json = window.AIS.state.exportJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ais-study-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Progress exported as JSON');
    });

    // Import progress JSON
    const importInput = document.getElementById('input-import-progress');
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = window.AIS.state.importJSON(String(reader.result || ''));
        toast(res.message);
        if (res.ok) {
          if (window.AIS.views.exam && typeof window.AIS.views.exam.resetTransient === 'function') {
            window.AIS.views.exam.resetTransient();
          }
          applyPreferences(window.AIS.state.get().preferences);
          updateSidebarProgress();
          navigate(activeView);
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    // Reset progress two-step inline confirmation
    const reqWrap = document.getElementById('reset-confirm-wrap');
    const actWrap = document.getElementById('reset-confirm-actions');
    document.getElementById('btn-reset-request').addEventListener('click', () => {
      reqWrap.classList.add('hidden');
      actWrap.classList.remove('hidden');
    });
    document.getElementById('btn-reset-cancel').addEventListener('click', () => {
      actWrap.classList.add('hidden');
      reqWrap.classList.remove('hidden');
    });
    document.getElementById('btn-reset-confirm').addEventListener('click', () => {
      window.AIS.state.resetAll();
      if (window.AIS.views.exam && typeof window.AIS.views.exam.resetTransient === 'function') {
        window.AIS.views.exam.resetTransient();
      }
      actWrap.classList.add('hidden');
      reqWrap.classList.remove('hidden');
      updateSidebarProgress();
      closeModal('settings-modal');
      toast('All study progress has been reset');
      navigate('dashboard');
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const inEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);

      if (e.key === 'Escape') {
        if (anyModalOpen()) {
          closeAllModals();
          e.preventDefault();
          return;
        }
        const curView = window.AIS.views[activeView];
        if (curView && typeof curView.handleEscape === 'function' && curView.handleEscape()) {
          e.preventDefault();
        }
        return;
      }

      if (inEditable || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '?') {
        e.preventDefault();
        const m = document.getElementById('shortcuts-modal');
        if (m.classList.contains('hidden')) openModal('shortcuts-modal');
        else closeModal('shortcuts-modal');
        return;
      }

      if (anyModalOpen()) return;

      if (e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleTheme();
        return;
      }

      if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        toggleArabic();
        return;
      }

      const view = window.AIS.views[activeView];
      if (view && typeof view.handleKey === 'function') {
        const handled = view.handleKey(e.key);
        if (handled) e.preventDefault();
      }
    });
  }

  async function init() {
    const initialPrefs = window.AIS.state.get().preferences;
    lastShowArabic = Boolean(initialPrefs.showArabic);
    applyPreferences(initialPrefs);
    wireShellControls();

    window.AIS.state.subscribe((nextState) => {
      const nextShowAr = Boolean(nextState.preferences.showArabic);
      const arChanged = nextShowAr !== lastShowArabic;
      lastShowArabic = nextShowAr;
      applyPreferences(nextState.preferences);
      updateSidebarProgress();
      if (arChanged && loadedData) {
        navigate(activeView, { preserveScroll: true, translationRefresh: true });
      }
    });

    try {
      const raw = await window.AIS.dataLoader.loadAll();
      loadedData = window.AIS.i18n.attachArabicOverlay(raw);
      updateSidebarProgress();
      navigate('dashboard');
    } catch (err) {
      const mount = document.getElementById('main-content');
      if (mount) {
        mount.innerHTML = `<div class="card"><h3 style="color:var(--color-incorrect);">Could not load curriculum data</h3><p class="text-sm text-muted">${String(err)}</p></div>`;
      }
    }
  }

  window.AIS.app = {
    navigate,
    toast,
    toggleArabic,
    openSlideReference,
    bindSlideRefPills,
    renderLabsSubnav,
    bindLabsSubnav
  };

  document.addEventListener('DOMContentLoaded', init);
})();
