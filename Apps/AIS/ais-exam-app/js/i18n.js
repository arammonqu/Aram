/* ==========================================================================
   Arabic Companion Translation Helper (English-First LTR Application)
   Keeps all UI & primary curriculum 100% English; attaches optional Arabic
   translations (_ar) to display alongside English whenever toggled on.
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  function isArabicOn() {
    const s = window.AIS.state && window.AIS.state.get();
    return Boolean(s && s.preferences && s.preferences.showArabic);
  }

  function esc(str) {
    return window.AIS.mdRenderer ? window.AIS.mdRenderer.escapeHtml(str) : String(str || '');
  }

  function arInline(text, active) {
    if (!active || !text) return '';
    return `<span class="ar-trans" dir="rtl" lang="ar">${esc(text)}</span>`;
  }

  function arBlock(text, active, extraClass) {
    if (!active || !text) return '';
    return `<div class="ar-trans-block ${extraClass || ''}" dir="rtl" lang="ar">${esc(text)}</div>`;
  }

  /**
   * Attaches `_ar` companion objects onto every English curriculum item
   * while keeping all primary fields strictly in English.
   */
  function attachArabicOverlay(rawData) {
    const ar = rawData.ar || {};
    const arQ = ar.questions || {};
    const arTC = ar.threatsControls || {};
    const arFC = ar.flashcards || {};
    const arOrg = ar.orgCharts || {};

    const questions = rawData.questions.map((q) => {
      const tr = arQ[q.id] || null;
      return { ...q, _ar: tr };
    });

    const threatsControls = rawData.threatsControls.map((act) => {
      const trAct = (arTC.activities && arTC.activities[act.id]) || null;
      const trItems = arTC.items || {};
      return {
        ...act,
        _arTitle: trAct ? trAct.title : null,
        items: act.items.map((it) => ({
          ...it,
          _ar: trItems[it.id] || null
        }))
      };
    });

    const flashcards = rawData.flashcards.map((c) => ({
      ...c,
      _ar: arFC[c.id] || null
    }));

    const cycles = {};
    Object.keys(rawData.orgCharts.cycles || {}).forEach((ck) => {
      const cyc = rawData.orgCharts.cycles[ck];
      const trCyc = (arOrg.cycles && arOrg.cycles[ck]) || null;
      const trNodes = arOrg.nodes || {};
      cycles[ck] = {
        ...cyc,
        _ar: trCyc,
        nodes: cyc.nodes.map((n) => ({
          ...n,
          _ar: trNodes[n.id] || null
        }))
      };
    });

    const sodScenarios = (rawData.orgCharts.sodScenarios || []).map((sc) => ({
      ...sc,
      _ar: (arOrg.sodScenarios && arOrg.sodScenarios[sc.id]) || null
    }));

    return {
      source: rawData.source,
      modules: rawData.modules,
      questions,
      threatsControls,
      flashcards,
      orgCharts: { version: rawData.orgCharts.version, cycles, sodScenarios },
      content: rawData.content,
      contentAr: rawData.contentAr || {}
    };
  }

  window.AIS.i18n = {
    isArabicOn,
    arInline,
    arBlock,
    attachArabicOverlay
  };
})();
