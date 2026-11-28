/* =========================================================
   Theme-Aware Inline SVG Diagrams & Interactive Org Charts
   (Uses shared always-mounted arrow markers in <body>)
   ========================================================= */

function renderDiagram(diagramId) {
  switch (diagramId) {
    case 'ecosystem': return buildEcosystemSVG();
    case 'rev-context': return buildRevContextSVG();
    case 'rev-pipeline': return buildRevPipelineHTML();
    case 'rev-org': return buildInteractiveOrgHTML('revenue');
    case 'sales-entry': return buildSalesEntrySVG();
    case 'shipping-flow': return buildShippingFlowSVG();
    case 'billing-flow': return buildBillingFlowSVG();
    case 'exp-context': return buildExpContextSVG();
    case 'exp-pipeline': return buildExpPipelineHTML();
    case 'exp-org': return buildInteractiveOrgHTML('expenditure');
    case 'debit-credit-loop': return buildDebitCreditLoopSVG();
    case 'ers-vs-3way': return buildErsVs3WaySVG();
    default: return '';
  }
}

/* 1. Module 1: Cross-Cycle Mirror Ecosystem */
function buildEcosystemSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">How the Revenue &amp; Expenditure Cycles Mirror &amp; Interconnect</span>
        <span class="diagram-hint">Blue = Revenue (Ch 12) &bull; Teal = Expenditure (Ch 13)</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 340" role="img" aria-label="Cross-cycle diagram connecting Revenue Cycle and Expenditure Cycle to Production, Inventory Control, HR/Payroll, and General Ledger">
          <!-- Left: Revenue Cycle -->
          <rect x="20" y="26" width="250" height="288" rx="14" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="145" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="var(--blue-ink)">CHAPTER 12: REVENUE CYCLE</text>
          <text x="145" y="73" text-anchor="middle" font-size="12" class="svg-ar" fill="var(--blue-ink)">دورة الإيرادات (البيع والتحصيل)</text>
          <rect x="40" y="88" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--blue-border)" stroke-width="1.5"/>
          <text x="145" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">1. Sales Order Entry</text>
          <rect x="40" y="136" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--blue-border)" stroke-width="1.5"/>
          <text x="145" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">2. Shipping (Goods Out)</text>
          <rect x="40" y="184" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--blue-border)" stroke-width="1.5"/>
          <text x="145" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">3. Billing &amp; AR</text>
          <rect x="40" y="232" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--blue-border)" stroke-width="1.5"/>
          <text x="145" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">4. Cash Collections (Cash In)</text>
          <text x="145" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">External Partner: CUSTOMERS</text>

          <!-- Right: Expenditure Cycle -->
          <rect x="610" y="26" width="250" height="288" rx="14" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="735" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="var(--teal-ink)">CHAPTER 13: EXPENDITURE</text>
          <text x="735" y="73" text-anchor="middle" font-size="12" class="svg-ar" fill="var(--teal-ink)">دورة النفقات (الشراء والصرف)</text>
          <rect x="630" y="88" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" stroke-width="1.5"/>
          <text x="735" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">1. Ordering Goods &amp; Services</text>
          <rect x="630" y="136" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" stroke-width="1.5"/>
          <text x="735" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">2. Receiving &amp; Storing (Goods In)</text>
          <rect x="630" y="184" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" stroke-width="1.5"/>
          <text x="735" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">3. Approving Supplier Invoices</text>
          <rect x="630" y="232" width="210" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--teal-border)" stroke-width="1.5"/>
          <text x="735" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">4. Cash Disbursements (Cash Out)</text>
          <text x="735" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="var(--teal)">External Partner: SUPPLIERS</text>

          <!-- Center Shared Cycles -->
          <rect x="335" y="34" width="210" height="58" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/>
          <text x="440" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--purple-ink)">General Ledger &amp; Reporting</text>
          <text x="440" y="77" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--purple-ink)">الأستاذ العام وإعداد التقارير</text>

          <rect x="335" y="114" width="210" height="58" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="440" y="139" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--amber-ink)">Production &amp; Inventory Control</text>
          <text x="440" y="157" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--amber-ink)">دورة الإنتاج ومراقبة المخزون</text>

          <rect x="335" y="194" width="210" height="54" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
          <text x="440" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">HR / Payroll Cycle</text>
          <text x="440" y="235" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">الموارد البشرية والرواتب</text>

          <rect x="335" y="268" width="210" height="44" rx="22" fill="var(--bg-elevated)" stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="440" y="287" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">DIRECT MIRROR LINK</text>
          <text x="440" y="302" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Back Orders &rarr; Receipt of Goods</text>

          <!-- Arrows -->
          <line x1="270" y1="63" x2="332" y2="63" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>
          <text x="301" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--blue)">Sales</text>

          <line x1="610" y1="63" x2="548" y2="63" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-teal)"/>
          <text x="579" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--teal)">Purch/Pay</text>

          <line x1="270" y1="143" x2="332" y2="143" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)" marker-start="url(#arr-amber)"/>
          <line x1="610" y1="143" x2="548" y2="143" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)" marker-start="url(#arr-amber)"/>

          <line x1="270" y1="221" x2="332" y2="221" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
          <text x="301" y="213" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--purple)">Comm.</text>

          <line x1="270" y1="290" x2="332" y2="290" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>
          <line x1="548" y1="290" x2="607" y2="290" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-teal)" marker-start="url(#arr-teal)"/>
        </svg>
      </div>
    </div>
  `;
}

/* 2. Module 2: Revenue Cycle Context DFD */
function buildRevContextSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Revenue Cycle Context Diagram (Slide 12-3)</span>
        <span class="diagram-hint">External Parties &amp; Internal Accounting Cycles</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 390" role="img" aria-label="Revenue Cycle Context DFD">
          <circle cx="465" cy="185" r="56" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2.5"/>
          <text x="465" y="178" text-anchor="middle" font-size="14" font-weight="800" fill="var(--blue-ink)">Revenue</text>
          <text x="465" y="196" text-anchor="middle" font-size="14" font-weight="800" fill="var(--blue-ink)">Cycle</text>
          <text x="465" y="214" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--blue-ink)">دورة الإيرادات</text>

          <rect x="20" y="150" width="110" height="70" rx="10" fill="var(--bg-subtle)" stroke="var(--blue)" stroke-width="2"/>
          <text x="75" y="182" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Customer</text>
          <text x="75" y="201" text-anchor="middle" font-size="11.5" class="svg-ar" fill="var(--svg-muted)">العميل</text>

          <rect x="220" y="155" width="96" height="60" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
          <text x="268" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="var(--amber-ink)">Carrier</text>
          <text x="268" y="201" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--amber-ink)">شركة الشحن</text>

          <rect x="735" y="22" width="120" height="58" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="795" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="var(--teal-ink)">Bank</text>
          <text x="795" y="66" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">البنك</text>

          <rect x="685" y="120" width="170" height="68" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/>
          <text x="770" y="146" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--purple-ink)">General Ledger &amp;</text>
          <text x="770" y="162" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--purple-ink)">Reporting System</text>
          <text x="770" y="179" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--purple-ink)">الأستاذ العام والتقارير</text>

          <rect x="685" y="220" width="170" height="68" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/>
          <text x="770" y="245" text-anchor="middle" font-size="12" font-weight="800" fill="var(--purple-ink)">Human Resources /</text>
          <text x="770" y="261" text-anchor="middle" font-size="12" font-weight="800" fill="var(--purple-ink)">Payroll Cycle</text>
          <text x="770" y="278" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--purple-ink)">الموارد البشرية والرواتب</text>

          <rect x="260" y="314" width="150" height="60" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="335" y="341" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--teal-ink)">Expenditure Cycle</text>
          <text x="335" y="359" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">دورة النفقات</text>

          <rect x="520" y="314" width="150" height="60" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="595" y="341" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--teal-ink)">Production Cycle</text>
          <text x="595" y="359" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">دورة الإنتاج</text>

          <path d="M 55 150 L 55 48 L 465 48 L 465 126" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="255" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Inquiries <tspan class="svg-ar">(استفسارات)</tspan></text>

          <path d="M 80 150 L 80 80 L 445 80 L 445 130" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="255" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Orders <tspan class="svg-ar">(الطلبات)</tspan></text>

          <path d="M 105 150 L 105 112 L 420 112 L 420 144" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="255" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Payments <tspan class="svg-ar">(المدفوعات)</tspan></text>

          <line x1="409" y1="185" x2="320" y2="185" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
          <text x="364" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Bill of Lading</text>
          <text x="364" y="199" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Packing Slip</text>

          <line x1="220" y1="185" x2="134" y2="185" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
          <text x="176" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Bill of Lading</text>
          <text x="176" y="199" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Packing Slip</text>

          <path d="M 420 226 L 420 250 L 95 250 L 95 224" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="255" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Responses to Inquiries <tspan class="svg-ar">(الردود)</tspan></text>

          <path d="M 435 236 L 435 280 L 65 280 L 65 224" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="255" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Invoices <tspan class="svg-ar">(الفواتير)</tspan></text>

          <path d="M 505 144 L 610 40 L 731 40" fill="none" stroke="var(--teal)" stroke-width="1.9" marker-end="url(#arr-teal)"/>
          <text x="655" y="33" text-anchor="middle" font-size="11" font-weight="700" fill="var(--teal-ink)">Deposits <tspan class="svg-ar">(إيداعات)</tspan></text>

          <path d="M 735 66 L 625 66 L 515 154" fill="none" stroke="var(--teal)" stroke-width="1.9" marker-end="url(#arr-teal)"/>
          <text x="665" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="var(--teal-ink)">Statements <tspan class="svg-ar">(كشوف)</tspan></text>

          <line x1="521" y1="168" x2="681" y2="154" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
          <text x="602" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="var(--purple-ink)">Sales <tspan class="svg-ar">(المبيعات)</tspan></text>

          <line x1="515" y1="215" x2="681" y2="254" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
          <text x="602" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="var(--purple-ink)">Commissions <tspan class="svg-ar">(العمولات)</tspan></text>

          <path d="M 410 332 L 448 332 L 448 245" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="355" y="304" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Info About Goods Available</text>

          <path d="M 520 332 L 482 332 L 482 245" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="580" y="304" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Info About Goods Available</text>

          <path d="M 465 241 L 465 352 L 414 352" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <path d="M 465 352 L 516 352" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="465" y="379" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--blue-ink)">Production &amp; Purchasing Needs (Back Orders)</text>
        </svg>
      </div>
    </div>
  `;
}

/* 3. Module 2: Interactive 4-Activity Revenue Pipeline */
function buildRevPipelineHTML() {
  const steps = [
    { num: 'Step 1', title: 'Sales Order Entry', ar: 'إدخال طلبات البيع', dept: 'Sales Order (VP Marketing)', mod: 5, docs: 'Sales Order, Picking Ticket, Back Order' },
    { num: 'Step 2', title: 'Shipping', ar: 'الشحن', dept: 'Warehouse & Shipping (VP Mfg)', mod: 7, docs: 'Packing Slip, Bill of Lading, Freight Bill' },
    { num: 'Step 3', title: 'Billing & AR', ar: 'الفوترة والذمم المدينة', dept: 'Billing & AR (Controller)', mod: 8, docs: 'Sales Invoice, Remittance Advice, Statement' },
    { num: 'Step 4', title: 'Cash Collections', ar: 'تحصيل النقدية', dept: 'Cashier (Treasurer)', mod: 10, docs: 'Remittance List, Lockbox / EFT / FEDI' }
  ];
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">4-Activity Revenue Pipeline (Slide 12-6)</span>
        <span class="diagram-hint">Click any step to jump to its module</span>
      </div>
      <div class="pipeline-steps">
        ${steps.map(s => `
          <button class="pipe-step" data-jump-mod="${s.mod}">
            <div class="pipe-step-num">${s.num} &rarr; Mod ${s.mod}</div>
            <div class="pipe-step-title">${s.title}</div>
            <div class="pipe-step-ar ar-only">${s.ar}</div>
            <div class="pipe-step-sub"><strong>Dept:</strong> ${s.dept}</div>
            <div class="pipe-step-sub" style="margin-top:3px;"><strong>Docs:</strong> ${s.docs}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

/* 4 & 10. Interactive SoD Org Charts (Modules 3 & 12) */
function buildInteractiveOrgHTML(cycle) {
  const data = ORG_CHARTS[cycle];
  const isRev = cycle === 'revenue';
  const defaultId = isRev ? 'sales-order' : 'purchasing';
  const colorMap = {
    executive: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple-ink)' },
    authorization: { fill: 'var(--blue-soft)', stroke: 'var(--blue)', text: 'var(--blue-ink)' },
    custody: { fill: 'var(--amber-soft)', stroke: 'var(--amber)', text: 'var(--amber-ink)' },
    recording: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal-ink)' }
  };

  const svg = isRev ? `
    <svg class="ais-svg" viewBox="0 0 880 355" role="img" aria-label="Interactive Revenue Cycle Organization Chart">
      <path d="M440 56 V78 M155 78 H710 M155 78 V98 M405 78 V98 M710 78 V98" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M155 148 V170 M88 170 H222 M88 170 V190 M222 170 V190" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M405 148 V170 M348 170 H462 M348 170 V190 M462 170 V190" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M710 148 V170 M610 170 H805 M610 170 V190 M805 170 V190" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M610 242 V264 M560 264 H664 M560 264 V284 M664 264 V284" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M805 242 V264 M757 264 H840 M757 264 V284 M840 264 V284" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      ${renderOrgNodes(data.nodes, colorMap, defaultId)}
    </svg>
  ` : `
    <svg class="ais-svg" viewBox="0 0 880 355" role="img" aria-label="Interactive Expenditure Cycle Organization Chart">
      <path d="M440 56 V78 M275 78 H685 M275 78 V98 M685 78 V98" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M275 148 V170 M110 170 H440 M110 170 V190 M275 170 V190 M440 170 V190" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M685 148 V170 M605 170 H765 M605 170 V190 M765 170 V190" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M605 242 V284" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      <path d="M765 242 V284" fill="none" stroke="var(--svg-line)" stroke-width="2"/>
      ${renderOrgNodes(data.nodes, colorMap, defaultId)}
    </svg>
  `;

  const initNode = data.nodes.find(n => n.id === defaultId) || data.nodes[0];

  return `
    <div class="diagram-card org-widget" data-org-cycle="${cycle}">
      <div class="diagram-header">
        <span class="diagram-title">${isRev ? 'Revenue Cycle Org Chart' : 'Expenditure Cycle Org Chart'}</span>
        <span class="diagram-hint">Click any box to see duties &amp; SoD rules</span>
      </div>
      <div class="org-filters" role="group" aria-label="Filter by role type">
        <button class="org-filter-btn active" data-sod="all">All Roles</button>
        <button class="org-filter-btn" data-sod="authorization">Authorization <span class="ar-only">(تفويض)</span></button>
        <button class="org-filter-btn" data-sod="custody">Custody <span class="ar-only">(حيازة)</span></button>
        <button class="org-filter-btn" data-sod="recording">Recording <span class="ar-only">(تسجيل)</span></button>
      </div>
      <div class="svg-scroll">${svg}</div>
      <div class="org-inspector" data-org-inspector="${cycle}">
        ${renderOrgInspectorContent(initNode)}
      </div>
    </div>
  `;
}

function renderOrgNodes(nodes, colorMap, selectedId) {
  return nodes.map(n => {
    const c = colorMap[n.sod] || colorMap.executive;
    const sel = n.id === selectedId ? ' selected' : '';
    const lines = n.svgLines || [n.name.en];
    const textY = lines.length === 1 ? n.y + 27 : n.y + 21;
    const badgeLabel = n.sod === 'authorization' ? 'AUTH' : n.sod === 'custody' ? 'CUSTODY' : n.sod === 'recording' ? 'RECORD' : 'EXEC';
    return `
      <g class="org-node${sel}" data-node-id="${n.id}" data-sod="${n.sod}" tabindex="0" role="button" aria-label="${escapeHtml(n.name.en)} - ${n.sod}">
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="9" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8"/>
        ${lines.map((ln, idx) => `<text x="${n.x + n.w / 2}" y="${textY + idx * 14}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${c.text}">${escapeHtml(ln)}</text>`).join('')}
        <text x="${n.x + n.w / 2}" y="${n.y + n.h - 6}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${c.stroke}" opacity="0.9">${badgeLabel}</text>
      </g>
    `;
  }).join('');
}

function renderOrgInspectorContent(node) {
  const sodNames = {
    authorization: { en: 'Authorization', ar: 'تفويض' },
    custody: { en: 'Asset Custody', ar: 'حيازة أصول' },
    recording: { en: 'Recording', ar: 'تسجيل محاسبي' },
    executive: { en: 'Executive', ar: 'إدارة عليا' }
  };
  const s = sodNames[node.sod] || sodNames.executive;
  return `
    <div class="org-insp-top">
      <div class="org-insp-name">${escapeHtml(node.name.en)}<span class="org-insp-ar-name ar-only" dir="rtl">${escapeHtml(node.name.ar)}</span></div>
      <span class="sod-pill sod-${node.sod}">${s.en}</span>
    </div>
    <div class="org-insp-meta">
      <strong>Reports to:</strong> ${escapeHtml(node.reportsTo.en)}
      <span class="ar-inline" dir="rtl"><strong>يتبع إدارياً لـ:</strong> ${escapeHtml(node.reportsTo.ar)}</span>
    </div>
    <div class="bi-card tone-purple" style="margin-bottom:0;">
      <div class="bi-en">
        <div class="point-lead">Key Duties</div>
        <div class="point-body">${escapeHtml(node.duties.en)}</div>
      </div>
      <div class="bi-ar">
        <strong style="display:block;margin-bottom:2px;">المهام الأساسية</strong>
        ${escapeHtml(node.duties.ar)}
      </div>
    </div>
    ${node.trap ? `
      <div class="org-insp-trap">
        <strong>Exam Trap:</strong> ${escapeHtml(node.trap.en)}
        <span class="ar-inline" dir="rtl"><strong>فخ امتحان:</strong> ${escapeHtml(node.trap.ar)}</span>
      </div>
    ` : ''}
  `;
}

/* 5. Module 5: Sales Order Entry Process Flow */
function buildSalesEntrySVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Sales Order Entry &amp; Back-Order Flow (Slides 12-11 &amp; 12-17)</span>
        <span class="diagram-hint">Steps 1.1 &rarr; 1.2 &rarr; 1.3 + Continuous 1.4 Inquiries</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 280" role="img" aria-label="Sales Order Entry 4-step flow">
          <rect x="18" y="34" width="160" height="78" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="98" y="57" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">STEP 1.1</text>
          <text x="98" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Take Customer Order</text>
          <text x="98" y="95" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">استلام طلب العميل</text>

          <rect x="218" y="34" width="170" height="78" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="303" y="57" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">STEP 1.2</text>
          <text x="303" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Check &amp; Approve Credit</text>
          <text x="303" y="95" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">فحص واعتماد الائتمان</text>

          <rect x="428" y="34" width="180" height="78" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="518" y="57" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">STEP 1.3</text>
          <text x="518" y="75" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Check Inventory Avail.</text>
          <text x="518" y="95" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">فحص توفر المخزون</text>

          <rect x="652" y="16" width="210" height="104" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="757" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--teal-ink)">IF ENOUGH INVENTORY</text>
          <text x="757" y="56" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">1. Complete Sales Order &amp; Update Qty</text>
          <text x="757" y="73" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">2. Notify Shipping, Warehouse, Billing</text>
          <text x="757" y="90" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">3. Send Customer Acknowledgment</text>
          <text x="757" y="109" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--teal-ink)">تأكيد الطلب وإشعار الأقسام والعميل</text>

          <rect x="652" y="144" width="210" height="114" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
          <text x="757" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--amber-ink)">IF NOT ENOUGH &rarr; BACK ORDER</text>
          <text x="757" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Manufacturing: Notify Production</text>
          <text x="757" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">Retail: Notify Purchasing</text>
          <text x="757" y="226" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--amber-ink)">طلب مؤجل: تصنيع (الإنتاج) / تجزئة (المشتريات)</text>

          <rect x="18" y="164" width="370" height="90" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="203" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="var(--purple)">STEP 1.4 (BEFORE OR AFTER ORDER)</text>
          <text x="203" y="208" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Respond to Customer Inquiries (Sales Order / Customer Service)</text>
          <text x="203" y="227" text-anchor="middle" font-size="11" fill="var(--svg-muted)">Supported by CRM Systems &amp; Well-Designed Websites</text>
          <text x="203" y="244" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--purple-ink)">الرد على استفسارات العملاء باستخدام أنظمة CRM</text>

          <rect x="428" y="164" width="180" height="90" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.6"/>
          <text x="518" y="189" text-anchor="middle" font-size="11" font-weight="800" fill="var(--red-ink)">CREDIT REJECTED?</text>
          <text x="518" y="209" text-anchor="middle" font-size="11" fill="var(--svg-text)">Order stops &rarr; Rejected Order</text>
          <text x="518" y="226" text-anchor="middle" font-size="11" fill="var(--svg-text)">sent back to Customer</text>
          <text x="518" y="244" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--red-ink)">رفض الطلب وإعادته للعميل</text>

          <line x1="178" y1="73" x2="214" y2="73" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <line x1="388" y1="73" x2="424" y2="73" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <line x1="608" y1="62" x2="648" y2="62" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-teal)"/>
          <path d="M 608 92 L 628 92 L 628 198 L 648 198" fill="none" stroke="var(--amber)" stroke-width="2.2" marker-end="url(#arr-amber)"/>
          <path d="M 303 112 L 303 140 L 518 140 L 518 160" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-red)"/>
        </svg>
      </div>
    </div>
  `;
}

/* 6. Module 7: Shipping Flow */
function buildShippingFlowSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Shipping Flow &amp; 3-Way Quantity Check (Slides 12-22, 25–27)</span>
        <span class="diagram-hint">Warehouse &amp; Shipping hold Inventory Custody under VP of Manufacturing</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 230" role="img" aria-label="Shipping flow">
          <rect x="16" y="54" width="160" height="106" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
          <text x="96" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="var(--amber-ink)">TRIGGER DOC</text>
          <text x="96" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Picking Ticket</text>
          <text x="96" y="117" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Printed by Sales Order</text>
          <text x="96" y="133" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Items &amp; Quantities</text>
          <text x="96" y="150" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--amber-ink)">أمر التجهيز والالتقاط</text>

          <rect x="218" y="42" width="185" height="130" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="310" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">STEP 2.1 &middot; WAREHOUSE</text>
          <text x="310" y="85" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Pick &amp; Pack Order</text>
          <text x="310" y="106" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Record qty picked on ticket</text>
          <text x="310" y="124" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Transfer goods to Shipping</text>
          <text x="310" y="148" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--blue-ink)">التقاط البضاعة وتسليمها للشحن</text>

          <rect x="445" y="28" width="205" height="158" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="547" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">STEP 2.2 &middot; SHIPPING DEPT</text>
          <text x="547" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">3-Way Quantity Check</text>
          <text x="547" y="92" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">1. Physical count of inventory</text>
          <text x="547" y="109" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">2. Quantities on Picking Ticket</text>
          <text x="547" y="126" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">3. Quantities on Sales Order</text>
          <text x="547" y="147" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--teal)">Updates Qty-on-Hand online</text>
          <text x="547" y="168" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--blue-ink)">مطابقة ثلاثية وتحديث المخزون</text>

          <rect x="690" y="24" width="174" height="166" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="777" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="var(--teal-ink)">SHIPMENT DOCS</text>
          <text x="777" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">&bull; Packing Slip</text>
          <text x="777" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">&bull; Bill of Lading</text>
          <text x="777" y="103" text-anchor="middle" font-size="9.8" fill="var(--svg-muted)">(Legal transit contract)</text>
          <text x="777" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">&bull; Freight Bill</text>
          <text x="777" y="146" text-anchor="middle" font-size="10.3" font-weight="700" fill="var(--blue)">Copies &rarr; Carrier &amp; Billing</text>
          <text x="777" y="168" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--teal-ink)">قائمة التعبئة وبوليصة الشحن</text>

          <line x1="176" y1="107" x2="214" y2="107" stroke="var(--amber)" stroke-width="2.2" marker-end="url(#arr-amber)"/>
          <line x1="403" y1="107" x2="441" y2="107" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#arr-blue)"/>
          <line x1="650" y1="107" x2="686" y2="107" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-teal)"/>
        </svg>
      </div>
    </div>
  `;
}

/* 7. Module 8: Billing & AR Flow */
function buildBillingFlowSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Billing &amp; Accounts Receivable Flow (Slide 12-30)</span>
        <span class="diagram-hint">3.1 Invoicing &amp; 3.2 Updating AR (both under Controller)</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 230" role="img" aria-label="Billing flow">
          <rect x="18" y="24" width="165" height="62" rx="9" fill="var(--bg-subtle)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="100" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">Sales Order Entry</text>
          <text x="100" y="66" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Prices &amp; Sales Terms</text>

          <rect x="18" y="138" width="165" height="62" rx="9" fill="var(--bg-subtle)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="100" y="163" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">Shipping Dept.</text>
          <text x="100" y="180" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Packing Slip &amp; Bill of Lading</text>

          <rect x="236" y="48" width="188" height="126" rx="12" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2.2"/>
          <text x="330" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">TASK 3.1</text>
          <text x="330" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Invoicing</text>
          <text x="330" y="112" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Creates Sales Invoice</text>
          <text x="330" y="128" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(Amount + Where to Pay)</text>
          <text x="330" y="152" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--blue-ink)">إصدار فاتورة المبيعات</text>

          <rect x="476" y="48" width="196" height="126" rx="12" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2.2"/>
          <text x="574" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="var(--teal)">TASK 3.2</text>
          <text x="574" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Update Accounts Rec.</text>
          <text x="574" y="112" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Debit: Customer Invoices</text>
          <text x="574" y="128" text-anchor="middle" font-size="10.8" fill="var(--svg-text)">Credit: Remittance List</text>
          <text x="574" y="152" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">تحديث حسابات الذمم المدينة</text>

          <rect x="716" y="24" width="148" height="68" rx="9" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="790" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--amber-ink)">Customer</text>
          <text x="790" y="65" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">Invoice / Monthly Stmt</text>
          <text x="790" y="81" text-anchor="middle" font-size="10" class="svg-ar" fill="var(--amber-ink)">الفاتورة أو الكشف الشهري</text>

          <rect x="716" y="132" width="148" height="68" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/>
          <text x="790" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="var(--purple-ink)">General Ledger</text>
          <text x="790" y="173" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">Sales &amp; AR Control</text>
          <text x="790" y="189" text-anchor="middle" font-size="10" class="svg-ar" fill="var(--purple-ink)">مطابقة الأستاذ العام</text>

          <path d="M 183 55 L 210 55 L 210 92 L 232 92" fill="none" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>
          <path d="M 183 169 L 210 169 L 210 132 L 232 132" fill="none" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
          <line x1="424" y1="111" x2="472" y2="111" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-teal)"/>
          <path d="M 672 90 L 694 90 L 694 58 L 712 58" fill="none" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
          <path d="M 672 132 L 694 132 L 694 166 L 712 166" fill="none" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
        </svg>
      </div>
    </div>
  `;
}

/* 8. Module 11: Expenditure Cycle Context DFD */
function buildExpContextSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Expenditure Cycle Context Diagram (Slide 13-48)</span>
        <span class="diagram-hint">Vendors (Suppliers) &amp; Internal Requestors</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 380" role="img" aria-label="Expenditure Cycle Context DFD">
          <circle cx="435" cy="185" r="58" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2.5"/>
          <text x="435" y="177" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--teal-ink)">Expenditure</text>
          <text x="435" y="195" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--teal-ink)">Cycle</text>
          <text x="435" y="213" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">دورة النفقات</text>

          <rect x="20" y="148" width="128" height="72" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)" stroke-width="2"/>
          <text x="84" y="180" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">Vendors</text>
          <text x="84" y="196" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(Suppliers)</text>
          <text x="84" y="211" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">المورّدون</text>

          <rect x="75" y="294" width="195" height="66" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/>
          <text x="172" y="319" text-anchor="middle" font-size="12" font-weight="800" fill="var(--purple-ink)">General Ledger &amp;</text>
          <text x="172" y="335" text-anchor="middle" font-size="12" font-weight="800" fill="var(--purple-ink)">Reporting System</text>
          <text x="172" y="352" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--purple-ink)">الأستاذ العام والتقارير</text>

          <rect x="690" y="22" width="170" height="58" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="775" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--blue-ink)">Revenue Cycle</text>
          <text x="775" y="66" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--blue-ink)">دورة الإيرادات</text>

          <rect x="690" y="106" width="170" height="58" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="775" y="132" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--amber-ink)">Inventory Control</text>
          <text x="775" y="150" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--amber-ink)">مراقبة المخزون</text>

          <rect x="690" y="190" width="170" height="58" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
          <text x="775" y="216" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-text)">Various Departments</text>
          <text x="775" y="234" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">الأقسام المختلفة</text>

          <rect x="690" y="274" width="170" height="58" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="775" y="300" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--amber-ink)">Production Cycle</text>
          <text x="775" y="318" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--amber-ink)">دورة الإنتاج</text>

          <path d="M 65 148 L 65 56 L 435 56 L 435 123" fill="none" stroke="var(--teal)" stroke-width="1.9" marker-end="url(#arr-teal)"/>
          <text x="245" y="49" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Goods and Services <tspan class="svg-ar">(البضائع والخدمات)</tspan></text>

          <path d="M 105 148 L 105 94 L 412 94 L 412 132" fill="none" stroke="var(--teal)" stroke-width="1.9" marker-end="url(#arr-teal)"/>
          <text x="245" y="87" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Invoices <tspan class="svg-ar">(فواتير الموردين)</tspan></text>

          <path d="M 392 224 L 392 238 L 106 238 L 106 224" fill="none" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#arr-blue)"/>
          <text x="255" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Purchase Orders <tspan class="svg-ar">(أوامر الشراء)</tspan></text>

          <path d="M 412 238 L 412 268 L 65 268 L 65 224" fill="none" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#arr-blue)"/>
          <text x="255" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Payments <tspan class="svg-ar">(المدفوعات)</tspan></text>

          <path d="M 426 242 Q 395 327 274 327" fill="none" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
          <text x="366" y="316" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--purple-ink)">Purchase &amp;</text>
          <text x="366" y="331" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--purple-ink)">Payments Data</text>

          <path d="M 690 42 Q 565 55 478 144" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="580" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--blue-ink)">Back Orders</text>
          <path d="M 488 156 Q 580 86 686 64" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="598" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Receipt of Goods</text>

          <line x1="690" y1="126" x2="495" y2="168" stroke="var(--amber)" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <text x="598" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Purchase Needs</text>
          <line x1="495" y1="178" x2="686" y2="148" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="602" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Receipt of Goods</text>

          <line x1="690" y1="210" x2="495" y2="195" stroke="var(--svg-line)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <text x="602" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-text)">Purchase Needs</text>
          <line x1="493" y1="206" x2="686" y2="232" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="600" y="234" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Receipt of Goods</text>

          <path d="M 690 294 Q 570 280 480 226" fill="none" stroke="var(--amber)" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <text x="598" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">Raw Material Needs</text>
          <path d="M 465 236 Q 555 316 686 318" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-teal)"/>
          <text x="580" y="328" text-anchor="middle" font-size="10" font-weight="700" fill="var(--teal-ink)">Receipt of Goods</text>
        </svg>
      </div>
    </div>
  `;
}

/* 9. Module 11: Interactive 4-Activity Expenditure Pipeline */
function buildExpPipelineHTML() {
  const steps = [
    { num: 'Step 1', title: 'Ordering Goods & Services', ar: 'طلب المواد واللوازم والخدمات', dept: 'Purchasing (VP Mfg)', mod: 14, docs: 'Purchase Requisition &rarr; Purchase Order' },
    { num: 'Step 2', title: 'Receiving & Storing', ar: 'الاستلام والتخزين', dept: 'Receiving & Stores', mod: 16, docs: 'Receiving Report, Debit Memo' },
    { num: 'Step 3', title: 'Approving Invoices', ar: 'اعتماد فواتير الموردين', dept: 'Accounts Payable (Controller)', mod: 17, docs: '3-Way Match / ERS, Voucher' },
    { num: 'Step 4', title: 'Cash Disbursements', ar: 'صرف النقدية للموردين', dept: 'Cashier (Treasurer)', mod: 18, docs: 'Voucher Package &rarr; Check / EFT' }
  ];
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">4-Activity Expenditure Pipeline (Slide 13-51)</span>
        <span class="diagram-hint">Click any step to jump to its module</span>
      </div>
      <div class="pipeline-steps">
        ${steps.map(s => `
          <button class="pipe-step" data-jump-mod="${s.mod}">
            <div class="pipe-step-num" style="color:var(--teal);">${s.num} &rarr; Mod ${s.mod}</div>
            <div class="pipe-step-title">${s.title}</div>
            <div class="pipe-step-ar ar-only">${s.ar}</div>
            <div class="pipe-step-sub"><strong>Dept:</strong> ${s.dept}</div>
            <div class="pipe-step-sub" style="margin-top:3px;"><strong>Docs:</strong> ${s.docs}</div>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

/* 11. Module 16: Receiving Exceptions & Debit Memo -> Credit Memo Loop */
function buildDebitCreditLoopSVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Receiving Exceptions &amp; 3-Copy Debit Memo Workflow (Slide 13-71)</span>
        <span class="diagram-hint">Purchasing Agent resolves exceptions with the Supplier</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 285" role="img" aria-label="Debit Memo to Credit Memo workflow">
          <rect x="16" y="34" width="188" height="196" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="2"/>
          <text x="110" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--red-ink)">3 RECEIVING EXCEPTIONS</text>
          <rect x="30" y="72" width="160" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--red-border)"/>
          <text x="110" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">1. Wrong Quantity</text>
          <rect x="30" y="120" width="160" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--red-border)"/>
          <text x="110" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">2. Damaged Goods</text>
          <rect x="30" y="168" width="160" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--red-border)"/>
          <text x="110" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">3. Inferior Quality</text>

          <rect x="248" y="56" width="194" height="152" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2.2"/>
          <text x="345" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="var(--amber-ink)">PURCHASING AGENT</text>
          <text x="345" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="var(--svg-text)">Prepares Debit Memo</text>
          <text x="345" y="120" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">After supplier agrees to</text>
          <text x="345" y="135" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">return or discount</text>
          <text x="345" y="157" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--amber-ink)">(Qty discrepancies: supplier</text>
          <text x="345" y="171" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--amber-ink)">allows invoice adjustment)</text>
          <text x="345" y="194" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--amber-ink)">إعداد إشعار مدين (3 نسخ)</text>

          <rect x="498" y="18" width="190" height="74" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="2"/>
          <text x="593" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--blue)">COPY 1 &rarr; SUPPLIER</text>
          <text x="593" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Requests adjustment</text>
          <text x="593" y="77" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--blue-ink)">نسخة للمورّد</text>

          <rect x="720" y="18" width="144" height="74" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
          <text x="792" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--teal-ink)">RETURNS</text>
          <text x="792" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-text)">Credit Memo</text>
          <text x="792" y="78" text-anchor="middle" font-size="10.5" class="svg-ar" fill="var(--teal-ink)">إشعار دائن تأكيدي</text>

          <rect x="498" y="106" width="366" height="66" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.8"/>
          <text x="681" y="129" text-anchor="middle" font-size="11" font-weight="800" fill="var(--purple-ink)">COPY 2 &rarr; ACCOUNTS PAYABLE <tspan class="svg-ar">(الذمم الدائنة)</tspan></text>
          <text x="681" y="149" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">Adjusts (reduces) the Accounts Payable balance owed to supplier</text>

          <rect x="498" y="188" width="366" height="66" rx="10" fill="var(--bg-subtle)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="681" y="211" text-anchor="middle" font-size="11" font-weight="800" fill="var(--amber-ink)">COPY 3 &rarr; SHIPPING DEPT. <tspan class="svg-ar">(قسم الشحن)</tspan></text>
          <text x="681" y="231" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">Returned to the supplier physically accompanying the returned goods</text>

          <line x1="204" y1="132" x2="244" y2="132" stroke="var(--red)" stroke-width="2.2" marker-end="url(#arr-red)"/>
          <path d="M 442 96 L 470 96 L 470 55 L 494 55" fill="none" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>
          <line x1="688" y1="55" x2="716" y2="55" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-teal)"/>
          <line x1="442" y1="138" x2="494" y2="138" stroke="var(--purple)" stroke-width="2" marker-end="url(#arr-purple)"/>
          <path d="M 442 174 L 470 174 L 470 221 L 494 221" fill="none" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
        </svg>
      </div>
    </div>
  `;
}

/* 12. Module 17: Traditional 3-Way Match vs Evaluated Receipt Settlement */
function buildErsVs3WaySVG() {
  return `
    <div class="diagram-card">
      <div class="diagram-header">
        <span class="diagram-title">Traditional 3-Way Match vs. Evaluated Receipt Settlement (Slide 13-81)</span>
        <span class="diagram-hint">ERS pays automatically without a Vendor Invoice</span>
      </div>
      <div class="svg-scroll">
        <svg class="ais-svg" viewBox="0 0 880 315" role="img" aria-label="Traditional 3-Way Match versus Evaluated Receipt Settlement">
          <rect x="16" y="16" width="380" height="284" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2"/>
          <text x="206" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-text)">TRADITIONAL 3-WAY MATCH</text>
          <text x="206" y="60" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--svg-muted)">المطابقة الثلاثية التقليدية</text>

          <rect x="34" y="76" width="106" height="58" rx="8" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>
          <text x="87" y="101" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--blue-ink)">Purchase</text>
          <text x="87" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--blue-ink)">Order (PO)</text>

          <rect x="153" y="76" width="106" height="58" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.6"/>
          <text x="206" y="101" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--amber-ink)">Receiving</text>
          <text x="206" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--amber-ink)">Report</text>

          <rect x="272" y="76" width="106" height="58" rx="8" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.6"/>
          <text x="325" y="101" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--red-ink)">Vendor</text>
          <text x="325" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--red-ink)">Invoice</text>

          <rect x="64" y="168" width="284" height="54" rx="10" fill="var(--bg-elevated)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="206" y="191" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--svg-text)">Accounts Payable verifies all 3 docs match</text>
          <text x="206" y="209" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(Price, Quantities, Math, Terms)</text>

          <rect x="116" y="246" width="180" height="38" rx="9" fill="var(--blue)"/>
          <text x="206" y="270" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">Approve &amp; Pay Vendor</text>

          <line x1="87" y1="134" x2="145" y2="164" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#arr-blue)"/>
          <line x1="206" y1="134" x2="206" y2="164" stroke="var(--amber)" stroke-width="1.8" marker-end="url(#arr-amber)"/>
          <line x1="325" y1="134" x2="267" y2="164" stroke="var(--red)" stroke-width="1.8" marker-end="url(#arr-red)"/>
          <line x1="206" y1="222" x2="206" y2="242" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>

          <rect x="424" y="16" width="440" height="284" rx="14" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2.2"/>
          <text x="644" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--teal-ink)">EVALUATED RECEIPT SETTLEMENT (ERS)</text>
          <text x="644" y="60" text-anchor="middle" font-size="11" class="svg-ar" fill="var(--teal-ink)">التسوية بناءً على استلام مُقيَّم (بدون فاتورة مورد)</text>

          <rect x="450" y="74" width="176" height="62" rx="9" fill="var(--bg-elevated)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="538" y="95" text-anchor="middle" font-size="11" font-weight="800" fill="var(--blue)">1. SEND PO TO SUPPLIER</text>
          <text x="538" y="112" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">Copy of PO &rarr; Accounts Payable</text>
          <text x="538" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue)">Supplies: Price per Unit</text>

          <rect x="662" y="74" width="178" height="62" rx="9" fill="var(--bg-elevated)" stroke="var(--amber)" stroke-width="1.8"/>
          <text x="751" y="95" text-anchor="middle" font-size="11" font-weight="800" fill="var(--amber-ink)">2. RECEIVE GOODS</text>
          <text x="751" y="112" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">Receiving Report &rarr; AP</text>
          <text x="751" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber-ink)">Supplies: Quantity Received</text>

          <line x1="626" y1="105" x2="658" y2="105" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-teal)"/>

          <polygon points="468,164 820,164 794,226 494,226" fill="var(--bg-elevated)" stroke="var(--teal)" stroke-width="2"/>
          <text x="644" y="185" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--teal-ink)">3. CALCULATE AMOUNT OWED (AUTO)</text>
          <text x="644" y="203" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-text)">Quantity Received (RR) &times; Price/Unit (PO)</text>
          <text x="644" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="var(--red)">NO VENDOR INVOICE REQUIRED!</text>

          <rect x="554" y="246" width="180" height="38" rx="9" fill="var(--teal)"/>
          <text x="644" y="270" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">Pay Vendor Directly</text>

          <line x1="538" y1="136" x2="578" y2="161" stroke="var(--blue)" stroke-width="2" marker-end="url(#arr-blue)"/>
          <line x1="751" y1="136" x2="710" y2="161" stroke="var(--amber)" stroke-width="2" marker-end="url(#arr-amber)"/>
          <line x1="644" y1="226" x2="644" y2="242" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-teal)"/>
        </svg>
      </div>
    </div>
  `;
}
