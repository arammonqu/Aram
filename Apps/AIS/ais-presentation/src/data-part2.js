/* =========================================================
   PART 2 (Modules 11–18): Ch 13 The Expenditure Cycle
   100% Content Fidelity to PDF Slides 13-46 through 13-88
   ========================================================= */

const MODULES_PART_2 = [
  /* ==================== MODULE 11 ==================== */
  {
    id: 11,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Expenditure Overview & Context', ar: 'نظرة عامة وسياق دورة النفقات' },
    title: {
      en: 'Expenditure Cycle Overview, Objective & Information Flows',
      ar: 'نظرة عامة على دورة النفقات: الهدف وتدفقات المعلومات'
    },
    subtitle: {
      en: 'Core cost-minimization objective, external exchange with suppliers (vendors), internal cycle flows, and the 4 activities that mirror the Revenue Cycle.',
      ar: 'الهدف الأساسي لتقليل التكلفة الإجمالية، التبادل الخارجي مع المورّدين، التدفقات الداخلية، والأنشطة الأربعة التي تعكس دورة الإيرادات.'
    },
    slides: '13-48 to 13-51',
    sections: [
      {
        type: 'callout',
        tone: 'teal',
        title: { en: 'Primary Objective of the Expenditure Cycle (Slide 13-49)', ar: 'الهدف الأساسي لدورة النفقات (شريحة 13-49)' },
        body: {
          en: 'Minimize the total cost of acquiring and maintaining inventories, supplies, and the various services the organization needs to function — encompassing purchasing and payment of goods and services.',
          ar: 'تقليل التكلفة الإجمالية لاقتناء والاحتفاظ بالمخزون واللوازم والخدمات المتنوعة التي تحتاجها المنظمة للعمل — وتشمل شراء وسداد قيمة السلع والخدمات.'
        },
        bullets: [
          { en: 'Primary external exchange of information is with SUPPLIERS (VENDORS).', ar: 'التبادل الخارجي الرئيسي للمعلومات يكون مع المورّدين (Suppliers / Vendors).' }
        ]
      },
      {
        type: 'diagram',
        tone: 'teal',
        title: { en: 'Expenditure Cycle Context Diagram (DFD)', ar: 'مخطط السياق لدورة النفقات' },
        diagramId: 'exp-context'
      },
      {
        type: 'points',
        tone: 'teal',
        title: { en: 'Information Flows Into & Out of the Expenditure Cycle (Slide 13-50)', ar: 'تدفقات المعلومات الداخلة والخارجة من دورة النفقات (شريحة 13-50)' },
        items: [
          {
            lead: { en: 'Flows INTO the Expenditure Cycle:', ar: 'المعلومات الداخلة إلى دورة النفقات:' },
            body: {
              en: 'The Revenue Cycle (back orders), Production Cycle (raw material needs), Inventory Control, and Various Departments provide information about the need to purchase goods and materials.',
              ar: 'توفر دورة الإيرادات (الطلبات المؤجلة)، ودورة الإنتاج (احتياجات المواد الخام)، ومراقبة المخزون، والأقسام المختلفة معلومات حول الحاجة لشراء البضائع والمواد.'
            }
          },
          {
            lead: { en: 'Flows OUT to Requesting Parties:', ar: 'المعلومات الخارجة للأطراف الطالبة:' },
            body: {
              en: 'When goods and materials arrive, the expenditure cycle communicates information about their receipt back to the parties that requested them.',
              ar: 'عند وصول البضائع والمواد، تُبلّغ دورة النفقات الجهات التي طلبتها باستلام تلك البضائع.'
            }
          },
          {
            lead: { en: 'Flows OUT to General Ledger & Reporting:', ar: 'المعلومات الخارجة للأستاذ العام والتقارير:' },
            body: {
              en: 'Purchase and payments data are sent to the General Ledger and Reporting Function for internal and external financial reporting.',
              ar: 'تُرسل بيانات المشتريات والمدفوعات إلى وظيفة الأستاذ العام وإعداد التقارير لأغراض التقارير المالية الداخلية والخارجية.'
            }
          }
        ]
      },
      {
        type: 'diagram',
        tone: 'teal',
        title: { en: 'The 4 Basic Expenditure Cycle Activities (Slide 13-51)', ar: 'الأنشطة الأربعة الأساسية لدورة النفقات (شريحة 13-51)' },
        diagramId: 'exp-pipeline'
      }
    ]
  },

  /* ==================== MODULE 12 ==================== */
  {
    id: 12,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Expenditure Org Chart & SoD', ar: 'الهيكل التنظيمي والفصل بين المهام' },
    title: {
      en: 'Expenditure Cycle Org Chart & Segregation of Duties (SoD)',
      ar: 'الهيكل التنظيمي لدورة النفقات والفصل بين المهام (SoD)'
    },
    subtitle: {
      en: 'Interactive hierarchy consolidating Slides 13-55, 13-68, 13-76, and 13-83 — including every department callout and reporting line.',
      ar: 'مخطط تنظيمي تفاعلي يدمج الشرائح 13-55 و 13-68 و 13-76 و 13-83 — شاملاً جميع المهام والتبعيات الإدارية.'
    },
    slides: '13-55, 13-68, 13-76, 13-83',
    sections: [
      {
        type: 'diagram',
        tone: 'purple',
        title: { en: 'Interactive Expenditure Cycle Organization Chart', ar: 'الهيكل التنظيمي التفاعلي لدورة النفقات' },
        diagramId: 'exp-org'
      },
      {
        type: 'cards',
        tone: 'purple',
        title: { en: 'Key SoD Separations in the Expenditure Cycle', ar: 'الفواصل الرقابية الحرجة في دورة النفقات' },
        cards: [
          {
            tone: 'blue',
            badge: { en: 'Authorization', ar: 'التفويض والاعتماد' },
            title: { en: 'Purchasing Dept. (VP Manufacturing)', ar: 'قسم المشتريات (نائب الرئيس للتصنيع)' },
            body: {
              en: 'Selects suitable suppliers and issues Purchase Orders (POs). Must NOT receive goods, store inventory, or approve vendor payments.',
              ar: 'يختار المورّدين المناسبين ويصدر أوامر الشراء. لا يجوز له استلام البضائع أو تخزينها أو اعتماد صرف الفواتير.'
            }
          },
          {
            tone: 'amber',
            badge: { en: 'Custody (Split!)', ar: 'حيازة الأصول (مفصولة!)' },
            title: { en: 'Receiving vs. Inventory Stores vs. Cashier', ar: 'الاستلام مقابل المخازن مقابل أمين الصندوق' },
            body: {
              en: 'Receiving accepts/counts deliveries; Inventory Stores holds stock (both report to Warehouse Mgr → VP Mfg, yet MUST be separated from each other!). Cashier (under Treasurer) holds cash and issues payments.',
              ar: 'الاستلام يفحص ويعدّ الشحنات، والمخازن تحتفظ بها (كلاهما يتبع لمدير المستودع ثم نائب الرئيس للتصنيع، ويجب الفصل بينهما!). وأمين الصندوق (تحت أمين الخزينة) يصدر المدفوعات.'
            }
          },
          {
            tone: 'teal',
            badge: { en: 'Recording & Approval', ar: 'التسجيل والاعتماد' },
            title: { en: 'Accounts Payable (Controller)', ar: 'قسم الذمم الدائنة (المراقب المالي)' },
            body: {
              en: 'Matches PO + Receiving Report + Vendor Invoice to approve invoices for payment and updates AP records. NEVER writes/signs checks or initiates cash disbursements!',
              ar: 'يطابق أمر الشراء وتقرير الاستلام وفاتورة المورّد لاعتماد الفواتير للدفع وتحديث سجلات الذمم الدائنة. لا يكتب الشيكات ولا يوقّعها ولا يصرف النقدية أبداً!'
            }
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 13 ==================== */
  {
    id: 13,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'General Expenditure Threats & Controls', ar: 'التهديدات والضوابط العامة للنفقات' },
    title: {
      en: 'General Expenditure Cycle Threats & Controls',
      ar: 'التهديدات العامة لدورة النفقات وضوابطها الرقابية'
    },
    subtitle: {
      en: 'The 4 general expenditure threats (Slide 13-52) paired with the explicit controls on Slide 13-53 plus cross-referenced general controls from Chapter 12.',
      ar: 'التهديدات العامة الأربعة لدورة النفقات (شريحة 13-52) مقترنة بالضوابط المذكورة في شريحة 13-53 مع الإشارة المرجعية لضوابط الفصل 12 العامة.'
    },
    slides: '13-52 to 13-53',
    sections: [
      {
        type: 'threats',
        title: { en: 'General Expenditure Threat → Control Matrix', ar: 'مصفوفة التهديدات والضوابط العامة لدورة النفقات' },
        note: {
          en: 'Slide 13-53 explicitly prints the 3 controls for Threat G1 (master data accuracy). In Romney & Steinbart AIS, Threats G2–G4 use the exact same general controls taught in Ch. 12 (Slide 12-8: Access controls, Encryption, Backup & disaster recovery, and Managerial reports) — shown below with a [Ch 12 Cross-Ref] badge.',
          ar: 'تذكر شريحة 13-53 صراحةً الضوابط الثلاثة للتهديد الأول فقط (دقة البيانات الرئيسية)، بينما تعتمد التهديدات G2–G4 على نفس الضوابط العامة المشروحة في الفصل 12 (شريحة 12-8) وتمت الإشارة إليها بوضوح أدناه.'
        },
        items: [
          {
            code: 'G1',
            threat: { en: 'Inaccurate or invalid master data', ar: 'بيانات رئيسية غير دقيقة أو غير صالحة' },
            controls: [
              { en: 'Data processing integrity controls', ar: 'ضوابط سلامة معالجة البيانات', tag: { en: 'Slide 13-53', ar: 'شريحة 13-53' } },
              { en: 'Restriction of access to master data', ar: 'تقييد الوصول إلى البيانات الرئيسية', tag: { en: 'Slide 13-53', ar: 'شريحة 13-53' } },
              { en: 'Review of all changes to master data', ar: 'مراجعة جميع التغييرات على البيانات الرئيسية', tag: { en: 'Slide 13-53', ar: 'شريحة 13-53' } }
            ]
          },
          {
            code: 'G2',
            threat: { en: 'Unauthorized disclosure of sensitive information', ar: 'الإفصاح غير المصرح به عن المعلومات الحساسة' },
            controls: [
              { en: 'Access controls', ar: 'ضوابط الوصول والصلاحيات', tag: { en: 'Ch 12 Cross-Ref', ar: 'مرجع الفصل 12' } },
              { en: 'Encryption', ar: 'التشفير (Encryption)', tag: { en: 'Ch 12 Cross-Ref', ar: 'مرجع الفصل 12' } }
            ]
          },
          {
            code: 'G3',
            threat: { en: 'Loss or destruction of data', ar: 'فقدان أو تلف البيانات' },
            controls: [
              { en: 'Backup and disaster recovery procedures', ar: 'إجراءات النسخ الاحتياطي والتعافي من الكوارث', tag: { en: 'Ch 12 Cross-Ref', ar: 'مرجع الفصل 12' } }
            ]
          },
          {
            code: 'G4',
            threat: { en: 'Poor performance', ar: 'ضعف الأداء' },
            controls: [
              { en: 'Managerial reports', ar: 'التقارير الإدارية', tag: { en: 'Ch 12 Cross-Ref', ar: 'مرجع الفصل 12' } }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 14 ==================== */
  {
    id: 14,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Activity 1: Ordering Goods & Services', ar: 'النشاط 1: طلب المواد واللوازم والخدمات' },
    title: {
      en: 'Activity 1: Ordering Materials, Supplies & Services',
      ar: 'النشاط 1: طلب المواد واللوازم والخدمات'
    },
    subtitle: {
      en: 'Key ordering decisions, EOQ vs. MRP vs. JIT comparison matrix, Purchase Requisition vs. Purchase Order, Supplier Selection (ISO 9000 & Total Cost), and IT efficiencies.',
      ar: 'قرارات الشراء الرئيسية، مقارنة EOQ و MRP و JIT، طلب الشراء الداخلي مقابل أمر الشراء الرسمي، اختيار المورّدين وتقييم التكلفة الإجمالية، وكفاءات تقنية المعلومات.'
    },
    slides: '13-54, 13-56 to 13-62',
    sections: [
      {
        type: 'points',
        tone: 'teal',
        title: { en: 'Key Decisions & Inventory Control Challenge (Slide 13-54)', ar: 'القرارات الرئيسية وتحدي مراقبة المخزون (شريحة 13-54)' },
        items: [
          {
            lead: { en: '4 Key Ordering Decisions:', ar: 'قرارات الشراء الأربعة الرئيسية:' },
            body: {
              en: 'Identify WHAT, WHEN, and HOW MUCH to purchase, and FROM WHOM.',
              ar: 'تحديد ماذا نشتري، ومتى نشتري، وكم نشتري، ومن أي مورّد نشتري.'
            }
          },
          {
            lead: { en: 'Impact of Inventory Weaknesses:', ar: 'أثر ضعف الرقابة على المخزون:' },
            body: {
              en: 'Inaccurate inventory records cause shortages. One key factor affecting this process is the inventory control method selected (EOQ, MRP, or JIT).',
              ar: 'السجلات غير الدقيقة للمخزون تسبب نقصاً وانقطاعات. ويُعد أسلوب إدارة المخزون المختار (EOQ أو MRP أو JIT) عاملاً حاسماً في هذه العملية.'
            }
          }
        ]
      },
      {
        type: 'table',
        tone: 'blue',
        title: { en: 'Alternate Inventory Control Methods: EOQ vs. MRP vs. JIT (Slides 13-54, 13-56, 13-57)', ar: 'مقارنة أساليب مراقبة المخزون الثلاثة: EOQ و MRP و JIT (شرائح 13-54، 13-56، 13-57)' },
        recallCols: [1, 2, 3],
        headers: [
          { en: 'Dimension', ar: 'البُعد' },
          { en: 'EOQ (Economic Order Quantity)', ar: 'كمية الطلب الاقتصادية (EOQ)' },
          { en: 'MRP (Materials Requirements Planning)', ar: 'تخطيط الاحتياجات من المواد (MRP)' },
          { en: 'JIT (Just-in-Time Inventory)', ar: 'المخزون في الوقت المحدد (JIT)' }
        ],
        rows: [
          [
            { en: 'Core Philosophy', ar: 'الفلسفة الأساسية' },
            { en: 'Traditional approach. Goal: maintain enough stock so production does NOT get interrupted.', ar: 'الأسلوب التقليدي؛ الهدف الاحتفاظ بمخزون كافٍ لعدم توقف الإنتاج.' },
            { en: 'Seeks to reduce inventory levels by improving FORECASTING accuracy and scheduling production/purchasing around that forecast.', ar: 'يسعى لخفض مستويات المخزون عبر تحسين دقة التنبؤ وجدولة الإنتاج والمشتريات وفقاً للتنبؤ.' },
            { en: 'Attempts to minimize or eliminate inventory by purchasing/producing ONLY in response to ACTUAL (not forecasted) sales.', ar: 'يسعى لتقليص أو إلغاء المخزون بالشراء أو الإنتاج استجابةً للمبيعات الفعلية فقط (وليس المتوقعة).' }
          ],
          [
            { en: 'Formula / Delivery Pattern', ar: 'آلية الحساب / التوريد' },
            { en: 'Calculates optimal order size minimizing sum of: (1) Ordering costs, (2) Carrying costs, and (3) Stockout costs. Also calculates Reorder Point (inventory level triggering a new order).', ar: 'يحسب حجم الطلب الأمثل بتقليل مجموع: (1) تكاليف الطلب، (2) تكاليف التخزين/الاحتفاظ، (3) تكاليف نفاد المخزون؛ كما يحسب نقطة إعادة الطلب (مستوى المخزون الذي يُطلق طلباً جديداً).' },
            { en: 'Forecast-driven scheduled production & purchasing orders.', ar: 'جدولة مسبقة لأوامر الإنتاج والشراء بناءً على التنبؤات الدقيقة.' },
            { en: 'Frequent, small deliveries of materials, parts, and supplies directly to the location where production occurs.', ar: 'توريدات متكررة وصغيرة من المواد والأجزاء واللوازم مباشرةً إلى موقع الإنتاج.' }
          ]
        ]
      },
      {
        type: 'cards',
        tone: 'amber',
        title: { en: 'Purchase Requisition vs. Purchase Order (Slides 13-58, 13-61)', ar: 'طلب الشراء الداخلي مقابل أمر الشراء الرسمي (شرائح 13-58، 13-61)' },
        cards: [
          {
            badge: { en: 'Internal Request', ar: 'طلب داخلي' },
            title: { en: 'Purchase Requisition (Slide 13-58)', ar: 'طلب الشراء الداخلي (Purchase Requisition)' },
            body: {
              en: 'Paper or electronic form created internally when goods are needed (pulled largely from supplier & inventory master files). Received by a Purchasing Agent (Buyer). Identifies:',
              ar: 'نموذج ورقي أو إلكتروني داخلي يُنشأ عند الحاجة للشراء ويُسلَّم لمندوب المشتريات (Buyer)، ويحدد:'
            },
            bullets: [
              { en: 'Who is requesting the goods, where to deliver, and when needed', ar: 'الجهة الطالبة، مكان التسليم، وموعد الحاجة' },
              { en: 'Item numbers, descriptions, quantities, and prices', ar: 'أرقام الأصناف، الأوصاف، الكميات، والأسعار' },
              { en: 'Possibly a suggested supplier + Department & Account number to be charged', ar: 'مورّد مقترح (اختيارياً) + رقم القسم ورقم الحساب المُحمّل بالتكلفة' }
            ],
            recall: true
          },
          {
            badge: { en: 'Legal Contract & Promise to Pay!', ar: 'عقد قانوني ووعد بالدفع!' },
            title: { en: 'Purchase Order — PO (Slide 13-61)', ar: 'أمر الشراء الرسمي (Purchase Order)' },
            body: {
              en: 'Formally requests a supplier to sell and deliver specified products at specified prices. The PO is BOTH a CONTRACT and a PROMISE TO PAY. Includes:',
              ar: 'يطلب رسمياً من المورّد بيع وتسليم منتجات محددة بأسعار محددة. ويُعد أمر الشراء عقداً قانونياً ووعداً بالدفع في آنٍ واحد. ويتضمن:'
            },
            bullets: [
              { en: 'Names of supplier and purchasing agent', ar: 'اسمي المورّد ومندوب المشتريات' },
              { en: 'Order date & requested delivery date, delivery location, and shipping method', ar: 'تاريخ الطلب وتاريخ التسليم المطلوب، موقع التسليم، وطريقة الشحن' },
              { en: 'Details of the items ordered', ar: 'تفاصيل الأصناف المطلوبة' }
            ],
            recall: true
          }
        ]
      },
      {
        type: 'points',
        tone: 'teal',
        title: { en: 'Supplier Selection, ISO 9000, Total Cost & IT Efficiencies (Slides 13-59, 13-60, 13-62)', ar: 'اختيار المورّدين ومعيار ISO 9000 والتكلفة الإجمالية وكفاءات IT (شرائح 13-59، 13-60، 13-62)' },
        items: [
          {
            lead: { en: '3 Key Supplier Selection Criteria:', ar: 'معايير اختيار المورّد الثلاثة:' },
            body: {
              en: '(1) Price, (2) Quality, and (3) Dependability — dependability is ESPECIALLY critical in JIT systems because late or defective deliveries can halt the entire operation! Therefore, ISO 9000 quality certification (confirming adequate supplier quality control processes) is vital.',
              ar: '(1) السعر، (2) الجودة، (3) الموثوقية والاعتمادية — وهي حاسمة جداً في أنظمة JIT لأن التأخير أو العيوب يوقفان الإنتاج بالكامل! لذا تُعد شهادة الجودة ISO 9000 بالغة الأهمية.'
            }
          },
          {
            lead: { en: 'Master File Storage & Performance Tracking:', ar: 'حفظ المورّد في الملف الرئيسي وتقييم الأداء:' },
            body: {
              en: 'Store selected supplier in the product inventory master file (plus a list of alternates) so selection is not repeated every time (seldom-ordered items repeat selection). Track: purchase prices, rework and scrap costs, and supplier delivery performance.',
              ar: 'يُحفظ المورّد المختار في ملف المخزون الرئيسي (مع قائمة مورّدين بدلاء) لتجنب تكرار الاختيار في كل مرة (تُكرر فقط للأصناف نادرة الطلب). وتُتابع: أسعار الشراء، وتكاليف إعادة العمل والهالك (Rework & Scrap)، وأداء التسليم.'
            }
          },
          {
            lead: { en: 'How Purchasing Should Be Evaluated (Exam Trap!):', ar: 'كيف يجب تقييم ومكافأة قسم المشتريات (فخ امتحاني!):' },
            body: {
              en: 'Evaluate and reward purchasing on how well it minimizes TOTAL COSTS (purchase price + rework/scrap + late-delivery costs), NOT just the purchase price of the goods!',
              ar: 'يجب تقييم ومكافأة وظيفة المشتريات بناءً على مدى نجاحها في تقليل التكاليف الإجمالية، وليس فقط سعر شراء البضائع!'
            }
          },
          {
            lead: { en: '4 IT Ways to Cut Purchasing Cost & Time (Cost Driver = Number of POs Processed):', ar: '4 طرق تقنية لخفض تكلفة ووقت الشراء (محرك التكلفة = عدد أوامر الشراء المُعالجة):' },
            body: {
              en: '(1) EDI to transmit purchase orders, (2) Vendor-Managed Inventory (VMI) systems, (3) Reverse auctions, and (4) Pre-award audits.',
              ar: '(1) استخدام EDI لإرسال أوامر الشراء، (2) أنظمة المخزون المُدار من قِبل المورّد (VMI)، (3) المزادات العكسية (Reverse Auctions)، (4) التدقيق قبل الترسية (Pre-award Audits).'
            }
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 15 ==================== */
  {
    id: 15,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Ordering Threats & Kickbacks', ar: 'تهديدات الطلب والرشاوى التجارية' },
    title: {
      en: 'Activity 1: Ordering Threats & Controls (with Kickbacks Spotlight)',
      ar: 'النشاط 1: تهديدات وضوابط طلب المشتريات (تسليط الضوء على الرشاوى التجارية)'
    },
    subtitle: {
      en: 'All 7 ordering threats (Slide 13-63), dedicated Kickbacks deep-dive (Slide 13-64), and every deduplicated ordering control (Slides 13-65 to 13-66).',
      ar: 'التهديدات السبعة لعملية الطلب (شريحة 13-63)، تحليل خاص للرشاوى التجارية (شريحة 13-64)، وجميع الضوابط الرقابية بعد إزالة التكرار (شرائح 13-65 و 13-66).'
    },
    slides: '13-63 to 13-66',
    fixNote: 'Consolidated duplicate bullets from Slides 13-65/13-66 ("Perpetual inventory system" and "Review and approval of purchases from new suppliers") directly under each threat they mitigate.',
    sections: [
      {
        type: 'callout',
        tone: 'red',
        title: { en: 'SPOTLIGHT — Threat #6 on Slide 13-64: Kickbacks (Why Are They So Dangerous?)', ar: 'تسليط الضوء — الرشاوى التجارية / العمولات غير المشروعة (Kickbacks)' },
        body: {
          en: 'Kickbacks are gifts from suppliers to purchasing agents for the purpose of influencing their choice of suppliers. They are a root-cause fraud threat because they typically trigger THREE earlier ordering threats simultaneously:',
          ar: 'الرشاوى التجارية (Kickbacks) هي هدايا أو منافع يقدمها المورّدون لمندوبي المشتريات للتأثير على اختيارهم للمورّد. وتكمن خطورتها في أنها تتسبب عادةً في ثلاث مشكلات كبرى معاً:'
        },
        bullets: [
          { en: '1. Paying inflated prices', ar: '1. دفع أسعار مبالغ فيها (مضخّمة)' },
          { en: '2. Buying unneeded items', ar: '2. شراء أصناف غير مطلوبة' },
          { en: '3. Buying goods of inferior quality', ar: '3. شراء بضائع ذات جودة متدنية' }
        ]
      },
      {
        type: 'threats',
        title: { en: 'Ordering Threat → Control Matrix (All 7 Threats Mapped)', ar: 'مصفوفة تهديدات وضوابط طلب المشتريات (جميع التهديدات السبعة)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Inaccurate inventory records', ar: 'سجلات مخزون غير دقيقة' },
            controls: [
              { en: 'Perpetual inventory system', ar: 'نظام الجرد المستمر للمخزون' },
              { en: 'Bar coding or RFID tags', ar: 'استخدام الباركود أو بطاقات RFID' },
              { en: 'Periodic physical counts of inventory', ar: 'الجرد الفعلي الدوري للمخزون' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Purchasing items not needed', ar: 'شراء أصناف غير مطلوبة' },
            controls: [
              { en: 'Perpetual inventory system', ar: 'نظام الجرد المستمر للمخزون' },
              { en: 'Review and approval of purchase requisitions', ar: 'مراجعة واعتماد طلبات الشراء الداخلية' },
              { en: 'Centralized purchasing function', ar: 'مركزية وظيفة المشتريات (لمنع الشراء المكرر وتجميع الطلبات)' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Purchasing at inflated prices', ar: 'الشراء بأسعار مبالغ فيها (مضخّمة)' },
            controls: [
              { en: 'Price lists', ar: 'قوائم الأسعار المعتمدة' },
              { en: 'Competitive bidding', ar: 'المناقصات والعروض التنافسية' },
              { en: 'Review of purchase orders', ar: 'مراجعة أوامر الشراء' },
              { en: 'Budgets', ar: 'الموازنات التقديرية' }
            ]
          },
          {
            code: 'T4',
            threat: { en: 'Purchasing goods of inferior quality', ar: 'شراء بضائع ذات جودة متدنية' },
            controls: [
              { en: 'Purchasing only from approved suppliers', ar: 'الشراء فقط من المورّدين المعتمدين' },
              { en: 'Review and approval of purchases from new suppliers', ar: 'مراجعة واعتماد المشتريات من المورّدين الجدد' },
              { en: 'Holding purchasing managers responsible for rework and scrap costs', ar: 'محاسبة مديري المشتريات عن تكاليف إعادة العمل والهالك (Rework & Scrap)' },
              { en: 'Tracking and monitoring product quality by supplier', ar: 'تتبع ومراقبة جودة المنتجات حسب كل مورّد' }
            ]
          },
          {
            code: 'T5',
            threat: { en: 'Unreliable suppliers', ar: 'مورّدون غير موثوقين' },
            controls: [
              { en: 'Requiring suppliers to possess quality certification (e.g., ISO 9000)', ar: 'إلزام المورّدين بالحصول على شهادات جودة (مثل ISO 9000)' },
              { en: 'Collecting and monitoring supplier delivery performance data', ar: 'جمع ومراقبة بيانات أداء التسليم للمورّدين' }
            ]
          },
          {
            code: 'T6',
            threat: { en: 'Purchasing from unauthorized suppliers', ar: 'الشراء من مورّدين غير معتمدين' },
            controls: [
              { en: 'Maintaining a list of approved suppliers and configuring the system to permit purchase orders only to approved suppliers', ar: 'الاحتفاظ بقائمة مورّدين معتمدين وتهيئة النظام لإصدار أوامر الشراء لهم فقط' },
              { en: 'Review and approval of purchases from new suppliers', ar: 'مراجعة واعتماد المشتريات من المورّدين الجدد' },
              { en: 'EDI-specific controls (access, review of orders, encryption, policy)', ar: 'ضوابط خاصة بـ EDI (صلاحيات الوصول، مراجعة الطلبات، التشفير، السياسات)' }
            ]
          },
          {
            code: 'T7',
            threat: { en: 'Kickbacks (Gifts to influence supplier selection)', ar: 'الرشاوى التجارية / العمولات غير المشروعة (Kickbacks)' },
            controls: [
              { en: 'Requiring purchasing agents to disclose financial and personal interests in suppliers', ar: 'إلزام مندوبي المشتريات بالإفصاح عن أي مصالح مالية أو شخصية مع المورّدين' },
              { en: 'Training employees in how to respond to offers of gifts from suppliers', ar: 'تدريب الموظفين على كيفية التعامل مع عروض الهدايا من المورّدين' },
              { en: 'Job rotation and mandatory vacations', ar: 'التدوير الوظيفي والإجازات الإلزامية' },
              { en: 'Supplier audits', ar: 'تدقيق حسابات وسجلات المورّدين' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 16 ==================== */
  {
    id: 16,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Activity 2: Receiving & Storing', ar: 'النشاط 2: استلام وتخزين البضائع' },
    title: {
      en: 'Activity 2: Receiving & Storing Goods — Exceptions, IT & Controls',
      ar: 'النشاط 2: استلام وتخزين البضائع — الاستثناءات وتقنية المعلومات والضوابط'
    },
    subtitle: {
      en: 'Accept vs. Verify duties, Receiving Report, the 3 Receiving Exceptions + Debit Memo → Credit Memo workflow, IT efficiencies, and mapped controls (highlighting the Blind PO!).',
      ar: 'مهمتا قبول وفحص الشحنات، تقرير الاستلام، الاستثناءات الثلاثة ومسار الإشعار المدين ← الإشعار الدائن، كفاءات تقنية المعلومات، والضوابط (مع التركيز على أمر الشراء الأعمى).'
    },
    slides: '13-67, 13-69 to 13-74',
    fixNote: 'Corrected typo on Slide 13-72 ("Radio frequent identification" → "Radio Frequency Identification (RFID)").',
    sections: [
      {
        type: 'points',
        tone: 'teal',
        title: { en: 'Responsibilities, Reporting & The Receiving Report (Slides 13-67, 13-69, 13-70)', ar: 'المسؤوليات والتبعية وتقرير الاستلام (شرائح 13-67، 13-69، 13-70)' },
        items: [
          {
            lead: { en: 'Reporting & Communication:', ar: 'التبعية الإدارية والتواصل:' },
            body: {
              en: 'Both Receiving (accepts deliveries) and Inventory Stores (stores goods) normally report to the Warehouse Manager, who reports to the VP of Manufacturing. Receipt of goods MUST be communicated to Inventory Control to update inventory records.',
              ar: 'يتبع كلٌّ من قسم الاستلام والمخازن عادةً لمدير المستودع، الذي يتبع لنائب الرئيس للتصنيع. ويجب إبلاغ وظيفة مراقبة المخزون باستلام البضائع لتحديث السجلات.'
            }
          },
          {
            lead: { en: 'Two Major Responsibilities of Receiving:', ar: 'المسؤوليتان الرئيسيتان لقسم الاستلام:' },
            body: {
              en: '(1) Deciding whether to accept delivery — based on whether a valid Purchase Order exists (accepting unordered goods wastes time, handling, and storage). (2) Verifying quantity and quality of delivered goods — so the company pays ONLY for goods received and updates inventory accurately.',
              ar: '(1) تقرير قبول التسليم بناءً على وجود أمر شراء صالح (قبول بضائع غير مطلوبة يهدر الوقت والمناولة والتخزين). (2) التحقق من كمية وجودة البضائع المستلمة لضمان الدفع فقط مقابل المستلم وتحديث المخزون بدقة.'
            }
          },
          {
            lead: { en: 'The Receiving Report (Primary Document):', ar: 'تقرير الاستلام (المستند الرئيسي للعملية):' },
            body: {
              en: 'Documents: date goods received, shipper, supplier, and PO number; item number, description, unit of measure, and quantity for each item; space for signature and comments of the person who received and inspected. Clerk verifies PO # on packing slip against open PO file, counts goods, and inspects for damage before routing to warehouse/factory.',
              ar: 'يوثّق: تاريخ الاستلام، الشاحن، المورّد، ورقم أمر الشراء؛ رقم الصنف، الوصف، وحدة القياس، والكمية؛ ومساحة لتوقيع وملاحظات المستلم والفاحص. يتحقق الموظف من رقم أمر الشراء في قائمة التعبئة مقابل ملف الأوامر المفتوحة، ثم يعدّ البضاعة ويفحصها للتأكد من خلوها من التلف.'
            }
          }
        ]
      },
      {
        type: 'diagram',
        tone: 'amber',
        title: { en: 'The 3 Receiving Exceptions & Debit Memo → Credit Memo Loop (Slide 13-71)', ar: 'استثناءات الاستلام الثلاثة ومسار الإشعار المدين ← الإشعار الدائن (شريحة 13-71)' },
        diagramId: 'debit-credit-loop'
      },
      {
        type: 'cards',
        tone: 'teal',
        title: { en: 'IT Efficiency & Audits in Receiving (Slide 13-72)', ar: 'تحسينات تقنية المعلومات والتدقيق في الاستلام (شريحة 13-72)' },
        cards: [
          {
            badge: { en: 'Auto-ID', ar: 'تتبع آلي' },
            title: { en: 'Bar-coding & RFID', ar: 'الباركود و RFID (التعرف بموجات الراديو)' },
            body: {
              en: 'Bar-coding and Radio Frequency Identification (RFID) speed up counting and eliminate manual data-entry errors at the receiving dock.',
              ar: 'الباركود وتقنية التعرف بموجات الراديو (RFID) تسرّعان العدّ وتقضيان على أخطاء الإدخال اليدوي عند رصيف الاستلام.'
            }
          },
          {
            badge: { en: 'Advance Notice', ar: 'إشعار مسبق' },
            title: { en: 'EDI & Satellite Technology', ar: 'تبادل البيانات (EDI) وتقنية الأقمار الصناعية' },
            body: {
              en: 'EDI advance shipping notices and satellite tracking inform the receiving dock exactly when deliveries will arrive for optimal staffing.',
              ar: 'إشعارات الشحن المسبقة عبر EDI والتتبع بالأقمار الصناعية تبلغ رصيف الاستلام بموعد وصول الشحنات بدقة.'
            }
          },
          {
            badge: { en: 'Cost Savings', ar: 'خفض التكاليف' },
            title: { en: 'Freight Audits', ar: 'تدقيق فواتير الشحن' },
            body: {
              en: 'Audits identify opportunities to cut freight costs and ensure suppliers are NOT billing the company for transportation costs the supplier was supposed to assume.',
              ar: 'يكشف التدقيق فرص خفض تكاليف الشحن ويضمن عدم قيام المورّدين بتحميل الشركة تكاليف نقل يفترض أن يتحملها المورّد.'
            }
          }
        ]
      },
      {
        type: 'threats',
        title: { en: 'Receiving Threat → Control Matrix (Slides 13-73 to 13-74)', ar: 'مصفوفة تهديدات وضوابط الاستلام (شرائح 13-73 إلى 13-74)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Accepting unordered items', ar: 'قبول بضائع غير مطلوبة' },
            controls: [
              { en: 'Requiring existence of approved purchase order prior to accepting any delivery', ar: 'اشتراط وجود أمر شراء معتمد قبل قبول أي شحنة' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Mistakes in counting', ar: 'أخطاء في عدّ البضائع المستلمة' },
            controls: [
              { en: 'Do not inform receiving employees about quantity ordered ("Blind PO" — forces an actual physical count!)', ar: 'عدم إبلاغ موظفي الاستلام بالكمية المطلوبة (أمر الشراء الأعمى — لإجبارهم على العدّ الفعلي!)', tag: { en: 'Exam Favorite!', ar: 'سؤال امتحان شهير!' } },
              { en: 'Require receiving employees to sign receiving report', ar: 'إلزام موظفي الاستلام بالتوقيع على تقرير الاستلام' },
              { en: 'Incentives (bonuses for catching discrepancies)', ar: 'تقديم حوافز لاكتشاف الفروقات' },
              { en: 'Document transfer of goods to inventory', ar: 'توثيق نقل البضائع إلى المخازن' },
              { en: 'Use of bar-codes and RFID tags', ar: 'استخدام الباركود وبطاقات RFID' },
              { en: 'Configuration of the ERP system to flag discrepancies between received and ordered quantities that exceed tolerance threshold for investigation', ar: 'تهيئة نظام ERP للتنبيه التلقائي عند تجاوز الفرق بين الكمية المستلمة والمطلوبة حد التسامح المسموح به للتحقيق' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Verifying receipt of services (intangible—cannot be counted at receiving dock)', ar: 'صعوبة التحقق من استلام الخدمات (غير ملموسة)' },
            controls: [
              { en: 'Budgetary controls', ar: 'الضوابط الرقابية للموازنات' },
              { en: 'Audits', ar: 'عمليات التدقيق والمراجعة' }
            ]
          },
          {
            code: 'T4',
            threat: { en: 'Theft of inventory', ar: 'سرقة المخزون' },
            controls: [
              { en: 'Restriction of physical access to inventory', ar: 'تقييد الوصول المادي للمخزون' },
              { en: 'Documentation of all transfers of inventory between receiving and inventory employees', ar: 'توثيق جميع تحويلات المخزون بين موظفي الاستلام وموظفي المخازن' },
              { en: 'Periodic physical counts of inventory and reconciliation to recorded quantities', ar: 'الجرد الفعلي الدوري للمخزون ومطابقته مع الكميات المسجلة' },
              { en: 'Segregation of duties: custody of inventory versus receiving', ar: 'الفصل بين المهام: حيازة المخزون (المخازن) مقابل الاستلام', tag: { en: 'Key SoD', ar: 'فصل مهام حرج' } }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 17 ==================== */
  {
    id: 17,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Activity 3: Approving Invoices & ERS', ar: 'النشاط 3: اعتماد الفواتير ونظام ERS' },
    title: {
      en: 'Activity 3: Approving Supplier Invoices — Voucher Systems & ERS',
      ar: 'النشاط 3: اعتماد فواتير المورّدين — أنظمة السندات ونظام ERS'
    },
    subtitle: {
      en: 'Legal obligation vs. payment timing, 3-way match, Non-Voucher vs. Voucher System + advantages, rebuilt ERS visual comparison, and mapped controls.',
      ar: 'الالتزام القانوني مقابل توقيت الدفع، المطابقة الثلاثية، النظام غير المستندي مقابل نظام سندات الصرف، مخطط ERS، وربط التهديدات بالضوابط.'
    },
    slides: '13-75, 13-77 to 13-81',
    sections: [
      {
        type: 'points',
        tone: 'blue',
        title: { en: 'Payment Sub-Processes, Legal Timing & AP Objective (Slides 13-75, 13-77)', ar: 'العمليات الفرعية للدفع والتوقيت القانوني وهدف الذمم الدائنة (شرائح 13-75، 13-77)' },
        items: [
          {
            lead: { en: 'Two Payment Sub-Processes:', ar: 'العمليتان الفرعيتان للدفع:' },
            body: {
              en: '(1) Approval of vendor invoices — done by Accounts Payable (reports to Controller). (2) Actual payment of invoices — done by Cashier (reports to Treasurer).',
              ar: '(1) اعتماد فواتير المورّدين — بواسطة قسم الذمم الدائنة (يتبع للمراقب المالي). (2) السداد الفعلي للفواتير — بواسطة أمين الصندوق (يتبع لأمين الخزينة).'
            }
          },
          {
            lead: { en: 'Legal Obligation vs. Payment Timing (Fiscal Period Exam Point!):', ar: 'الالتزام القانوني مقابل توقيت السداد (نقطة امتحانية في قيود التسوية!):' },
            body: {
              en: 'The LEGAL OBLIGATION to pay arises when goods are RECEIVED, but most companies pay only after receiving and approving the invoice. This timing difference may necessitate ADJUSTING ENTRIES at the end of a fiscal period.',
              ar: 'ينشأ الالتزام القانوني بالدفع فور استلام البضائع، لكن معظم الشركات لا تسدد إلا بعد استلام الفاتورة واعتمادها. وقد يستلزم هذا الفارق الزمني إجراء قيود تسوية (Adjusting Entries) في نهاية الفترة المالية.'
            }
          },
          {
            lead: { en: 'Objective of Accounts Payable (3-Way Match Inputs):', ar: 'هدف الذمم الدائنة ومدخلات المطابقة الثلاثية:' },
            body: {
              en: 'Authorize payment ONLY for goods and services that were ordered and actually received. Requires: (1) Valid Purchase Order from Purchasing, (2) Receiving Report from Receiving, and (3) Supplier Invoice.',
              ar: 'اعتماد الدفع فقط للسلع والخدمات التي طُلبت واستُلمت فعلياً، مما يتطلب: (1) أمر شراء صالح من المشتريات، (2) تقرير استلام من قسم الاستلام، (3) فاتورة المورّد.'
            }
          }
        ]
      },
      {
        type: 'table',
        tone: 'amber',
        title: { en: 'Non-Voucher System vs. Voucher System (Slides 13-78, 13-79)', ar: 'مقارنة النظام غير المستندي بنظام سندات الصرف (شرائح 13-78، 13-79)' },
        recallCols: [1, 2],
        headers: [
          { en: 'Aspect', ar: 'الجانب' },
          { en: 'Non-Voucher System', ar: 'النظام غير المستندي (Non-Voucher)' },
          { en: 'Voucher System', ar: 'نظام سندات الصرف (Voucher System)' }
        ],
        rows: [
          [
            { en: 'How Invoices Are Processed', ar: 'آلية معالجة الفواتير' },
            { en: 'Each approved invoice is posted to individual supplier records in the AP file and stored in an open-invoice file. When paid, the voucher package is removed, marked paid, and moved to the paid-invoice file.', ar: 'تُرحّل كل فاتورة معتمدة لحساب المورّد وتُحفظ في ملف الفواتير المفتوحة؛ وعند السداد تُسحب حزمة المستندات وتُختم "مدفوعة" وتُحفظ في ملف الفواتير المدفوعة.' },
            { en: 'A Disbursement Voucher is also created upon approval. It identifies the supplier, lists all outstanding invoices, and shows the NET amount to be paid after deducting discounts and allowances.', ar: 'يُنشأ سند صرف (Disbursement Voucher) يحدد المورّد ويدرج الفواتير المستحقة ويبيّن صافي المبلغ الواجب دفعه بعد خصم الخصومات والمسموحات.' }
          ],
          [
            { en: '3 Major Advantages of a Voucher System (Slide 13-79)', ar: 'المزايا الثلاث الرئيسية لنظام سندات الصرف (شريحة 13-79)' },
            { en: 'Simpler for low invoice volume, but writes 1 check per invoice.', ar: 'أبسط للأحجام الصغيرة لكنه يتطلب تحرير شيك لكل فاتورة.' },
            { en: '(1) Several invoices may be paid at once (fewer checks written). (2) Vouchers can be pre-numbered, simplifying the audit trail for payables. (3) Separates invoice approval from invoice payment, making it easier to schedule both for maximum efficiency.', ar: '(1) سداد عدة فواتير معاً مما يقلل عدد الشيكات. (2) إمكانية ترقيم السندات مسبقاً مما يبسّط مسار التدقيق للمدفوعات. (3) فصل اعتماد الفواتير عن دفعها لتسهيل جدولة العمليتين بأعلى كفاءة.' }
          ]
        ]
      },
      {
        type: 'diagram',
        tone: 'teal',
        title: { en: 'Traditional 3-Way Match vs. Evaluated Receipt Settlement (ERS)', ar: 'المطابقة الثلاثية التقليدية مقابل التسوية بناءً على استلام مُقيَّم (ERS)' },
        diagramId: 'ers-vs-3way'
      },
      {
        type: 'threats',
        title: { en: 'Approving Supplier Invoices Threat → Control Matrix (Slides 13-80 to 13-81)', ar: 'مصفوفة تهديدات وضوابط اعتماد الفواتير (شرائح 13-80 إلى 13-81)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Errors in supplier invoices', ar: 'أخطاء في فواتير المورّدين' },
            controls: [
              { en: 'Verification of invoice accuracy', ar: 'التحقق من الدقة الحسابية والبيانية للفاتورة' },
              { en: 'Requiring detailed receipts for procurement card purchases', ar: 'اشتراط إيصالات تفصيلية لمشتريات بطاقات المشتريات' },
              { en: 'Evaluated receipt settlement (ERS): Match PO with receiving report (eliminates vendor invoice errors)', ar: 'التسوية بناءً على استلام مُقيَّم (ERS): مطابقة أمر الشراء مع تقرير الاستلام مباشرةً', tag: { en: '2-Way Match!', ar: 'مطابقة ثنائية!' } },
              { en: 'Restriction of access to supplier master data', ar: 'تقييد الوصول إلى ملف البيانات الرئيسية للمورّدين' },
              { en: 'Verification of freight bill and use of approved delivery channels', ar: 'التحقق من فاتورة الشحن واستخدام قنوات التوصيل المعتمدة' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Mistakes in posting to accounts payable', ar: 'أخطاء الترحيل إلى حسابات الذمم الدائنة' },
            controls: [
              { en: 'Data entry edit controls', ar: 'ضوابط تدقيق إدخال البيانات' },
              { en: 'Reconciliation of detailed accounts payable records with the general ledger control account', ar: 'مطابقة السجلات التفصيلية للذمم الدائنة مع حساب الرقابة في الأستاذ العام' }
            ]
          }
        ]
      }
    ]
  },

  /* ==================== MODULE 18 ==================== */
  {
    id: 18,
    part: 2,
    partLabel: { en: 'Part 2 · Ch 13 Expenditure Cycle', ar: 'القسم 2 · الفصل 13 دورة النفقات' },
    shortTitle: { en: 'Activity 4: Cash Disbursements', ar: 'النشاط 4: صرف النقدية والضوابط' },
    title: {
      en: 'Activity 4: Cash Disbursements — Process, Efficiency & All 25 Controls',
      ar: 'النشاط 4: صرف النقدية — العملية وتحسين الكفاءة وجميع الضوابط الرقابية'
    },
    subtitle: {
      en: 'Cashier & Voucher Package authorization, 7 IT/process efficiency improvements, and all 6 Cash Disbursement threats mapped to every control (Imprest Petty Cash, Positive Pay, ACH Blocks, Dual Signatures, etc.).',
      ar: 'دور أمين الصندوق وحزمة المستندات، 7 تحسينات للكفاءة، وجميع التهديدات الستة لصرف النقدية مربوطة بكل ضوابطها الرقابية.'
    },
    slides: '13-82, 13-84 to 13-88',
    fixNote: 'Fixed mislabeled slide headers on Slides 13-82 & 13-84 (source deck wrongly titled them "Cash Disbursement Threats" when they cover Actual Payment Process & Processing Efficiency) and removed the duplicate "Cancelling all supporting documents" bullet between Slides 13-86 & 13-87.',
    sections: [
      {
        type: 'callout',
        tone: 'purple',
        title: { en: 'Actual Payment of Invoices & The Voucher Package (Corrected from Slide 13-82)', ar: 'السداد الفعلي للفواتير وحزمة المستندات (مصحّح من شريحة 13-82)' },
        body: {
          en: 'Actual payment of invoices is performed by the CASHIER, who reports to the TREASURER. The Cashier receives a VOUCHER PACKAGE consisting of the Vendor Invoice + supporting documentation (Purchase Order + Receiving Report). This Voucher Package authorizes issuance of a check or EFT to the supplier.',
          ar: 'يتولى أمين الصندوق (التابع لأمين الخزينة) السداد الفعلي للفواتير. ويستلم أمين الصندوق حزمة المستندات / ملف سند الصرف (Voucher Package) المكوّنة من فاتورة المورّد والمستندات المؤيدة (أمر الشراء + تقرير الاستلام)، وهي التي تفوّض إصدار الشيك أو التحويل الإلكتروني (EFT) للمورّد.'
        }
      },
      {
        type: 'points',
        tone: 'teal',
        title: { en: '7 Ways to Improve Payment Processing Efficiency (Corrected from Slide 13-84)', ar: '7 طرق لتحسين كفاءة معالجة المدفوعات (مصحّح من شريحة 13-84)' },
        items: [
          { lead: { en: '1. Supplier EDI Invoices:', ar: '1. فواتير EDI:' }, body: { en: 'Require suppliers to submit invoices electronically by EDI.', ar: 'إلزام المورّدين بتقديم الفواتير إلكترونياً عبر EDI.' } },
          { lead: { en: '2. Automated 3-Way Matching:', ar: '2. المطابقة الآلية:' }, body: { en: 'Have the system automatically match invoices to POs and receiving reports.', ar: 'جعل النظام يطابق الفواتير تلقائياً مع أوامر الشراء وتقارير الاستلام.' } },
          { lead: { en: '3. Eliminate Vendor Invoices (ERS):', ar: '3. إلغاء فواتير المورّدين (ERS):' }, body: { en: 'Eliminate vendor invoices altogether via Evaluated Receipt Settlement.', ar: 'إلغاء فواتير المورّدين كلياً عبر نظام التسوية بناءً على استلام مُقيَّم (ERS).' } },
          { lead: { en: '4. Procurement Cards:', ar: '4. بطاقات المشتريات:' }, body: { en: 'Use procurement cards for non-inventory purchases (office supplies, small services).', ar: 'استخدام بطاقات المشتريات للمشتريات غير المخزنية.' } },
          { lead: { en: '5. Corporate Travel Cards & E-Forms:', ar: '5. بطاقات السفر والنماذج الإلكترونية:' }, body: { en: 'Use company credit cards and electronic forms for travel expenses.', ar: 'استخدام بطاقات ائتمان الشركة والنماذج الإلكترونية لمصروفات السفر.' } },
          { lead: { en: '6. Careful Cash Budgets:', ar: '6. موازنات نقدية دقيقة:' }, body: { en: 'Prepare careful cash budgets to take advantage of early-payment discounts.', ar: 'إعداد موازنات نقدية دقيقة للاستفادة من خصومات السداد المبكر.' } },
          { lead: { en: '7. FEDI Payments:', ar: '7. الدفع عبر FEDI:' }, body: { en: 'Use Financial EDI (FEDI) to pay suppliers.', ar: 'استخدام التبادل الإلكتروني للبيانات المالية (FEDI) لسداد مستحقات المورّدين.' } }
        ]
      },
      {
        type: 'threats',
        title: { en: 'Cash Disbursements Threat → Control Matrix (Slides 13-85 to 13-88)', ar: 'مصفوفة تهديدات وضوابط صرف النقدية (شرائح 13-85 إلى 13-88)' },
        items: [
          {
            code: 'T1',
            threat: { en: 'Failure to take advantage of discounts for prompt payment', ar: 'عدم الاستفادة من خصومات السداد المبكر' },
            controls: [
              { en: 'Filing of invoices by due date for discounts', ar: 'حفظ وتصنيف الفواتير حسب تاريخ استحقاق الخصم' },
              { en: 'Cash flow budgets', ar: 'موازنات التدفق النقدي' }
            ]
          },
          {
            code: 'T2',
            threat: { en: 'Paying for items not received', ar: 'الدفع مقابل سلع أو خدمات لم تُستلم' },
            controls: [
              { en: 'Requiring that all supplier invoices be matched to supporting documents that are acknowledged by both receiving and inventory control', ar: 'اشتراط مطابقة جميع فواتير المورّدين مع المستندات المؤيدة المعتمدة من كلٍّ من الاستلام ومراقبة المخزون' },
              { en: 'Budgets (for services)', ar: 'الموازنات التقديرية (للخدمات غير الملموسة)' },
              { en: 'Requiring receipts for travel expenses', ar: 'اشتراط إيصالات أصلية لمصروفات السفر' },
              { en: 'Use of corporate credit cards for travel expenses', ar: 'استخدام بطاقات ائتمان الشركة لمصروفات السفر' }
            ]
          },
          {
            code: 'T3',
            threat: { en: 'Duplicate payments', ar: 'تكرار الدفع لنفس الفاتورة (المدفوعات المكررة)' },
            controls: [
              { en: 'Requiring a complete voucher package for all payments', ar: 'اشتراط حزمة مستندات (Voucher Package) مكتملة لجميع المدفوعات' },
              { en: 'Policy to pay only from original copies of supplier invoices', ar: 'سياسة الدفع فقط من النسخ الأصلية لفواتير المورّدين' },
              { en: 'Cancelling all supporting documents when payment is made (e.g., stamping "PAID" / perforating)', ar: 'إلغاء/ختم جميع المستندات المؤيدة فور إجراء الدفع لمنع إعادة استخدامها', tag: { en: 'Top Exam Control!', ar: 'أشهر ضابط امتحاني!' } }
            ]
          },
          {
            code: 'T4',
            threat: { en: 'Theft of cash', ar: 'سرقة النقدية' },
            controls: [
              { en: 'Physical security of blank checks and check-signing machine', ar: 'الأمن المادي للشيكات الفارغة وآلة توقيع الشيكات' },
              { en: 'Periodic accounting of all sequentially numbered checks by cashier', ar: 'المراجعة الدورية لتسلسل أرقام جميع الشيكات بواسطة أمين الصندوق' },
              { en: 'Access controls to EFT terminals', ar: 'ضوابط الوصول إلى طرفيات التحويل الإلكتروني (EFT)' },
              { en: 'Use of dedicated computer and browser for online banking', ar: 'استخدام حاسوب ومتصفح مخصصين حصرياً للخدمات المصرفية عبر الإنترنت', tag: { en: 'Cyber Control', ar: 'رقابة سيبرانية' } },
              { en: 'ACH blocks on accounts not used for payments', ar: 'تفعيل حظر التحويل الآلي (ACH Blocks) على الحسابات غير المستخدمة للدفع', tag: { en: 'Bank Control', ar: 'رقابة بنكية' } },
              { en: 'Separation of check-writing function from accounts payable', ar: 'الفصل بين وظيفة تحرير الشيكات (أمين الصندوق) والذمم الدائنة (AP)', tag: { en: 'Key SoD', ar: 'فصل مهام حرج' } },
              { en: 'Requiring dual signatures on checks greater than a specific amount', ar: 'اشتراط توقيعين مزدوجين على الشيكات التي تتجاوز مبلغاً محدداً' },
              { en: 'Regular reconciliation of bank account with recorded amounts by someone independent of cash disbursements procedures', ar: 'المطابقة الدورية لكشف البنك مع الدفاتر بواسطة شخص مستقل عن إجراءات الصرف' },
              { en: 'Restriction of access to supplier master file', ar: 'تقييد الوصول إلى ملف البيانات الرئيسية للمورّدين' },
              { en: 'Limiting the number of employees with ability to create one-time suppliers and to process invoices from one-time suppliers', ar: 'حصر عدد الموظفين المصرح لهم بإنشاء مورّدين لمرة واحدة ومعالجة فواتيرهم' },
              { en: 'Running petty cash as an imprest fund (fixed ceiling; replenished only against approved receipts)', ar: 'إدارة صندوق النثرية كصندوق ذي سلفة مستديمة (Imprest Fund)', tag: { en: 'Petty Cash', ar: 'نثرية' } },
              { en: 'Surprise audits of petty cash fund', ar: 'عمليات جرد وتدقيق مفاجئة لصندوق النثرية' }
            ]
          },
          {
            code: 'T5',
            threat: { en: 'Check alteration (fraudulently changing payee or amount on a check)', ar: 'تزوير أو تعديل بيانات الشيكات' },
            controls: [
              { en: 'Check protection machines (imprint amount securely)', ar: 'آلات حماية الشيكات' },
              { en: 'Use of special inks and papers', ar: 'استخدام أحبار وأوراق خاصة مانعة للتعديل' },
              { en: '“Positive pay” arrangements with banks (company sends list of authorized checks; bank only clears exact matches)', ar: 'ترتيبات "الدفع الإيجابي" (Positive Pay) مع البنوك (تزويد البنك بقائمة الشيكات المصرح بها للمطابقة قبل الصرف)', tag: { en: 'Exam Favorite!', ar: 'سؤال امتحان شهير!' } }
            ]
          },
          {
            code: 'T6',
            threat: { en: 'Cash flow problems', ar: 'مشكلات التدفق النقدي' },
            controls: [
              { en: 'Cash flow budget', ar: 'موازنة التدفق النقدي' }
            ]
          }
        ]
      }
    ]
  }
];
