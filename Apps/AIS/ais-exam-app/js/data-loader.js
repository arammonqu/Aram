/* ==========================================================================
   Data Loader — fetch() for HTTP/HTTPS + automatic offline-bundle.js fallback
   Loads canonical English + Arabic i18n overlays with 0 console errors on file://
   ========================================================================== */

(function () {
  'use strict';

  window.AIS = window.AIS || {};

  const MODULES = [
    { id: 'ch12-overview', chapter: 12, label: 'Overview & General Controls', shortLabel: 'Overview', slideRange: '12-3 – 12-8' },
    { id: 'ch12-order', chapter: 12, label: '1. Sales Order Entry', shortLabel: 'Sales Order', slideRange: '12-9 – 12-21' },
    { id: 'ch12-shipping', chapter: 12, label: '2. Shipping', shortLabel: 'Shipping', slideRange: '12-22 – 12-29' },
    { id: 'ch12-billing', chapter: 12, label: '3. Billing & Accounts Receivable', shortLabel: 'Billing & AR', slideRange: '12-30 – 12-38' },
    { id: 'ch12-cash', chapter: 12, label: '4. Cash Collections', shortLabel: 'Cash Collections', slideRange: '12-39 – 12-45' },
    { id: 'ch13-overview', chapter: 13, label: 'Overview & General Controls', shortLabel: 'Overview', slideRange: '13-48 – 13-53' },
    { id: 'ch13-ordering', chapter: 13, label: '1. Ordering Goods & Services', shortLabel: 'Ordering', slideRange: '13-54 – 13-66' },
    { id: 'ch13-receiving', chapter: 13, label: '2. Receiving & Storing Goods', shortLabel: 'Receiving', slideRange: '13-67 – 13-74' },
    { id: 'ch13-invoices', chapter: 13, label: '3. Approving Supplier Invoices', shortLabel: 'Supplier Invoices', slideRange: '13-75 – 13-81' },
    { id: 'ch13-disbursements', chapter: 13, label: '4. Cash Disbursements', shortLabel: 'Cash Disbursements', slideRange: '13-82 – 13-88' }
  ];

  async function fetchJsonWithFallback(url, fallbackValue) {
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (_) {
      return fallbackValue;
    }
  }

  async function fetchTextWithFallback(url, fallbackValue) {
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } catch (_) {
      return fallbackValue;
    }
  }

  let cachedPayload = null;

  async function loadAll() {
    if (cachedPayload) return cachedPayload;

    const offline = window.__AIS_DATA__ || { data: {}, ar: {}, content: {}, contentAr: {} };
    const isFileProtocol = window.location.protocol === 'file:';

    if (isFileProtocol) {
      cachedPayload = {
        source: 'offline-bundle',
        modules: MODULES,
        questions: (offline.data.questions && offline.data.questions.questions) || [],
        threatsControls: (offline.data.threatsControls && offline.data.threatsControls.activities) || [],
        flashcards: (offline.data.flashcards && offline.data.flashcards.cards) || [],
        orgCharts: offline.data.orgCharts || { cycles: {}, sodScenarios: [] },
        ar: offline.ar || {},
        content: {
          ch12: offline.content.ch12 || '',
          ch13: offline.content.ch13 || '',
          comparison: offline.content.comparison || ''
        },
        contentAr: {
          ch12: (offline.contentAr && offline.contentAr.ch12) || '',
          ch13: (offline.contentAr && offline.contentAr.ch13) || '',
          comparison: (offline.contentAr && offline.contentAr.comparison) || ''
        }
      };
      return cachedPayload;
    }

    const [
      questionsJson,
      threatsJson,
      flashcardsJson,
      orgChartsJson,
      arQuestionsJson,
      arThreatsJson,
      arFlashcardsJson,
      arOrgJson,
      ch12Md,
      ch13Md,
      comparisonMd,
      ch12ArMd,
      ch13ArMd,
      comparisonArMd
    ] = await Promise.all([
      fetchJsonWithFallback('data/questions.json', offline.data.questions),
      fetchJsonWithFallback('data/threats-controls.json', offline.data.threatsControls),
      fetchJsonWithFallback('data/flashcards.json', offline.data.flashcards),
      fetchJsonWithFallback('data/org-charts.json', offline.data.orgCharts),
      fetchJsonWithFallback('data/i18n/ar-questions.json', (offline.ar && offline.ar.questions) || {}),
      fetchJsonWithFallback('data/i18n/ar-threats-controls.json', (offline.ar && offline.ar.threatsControls) || {}),
      fetchJsonWithFallback('data/i18n/ar-flashcards.json', (offline.ar && offline.ar.flashcards) || {}),
      fetchJsonWithFallback('data/i18n/ar-org-charts.json', (offline.ar && offline.ar.orgCharts) || {}),
      fetchTextWithFallback('content/ch12-revenue-cycle.md', offline.content.ch12 || ''),
      fetchTextWithFallback('content/ch13-expenditure-cycle.md', offline.content.ch13 || ''),
      fetchTextWithFallback('content/cycle-comparison.md', offline.content.comparison || ''),
      fetchTextWithFallback('content/ar/ch12-revenue-cycle.md', (offline.contentAr && offline.contentAr.ch12) || ''),
      fetchTextWithFallback('content/ar/ch13-expenditure-cycle.md', (offline.contentAr && offline.contentAr.ch13) || ''),
      fetchTextWithFallback('content/ar/cycle-comparison.md', (offline.contentAr && offline.contentAr.comparison) || '')
    ]);

    cachedPayload = {
      source: 'fetch',
      modules: MODULES,
      questions: (questionsJson && questionsJson.questions) || [],
      threatsControls: (threatsJson && threatsJson.activities) || [],
      flashcards: (flashcardsJson && flashcardsJson.cards) || [],
      orgCharts: orgChartsJson || { cycles: {}, sodScenarios: [] },
      ar: {
        questions: arQuestionsJson || {},
        threatsControls: arThreatsJson || {},
        flashcards: arFlashcardsJson || {},
        orgCharts: arOrgJson || {}
      },
      content: {
        ch12: ch12Md || '',
        ch13: ch13Md || '',
        comparison: comparisonMd || ''
      },
      contentAr: {
        ch12: ch12ArMd || '',
        ch13: ch13ArMd || '',
        comparison: comparisonArMd || ''
      }
    };
    return cachedPayload;
  }

  function getModuleById(moduleId) {
    return MODULES.find((m) => m.id === moduleId) || null;
  }

  window.AIS.dataLoader = {
    MODULES,
    loadAll,
    getModuleById
  };
})();
