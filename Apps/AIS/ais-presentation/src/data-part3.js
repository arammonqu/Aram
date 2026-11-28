/* =========================================================
   PART 3 (Modules 19–22): High-Yield Exam Mastery Hub
   + Org Charts Data + Master Glossary + 20-Q Interactive Exam Drill
   ========================================================= */

const ORG_CHARTS = {
  revenue: {
    nodes: [
      {
        id: 'ceo', x: 370, y: 12, w: 140, h: 44, sod: 'executive',
        svgLines: ['CEO'],
        name: { en: 'Chief Executive Officer (CEO)', ar: 'الرئيس التنفيذي (CEO)' },
        reportsTo: { en: 'Board of Directors', ar: 'مجلس الإدارة' },
        duties: {
          en: 'Top executive overseeing VP of Marketing, VP of Manufacturing, and CFO — ensuring independent reporting lines for sales, inventory custody, and accounting/finance.',
          ar: 'الإدارة التنفيذية العليا التي تشرف على نائب الرئيس للتسويق، ونائب الرئيس للتصنيع، والمدير المالي لضمان استقلال خطوط التقارير.'
        }
      },
      {
        id: 'vp-mkt', x: 75, y: 98, w: 160, h: 50, sod: 'executive',
        svgLines: ['VP of Marketing'],
        name: { en: 'VP of Marketing', ar: 'نائب الرئيس للتسويق' },
        reportsTo: { en: 'CEO', ar: 'الرئيس التنفيذي' },
        duties: {
          en: 'Oversees Sales Order Department and Customer Service.',
          ar: 'يشرف على قسم طلبات البيع وقسم خدمة العملاء.'
        }
      },
      {
        id: 'vp-mfg', x: 315, y: 98, w: 180, h: 50, sod: 'executive',
        svgLines: ['VP of Manufacturing'],
        name: { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
        reportsTo: { en: 'CEO', ar: 'الرئيس التنفيذي' },
        duties: {
          en: 'Oversees physical inventory custody units: Warehouse and Shipping.',
          ar: 'يشرف على وحدات حيازة المخزون المادي: المستودع والشحن.'
        }
      },
      {
        id: 'cfo', x: 635, y: 98, w: 150, h: 50, sod: 'executive',
        svgLines: ['CFO'],
        name: { en: 'Chief Financial Officer (CFO)', ar: 'المدير المالي (CFO)' },
        reportsTo: { en: 'CEO', ar: 'الرئيس التنفيذي' },
        duties: {
          en: 'Separates financial Recording (Controller) from financial Custody & Credit Authorization (Treasurer).',
          ar: 'يفصل بين وظيفة التسجيل المحاسبي (المراقب المالي) ووظيفة حيازة النقدية واعتماد الائتمان (أمين الخزينة).'
        }
      },
      {
        id: 'sales-order', x: 26, y: 190, w: 124, h: 52, sod: 'authorization',
        svgLines: ['Sales Order'],
        name: { en: 'Sales Order Department (Slide 12-10)', ar: 'قسم طلبات البيع (شريحة 12-10)' },
        reportsTo: { en: 'VP of Marketing', ar: 'نائب الرئيس للتسويق' },
        duties: {
          en: 'Takes customer orders, performs general credit checks (existing customers within credit limit), checks inventory availability, prints Picking Tickets, and initiates Back Orders.',
          ar: 'يستلم طلبات العملاء، ويجري الفحص العام للائتمان، ويتحقق من توفر المخزون، ويطبع أوامر الالتقاط، ويُصدر أوامر الطلب المؤجل.'
        },
        trap: {
          en: 'Must NOT grant specific credit approval for new/over-limit customers, must NOT authorize credit memos, and must NOT have inventory custody.',
          ar: 'لا يجوز له منح تفويض ائتماني خاص للعملاء الجدد أو المتجاوزين للحد، ولا اعتماد الإشعارات الدائنة، ولا حيازة المخزون.'
        }
      },
      {
        id: 'cust-service', x: 160, y: 190, w: 124, h: 52, sod: 'authorization',
        svgLines: ['Customer', 'Service'],
        name: { en: 'Customer Service', ar: 'قسم خدمة العملاء' },
        reportsTo: { en: 'VP of Marketing', ar: 'نائب الرئيس للتسويق' },
        duties: {
          en: 'Responds to customer inquiries (before or after orders) using CRM systems to maintain customer satisfaction and proactive reordering.',
          ar: 'يرد على استفسارات العملاء قبل أو بعد الطلب باستخدام أنظمة CRM للحفاظ على رضا العملاء وتشجيع إعادة الطلب.'
        }
      },
      {
        id: 'warehouse', x: 294, y: 190, w: 108, h: 52, sod: 'custody',
        svgLines: ['Warehouse'],
        name: { en: 'Warehouse (Slide 12-24)', ar: 'المستودع (شريحة 12-24)' },
        reportsTo: { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
        duties: {
          en: 'Holds physical custody of inventory; picks items according to the Picking Ticket, records picked quantities, and transfers goods to Shipping.',
          ar: 'يحوز المخزون المادي؛ ويلتقط الأصناف وفقاً لأمر الالتقاط ويسجل الكميات الملتقطة ويحولها لقسم الشحن.'
        },
        trap: {
          en: 'Holds asset custody — must NOT alter inventory master records independently or handle billing/sales order entry.',
          ar: 'يمتلك حيازة الأصل — لا يجوز له تعديل سجلات المخزون المحاسبية بشكل مستقل أو تولي الفوترة.'
        }
      },
      {
        id: 'shipping', x: 410, y: 190, w: 106, h: 52, sod: 'custody',
        svgLines: ['Shipping'],
        name: { en: 'Shipping Department', ar: 'قسم الشحن' },
        reportsTo: { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
        duties: {
          en: 'Holds temporary custody of picked goods; performs 3-way quantity check (Physical vs. Picking Ticket vs. Sales Order); packs & ships goods; creates Packing Slip & Bill of Lading.',
          ar: 'يتحقق ثلاثياً من الكميات (فعلي مقابل أمر الالتقاط وطلب البيع)، يعبّئ ويشحن البضاعة، ويصدر قائمة التعبئة وبوليصة الشحن.'
        },
        trap: {
          en: 'MUST be separated from Billing! If Shipping also billed customers, employees could ship goods to friends without ever billing them.',
          ar: 'يجب فصله تماماً عن قسم الفوترة لمنع شحن بضائع دون إصدار فواتير بها!'
        }
      },
      {
        id: 'controller', x: 550, y: 190, w: 120, h: 52, sod: 'recording',
        svgLines: ['Controller'],
        name: { en: 'Controller', ar: 'المراقب المالي (Controller)' },
        reportsTo: { en: 'CFO', ar: 'المدير المالي (CFO)' },
        duties: {
          en: 'Oversees accounting and recording functions: Billing Department and Accounts Receivable.',
          ar: 'يشرف على وظائف المحاسبة والتسجيل: قسم الفوترة وحسابات الذمم المدينة.'
        }
      },
      {
        id: 'treasurer', x: 745, y: 190, w: 120, h: 52, sod: 'custody',
        svgLines: ['Treasurer'],
        name: { en: 'Treasurer', ar: 'أمين الخزينة (Treasurer)' },
        reportsTo: { en: 'CFO', ar: 'المدير المالي (CFO)' },
        duties: {
          en: 'Oversees Credit Manager (specific credit/write-off authorization) and Cashier (cash custody & bank deposits).',
          ar: 'يشرف على مدير الائتمان (اعتماد الائتمان الخاص وإعدام الديون) وأمين الصندوق (حيازة النقدية والإيداع).'
        }
      },
      {
        id: 'billing', x: 512, y: 284, w: 96, h: 54, sod: 'recording',
        svgLines: ['Billing', 'Dept.'],
        name: { en: 'Billing Department (Slide 12-32)', ar: 'قسم الفوترة (شريحة 12-32)' },
        reportsTo: { en: 'Controller → CFO', ar: 'المراقب المالي ← المدير المالي' },
        duties: {
          en: 'Repackages Sales Order (prices/terms) and Shipping (items/quantities shipped) data to create accurate, timely Sales Invoices.',
          ar: 'يدمج بيانات طلب البيع (الأسعار) والشحن (الكميات المشحونة) لإصدار فواتير مبيعات دقيقة وفي وقتها.'
        },
        trap: {
          en: 'Must be separated from Shipping (prevents failure to bill) and must NOT modify pricing master data.',
          ar: 'يجب فصله عن الشحن (لمنع إغفال الفوترة) ومنعه من تعديل ملف الأسعار الرئيسي.'
        }
      },
      {
        id: 'ar', x: 616, y: 284, w: 98, h: 54, sod: 'recording',
        svgLines: ['Accounts', 'Receivable'],
        name: { en: 'Accounts Receivable (AR)', ar: 'حسابات الذمم المدينة (AR)' },
        reportsTo: { en: 'Controller → CFO', ar: 'المراقب المالي ← المدير المالي' },
        duties: {
          en: 'Maintains customer subsidiary accounts: DEBITS accounts for invoices and CREDITS accounts using Remittance Advices / Remittance Lists (Open-Invoice or Balance-Forward method).',
          ar: 'يدير الحسابات الفرعية للعملاء: يقيد المدين بالفواتير والدائن بإشعارات وقوائم السداد.'
        },
        trap: {
          en: 'AR personnel must NEVER handle cash/checks (prevents lapping/theft) and must NEVER authorize credit memos or write-offs!',
          ar: 'يُحظر تماماً على موظفي الذمم المدينة لمس النقدية/الشيكات (لمنع التلاعب والسرقة) أو اعتماد الإشعارات الدائنة وإعدام الديون!'
        }
      },
      {
        id: 'credit-mgr', x: 714, y: 284, w: 86, h: 54, sod: 'authorization',
        svgLines: ['Credit', 'Manager'],
        name: { en: 'Credit Manager', ar: 'مدير الائتمان' },
        reportsTo: { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
        duties: {
          en: 'Grants SPECIFIC credit authorization (new customers, past-due accounts, over-limit orders) AND handles account adjustments (returns, allowances for damaged goods, and write-offs as uncollectible).',
          ar: 'يمنح التفويض الخاص للائتمان (عملاء جدد، متأخرات، تجاوز الحد) ويتولى اعتماد المرتجعات والمسموحات وإعدام الديون غير القابلة للتحصيل.'
        },
        trap: {
          en: 'Reports to Treasurer (NOT VP Marketing/Sales!) so sales quotas never pressure credit standards. Separated from Cash handling and AR posting.',
          ar: 'يتبع لأمين الخزينة (وليس للتسويق!) حتى لا تضغط أهداف المبيعات على معايير الائتمان، ومفصول عن النقدية والذمم المدينة.'
        }
      },
      {
        id: 'cashier-rev', x: 806, y: 284, w: 68, h: 54, sod: 'custody',
        svgLines: ['Cashier'],
        name: { en: 'Cashier (Slide 12-40)', ar: 'أمين الصندوق (شريحة 12-40)' },
        reportsTo: { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
        duties: {
          en: 'Handles customer cash/check remittances and deposits all cash receipts daily into the bank.',
          ar: 'يستلم النقدية والشيكات من العملاء ويودع جميع المقبوضات يومياً في البنك.'
        },
        trap: {
          en: 'Must NEVER post to Accounts Receivable, authorize credit memos/write-offs, or perform the bank reconciliation!',
          ar: 'يُمنع تماماً من الترحيل للذمم المدينة، أو اعتماد إشعارات دائنة/إعدام ديون، أو إعداد التسوية البنكية!'
        }
      }
    ]
  },

  expenditure: {
    nodes: [
      {
        id: 'ceo-e', x: 370, y: 12, w: 140, h: 44, sod: 'executive',
        svgLines: ['CEO'],
        name: { en: 'Chief Executive Officer (CEO)', ar: 'الرئيس التنفيذي (CEO)' },
        reportsTo: { en: 'Board of Directors', ar: 'مجلس الإدارة' },
        duties: {
          en: 'Oversees VP of Manufacturing (Purchasing, Receiving, Inventory Stores) and CFO (Controller/AP and Treasurer/Cashier).',
          ar: 'يشرف على نائب الرئيس للتصنيع (المشتريات، الاستلام، المخازن) والمدير المالي (المراقب المالي وأمين الخزينة).'
        }
      },
      {
        id: 'vp-mfg-e', x: 185, y: 98, w: 180, h: 50, sod: 'executive',
        svgLines: ['VP of Manufacturing'],
        name: { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
        reportsTo: { en: 'CEO', ar: 'الرئيس التنفيذي' },
        duties: {
          en: 'Oversees Purchasing, plus Receiving and Inventory Stores (note: Slide 13-67 notes Receiving and Inventory Stores normally report to the Warehouse Manager, who reports to VP of Manufacturing).',
          ar: 'يشرف على المشتريات، كما يتبع له الاستلام والمخازن (عبر مدير المستودع وفق شريحة 13-67).'
        }
      },
      {
        id: 'cfo-e', x: 610, y: 98, w: 150, h: 50, sod: 'executive',
        svgLines: ['CFO'],
        name: { en: 'Chief Financial Officer (CFO)', ar: 'المدير المالي (CFO)' },
        reportsTo: { en: 'CEO', ar: 'الرئيس التنفيذي' },
        duties: {
          en: 'Maintains strict segregation between invoice approval/recording (Controller → AP) and actual cash disbursement (Treasurer → Cashier).',
          ar: 'يضمن الفصل التام بين اعتماد وتسجيل الفواتير (المراقب المالي ← الذمم الدائنة) وصرف النقدية الفعلي (أمين الخزينة ← أمين الصندوق).'
        }
      },
      {
        id: 'purchasing', x: 40, y: 190, w: 140, h: 52, sod: 'authorization',
        svgLines: ['Purchasing'],
        name: { en: 'Purchasing Department (Slide 13-55)', ar: 'قسم المشتريات (شريحة 13-55)' },
        reportsTo: { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
        duties: {
          en: 'Receives Purchase Requisitions; selects suitable suppliers (price, quality, dependability/ISO 9000); issues Purchase Orders (POs); resolves receiving exceptions and prepares Debit Memos.',
          ar: 'يستلم طلبات الشراء الداخلية؛ يختار المورّدين المناسبين؛ يصدر أوامر الشراء؛ ويعالج استثناءات الاستلام ويعدّ الإشعارات المدينة.'
        },
        trap: {
          en: 'Must NOT receive goods, hold inventory custody, approve invoices, or write checks. Evaluated on TOTAL cost—not purchase price alone!',
          ar: 'لا يجوز له استلام البضائع أو حيازتها أو اعتماد الفواتير أو تحرير الشيكات. ويُقيَّم على إجمالي التكلفة لا سعر الشراء فقط!'
        }
      },
      {
        id: 'receiving', x: 205, y: 190, w: 140, h: 52, sod: 'custody',
        svgLines: ['Receiving'],
        name: { en: 'Receiving Department (Slide 13-68)', ar: 'قسم الاستلام (شريحة 13-68)' },
        reportsTo: { en: 'Warehouse Manager → VP of Manufacturing', ar: 'مدير المستودع ← نائب الرئيس للتصنيع' },
        duties: {
          en: 'Decides whether to accept deliveries (must have valid open PO); counts and inspects deliveries (using Blind PO so quantity ordered is hidden); prepares and signs Receiving Report.',
          ar: 'يقرر قبول الشحنات (بوجود أمر شراء صالح)، يعدّ ويفحص البضائع (دون معرفة الكمية المطلوبة)، ويُعدّ ويوقّع تقرير الاستلام.'
        },
        trap: {
          en: 'MUST be segregated from Inventory Stores custody (Slide 13-74) AND from Purchasing! Transfers to Inventory Stores must be formally documented.',
          ar: 'يجب فصله عن حيازة المخازن (شريحة 13-74) وعن قسم المشتريات، مع توثيق كل عملية نقل للبضائع إلى المخازن!'
        }
      },
      {
        id: 'inv-stores', x: 370, y: 190, w: 140, h: 52, sod: 'custody',
        svgLines: ['Inventory', 'Stores'],
        name: { en: 'Inventory Stores (Warehouse)', ar: 'مخازن البضائع (المستودع)' },
        reportsTo: { en: 'Warehouse Manager → VP of Manufacturing', ar: 'مدير المستودع ← نائب الرئيس للتصنيع' },
        duties: {
          en: 'Takes custody of verified goods from Receiving, signs transfer documentation, secures physical inventory, and notifies Inventory Control.',
          ar: 'يتسلم البضائع المفحوصة من الاستلام، ويوقّع مستندات النقل، ويحفظ المخزون مادياً ويُبلغ مراقبة المخزون.'
        },
        trap: {
          en: 'Custody of inventory must be separated from Receiving and from Inventory Control recording.',
          ar: 'يجب فصل حيازة المخزون عن قسم الاستلام وعن تسجيل سجلات مراقبة المخزون.'
        }
      },
      {
        id: 'controller-e', x: 540, y: 190, w: 130, h: 52, sod: 'recording',
        svgLines: ['Controller'],
        name: { en: 'Controller', ar: 'المراقب المالي (Controller)' },
        reportsTo: { en: 'CFO', ar: 'المدير المالي (CFO)' },
        duties: {
          en: 'Oversees Accounts Payable (invoice approval & recording) and General Ledger accounting.',
          ar: 'يشرف على قسم الذمم الدائنة (اعتماد وتسجيل الفواتير) ومحاسبة الأستاذ العام.'
        }
      },
      {
        id: 'treasurer-e', x: 700, y: 190, w: 130, h: 52, sod: 'custody',
        svgLines: ['Treasurer'],
        name: { en: 'Treasurer', ar: 'أمين الخزينة (Treasurer)' },
        reportsTo: { en: 'CFO', ar: 'المدير المالي (CFO)' },
        duties: {
          en: 'Oversees the Cashier and cash disbursement controls (bank relationships, EFT/Positive Pay, cash budgets).',
          ar: 'يشرف على أمين الصندوق وضوابط صرف النقدية (العلاقة مع البنوك، نظام الدفع الإيجابي، موازنات النقدية).'
        }
      },
      {
        id: 'ap', x: 540, y: 284, w: 130, h: 54, sod: 'recording',
        svgLines: ['Accounts', 'Payable'],
        name: { en: 'Accounts Payable (Slide 13-76)', ar: 'حسابات الذمم الدائنة (شريحة 13-76)' },
        reportsTo: { en: 'Controller → CFO', ar: 'المراقب المالي ← المدير المالي' },
        duties: {
          en: 'Approves vendor invoices for payment by verifying 3-way match (PO + Receiving Report + Vendor Invoice) or ERS (PO + RR); prepares Disbursement Voucher & assembles Voucher Package; posts AP records.',
          ar: 'يعتمد فواتير المورّدين للدفع عبر المطابقة الثلاثية أو نظام ERS، ويُعدّ سند الصرف وحزمة المستندات، ويرحّل قيود الذمم الدائنة.'
        },
        trap: {
          en: 'MUST NEVER write checks, sign checks, or initiate EFT payments (that belongs strictly to the Cashier under the Treasurer)!',
          ar: 'يُحظر عليه تماماً تحرير أو توقيع الشيكات أو تنفيذ تحويلات EFT (مهمة حصرية لأمين الصندوق تحت أمين الخزينة)!'
        }
      },
      {
        id: 'cashier-e', x: 700, y: 284, w: 130, h: 54, sod: 'custody',
        svgLines: ['Cashier'],
        name: { en: 'Cashier (Slide 13-83)', ar: 'أمين الصندوق (شريحة 13-83)' },
        reportsTo: { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
        duties: {
          en: 'Issues payment (check or EFT/FEDI) to vendors ONLY upon receiving a complete, approved Voucher Package; cancels all supporting documents upon payment; accounts for sequentially numbered checks.',
          ar: 'يُصدر المدفوعات (شيك أو EFT/FEDI) للمورّدين فقط عند استلام حزمة مستندات مكتملة ومعتمدة، ويختم/يلغي جميع المستندات المؤيدة فور الدفع.'
        },
        trap: {
          en: 'Must NOT approve vendor invoices, add/edit supplier master records, or perform the independent bank reconciliation!',
          ar: 'لا يجوز له اعتماد فواتير المورّدين، أو تعديل ملف المورّدين الرئيسي، أو إجراء التسوية البنكية المستقلة!'
        }
      }
    ]
  }
};

/* =========================================================
   Master Bilingual Glossary (Module 20)
   ========================================================= */
const GLOSSARY_TERMS = [
  {
    ch: 'ch12',
    term: { en: 'Sales Order', ar: 'طلب البيع (Sales Order)' },
    def: {
      en: 'Paper or electronic document capturing customer order data: item numbers ordered, quantities, prices, and salesperson.',
      ar: 'مستند ورقي أو إلكتروني يوثّق بيانات طلب العميل: أرقام الأصناف، الكميات، الأسعار، ومندوب المبيعات.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Back Order', ar: 'أمر طلب مؤجل (Back Order)' },
    def: {
      en: 'Initiated when inventory is insufficient to fill a customer order: notifies Production (manufacturing) or Purchasing (retail) to produce/buy more.',
      ar: 'يُصدر عند عدم كفاية المخزون لتنفيذ طلب العميل: يُشعر الإنتاج (في الشركات الصناعية) أو المشتريات (في التجزئة) لتوفير الكمية.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Choiceboards', ar: 'لوحات الاختيار التفاعلية (Choiceboards)' },
    def: {
      en: 'Interactive online IT tool enabling customers to customize their own product orders.',
      ar: 'أداة تقنية تفاعلية عبر الإنترنت تُمكّن العملاء من تخصيص مواصفات طلباتهم بأنفسهم.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'CRM (Customer Relationship Management)', ar: 'نظام إدارة علاقات العملاء (CRM)' },
    def: {
      en: 'System that organizes customer data to provide efficient, personalized service and proactively contact customers about reordering.',
      ar: 'نظام ينظم بيانات العملاء لتقديم خدمة فعالة ومخصصة والتواصل الاستباقي معهم لإعادة الطلب.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Picking Ticket', ar: 'أمر التجهيز والالتقاط (Picking Ticket)' },
    def: {
      en: 'Printed by Sales Order Entry to trigger warehouse pick-and-pack; specifies which products and quantities to pick.',
      ar: 'يُطبع بواسطة قسم طلبات البيع لبدء الالتقاط في المستودع، ويحدد الأصناف والكميات المطلوب تجهيزها.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Packing Slip', ar: 'قائمة التعبئة (Packing Slip)' },
    def: {
      en: 'Generated by Shipping when recording shipment online; lists quantity and description of each item in the shipment and accompanies the goods.',
      ar: 'تُصدرها إدارة الشحن وتوضح كمية ووصف كل صنف داخل الشحنة وترافق البضاعة إلى العميل.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Bill of Lading', ar: 'بوليصة الشحن (Bill of Lading)' },
    def: {
      en: 'A LEGAL CONTRACT defining responsibility for goods in transit; identifies carrier, source, destination, special instructions, and who pays shipping (sometimes doubles as freight bill).',
      ar: 'عقد قانوني يحدد المسؤولية عن البضائع أثناء النقل؛ يبيّن شركة الشحن والمصدر والوجهة والتعليمات الخاصة والطرف الدافع للشحن.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Sales Invoice', ar: 'فاتورة المبيعات (Sales Invoice)' },
    def: {
      en: 'Basic billing document notifying the customer of the amount to be paid and where to send payment.',
      ar: 'المستند الأساسي في الفوترة، يُبلغ العميل بالمبلغ المستحق عليه ومكان إرسال السداد.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Turnaround Document & Remittance Advice', ar: 'مستند دوري (ذو اتجاهين) / إشعار السداد' },
    def: {
      en: 'Under the Open-Invoice method, the second invoice copy sent to the customer and returned with payment is a turnaround document called a Remittance Advice.',
      ar: 'في طريقة الفواتير المفتوحة، تُرسل نسخة ثانية من الفاتورة للعميل ليعيدها مع الدفع وتُسمى إشعار السداد (مستند دوري ذو اتجاهين).'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Remittance List', ar: 'قائمة التحويلات / كشف المقبوضات (Remittance List)' },
    def: {
      en: 'Prepared in the mailroom listing all customer payments received; forwarded to Accounts Receivable while checks go to the Cashier.',
      ar: 'قائمة تُعدها غرفة البريد بجميع مدفوعات العملاء المستلمة وتُرسل للذمم المدينة، بينما تُحال الشيكات لأمين الصندوق.'
    }
  },
  {
    ch: 'ch12',
    term: { en: 'Lockbox & Electronic Lockbox', ar: 'صندوق البريد البنكي (التقليدي والإلكتروني)' },
    def: {
      en: 'Bank P.O. box receiving customer payments directly so employees never handle checks; electronic lockboxes scan checks and immediately transmit account # and amount.',
      ar: 'صندوق بريد بنكي يستلم مدفوعات العملاء مباشرةً لمنع تداول الموظفين للشيكات؛ والنسخة الإلكترونية ترسل رقم الحساب والمبلغ فوراً.'
    }
  },
  {
    ch: 'both',
    term: { en: 'EFT / ACH & FEDI', ar: 'التحويل الإلكتروني (EFT/ACH) و FEDI' },
    def: {
      en: 'EFT moves funds electronically via ACH (eliminating mail delay). FEDI integrates EFT + EDI so remittance data and funds move simultaneously (requires EDI-capable banks on both sides).',
      ar: 'ينقل EFT الأموال إلكترونياً عبر ACH، بينما يدمج FEDI بين EFT و EDI لإرسال بيانات السداد والأموال معاً بشرط دعم بنوك الطرفين لـ EDI.'
    }
  },
  {
    ch: 'both',
    term: { en: 'Credit Memo vs. Debit Memo', ar: 'الإشعار الدائن مقابل الإشعار المدين' },
    def: {
      en: 'Revenue Cycle (Ch 12): Credit Memo reduces a customer’s AR balance (authorized by Credit Manager). Expenditure Cycle (Ch 13): Debit Memo is sent to a supplier for damaged/inferior goods to reduce AP (supplier acknowledges with a Credit Memo).',
      ar: 'في الإيرادات: الإشعار الدائن يخفض ذمم العميل (بموافقة مدير الائتمان). وفي النفقات: الإشعار المدين يُرسل للمورّد لتخفيض الذمم الدائنة عند التلف أو رداءة الجودة (ويرد المورّد بإشعار دائن).'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'EOQ / MRP / JIT', ar: 'أساليب المخزون: EOQ و MRP و JIT' },
    def: {
      en: 'EOQ minimizes ordering + carrying + stockout costs and sets Reorder Point. MRP improves forecasting to schedule purchasing. JIT buys/produces only for ACTUAL sales with frequent small deliveries.',
      ar: 'EOQ يوازن تكاليف الطلب والتخزين والنفاد ويحدد نقطة إعادة الطلب. MRP يعتمد على تحسين التنبؤ. JIT يشتري/ينتج وفق المبيعات الفعلية فقط بتوريدات صغيرة متكررة.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Purchase Requisition', ar: 'طلب الشراء الداخلي (Purchase Requisition)' },
    def: {
      en: 'Internal document identifying requestor, delivery location, date needed, items/quantities/prices, optional suggested supplier, and department/account charged.',
      ar: 'مستند داخلي يحدد الجهة الطالبة، وموقع وتاريخ التسليم، والأصناف والكميات والأسعار، والمورّد المقترح، ورقم القسم والحساب المُحمّل.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Purchase Order (PO) & Blind PO', ar: 'أمر الشراء الرسمي (PO) وأمر الشراء الأعمى' },
    def: {
      en: 'Formal external contract AND promise to pay sent to a supplier. A "Blind PO" hides the quantity ordered from Receiving staff to force an honest physical count.',
      ar: 'عقد رسمي ووعد بالدفع يُرسل للمورّد. و"أمر الشراء الأعمى" يحجب الكمية المطلوبة عن قسم الاستلام لإجباره على العدّ الفعلي الدقيق.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'ISO 9000 Certification', ar: 'شهادة الجودة ISO 9000' },
    def: {
      en: 'Quality certification confirming a supplier maintains adequate quality control processes — especially vital for dependability in JIT systems.',
      ar: 'شهادة جودة تؤكد امتلاك المورّد عمليات رقابة جودة كافية — وهي بالغة الأهمية للاعتمادية في أنظمة JIT.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Kickbacks', ar: 'الرشاوى التجارية / العمولات غير المشروعة' },
    def: {
      en: 'Gifts from suppliers to purchasing agents to influence supplier selection; triggers inflated prices, unneeded items, and inferior quality.',
      ar: 'هدايا من المورّدين لمندوبي المشتريات للتأثير على اختيار المورّد؛ وتتسبب في تضخم الأسعار وشراء بضائع غير مطلوبة أو رديئة.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Receiving Report', ar: 'تقرير الاستلام (Receiving Report)' },
    def: {
      en: 'Primary receiving document recording date received, shipper, supplier, PO #, item descriptions, unit of measure, quantities received, and inspector’s signature/comments.',
      ar: 'المستند الرئيسي للاستلام؛ يوثّق التاريخ والشاحن والمورّد ورقم أمر الشراء والأصناف والكميات المستلمة وتوقيع وملاحظات الفاحص.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Disbursement Voucher', ar: 'سند الصرف (Disbursement Voucher)' },
    def: {
      en: 'Created in a Voucher System upon invoice approval; identifies supplier, lists outstanding invoices, and calculates NET amount to pay after discounts/allowances.',
      ar: 'يُنشأ في نظام سندات الصرف عند اعتماد الفواتير؛ يحدد المورّد والفواتير المستحقة وصافي المبلغ للدفع بعد الخصومات والمسموحات.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Voucher Package', ar: 'حزمة المستندات / ملف سند الصرف (Voucher Package)' },
    def: {
      en: 'Vendor Invoice + Purchase Order + Receiving Report (and Disbursement Voucher if used). Authorizes the Cashier to issue a check or EFT; all docs must be cancelled upon payment.',
      ar: 'تضم فاتورة المورّد وأمر الشراء وتقرير الاستلام؛ وهي التفويض الذي يتيح لأمين الصندوق صرف الشيك أو التحويل، ويجب إلغاء/ختم مستنداتها فور السداد.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Evaluated Receipt Settlement (ERS)', ar: 'التسوية بناءً على استلام مُقيَّم (ERS)' },
    def: {
      en: 'Invoiceless payment method matching PO (price/unit) with Receiving Report (quantity received) to calculate amount owed automatically and pay the vendor directly.',
      ar: 'نظام سداد بدون فاتورة مورد يطابق أمر الشراء (السعر) مع تقرير الاستلام (الكمية المستلمة) لحساب المبلغ المستحق والدفع تلقائياً.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Imprest Fund (Petty Cash)', ar: 'صندوق النثرية ذو السلفة المستديمة (Imprest Fund)' },
    def: {
      en: 'Petty cash control where cash + receipts always equal a fixed preset balance; replenished only against verified receipts, paired with surprise audits.',
      ar: 'رقابة لصندوق النثرية تجعل (النقدية + الإيصالات) تساوي دائماً سقفاً ثابتاً، ويُستعاض المبلغ فقط مقابل إيصالات معتمدة مع جرد مفاجئ.'
    }
  },
  {
    ch: 'ch13',
    term: { en: 'Positive Pay & ACH Blocks', ar: 'نظام الدفع الإيجابي (Positive Pay) وحظر ACH' },
    def: {
      en: 'Positive Pay prevents check alteration by sending the bank a list of authorized checks before clearing. ACH Blocks prevent cash theft by blocking unauthorized electronic debits on non-payment accounts.',
      ar: 'يمنع الدفع الإيجابي تزوير الشيكات بمقارنتها بقائمة معتمدة لدى البنك، بينما يمنع حظر ACH الخصومات الإلكترونية غير المصرح بها من الحسابات غير المخصصة للدفع.'
    }
  }
];

/* =========================================================
   20 High-Yield Interactive Exam Practice Questions (Module 22)
   ========================================================= */
const EXAM_QUESTIONS = [
  {
    id: 'q1', cat: 'ch12', slide: '12-15',
    q: {
      en: 'An existing customer with a past-due balance places a new credit order. What type of authorization is required, and who grants it?',
      ar: 'تقدّم عميل حالي لديه رصيد متأخر السداد بطلب شراء جديد على الحساب. ما نوع التفويض المطلوب ومن يمنحه؟'
    },
    options: [
      { en: 'General authorization by the Sales Order clerk', ar: 'تفويض عام بواسطة موظف طلبات البيع' },
      { en: 'Specific authorization by the Credit Manager (who reports to the Treasurer)', ar: 'تفويض خاص بواسطة مدير الائتمان (التابع لأمين الخزينة)' },
      { en: 'Specific authorization by the VP of Marketing', ar: 'تفويض خاص بواسطة نائب الرئيس للتسويق' },
      { en: 'General authorization by Accounts Receivable', ar: 'تفويض عام بواسطة قسم الذمم المدينة' }
    ],
    answer: 1,
    expl: {
      en: 'Specific authorization is required for (1) new customers, (2) customers with past-due balances, or (3) orders exceeding credit limits — always granted by the Credit Manager under the Treasurer.',
      ar: 'يتطلب التفويض الخاص للعملاء الجدد، أو من لديهم أرصدة متأخرة، أو الطلبات المتجاوزة للحد الائتماني — ويمنحه حصراً مدير الائتمان التابع لأمين الخزينة.'
    }
  },
  {
    id: 'q2', cat: 'ch12', slide: '12-17',
    q: {
      en: 'When a RETAIL company does not have enough inventory on hand to fill a customer order, initiating a back order notifies which department?',
      ar: 'عندما لا يتوفر مخزون كافٍ في شركة تجزئة (Retail) لتنفيذ طلب عميل، أي قسم يتم إشعاره عند إصدار أمر الطلب المؤجل (Back Order)؟'
    },
    options: [
      { en: 'Production Department', ar: 'قسم الإنتاج' },
      { en: 'Purchasing Department', ar: 'قسم المشتريات' },
      { en: 'Billing Department', ar: 'قسم الفوترة' },
      { en: 'Accounts Receivable', ar: 'قسم الذمم المدينة' }
    ],
    answer: 1,
    expl: {
      en: 'For manufacturing companies, a back order notifies Production to manufacture more units. For retail companies, it notifies Purchasing to buy more units.',
      ar: 'في الشركات الصناعية يُشعَر قسم الإنتاج للتصنيع، أما في شركات التجزئة فيُشعَر قسم المشتريات لشراء وحدات إضافية.'
    }
  },
  {
    id: 'q3', cat: 'ch12', slide: '12-27',
    q: {
      en: 'Which Revenue Cycle shipping document is a LEGAL CONTRACT defining responsibility for goods in transit?',
      ar: 'أي من مستندات الشحن في دورة الإيرادات يُعد عقداً قانونياً يحدد المسؤولية عن البضائع أثناء النقل؟'
    },
    options: [
      { en: 'Picking Ticket', ar: 'أمر التجهيز والالتقاط (Picking Ticket)' },
      { en: 'Packing Slip', ar: 'قائمة التعبئة (Packing Slip)' },
      { en: 'Bill of Lading', ar: 'بوليصة الشحن (Bill of Lading)' },
      { en: 'Remittance Advice', ar: 'إشعار السداد (Remittance Advice)' }
    ],
    answer: 2,
    expl: {
      en: 'The Bill of Lading is a legal contract defining responsibility for goods in transit (identifying carrier, source, destination, special instructions, and who pays shipping).',
      ar: 'بوليصة الشحن هي عقد قانوني يحدد المسؤولية أثناء النقل ويبيّن شركة الشحن والمصدر والوجهة والتعليمات الخاصة والطرف الدافع للشحن.'
    }
  },
  {
    id: 'q4', cat: 'ch12', slide: '12-34',
    q: {
      en: 'Under the Open-Invoice method, the copy of the invoice returned by the customer with payment is a turnaround document called a:',
      ar: 'في طريقة الفواتير المفتوحة، تُسمى نسخة الفاتورة التي يعيدها العميل مع الدفع (وهي مستند دوري ذو اتجاهين):'
    },
    options: [
      { en: 'Monthly Statement', ar: 'كشف حساب شهري' },
      { en: 'Remittance Advice', ar: 'إشعار التحويل / السداد (Remittance Advice)' },
      { en: 'Disbursement Voucher', ar: 'سند صرف' },
      { en: 'Picking Ticket', ar: 'أمر التقاط' }
    ],
    answer: 1,
    expl: {
      en: 'In the Open-Invoice method, two invoice copies are sent; the copy returned by the customer with payment is a turnaround document called a Remittance Advice.',
      ar: 'في طريقة الفواتير المفتوحة يُعاد مع السداد مستند دوري ذو اتجاهين يُسمى إشعار السداد (Remittance Advice).'
    }
  },
  {
    id: 'q5', cat: 'ch12', slide: '12-36',
    q: {
      en: 'Who should authorize customer account write-offs as uncollectible, returns, and allowances for damaged goods?',
      ar: 'من الجهة المخوّلة باعتماد إعدام ديون العملاء غير القابلة للتحصيل، والمرتجعات، ومسموحات البضائع التالفة؟'
    },
    options: [
      { en: 'The Cashier', ar: 'أمين الصندوق' },
      { en: 'Accounts Receivable clerk', ar: 'موظف الذمم المدينة' },
      { en: 'The Credit Manager', ar: 'مدير الائتمان' },
      { en: 'Sales Order Entry clerk', ar: 'موظف إدخال طلبات البيع' }
    ],
    answer: 2,
    expl: {
      en: 'Returns, allowances for damaged goods, and write-offs must be authorized by the Credit Manager (segregated from Sales Order Entry, AR maintenance, and Cash handling).',
      ar: 'يجب أن يعتمد مدير الائتمان المرتجعات والمسموحات وإعدام الديون، مع فصله التام عن طلبات البيع والذمم المدينة وأمين الصندوق.'
    }
  },
  {
    id: 'q6', cat: 'ch12', slide: '12-38',
    q: {
      en: 'Which control BEST prevents the threat of "Failure to bill" customers for shipped goods?',
      ar: 'أي ضابط رقابي يمنع بأفضل شكل تهديد "عدم إصدار فواتير" (إغفال الفوترة) لبضائع تم شحنها؟'
    },
    options: [
      { en: 'Restricting access to pricing master data', ar: 'تقييد الوصول إلى ملف الأسعار الرئيسي' },
      { en: 'Separation of billing and shipping functions + reconciling invoices with sales orders, picking tickets, and shipping docs', ar: 'الفصل بين الفوترة والشحن + مطابقة الفواتير دورياً مع طلبات البيع وأوامر الالتقاط ومستندات الشحن' },
      { en: 'Mailing monthly statements to customers', ar: 'إرسال كشوف الحساب الشهرية للعملاء' },
      { en: 'Aging of accounts receivable', ar: 'تحليل أعمار الذمم المدينة' }
    ],
    answer: 1,
    expl: {
      en: 'Slide 12-38 directly maps "Failure to bill" to separating Billing & Shipping and periodically reconciling invoices against sales orders, picking tickets, and shipping documents.',
      ar: 'تربط شريحة 12-38 تهديد إغفال الفوترة بالفصل بين الفوترة والشحن والمطابقة الدورية للفواتير مع طلبات البيع وأوامر الالتقاط ومستندات الشحن.'
    }
  },
  {
    id: 'q7', cat: 'ch12', slide: '12-42 & 12-43',
    q: {
      en: 'Which cash collection technology solves the EFT limitation where remittance data arrives separately from funds — and what does it require?',
      ar: 'أي تقنية تحصيل نقدي تحل مشكلة انفصال بيانات السداد عن تحويل الأموال في EFT، وما شرطها الأساسي؟'
    },
    options: [
      { en: 'FEDI (Financial EDI) — requires BOTH buyer and seller to use EDI-capable banks', ar: 'FEDI — يتطلب استخدام كلٍّ من المشتري والبائع لبنوك تدعم EDI' },
      { en: 'Electronic Lockbox — costs 2–4% of gross sales', ar: 'صندوق البريد الإلكتروني — يكلّف 2–4% من المبيعات' },
      { en: 'Credit Cards — requires ACH blocks', ar: 'بطاقات الائتمان — تتطلب حظر ACH' },
      { en: 'Mailroom Remittance List — requires ISO 9000', ar: 'قائمة غرفة البريد — تتطلب شهادة ISO 9000' }
    ],
    answer: 0,
    expl: {
      en: 'FEDI integrates EFT with EDI so remittance data and funds transfer instructions move simultaneously, requiring EDI-capable banks for both buyer and seller.',
      ar: 'يدمج FEDI بين EFT و EDI لإرسال بيانات السداد والأموال معاً، ويشترط استخدام الطرفين لبنوك تدعم تقنية EDI.'
    }
  },
  {
    id: 'q8', cat: 'ch12', slide: '12-45',
    q: {
      en: 'Which of the following controls directly mitigates "Cash flow problems" (rather than Theft of cash) in Cash Collections?',
      ar: 'أي من الضوابط التالية يعالج مباشرةً تهديد "مشكلات التدفق النقدي" (وليس سرقة النقدية) في تحصيل النقدية؟'
    },
    options: [
      { en: 'Prompt restrictive endorsement of all customer checks', ar: 'التظهير الفوري والمقيّد لجميع شيكات العملاء' },
      { en: 'Having two people open incoming mail', ar: 'فتح البريد الوارد بواسطة شخصين' },
      { en: 'Discounts for prompt payment by customers, lockboxes/EFT/credit cards, and cash flow budgets', ar: 'خصومات السداد المبكر للعملاء، وصناديق Lockbox و EFT وبطاقات الائتمان، وموازنات التدفق النقدي' },
      { en: 'Use of cash registers', ar: 'استخدام آلات تسجيل النقدية' }
    ],
    answer: 2,
    expl: {
      en: 'Slide 12-45 pairs Cash flow problems with Lockbox/EFT/credit cards (faster collection), early-payment discounts, and cash flow budgets.',
      ar: 'تربط شريحة 12-45 مشكلات التدفق النقدي بتسريع التحصيل (Lockbox/EFT/بطاقات الائتمان) وخصومات السداد المبكر وموازنات التدفق النقدي.'
    }
  },
  {
    id: 'q9', cat: 'ch13', slide: '13-57',
    q: {
      en: 'Which inventory control method attempts to minimize or eliminate inventory by purchasing/producing ONLY in response to ACTUAL (not forecasted) sales?',
      ar: 'أي أسلوب لمراقبة المخزون يسعى لتقليص أو إلغاء المخزون عبر الشراء أو الإنتاج استجابةً للمبيعات الفعلية فقط (وليس المتوقعة)؟'
    },
    options: [
      { en: 'Economic Order Quantity (EOQ)', ar: 'كمية الطلب الاقتصادية (EOQ)' },
      { en: 'Materials Requirements Planning (MRP)', ar: 'تخطيط الاحتياجات من المواد (MRP)' },
      { en: 'Just-in-Time (JIT) Inventory', ar: 'المخزون في الوقت المحدد (JIT)' },
      { en: 'Open-Invoice Method', ar: 'طريقة الفواتير المفتوحة' }
    ],
    answer: 2,
    expl: {
      en: 'JIT responds strictly to ACTUAL sales with frequent, small deliveries directly to production. MRP improves forecasting; EOQ balances ordering, carrying, and stockout costs.',
      ar: 'يعتمد نظام JIT على المبيعات الفعلية بتوريدات صغيرة ومتكررة لموقع الإنتاج، بينما يعتمد MRP على تحسين التنبؤ و EOQ على موازنة التكاليف.'
    }
  },
  {
    id: 'q10', cat: 'ch13', slide: '13-60',
    q: {
      en: 'How should the Purchasing function be evaluated and rewarded?',
      ar: 'على أي أساس يجب تقييم ومكافأة وظيفة المشتريات؟'
    },
    options: [
      { en: 'Strictly on obtaining the lowest purchase price per unit', ar: 'بناءً على الحصول على أقل سعر شراء للوحدة فقط' },
      { en: 'On the total number of Purchase Orders processed per month', ar: 'بناءً على إجمالي عدد أوامر الشراء المعالجة شهرياً' },
      { en: 'On how well it minimizes TOTAL costs (including purchase prices, rework/scrap, and delivery performance)', ar: 'بناءً على مدى تقليل التكاليف الإجمالية (أسعار الشراء وتكاليف إعادة العمل والهالك وأداء التسليم)' },
      { en: 'On minimizing the number of approved suppliers to one', ar: 'بناءً على تقليص المورّدين المعتمدين لمورّد واحد فقط' }
    ],
    answer: 2,
    expl: {
      en: 'Slide 13-60 stresses evaluating purchasing on minimizing TOTAL costs — buying cheap, defective materials inflates rework, scrap, and delay costs!',
      ar: 'تؤكد شريحة 13-60 على تقييم المشتريات بناءً على تقليل التكاليف الإجمالية، لأن السعر المنخفض بجودة رديئة يرفع تكاليف الهالك وإعادة العمل والتأخير!'
    }
  },
  {
    id: 'q11', cat: 'ch13', slide: '13-64 & 13-66',
    q: {
      en: 'Which set of controls is specifically designed to deter and detect KICKBACKS in purchasing?',
      ar: 'أي مجموعة من الضوابط الرقابية مصممة خصيصاً لردع واكتشاف الرشاوى التجارية (Kickbacks) في المشتريات؟'
    },
    options: [
      { en: 'Blind PO, signing receiving reports, and RFID tags', ar: 'أمر الشراء الأعمى وتوقيع تقارير الاستلام وبطاقات RFID' },
      { en: 'Disclosing financial/personal interests in suppliers, gift-response training, job rotation & mandatory vacations, and supplier audits', ar: 'الإفصاح عن المصالح المالية والشخصية، تدريب التعامل مع الهدايا، التدوير الوظيفي والإجازات الإلزامية، وتدقيق المورّدين' },
      { en: 'Positive Pay, check protection machines, and special inks', ar: 'الدفع الإيجابي وآلات حماية الشيكات والأحبار الخاصة' },
      { en: 'Perpetual inventory, price lists, and ISO 9000', ar: 'الجرد المستمر وقوائم الأسعار وشهادة ISO 9000' }
    ],
    answer: 1,
    expl: {
      en: 'Slide 13-66 lists 4 anti-kickback controls: disclosing conflicts of interest, gift-policy training, job rotation & mandatory vacations, and supplier audits.',
      ar: 'تذكر شريحة 13-66 أربعة ضوابط لمكافحة الرشاوى التجارية: الإفصاح عن تعارض المصالح، التدريب على الهدايا، التدوير الوظيفي والإجازات الإلزامية، وتدقيق المورّدين.'
    }
  },
  {
    id: 'q12', cat: 'ch13', slide: '13-74',
    q: {
      en: 'Why does the "Blind PO" control hide the quantity ordered from Receiving department employees?',
      ar: 'لماذا يحجب ضابط "أمر الشراء الأعمى" (Blind PO) الكمية المطلوبة عن موظفي قسم الاستلام؟'
    },
    options: [
      { en: 'To keep supplier prices confidential from competitors', ar: 'للحفاظ على سرية أسعار المورّدين عن المنافسين' },
      { en: 'To prevent mistakes in counting by forcing receiving clerks to actually count the delivered goods instead of copying the PO figure', ar: 'لمنع أخطاء العدّ عبر إجبار موظفي الاستلام على العدّ الفعلي للبضاعة بدلاً من نسخ رقم أمر الشراء' },
      { en: 'To eliminate the need for a vendor invoice (ERS)', ar: 'لإلغاء الحاجة لفاتورة المورّد (ERS)' },
      { en: 'To prevent accepting unordered items', ar: 'لمنع قبول بضائع غير مطلوبة' }
    ],
    answer: 1,
    expl: {
      en: 'When receiving clerks cannot see the ordered quantity, they cannot rubber-stamp the PO quantity — they must physically count every item!',
      ar: 'عندما لا يرى موظف الاستلام الكمية المطلوبة، يُجبر على عدّ البضائع المستلمة فعلياً بدلاً من الموافقة الشكلية على رقم أمر الشراء.'
    }
  },
  {
    id: 'q13', cat: 'ch13', slide: '13-71',
    q: {
      en: 'When received goods are damaged or of inferior quality and the supplier agrees to a return/discount, what document is prepared and what does the supplier return?',
      ar: 'عند استلام بضائع تالفة أو رديئة الجودة وموافقة المورّد على الإرجاع أو الخصم، ما المستند الذي يُعد وماذا يُعيد المورّد؟'
    },
    options: [
      { en: 'Credit Memo prepared by AP; supplier returns a Receiving Report', ar: 'إشعار دائن من الذمم الدائنة؛ ويعيد المورّد تقرير استلام' },
      { en: 'Debit Memo prepared (3 copies: Supplier, AP, Shipping); supplier returns a Credit Memo in acknowledgment', ar: 'إشعار مدين (3 نسخ: للمورّد، للذمم الدائنة، للشحن)؛ ويعيد المورّد إشعاراً دائناً كإقرار' },
      { en: 'Disbursement Voucher prepared by Cashier; supplier returns a Bill of Lading', ar: 'سند صرف من أمين الصندوق؛ ويعيد المورّد بوليصة شحن' },
      { en: 'Back Order prepared by Receiving; supplier returns a Packing Slip', ar: 'طلب مؤجل من الاستلام؛ ويعيد المورّد قائمة تعبئة' }
    ],
    answer: 1,
    expl: {
      en: 'Purchasing resolves the exception and prepares a 3-copy Debit Memo (1 → Supplier who returns a Credit Memo; 2 → AP to adjust payables; 3 → Shipping with returned goods).',
      ar: 'يعالج قسم المشتريات الاستثناء ويعدّ إشعاراً مديناً من 3 نسخ: للمورّد (فيرد بإشعار دائن)، وللذمم الدائنة لتعديل الرصيد، وللشحن لإرفاقه بالبضاعة المرتجعة.'
    }
  },
  {
    id: 'q14', cat: 'ch13', slide: '13-75',
    q: {
      en: 'When does the company’s LEGAL OBLIGATION to pay a supplier arise, and what accounting action may the timing gap before invoice approval require?',
      ar: 'متى ينشأ الالتزام القانوني على الشركة بالدفع للمورّد، وما الإجراء المحاسبي الذي قد يتطلبه الفارق الزمني قبل اعتماد الفاتورة؟'
    },
    options: [
      { en: 'When the PO is issued; requires a Debit Memo', ar: 'عند إصدار أمر الشراء؛ يتطلب إشعاراً مديناً' },
      { en: 'When goods are RECEIVED; may necessitate adjusting entries at the end of a fiscal period', ar: 'عند استلام البضائع؛ وقد يستلزم قيود تسوية في نهاية الفترة المالية' },
      { en: 'When the check clears the bank; requires a Positive Pay report', ar: 'عند صرف الشيك بالبنك؛ يتطلب تقرير دفع إيجابي' },
      { en: 'When the Purchase Requisition is approved; requires a Voucher Package', ar: 'عند اعتماد طلب الشراء الداخلي؛ يتطلب حزمة مستندات' }
    ],
    answer: 1,
    expl: {
      en: 'Slide 13-75: The legal obligation arises upon RECEIPT of goods, though payment typically follows invoice approval — requiring year-end/period-end adjusting entries for goods received but not yet invoiced.',
      ar: 'ينشأ الالتزام القانوني فور استلام البضائع رغم تأخر السداد حتى اعتماد الفاتورة، مما يستلزم قيود تسوية بنهاية الفترة المالية.'
    }
  },
  {
    id: 'q15', cat: 'ch13', slide: '13-81',
    q: {
      en: 'In Evaluated Receipt Settlement (ERS), how is the amount owed to the vendor calculated?',
      ar: 'في نظام التسوية بناءً على استلام مُقيَّم (ERS)، كيف يُحسب المبلغ المستحق للمورّد؟'
    },
    options: [
      { en: 'Quantity on Vendor Invoice × Price on Vendor Invoice', ar: 'الكمية في فاتورة المورّد × السعر في فاتورة المورّد' },
      { en: 'Quantity Received (from Receiving Report) × Price per Unit (from Purchase Order) — NO vendor invoice needed!', ar: 'الكمية المستلمة (من تقرير الاستلام) × سعر الوحدة (من أمر الشراء) — دون الحاجة لفاتورة المورّد!' },
      { en: 'Quantity Ordered (from Purchase Requisition) × Market Price', ar: 'الكمية المطلوبة (من طلب الشراء) × سعر السوق' },
      { en: 'Net Balance on Monthly Statement − Early Discount', ar: 'صافي رصيد الكشف الشهري − خصم السداد المبكر' }
    ],
    answer: 1,
    expl: {
      en: 'ERS eliminates the vendor invoice entirely: AP matches the PO (unit price) with the Receiving Report (quantity received) and pays automatically.',
      ar: 'يلغي نظام ERS فاتورة المورّد كلياً، حيث يحسب النظام المبلغ بضرب الكمية المستلمة في تقرير الاستلام بسعر الوحدة في أمر الشراء.'
    }
  },
  {
    id: 'q16', cat: 'ch13', slide: '13-86',
    q: {
      en: 'Which control BEST prevents DUPLICATE PAYMENTS of the same supplier invoice?',
      ar: 'أي ضابط رقابي يمنع بأفضل شكل "تكرار الدفع" (Duplicate Payments) لنفس فاتورة المورّد؟'
    },
    options: [
      { en: 'Positive Pay arrangements with banks', ar: 'ترتيبات الدفع الإيجابي مع البنوك' },
      { en: 'Requiring a complete voucher package, paying only from original invoices, and CANCELLING all supporting documents when payment is made', ar: 'اشتراط حزمة مستندات مكتملة، والدفع فقط من النسخ الأصلية، وإلغاء/ختم جميع المستندات المؤيدة فور الدفع' },
      { en: 'ACH blocks on non-payment accounts', ar: 'تفعيل حظر ACH على الحسابات غير المخصصة للدفع' },
      { en: 'Running petty cash as an imprest fund', ar: 'إدارة صندوق النثرية كصندوق ذي سلفة مستديمة' }
    ],
    answer: 1,
    expl: {
      en: 'Slide 13-86 maps Duplicate Payments to: complete voucher package, paying only from original invoice copies, and cancelling (marking PAID / perforating) all supporting documents immediately upon payment.',
      ar: 'تربط شريحة 13-86 منع المدفوعات المكررة باكتمال حزمة المستندات، والدفع من النسخ الأصلية فقط، وإلغاء/ختم جميع المستندات المؤيدة فور السداد.'
    }
  },
  {
    id: 'q17', cat: 'ch13', slide: '13-88',
    q: {
      en: 'Which trio of controls specifically mitigates the threat of CHECK ALTERATION?',
      ar: 'أي ثلاثية من الضوابط الرقابية تعالج تحديداً تهديد "تعديل وتزوير الشيكات" (Check Alteration)؟'
    },
    options: [
      { en: 'Check protection machines, special inks and papers, and "Positive pay" arrangements with banks', ar: 'آلات حماية الشيكات، الأحبار والأوراق الخاصة، وترتيبات "الدفع الإيجابي" (Positive Pay) مع البنوك' },
      { en: 'Dual signatures, ACH blocks, and surprise petty cash audits', ar: 'التوقيعان المزدوجان، حظر ACH، والجرد المفاجئ للنثرية' },
      { en: 'Filing invoices by due date, cash flow budgets, and FEDI', ar: 'حفظ الفواتير حسب تاريخ الخصم، موازنات النقدية، و FEDI' },
      { en: 'Dedicated banking PC, EFT access controls, and sequential check accounting', ar: 'حاسوب بنكي مخصص، ضوابط EFT، وتتبع تسلسل الشيكات' }
    ],
    answer: 0,
    expl: {
      en: 'Slide 13-88 assigns Check Alteration to check protection machines, special inks/papers, and Positive Pay arrangements with banks.',
      ar: 'تخصص شريحة 13-88 لتهديد تعديل الشيكات: آلات حماية الشيكات، الأحبار والأوراق الخاصة، ونظام الدفع الإيجابي (Positive Pay).'
    }
  },
  {
    id: 'q18', cat: 'ch13', slide: '13-79',
    q: {
      en: 'Which of the following is NOT one of the three stated advantages of a Voucher System?',
      ar: 'أي مما يلي ليس من المزايا الثلاث المذكورة لنظام سندات الصرف (Voucher System)؟'
    },
    options: [
      { en: 'Several invoices may be paid at once, reducing the number of checks written', ar: 'إمكانية سداد عدة فواتير معاً مما يقلل عدد الشيكات المحررة' },
      { en: 'Vouchers can be pre-numbered, simplifying the audit trail for payables', ar: 'إمكانية ترقيم السندات مسبقاً مما يبسّط مسار التدقيق للمدفوعات' },
      { en: 'Invoice approval is separated from invoice payment, easing scheduling for efficiency', ar: 'فصل اعتماد الفواتير عن دفعها لتسهيل جدولة العمليتين بكفاءة' },
      { en: 'Eliminates the need for a Receiving Report or Purchase Order', ar: 'إلغاء الحاجة إلى تقرير الاستلام أو أمر الشراء' }
    ],
    answer: 3,
    expl: {
      en: 'A Voucher System still relies on the PO and Receiving Report (to approve invoices and assemble the voucher package). Its 3 advantages are fewer checks, pre-numbered audit trail, and separating approval from payment.',
      ar: 'يظل نظام سندات الصرف يعتمد على أمر الشراء وتقرير الاستلام؛ ومزاياه الثلاث هي تقليل الشيكات، الترقيم المسبق لمسار التدقيق، وفصل الاعتماد عن الدفع.'
    }
  },
  {
    id: 'q19', cat: 'both', slide: '12-10 & 13-55',
    q: {
      en: 'In BOTH the Revenue Cycle and Expenditure Cycle org charts, the Cashier reports to the _____, whereas AR and AP report to the _____.',
      ar: 'في الهيكل التنظيمي لكلٍّ من دورة الإيرادات ودورة النفقات، يتبع أمين الصندوق لـ _____، بينما تتبع الذمم المدينة والذمم الدائنة لـ _____.'
    },
    options: [
      { en: 'Controller ; Treasurer', ar: 'المراقب المالي ؛ أمين الخزينة' },
      { en: 'Treasurer ; Controller', ar: 'أمين الخزينة ؛ المراقب المالي' },
      { en: 'VP of Manufacturing ; VP of Marketing', ar: 'نائب الرئيس للتصنيع ؛ نائب الرئيس للتسويق' },
      { en: 'Credit Manager ; CFO', ar: 'مدير الائتمان ؛ المدير المالي' }
    ],
    answer: 1,
    expl: {
      en: 'Classic AIS SoD architecture: Asset Custody of cash (Cashier) always reports to the Treasurer; Accounting/Recording (AR in Ch 12, AP in Ch 13) always reports to the Controller!',
      ar: 'معمارية الفصل بين المهام الكلاسيكية: حيازة النقدية (أمين الصندوق) تتبع دائماً لأمين الخزينة، بينما التسجيل المحاسبي (الذمم المدينة والدائنة) يتبع دائماً للمراقب المالي!'
    }
  },
  {
    id: 'q20', cat: 'both', slide: '12-45 & 13-87',
    q: {
      en: 'Who should perform the regular bank account reconciliation in BOTH Cash Collections (Ch. 12) and Cash Disbursements (Ch. 13)?',
      ar: 'من يجب أن يجري المطابقة البنكية الدورية في كلٍّ من تحصيل النقدية (فصل 12) وصرف النقدية (فصل 13)؟'
    },
    options: [
      { en: 'The Cashier, since they make all deposits and write all checks', ar: 'أمين الصندوق، لأنه يجري الإيداعات ويحرر الشيكات' },
      { en: 'Someone INDEPENDENT of cash collections and cash disbursements procedures', ar: 'شخص مستقل تماماً عن إجراءات تحصيل وصرف النقدية' },
      { en: 'The Accounts Payable clerk who prepares voucher packages', ar: 'موظف الذمم الدائنة الذي يُعد حزم المستندات' },
      { en: 'The Warehouse Manager', ar: 'مدير المستودع' }
    ],
    answer: 1,
    expl: {
      en: 'In both cycles (Slides 12-45 and 13-87), bank reconciliations MUST be performed by someone completely independent of cash handling/disbursements so cash theft cannot be concealed!',
      ar: 'في كلتا الدورتين (شرائح 12-45 و 13-87) يجب أن تُجرى التسوية البنكية بواسطة شخص مستقل عن تداول وصرف النقدية لمنع إخفاء أي اختلاس.'
    }
  }
];

/* =========================================================
   MODULES 19–22 (Part 3: Exam Mastery Hub)
   ========================================================= */
const MODULES_PART_3 = [
  /* ==================== MODULE 19 ==================== */
  {
    id: 19,
    part: 3,
    partLabel: { en: 'Part 3 · Exam Mastery Hub', ar: 'القسم 3 · مركز إتقان الامتحان' },
    shortTitle: { en: 'Mirror Matrix (Ch 12 vs. Ch 13)', ar: 'جدول المرآة (الفصل 12 مقابل 13)' },
    title: {
      en: 'The "Mirror" Comparison Table: Ch. 12 vs. Ch. 13',
      ar: 'جدول المقارنة "المرآة": دورة الإيرادات (12) مقابل دورة النفقات (13)'
    },
    subtitle: {
      en: 'Slide 13-51 states that Expenditure Cycle activities mirror Revenue Cycle activities — here is the complete side-by-side exam synthesis.',
      ar: 'تذكر شريحة 13-51 أن أنشطة دورة النفقات تعكس دورة الإيرادات كالمرآة — إليك المقارنة المتكاملة للمراجعة السريعة.'
    },
    slides: 'Synthesis of 12-1 to 13-88',
    sections: [
      {
        type: 'table',
        tone: 'purple',
        title: { en: 'Complete Cycle-to-Cycle Mirror Matrix', ar: 'مصفوفة المرآة الشاملة بين الدورتين' },
        recallCols: [1, 2],
        headers: [
          { en: 'Dimension', ar: 'البُعد' },
          { en: 'Ch. 12: Revenue Cycle (Sell & Collect)', ar: 'الفصل 12: دورة الإيرادات (البيع والتحصيل)' },
          { en: 'Ch. 13: Expenditure Cycle (Buy & Pay)', ar: 'الفصل 13: دورة النفقات (الشراء والصرف)' }
        ],
        rows: [
          [
            { en: 'Primary Objective', ar: 'الهدف الأساسي' },
            { en: 'Provide right product, right place, right time, right price — and collect cash.', ar: 'تقديم المنتج المناسب في المكان والوقت والسعر المناسب وتحصيل النقدية.' },
            { en: 'Minimize total cost of acquiring & maintaining inventories, supplies, and services.', ar: 'تقليل التكلفة الإجمالية لاقتناء والاحتفاظ بالمخزون واللوازم والخدمات.' }
          ],
          [
            { en: 'Primary External Party', ar: 'الشريك الخارجي الرئيسي' },
            { en: 'Customers (plus Carriers & Banks).', ar: 'العملاء (إضافة لشركات الشحن والبنوك).' },
            { en: 'Suppliers / Vendors.', ar: 'المورّدون (Suppliers / Vendors).' }
          ],
          [
            { en: 'Activity 1 (Order)', ar: 'النشاط 1 (الطلب)' },
            { en: 'Sales Order Entry (Sales Order Dept. → VP Marketing). Docs: Sales Order, Picking Ticket, Back Order.', ar: 'إدخال طلبات البيع (قسم طلبات البيع). المستندات: طلب بيع، أمر التقاط، طلب مؤجل.' },
            { en: 'Ordering Materials, Supplies & Services (Purchasing → VP Mfg). Docs: Purchase Requisition, Purchase Order (contract & promise to pay).', ar: 'طلب المواد واللوازم والخدمات (المشتريات). المستندات: طلب شراء داخلي، أمر شراء رسمي.' }
          ],
          [
            { en: 'Activity 2 (Goods Move)', ar: 'النشاط 2 (حركة البضائع)' },
            { en: 'Shipping (Goods OUT — Warehouse & Shipping → VP Mfg). Docs: Packing Slip, Bill of Lading (legal contract), Freight Bill.', ar: 'الشحن (خروج بضائع — المستودع والشحن). المستندات: قائمة تعبئة، بوليصة شحن، فاتورة شحن.' },
            { en: 'Receiving & Storing (Goods IN — Receiving & Inventory Stores → Warehouse Mgr → VP Mfg). Doc: Receiving Report (+ Blind PO control).', ar: 'الاستلام والتخزين (دخول بضائع — الاستلام والمخازن). المستند: تقرير الاستلام (+ أمر الشراء الأعمى).' }
          ],
          [
            { en: 'Activity 3 (Invoice / Ledger)', ar: 'النشاط 3 (الفواتير والسجلات)' },
            { en: 'Billing & Updating Accounts Receivable (Billing & AR → Controller). Methods: Open-Invoice vs. Balance-Forward.', ar: 'الفوترة وتحديث الذمم المدينة (الفوترة والذمم المدينة ← المراقب المالي). الطرق: فواتير مفتوحة أو رصيد مرحّل.' },
            { en: 'Approving Supplier Invoices (Accounts Payable → Controller). Methods: Non-Voucher vs. Voucher System & ERS (invoiceless).', ar: 'اعتماد فواتير المورّدين (الذمم الدائنة ← المراقب المالي). الطرق: نظام غير مستندي أو سندات صرف أو ERS.' }
          ],
          [
            { en: 'Activity 4 (Cash Move)', ar: 'النشاط 4 (حركة النقدية)' },
            { en: 'Cash Collections (Cash IN — Cashier → Treasurer). Methods: Mailroom, Lockbox, E-Lockbox, EFT/ACH, FEDI, Credit Cards.', ar: 'تحصيل النقدية (دخول نقد — أمين الصندوق ← أمين الخزينة). الطرق: البريد، Lockbox، EFT، FEDI، البطاقات.' },
            { en: 'Cash Disbursements (Cash OUT — Cashier → Treasurer). Authorized by Voucher Package; paid via Check, EFT, FEDI, Procurement Cards.', ar: 'صرف النقدية (خروج نقد — أمين الصندوق ← أمين الخزينة). بتفويض حزمة المستندات عبر شيك أو EFT أو FEDI.' }
          ],
          [
            { en: 'Exception Memos', ar: 'إشعارات التسوية والاستثناء' },
            { en: 'Credit Memo (reduces customer AR for returns, damaged allowances, write-offs — authorized by Credit Manager).', ar: 'إشعار دائن (يخفض رصيد العميل للمرتجعات والمسموحات وإعدام الديون — يعتمدها مدير الائتمان).' },
            { en: 'Debit Memo (sent by Purchasing to supplier for damaged/inferior goods to reduce AP; supplier replies with Credit Memo).', ar: 'إشعار مدين (يرسله المشتريات للمورّد لتخفيض الذمم الدائنة عند التلف/رداءة الجودة؛ ويرد المورّد بإشعار دائن).' }
          ],
          [
            { en: 'Top Fraud / Theft Control', ar: 'أبرز ضابط لمنع السرقة/الاحتيال' },
            { en: 'Separate Cashier from AR & Credit; Lockboxes/EFT/FEDI; Daily deposits; Independent bank rec.', ar: 'فصل أمين الصندوق عن الذمم المدينة والائتمان؛ صناديق Lockbox؛ الإيداع اليومي؛ التسوية البنكية المستقلة.' },
            { en: 'Separate Cashier from AP; Cancel supporting docs upon payment; Positive Pay; ACH blocks; Imprest petty cash; Blind PO.', ar: 'فصل أمين الصندوق عن الذمم الدائنة؛ إلغاء المستندات المؤيدة فور الدفع؛ الدفع الإيجابي؛ حظر ACH؛ النثرية المستديمة.' }
          ]
        ]
      }
    ]
  },

  /* ==================== MODULE 20 ==================== */
  {
    id: 20,
    part: 3,
    partLabel: { en: 'Part 3 · Exam Mastery Hub', ar: 'القسم 3 · مركز إتقان الامتحان' },
    shortTitle: { en: 'Master Glossary Cheat Sheet', ar: 'القاموس الشامل للمستندات والمصطلحات' },
    title: {
      en: 'Master Document & Key Terms Cheat Sheet',
      ar: 'القاموس الشامل للمستندات والمصطلحات المحاسبية (الفصلان 12 و 13)'
    },
    subtitle: {
      en: 'Searchable bilingual reference of all 24 essential documents, systems, and exam buzzwords across both chapters. Turn on Recall Mode to quiz yourself on definitions!',
      ar: 'مرجع ثنائي اللغة قابل للبحث يضم 24 مستنداً ومصطلحاً امتحانياً عبر الفصلين. فعّل وضع الاسترجاع النشط لاختبار حفظك للتعريفات!'
    },
    slides: 'All Documents & Terms (Pages 1–88)',
    sections: [
      {
        type: 'glossary',
        title: { en: 'Interactive Bilingual Glossary (24 Core Terms)', ar: 'القاموس التفاعلي ثنائي اللغة (24 مصطلحاً أساسياً)' }
      }
    ]
  },

  /* ==================== MODULE 21 ==================== */
  {
    id: 21,
    part: 3,
    partLabel: { en: 'Part 3 · Exam Mastery Hub', ar: 'القسم 3 · مركز إتقان الامتحان' },
    shortTitle: { en: 'Master SoD Exam Matrix', ar: 'مصفوفة الفصل بين المهام (SoD)' },
    title: {
      en: 'Master Segregation of Duties (SoD) Matrix',
      ar: 'المصفوفة الشاملة للفصل بين المهام (أشهر أفخاخ الامتحان)'
    },
    subtitle: {
      en: 'Quick-memorize reference: Who performs X, who they report to, and which incompatible duties they MUST NEVER combine.',
      ar: 'دليل حفظ سريع: من ينفّذ المهمة، ولمن يتبع إدارياً، وما المهام المتعارضة التي يُحظر عليه الجمع بينها أبداً.'
    },
    slides: 'SoD Synthesis (12-10, 15, 24, 32, 36, 38–40, 45; 13-55, 67–68, 74, 76, 82–83, 87)',
    sections: [
      {
        type: 'table',
        tone: 'purple',
        title: { en: 'Classic Exam Trap Matrix: "Who Can Do X, and Who MUST NOT Do Y?"', ar: 'مصفوفة أفخاخ الامتحان: من يفعل X، وما الذي يُحظر عليه فعله Y؟' },
        recallCols: [2, 3],
        headers: [
          { en: 'Role / Department', ar: 'الدور / القسم' },
          { en: 'Reports To', ar: 'التبعية الإدارية' },
          { en: 'Authorized Duties (CAN Do)', ar: 'المهام المصرح بها' },
          { en: 'Incompatible Duties (MUST NOT Do!)', ar: 'المهام المتعارضة (ممنوع الجمع بينها!)' }
        ],
        rows: [
          [
            { en: 'Sales Order Dept. (Ch 12)', ar: 'قسم طلبات البيع' },
            { en: 'VP of Marketing', ar: 'نائب الرئيس للتسويق' },
            { en: 'Take orders; General credit check (existing within limit); Check inventory; Issue Picking Ticket.', ar: 'استلام الطلبات، الفحص العام للائتمان، فحص المخزون، إصدار أمر الالتقاط.' },
            { en: 'Specific credit approval (new/over-limit); Authorize credit memos or write-offs; Custody of inventory.', ar: 'اعتماد ائتمان خاص، تفويض إشعارات دائنة أو إعدام ديون، حيازة المخزون.' }
          ],
          [
            { en: 'Credit Manager (Ch 12)', ar: 'مدير الائتمان' },
            { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
            { en: 'Specific credit approval; Authorize returns, damaged-goods allowances, credit memos, and uncollectible write-offs.', ar: 'التفويض الخاص للائتمان، واعتماد المرتجعات والمسموحات والإشعارات الدائنة وإعدام الديون.' },
            { en: 'Handle cash/checks; Maintain/post customer AR accounts; Take sales orders.', ar: 'استلام النقدية/الشيكات، الترحيل لحسابات الذمم المدينة، إدخال طلبات البيع.' }
          ],
          [
            { en: 'Shipping Dept. (Ch 12)', ar: 'قسم الشحن' },
            { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
            { en: '3-way quantity check; Pack & ship goods; Issue Packing Slip & Bill of Lading.', ar: 'المطابقة الثلاثية للكميات، التعبئة والشحن، إصدار قائمة التعبئة وبوليصة الشحن.' },
            { en: 'Billing customers (separating Shipping & Billing prevents Failure to Bill!).', ar: 'فوترة العملاء (فصل الشحن عن الفوترة يمنع إغفال الفوترة!).' }
          ],
          [
            { en: 'Accounts Receivable (Ch 12)', ar: 'حسابات الذمم المدينة' },
            { en: 'Controller → CFO', ar: 'المراقب المالي ← المدير المالي' },
            { en: 'Debit customer accounts for invoices; Credit accounts from Remittance Advices / Remittance Lists.', ar: 'القيد المدين بالفواتير والقيد الدائن بإشعارات وقوائم السداد.' },
            { en: 'ANY access to cash or customer checks; Authorizing credit memos or write-offs.', ar: 'أي وصول للنقدية أو الشيكات؛ اعتماد الإشعارات الدائنة أو إعدام الديون.' }
          ],
          [
            { en: 'Cashier — Revenue (Ch 12)', ar: 'أمين الصندوق (إيرادات)' },
            { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
            { en: 'Handle customer remittances; Endorse checks; Deposit all cash receipts daily.', ar: 'استلام مدفوعات العملاء، تظهير الشيكات، الإيداع اليومي بالبنك.' },
            { en: 'Update Accounts Receivable; Authorize credit memos/write-offs; Reconcile bank account.', ar: 'تحديث الذمم المدينة، اعتماد الإشعارات الدائنة، إعداد التسوية البنكية.' }
          ],
          [
            { en: 'Purchasing Dept. (Ch 13)', ar: 'قسم المشتريات' },
            { en: 'VP of Manufacturing', ar: 'نائب الرئيس للتصنيع' },
            { en: 'Select approved suppliers; Issue POs; Resolve receiving exceptions & prepare Debit Memos.', ar: 'اختيار المورّدين المعتمدين، إصدار أوامر الشراء، إعداد الإشعارات المدينة.' },
            { en: 'Receive deliveries; Hold inventory custody; Approve vendor invoices; Issue payments.', ar: 'استلام البضائع، حيازة المخزون، اعتماد الفواتير، إصدار المدفوعات.' }
          ],
          [
            { en: 'Receiving Dept. (Ch 13)', ar: 'قسم الاستلام' },
            { en: 'Warehouse Mgr → VP Mfg', ar: 'مدير المستودع ← نائب الرئيس للتصنيع' },
            { en: 'Verify valid open PO; Blind-count & inspect deliveries; Sign Receiving Report.', ar: 'التحقق من أمر شراء مفتوح، العدّ الأعمى والفحص، توقيع تقرير الاستلام.' },
            { en: 'Custody of Inventory Stores (must document transfer to Inventory Stores!); Issuing POs.', ar: 'حيازة المخازن (يجب فصل الاستلام عن حيازة المخزون!)؛ إصدار أوامر الشراء.' }
          ],
          [
            { en: 'Accounts Payable (Ch 13)', ar: 'حسابات الذمم الدائنة' },
            { en: 'Controller → CFO', ar: 'المراقب المالي ← المدير المالي' },
            { en: '3-way match / ERS verification; Approve invoices; Create Disbursement Voucher & Voucher Package; Post AP.', ar: 'المطابقة الثلاثية أو ERS، اعتماد الفواتير، إعداد سند وحزمة الصرف، ترحيل AP.' },
            { en: 'Write or sign checks; Initiate EFT payments; Edit supplier master file freely.', ar: 'تحرير أو توقيع الشيكات، تنفيذ تحويلات EFT، تعديل ملف المورّدين دون قيد.' }
          ],
          [
            { en: 'Cashier — Expenditure (Ch 13)', ar: 'أمين الصندوق (نفقات)' },
            { en: 'Treasurer → CFO', ar: 'أمين الخزينة ← المدير المالي' },
            { en: 'Issue check/EFT ONLY against complete Voucher Package; Cancel supporting docs; Account for check sequence.', ar: 'إصدار الدفع فقط مقابل حزمة مستندات مكتملة، إلغاء المستندات المؤيدة، مراجعة تسلسل الشيكات.' },
            { en: 'Approve vendor invoices (AP function); Add one-time/new suppliers; Reconcile bank account.', ar: 'اعتماد فواتير المورّدين، إضافة مورّدين، إعداد التسوية البنكية.' }
          ],
          [
            { en: 'Bank Reconciler (Both)', ar: 'مُعد التسوية البنكية (الدورتان)' },
            { en: 'Independent of Cash', ar: 'مستقل عن النقدية' },
            { en: 'Regularly reconcile bank statement to recorded book amounts.', ar: 'المطابقة الدورية لكشف الحساب البنكي مع السجلات الدفترية.' },
            { en: 'ANY cash collections handling or cash disbursements / check-writing duties.', ar: 'أي مهام متعلقة بتحصيل النقدية أو صرفها أو تحرير الشيكات.' }
          ]
        ]
      }
    ]
  },

  /* ==================== MODULE 22 ==================== */
  {
    id: 22,
    part: 3,
    partLabel: { en: 'Part 3 · Exam Mastery Hub', ar: 'القسم 3 · مركز إتقان الامتحان' },
    shortTitle: { en: 'Interactive Exam Practice Drill', ar: 'اختبار الامتحان التفاعلي (20 سؤالاً)' },
    title: {
      en: 'Interactive Exam Practice & Active Recall Drill (20 Questions)',
      ar: 'اختبار الممارسة الامتحانية التفاعلي (20 سؤالاً عالي الأهمية)'
    },
    subtitle: {
      en: 'High-yield exam scenarios targeting every classic AIS trap across Ch. 12, Ch. 13, and SoD — with instant English & Arabic explanations and saved progress.',
      ar: '20 سيناريو امتحانياً تستهدف أشهر أفخاخ الامتحان عبر الفصلين 12 و 13 والفصل بين المهام — مع شرح فوري بالعربية والإنجليزية وحفظ تلقائي لنتائجك.'
    },
    slides: 'Full Exam Review (Pages 1–88)',
    sections: [
      {
        type: 'quiz',
        title: { en: 'Self-Test Scenarios & Instant Feedback', ar: 'أسئلة الاختبار الذاتي مع التصحيح والشرح الفوري' }
      }
    ]
  }
];
