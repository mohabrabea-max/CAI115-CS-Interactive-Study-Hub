import type { ModuleSection } from '../../types/course';

/**
 * Visual PDF-slide-style bilingual Study Notes for Track 2 · CS Modules 8, 9, and 10.
 * Preserves 100% of official CAI115 Lec 1, Lec 2, Lec 3, and Lab 00/01 facts
 * using crisp visual cards, VS comparisons, horizontal flows, pyramids, and ladders.
 * Only Computer History & Pioneers (§8.2) stays concise per user instruction.
 */

export const CS8_SECTIONS: ModuleSection[] = [
  {
    number: '8.1',
    titleEn: 'What Is Computer Science? The 12 Core Areas & Course Structure',
    titleAr: 'ما هي علوم الحاسب؟ المجالات الـ 12 الأساسية ونظام المادة',
    sourceRef: 'Lec 1 (pp. 5–10) · Lab 00/01',
    summaryEn:
      'Computer Science (CS) is the study of computation, information, and automation—spanning 12 major fields from algorithms and hardware architecture to AI and cybersecurity.',
    summaryAr:
      'علوم الحاسب (`Computer Science`) مش مجرد كتابة كود؛ دي دراسة منهجية للحوسبة والمعلومات والأتمتة بتضم **12 مجال أساسي** من الخوارزميات والهاردوير لحد الذكاء الاصطناعي والأمن السيبراني.',
    paragraphsEn: [
      'CAI115 (3 credit hours: 2h lecture + 2h lab weekly) is your FCAI foundation—connecting physical hardware, binary data, digital logic, algorithms, and C++ programming.',
    ],
    paragraphsAr: [
      'مادة **CAI115** (3 ساعات معتمدة: ساعتين محاضرة + ساعتين معمل أسبوعيًا) هي حجر الأساس في الكلية؛ بتربطلك الهاردوير والبيانات الثنائية والمنطق الرقمي بالخوارزميات وبرمجة C++.',
    ],
    cardGrids: [
      {
        titleEn: 'Course Structure & Official References (Lec 1 pp. 6–10)',
        titleAr: 'هيكل المادة والمراجع الرسمية (المحاضرة 1 — ص 6–10)',
        columns: 2,
        cards: [
          {
            badge: '4 CLOs',
            color: 'cyan',
            titleEn: '4 Core Learning Outcomes (Lab 01)',
            titleAr: 'مخرجات التعلّم الأربعة (CLOs)',
            bulletsEn: [
              '**System Architecture:** CPU, RAM, storage, I/O & OS.',
              '**Data & Logic:** Binary, base conversions, ASCII/Unicode & logic gates.',
              '**Computational Thinking:** Algorithms, pseudocode & flowcharts.',
              '**C++ Programming:** Variables, selection, loops & functions.',
            ],
            bulletsAr: [
              '**معمارية الأنظمة:** المعالج والرام والتخزين ونظم التشغيل.',
              '**البيانات والمنطق:** الثنائي والتحويلات والترميز والبوابات المنطقية.',
              '**التفكير الخوارزمي:** الخوارزميات والكود الوهمي وخرائط التدفق.',
              '**برمجة C++:** المتغيرات والشروط والحلقات والدوال.',
            ],
          },
          {
            badge: '6 Books',
            color: 'indigo',
            titleEn: 'Official Reference Textbooks (Lec 1 p. 10)',
            titleAr: 'المراجع والكتب المعتمدة (محاضرة 1 ص 10)',
            bulletsEn: [
              '**Brookshear & Brylow** (13th ed.) — Computer Science Overview.',
              '**Deitel** (10th ed.) & **Savitch** (10th ed.) — C++ Programming.',
              '**Morris Mano** (5th ed.) — Digital Design.',
              '**Null & Lobur** (5th ed.) — Computer Organization & Architecture.',
              '**Silberschatz** (10th ed.) — Operating System Concepts.',
            ],
            bulletsAr: [
              '**Brookshear & Brylow** (ط 13) — مقدمة علوم الحاسب.',
              '**Deitel** (ط 10) و **Savitch** (ط 10) — برمجة C++ وحل المشكلات.',
              '**Morris Mano** (ط 5) — التصميم المنطقي الرقمي.',
              '**Null & Lobur** (ط 5) — تنظيم ومعمارية الحاسب.',
              '**Silberschatz** (ط 10) — مفاهيم نظم التشغيل.',
            ],
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'The 12 Core Areas of Computer Science (Official Lec 1, p. 5)',
        captionAr: 'المجالات الـ 12 الأساسية لعلوم الحاسب (المحاضرة 1 — ص 5)',
        headersEn: ['#', 'CS Area', 'Core Focus & Role'],
        headersAr: ['#', 'المجال', 'التركيز الأساسي والدور'],
        monoCols: [0],
        rowsEn: [
          ['1', 'Programming', 'Writing instructions in languages (C++, Python, Java) to build software.'],
          ['2', 'Algorithms', 'Designing step-by-step, finite, efficient problem-solving procedures.'],
          ['3', 'Data Structures', 'Organizing data in memory for fast access and updates.'],
          ['4', 'Artificial Intelligence (AI)', 'Systems capable of reasoning, perception, planning & decisions.'],
          ['5', 'Machine Learning (ML)', 'Algorithms that learn patterns automatically from data.'],
          ['6', 'Databases', 'Storing, querying, and securing massive structured/unstructured data.'],
          ['7', 'Computer Networks', 'Connecting devices reliably across LANs, WANs & the Internet.'],
          ['8', 'Operating Systems (OS)', 'Managing hardware resources (CPU, RAM, files, I/O) for apps.'],
          ['9', 'Cybersecurity', 'Protecting systems, networks, and data from threats and attacks.'],
          ['10', 'Software Engineering', 'Engineering processes to design, test, deploy & maintain large apps.'],
          ['11', 'Computer Architecture', 'Designing physical CPUs, memory hierarchies, buses & instruction sets.'],
          ['12', 'Computer Graphics', 'Generating and rendering 2D/3D visuals, games, and simulations.'],
        ],
        rowsAr: [
          ['1', 'البرمجة (Programming)', 'كتابة التعليمات بلغات البرمجة (C++، Python، Java) لبناء البرامج.'],
          ['2', 'الخوارزميات (Algorithms)', 'تصميم خطوات مرتبة ومنتهية وكفؤة لحل المشكلات الحاسوبية.'],
          ['3', 'هياكل البيانات (Data Structures)', 'تنظيم وتخزين البيانات في الذاكرة لسرعة الوصول والتعديل.'],
          ['4', 'الذكاء الاصطناعي (AI)', 'أنظمة قادرة على الاستنتاج والإدراك والتخطيط واتخاذ القرار.'],
          ['5', 'تعلّم الآلة (Machine Learning)', 'خوارزميات تتعلم الأنماط تلقائيًا من البيانات بدون قواعد ثابتة.'],
          ['6', 'قواعد البيانات (Databases)', 'تخزين واسترجاع وتأمين كميات ضخمة من البيانات المنظمة.'],
          ['7', 'شبكات الحاسب (Networks)', 'ربط الأجهزة لتبادل البيانات عبر الشبكات المحلية والإنترنت.'],
          ['8', 'نظم التشغيل (Operating Systems)', 'إدارة موارد الهاردوير (CPU، RAM، الملفات) لتشغيل التطبيقات.'],
          ['9', 'الأمن السيبراني (Cybersecurity)', 'حماية الأنظمة والشبكات والبيانات من الاختراق والهجمات.'],
          ['10', 'هندسة البرمجيات (Software Eng.)', 'تطبيق المنهج الهندسي في تصميم واختبار وصيانة الأنظمة الكبيرة.'],
          ['11', 'معمارية الحاسب (Architecture)', 'تصميم المعالجات وهرم الذاكرة والنواقل (Buses) ومجموعات التعليمات.'],
          ['12', 'رسوميات الحاسب (Graphics)', 'إنشاء ومعالجة الصور والرسومات ثلاثية الأبعاد والألعاب والمحاكاة.'],
        ],
      },
      {
        captionEn: 'CAI115 Assessment & Grading Breakdown (Total = 150 Marks — Lec 1 p. 9)',
        captionAr: 'توزيع درجات CAI115 (المجموع = 150 درجة — المحاضرة 1 ص 9)',
        headersEn: ['Component', 'Marks', 'Timing & Key Policy'],
        headersAr: ['عنصر التقييم', 'الدرجة', 'التوقيت والقاعدة'],
        monoCols: [1],
        rowsEn: [
          ['Coursework / Activities', '22.5', 'Continuous (Weeks 1–14: sheets, quizzes) + Mandatory Project.'],
          ['Midterm Exam', '22.5', 'Written exam in Week 7.'],
          ['Practical Lab Exam', '30', 'Hands-on exam in Week 14.'],
          ['Final Written Exam', '75', 'Comprehensive exam in Week 15+.'],
          ['Attendance Limit', '> 25% Bar', 'Exceeding 25% unexcused absence bars entry to the Final Exam.'],
        ],
        rowsAr: [
          ['أعمال السنة والأنشطة', '22.5', 'مستمرة (أسابيع 1–14: شيتات وكويزات) + مشروع إلزامي.'],
          ['امتحان الميدتيرم', '22.5', 'امتحان تحريري في الأسبوع السابع (W7).'],
          ['الامتحان العملي', '30', 'امتحان عملي في الأسبوع الـ 14 (W14).'],
          ['الامتحان النهائي', '75', 'امتحان شامل في الأسبوع الـ 15+ (W15+).'],
          ['سياسة الغياب', '> 25% حرمان', 'تجاوز 25% غياب بدون عذر يؤدي للحرمان من دخول الفاينال.'],
        ],
      },
    ],
    keyPointsEn: [
      'Total grade = **150**: Activities `22.5` + Midterm `22.5` + Practical `30` + Final `75`.',
      'Project is **mandatory**, and unexcused absence above **25%** bars the Final Exam.',
    ],
    keyPointsAr: [
      'المجموع الكلي **150 درجة**: أعمال سنة `22.5` + ميدتيرم `22.5` + عملي `30` + فاينال `75`.',
      'المشروع **إلزامي**، وتجاوز الغياب **25%** بدون عذر يحرم الطالب من النهائي.',
    ],
  },
  {
    number: '8.2',
    titleEn: 'What Is a Computer? & Concise Computing Milestones',
    titleAr: 'ما هو الحاسب الآلي؟ وملخص موجز للروّاد والتاريخ',
    sourceRef: 'Lec 1 (pp. 11–18) · Lab 01 (pp. 5–6)',
    summaryEn:
      'A computer is a programmable electronic device that performs 4 core tasks: accepts data, executes operations, presents results, and stores data/results.',
    summaryAr:
      'الحاسب الآلي (`Computer`) جهاز إلكتروني قابل للبرمجة يؤدي 4 وظائف أساسية: استقبال البيانات، تنفيذ العمليات، عرض النتائج، وتخزين البيانات والنتائج.',
    cardGrids: [
      {
        titleEn: 'The 4 Core Functions of Any Computer (Lec 1 p. 11)',
        titleAr: 'الوظائف الأربع الأساسية لأي حاسب (المحاضرة 1 — ص 11)',
        columns: 2,
        cards: [
          { badge: '01', color: 'cyan', titleEn: 'Accepts Data', titleAr: 'يستقبل البيانات', bodyEn: 'Takes raw input via keyboard, sensors, or files.', bodyAr: 'يستقبل البيانات الخام عبر وحدات الإدخال أو الملفات.' },
          { badge: '02', color: 'indigo', titleEn: 'Performs Operations', titleAr: 'ينفّذ العمليات', bodyEn: 'Runs arithmetic and logical instructions automatically.', bodyAr: 'ينفّذ العمليات الحسابية والمنطقية وفق تعليمات البرنامج.' },
          { badge: '03', color: 'emerald', titleEn: 'Presents Results', titleAr: 'يعرض النتائج', bodyEn: 'Displays meaningful output to users or devices.', bodyAr: 'يعرض المعلومات المفيدة على الشاشة أو الطابعة.' },
          { badge: '04', color: 'amber', titleEn: 'Stores Data & Results', titleAr: 'يخزّن البيانات والنتائج', bodyEn: 'Saves programs and results for instant reuse later.', bodyAr: 'يحفظ البرامج والنتائج للاسترجاع والاستخدام لاحقًا.' },
        ],
      },
    ],
    flows: [
      {
        titleEn: '4 Eras of Computing Evolution (Concise — Lab 01 pp. 5–6)',
        titleAr: 'مراحل تطور الحوسبة الأربع بإيجاز (Lab 01 — ص 5–6)',
        nodes: [
          { badge: '1830s–1930s', color: 'amber', titleEn: 'Mechanical Age', titleAr: 'العصر الميكانيكي', subEn: 'Brass gears & punch cards (Babbage).', subAr: 'تروس وبطاقات مثقبة.' },
          { badge: '1940s–1960s', color: 'rose', titleEn: 'Vacuum Tubes', titleAr: 'الصمامات المفرغة', subEn: 'Room-sized ENIAC & early mainframes.', subAr: 'أجهزة بحجم غرف (ENIAC).' },
          { badge: '1970s–1990s', color: 'indigo', titleEn: 'Microprocessors', titleAr: 'المعالجات الدقيقة', subEn: 'Silicon chips, home PCs & the Web.', subAr: 'شرائح السيليكون والحواسيب المنزلية.' },
          { badge: '2000s–Now', color: 'emerald', titleEn: 'Mobile, Cloud & AI', titleAr: 'الموبايل والسحابة و AI', subEn: 'Smartphones, cloud & neural networks.', subAr: 'الهواتف الذكية والسحابة والذكاء الاصطناعي.' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Concise Exam Summary: Pioneers & Early Machines (Lec 1 pp. 11–18)',
        captionAr: 'جدول موجز لأهم الروّاد والأجهزة الأولى (المحاضرة 1 — ص 11–18)',
        headersEn: ['Year / Era', 'Pioneer / Machine', 'Key Exam Fact'],
        headersAr: ['السنة', 'الرائد / الجهاز', 'المعلومة الأساسية للامتحان'],
        monoCols: [0],
        rowsEn: [
          ['1206', 'Al-Jazari', 'Muslim polymath; early programmable mechanical automatons & water clock.'],
          ['1840s', 'Ada Lovelace', 'First computer programmer; wrote first algorithm for Analytical Engine.'],
          ['1850s', 'George Boole', 'Invented Boolean Algebra (`TRUE/FALSE`), basis of all digital circuits.'],
          ['1930s', 'Alan Turing', 'Father of theoretical CS; defined the universal Turing Machine.'],
          ['1939–1942', 'ABC (Atanasoff-Berry)', 'First electronic **binary** digital device; solved **linear equations** (NOT general-purpose).'],
          ['1946', 'ENIAC (Mauchly & Eckert)', 'First electronic **general-purpose** computer (~18,000 vacuum tubes).'],
        ],
        rowsAr: [
          ['1206', 'إسماعيل الجزري', 'عالم مسلم؛ صمّم أوائل الآلات الميكانيكية القابلة للبرمجة (الساعة المائية).'],
          ['1840s', 'آدا لوفليس', 'أول مبرمجة في التاريخ؛ كتبت أول خوارزمية لمحرك باباج التحليلي.'],
          ['1850s', 'جورج بول', 'مبتكر الجبر البولياني (`TRUE/FALSE`) أساس كل الدوائر الرقمية.'],
          ['1930s', 'آلان تورينج', 'أبو علوم الحاسب النظرية؛ وضع نموذج آلة تورينج (`Turing Machine`).'],
          ['1939–1942', 'ABC (أتناسوف وبيري)', 'أول جهاز رقمي إلكتروني **ثنائي**؛ مخصص لحل **المعادلات الخطية** فقط.'],
          ['1946', 'ENIAC (موكلي وإيكرت)', 'أول حاسب إلكتروني **عام الأغراض** (~18,000 صمام مفرغ).'],
        ],
      },
    ],
    keyPointsEn: [
      '**ABC** = first electronic binary computer (*special-purpose*: linear equations only).',
      '**ENIAC** = first electronic *general-purpose* programmable computer (~18,000 vacuum tubes).',
    ],
    keyPointsAr: [
      '**ABC** كان إلكتروني وثنائي لكنه *مخصص لغرض واحد* (المعادلات الخطية فقط).',
      '**ENIAC** كان أول حاسب إلكتروني *عام الأغراض* بحوالي 18,000 صمام مفرغ.',
    ],
  },
  {
    number: '8.3',
    titleEn: 'Six Types of Computer Systems',
    titleAr: 'الأنواع الستة لأنظمة الحاسب الآلي',
    sourceRef: 'Lec 1 (p. 19)',
    summaryEn:
      'Computer systems span 6 distinct categories based on size, processing power, cost, and mission—from national-scale Supercomputers down to microscopic Embedded chips.',
    summaryAr:
      'تُصنّف أنظمة الحاسب إلى **6 فئات واضحة** حسب الحجم والقدرة الحسابية والمهمة — من الحواسيب الفائقة (`Supercomputers`) وصولًا للشرائح المدمجة (`Embedded`) داخل أجهزتنا اليومية.',
    cardGrids: [
      {
        titleEn: 'The 6 Categories of Computer Systems (Official Lec 1, p. 19)',
        titleAr: 'الفئات الست لأنظمة الحاسب (المحاضرة 1 — ص 19)',
        columns: 3,
        cards: [
          {
            badge: '01',
            color: 'rose',
            titleEn: 'Supercomputers',
            titleAr: 'الحواسيب الفائقة (Supercomputers)',
            bodyEn: 'Fastest & most expensive machines on Earth; massive parallel computing for extreme science.',
            bodyAr: 'الأسرع والأغلى على الإطلاق؛ معالجة متوازية ضخمة لأعقد المسائل العلمية.',
            footerEn: 'Examples: Weather, climate, nuclear & AI research',
            footerAr: 'أمثلة: الطقس، المناخ، المحاكاة النووية، أبحاث AI',
          },
          {
            badge: '02',
            color: 'indigo',
            titleEn: 'Mainframes',
            titleAr: 'الحواسيب المركزية (Mainframes)',
            bodyEn: 'Ultra-reliable enterprise giants processing millions of concurrent transactions 24/7.',
            bodyAr: 'أنظمة مؤسسية فائقة الاعتمادية تعالج ملايين المعاملات المتزامنة 24/7.',
            footerEn: 'Examples: Banks, airlines, government census',
            footerAr: 'أمثلة: البنوك، حجز الطيران، الهيئات الحكومية',
          },
          {
            badge: '03',
            color: 'violet',
            titleEn: 'Minicomputers',
            titleAr: 'الحواسيب المتوسطة (Minicomputers)',
            bodyEn: 'Mid-sized multi-user servers bridging mainframes and PCs for departments.',
            bodyAr: 'خوادم متوسطة متعددة المستخدمين تقع بين الـ Mainframe والـ PC.',
            footerEn: 'Examples: Department servers, factory control',
            footerAr: 'أمثلة: سيرفرات الجامعات، أتمتة المصانع',
          },
          {
            badge: '04',
            color: 'cyan',
            titleEn: 'Microcomputers (PCs)',
            titleAr: 'الحواسيب الشخصية (Microcomputers)',
            bodyEn: 'Single-user general-purpose computers built around a microprocessor.',
            bodyAr: 'حواسيب لمستخدم واحد متعددة الأغراض مبنية حول معالج دقيق.',
            footerEn: 'Examples: Desktops, laptops, lab workstations',
            footerAr: 'أمثلة: الديسكتوب، اللابتوب، أجهزة المعامل',
          },
          {
            badge: '05',
            color: 'emerald',
            titleEn: 'Mobile Devices',
            titleAr: 'الأجهزة المحمولة (Mobile Devices)',
            bodyEn: 'Portable battery-powered devices with touchscreens and wireless networking.',
            bodyAr: 'أجهزة محمولة بالبطارية مع شاشات لمس واتصال لاسلكي دائم.',
            footerEn: 'Examples: Smartphones, tablets, smartwatches',
            footerAr: 'أمثلة: الهواتف الذكية، التابلت، الساعات الذكية',
          },
          {
            badge: '06',
            color: 'amber',
            titleEn: 'Embedded Computers',
            titleAr: 'الحواسيب المدمجة (Embedded)',
            bodyEn: 'Tiny specialized chips built inside everyday products for one dedicated control task.',
            bodyAr: 'شرائح صغيرة مدمجة داخل منتجات أخرى لأداء وظيفة تحكم واحدة محددة.',
            footerEn: 'Examples: Car ECUs, microwaves, routers, washing machines',
            footerAr: 'أمثلة: كمبيوتر السيارة، الميكروويف، الغسالة، الراوتر',
          },
        ],
      },
    ],
    keyPointsEn: [
      '**Supercomputer vs Mainframe:** Supercomputers maximize *raw calculation speed*; Mainframes maximize *concurrent transaction volume & 24/7 uptime*.',
      '**Embedded computers** are the most numerous computers on Earth—hidden inside cars, appliances, and medical devices.',
    ],
    keyPointsAr: [
      '**الفرق الذهبي:** الـ **Supercomputer** لأقصى *سرعة حسابية علمية*؛ والـ **Mainframe** لمعالجة *ملايين المعاملات المتزامنة* في البنوك والطيران.',
      '**الحواسيب المدمجة (Embedded)** هي الأكثر انتشارًا عدديًا في العالم.',
    ],
  },
  {
    number: '8.4',
    titleEn: 'The Data Processing Cycle (IPO+S) & Data vs Information',
    titleAr: 'دورة معالجة البيانات (IPO+S) والفرق بين البيانات والمعلومات',
    sourceRef: 'Lec 1 (pp. 20–21)',
    summaryEn:
      'Every computing task repeats a 4-stage cycle—Input → Processing → Output → Storage—transforming raw meaningless facts (**Data**) into decision-ready meaning (**Information**).',
    summaryAr:
      'كل عملية في الحاسب تدور في 4 مراحل متكررة — **إدخال ← معالجة ← إخراج ← تخزين (`IPO+S`)** — لتحويل الحقائق الخام غير المفهومة (**Data**) إلى معرفة مفيدة (**Information**).',
    comparisons: [
      {
        captionEn: 'Data vs Information (Lec 1 p. 21)',
        captionAr: 'الفرق الأساسي: البيانات (`Data`) ضد المعلومات (`Information`)',
        left: {
          badge: 'INPUT',
          accent: 'amber',
          titleEn: 'Data (Raw Facts)',
          titleAr: 'البيانات (Data — حقائق خام)',
          pointsEn: [
            'Unprocessed raw facts, numbers, and sensor observations.',
            'Has no context or clear meaning on its own.',
            'Example: `85, 92, 78, 90` sitting in a raw list.',
          ],
          pointsAr: [
            'حقائق وأرقام وملاحظات خام قبل المعالجة.',
            'ليس لها معنى واضح أو سياق بمفردها.',
            'مثال: الأرقام المجردة `85, 92, 78, 90`.',
          ],
        },
        right: {
          badge: 'OUTPUT',
          accent: 'emerald',
          titleEn: 'Information (Processed Meaning)',
          titleAr: 'المعلومات (Information — معنى مفيد)',
          pointsEn: [
            'Organized, calculated, and structured output from processing.',
            'Directly useful for human understanding and decision-making.',
            'Example: Official grade report showing `GPA = 3.62 (Very Good)`.',
          ],
          pointsAr: [
            'نتائج منظمة ومحسوبة بعد معالجة البيانات.',
            'مفيدة مباشرة للفهم واتخاذ القرار.',
            'مثال: شهادة رسمية توضح `GPA = 3.62 (جيد جدًا)`.',
          ],
        },
        verdictEn: '3 Computer Advantages (Lec 1 p. 21): Capture Raw Facts → Fast Error-Free Transformation → Permanent Storage & Instant Retrieval.',
        verdictAr: 'مزايا الحاسب الثلاث (محاضرة 1 ص 21): جمع الحقائق الخام ← تحويل سريع ودقيق لمعلومات ← تخزين دائم واسترجاع فوري.',
      },
    ],
    flows: [
      {
        titleEn: 'The 4 Repeating Stages of the Data Processing Cycle (Lec 1 p. 20)',
        titleAr: 'المراحل الأربع المتكررة لدورة معالجة البيانات (IPO+S)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Input', titleAr: 'الإدخال (Input)', subEn: 'Keyboard, mouse, mic, scanner, sensors.', subAr: 'كيبورد، ماوس، ميكروفون، حساسات.' },
          { badge: '02', color: 'indigo', titleEn: 'Processing', titleAr: 'المعالجة (Processing)', subEn: 'CPU executes math, logic & sorting.', subAr: 'المعالج ينفّذ الحساب والمنطق والفرز.' },
          { badge: '03', color: 'emerald', titleEn: 'Output', titleAr: 'الإخراج (Output)', subEn: 'Monitor, printer, speakers, actuators.', subAr: 'شاشة، طابعة، سماعات.' },
          { badge: '04', color: 'amber', titleEn: 'Storage', titleAr: 'التخزين (Storage)', subEn: 'RAM (temp) & SSD/HDD/Cloud (permanent).', subAr: 'RAM مؤقت و SSD/HDD/سحابة دائم.' },
        ],
        footerNoteEn: 'It is a repeating cycle: stored output from today often becomes input for tomorrow!',
        footerNoteAr: 'هي دورة متكررة باستمرار: مخرجات اليوم المخزّنة تصبح مدخلات عملية جديدة غدًا!',
      },
    ],
    analogy: {
      titleEn: 'Kitchen Analogy: Ingredients vs Finished Cake',
      titleAr: 'تشبيه المطبخ: المكونات الخام ضد الكيكة الجاهزة',
      textEn:
        'Flour, eggs & sugar = **Data (Input)** · Baking in the oven = **Processing** · Ready cake on a plate = **Information (Output)** · Saving leftovers in the fridge = **Storage**!',
      textAr:
        'الدقيق والبيض والسكر = **بيانات (`Input`)** · الخبز في الفرن = **معالجة (`Processing`)** · الكيكة الجاهزة = **معلومات (`Output`)** · حفظ الباقي في الثلاجة = **تخزين (`Storage`)**!',
    },
    keyPointsEn: [
      '**Data** = raw unprocessed facts; **Information** = processed, meaningful output.',
      'The 4 core cycle stages: **Input → Processing → Output → Storage**.',
    ],
    keyPointsAr: [
      '**البيانات (`Data`)** حقائق خام؛ **المعلومات (`Information`)** مخرجات معالجة ومفيدة.',
      'المراحل الأربع بالترتيب: **إدخال ← معالجة ← إخراج ← تخزين**.',
    ],
  },
  {
    number: '8.5',
    titleEn: 'Complete Computer System: Hardware, Software, Networks, Security & Actors',
    titleAr: 'النظام الحاسوبي المتكامل: الهاردوير، السوفتوير، الشبكات، الأمان، والأدوار',
    sourceRef: 'Lec 1 (pp. 22–26) · Lab 01 (pp. 13–14)',
    summaryEn:
      'A full computing system unites 5 pillars: **Hardware** (4 units), **Software** (System vs App), **Communications** (networks & protocols), **Security**, and **People** (4 computing actors).',
    summaryAr:
      'النظام الحاسوبي المتكامل يتكوّن من 5 أركان مترابطة: **الهاردوير** (4 وحدات)، **السوفتوير** (نظام ضد تطبيقات)، **الاتصالات والشبكات**، **الأمن السيبراني**، و**العنصر البشري** (4 أدوار).',
    cardGrids: [
      {
        titleEn: '1. The 4 Hardware Units (Lec 1 p. 23)',
        titleAr: '1. وحدات الهاردوير الأربع (المحاضرة 1 — ص 23)',
        columns: 2,
        cards: [
          { badge: 'Input', color: 'cyan', titleEn: 'Input Unit', titleAr: 'وحدة الإدخال', bodyEn: 'Converts human/physical input into binary (keyboard, mouse, scanner).', bodyAr: 'تحوّل مدخلات المستخدم لإشارات رقمية (كيبورد، ماوس، ماسح ضوئي).' },
          { badge: 'CPU', color: 'indigo', titleEn: 'Central Processing Unit (CPU)', titleAr: 'وحدة المعالجة المركزية (CPU)', bodyEn: 'Contains **ALU** (math/logic) + **Control Unit** (coordination) + **Interface Unit** (buses).', bodyAr: 'تضم **`ALU`** (حساب ومنطق) + **`Control Unit`** (توجيه) + **`Interface Unit`** (نواقل).' },
          { badge: 'Output', color: 'emerald', titleEn: 'Output Unit', titleAr: 'وحدة الإخراج', bodyEn: 'Translates binary results to human-readable form (monitor, printer, speakers).', bodyAr: 'تحوّل النتائج الرقمية لصورة يفهمها الإنسان (شاشة، طابعة، سماعات).' },
          { badge: 'Storage', color: 'amber', titleEn: 'Storage Unit', titleAr: 'وحدة التخزين', bodyEn: 'Primary Memory (**RAM** volatile) + Secondary Storage (**HDD/SSD** permanent).', bodyAr: 'ذاكرة أساسية (**RAM** متطايرة) + تخزين ثانوي (**HDD/SSD** دائم).' },
        ],
      },
      {
        titleEn: '3. Communications, Protocols & Security (Lec 1 pp. 22, 25)',
        titleAr: '3. الاتصالات والبروتوكولات والأمن السيبراني (المحاضرة 1 — ص 22، 25)',
        columns: 2,
        cards: [
          {
            badge: 'Networks',
            color: 'cyan',
            titleEn: 'Communications & Protocol Standards',
            titleAr: 'الشبكات والبروتوكولات القياسية',
            bulletsEn: [
              '**LAN Sharing** & **Global Internet / Cloud** connectivity.',
              'Core Protocols: **`TCP/IP`**, **`HTTP`**, **`DNS`**.',
              '4-Layer Model: `Application ↔ Transport ↔ Network ↔ Link` (Client ↔ Server).',
            ],
            bulletsAr: [
              'المشاركة المحلية (**LAN**) والاتصال العالمي (**الإنترنت والسحابة**).',
              'أهم البروتوكولات: **`TCP/IP`** و **`HTTP`** و **`DNS`**.',
              'نموذج الـ 4 طبقات: `Application ↔ Transport ↔ Network ↔ Link` بين العميل والسيرفر.',
            ],
          },
          {
            badge: 'Security',
            color: 'rose',
            titleEn: 'Security Threats vs Defenses',
            titleAr: 'التهديدات الأمنية ضد وسائل الحماية',
            bulletsEn: [
              '**Threats:** Phishing (deceptive links), Ransomware (file locking), DDoS (flooding servers).',
              '**Defenses:** **Firewall** (filters network traffic) & **Anti-Virus** (detects malware).',
            ],
            bulletsAr: [
              '**التهديدات:** التصيّد (`Phishing`)، برامج الفدية (`Ransomware`)، وهجمات حجب الخدمة (`DDoS`).',
              '**الحماية:** الجدار الناري (**Firewall**) ومضادات الفيروسات (**Anti-Virus**).',
            ],
          },
        ],
      },
      {
        titleEn: '4. The 4 Actors in Computing Systems (Lec 1 p. 26) & OS Platforms (Lab 01 p. 14)',
        titleAr: '4. الأدوار البشرية الأربعة (محاضرة 1 ص 26) ومنصات التشغيل (Lab 01)',
        columns: 2,
        cards: [
          {
            badge: 'People',
            color: 'violet',
            titleEn: '4 Computing Roles',
            titleAr: 'الأدوار البشرية الأربعة',
            bulletsEn: [
              '**Software Engineers:** Architect, design, test & maintain complete systems.',
              '**Programmers:** Write, debug & optimize source code.',
              '**System Analysts:** Study requirements & bridge business needs with tech.',
              '**End Users:** People using apps daily (students, doctors, customers).',
            ],
            bulletsAr: [
              '**مهندسو البرمجيات:** تصميم وهيكلة واختبار وصيانة الأنظمة الكاملة.',
              '**المبرمجون:** كتابة الكود وتنقيحه وتحسين أدائه.',
              '**محللو النظم:** دراسة المتطلبات والربط بين احتياجات العمل والتقنية.',
              '**المستخدمون النهائيون:** من يستخدمون التطبيقات في حياتهم اليومية.',
            ],
          },
          {
            badge: 'OS Stack',
            color: 'emerald',
            titleEn: 'Operating Systems for Developers (Lab 01)',
            titleAr: 'أنظمة التشغيل للمطورين (Lab 01 ص 14)',
            bulletsEn: [
              '**Windows 11:** Native support for Code::Blocks, Visual Studio & university labs.',
              '**macOS (Apple Silicon):** UNIX terminal core, great for Clang/GCC & VS Code.',
              '**Linux (Ubuntu / Fedora):** Open-source standard for servers, systems & compilers.',
            ],
            bulletsAr: [
              '**Windows 11:** دعم مباشر لـ Code::Blocks و Visual Studio ومعامل الجامعة.',
              '**macOS:** نواة UNIX ممتازة للطرفية مع Clang و VS Code.',
              '**Linux (Ubuntu / Fedora):** المعيار مفتوح المصدر للسيرفرات وبرمجة الأنظمة.',
            ],
          },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: '2. System Software vs Application Software (Lec 1 p. 24 & Lab 01 p. 13)',
        captionAr: '2. برمجيات النظام ضد البرمجيات التطبيقية (المحاضرة 1 ص 24 و Lab 01)',
        left: {
          badge: 'RUNS FIRST',
          accent: 'indigo',
          titleEn: 'System Software',
          titleAr: 'برمجيات النظام (System Software)',
          subtitleEn: 'Mandatory platform managing hardware',
          subtitleAr: 'إلزامية — تدير الهاردوير وتجهّز البيئة',
          pointsEn: [
            'Runs **first** at boot and continuously in the background.',
            'Includes: **OS** (Windows/macOS/Linux), **Device Drivers**, **Utilities**, **BIOS/UEFI Firmware**, and **Compilers/Translators**.',
            'Dev toolchain: `GCC/Clang/MSVC`, `GDB` debugger, `STL`, Bash/Zsh.',
          ],
          pointsAr: [
            'تعمل **أولًا** عند إقلاع الجهاز وتظل نشطة في الخلفية.',
            'تشمل: **نظام التشغيل**، **التعريفات (Drivers)**، **الأدوات المساعدة**، **`BIOS/UEFI`**، و**المترجمات**.',
            'أدوات التطوير: مترجمات `GCC/Clang/MSVC`، المصحح `GDB`، ومكتبة `STL`.',
          ],
        },
        right: {
          badge: 'ON DEMAND',
          accent: 'emerald',
          titleEn: 'Application Software',
          titleAr: 'البرمجيات التطبيقية (Application Software)',
          subtitleEn: 'Runs on top of the OS for user tasks',
          subtitleAr: 'تعمل فوق نظام التشغيل لخدمة المستخدم',
          pointsEn: [
            'Launched **on demand** by the user for specific goals.',
            'Includes: Productivity suites (Office), Databases & ERP, Browsers, Media & Games, Graphics & Communication apps.',
            'Dev editors/IDEs: `VS Code`, `CLion`, `Code::Blocks`, `Visual Studio`.',
          ],
          pointsAr: [
            'تعمل **عند طلب المستخدم** لأداء مهام محددة.',
            'تشمل: حزم الأوفيس، قواعد البيانات و `ERP`، المتصفحات والألعاب، التصميم، والتواصل.',
            'بيئات كتابة الكود: `VS Code`, `CLion`, `Code::Blocks`, `Visual Studio`.',
          ],
        },
        verdictEn: 'Key Rule: System Software is mandatory for the PC to work; Application Software runs on top of it.',
        verdictAr: 'القاعدة الذهبية: برمجيات النظام إجبارية لعمل الجهاز، أما التطبيقات فتعمل فوقها حسب الحاجة.',
      },
    ],
    keyPointsEn: [
      'CPU hardware units (Lec 1): **ALU + Control Unit + Interface Unit**.',
      'Protocols (`TCP/IP`, `HTTP`, `DNS`) standardize communication between Client and Server.',
    ],
    keyPointsAr: [
      'وحدات المعالج في محاضرة 1: **`ALU` + `Control Unit` + `Interface Unit`**.',
      'البروتوكولات القياسية (`TCP/IP`, `HTTP`, `DNS`) توحّد الاتصال بين العميل والسيرفر.',
    ],
  },
  {
    number: '8.6',
    titleEn: 'From Human Problem to Machine Hardware: The 6-Step Bridge (3 + 5)',
    titleAr: 'من المشكلة البشرية إلى الهاردوير: رحلة الـ 6 خطوات (3 + 5) والكود الوهمي',
    sourceRef: 'Lab 01 (pp. 15–19)',
    summaryEn:
      'Computers have zero intuition—they follow explicit **Algorithms**. Every simple task (like `3 + 5`) descends through 6 layers from human thought down to electrical signals inside CPU logic gates.',
    summaryAr:
      'الكمبيوتر لا يملك حدسًا؛ ينفّذ فقط خطوات صريحة (**خوارزميات**). وأبسط عملية مثل `3 + 5` تمر بـ **6 طبقات متتالية** من فكرة في عقلك حتى البوابات المنطقية والمعالج.',
    cardGrids: [
      {
        titleEn: 'The 3 Mandatory Properties of Any Valid Algorithm (Lab 01 p. 15)',
        titleAr: 'الشروط الثلاثة الإلزامية لأي خوارزمية صحيحة (Lab 01 — ص 15)',
        columns: 3,
        cards: [
          { badge: '01', color: 'cyan', titleEn: 'Well-Defined', titleAr: 'محددة بوضوح (Well-Defined)', bodyEn: 'Every step is crystal-clear with zero ambiguity.', bodyAr: 'كل خطوة واضحة ودقيقة بدون أي غموض.' },
          { badge: '02', color: 'indigo', titleEn: 'Finite', titleAr: 'منتهية (Finite)', bodyEn: 'Must terminate after a finite number of steps `N`.', bodyAr: 'يجب أن تتوقف وتنتهي بعد عدد محدود من الخطوات.' },
          { badge: '03', color: 'emerald', titleEn: 'Effective', titleAr: 'فعّالة (Effective)', bodyEn: 'Produces a correct, reliable output every time.', bodyAr: 'تعطي ناتجًا صحيحًا وموثوقًا في كل مرة.' },
        ],
      },
    ],
    syntaxBoxes: [
      {
        color: 'amber',
        labelEn: 'Lab 01 Live Pseudocode Example: Making Tea (p. 16)',
        labelAr: 'مثال الكود الوهمي (Pseudocode) من Lab 01: عمل كوب شاي',
        syntax: `BEGIN
  Boil water -> Put tea in cup -> Add hot water -> Wait a few minutes
  IF want sugar THEN Add sugar END IF
  Serve
END`,
        noteEn: 'Pseudocode lets you design logic in plain words before worrying about C++ punctuation.',
        noteAr: 'الكود الوهمي يتيح لك ترتيب منطق الحل بكلمات بسيطة قبل القلق من قواعد كتابة C++.',
      },
    ],
    flows: [
      {
        titleEn: 'The 6-Step Journey of `3 + 5` (The Complete Map of CAI115 — Lab 01 p. 18)',
        titleAr: 'رحلة الـ 6 خطوات لعملية `3 + 5` (خريطة منهج CAI115 بالكامل — Lab 01 ص 18)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Problem Solving', titleAr: 'فهم المشكلة', subEn: '"Add two numbers: 3 and 5."', subAr: '"نحتاج لجمع الرقمين 3 و 5."' },
          { badge: '02', color: 'indigo', titleEn: 'Algorithm / Flowchart', titleAr: 'خوارزمية / خريطة', subEn: 'Start → Input → Add → Output → End', subAr: 'بداية ← إدخال ← جمع ← إخراج ← نهاية' },
          { badge: '03', color: 'violet', titleEn: 'C++ Code', titleAr: 'كود C++', subEn: '`int result = 3 + 5;`', subAr: '`int result = 3 + 5;`' },
          { badge: '04', color: 'amber', titleEn: 'Binary Data', titleAr: 'تمثيل ثنائي', subEn: '`3 = 0011`, `5 = 0101`', subAr: '`3 = 0011` و `5 = 0101`' },
          { badge: '05', color: 'emerald', titleEn: 'Logic Gates', titleAr: 'بوابات منطقية', subEn: 'AND, OR, XOR adders → `1000` (8)', subAr: 'بوابات AND و OR و XOR ← `1000`' },
          { badge: '06', color: 'rose', titleEn: 'Architecture', titleAr: 'معمارية الحاسب', subEn: 'Executed in CPU, Registers & RAM', subAr: 'تنفيذ فعلي في CPU والمسجلات والرام' },
        ],
      },
    ],
    keyPointsEn: [
      'Why C++ in CAI115 (Lab 01 p. 19): blends high-level structure with low-level speed & teaches transferable fundamentals.',
      'Memorize the 3 algorithm traits: **Well-Defined**, **Finite**, **Effective**.',
    ],
    keyPointsAr: [
      'لماذا ندرس C++ (Lab 01 ص 19): سريعة جدًا، تمنحك فهمًا عميقًا للذاكرة، وتعلّمك أساسيات مشتركة لكل اللغات.',
      'احفظ خصائص الخوارزمية الثلاثة: **محددة بوضوح**، **منتهية**، **فعّالة**.',
    ],
  },
];

export const CS9_SECTIONS: ModuleSection[] = [
  {
    number: '9.1',
    titleEn: 'CPU Architecture & System Buses',
    titleAr: 'معمارية المعالج (CPU) ونواقل النظام (System Buses)',
    sourceRef: 'Lec 2 (pp. 4–5)',
    summaryEn:
      'The CPU is the brain of the computer, built from **4 internal elements** (`Control Unit`, `ALU`, `Registers`, `Cache`) connected to Memory and I/O by **3 System Buses** (`Data`, `Address`, `Control`).',
    summaryAr:
      'وحدة المعالجة المركزية (`CPU`) هي عقل الحاسب، وتتكون داخليًا من **4 عناصر متكاملة** (`CU`, `ALU`, `Registers`, `Cache`) تتواصل مع الذاكرة والأجهزة عبر **3 نواقل (`Buses`)**.',
    cardGrids: [
      {
        titleEn: 'The 4 Key Processor Components (Matching Lec 2, p. 5)',
        titleAr: 'المكونات الداخلية الأربعة للمعالج (المحاضرة 2 — ص 5)',
        columns: 2,
        cards: [
          {
            badge: 'CU',
            color: 'indigo',
            titleEn: 'Control Unit (CU)',
            titleAr: 'وحدة التحكم (Control Unit)',
            bodyEn: 'Orchestrates every instruction flow—fetches, decodes opcodes, and directs CPU/Memory/I/O. Does NOT perform math.',
            bodyAr: 'بمثابة "المايسترو" — تجلب التعليمات وتفك شفرتها وتوجّه حركة البيانات (ولا تقوم بالحساب بنفسها).',
          },
          {
            badge: 'ALU',
            color: 'cyan',
            titleEn: 'Arithmetic Logic Unit (ALU)',
            titleAr: 'وحدة الحساب والمنطق (ALU)',
            bodyEn: 'The calculation & decision engine: performs all arithmetic (`+`, `-`, `*`, `/`) and logic comparisons (`<`, `==`, `AND`, `OR`).',
            bodyAr: 'محرّك الحسابات والقرارات: تنفّذ كل العمليات الحسابية (`+`, `-`, `*`, `/`) والمقارنات المنطقية.',
          },
          {
            badge: 'Fastest',
            color: 'emerald',
            titleEn: 'Registers',
            titleAr: 'المسجلات (Registers)',
            bodyEn: 'Instant-access tiny memory slots directly inside the CPU—the working scratchpad (e.g. Program Counter `PC`).',
            bodyAr: 'خلايا تخزين فائقة السرعة داخل المعالج تعمل كـ "ورقة مسودة" للعمل الفوري (مثل عداد البرنامج `PC`).',
          },
          {
            badge: 'L1/L2/L3',
            color: 'violet',
            titleEn: 'Cache Memory',
            titleAr: 'الذاكرة المخبئية (Cache)',
            bodyEn: 'On-chip fast memory layers (`L1/L2/L3`) storing frequent data to bridge the huge speed gap between CPU and RAM.',
            bodyAr: 'ذاكرة سريعة على شريحة المعالج (`L1/L2/L3`) تخزّن البيانات المتكررة لسد فجوة السرعة مع الرام.',
          },
        ],
      },
      {
        titleEn: 'The 3 System Buses Connecting CPU ↔ Memory (Lec 2, p. 4)',
        titleAr: 'نواقل النظام الثلاثة بين المعالج والذاكرة (المحاضرة 2 — ص 4)',
        columns: 3,
        cards: [
          {
            badge: '↔ Bidirectional',
            color: 'cyan',
            titleEn: 'Data Bus',
            titleAr: 'ناقل البيانات (Data Bus)',
            bodyEn: 'Moves actual binary data & instructions back and forth between CPU, RAM, and I/O.',
            bodyAr: 'ينقل البيانات الثنائية والتعليمات رايح جاي في الاتجاهين بين المعالج والرام والأجهزة.',
          },
          {
            badge: '→ Unidirectional',
            color: 'emerald',
            titleEn: 'Address Bus',
            titleAr: 'ناقل العناوين (Address Bus)',
            bodyEn: 'Carries memory addresses **out from CPU** to specify *which* RAM cell or device to access.',
            bodyAr: 'يحمل عناوين الذاكرة **من المعالج للخارج** لتحديد *مكان* القراءة أو الكتابة.',
          },
          {
            badge: '↔ Signals',
            color: 'rose',
            titleEn: 'Control Bus',
            titleAr: 'ناقل التحكم (Control Bus)',
            bodyEn: 'Carries command & timing signals (`Read`, `Write`, Clock pulses, Interrupts).',
            bodyAr: 'ينقل إشارات الأوامر والتزامن (`Read`, `Write`, نبضات الساعة، والمقاطعات).',
          },
        ],
      },
    ],
    keyPointsEn: [
      '**CU** coordinates & decodes; **ALU** computes & compares; **Registers** = scratchpad; **Cache** = CPU–RAM speed bridge.',
      '**Data Bus** is bidirectional (↔); **Address Bus** is unidirectional from the CPU (→).',
    ],
    keyPointsAr: [
      '**CU** توجّه وتفك الشفرة؛ **ALU** تحسب وتقارن؛ **Registers** مسودة فورية؛ **Cache** جسر السرعة مع الرام.',
      '**ناقل البيانات** ثنائي الاتجاه (↔)، و**ناقل العناوين** أحادي الاتجاه يخرج من المعالج (→).',
    ],
  },
  {
    number: '9.2',
    titleEn: 'The 4-Step Instruction Cycle & Processor Performance Factors',
    titleAr: 'دورة تنفيذ التعليمات (4 خطوات) وعوامل أداء المعالج',
    sourceRef: 'Lec 2 (pp. 6–8) · Lab 01 (p. 8)',
    summaryEn:
      'Every instruction runs through a repeating 4-step heartbeat (**Fetch → Decode → Execute → Writeback**), and CPU speed depends on **4 hardware factors** (`Clock Speed`, `Cores`, `Threads`, `Cache`) plus Architecture.',
    summaryAr:
      'كل تعليمة في المعالج تمر بدورة متكررة من 4 خطوات (**جلب ← فك تشفير ← تنفيذ ← كتابة**)، وتُقاس قوة المعالج بـ **4 عوامل رئيسية** (`تردد الساعة`، `الأنوية`، `المسارات`، `الكاش`) بالإضافة للمعمارية.',
    flows: [
      {
        titleEn: 'The Fetch–Decode–Execute–Writeback Cycle (Matching Lec 2, pp. 6–7)',
        titleAr: 'دورة تنفيذ التعليمات الأربع (المحاضرة 2 — ص 6–7)',
        nodes: [
          { badge: '1. FETCH', color: 'cyan', titleEn: 'Fetch', titleAr: 'الجلب (Fetch)', subEn: 'CU fetches next instruction from RAM/Cache using **Program Counter (`PC`)**.', subAr: 'جلب التعليمة التالية من الرام/الكاش عبر **عداد البرنامج (`PC`)**.' },
          { badge: '2. DECODE', color: 'rose', titleEn: 'Decode', titleAr: 'فك التشفير (Decode)', subEn: 'CU analyzes opcode & identifies required operation and resources.', subAr: 'وحدة التحكم تحلل كود العملية وتحدد الموارد اللازمة.' },
          { badge: '3. EXECUTE', color: 'emerald', titleEn: 'Execute', titleAr: 'التنفيذ (Execute)', subEn: '**ALU** performs the actual math, logic decision, or data transfer.', subAr: 'وحدة **`ALU`** تنفّذ الحساب أو القرار المنطقي فعليًا.' },
          { badge: '4. WRITEBACK', color: 'amber', titleEn: 'Writeback', titleAr: 'حفظ النتيجة (Writeback)', subEn: 'Saves result back into internal **Registers** or **RAM**.', subAr: 'تُحفظ النتيجة في **المسجلات** أو تُكتب في **RAM**.' },
        ],
      },
    ],
    cardGrids: [
      {
        titleEn: 'The 4 Processor Performance Factors (Matching Lec 2, p. 8 & Lab 01, p. 8)',
        titleAr: 'العوامل الأربعة لأداء المعالج (المحاضرة 2 ص 8 و Lab 01)',
        columns: 2,
        cards: [
          {
            badge: 'GHz',
            color: 'cyan',
            titleEn: '1. Clock Speed / Frequency',
            titleAr: '1. سرعة الساعة (Clock Speed)',
            bodyEn: 'Cycles per second in Gigahertz (`3.5 GHz` = 3.5 billion cycles/sec). Directly drives single-core speed & C++ compilation.',
            bodyAr: 'عدد الدورات في الثانية بالجيجاهرتز (`3.5 GHz` = 3.5 مليار دورة/ثانية) — تسرّع المهام التسلسلية وترجمة الكود.',
          },
          {
            badge: '4–16+ Cores',
            color: 'indigo',
            titleEn: '2. Number of Cores',
            titleAr: '2. عدد الأنوية (Cores)',
            bodyEn: 'Multiple physical processing units on one chip—each core runs tasks independently in true parallel.',
            bodyAr: 'معالجات فعلية مستقلة داخل نفس الشريحة لتوزيع المهام وتنفيذها بالتوازي الحقيقي.',
          },
          {
            badge: '2× SMT',
            color: 'amber',
            titleEn: '3. Threads (Hyper-Threading / SMT)',
            titleAr: '3. المسارات (Threads / SMT)',
            bodyEn: 'Lets each physical core handle **2 logical threads simultaneously**, keeping execution units busy during multitasking.',
            bodyAr: 'تسمح لكل نواة فعلية بمعالجة **مسارين منطقيين معًا** لرفع كفاءة تعدد المهام.',
          },
          {
            badge: 'L1 / L2 / L3',
            color: 'rose',
            titleEn: '4. Cache Size (+ Architecture)',
            titleAr: '4. حجم الكاش (+ المعمارية)',
            bodyEn: 'Larger L1/L2/L3 cache reduces slow RAM trips. Instruction set **Architecture** (`x86-64` vs `ARM`) also governs efficiency.',
            bodyAr: 'كلما كبر الكاش قلّ الرجوع للرام الأبطأ. كما تؤثر **المعمارية** (`x86-64` في Intel/AMD ضد `ARM` في Apple/الهواتف).',
          },
        ],
      },
    ],
    keyPointsEn: [
      'Exact Instruction Cycle order: **Fetch → Decode → Execute → Writeback**.',
      'A `4-core` CPU with Hyper-Threading (SMT) runs **`8 logical threads`** simultaneously.',
    ],
    keyPointsAr: [
      'الترتيب الإلزامي للدورة: **Fetch ← Decode ← Execute ← Writeback**.',
      'معالج `4` أنوية بتقنية SMT / Hyper-Threading يتيح **`8` مسارات منطقية (`Threads`)**.',
    ],
  },
  {
    number: '9.3',
    titleEn: 'Primary Memory: RAM, ROM & Cache',
    titleAr: 'الذاكرة الأساسية (Primary Memory): RAM و ROM و Cache',
    sourceRef: 'Lec 2 (pp. 9–10) · Lab 01 (p. 9)',
    summaryEn:
      'Primary (Main) Memory is directly and rapidly accessed by the CPU—comprising **RAM** (volatile workspace), **ROM** (permanent boot firmware), and on-chip **Cache**.',
    summaryAr:
      'الذاكرة الأساسية (`Primary Memory`) هي الذاكرة السريعة التي يصل إليها المعالج مباشرةً، وتشمل: **RAM** (مساحة العمل المتطايرة)، **ROM** (تعليمات الإقلاع الدائمة)، و**Cache**.',
    cardGrids: [
      {
        titleEn: 'Primary Memory Overview (Matching Lec 2, p. 9)',
        titleAr: 'نظرة سريعة على مكونات الذاكرة الأساسية (المحاضرة 2 — ص 9)',
        columns: 2,
        cards: [
          { badge: 'Main Memory', color: 'cyan', titleEn: 'What Is Primary Memory?', titleAr: 'ما هي الذاكرة الأساسية؟', bodyEn: 'Accessed **directly** and very quickly by the CPU; fast but limited in capacity compared to SSD/HDD.', bodyAr: 'يصل إليها المعالج **مباشرةً** وبسرعة فائقة، لكن سعتها أصغر من التخزين الثانوي.' },
          { badge: 'Volatile', color: 'indigo', titleEn: 'RAM (Random Access Memory)', titleAr: 'ذاكرة RAM (العشوائية)', bodyEn: 'Read-write temporary memory holding the running OS, open apps, and program variables. Erased when power cuts!', bodyAr: 'ذاكرة قراءة وكتابة مؤقتة تحمل نظام التشغيل والبرامج النشطة — وتُمسح فور انقطاع الكهرباء!' },
          { badge: 'Non-Volatile', color: 'emerald', titleEn: 'ROM (Read-Only Memory)', titleAr: 'ذاكرة ROM (القراءة فقط)', bodyEn: 'Permanent memory storing low-level boot firmware (`BIOS / UEFI`). Retains data without electricity.', bodyAr: 'ذاكرة دائمة غير متطايرة تخزّن برمجيات الإقلاع (`BIOS / UEFI`) وتحتفظ ببياناتها بدون كهرباء.' },
          { badge: 'On-Chip', color: 'violet', titleEn: 'Cache Memory (L1 / L2 / L3)', titleAr: 'الذاكرة المخبئية (Cache)', bodyEn: 'Ultra-fast SRAM right on the CPU chip bridging the speed gap between CPU cores and slower RAM.', bodyAr: 'ذاكرة فائقة السرعة على شريحة المعالج لسد فجوة السرعة بين المعالج والرام.' },
        ],
      },
      {
        titleEn: 'Practical RAM Capacity Guide for CS Students (Lab 01, p. 9)',
        titleAr: 'دليل اختيار سعة الرام لطلبة حاسبات (Lab 01 — ص 9)',
        columns: 3,
        cards: [
          { badge: 'Entry', color: 'amber', titleEn: '8 GB RAM', titleAr: '8 جيجابايت رام', bodyEn: 'Basic entry point for light web browsing and text editing.', bodyAr: 'الحد الأدنى للتصفح اليومي والكتابة البسيطة فقط.' },
          { badge: '★ Optimal', color: 'emerald', titleEn: '16 GB RAM', titleAr: '16 جيجابايت رام ★', bodyEn: 'Optimal standard for C++ coding, compilers, IDEs & student VMs.', bodyAr: 'المعيار المثالي للبرمجة وترجمة C++ وبيئات التطوير والـ VMs.' },
          { badge: 'Pro / AI', color: 'violet', titleEn: '32 GB+ RAM', titleAr: '32 جيجابايت+ رام', bodyEn: 'Heavy workloads: multiple VMs, AI training & 3D rendering.', bodyAr: 'للأعمال الثقيلة: تعدد الآلات الافتراضية، تدريب AI، والـ 3D.' },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: 'Detailed Comparison: RAM vs ROM (Official Lec 2, p. 10)',
        captionAr: 'مقارنة وجهاً لوجه: RAM ضد ROM (المحاضرة 2 — ص 10)',
        left: {
          badge: 'VOLATILE',
          accent: 'indigo',
          titleEn: 'RAM (Random Access Memory)',
          titleAr: 'RAM (ذاكرة الوصول العشوائي)',
          pointsEn: [
            '**Nature:** Temporary / Volatile (lost when powered off).',
            '**Operations:** **Read AND Write** continuously.',
            '**Typical Capacity:** High (`8 GB` to `64 GB+`).',
            '**Primary Use:** Running active OS tasks, apps & variables.',
          ],
          pointsAr: [
            '**الطبيعة:** مؤقتة / **متطايرة** (تُفقد عند انقطاع الكهرباء).',
            '**العمليات:** **قراءة وكتابة** باستمرار.',
            '**السعة المعتادة:** كبيرة (`8 GB` إلى `64 GB+`).',
            '**الاستخدام:** تشغيل نظام التشغيل والتطبيقات النشطة.',
          ],
        },
        right: {
          badge: 'NON-VOLATILE',
          accent: 'emerald',
          titleEn: 'ROM (Read-Only Memory)',
          titleAr: 'ROM (ذاكرة القراءة فقط)',
          pointsEn: [
            '**Nature:** Permanent / Non-volatile (survives power-off).',
            '**Operations:** **Read-Only** (rarely flashed).',
            '**Typical Capacity:** Very small (a few **Megabytes `MB`**).',
            '**Primary Use:** Storing system boot instructions (`BIOS/UEFI`).',
          ],
          pointsAr: [
            '**الطبيعة:** دائمة / **غير متطايرة** (تبقى بدون كهرباء).',
            '**العمليات:** **قراءة فقط** بشكل أساسي.',
            '**السعة المعتادة:** صغيرة جدًا (بضعة **ميجابايت `MB`** فقط).',
            '**الاستخدام:** حفظ تعليمات إقلاع الجهاز (`BIOS/UEFI`).',
          ],
        },
      },
    ],
    keyPointsEn: [
      'RAM = Volatile, Read/Write, `8–64 GB+`; ROM = Non-Volatile, Read-Only, few `MB`, holds `BIOS/UEFI`.',
      'Cache (`L1 < L2 < L3` in size, `L1 > L2 > L3` in speed) is faster than RAM.',
    ],
    keyPointsAr: [
      'الـ **RAM** متطايرة + قراءة وكتابة + `8–64 GB+`؛ الـ **ROM** غير متطايرة + قراءة فقط + بضعة `MB` + `BIOS/UEFI`.',
      'الكاش (`L1` الأسرع والأصغر ثم `L2` ثم `L3`) أسرع بكثير من الرام.',
    ],
  },
  {
    number: '9.4',
    titleEn: 'Secondary Storage, Data Flow & 5-Point SSD vs HDD Comparison',
    titleAr: 'التخزين الثانوي، تدفق البيانات، ومقارنة الـ 5 نقاط بين SSD و HDD',
    sourceRef: 'Lec 2 (pp. 11–15)',
    summaryEn:
      'Secondary Storage (`HDD`, `SSD`, `USB`) holds massive permanent data, but the CPU **cannot access it directly**—data MUST move into RAM first!',
    summaryAr:
      'التخزين الثانوي (`HDD`, `SSD`, `USB`) يحفظ ملفاتك بشكل دائم وبسعات ضخمة، لكن **المعالج لا يصل إليه مباشرةً** — لازم البيانات تتنقل إلى الرام (`RAM`) أولًا!',
    cardGrids: [
      {
        titleEn: 'Common Secondary Storage Devices (Matching Lec 2, p. 11)',
        titleAr: 'أنواع وحدات التخزين الثانوي (المحاضرة 2 — ص 11)',
        columns: 3,
        cards: [
          { badge: 'Magnetic', color: 'indigo', titleEn: 'HDD (Hard Disk Drive)', titleAr: 'القرص الميكانيكي (HDD)', bodyEn: 'Spinning magnetic platters + moving head. Lowest cost/GB, massive archiving, slower.', bodyAr: 'أقراص مغناطيسية دوّارة + ذراع متحرك. أرخص سعر/جيجا وسعات ضخمة لكنه بطيء.' },
          { badge: 'NAND Flash', color: 'amber', titleEn: 'SSD (Solid State Drive)', titleAr: 'قرص الحالة الصلبة (SSD)', bodyEn: 'Pure electronic NAND flash with **zero moving parts**. Blazing fast, silent & durable.', bodyAr: 'شرائح NAND Flash إلكترونية **بدون أجزاء متحركة**. سريع جدًا، صامت، ومتين.' },
          { badge: 'Portable', color: 'cyan', titleEn: 'USB Flash Drives', titleAr: 'فلاشات USB', bodyEn: 'Pocket-sized portable flash storage for transferring files between computers.', bodyAr: 'تخزين فلاش محمول لنقل الملفات بسرعة بين الأجهزة بسعات محدودة.' },
        ],
      },
    ],
    flows: [
      {
        titleEn: 'HOW DATA MOVES: Why Primary & Secondary Both Exist (Matching Lec 2, p. 15)',
        titleAr: 'كيف تتحرك البيانات داخل الجهاز (المحاضرة 2 — ص 15)',
        nodes: [
          { badge: 'Secondary', color: 'amber', titleEn: 'Secondary Storage', titleAr: 'التخزين الثانوي', subEn: 'HDD / SSD / USB (permanent, slower)', subAr: 'HDD / SSD / USB (دائم، أبطأ)', edgeLabelEn: 'Data transfer', edgeLabelAr: 'نقل البيانات' },
          { badge: 'Primary', color: 'cyan', titleEn: 'Main Memory (RAM)', titleAr: 'الذاكرة الرئيسية (RAM)', subEn: 'Fast, temporary workspace', subAr: 'مساحة عمل سريعة ومؤقتة', edgeLabelEn: 'Direct access', edgeLabelAr: 'وصول مباشر' },
          { badge: 'Processor', color: 'indigo', titleEn: 'CPU', titleAr: 'المعالج (CPU)', subEn: 'Processes the data', subAr: 'ينفّذ التعليمات والعمليات' },
        ],
        footerNoteEn: 'Key Distinction (Lec 2 p. 11): Primary memory is FAST but TEMPORARY; Secondary storage is PERMANENT but SLOWER.',
        footerNoteAr: 'الفرق الجوهري (محاضرة 2 ص 11): الذاكرة الأساسية سريعة لكن مؤقتة؛ والتخزين الثانوي دائم لكن أبطأ.',
      },
    ],
    comparisons: [
      {
        captionEn: 'Visual Summary: HDD vs SSD (Matching Lec 2, p. 14)',
        captionAr: 'مقارنة بصرية سريعة: HDD ضد SSD (المحاضرة 2 — ص 14)',
        left: {
          badge: 'MECHANICAL',
          accent: 'indigo',
          titleEn: 'Hard Disk Drive (HDD)',
          titleAr: 'القرص الميكانيكي (HDD)',
          pointsEn: [
            'Magnetic spinning platters & moving read/write arm.',
            'Slower speed: **`80 – 160 MB/s`**.',
            'Higher power usage; humming/clicking noise.',
            'Fragile to physical drops and shocks.',
            'Lowest cost per GB (`4 TB`, `8 TB+` archives).',
          ],
          pointsAr: [
            'أقراص مغناطيسية دوّارة وذراع ميكانيكي متحرك.',
            'سرعة بطيئة: **`80 – 160 MB/s`**.',
            'استهلاك طاقة أعلى مع صوت طنين/نقر مسموع.',
            'حسّاس للسقوط والصدمات والاهتزاز.',
            'أرخص سعر للجيجابايت للأرشفة الضخمة (`4 TB / 8 TB+`).',
          ],
        },
        right: {
          badge: 'ELECTRONIC',
          accent: 'amber',
          titleEn: 'Solid State Drive (SSD)',
          titleAr: 'قرص الحالة الصلبة (SSD)',
          pointsEn: [
            'Electronic **NAND Flash** chips — **NO moving parts**.',
            'Blazing fast: SATA **`500–600`** · NVMe Gen3 **`>3,500`** · Gen4 **`>7,000`** · Gen5 up to **`14,000 MB/s`**!',
            'Lower power usage (better battery) & **completely silent**.',
            'Highly durable & resistant to drops/vibration.',
            'Higher cost per GB (best for OS, IDEs & active apps).',
          ],
          pointsAr: [
            'شرائح **NAND Flash** إلكترونية — **بدون أجزاء متحركة**.',
            'سرعة فائقة: SATA **`500–600`** · NVMe Gen3 **`>3,500`** · Gen4 **`>7,000`** · Gen5 حتى **`14,000 MB/s`**!',
            'استهلاك طاقة أقل (بطارية أطول) و**صامت تمامًا**.',
            'مقاوم جدًا للصدمات والاهتزازات (ممتاز للابتوب).',
            'سعر أعلى للجيجابايت (مثالي لنظام التشغيل والبرامج).',
          ],
        },
      },
    ],
    keyPointsEn: [
      'Memorize ALL 5 speed tiers (Lec 2 p. 12): HDD `80–160` < SATA SSD `500–600` < NVMe G3 `>3,500` < G4 `>7,000` < G5 `14,000 MB/s`.',
      'CPU NEVER reads HDD/SSD directly—files MUST load into **RAM** first!',
    ],
    keyPointsAr: [
      'احفظ مستويات السرعة الخمسة: HDD `80–160` < SATA `500–600` < NVMe G3 `>3,500` < G4 `>7,000` < G5 `14,000 MB/s`.',
      'المعالج لا يقرأ من القرص الصلب مباشرةً أبدًا — يجب تحميل الملف إلى **RAM** أولًا!',
    ],
  },
  {
    number: '9.5',
    titleEn: 'The 5-Level Memory Hierarchy Pyramid & 5-Layer PC Hardware',
    titleAr: 'هرم الذاكرة (5 مستويات) وطبقات الهاردوير الـ 5 داخل الكمبيوتر',
    sourceRef: 'Lec 2 (pp. 17–18)',
    summaryEn:
      'Storage forms a 5-level speed-vs-capacity pyramid (**Registers → Cache → RAM/ROM → HDD/SSD → Cloud**), and every desktop PC organizes its physical components into 5 neat layers.',
    summaryAr:
      'تترتّب الذاكرة في هرم من 5 مستويات يوازن بين السرعة والسعة (**Registers ← Cache ← RAM/ROM ← SSD/HDD ← Cloud**)، كما تنقسم المكونات الداخلية للكمبيوتر إلى 5 طبقات واضحة.',
    hierarchy: {
      variant: 'pyramid',
      titleEn: 'Computer Memory Hierarchy Pyramid (Matching Lec 2, p. 17)',
      titleAr: 'هرم الذاكرة في الحاسب (مطابق تمامًا للمحاضرة 2 — ص 17)',
      captionEn: '↑ UP: Faster, Smaller & Pricier  ·  ↓ DOWN: Slower, Larger & Cheaper',
      captionAr: '↑ لأعلى: أسرع وأصغر وأغلى  ·  ↓ لأسفل: أبطأ وأكبر وأرخص',
      levels: [
        { badge: '1', color: 'indigo', titleEn: 'CPU Registers', titleAr: 'مسجلات المعالج (Registers)', tagEn: 'ultra-fast, tiny', tagAr: 'فائقة السرعة، صغيرة جدًا', detailEn: 'Inside the CPU core; holds the active instruction and operands right now.', detailAr: 'داخل نواة المعالج؛ تحفظ البيانات التي يعمل عليها المعالج في هذه اللحظة.' },
        { badge: '2', color: 'cyan', titleEn: 'Cache (L1 / L2 / L3)', titleAr: 'الذاكرة المخبئية (Cache)', tagEn: 'very fast, on-chip', tagAr: 'سريعة جدًا، على الشريحة', detailEn: 'Stores frequently accessed data/instructions to minimize slow RAM visits.', detailAr: 'تخزّن البيانات المتكررة لتقليل الحاجة للرجوع للرام.' },
        { badge: '3', color: 'violet', titleEn: 'Primary Memory (RAM / ROM)', titleAr: 'الذاكرة الأساسية (RAM / ROM)', tagEn: 'fast, moderate', tagAr: 'سريعة، سعة متوسطة', detailEn: 'Main memory directly accessed by the CPU (volatile RAM + boot ROM).', detailAr: 'الذاكرة الرئيسية المتصلة مباشرة بالمعالج (`RAM` المتطايرة + `ROM` الإقلاع).' },
        { badge: '4', color: 'emerald', titleEn: 'Secondary Storage (SSD / HDD)', titleAr: 'التخزين الثانوي (SSD / HDD)', tagEn: 'slower, massive', tagAr: 'أبطأ، سعة ضخمة', detailEn: 'Non-volatile local drives for permanent OS, apps, and files.', detailAr: 'أقراص محلية غير متطايرة للحفظ الدائم للنظام والملفات.' },
        { badge: '5', color: 'amber', titleEn: 'Cloud Storage', titleAr: 'التخزين السحابي (Cloud)', tagEn: 'slowest, vast', tagAr: 'الأبطأ، سعة هائلة', detailEn: 'Remote Internet storage with virtually unlimited capacity & global access.', detailAr: 'تخزين عن بُعد عبر الإنترنت بسعة شبه غير محدودة ووصول من أي مكان.' },
      ],
    },
    cardGrids: [
      {
        titleEn: 'The 5 Internal Hardware Layers of a Desktop PC (Matching Lec 2, p. 18)',
        titleAr: 'الطبقات الـ 5 للهاردوير الداخلي في الكيسة (المحاضرة 2 — ص 18)',
        columns: 3,
        cards: [
          { badge: 'Layer 1', color: 'violet', titleEn: 'Cooling Layer', titleAr: 'طبقة التبريد', bodyEn: 'Top mesh, case fans, liquid radiator & CPU cooler.', bodyAr: 'شبك التهوية، مراوح الكيسة، المبرد المائي/الهوائي للمعالج.' },
          { badge: 'Layer 2', color: 'cyan', titleEn: 'Motherboard Layer', titleAr: 'طبقة اللوحة الأم', bodyEn: 'Motherboard, CPU socket, RAM slots & onboard M.2 SSD.', bodyAr: 'اللوحة الأم، مقبس المعالج، شقوق الرام، ومنفذ M.2 SSD.' },
          { badge: 'Layer 3', color: 'amber', titleEn: 'Graphics Layer', titleAr: 'طبقة الرسوميات', bodyEn: 'Discrete GPU card mounted in high-speed `PCIe` slots.', bodyAr: 'كارت الشاشة المنفصل (`GPU`) المثبت في شقوق `PCIe`.' },
          { badge: 'Layer 4', color: 'emerald', titleEn: 'Storage Layer', titleAr: 'طبقة التخزين', bodyEn: '`3.5"` HDD, `2.5"` SATA SSD & `M.2 NVMe` drives.', bodyAr: 'أقراص `3.5"` HDD و `2.5"` SATA SSD و `M.2 NVMe`.' },
          { badge: 'Layer 5', color: 'rose', titleEn: 'Power Layer', titleAr: 'طبقة الطاقة', bodyEn: 'Power Supply Unit (`PSU`) and regulated DC power cables.', bodyAr: 'مزود الطاقة (`PSU`) وكابلات التغذية لكل القطع.' },
        ],
      },
    ],
    keyPointsEn: [
      'Memorize the pyramid top-to-bottom: **Registers → Cache → RAM/ROM → HDD/SSD → Cloud**.',
      'Golden trade-off: moving **UP** = faster/smaller/pricier; moving **DOWN** = slower/larger/cheaper.',
    ],
    keyPointsAr: [
      'الترتيب من القمة للقاعدة: **Registers ← Cache ← RAM/ROM ← HDD/SSD ← Cloud**.',
      'المعادلة الذهبية: **أعلى** = أسرع وأصغر وأغلى؛ **أسفل** = أبطأ وأكبر وأرخص.',
    ],
  },
  {
    number: '9.6',
    titleEn: 'GPU Deep Dive & CPU vs GPU Architecture',
    titleAr: 'معالج الرسوميات (GPU) والمقارنة الشاملة بين CPU و GPU',
    sourceRef: 'Lec 2 (pp. 19–21) · Lab 01 (p. 11)',
    summaryEn:
      'A **GPU** packs hundreds or thousands of smaller parallel cores built to crunch massive datasets simultaneously—powering 3D graphics, games, video editing, and modern **AI / Machine Learning**.',
    summaryAr:
      'معالج الرسوميات (**`GPU`**) يضم مئات أو آلاف الأنوية الصغيرة المصممة للمعالجة المتوازية الضخمة في وقت واحد — وده سر تفوقه في الجرافيكس 3D والألعاب والمونتاج والذكاء الاصطناعي (`AI/ML`).',
    comparisons: [
      {
        captionEn: 'Two Types of GPUs (Lec 2 p. 19 & Lab 01 p. 11)',
        captionAr: 'نوعا كروت الشاشة: المدمج (`iGPU`) ضد المنفصل (`dGPU`)',
        left: {
          badge: 'iGPU',
          accent: 'cyan',
          titleEn: 'Integrated GPU',
          titleAr: 'كارت شاشة مدمج (iGPU)',
          pointsEn: [
            'Built directly onto the same die/chip as the CPU.',
            'Shares system **`RAM`** and uses less battery power.',
            'Sufficient for everyday use, web browsing, IDEs & introductory C++.',
          ],
          pointsAr: [
            'مدمج داخل نفس شريحة المعالج (`CPU`).',
            'يشارك ذاكرة **`RAM`** الأساسية ويوفّر البطارية.',
            'كافٍ تمامًا للتصفح وبرمجة C++ الأساسية وتشغيل بيئات التطوير.',
          ],
        },
        right: {
          badge: 'dGPU',
          accent: 'emerald',
          titleEn: 'Discrete GPU',
          titleAr: 'كارت شاشة منفصل (dGPU)',
          pointsEn: [
            'Standalone expansion card (e.g., NVIDIA / AMD via `PCIe`).',
            'Has its own high-speed dedicated **`VRAM`** & cooling fans.',
            'Essential for heavy gaming, 3D rendering, CUDA & AI training.',
          ],
          pointsAr: [
            'كارت مستقل منفصل (مثل NVIDIA أو AMD عبر `PCIe`).',
            'يمتلك ذاكرة **`VRAM` مخصصة** فائقة السرعة ونظام تبريد مستقل.',
            'ضروري للألعاب الثقيلة، التصميم 3D، برمجة CUDA، وتدريب الذكاء الاصطناعي.',
          ],
        },
      },
      {
        captionEn: 'Side-by-Side Architecture: CPU vs GPU (Matching Lec 2, pp. 20–21)',
        captionAr: 'المقارنة المعمارية الكاملة: CPU ضد GPU (المحاضرة 2 — ص 20–21)',
        left: {
          badge: 'THE BRAIN',
          accent: 'indigo',
          titleEn: 'CPU (Central Processing Unit)',
          titleAr: 'المعالج المركزي (CPU)',
          pointsEn: [
            '**Core Count:** Few powerful cores (`4 – 24+`).',
            '**Style:** **Sequential processing** — **low latency** per task.',
            '**Focus:** OS management, general computing, logic & control flow.',
            '**Strength:** Complex, unpredictable, branching instructions.',
          ],
          pointsAr: [
            '**عدد الأنوية:** أنوية قليلة لكن قوية جدًا (`4 – 24+`).',
            '**الأسلوب:** **معالجة تسلسلية (`Sequential`)** — أقل زمن استجابة (`Low Latency`).',
            '**التركيز:** إدارة نظام التشغيل والمنطق والتحكم العام.',
            '**نقطة القوة:** التعليمات المعقدة والمتفرعة وغير المتوقعة.',
          ],
        },
        right: {
          badge: 'PARALLEL ENGINE',
          accent: 'amber',
          titleEn: 'GPU (Graphics Processing Unit)',
          titleAr: 'معالج الرسوميات (GPU)',
          pointsEn: [
            '**Core Count:** Hundreds to **thousands** of smaller cores.',
            '**Style:** **Parallel processing** — **high throughput** for mass data.',
            '**Focus:** 3D graphics, video editing, data science, AI/ML & mining.',
            '**Strength:** Repeating the same math across massive datasets at once.',
          ],
          pointsAr: [
            '**عدد الأنوية:** مئات إلى **آلاف** الأنوية الصغيرة.',
            '**الأسلوب:** **معالجة متوازية (`Parallel`)** — أعلى إنتاجية (`High Throughput`).',
            '**التركيز:** رسوميات 3D، مونتاج الفيديو، علم البيانات، والـ AI/ML.',
            '**نقطة القوة:** تكرار نفس العملية الحسابية على ملايين البيانات لحظيًا.',
          ],
        },
        verdictEn: 'How They Work Together (Lec 2 p. 21): CPU = Project Manager running app logic → offloads massive parallel math to the GPU!',
        verdictAr: 'كيف يعملان معًا (محاضرة 2 ص 21): الـ CPU هو مدير المشروع ← يبعث الحسابات المتوازية الضخمة للـ GPU لينفّذها دفعة واحدة!',
      },
    ],
    analogy: {
      titleEn: 'Official Lec 2 Analogy: Master Chef (CPU) vs Army of 1,000 Line Cooks (GPU)',
      titleAr: 'تشبيه المحاضرة الرسمي: الشيف الماهر (CPU) ضد جيش من 1,000 طباخ (GPU)',
      textEn:
        'A **CPU** is a **Master Chef** who cooks complex, multi-course meals quickly one after another (low latency). A **GPU** is an **Army of 1,000 Line Cooks** chopping 10,000 vegetables at the exact same second (massive parallel throughput)!',
      textAr:
        'المعالج **CPU** مثل **شيف محترف** يطبخ وصفات معقدة ومتنوعة بسرعة ودقة خطوة بخطوة. أما الـ **GPU** فمثل **جيش من 1,000 مساعد طباخ** يقطّعون 10,000 خضار في نفس الثانية معًا!',
    },
    keyPointsEn: [
      'GPU originally accelerated **frame-buffer image rendering**, now powers **AI/ML** via parallel cores.',
      'CPU = low latency / sequential; GPU = high throughput / parallel.',
    ],
    keyPointsAr: [
      'الـ GPU صُمّم أصلًا لتسريع مخزن الإطارات (`Frame Buffer`) وأصبح اليوم محرّك **الذكاء الاصطناعي (`AI/ML`)**.',
      'الـ CPU للسرعة التسلسلية (`Low Latency`)، والـ GPU للإنتاجية المتوازية (`High Throughput`).',
    ],
  },
];

export const CS10_SECTIONS: ModuleSection[] = [
  {
    number: '10.1',
    titleEn: 'Bits, Bytes & Data Storage Units (Base 1024)',
    titleAr: 'البت والبايت وسلّم وحدات قياس البيانات (أساس 1024)',
    sourceRef: 'Lec 2 (p. 16) · Lec 3 (p. 49)',
    summaryEn:
      'Computers store everything using transistor switches (`0` = OFF, `1` = ON). Eight bits form **1 Byte** (one ASCII character like `\'A\' = 01000001`), and every larger unit multiplies by **`1,024` (`2¹⁰`)**.',
    summaryAr:
      'يخزّن الكمبيوتر كل شيء بمفاتيح ثنائية (`0` مغلق و `1` مفتوح). كل 8 بتات تصنع **بايت واحد** (يكفي لحرف ASCII مثل `\'A\' = 01000001`)، وكل وحدة أكبر تتضاعف في **`1,024` (`2¹⁰`)**.',
    hierarchy: {
      variant: 'ladder',
      titleEn: 'Ascending Data Storage Units Ladder (Matching Lec 2, p. 16 & Lec 3, p. 49)',
      titleAr: 'سلّم وحدات قياس التخزين التصاعدي (مطابق للمحاضرة 2 ص 16 و 3 ص 49)',
      captionEn: 'Conversion Rule: Going UP (smaller → larger) = DIVIDE by 1,024 (or ÷ 8 for bits → Bytes)  |  Going DOWN = MULTIPLY!',
      captionAr: 'قاعدة التحويل: من أصغر لأكبر = **اقسم** على `1,024` (وعلى `8` من Bit إلى Byte)  |  من أكبر لأصغر = **اضرب**!',
      levels: [
        { badge: 'Bit', color: 'cyan', titleEn: 'Bit (`b`)', titleAr: 'البت (`b`)', tagEn: '0 or 1', tagAr: '0 أو 1', detailEn: 'Smallest unit of data.', detailAr: 'أصغر وحدة بيانات.' },
        { badge: 'Byte', color: 'indigo', titleEn: 'Byte (`B`)', titleAr: 'البايت (`B`)', tagEn: '8 bits', tagAr: '8 bits', detailEn: '1 ASCII char (`\'A\' = 65`).', detailAr: 'حرف واحد (`\'A\' = 65`).' },
        { badge: 'KB', color: 'violet', titleEn: 'Kilobyte', titleAr: 'كيلوبايت', tagEn: '1,024 B', tagAr: '1,024 B', detailEn: 'Short text file.', detailAr: 'ملف نصي قصير.' },
        { badge: 'MB', color: 'emerald', titleEn: 'Megabyte', titleAr: 'ميجابايت', tagEn: '1,024 KB', tagAr: '1,024 KB', detailEn: 'Small image or audio.', detailAr: 'صورة أو ملف صوتي.' },
        { badge: 'GB', color: 'amber', titleEn: 'Gigabyte', titleAr: 'جيجابايت', tagEn: '1,024 MB', tagAr: '1,024 MB', detailEn: 'HD movie or large app.', detailAr: 'فيلم أو برنامج ضخم.' },
        { badge: 'TB', color: 'rose', titleEn: 'Terabyte', titleAr: 'تيرابايت', tagEn: '1,024 GB', tagAr: '1,024 GB', detailEn: 'Archives & media drives.', detailAr: 'أرشيفات وأقراص ضخمة.' },
      ],
    },
    keyPointsEn: [
      'Lowercase `b` = **bits**, uppercase `B` = **Bytes** (`1 B = 8 b`).',
      'Powers of 2 shortcut: `1 KB = 2¹⁰ B`, `1 MB = 2²⁰ B`, `1 GB = 2³⁰ B`, `1 TB = 2⁴⁰ B`.',
    ],
    keyPointsAr: [
      'انتبه لحالة الحرف: `b` صغير = **Bit**، و `B` كبير = **Byte** (`1 B = 8 b`).',
      'اختصار قوى 2: `1 KB = 2¹⁰ B`، `1 MB = 2²⁰ B`، `1 GB = 2³⁰ B`، `1 TB = 2⁴⁰ B`.',
    ],
  },
  {
    number: '10.2',
    titleEn: 'How Does a Computer Understand a Keyboard Character? (4 Steps)',
    titleAr: 'كيف يفهم الكمبيوتر الحرف الذي تضغطه على الكيبورد؟ (4 خطوات)',
    sourceRef: 'Lec 3 (p. 8)',
    summaryEn:
      'Pressing a key does NOT send the letter directly—it triggers a 4-stage hardware-to-OS pipeline turning a physical electrical switch closure into an ASCII or Unicode binary code.',
    summaryAr:
      'الضغط على مفتاح في الكيبورد لا يبعث الحرف مباشرةً؛ بل يمر بمسار دقيق من **4 خطوات** يحوّل إغلاق دائرة كهربائية بسيطة إلى شفرة ثنائية قياسية (`ASCII` أو `Unicode`).',
    flows: [
      {
        titleEn: 'The 4-Step Keyboard-to-Screen Pipeline (Official Lec 3, p. 8)',
        titleAr: 'مسار الـ 4 خطوات من ضغطة المفتاح إلى الشاشة (المحاضرة 3 — ص 8)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Circuit Closure', titleAr: 'إغلاق الدائرة', subEn: 'Key connects a specific row & column in the keyboard grid matrix → electrical signal.', subAr: 'يصل المفتاح صفًا بعمود داخل مصفوفة الكيبورد فتتولد إشارة كهربائية.' },
          { badge: '02', color: 'indigo', titleEn: 'Scan Code', titleAr: 'توليد Scan Code', subEn: 'Built-in microcontroller detects the position & generates a unique hardware scan code.', subAr: 'المتحكم الدقيق داخل الكيبورد يحوّل الموقع إلى كود مسح فريد (`Scan Code`).' },
          { badge: '03', color: 'amber', titleEn: 'Transmission', titleAr: 'إرسال الإشارة', subEn: 'Scan code travels to the PC via **USB cable** or **wireless** (Bluetooth).', subAr: 'يُرسل كود المسح للكمبيوتر عبر كابل **USB** أو لاسلكيًا (**Bluetooth**).' },
          { badge: '04', color: 'emerald', titleEn: 'OS Translation', titleAr: 'ترجمة نظام التشغيل', subEn: 'OS maps scan code to **ASCII** or **Unicode** binary → displays character on screen.', subAr: 'يترجم نظام التشغيل الكود إلى **ASCII** أو **Unicode** فيظهر الحرف على الشاشة.' },
        ],
      },
    ],
    keyPointsEn: [
      'Exact 4-step order: **Circuit Closure → Scan Code Generation → Signal Transmission → OS Character Translation**.',
      'Because the **OS** translates scan codes, one physical keyboard can type English, Arabic, or any layout!',
    ],
    keyPointsAr: [
      'الترتيب الرسمي (محاضرة 3 ص 8): **إغلاق الدائرة ← توليد Scan Code ← الإرسال ← ترجمة نظام التشغيل**.',
      'لأن نظام التشغيل هو من يترجم الـ Scan Code، نفس الكيبورد يكتب عربي وإنجليزي بمجرد تغيير اللغة!',
    ],
  },
  {
    number: '10.3',
    titleEn: 'Character Encoding: ASCII vs Unicode (UTF-8) & Hex RGB Colors',
    titleAr: 'ترميز الحروف: ASCII ضد Unicode (UTF-8) وألوان الـ Hex',
    sourceRef: 'Lec 3 (pp. 9–10)',
    summaryEn:
      'Encoding standards map every text symbol to a unique binary number. **ASCII** uses 7 bits (`128` English chars), while **Unicode** (`UTF-8/16/32`) supports over **1.4 million** characters worldwide.',
    summaryAr:
      'معايير الترميز تعطي كل حرف رقمًا ثنائيًا فريدًا: **ASCII** يغطي `128` حرفًا إنجليزيًا في 7 بتات، بينما **Unicode** (`UTF-8/16/32`) يدعم أكثر من **1.4 مليون** رمز لكل لغات العالم والإيموجي.',
    comparisons: [
      {
        captionEn: 'ASCII vs Unicode Side-by-Side (Official Lec 3, p. 9)',
        captionAr: 'مقارنة رسمية: ASCII ضد Unicode (المحاضرة 3 — ص 9)',
        left: {
          badge: '7-BIT',
          accent: 'cyan',
          titleEn: 'ASCII',
          titleAr: 'معيار ASCII',
          pointsEn: [
            '**Scope:** English letters, digits `0–9`, basic punctuation.',
            '**Size:** **7 bits** (stored in 1 byte) → `128` chars (`256` Extended ASCII).',
            '**Compatibility:** Exact first 128-character subset of UTF-8.',
          ],
          pointsAr: [
            '**النطاق:** الحروف الإنجليزية والأرقام وعلامات الترقيم الأساسية فقط.',
            '**الحجم:** **7 بتات** (في 1 بايت) ← `128` رمزًا (`256` في Extended).',
            '**التوافق:** يشكّل أول 128 رمزًا متطابقًا داخل UTF-8.',
          ],
        },
        right: {
          badge: 'UNIVERSAL',
          accent: 'emerald',
          titleEn: 'Unicode (UTF-8 / 16 / 32)',
          titleAr: 'معيار Unicode (العالمي)',
          pointsEn: [
            '**Scope:** Virtually ALL world languages (Arabic, Chinese...) & emojis.',
            '**Size:** Variable `8 – 32` bits → **over 1.4 million** characters.',
            '**Web Standard:** `UTF-8` uses 1 byte for English & expands cleanly when needed.',
          ],
          pointsAr: [
            '**النطاق:** كل لغات العالم تقريبًا (بما فيها العربية) والرموز والإيموجي.',
            '**الحجم:** متغير الطول (`8 – 32` بت) ← **أكثر من 1.4 مليون** رمز.',
            '**معيار الويب:** `UTF-8` يأخذ 1 بايت للإنجليزي ويتوسّع تلقائيًا لباقي اللغات.',
          ],
        },
      },
    ],
    tables: [
      {
        captionEn: 'Official 6-Character ASCII Reference Table Across All 4 Bases (Lec 3, p. 10)',
        captionAr: 'جدول الـ 6 رموز الرسمية في ASCII بالأنظمة الأربعة (المحاضرة 3 — ص 10)',
        headersEn: ['Character', 'Decimal', 'Binary (8-bit)', 'Hexadecimal', 'Octal'],
        headersAr: ['الحرف', 'العشري', 'الثنائي (8-bit)', 'السداسي عشر', 'الثماني'],
        monoCols: [0, 1, 2, 3, 4],
        rowsEn: [
          ['#', '35', '00100011', '23', '43'],
          ['&', '38', '00100110', '26', '46'],
          ['A', '65', '01000001', '41', '101'],
          ['B', '66', '01000010', '42', '102'],
          ['a', '97', '01100001', '61', '141'],
          ['b', '98', '01100010', '62', '142'],
        ],
        rowsAr: [
          ['#', '35', '00100011', '23', '43'],
          ['&', '38', '00100110', '26', '46'],
          ['A', '65', '01000001', '41', '101'],
          ['B', '66', '01000010', '42', '102'],
          ['a', '97', '01100001', '61', '141'],
          ['b', '98', '01100010', '62', '142'],
        ],
      },
    ],
    cardGrids: [
      {
        columns: 2,
        cards: [
          {
            badge: 'EXAM RULE',
            color: 'amber',
            titleEn: 'Uppercase < Lowercase in ASCII!',
            titleAr: 'الكبير أصغر من الصغير في ASCII!',
            bodyEn: '`\'0\'` = `48` · `\'A\'` = `65` (`A–Z`: `65–90`) · `\'a\'` = `97` (`a–z`: `97–122`). Difference is always **`32`**, so `\'A\' < \'a\'` is `true`!',
            bodyAr: '`\'0\'` = `48` · `\'A\'` = `65` (`65–90`) · `\'a\'` = `97` (`97–122`). الفرق دائمًا **`32`**، لذا `\'A\' < \'a\'` صحيحة (`true`)!',
          },
          {
            badge: '#RRGGBB',
            color: 'violet',
            titleEn: 'Digital Images & Hex RGB Colors',
            titleAr: 'الصور الرقمية وألوان Hex RGB',
            bodyEn: '24-bit True Color uses 3 bytes per pixel (`00–FF` = `0–255` each): `#FF0000` Red, `#00FF00` Green, `#0000FF` Blue, `#000000` Black, `#FFFFFF` White.',
            bodyAr: 'نظام 24-bit يستخدم 3 بايت لكل بكسل (`00–FF` = `0–255`): `#FF0000` أحمر، `#00FF00` أخضر، `#000000` أسود، `#FFFFFF` أبيض.',
          },
        ],
      },
    ],
    keyPointsEn: [
      'Standard ASCII = `7 bits` (`0..127`); Arabic & emojis require **Unicode (`UTF-8` / `UTF-16`)**.',
      'Uppercase letters (`A=65`) have **smaller** ASCII codes than lowercase (`a=97`) by `32`.',
    ],
    keyPointsAr: [
      'معيار ASCII القياسي `7 bits` (`0..127`) فقط؛ والعربية والإيموجي تحتاج **Unicode (`UTF-8` / `UTF-16`)**.',
      'الحروف الكبيرة (`A=65`) كودها **أصغر** من الصغيرة (`a=97`) بفارق ثابت `32`.',
    ],
  },
  {
    number: '10.4',
    titleEn: 'Binary-Coded Decimal (BCD) & BCD Addition (+0110 Rule)',
    titleAr: 'الترميز العشري المشفّر ثنائيًا (BCD) وقاعدة التصحيح (+0110)',
    sourceRef: 'Lec 3 (pp. 30, 43–45)',
    summaryEn:
      '**BCD** encodes each decimal digit (`0–9`) independently as its own 4-bit nibble—preventing binary rounding errors in finance/calculators, with a **`+0110` (`+6`) correction** whenever a nibble sum exceeds `9`.',
    summaryAr:
      'ترميز **BCD** يشفّر كل رقم عشري (`0–9`) لوحده في 4 بتات — لمنع أخطاء التقريب العشرية في البنوك والآلات الحاسبة، مع قاعدة تصحيح **`+0110` (`+6`)** لو مجموع أي 4 بتات زاد عن `9`.',
    comparisons: [
      {
        captionEn: 'Pure Binary vs BCD (Lec 3 pp. 30, 43 — Classic Exam Trap!)',
        captionAr: 'الثنائي الصرف ضد BCD (محاضرة 3 ص 30، 43 — فخ امتحان شهير!)',
        left: {
          badge: 'PURE BINARY',
          accent: 'indigo',
          titleEn: 'Straight Binary',
          titleAr: 'الثنائي الصرف',
          pointsEn: [
            '`(97)₁₀` = **`1100001₂`** (7 bits total — compact!).',
            'Fractions like `33.34` or `0.1` repeat forever → rounding error.',
            'Fastest & smallest storage for general CPU math.',
          ],
          pointsAr: [
            'الرقم `(97)₁₀` = **`1100001₂`** (7 بتات فقط — موفّر للمساحة).',
            'بعض الكسور مثل `33.34` و `0.1` لا تنتهي بالثنائي ← خطأ تقريب.',
            'الأصغر والأسرع للحسابات العامة في المعالج.',
          ],
        },
        right: {
          badge: 'BCD (8421)',
          accent: 'emerald',
          titleEn: 'Binary-Coded Decimal (BCD)',
          titleAr: 'العشري المشفّر ثنائيًا (BCD)',
          pointsEn: [
            '`(97)₁₀` → `9 (1001)` & `7 (0111)` = **`1001 0111`** (8 bits!).',
            '`33.34` = **`0011 0011 . 0011 0100`** (ZERO rounding error!).',
            'Codes `1010..1111` (`10–15`) are **INVALID**; uses more bits.',
          ],
          pointsAr: [
            'الرقم `(97)₁₀` ← `9 (1001)` و `7 (0111)` = **`1001 0111`** (8 بتات!).',
            '`33.34` = **`0011 0011 . 0011 0100`** (بدون أي خطأ تقريب!).',
            'الأكواد `1010..1111` (`10–15`) **ممنوعة**؛ ويستهلك مساحة أكبر.',
          ],
        },
        verdictEn: 'Why +0110 (+6)? Base 16 − Base 10 = 6! Adding 0110 skips the 6 forbidden nibble codes and carries into the next decimal digit.',
        verdictAr: 'لماذا نجمع `0110` (+6)؟ لأن `16 - 10 = 6` — جمع `0110` يتخطى الأكواد الـ 6 الممنوعة ويرحّل Carry للخانة التالية!',
      },
    ],
    steps: [
      {
        badge: 'Step 1',
        titleEn: 'Encode `$0.37 + $0.94` (Lec 3 p. 44)',
        titleAr: '1. تشفير `$0.37 + $0.94` بـ BCD',
        detailEn: '`0.37` = `0000 . 0011 0111` and `0.94` = `0000 . 1001 0100`.',
        detailAr: '`0.37` = `0000 . 0011 0111` و `0.94` = `0000 . 1001 0100`.',
      },
      {
        badge: 'Step 2',
        titleEn: 'Hundredths (`7 + 4 = 11 > 9!`)',
        titleAr: '2. أجزاء المائة (`7 + 4 = 11 > 9!`)',
        detailEn: '`0111 + 0100 = 1011` (invalid) → add `0110` → `1 0001` → write **`0001` (`1`)**, carry `1`.',
        detailAr: '`0111 + 0100 = 1011` (غير صالح) ← اجمع `0110` ← `1 0001` ← اكتب **`0001` (`1`)** ورحّل `1`.',
      },
      {
        badge: 'Step 3',
        titleEn: 'Tenths (`3 + 9 + 1 = 13 > 9!`)',
        titleAr: '3. أجزاء العشرة (`3 + 9 + 1 = 13 > 9!`)',
        detailEn: '`0011 + 1001 + 0001 = 1101` (invalid) → add `0110` → `1 0011` → write **`0011` (`3`)**, carry `1`.',
        detailAr: '`0011 + 1001 + 0001 = 1101` (غير صالح) ← اجمع `0110` ← `1 0011` ← اكتب **`0011` (`3`)** ورحّل `1`.',
      },
      {
        badge: 'Step 4',
        titleEn: 'Units (`0 + 0 + 1 = 1 ≤ 9 ✓`)',
        titleAr: '4. الآحاد (`0 + 0 + 1 = 1 ≤ 9 ✓`)',
        detailEn: '`0000 + 0000 + 0001 = 0001` → Final BCD: `0001 . 0011 0001` = **`$1.31`** ✓.',
        detailAr: '`0000 + 0000 + 0001 = 0001` ← الناتج: `0001 . 0011 0001` = **`$1.31`** ✓.',
      },
    ],
    keyPointsEn: [
      'Used in **calculators, digital clocks, and banking** where decimal accuracy beats storage savings.',
      'Whenever any BCD nibble > `9` (or generates a carry), add **`0110` (`6`)**!',
    ],
    keyPointsAr: [
      'يُستخدم BCD في **الآلات الحاسبة والساعات الرقمية والبنوك** لدقته التامة.',
      'القاعدة الذهبية: لو مجموع أي 4 بتات > `9` (أو خرج منها Carry) نجمع **`0110` (`6`)**!',
    ],
  },
  {
    number: '10.5',
    titleEn: 'Binary Real Numbers & Floating-Point (Mantissa × 2^E)',
    titleAr: 'الأعداد الحقيقية الثنائية وتمثيل الفاصلة العائمة (`Mantissa × 2^E`)',
    sourceRef: 'Lec 3 (pp. 42, 46–48)',
    summaryEn:
      'Floating-point notation stores real numbers compactly as **`N = m × 2^E`**, splitting bits into a **Mantissa** (significant digits) and a binary **Exponent** (shift count).',
    summaryAr:
      'يمثّل الحاسب الأعداد الحقيقية باختصار بصيغة **`N = m × 2^E`** بتقسيم البتات إلى **Mantissa** (الأرقام المعنوية) و**Exponent** (الأس الثنائي لمقدار الإزاحة).',
    cardGrids: [
      {
        titleEn: 'Fixed-Point Binary Fractions Review (Official Lec 3, p. 42)',
        titleAr: 'مراجعة الكسور الثنائية بالفاصلة الثابتة (المحاضرة 3 — ص 42)',
        columns: 2,
        cards: [
          {
            badge: 'Bin → Real',
            color: 'cyan',
            titleEn: '`(0010.1101)₂` → Decimal',
            titleAr: 'تحويل `(0010.1101)₂` إلى عشري',
            bodyEn: '`2¹ + 2⁻¹ + 2⁻² + 2⁻⁴ = 2 + 0.5 + 0.25 + 0.0625` = **`(2.8125)₁₀`**.',
            bodyAr: '`2¹ + 2⁻¹ + 2⁻² + 2⁻⁴ = 2 + 0.5 + 0.25 + 0.0625` = **`(2.8125)₁₀`**.',
          },
          {
            badge: 'Real → Bin',
            color: 'indigo',
            titleEn: '`(2.8125)₁₀` → Binary',
            titleAr: 'تحويل `(2.8125)₁₀` إلى ثنائي',
            bodyEn: 'Int `2 = 010`; Fraction `×2`: `.8125→1`, `.625→1`, `.25→0`, `.5→1` ⇒ **`(010.1101)₂`**.',
            bodyAr: 'الصحيح `2 = 010`؛ الكسر بالضرب ×2: `.8125→1`, `.625→1`, `.25→0`, `.5→1` ⇒ **`(010.1101)₂`**.',
          },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: 'Denary Scientific Notation vs Binary Floating-Point (Lec 3, p. 46)',
        captionAr: 'الصيغة العلمية العشرية ضد الفاصلة العائمة الثنائية (المحاضرة 3 — ص 46)',
        left: {
          badge: 'BASE 10',
          accent: 'amber',
          titleEn: 'Denary Scientific Form',
          titleAr: 'الصيغة العلمية العشرية',
          pointsEn: [
            'General Form: **`N = m × 10^E`**.',
            'Units digit is `0..9`; multiplied by a power of `10`.',
            'Example: `11.25 = 1.125 × 10¹`.',
          ],
          pointsAr: [
            'الصيغة العامة: **`N = m × 10^E`**.',
            'خانة الآحاد `0..9` ومضروبة في قوى `10`.',
            'مثال: `11.25 = 1.125 × 10¹`.',
          ],
        },
        right: {
          badge: 'BASE 2',
          accent: 'cyan',
          titleEn: 'Binary Floating-Point Form',
          titleAr: 'الفاصلة العائمة الثنائية',
          pointsEn: [
            'General Form: **`N = m × 2^E`**.',
            'Bits split into **Mantissa** (precision) & **Exponent** (binary shift).',
            'Example: `1101.101₂ = 1.101101 × 2^(011)`.',
          ],
          pointsAr: [
            'الصيغة العامة: **`N = m × 2^E`**.',
            'البتات مقسّمة إلى **Mantissa** (الدقة) و**Exponent** (الإزاحة بالثنائي).',
            'مثال: `1101.101₂ = 1.101101 × 2^(011)`.',
          ],
        },
      },
    ],
    flows: [
      {
        titleEn: '5-Step Mantissa–Exponent Conversion on `1101.101` (Official Lec 3, p. 47)',
        titleAr: 'خطوات التحويل الـ 5 إلى Mantissa–Exponent على `1101.101` (المحاضرة 3 — ص 47)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Start Binary', titleAr: 'ابدأ بالثنائي', subEn: '`1101.101`', subAr: '`1101.101`' },
          { badge: '02', color: 'indigo', titleEn: 'Normalize', titleAr: 'الفاصلة بعد 1st bit', subEn: 'Mantissa = `1.101101`', subAr: 'الـ Mantissa = `1.101101`' },
          { badge: '03', color: 'amber', titleEn: 'Count Shift', titleAr: 'عدّ الإزاحة', subEn: 'Moved **`3`** places left', subAr: 'تحركت **`3`** خانات يسارًا' },
          { badge: '04', color: 'violet', titleEn: 'Binary Exp', titleAr: 'حوّل الأس لثنائي', subEn: '`3` → **`011₂`**', subAr: '`3` ← **`011₂`**' },
          { badge: '05', color: 'emerald', titleEn: 'Final Form', titleAr: 'الصيغة النهائية', subEn: '**`1.101101 × 2^(011)`**', subAr: '**`1.101101 × 2^(011)`**' },
        ],
      },
    ],
    keyPointsEn: [
      '**Mantissa** controls precision (digits); **Exponent** controls scale (range).',
      'Memorize Lec 3\'s exact trace: `1101.101 → 1.101101 × 2^(011)`.',
    ],
    keyPointsAr: [
      '**Mantissa** تحدد الدقة والأرقام، و**Exponent** يحدد المدى ومقدار الإزاحة.',
      'احفظ مثال المحاضرة 3: `1101.101 → 1.101101 × 2^(011)`.',
    ],
  },
];
