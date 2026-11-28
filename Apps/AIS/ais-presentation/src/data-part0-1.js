/* =========================================================
   PART 0 (Module 1) & PART 1 (Modules 2–10): Ch 12 Revenue Cycle
   100% Content Fidelity to PDF Slides 12-1 through 12-45
   ========================================================= */

const MODULES_PART_0_1 = [
  /* ==================== MODULE 1 ==================== */
  {
    id: 1,
    part: 0,
    partLabel: { en: 'Part 0 · Executive Orientation', ar: 'القسم 0 · التوجيه العام' },
    shortTitle: { en: 'Big Picture & Exam Roadmap', ar: 'الصورة الشاملة وخارطة الامتحان' },
    title: {
      en: 'Big Picture & AIS Exam Roadmap',
      ar: 'الصورة الشاملة وخارطة الامتحان لدورتي الإيرادات والنفقات'
    },
    subtitle: {
      en: 'How Chapter 12 (The Revenue Cycle) and Chapter 13 (The Expenditure Cycle) mirror each other and drive the entire Accounting Information System.',
      ar: 'كيف تعكس دورة النفقات (الفصل 13) دورة الإيرادات (الفصل 12) كالمرآة، وكيف تترابطان مع باقي دورات نظام المعلومات المحاسبية.'
    },
    slides: '12-1, 12-2, 13-46, 13-47',
    sections: [
      {
        type: 'diagram',
        tone: 'purple',
        title: { en: 'Cross-Cycle Ecosystem Overview', ar: 'منظومة الترابط بين دورات نظام المعلومات المحاسبية' },
        diagramId: 'ecosystem'
      },
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Chapter 12 & Chapter 13 Official Learning Objectives', ar: 'الأهداف التعليمية الرسمية للفصلين 12 و 13' },
        items: [
          {
            lead: { en: '1. Business Activities & Information Processing:', ar: '1. الأنشطة التجارية ومعالجة المعلومات:' },
            body: {
              en: 'Describe and explain the four basic business activities and related information processing operations performed in both the Revenue Cycle (Sales to Cash Collections) and the Expenditure Cycle (Purchasing to Cash Disbursements).',
              ar: 'وصف وشرح الأنشطة التجارية الأساسية الأربعة وعمليات معالجة المعلومات المرتبطة بها في كلٍّ من دورة الإيرادات (من البيع إلى تحصيل النقدية) ودورة النفقات (من الشراء إلى صرف النقدية).'
            }
          },
          {
            lead: { en: '2. Key Decisions & Information Needs:', ar: '2. القرارات الرئيسية والاحتياجات المعلوماتية:' },
            body: {
              en: 'Discuss the key operational and financial decisions made in each cycle (e.g., credit approval, inventory availability, EOQ/MRP/JIT ordering, supplier selection, payment timing) and identify the information needed to make those decisions.',
              ar: 'مناقشة القرارات التشغيلية والمالية الرئيسية في كل دورة (مثل اعتماد الائتمان، توفر المخزون، أساليب طلب المخزون EOQ/MRP/JIT، اختيار المورّدين، وتوقيت السداد) وتحديد المعلومات اللازمة لاتخاذها.'
            }
          },
          {
            lead: { en: '3. Threats & Control Evaluation (Top Exam Weight):', ar: '3. التهديدات وتقييم الضوابط الرقابية (الأعلى وزناً في الامتحان):' },
            body: {
              en: 'Identify major threats across general master data and all four activities in both cycles, and evaluate the adequacy of specific control procedures—especially Segregation of Duties (SoD), reconciliations, and IT controls.',
              ar: 'تحديد التهديدات الرئيسية في البيانات الرئيسية والأنشطة الأربعة بكلتا الدورتين، وتقييم كفاية الإجراءات الرقابية المحددة—وبخاصة الفصل بين المهام (SoD)، والمطابقات، وضوابط تقنية المعلومات.'
            }
          }
        ]
      },
      {
        type: 'callout',
        tone: 'teal',
        title: { en: 'Quick Guide to Studying Here', ar: 'دليل سريع للمذاكرة هنا' },
        body: {
          en: 'All 88 slides are organized into 22 clear modules with zero omitted exam facts, direct Threat → Control pairings, and clean interactive diagrams.',
          ar: 'تم تنظيم الشرائح الـ 88 في 22 وحدة واضحة دون حذف أي معلومة امتحانية، مع ربط مباشر لكل تهديد بضوابطه الرقابية ومخططات تفاعلية واضحة.'
        },
        bullets: [
          { en: 'Tap "عربي" in the top bar anytime to turn Arabic translations ON or OFF.', ar: 'اضغط على زر "عربي" في الشريط العلوي لتشغيل أو إيقاف الترجمة العربية في أي لحظة.' },
          { en: 'Tap "Hide Answers" to blur controls and definitions—then tap any blurred box to check your memory.', ar: 'اضغط "Hide Answers" لتمويه الضوابط والتعريفات، ثم اضغط على أي مربع مُموّه للتحقق من تذكّرك.' },
          { en: 'Finish with Modules 19–22 for the Ch. 12 vs. Ch. 13 Mirror Table, Glossary, SoD Matrix, and 20-question Practice Quiz.', ar: 'اختم بالوحدات 19–22 لجدول المقارنة والقاموس ومصفوفة الفصل بين المهام واختبار الممارسة (20 سؤالاً).' }
        ]
      }
    ]
  },

  /* ==================== MODULE 2 ==================== */
  {
    id: 2,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Revenue Overview & Context', ar: 'نظرة عامة وسياق دورة الإيرادات' },
    title: {
      en: 'Revenue Cycle Overview, Objective & Information Flows',
      ar: 'نظرة عامة على دورة الإيرادات: الهدف وتدفقات المعلومات'
    },
    subtitle: {
      en: 'Core purpose of the Revenue Cycle, primary external partner, cross-cycle information flows, and the 4 core activities.',
      ar: 'الهدف الأساسي لدورة الإيرادات، الشريك الخارجي الرئيسي، تدفقات المعلومات مع الدورات الأخرى، والأنشطة الأربعة الرئيسية.'
    },
    slides: '12-3 to 12-6',
    fixNote: 'Corrected typo on Slide 12-5 ("5when" → "when") and rebuilt low-res DFDs from Slides 12-3 and 12-6.',
    sections: [
      {
        type: 'callout',
        tone: 'blue',
        title: { en: 'Primary Objective of the Revenue Cycle (Slide 12-4)', ar: 'الهدف الأساسي لدورة الإيرادات (شريحة 12-4)' },
        body: {
          en: 'Provide the right product, in the right place, at the right time, for the right price — providing goods and services to customers and collecting cash in payment for those sales.',
          ar: 'تقديم المنتج المناسب، في المكان المناسب، في الوقت المناسب، وبالسعر المناسب — عبر تزويد العملاء بالسلع والخدمات وتحصيل النقدية مقابل تلك المبيعات.'
        },
        bullets: [
          { en: 'Primary external exchange of information is with CUSTOMERS.', ar: 'التبادل الخارجي الرئيسي للمعلومات يكون مع العملاء (Customers).' }
        ]
      },
      {
        type: 'diagram',
        tone: 'blue',
        title: { en: 'Revenue Cycle Context Diagram (DFD)', ar: 'مخطط السياق لدورة الإيرادات' },
        diagramId: 'rev-context'
      },
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Information Flows to Other Accounting Cycles (Slide 12-5)', ar: 'تدفقات المعلومات إلى الدورات المحاسبية الأخرى (شريحة 12-5)' },
        items: [
          {
            lead: { en: 'Expenditure & Production Cycles:', ar: 'دورتا النفقات والإنتاج:' },
            body: {
              en: 'Receive information about sales transactions so they know when to initiate the purchase (retail/expenditure) or production (manufacturing) of more inventory (e.g., Back Orders).',
              ar: 'تستلمان معلومات عن معاملات المبيعات لتحديد الوقت المناسب لبدء شراء المزيد من المخزون (دورة النفقات) أو إنتاجه (دورة الإنتاج) مثل أوامر الطلب المؤجل.'
            }
          },
          {
            lead: { en: 'Human Resources / Payroll Cycle:', ar: 'دورة الموارد البشرية والرواتب:' },
            body: {
              en: 'Uses information about sales to calculate employee commissions and bonuses.',
              ar: 'تستخدم معلومات المبيعات لحساب عمولات ومكافآت مندوبي المبيعات.'
            }
          },
          {
            lead: { en: 'General Ledger & Reporting Function:', ar: 'وظيفة الأستاذ العام وإعداد التقارير:' },
            body: {
              en: 'Uses information produced by the revenue cycle in preparing financial statements and performance reports.',
              ar: 'تستخدم المعلومات الصادرة عن دورة الإيرادات في إعداد القوائم المالية وتقارير الأداء.'
            }
          }
        ]
      },
      {
        type: 'diagram',
        tone: 'blue',
        title: { en: 'The 4 Basic Revenue Cycle Activities (Slide 12-6)', ar: 'الأنشطة الأربعة الأساسية لدورة الإيرادات (شريحة 12-6)' },
        diagramId: 'rev-pipeline'
      }
    ]
  },

  /* ==================== MODULE 3 ==================== */
  {
    id: 3,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Revenue Org Chart & SoD', ar: 'الهيكل التنظيمي والفصل بين المهام' },
    title: {
      en: 'Revenue Cycle Org Chart & Segregation of Duties (SoD)',
      ar: 'الهيكل التنظيمي لدورة الإيرادات والفصل بين المهام (SoD)'
    },
    subtitle: {
      en: 'Interactive hierarchy consolidating Slides 12-10, 12-24, 12-32, and 12-40 — separating Authorization, Asset Custody, and Recording.',
      ar: 'مخطط تنظيمي تفاعلي يدمج الشرائح 12-10 و 12-24 و 12-32 و 12-40 — مع الفصل الواضح بين التفويض وحيازة الأصول والتسجيل المحاسبي.'
    },
    slides: '12-10, 12-24, 12-32, 12-40',
    sections: [
      {
        type: 'diagram',
        tone: 'purple',
        title: { en: 'Interactive Revenue Cycle Organization Chart', ar: 'الهيكل التنظيمي التفاعلي لدورة الإيرادات' },
        diagramId: 'rev-org'
      },
      {
        type: 'cards',
        tone: 'purple',
        title: { en: 'The Three Pillars of Segregation of Duties in Ch. 12', ar: 'الركائز الثلاث للفصل بين المهام في الفصل 12' },
        cards: [
          {
            tone: 'blue',
            badge: { en: 'Authorization', ar: 'التفويض والاعتماد' },
            title: { en: 'Sales Order & Credit Manager', ar: 'قسم طلبات البيع ومدير الائتمان' },
            body: {
              en: 'Sales Order (under VP of Marketing) accepts orders and performs general credit checks. Credit Manager (under Treasurer) grants specific credit approval and authorizes returns, allowances, and write-offs.',
              ar: 'قسم طلبات البيع (تحت نائب الرئيس للتسويق) يستلم الطلبات ويجري الفحص العام للائتمان. مدير الائتمان (تحت أمين الخزينة) يمنح الاعتماد الخاص للائتمان ويفوّض المرتجعات والخصومات وإعدام الديون.'
            }
          },
          {
            tone: 'amber',
            badge: { en: 'Asset Custody', ar: 'حيازة الأصول' },
            title: { en: 'Warehouse, Shipping & Cashier', ar: 'المستودع والشحن وأمين الصندوق' },
            body: {
              en: 'Warehouse & Shipping (both under VP of Manufacturing) hold custody of physical inventory. Cashier (under Treasurer) holds custody of cash/checks and makes bank deposits.',
              ar: 'المستودع والشحن (تحت نائب الرئيس للتصنيع) يحوزان المخزون المادي. أمين الصندوق (تحت أمين الخزينة) يحوز النقدية والشيكات ويودعها في البنك.'
            }
          },
          {
            tone: 'teal',
            badge: { en: 'Recording', ar: 'التسجيل المحاسبي' },
            title: { en: 'Billing Dept. & Accounts Receivable', ar: 'قسم الفوترة وحسابات الذمم المدينة' },
            body: {
              en: 'Both report to the Controller (under CFO). Billing creates sales invoices; AR debits/credits customer accounts. Neither ever touches physical inventory or cash!',
              ar: 'يتبع كلاهما للمراقب المالي (تحت المدير المالي CFO). قسم الفوترة يصدر فواتير البيع، والذمم المدينة تقيد المدين والدائن لحسابات العملاء. ولا يجوز لأي منهما لمس المخزون أو النقدية أبداً!'
            }
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 4 ==================== */
  {
    id: 4,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'General Revenue Threats & Controls', ar: 'التهديدات والضوابط العامة للإيرادات' },
    title: {
      en: 'General Revenue Cycle Threats & Controls',
      ar: 'التهديدات العامة لدورة الإيرادات وضوابطها الرقابية'
    },
    subtitle: {
      en: 'Cycle-wide threats affecting master data integrity, confidentiality, availability, and operational performance — mapped directly to all 7 controls.',
      ar: 'التهديدات الشاملة التي تؤثر على سلامة البيانات الرئيسية وسريتها وتوفرها والأداء التشغيلي — مربوطة مباشرةً بجميع الضوابط السبعة.'
    },
    slides: '12-7 to 12-8',
    sections: [
      {
        type: 'threats',
        title: { en: 'Explicit Threat → Control Mapping (General Revenue Cycle)', ar: 'ربط التهديدات بالضوابط الرقابية (عام - دورة الإيرادات)' },
        items: [
          {
            code: 'G1',
            threat: { en: 'Inaccurate or invalid master data', ar: 'بيانات رئيسية غير دقيقة أو غير صالحة' },
            controls: [
              { en: 'Data processing integrity controls', ar: 'ضوابط سلامة معالجة البيانات' },
              { en: 'Restriction of access to master data', ar: 'تقييد الوصول إلى البيانات الرئيسية' },
              { en: 'Review of all changes to master data', ar: 'مراجعة جميع التغييرات التي تطرأ على البيانات الرئيسية' }
            ]
          },
          {
            code: 'G2',
            threat: { en: 'Unauthorized disclosure of sensitive information', ar: 'الإفصاح غير المصرح به عن المعلومات الحساسة' },
            controls: [
              { en: 'Access controls', ar: 'ضوابط الوصول والصلاحيات' },
              { en: 'Encryption', ar: 'التشفير (Encryption)' }
            ]
          },
          {
            code: 'G3',
            threat: { en: 'Loss or destruction of master data', ar: 'فقدان أو تلف البيانات الرئيسية' },
            controls: [
              { en: 'Backup and disaster recovery procedures', ar: 'إجراءات النسخ الاحتياطي والتعافي من الكوارث' }
            ]
          },
          {
            code: 'G4',
            threat: { en: 'Poor performance', ar: 'ضعف الأداء التشغيلي' },
            controls: [
              { en: 'Managerial reports', ar: 'التقارير الإدارية الدورية' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 5 ==================== */
  {
    id: 5,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Activity 1: Sales Order Entry', ar: 'النشاط 1: إدخال طلبات البيع' },
    title: {
      en: 'Activity 1: Sales Order Entry — Process, Credit & IT',
      ar: 'النشاط 1: إدخال طلبات البيع — الخطوات والائتمان وتقنية المعلومات'
    },
    subtitle: {
      en: 'All 4 steps performed by Sales Order Dept. (reports to VP of Marketing), General vs. Specific Credit Authorization, Back-Order routing, and IT efficiencies.',
      ar: 'الخطوات الأربع التي ينفذها قسم طلبات البيع (تابع لنائب الرئيس للتسويق)، مقارنة التفويض العام والخاص للائتمان، منطق الطلب المؤجل، وكفاءات تقنية المعلومات.'
    },
    slides: '12-9, 12-11 to 12-19',
    sections: [
      {
        type: 'diagram',
        tone: 'blue',
        title: { en: 'Sales Order Entry Process & Back-Order Branching', ar: 'مسار إدخال طلبات البيع وتفرع الطلب المؤجل' },
        diagramId: 'sales-entry'
      },
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Step 1.1: Take Customer Orders (Slides 12-9, 12-12)', ar: 'الخطوة 1.1: استلام طلبات العملاء (شرائح 12-9، 12-12)' },
        items: [
          {
            lead: { en: 'Department & Reporting:', ar: 'القسم والتبعية الإدارية:' },
            body: {
              en: 'Performed by the Sales Order Department, which typically reports to the VP of Marketing.',
              ar: 'ينفذها قسم طلبات البيع، والذي يتبع عادةً لنائب الرئيس للتسويق (VP of Marketing).'
            }
          },
          {
            lead: { en: '5 Channels for Receiving Order Data:', ar: '5 قنوات لاستلام بيانات الطلب:' },
            body: {
              en: 'Completed and received on a Sales Order document (paper or electronic): In the store, by mail, by phone, on a Website, or by a salesperson in the field.',
              ar: 'يُستلم طلب البيع (ورقياً أو إلكترونياً) عبر: المتجر، أو البريد، أو الهاتف، أو الموقع الإلكتروني، أو مندوب المبيعات الميداني.'
            }
          },
          {
            lead: { en: '4 Key Details on the Sales Order:', ar: '4 بيانات أساسية يتضمنها طلب البيع:' },
            body: {
              en: 'Item numbers ordered, Quantities, Prices, and Salesperson.',
              ar: 'أرقام الأصناف المطلوبة، والكميات، والأسعار، واسم مندوب المبيعات.'
            }
          }
        ]
      },
      {
        type: 'table',
        tone: 'purple',
        title: { en: 'Step 1.2: General vs. Specific Credit Authorization (Slides 12-14, 12-15)', ar: 'الخطوة 1.2: مقارنة التفويض العام والخاص للائتمان (شرائح 12-14، 12-15)' },
        recallCols: [1, 2],
        headers: [
          { en: 'Criterion', ar: 'وجه المقارنة' },
          { en: 'General Authorization', ar: 'التفويض العام للائتمان' },
          { en: 'Specific Authorization', ar: 'التفويض الخاص للائتمان' }
        ],
        rows: [
          [
            { en: 'Which Customers?', ar: 'الفئة المستهدفة من العملاء' },
            { en: 'Existing customers who are BELOW their credit limit and have NO past-due balances.', ar: 'العملاء الحاليون الذين لم يتجاوزوا حدهم الائتماني وليس لديهم أرصدة متأخرة السداد.' },
            { en: 'Customers who are: (1) New, (2) Have past-due balances, OR (3) Placing orders that would exceed their credit limit.', ar: 'العملاء: (1) الجدد، أو (2) من لديهم أرصدة متأخرة السداد، أو (3) من تتجاوز طلباتهم حد الائتمان المسموح.' }
          ],
          [
            { en: 'How / Who Approves?', ar: 'آلية ومن يقوم بالاعتماد؟' },
            { en: 'Checking the customer master file to verify account and credit status (routine check by sales order system/clerk). Credit limits vary by customer based on past history and ability to pay.', ar: 'التحقق من ملف العملاء الرئيسي للتأكد من الحساب وحالة الائتمان (يختلف الحد الائتماني حسب التاريخ الائتماني والقدرة على السداد).' },
            { en: 'Must be approved specifically by the Credit Manager, who reports to the Treasurer (not Sales/Marketing!).', ar: 'يتم حصرياً بواسطة مدير الائتمان (Credit Manager)، الذي يتبع لأمين الخزينة (Treasurer) وليس للمبيعات!' }
          ]
        ]
      },
      {
        type: 'points',
        tone: 'amber',
        title: { en: 'Step 1.3: Check Inventory Availability & Back-Order Logic (Slides 12-16, 12-17)', ar: 'الخطوة 1.3: فحص توفر المخزون ومنطق الطلب المؤجل (شرائح 12-16، 12-17)' },
        items: [
          {
            lead: { en: '3 Quantities Checked on Screen:', ar: '3 كميات يراجعها موظف طلبات البيع على الشاشة:' },
            body: {
              en: 'After credit is approved, verify sufficient inventory and advise the customer of the delivery date by checking: (1) Quantity on hand, (2) Quantity already committed to others, and (3) Quantity on order.',
              ar: 'بعد اعتماد الائتمان، يُفحص توفر المخزون وإبلاغ العميل بموعد التسليم عبر مراجعة: (1) الكمية المتوفرة فعلياً، (2) الكمية المحجوزة لعملاء آخرين، (3) الكمية المطلوبة قيد التوريد.'
            }
          },
          {
            lead: { en: 'If Sufficient Units Exist:', ar: 'في حال توفر كمية كافية لتنفيذ الطلب:' },
            body: {
              en: 'Complete the sales order, update the quantity available field in the inventory file, notify Shipping, Inventory (Warehouse), and Billing departments, and send an acknowledgment to the customer.',
              ar: 'استكمال طلب البيع، تحديث حقل الكمية المتاحة في ملف المخزون، إشعار أقسام الشحن والمخزون (المستودع) والفوترة، وإرسال تأكيد استلام الطلب للعميل.'
            }
          },
          {
            lead: { en: 'If NOT Enough Units → Initiate a Back Order (Classic Exam Distinction!):', ar: 'في حال عدم توفر كمية كافية ← إصدار أمر طلب مؤجل (سؤال امتحان متكرر!):' },
            body: {
              en: 'Manufacturing companies notify the Production Department to manufacture more units. Retail companies notify Purchasing that more units should be purchased.',
              ar: 'الشركات الصناعية تُشعر قسم الإنتاج لتصنيع وحدات إضافية. شركات التجزئة تُشعر قسم المشتريات لشراء وحدات إضافية.'
            }
          }
        ]
      },
      {
        type: 'cards',
        tone: 'teal',
        title: { en: 'Step 1.4 & IT Efficiency Improvements (Slides 12-13, 12-18, 12-19)', ar: 'الخطوة 1.4 وتحسينات تقنية المعلومات (شرائح 12-13، 12-18، 12-19)' },
        cards: [
          {
            badge: { en: 'IT Automation', ar: 'أتمتة الطلبات' },
            title: { en: 'Online Routing, Solicitations & Choiceboards', ar: 'التوجيه المباشر ولوحات الاختيار (Choiceboards)' },
            body: {
              en: 'Online orders route directly to the warehouse for picking and shipping; sales history customizes solicitations; Choiceboards let customers customize their orders.',
              ar: 'الطلبات الإلكترونية تُوجَّه مباشرةً للمستودع للالتقاط والشحن؛ يُستخدم سجل المبيعات لتخصيص العروض الترويجية؛ وتُتيح لوحات الاختيار (Choiceboards) للعملاء تخصيص طلباتهم.'
            }
          },
          {
            badge: { en: 'Step 1.4 · Service', ar: 'الخطوة 1.4 · خدمة العملاء' },
            title: { en: 'Customer Inquiries & CRM Systems', ar: 'الرد على الاستفسارات وأنظمة CRM' },
            body: {
              en: 'Inquiries may occur before or after an order (handled by Customer Service or Sales Order Entry). CRM systems organize customer data for efficient, personalized service and proactive reorder outreach.',
              ar: 'قد تحدث الاستفسارات قبل الطلب أو بعده (يتولاها قسم خدمة العملاء أو طلبات البيع). وتنظم أنظمة إدارة علاقات العملاء (CRM) البيانات لتقديم خدمة مخصصة والتواصل الاستباقي لإعادة الطلب.'
            }
          },
          {
            badge: { en: 'E-Commerce', ar: 'التجارة الإلكترونية' },
            title: { en: 'Website Design Effectiveness', ar: 'فعالية تصميم الموقع الإلكتروني' },
            body: {
              en: 'Review customer interaction records to spot problems. A poorly-designed, hard-to-use website creates customer ill will; a well-designed site increases sales by analyzing website traffic to identify high-interest products.',
              ar: 'مراجعة سجلات تفاعل العملاء لاكتشاف المشكلات. الموقع سيئ التصميم يسبب استياء العملاء، بينما يوفر الموقع المصمم جيداً تحليلات لحركة الزوار لتحديد المنتجات الأكثر طلباً وزيادة المبيعات.'
            }
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 6 ==================== */
  {
    id: 6,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Sales Order Threats & Controls', ar: 'تهديدات وضوابط طلبات البيع' },
    title: {
      en: 'Activity 1: Sales Order Entry Threats & Controls',
      ar: 'النشاط 1: تهديدات وضوابط إدخال طلبات البيع'
    },
    subtitle: {
      en: 'All 5 Sales Order Entry threats (Slide 12-20) mapped directly to all 12 controls (Slide 12-21). Toggle Recall Mode to drill!',
      ar: 'التهديدات الخمسة لإدخال طلبات البيع (شريحة 12-20) مربوطة مباشرةً بجميع الضوابط الـ 12 (شريحة 12-21).'
    },
    slides: '12-20 to 12-21',
    sections: [
      {
        type: 'threats',
        title: { en: 'Sales Order Entry Threat → Control Matrix', ar: 'مصفوفة تهديدات وضوابط إدخال طلبات البيع' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Incomplete / inaccurate orders', ar: 'طلبات بيع غير مكتملة أو غير دقيقة' },
            controls: [
              { en: 'Data entry edit controls (see Chapter 10)', ar: 'ضوابط تدقيق إدخال البيانات (انظر الفصل 10)' },
              { en: 'Restriction of access to master data', ar: 'تقييد الوصول إلى البيانات الرئيسية' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Invalid orders', ar: 'طلبات بيع غير صالحة أو غير شرعية' },
            controls: [
              { en: 'Digital signatures or written signatures', ar: 'التوقيعات الرقمية أو التوقيعات الخطية' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Uncollectible accounts', ar: 'حسابات غير قابلة للتحصيل (ديون معدومة)' },
            controls: [
              { en: 'Credit limits', ar: 'وضع حدود ائتمانية للعملاء' },
              { en: 'Specific authorization to approve sales to new customers or sales that exceed a customer’s credit limit', ar: 'تفويض خاص لاعتماد المبيعات للعملاء الجدد أو التي تتجاوز الحد الائتماني للعميل' },
              { en: 'Aging of accounts receivable', ar: 'تحليل أعمار حسابات الذمم المدينة' }
            ]
          },
          {
            code: 'T4',
            threat: { en: 'Stockouts or excess inventory', ar: 'نفاد المخزون أو تكدّس المخزون الفائض' },
            controls: [
              { en: 'Perpetual inventory control system', ar: 'نظام الجرد المستمر للمخزون' },
              { en: 'Use of bar-codes or RFID', ar: 'استخدام الباركود أو تقنية RFID' },
              { en: 'Training', ar: 'تدريب الموظفين' },
              { en: 'Periodic physical counts of inventory', ar: 'الجرد الفعلي الدوري للمخزون' },
              { en: 'Sales forecasts and activity reports', ar: 'توقعات المبيعات وتقارير النشاط' }
            ]
          },
          {
            code: 'T5',
            threat: { en: 'Loss of customers', ar: 'فقدان العملاء' },
            controls: [
              { en: 'CRM systems, self-help Web sites, and proper evaluation of customer service ratings', ar: 'أنظمة إدارة علاقات العملاء (CRM)، مواقع الخدمة الذاتية، والتقييم السليم لتصنيفات خدمة العملاء' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 7 ==================== */
  {
    id: 7,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Activity 2: Shipping & Controls', ar: 'النشاط 2: الشحن والمستندات والضوابط' },
    title: {
      en: 'Activity 2: Shipping — Process, Key Documents & Controls',
      ar: 'النشاط 2: الشحن — الخطوات والمستندات الرئيسية والضوابط الرقابية'
    },
    subtitle: {
      en: 'Pick & Pack vs. Ship, the 3-way shipping count verification, all 4 shipping documents (Picking Ticket, Packing Slip, Bill of Lading, Freight Bill), and mapped controls.',
      ar: 'التقاط وتجهيز الطلب مقابل الشحن، المطابقة الثلاثية للكميات، المستندات الأربعة للشحن، وربط التهديدات بالضوابط.'
    },
    slides: '12-22, 12-23, 12-25 to 12-29',
    fixNote: 'Deduplicated repeated "Bar-code and RFID technology" bullet from Slide 12-29 while keeping it explicitly linked to each threat it mitigates.',
    sections: [
      {
        type: 'diagram',
        tone: 'blue',
        title: { en: 'Shipping Workflow & 3-Way Quantity Verification', ar: 'مسار عملية الشحن والمطابقة الثلاثية للكميات' },
        diagramId: 'shipping-flow'
      },
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Departments & Step-by-Step Shipping Operations (Slides 12-23, 12-25, 12-26)', ar: 'الأقسام المسؤولة والخطوات التشغيلية للشحن (شرائح 12-23، 12-25، 12-26)' },
        items: [
          {
            lead: { en: 'Org Roles & Custody:', ar: 'الأدوار التنظيمية وحيازة الأصول:' },
            body: {
              en: 'Warehouse picks the order; Shipping packs and ships the order. Both functions hold custody of inventory and ultimately report to the VP of Manufacturing.',
              ar: 'المستودع يتولى التقاط البضاعة؛ وقسم الشحن يتولى التعبئة والشحن. كلتا الوظيفتين تحوزان المخزون وتتبعان لنائب الرئيس للتصنيع (VP of Manufacturing).'
            }
          },
          {
            lead: { en: '3-Way Quantity Comparison at Shipping:', ar: 'المطابقة الثلاثية للكميات في قسم الشحن:' },
            body: {
              en: 'Before shipping, Shipping compares: (1) Physical count of inventory, (2) Quantities indicated on the Picking Ticket, and (3) Quantities on the Sales Order.',
              ar: 'قبل الشحن يقارن قسم الشحن بين ثلاث كميات: (1) الجرد الفعلي للبضاعة، (2) الكميات المسجلة على أمر الالتقاط، (3) الكميات في طلب البيع.'
            }
          },
          {
            lead: { en: 'Online Recording & System Updates:', ar: 'التسجيل الفوري وتحديث النظام:' },
            body: {
              en: 'The shipping clerk records online: the sales order number, item numbers ordered, and quantities shipped. This updates the quantity-on-hand field in the inventory master file and produces the Packing Slip.',
              ar: 'يُسجل موظف الشحن عبر النظام: رقم طلب البيع، وأرقام الأصناف المطلوبة، والكميات المشحونة؛ مما يحدّث حقل الكمية المتوفرة في ملف المخزون الرئيسي ويُصدر قائمة التعبئة.'
            }
          }
        ]
      },
      {
        type: 'cards',
        tone: 'amber',
        title: { en: 'The 4 Essential Shipping Documents (Slides 12-25 to 12-27)', ar: 'المستندات الأربعة الأساسية لعملية الشحن (شرائح 12-25 إلى 12-27)' },
        cards: [
          {
            badge: { en: 'Trigger Document', ar: 'مستند تشغيل' },
            title: { en: 'Picking Ticket', ar: 'أمر التجهيز والالتقاط (Picking Ticket)' },
            body: {
              en: 'Printed by Sales Order Entry to trigger pick-and-pack. Identifies WHICH products to pick and WHAT quantity. Warehouse workers record quantities picked on it (paper or electronic).',
              ar: 'يُطبع بواسطة قسم طلبات البيع لبدء الالتقاط والتجهيز. يحدد الأصناف المطلوب التقاطها وكمياتها، ويسجل موظفو المستودع الكميات الملتقطة عليه.'
            },
            recall: true
          },
          {
            badge: { en: 'Accompanies Shipment', ar: 'مرافق للشحنة' },
            title: { en: 'Packing Slip', ar: 'قائمة التعبئة (Packing Slip)' },
            body: {
              en: 'Generated when shipping clerk records shipment online. Lists the quantity and description of each item included in the shipment. Accompanies the shipment.',
              ar: 'تُصدر عند تسجيل الشحن إلكترونياً، وتوضح كمية ووصف كل صنف داخل الشحنة وترافق البضاعة إلى العميل.'
            },
            recall: true
          },
          {
            badge: { en: 'Legal Contract!', ar: 'عقد قانوني!' },
            title: { en: 'Bill of Lading', ar: 'بوليصة الشحن (Bill of Lading)' },
            body: {
              en: 'A LEGAL CONTRACT defining responsibility for goods in transit (multiple copies). Identifies: (1) Carrier, (2) Source, (3) Destination, (4) Special shipping instructions, and (5) Who pays for shipping.',
              ar: 'عقد قانوني يحدد المسؤولية عن البضائع أثناء النقل (تُعد منه عدة نسخ). يحدد: شركة الشحن، المصدر، الوجهة، تعليمات الشحن الخاصة، والطرف الذي يدفع تكلفة الشحن.'
            },
            recall: true
          },
          {
            badge: { en: 'Carrier Charge', ar: 'فاتورة النقل' },
            title: { en: 'Freight Bill', ar: 'فاتورة الشحن (Freight Bill)' },
            body: {
              en: 'Accompanies the shipment along with the Packing Slip and a copy of the Bill of Lading. Note: Sometimes the Bill of Lading doubles as the Freight Bill.',
              ar: 'ترافق الشحنة مع قائمة التعبئة ونسخة من بوليصة الشحن. ملاحظة: أحياناً تعمل بوليصة الشحن كفاتورة شحن في الوقت نفسه.'
            },
            recall: true
          }
        ]
      },
      {
        type: 'threats',
        title: { en: 'Shipping Threat → Control Matrix (Slides 12-28 to 12-29)', ar: 'مصفوفة تهديدات وضوابط الشحن (شرائح 12-28 إلى 12-29)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Picking the wrong items or the wrong quantity', ar: 'التقاط أصناف خاطئة أو كميات خاطئة' },
            controls: [
              { en: 'Bar-code and RFID technology', ar: 'استخدام تقنيات الباركود والـ RFID' },
              { en: 'Reconciliation of picking lists to sales order details', ar: 'مطابقة قوائم الالتقاط مع تفاصيل طلب البيع' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Theft of inventory', ar: 'سرقة المخزون' },
            controls: [
              { en: 'Restriction of physical access to inventory', ar: 'تقييد الوصول المادي إلى المخزون' },
              { en: 'Documentation of all inventory transfers', ar: 'توثيق جميع عمليات نقل المخزون' },
              { en: 'RFID and bar-code technology', ar: 'تقنيات RFID والباركود لتتبع حركة المخزون' },
              { en: 'Periodic physical counts of inventory and reconciliation to recorded quantities', ar: 'الجرد الفعلي الدوري للمخزون ومطابقته مع الكميات الدفترية' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Shipping errors (delay or failure to ship, wrong quantities, wrong items, wrong addresses, duplication)', ar: 'أخطاء الشحن (تأخير أو عدم الشحن، كميات أو أصناف أو عناوين خاطئة، أو تكرار الشحن)' },
            controls: [
              { en: 'Reconciliation of shipping documents with sales orders, picking lists, and packing slips', ar: 'مطابقة مستندات الشحن مع طلبات البيع وقوائم الالتقاط وقوائم التعبئة' },
              { en: 'Use RFID systems to identify delays', ar: 'استخدام أنظمة RFID لاكتشاف تأخيرات الشحن' },
              { en: 'Data entry via bar-code scanners and RFID', ar: 'إدخال البيانات باستخدام ماسحات الباركود و RFID' },
              { en: 'Data entry edit controls (if shipping data entered on terminals)', ar: 'ضوابط تدقيق إدخال البيانات (عند الإدخال عبر الطرفيات)' },
              { en: 'Configuration of ERP system to prevent duplicate shipments', ar: 'تهيئة نظام تخطيط موارد المؤسسات (ERP) لمنع تكرار الشحنات' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 8 ==================== */
  {
    id: 8,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Activity 3: Billing & AR Methods', ar: 'النشاط 3: الفوترة وطرق الذمم المدينة' },
    title: {
      en: 'Activity 3: Billing & Accounts Receivable — Process & Methods',
      ar: 'النشاط 3: إعداد الفواتير والذمم المدينة — العمليات وطرق الإدارة'
    },
    subtitle: {
      en: 'Invoicing vs. Updating AR, Open-Invoice Method (with Remittance Advice turnaround document) vs. Balance-Forward Method, and Credit Manager exception adjustments.',
      ar: 'الفوترة مقابل تحديث الذمم المدينة، مقارنة طريقة الفواتير المفتوحة (مع إشعار السداد الدوري) بطريقة الرصيد المرحّل، وإجراءات الاستثناءات عبر مدير الائتمان.'
    },
    slides: '12-30, 12-31, 12-33 to 12-36',
    sections: [
      {
        type: 'diagram',
        tone: 'blue',
        title: { en: 'Billing & Updating Accounts Receivable Flow', ar: 'مسار الفوترة وتحديث حسابات الذمم المدينة' },
        diagramId: 'billing-flow'
      },
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Core Tasks of Invoicing & Accounts Receivable (Slides 12-31, 12-33)', ar: 'المهام الأساسية للفوترة والذمم المدينة (شرائح 12-31، 12-33)' },
        items: [
          {
            lead: { en: 'Task 3.1 — Invoicing (Information Repackaging):', ar: 'المهمة 3.1 — الفوترة (إعادة تجميع وتلخيص المعلومات):' },
            body: {
              en: 'Accurate, timely billing repackages data from Shipping (items & quantities shipped) and Sales (prices & sales terms) to create the Sales Invoice—notifying the customer of (1) the amount to be paid and (2) where to send payment.',
              ar: 'تعتمد الفوترة الدقيقة وفي الوقت المناسب على تجميع بيانات الشحن (الأصناف والكميات المشحونة) والمبيعات (الأسعار وشروط البيع) لإصدار فاتورة المبيعات التي تبلغ العميل بـ (1) المبلغ المستحق و (2) جهة إرسال الدفع.'
            }
          },
          {
            lead: { en: 'Task 3.2 — Updating Accounts Receivable (Reports to Controller):', ar: 'المهمة 3.2 — تحديث الذمم المدينة (تتبع للمراقب المالي):' },
            body: {
              en: 'Performs two basic tasks: (1) DEBITS customer accounts for the amount invoiced, and (2) CREDITS customer accounts for the amount of customer payments.',
              ar: 'تؤدي مهمتين أساسيتين: (1) القيد في الجانب المدين لحسابات العملاء بقيمة الفواتير الصادرة، و (2) القيد في الجانب الدائن لحسابات العملاء بقيمة مدفوعات العملاء.'
            }
          }
        ]
      },
      {
        type: 'table',
        tone: 'amber',
        title: { en: 'Open-Invoice Method vs. Balance-Forward Method (Slides 12-34, 12-35)', ar: 'مقارنة طريقة الفواتير المفتوحة بطريقة الرصيد المرحّل (شرائح 12-34، 12-35)' },
        recallCols: [1, 2],
        headers: [
          { en: 'Feature', ar: 'الخاصية' },
          { en: 'Open-Invoice Method', ar: 'طريقة الفواتير المفتوحة (Open-Invoice)' },
          { en: 'Balance-Forward Method', ar: 'طريقة الرصيد المرحّل (Balance-Forward)' }
        ],
        rows: [
          [
            { en: 'How Customers Pay', ar: 'آلية سداد العميل' },
            { en: 'Customers pay according to EACH individual invoice. Two copies of the invoice are sent; customer returns one copy with payment.', ar: 'يدفع العميل مقابل كل فاتورة على حدة. تُرسل نسختان من الفاتورة ويُعيد العميل نسخة واحدة مع الدفع.' },
            { en: 'Customers pay according to the amount on their MONTHLY STATEMENT rather than by individual invoice. Statement lists transactions since last statement + current balance.', ar: 'يدفع العميل وفقاً للمبلغ الظاهر في كشف الحساب الشهري بدلاً من كل فاتورة. يدرج الكشف المعاملات منذ آخر كشف مع الرصيد الحالي.' }
          ],
          [
            { en: 'Key Document', ar: 'المستند المميز' },
            { en: 'Remittance Advice — a TURNAROUND DOCUMENT (sent to customer with invoice, then returned with payment).', ar: 'إشعار التحويل / السداد (Remittance Advice) — وهو مستند دوري ذو اتجاهين (يُرسل للعميل ثم يُعاد مع السداد).' },
            { en: 'Monthly Statement (summarizes period activity and balance).', ar: 'كشف الحساب الشهري (يلخص معاملات الفترة والرصيد المستحق).' }
          ],
          [
            { en: 'Advantages', ar: 'المزايا' },
            { en: '(1) Conducive to offering early-payment discounts. (2) Results in a more uniform flow of cash collections.', ar: '(1) ملائمة لتقديم خصومات السداد المبكر. (2) تؤدي إلى تدفق أكثر انتظاماً للتحصيلات النقدية.' },
            { en: '(1) More efficient and reduces costs (no need to bill for each individual sale). (2) More convenient for customers to make one monthly remittance.', ar: '(1) أكثر كفاءة وتقلل التكاليف لعدم الحاجة للفوترة عن كل بيعة فردية. (2) أسهل للعميل بإجراء دفعة شهرية واحدة.' }
          ],
          [
            { en: 'Disadvantage', ar: 'العيب' },
            { en: 'More complex to maintain.', ar: 'أكثر تعقيداً في الإدارة والمتابعة.' },
            { en: 'Less conducive to per-invoice early-payment discounts; cash inflows cluster monthly.', ar: 'أقل ملاءمة لخصومات السداد المبكر لكل فاتورة؛ وتتركز التحصيلات شهرياً.' }
          ]
        ]
      },
      {
        type: 'callout',
        tone: 'purple',
        title: { en: 'Exception Procedures: Adjustments & Write-Offs (Slide 12-36 — High-Yield Exam Trap!)', ar: 'إجراءات الاستثناءات: التسويات وإعدام الديون (شريحة 12-36 — سؤال امتحان مهم!)' },
        body: {
          en: 'Adjustments to customer accounts are needed for: (1) Returns, (2) Allowances for damaged goods, and (3) Write-offs as uncollectible. ALL of these adjustments must be handled and authorized by the CREDIT MANAGER (reports to Treasurer) — NEVER by Sales Order Entry or Accounts Receivable!',
          ar: 'قد تتطلب حسابات العملاء تسويات بسبب: (1) المرتجعات، (2) المسموحات للبضائع التالفة، (3) إعدام الديون غير القابلة للتحصيل. ويجب أن يتولى هذه التسويات ويعتمدها مدير الائتمان (Credit Manager) حصراً — وليس قسم طلبات البيع أو الذمم المدينة!'
        }
      }
    ]
  },

  /* ==================== MODULE 9 ==================== */
  {
    id: 9,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Billing Threats & Controls', ar: 'تهديدات وضوابط الفوترة' },
    title: {
      en: 'Activity 3: Billing & AR Threats & Controls',
      ar: 'النشاط 3: تهديدات وضوابط الفوترة والذمم المدينة'
    },
    subtitle: {
      en: 'All 4 Billing & Accounts Receivable threats (Slide 12-37) mapped directly to all 12 controls (Slide 12-38).',
      ar: 'التهديدات الأربعة للفوترة والذمم المدينة (شريحة 12-37) مربوطة مباشرةً بجميع الضوابط الـ 12 (شريحة 12-38).'
    },
    slides: '12-37 to 12-38',
    sections: [
      {
        type: 'threats',
        title: { en: 'Billing & AR Threat → Control Matrix', ar: 'مصفوفة تهديدات وضوابط الفوترة والذمم المدينة' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Failure to bill', ar: 'عدم إصدار فاتورة للعميل (إغفال الفوترة)' },
            controls: [
              { en: 'Separation of billing and shipping functions', ar: 'الفصل بين وظيفتي الفوترة والشحن' },
              { en: 'Periodic reconciliation of invoices with sales orders, picking tickets, and shipping documents', ar: 'المطابقة الدورية للفواتير مع طلبات البيع وأوامر الالتقاط ومستندات الشحن' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Billing errors', ar: 'أخطاء في إعداد الفواتير (أسعار أو كميات)' },
            controls: [
              { en: 'Configuration of system to automatically enter pricing data', ar: 'تهيئة النظام لإدخال بيانات الأسعار تلقائياً' },
              { en: 'Restriction of access to pricing master data', ar: 'تقييد الوصول إلى ملف البيانات الرئيسية للأسعار' },
              { en: 'Data entry edit controls', ar: 'ضوابط تدقيق إدخال البيانات' },
              { en: 'Reconciliation of shipping documents (picking tickets, bills of lading, and packing list) to sales orders', ar: 'مطابقة مستندات الشحن (أوامر الالتقاط، بوالص الشحن، وقوائم التعبئة) مع طلبات البيع' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Posting errors in accounts receivable', ar: 'أخطاء الترحيل في حسابات الذمم المدينة' },
            controls: [
              { en: 'Data entry controls', ar: 'ضوابط إدخال البيانات' },
              { en: 'Reconciliation of batch totals', ar: 'مطابقة مجاميع الدفعات (Batch Totals)' },
              { en: 'Mailing of monthly statements to customers', ar: 'إرسال كشوف الحساب الشهرية للعملاء (لكشف الأخطاء عبر العملاء)' },
              { en: 'Reconciliation of subsidiary accounts to general ledger', ar: 'مطابقة الحسابات الفرعية للذمم المدينة مع حساب الرقابة في الأستاذ العام' }
            ]
          },
          {
            code: 'T4',
            threat: { en: 'Inaccurate or invalid credit memos', ar: 'إشعارات دائنة غير دقيقة أو غير صالحة' },
            controls: [
              { en: 'Segregation of duties of credit memo authorization from both sales order entry and customer account maintenance', ar: 'الفصل بين تفويض الإشعارات الدائنة وبين كلٍّ من إدخال طلبات البيع وصيانة حسابات العملاء' },
              { en: 'Configuration of system to block credit memos unless there is either corresponding documentation of return of damaged goods or specific authorization by management', ar: 'تهيئة النظام لمنع إصدار إشعارات دائنة ما لم يتوفر مستند إرجاع بضاعة تالفة أو تفويض خاص من الإدارة' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 10 ==================== */
  {
    id: 10,
    part: 1,
    partLabel: { en: 'Part 1 · Ch 12 Revenue Cycle', ar: 'القسم 1 · الفصل 12 دورة الإيرادات' },
    shortTitle: { en: 'Activity 4: Cash Collections', ar: 'النشاط 4: تحصيل النقدية والضوابط' },
    title: {
      en: 'Activity 4: Cash Collections — 6 Collection Methods & Controls',
      ar: 'النشاط 4: تحصيل النقدية — طرق التحصيل الست والضوابط الرقابية'
    },
    subtitle: {
      en: 'Cashier duties and strict AR separation, complete comparison of all 6 cash collection methods (Mailroom, Lockbox, Electronic Lockbox, EFT/ACH, FEDI, Credit Cards), and mapped threats & controls.',
      ar: 'مهام أمين الصندوق وفصله التام عن الذمم المدينة، مقارنة شاملة لطرق التحصيل الست، وربط التهديدات بالضوابط.'
    },
    slides: '12-39, 12-41 to 12-45',
    sections: [
      {
        type: 'callout',
        tone: 'purple',
        title: { en: 'Golden SoD Rule for Cash Collections (Slide 12-39)', ar: 'القاعدة الذهبية للفصل بين المهام في تحصيل النقدية (شريحة 12-39)' },
        body: {
          en: 'The Cashier (reports to Treasurer) handles customer remittances and deposits them in the bank. Because cash and checks are highly vulnerable to theft, Accounts Receivable personnel (under Controller) must NEVER have access to cash (including checks)!',
          ar: 'يتولى أمين الصندوق (التابع لأمين الخزينة) استلام مدفوعات العملاء وإيداعها بالبنك. ونظراً لأن النقدية والشيكات عالية القابلية للسرقة، يُحظر تماماً على موظفي الذمم المدينة (التابعين للمراقب المالي) الوصول إلى النقدية أو الشيكات!'
        }
      },
      {
        type: 'table',
        tone: 'teal',
        title: { en: 'Comparative Breakdown of All 6 Cash Collection Methods (Slides 12-41 to 12-43)', ar: 'مقارنة شاملة لطرق تحصيل النقدية الست (شرائح 12-41 إلى 12-43)' },
        recallCols: [1, 2],
        headers: [
          { en: 'Collection Method', ar: 'طريقة التحصيل' },
          { en: 'How It Works', ar: 'آلية العمل' },
          { en: 'Key Exam Point / Limitation', ar: 'نقطة الامتحان الرئيسية / القيد' }
        ],
        rows: [
          [
            { en: '1. Mailroom & Turnaround Docs', ar: '1. غرفة البريد والمستندات الدورية' },
            { en: 'Mailroom opens customer envelopes and sends checks to Cashier, while forwarding to AR either: (a) Remittance advices, (b) Photocopies of remittance advices, or (c) A Remittance List prepared in the mailroom.', ar: 'تفتح غرفة البريد المظاريف وتُحيل الشيكات لأمين الصندوق، بينما ترسل للذمم المدينة: إشعارات السداد، أو نسخاً مصورة منها، أو قائمة تحويلات (Remittance List).' },
            { en: 'Keeps AR completely away from physical checks; two people should open mail.', ar: 'يُبقي موظفي الذمم المدينة بعيداً عن الشيكات المادية؛ ويجب أن يفتح شخصان البريد معاً.' }
          ],
          [
            { en: '2. Lockbox Arrangements', ar: '2. صندوق البريد البنكي (Lockbox)' },
            { en: 'Customers remit payments directly to a bank P.O. box. Bank deposits checks immediately and sends the company: remittance advices, an electronic list of remittances, and copies of the checks.', ar: 'يرسل العملاء مدفوعاتهم مباشرةً لصندوق بريد تابع للبنك، فيودعها البنك فوراً ويرسل للشركة إشعارات السداد وقائمة إلكترونية بها ونسخاً من الشيكات.' },
            { en: 'Eliminates employee handling of checks and speeds up cash availability (reduces float).', ar: 'يلغي تداول الموظفين للشيكات ويسرّع توفر النقدية ويقلل فرص السرقة.' }
          ],
          [
            { en: '3. Electronic Lockbox', ar: '3. صندوق البريد البنكي الإلكتروني' },
            { en: 'Upon receiving and scanning customer checks, the bank immediately sends electronic notification to the company including: (1) Customer account number, and (2) Amount remitted.', ar: 'فور استلام الشيكات ومسحها ضوئياً، يرسل البنك إشعاراً إلكترونياً فورياً للشركة يتضمن رقم حساب العميل والمبلغ المحوّل.' },
            { en: 'Faster AR updating than a traditional paper lockbox.', ar: 'تحديث أسرع لحسابات الذمم المدينة مقارنة بالصندوق التقليدي.' }
          ],
          [
            { en: '4. EFT / Bill Payment (ACH)', ar: '4. التحويل الإلكتروني للأموال (EFT / ACH)' },
            { en: 'Customers remit payment electronically to the company’s bank—typically via the Automated Clearing House (ACH) network. Eliminates mailing delays.', ar: 'يحوّل العملاء المدفوعات إلكترونياً لبنك الشركة عبر شبكة غرفة المقاصة الآلية (ACH)، مما يلغي تأخير البريد.' },
            { en: 'EXAM PROBLEM: Some banks lack BOTH EDI and EFT capabilities, complicating timely crediting of customer accounts (funds arrive without remittance details!).', ar: 'مشكلة امتحانية هامة: بعض البنوك لا تمتلك قدرات EDI و EFT معاً، مما يعقّد ترحيل المبلغ لحساب العميل في الوقت المناسب!' }
          ],
          [
            { en: '5. FEDI (Financial EDI)', ar: '5. التبادل الإلكتروني للبيانات المالية (FEDI)' },
            { en: 'Integrates EFT with EDI: remittance data and funds transfer instructions are sent SIMULTANEOUSLY by the customer.', ar: 'يدمج EFT مع EDI: تُرسل بيانات إشعار السداد وتعليمات تحويل الأموال معاً في آنٍ واحد.' },
            { en: 'Solves the EFT/EDI split problem, but REQUIRES BOTH buyer and seller to use EDI-capable banks.', ar: 'يحل مشكلة انفصال الدفع عن البيانات، لكنه يتطلب استخدام كلٍّ من المشتري والبائع لبنوك تدعم EDI.' }
          ],
          [
            { en: '6. Credit / Procurement Cards', ar: '6. بطاقات الائتمان أو بطاقات المشتريات' },
            { en: 'Company accepts customer credit cards or corporate procurement cards.', ar: 'قبول بطاقات الائتمان أو بطاقات المشتريات التجارية من العملاء.' },
            { en: 'Speeds collection (issuer typically transfers funds within 2 days), BUT typically costs 2–4% of gross sales price.', ar: 'يسرّع التحصيل (خلال يومين عادةً)، لكنه يكلّف عادةً 2–4% من إجمالي سعر البيع.' }
          ]
        ]
      },
      {
        type: 'threats',
        title: { en: 'Cash Collections Threat → Control Matrix (Slides 12-44 to 12-45)', ar: 'مصفوفة تهديدات وضوابط تحصيل النقدية (شرائح 12-44 إلى 12-45)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Theft of cash', ar: 'سرقة النقدية' },
            controls: [
              { en: 'Separation of cash handling function from accounts receivable and credit functions', ar: 'الفصل بين وظيفة استلام/حيازة النقدية ووظيفتي الذمم المدينة والائتمان' },
              { en: 'Regular reconciliation of bank account with recorded amounts by someone independent of cash collections procedures', ar: 'المطابقة الدورية لكشف البنك مع السجلات الدفترية بواسطة شخص مستقل عن إجراءات تحصيل النقدية' },
              { en: 'Use of EFT, FEDI, and lockboxes to minimize handling of customer payments by employees', ar: 'استخدام EFT و FEDI وصناديق Lockbox لتقليل تداول الموظفين لمدفوعات العملاء' },
              { en: 'Prompt, restrictive endorsement of all customer checks', ar: 'التظهير الفوري والمقيّد (للإيداع فقط) لجميع شيكات العملاء' },
              { en: 'Having two people open all mail likely to contain customer payments', ar: 'وجود شخصين معاً لفتح جميع الرسائل البريدية المحتمل احتواؤها على مدفوعات عملاء' },
              { en: 'Use of cash registers', ar: 'استخدام آلات تسجيل النقدية (Cash Registers)' },
              { en: 'Daily deposit of all cash receipts', ar: 'الإيداع البنكي اليومي لجميع المقبوضات النقدية' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Cash flow problems', ar: 'مشكلات التدفق النقدي (السيولة)' },
            controls: [
              { en: 'Lockbox arrangements, EFT, or credit cards', ar: 'ترتيبات Lockbox أو التحويل الإلكتروني EFT أو بطاقات الائتمان' },
              { en: 'Discounts for prompt payment by customers', ar: 'تقديم خصومات للسداد المبكر من قِبل العملاء' },
              { en: 'Cash flow budgets', ar: 'إعداد موازنات التدفق النقدي' }
            ]
          }
        ]
      }
    ]
  }
];
