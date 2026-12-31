import type { ModuleSection } from '../../types/course';

/**
 * Full textbook-grade bilingual Study Notes for Track 2 · CS Modules 8, 9, and 10.
 * Preserves 100% of official CAI115 Lectures (Lec 1, Lec 2, Lec 3) and Labs (Lab 00/01),
 * keeping ONLY Computer History & Pioneers concise per user instructions.
 */

export const CS8_SECTIONS: ModuleSection[] = [
  {
    number: '8.1',
    titleEn: 'What Is Computer Science? The 12 Core Areas & Course Structure',
    titleAr: 'ما هي علوم الحاسب؟ المجالات الـ 12 الأساسية ونظام المادة',
    sourceRef: 'Lec 1 (pp. 5–10) · Lab 00/01',
    summaryEn:
      'Computer Science (CS) is the systematic study of computation, information, and automation—combining mathematical theory (algorithms and data structures) with practical engineering (software, hardware, networks, and AI) to solve real-world problems.',
    summaryAr:
      'علوم الحاسب (Computer Science) هي الدراسة المنهجية للحوسبة والمعلومات والأتمتة، وبتجمع بين الأساس الرياضي (الخوارزميات وهياكل البيانات) والتطبيق الهندسي (البرمجيات، الهاردوير، الشبكات، والذكاء الاصطناعي) لحل المشكلات الواقعية.',
    paragraphsEn: [
      'A common misconception among new students is that Computer Science is only about "writing code" or "fixing PCs." In reality, programming is just one tool inside a massive discipline spanning **12 major areas**, from designing microprocessors (Computer Architecture) to training intelligent models (AI & Machine Learning) and protecting infrastructure (Cybersecurity).',
      'CAI115 (Introduction to Computer Sciences) is your foundational 3-credit-hour gateway course (2 hours lecture + 2 hours practical lab weekly). Its mission is to bridge physical hardware decisions, binary data representation, Boolean logic, algorithmic thinking, and structured C++ programming so every future course in FCAI builds on rock-solid fundamentals.',
    ],
    paragraphsAr: [
      'من أكثر المفاهيم الغلط عند الطلبة الجدد إن علوم الحاسب معناها "كتابة كود بس" أو "صيانة كمبيوتر". الحقيقة إن البرمجة مجرد أداة واحدة داخل علم ضخم بيضم **12 مجال أساسي**، بدايةً من تصميم المعالجات (معمارية الحاسب) لحد تدريب نماذج الذكاء الاصطناعي وتأمين الشبكات والأنظمة.',
      'مادة **CAI115** (مقدمة في علوم الحاسب — 3 ساعات معتمدة: ساعتين محاضرة + ساعتين معمل أسبوعيًا) هي حجر الأساس في كلية الحاسبات والذكاء الاصطناعي؛ هدفها تربطلك الصورة كاملة: إزاي الهاردوير شغال، إزاي البيانات بتتمثل في `0` و `1`، إزاي البوابات المنطقية بتنفّذ العمليات، وإزاي تكتب خوارزميات وبرامج C++ سليمة.',
    ],
    tables: [
      {
        captionEn: 'The 12 Core Areas of Computer Science (Official Lec 1, p. 5)',
        captionAr: 'المجالات الـ 12 الأساسية لعلوم الحاسب (المحاضرة 1 — ص 5)',
        headersEn: ['#', 'CS Area', 'Core Focus & Role'],
        headersAr: ['#', 'المجال', 'التركيز الأساسي والدور'],
        monoCols: [0],
        rowsEn: [
          ['1', 'Programming', 'Writing instructions in programming languages (like C++, Python, Java) to build software.'],
          ['2', 'Algorithms', 'Designing step-by-step, finite, efficient procedures to solve computational problems.'],
          ['3', 'Data Structures', 'Organizing and storing data in memory so it can be accessed and modified efficiently.'],
          ['4', 'Artificial Intelligence (AI)', 'Building systems capable of reasoning, perception, planning, and decision-making.'],
          ['5', 'Machine Learning (ML)', 'Algorithms that learn patterns automatically from data without explicit hard-coded rules.'],
          ['6', 'Databases', 'Designing, storing, querying, and securing large structured and unstructured datasets.'],
          ['7', 'Computer Networks', 'Connecting devices to exchange data reliably across LANs, WANs, and the global Internet.'],
          ['8', 'Operating Systems (OS)', 'Managing hardware resources (CPU, RAM, files, I/O) and providing a platform for apps.'],
          ['9', 'Cybersecurity', 'Protecting systems, networks, and data from threats, unauthorized access, and attacks.'],
          ['10', 'Software Engineering', 'Applying engineering processes to design, test, deploy, and maintain large software systems.'],
          ['11', 'Computer Architecture', 'Designing physical hardware components: CPUs, memory hierarchies, buses, and instruction sets.'],
          ['12', 'Computer Graphics', 'Generating, rendering, and manipulating 2D/3D visual images, games, and simulations.'],
        ],
        rowsAr: [
          ['1', 'البرمجة (Programming)', 'كتابة تعليمات بلغات برمجة (مثل C++ و Python و Java) لبناء البرامج والتطبيقات.'],
          ['2', 'الخوارزميات (Algorithms)', 'تصميم خطوات منطقية مرتبة ومحدودة وكفؤة لحل المشكلات الحاسوبية.'],
          ['3', 'هياكل البيانات (Data Structures)', 'تنظيم وتخزين البيانات في الذاكرة بطريقة تسهل الوصول إليها وتعديلها بسرعة.'],
          ['4', 'الذكاء الاصطناعي (AI)', 'بناء أنظمة قادرة على الاستنتاج، الإدراك، التخطيط، واتخاذ القرارات.'],
          ['5', 'تعلّم الآلة (Machine Learning)', 'خوارزميات تتعلم الأنماط تلقائيًا من البيانات بدون برمجة كل قاعدة يدويًا.'],
          ['6', 'قواعد البيانات (Databases)', 'تصميم وتخزين واسترجاع وتأمين كميات ضخمة من البيانات المنظمة وغير المنظمة.'],
          ['7', 'شبكات الحاسب (Networks)', 'ربط الأجهزة لتبادل البيانات بكفاءة عبر الشبكات المحلية (LAN) والإنترنت.'],
          ['8', 'نظم التشغيل (Operating Systems)', 'إدارة موارد الهاردوير (المعالج، الرام، الملفات، الإدخال/الإخراج) وتوفير بيئة لتشغيل التطبيقات.'],
          ['9', 'الأمن السيبراني (Cybersecurity)', 'حماية الأنظمة والشبكات والبيانات من الهجمات والاختراق والوصول غير المصرح به.'],
          ['10', 'هندسة البرمجيات (Software Engineering)', 'تطبيق المنهجية الهندسية في تصميم واختبار ونشر وصيانة الأنظمة البرمجية الكبيرة.'],
          ['11', 'معمارية الحاسب (Computer Architecture)', 'تصميم المكونات المادية: المعالجات، هرم الذاكرة، النواقل (Buses)، ومجموعات التعليمات.'],
          ['12', 'رسوميات الحاسب (Computer Graphics)', 'إنشاء ومعالجة الصور والرسومات ثنائية وثلاثية الأبعاد والألعاب والمحاكاة.'],
        ],
      },
      {
        captionEn: 'CAI115 Assessment & Grading Breakdown (Total = 150 Marks, Lec 1 p. 9)',
        captionAr: 'توزيع درجات مادة CAI115 (المجموع الكلي = 150 درجة — المحاضرة 1 ص 9)',
        headersEn: ['Component', 'Marks', 'Timing & Key Rule'],
        headersAr: ['عنصر التقييم', 'الدرجة', 'التوقيت والقاعدة الأساسية'],
        monoCols: [1],
        rowsEn: [
          ['Coursework / Activities & Quizzes', '22.5', 'Continuous throughout Weeks 1–14 (sheets, assignments, quizzes) + Mandatory Project.'],
          ['Midterm Exam', '22.5', 'Scheduled in Week 7 (written exam).'],
          ['Practical Lab Exam', '30', 'Scheduled in Week 14 (hands-on C++ & lab skills).'],
          ['Final Written Exam', '75', 'Scheduled in Week 15+ (comprehensive course exam).'],
          ['Attendance Policy', '> 25% Bar', 'Exceeding 25% unexcused absence bars the student from entering the Final Exam.'],
        ],
        rowsAr: [
          ['أعمال السنة والأنشطة والكويزات', '22.5', 'مستمرة طوال الأسابيع 1–14 (شيتات، واجبات، كويزات) + مشروع إلزامي (Mandatory Project).'],
          ['امتحان الميدتيرم (Midterm)', '22.5', 'امتحان تحريري في الأسبوع السابع (W7).'],
          ['الامتحان العملي (Practical)', '30', 'امتحان عملي في الأسبوع الـ 14 (W14).'],
          ['الامتحان النهائي (Final)', '75', 'امتحان تحريري شامل في الأسبوع الـ 15 وما بعده (W15+).'],
          ['سياسة الغياب', '> 25% حرمان', 'تجاوز نسبة الغياب 25% بدون عذر مقبول يؤدي للحرمان من دخول الامتحان النهائي.'],
        ],
      },
    ],
    keyPointsEn: [
      'Core CAI115 References (Lec 1 p. 10): Brookshear & Brylow (13th ed., CS Overview), Deitel (10th ed., C++), Morris Mano (5th ed., Digital Design), Null & Lobur (5th ed., Computer Organization), Silberschatz (10th ed., OS), and Savitch (10th ed., Problem Solving with C++).',
      'CAI115 covers 7 foundational themes: Intro & Architecture, Number Systems, Binary Arithmetic, Digital Logic, Problem Solving & Flowcharts, and Structured C++ Programming.',
      'Total course mark is **150**: Activities `22.5` + Midterm `22.5` + Practical `30` + Final `75`.',
    ],
    keyPointsAr: [
      'أهم المراجع الرسمية للمادة (محاضرة 1 ص 10): Brookshear & Brylow (مقدمة CS)، Deitel و Savitch (برمجة C++)، Morris Mano (تصميم منطقي)، Null & Lobur (تنظيم حاسب)، Silberschatz (نظم تشغيل).',
      'المادة مبنية على 4 مخرجات تعلّم أساسية (CLOs): معمارية الأنظمة، البيانات والمنطق الرقمي، التفكير الخوارزمي، وبرمجة C++ المهيكلة.',
      'توزيع الدرجات من **150**: أعمال سنة `22.5` + ميدتيرم `22.5` + عملي `30` + فاينال `75` مع مشروع إلزامي وحد غياب `25%`.',
    ],
  },
  {
    number: '8.2',
    titleEn: 'What Is a Computer? & Concise Computing Milestones',
    titleAr: 'ما هو الحاسب الآلي؟ ولمحة موجزة عن التاريخ والروّاد',
    sourceRef: 'Lec 1 (pp. 11–18) · Lab 01 (pp. 5–6)',
    summaryEn:
      'A computer is a programmable electronic device that accepts raw data, performs arithmetic and logical operations according to stored instructions, presents useful results, and stores data/results for future use.',
    summaryAr:
      'الحاسب الآلي (Computer) هو جهاز إلكتروني قابل للبرمجة بيستقبل البيانات الخام، وينفّذ عليها عمليات حسابية ومنطقية وفق تعليمات مخزّنة، ويعرض النتائج المفيدة، ويخزّن البيانات والنتائج للاستخدام لاحقًا.',
    paragraphsEn: [
      'Every computer—whether a smartwatch, laptop, or supercomputer—performs four fundamental tasks under the control of a program: **(1) Accepts data**, **(2) Performs operations** (math, comparisons, transformations), **(3) Presents results** (information), and **(4) Stores data and results**.',
      'Below is a concise exam-ready summary of the key pioneers and early machines from Lec 1 (kept brief intentionally, while preserving every exam date and contribution):',
    ],
    paragraphsAr: [
      'أي كمبيوتر — سواء ساعة ذكية أو لابتوب أو حاسب فائق — يقوم بـ 4 مهام أساسية تحت تحكم برنامج: **(1) استقبال البيانات**، **(2) تنفيذ العمليات** (حسابية ومنطقية)، **(3) عرض النتائج**، **(4) تخزين البيانات والنتائج**.',
      'الجدول التالي يلخّص بإيجاز أهم الروّاد والأجهزة الأولى اللي اتذكرت في المحاضرة (مختصر عن قصد مع حفظ كل اسم وتاريخ وإنجاز مهم للامتحان):',
    ],
    tables: [
      {
        captionEn: 'Concise Summary of Computing Pioneers & Early Machines (Lec 1 pp. 11–18)',
        captionAr: 'ملخص موجز لأهم روّاد الحوسبة والأجهزة التاريخية (المحاضرة 1 — ص 11–18)',
        headersEn: ['Era / Year', 'Pioneer / Machine', 'Key Exam Contribution'],
        headersAr: ['العصر / السنة', 'الرائد / الجهاز', 'الإنجاز الأساسي للامتحان'],
        monoCols: [0],
        rowsEn: [
          ['1206', 'Ismail Al-Jazari', 'Muslim polymath; created early programmable mechanical automatons (programmable water clock & robotic devices).'],
          ['1840s', 'Ada Lovelace', 'Recognized as the first computer programmer; wrote the first algorithm for Babbage\'s Analytical Engine.'],
          ['1850s', 'George Boole', 'Invented Boolean Algebra (TRUE/FALSE logic), the mathematical foundation of all digital circuits.'],
          ['1930s', 'Alan Turing', 'Father of theoretical CS; defined the Turing Machine (universal computation model) & broke Enigma.'],
          ['1939–1942', 'ABC (Atanasoff-Berry Computer)', 'First electronic digital computing device; used **binary** arithmetic & capacitors to solve **linear equations** (NOT general-purpose).'],
          ['1946', 'ENIAC (Mauchly & Eckert)', 'First electronic **general-purpose** programmable computer; room-sized with ~18,000 vacuum tubes.'],
        ],
        rowsAr: [
          ['1206', 'إسماعيل الجزري (Al-Jazari)', 'عالم ومهندس مسلم؛ صمّم أوائل الآلات الميكانيكية القابلة للبرمجة (مثل الساعة المائية والآليات ذاتية الحركة).'],
          ['1840s', 'آدا لوفليس (Ada Lovelace)', 'تُعرف بأول مبرمجة في التاريخ؛ كتبت أول خوارزمية لمحرك باباج التحليلي (Analytical Engine).'],
          ['1850s', 'جورج بول (George Boole)', 'مبتكر الجبر البولياني (Boolean Algebra — منطق صح/خطأ) الذي تُبنى عليه كل الدوائر الرقمية.'],
          ['1930s', 'آلان تورينج (Alan Turing)', 'أبو علوم الحاسب النظرية؛ وضع نموذج آلة تورينج (Turing Machine) كأصل للحوسبة الحديثة.'],
          ['1939–1942', 'جهاز ABC (أتناسوف وبيري)', 'أول جهاز رقمي إلكتروني؛ استخدم النظام **الثنائي (Binary)** والمكثفات لحل **المعادلات الخطية** (ولم يكن متعدد الأغراض).'],
          ['1946', 'جهاز ENIAC (موكلي وإيكرت)', 'أول حاسب إلكتروني **عام الأغراض (General-Purpose)**؛ بحجم غرفة ويحتوي على ~18,000 صمام مفرغ (Vacuum Tubes).'],
        ],
      },
    ],
    keyPointsEn: [
      'Four hardware eras (Lab 01): Mechanical Age (1830s–1930s, gears & punch cards) → Vacuum Tubes & ENIAC (1940s–1960s) → Microprocessors & Desktops (1970s–1990s) → Smartphones, Cloud & AI (2000s–Present).',
      'Exam favorite contrast: **ABC** was binary & electronic but *special-purpose* (linear equations only), whereas **ENIAC** was the first *general-purpose* electronic computer.',
    ],
    keyPointsAr: [
      'مراحل التطور الأربعة (Lab 01): العصر الميكانيكي (تروس وبطاقات مثقبة) ← عصر الصمامات المفرغة و ENIAC ← عصر المعالجات الدقيقة والحواسيب المكتبية ← عصر الهواتف الذكية والسحابة والذكاء الاصطناعي.',
      'مقارنة مهمة جدًا في الامتحانات: **ABC** كان إلكتروني وثنائي لكنه *مخصص لغرض واحد* (المعادلات الخطية)، بينما **ENIAC** كان أول حاسب إلكتروني *عام الأغراض*.',
    ],
  },
  {
    number: '8.3',
    titleEn: 'Six Types of Computer Systems',
    titleAr: 'الأنواع الستة لأنظمة الحاسب الآلي',
    sourceRef: 'Lec 1 (p. 19)',
    summaryEn:
      'Computer systems are classified into 6 categories based on size, processing power, cost, and intended workload—from room-sized Supercomputers down to tiny Embedded Computers inside everyday appliances.',
    summaryAr:
      'تُصنّف أنظمة الحاسب إلى 6 فئات رئيسية حسب الحجم والقدرة الحسابية والتكلفة ونوع الاستخدام — بدايةً من الحواسيب الفائقة (Supercomputers) وصولًا للحواسيب المدمجة (Embedded) داخل الأجهزة المنزلية والسيارات.',
    paragraphsEn: [
      'Not every computing job needs the same machine. Forecasting global hurricanes requires trillions of calculations per second, while controlling a washing machine cycle only needs a tiny dedicated chip. Understanding the 6 categories helps you match hardware scale to real-world engineering requirements.',
    ],
    paragraphsAr: [
      'مش كل مهمة حاسوبية بتحتاج نفس نوع الجهاز؛ التنبؤ بالأعاصير العالمية بيحتاج تريليونات العمليات في الثانية، بينما التحكم في دورة غسالة ملابس بيحتاج شريحة صغيرة مدمجة بس. فهم الـ 6 أنواع دول بيخلّيك تعرف إزاي بنختار الجهاز المناسب لكل تطبيق.',
    ],
    tables: [
      {
        captionEn: 'Classification of the 6 Computer System Types (Lec 1, p. 19)',
        captionAr: 'تصنيف الأنواع الستة لأنظمة الحاسب (المحاضرة 1 — ص 19)',
        headersEn: ['Type', 'Scale & Core Purpose', 'Typical Examples'],
        headersAr: ['النوع', 'الحجم والغرض الأساسي', 'أمثلة واقعية'],
        rowsEn: [
          ['1. Supercomputers', 'Fastest, most expensive computers on Earth; massive parallel computing for extreme scientific math.', 'Weather forecasting, climate modeling, nuclear simulations, DNA & AI research.'],
          ['2. Mainframes', 'Large, ultra-reliable enterprise systems processing millions of concurrent transactions with massive I/O.', 'Banks, airline reservation systems, national census & government agencies.'],
          ['3. Minicomputers (Midrange Servers)', 'Mid-sized multi-user systems bridging mainframes and PCs; serve departments or medium enterprises.', 'University department servers, factory automation, mid-sized business servers.'],
          ['4. Microcomputers (Personal Computers)', 'Single-user general-purpose computers built around a microprocessor.', 'Desktops, laptops, workstations used at home, offices, and FCAI labs.'],
          ['5. Mobile Devices', 'Portable battery-powered computing devices with wireless connectivity and touchscreens.', 'Smartphones, tablets, e-readers, smartwatches.'],
          ['6. Embedded Computers', 'Tiny specialized computers built inside non-computer products to perform one dedicated control task.', 'Car engine ECUs, smart TVs, microwaves, washing machines, medical pacemakers, routers.'],
        ],
        rowsAr: [
          ['1. الحواسيب الفائقة (Supercomputers)', 'الأسرع والأغلى على الإطلاق؛ تعتمد على المعالجة المتوازية الضخمة للمسائل العلمية المعقدة.', 'التنبؤ بالطقس والمناخ، المحاكاة النووية، أبحاث الجينوم والذكاء الاصطناعي الضخم.'],
          ['2. الحواسيب المركزية (Mainframes)', 'أنظمة ضخمة فائقة الاعتمادية تعالج ملايين المعاملات المتزامنة وإدخال/إخراج هائل.', 'البنوك الكبرى، أنظمة حجز الطيران، الهيئات الحكومية والتعداد السكاني.'],
          ['3. الحواسيب المتوسطة (Minicomputers)', 'أنظمة متوسطة الحجم متعددة المستخدمين تقع بين Mainframes والحواسيب الشخصية.', 'سيرفرات أقسام الجامعات، أتمتة المصانع، وخوادم الشركات المتوسطة.'],
          ['4. الحواسيب الشخصية (Microcomputers / PCs)', 'حواسيب لمستخدم واحد متعددة الأغراض مبنية حول معالج دقيق (Microprocessor).', 'أجهزة الديسكتوب، اللابتوب، ومحطات العمل (Workstations) في المعامل والمكاتب.'],
          ['5. الأجهزة المحمولة (Mobile Devices)', 'أجهزة حاسوبية محمولة تعمل بالبطارية وبشاشات لمس واتصال لاسلكي.', 'الهواتف الذكية، التابلت، الساعات الذكية، وقارئات الكتب الإلكترونية.'],
          ['6. الحواسيب المدمجة (Embedded Computers)', 'شرائح حاسوبية صغيرة مدمجة داخل منتجات أخرى لأداء وظيفة تحكم واحدة محددة.', 'كمبيوتر السيارة (ECU)، الميكروويف، الغسالة، التلفاز الذكي، الراوتر، وأجهزة تنظيم ضربات القلب.'],
        ],
      },
    ],
    keyPointsEn: [
      '**Supercomputer vs Mainframe (Classic Exam Trap):** Supercomputers maximize *raw calculation speed* for a few huge scientific problems; Mainframes maximize *high-volume concurrent transactions & reliability* for thousands of users (banks/airlines).',
      '**Embedded computers** are the most numerous computers in the world—hidden inside appliances, vehicles, and IoT sensors.',
    ],
    keyPointsAr: [
      '**فخ امتحان شهير — Supercomputer ضد Mainframe:** الـ Supercomputer بيركّز على *أقصى سرعة حسابية* لمسألة علمية ضخمة، بينما الـ Mainframe بيركّز على *معالجة ملايين المعاملات المتزامنة واعتمادية 24/7* (زي البنوك وشركات الطيران).',
      '**الحواسيب المدمجة (Embedded)** هي الأكثر انتشارًا عدديًا في العالم لأنها موجودة جوه كل جهاز ذكي وسيارة ومصنع.',
    ],
  },
  {
    number: '8.4',
    titleEn: 'The Data Processing Cycle (IPO+S) & Data vs Information',
    titleAr: 'دورة معالجة البيانات (IPO+S) والفرق بين البيانات والمعلومات',
    sourceRef: 'Lec 1 (pp. 20–21)',
    summaryEn:
      'Every computer operation follows a repeating four-stage Data Processing Cycle—Input, Processing, Output, and Storage—that transforms meaningless raw facts (Data) into structured, decision-ready meaning (Information).',
    summaryAr:
      'كل عملية داخل الحاسب بتمر بدورة متكررة من 4 مراحل — الإدخال، المعالجة، الإخراج، والتخزين (IPO+S) — هدفها تحويل الحقائق الخام غير المفهومة (Data) إلى معرفة منظمة ومفيدة لاتخاذ القرار (Information).',
    paragraphsEn: [
      'Think carefully about the distinction between **Data** and **Information**. Raw numbers like `85, 92, 78, 90` or isolated sensor readings have no context on their own—they are **Data** (raw facts and observations). Once the computer processes them (for example, computing a student\'s GPA `3.62` and printing an official grade report), they become **Information**.',
      'The true power of computer operations comes from three linked advantages highlighted in Lec 1 (p. 21): capturing **Raw Facts & Observations**, performing rapid error-free **Information Transformation**, and providing reliable long-term **Storage & Instant Retrieval** whenever those results are needed again.',
    ],
    paragraphsAr: [
      'ركز كويس في الفرق بين **البيانات (Data)** و**المعلومات (Information)**. أرقام خام لوحدها زي `85, 92, 78, 90` ملهاش معنى واضح بمفردها — دي مجرد **بيانات (Data)** وحقائق خام. أول ما الكمبيوتر يعالجها (يحسب المتوسط أو المعدل التراكمي `GPA = 3.62` ويطبع شهادة درجات)، بتتحول إلى **معلومات (Information)** ليها معنى وقيمة.',
      'قوة الحاسب في المحاضرة 1 (ص 21) بتتلخّص في 3 مزايا متكاملة: تجميع **الحقائق والملاحظات الخام**، ثم **تحويلها بسرعة ودقة إلى معلومات**، ثم **تخزينها واسترجاعها فوريًا** وقت الحاجة بدون ضياع.',
    ],
    analogy: {
      titleEn: 'Kitchen Analogy: Raw Ingredients vs Cooked Meal',
      titleAr: 'تشبيه بسيط: المكونات الخام ضد الوجبة الجاهزة',
      textEn:
        'Flour, eggs, and sugar on the counter are **Data** (Input). Mixing and baking them in the oven according to a recipe is **Processing**. The finished cake served on a plate is **Information** (Output). Keeping leftovers in the fridge for tomorrow is **Storage**!',
      textAr:
        'الدقيق والبيض والسكر على الرخامة هم **البيانات (Input / Data)**. خلطهم وخبزهم في الفرن حسب الوصفة هو **المعالجة (Processing)**. الكيكة الجاهزة على الطبق هي **المعلومات (Output / Information)**. حفظ الباقي في الثلاجة لبكرة هو **التخزين (Storage)**!',
    },
    steps: [
      {
        badge: '01',
        titleEn: 'Input (Data Entry)',
        titleAr: 'الإدخال (Input)',
        detailEn: 'Entering raw data and instructions into the computer via keyboard, mouse, microphone, scanner, camera, or network sensors.',
        detailAr: 'إدخال البيانات الخام والأوامر للحاسب عبر الكيبورد، الماوس، الميكروفون، الماسح الضوئي، الكاميرا، أو الحساسات.',
      },
      {
        badge: '02',
        titleEn: 'Processing (Transformation)',
        titleAr: 'المعالجة (Processing)',
        detailEn: 'The CPU executes arithmetic calculations, logical comparisons, sorting, and formatting to transform raw data into meaningful results.',
        detailAr: 'يقوم المعالج (CPU) بتنفيذ العمليات الحسابية والمنطقية والفرز والتنسيق لتحويل البيانات الخام إلى نتائج ذات معنى.',
      },
      {
        badge: '03',
        titleEn: 'Output (Presenting Results)',
        titleAr: 'الإخراج (Output)',
        detailEn: 'Delivering processed information to the user or another system via monitor, speakers, printer, or actuator.',
        detailAr: 'عرض المعلومات الناتجة للمستخدم أو لنظام آخر عبر الشاشة، السماعات، الطابعة، أو المشغّلات.',
      },
      {
        badge: '04',
        titleEn: 'Storage (Save & Retrieve)',
        titleAr: 'التخزين والاسترجاع (Storage)',
        detailEn: 'Saving data, programs, and results temporarily (RAM) or permanently (SSD/HDD/Cloud) so they can be retrieved in future cycles.',
        detailAr: 'حفظ البيانات والبرامج والنتائج مؤقتًا (في الرام) أو دائمًا (على SSD/HDD/السحابة) لإعادة استخدامها لاحقًا.',
      },
    ],
    keyPointsEn: [
      '**Data** = raw, unprocessed facts and observations; **Information** = processed, organized, meaningful output.',
      'The 4 operations form a **repeating cycle**: today\'s stored output often becomes tomorrow\'s input.',
    ],
    keyPointsAr: [
      '**البيانات (Data)** = حقائق خام غير معالجة؛ **المعلومات (Information)** = مخرجات معالجة ومنظمة ومفيدة.',
      'العمليات الأربعة تشكّل **دورة متكررة**: مخرجات اليوم المخزّنة غالبًا بتكون مدخلات عملية جديدة بكرة.',
    ],
  },
  {
    number: '8.5',
    titleEn: 'Complete Computer System: Hardware, Software, Communications, Security & Actors',
    titleAr: 'النظام الحاسوبي المتكامل: الهاردوير، السوفتوير، الاتصالات، الأمان، والأدوار',
    sourceRef: 'Lec 1 (pp. 22–26) · Lab 01 (pp. 13–14)',
    summaryEn:
      'A complete computing system is far more than a single PC box—it integrates Hardware (4 units), Software (System vs Application), Communications (networks & protocols), Security defenses, and People (4 computing roles).',
    summaryAr:
      'النظام الحاسوبي المتكامل مش مجرد كيسة كمبيوتر؛ ده منظومة مترابطة بتجمع بين **الهاردوير** (4 وحدات)، و**السوفتوير** (برمجيات النظام ضد التطبيقات)، و**الاتصالات** (الشبكات والبروتوكولات)، و**الأمان السيبراني**، و**العنصر البشري** (4 أدوار أساسية).',
    paragraphsEn: [
      '**1. The 4 Hardware Units (Lec 1 p. 23):** Physical components fall into four units: **Input Unit** (keyboard, mouse, scanner), **Central Processing Unit / CPU** (composed of **ALU** for math/logic, **Control Unit** for orchestration, and **Interface Unit** for bus communication), **Output Unit** (monitor, printer, speakers), and **Storage Unit** (Primary volatile RAM + Secondary permanent HDD/SSD).',
      '**2. Software Components (Lec 1 p. 24 & Lab 01 pp. 13–14):** Software is the intangible set of programs that directs hardware. **System Software runs first** at boot to create the operating environment (OS, Device Drivers, Utilities, BIOS/UEFI Firmware, and Translators/Compilers). **Application Software** runs *on top of* the OS to perform specific user tasks (word processors, browsers, databases, games, design tools).',
      '**3. Communications & Security (Lec 1 pp. 22, 25):** Modern systems rely on **Network Sharing (LAN)**, **Global Connectivity (Internet & Cloud)**, and **Protocol Standards** like **TCP/IP**, **HTTP**, and **DNS** organized across a 4-layer model (Application ↔ Transport ↔ Network ↔ Link) between Client and Server. Because connectivity brings risk, systems must defend against **Security Threats** (Phishing, Ransomware, DDoS) using **Firewalls** and **Anti-Virus** protection.',
    ],
    paragraphsAr: [
      '**1. وحدات الهاردوير الأربعة (محاضرة 1 ص 23):** المكونات المادية الملموسة بتنقسم لأربع وحدات: **وحدة الإدخال (Input)**، و**وحدة المعالجة المركزية (CPU)** اللي بتتكون من وحدة الحساب والمنطق (`ALU`) ووحدة التحكم (`Control Unit`) ووحدة الواجهة (`Interface Unit`)، و**وحدة الإخراج (Output)**، و**وحدة التخزين (Storage)** بنوعيها الأساسي (`RAM`) والثانوي (`HDD/SSD`).',
      '**2. مكونات البرمجيات (محاضرة 1 ص 24 و Lab 01 ص 13–14):** البرمجيات هي التعليمات غير الملموسة التي تتحكم في الهاردوير. **برمجيات النظام (System Software)** بتشتغل أولًا عند تشغيل الجهاز لتجهيز البيئة وإدارة الهاردوير (نظام التشغيل، التعريفات Drivers، الأدوات المساعدة، الـ BIOS/UEFI، والمترجمات). أما **البرمجيات التطبيقية (Application Software)** فتعمل فوق نظام التشغيل لخدمة مهام المستخدم مباشرة.',
      '**3. الاتصالات والأمن السيبراني (محاضرة 1 ص 22، 25):** الأنظمة الحديثة بتعتمد على **المشاركة الشبكية (LAN)**، و**الاتصال العالمي (الإنترنت والسحابة)**، و**البروتوكولات القياسية** مثل `TCP/IP` و `HTTP` و `DNS` ضمن نموذج الطبقات الأربعة (`Application ↔ Transport ↔ Network ↔ Link`) بين العميل والسيرفر. ومع الاتصال بتظهر **تهديدات أمنية** مثل التصيد (`Phishing`) وبرامج الفدية (`Ransomware`) وهجمات حجب الخدمة (`DDoS`)، واللي بنواجهها بالجدران النارية (`Firewall`) ومضادات الفيروسات (`Anti-Virus`).',
    ],
    tables: [
      {
        captionEn: 'System Software vs Application Software (Lec 1 p. 24 & Lab 01 p. 13)',
        captionAr: 'مقارنة برمجيات النظام ضد البرمجيات التطبيقية (المحاضرة 1 ص 24 و Lab 01)',
        headersEn: ['Criterion', 'System Software', 'Application Software'],
        headersAr: ['وجه المقارنة', 'برمجيات النظام (System Software)', 'البرمجيات التطبيقية (Application Software)'],
        rowsEn: [
          ['Primary Role', 'Manages & controls hardware; creates the platform for other programs to run.', 'Performs specific productivity, creative, or entertainment tasks for end users.'],
          ['When It Runs', 'Runs **first** (at boot) and continuously in the background.', 'Runs **on demand** by the user on top of the Operating System.'],
          ['Key Categories', 'Operating Systems (Windows 11, macOS, Linux), Device Drivers, Utilities, BIOS/UEFI Firmware, Compilers/Translators.', 'Productivity suites (Office), Databases & ERP, Web Browsers/Media/Games, Graphics & Design, Communication apps.'],
          ['Developer Toolchain (Lab 01)', 'OS kernel, Bash/Zsh shells, hardware drivers, C++ compilers (`GCC`, `Clang`, `MSVC`), debugger (`GDB`), `STL` & Git.', 'IDEs & editors (`VS Code`, `CLion`, `Code::Blocks`, `Visual Studio`) used to author apps.'],
        ],
        rowsAr: [
          ['الدور الأساسي', 'إدارة الهاردوير والتحكم فيه وتوفير بيئة تشغيل لباقي البرامج.', 'تنفيذ مهام محددة تخدم المستخدم النهائي مباشرة.'],
          ['وقت التشغيل', 'تعمل **أولًا** عند إقلاع الجهاز وتظل تعمل في الخلفية باستمرار.', 'تعمل **عند طلب المستخدم** فوق نظام التشغيل.'],
          ['أبرز الفئات والأمثلة', 'نظم التشغيل (`Windows 11`, `macOS`, `Linux`)، تعريفات الأجهزة (`Drivers`)، الأدوات المساعدة، الـ `BIOS/UEFI`، والمترجمات (`Compilers`).', 'حزم الإنتاجية (أوفيس)، قواعد البيانات و `ERP`، المتصفحات والألعاب والميديا، برامج الجرافيكس، وتطبيقات التواصل.'],
          ['بيئة المطورين (Lab 01)', 'نواة النظام، الطرفية (`Bash/Zsh`)، التعريفات، مترجمات C++ (`GCC`, `Clang`, `MSVC`)، المصحح (`GDB`)، ومكتبة `STL`.', 'بيئات التطوير المتكاملة (`VS Code`, `CLion`, `Code::Blocks`, `Visual Studio`).'],
        ],
      },
      {
        captionEn: 'The 4 Key Actors in Computing Systems (Lec 1, p. 26)',
        captionAr: 'الأدوار البشرية الأربعة في أنظمة الحوسبة (المحاضرة 1 — ص 26)',
        headersEn: ['Role', 'Core Responsibility'],
        headersAr: ['الدور الوظيفي', 'المسؤولية الأساسية'],
        rowsEn: [
          ['1. Software Engineers', 'Design, architect, test, and maintain complete software systems following engineering principles.'],
          ['2. Programmers', 'Write, debug, and optimize source code implementing the designed algorithms and specifications.'],
          ['3. System Analysts', 'Bridge business needs and technology—study user requirements and design system workflows before coding.'],
          ['4. End Users', 'People who operate the final software/hardware applications to accomplish daily tasks (students, doctors, customers).'],
        ],
        rowsAr: [
          ['1. مهندسو البرمجيات (Software Engineers)', 'تصميم وهيكلة واختبار وصيانة الأنظمة البرمجية الكاملة وفق معايير هندسية.'],
          ['2. المبرمجون (Programmers)', 'كتابة الكود البرمجي وتنقيحه وتحسينه لتنفيذ الخوارزميات والمواصفات المطلوبة.'],
          ['3. محللو النظم (System Analysts)', 'حلقة الوصل بين احتياجات العمل والتكنولوجيا؛ يدرسون المتطلبات ويصممون تدفق النظام قبل البرمجة.'],
          ['4. المستخدمون النهائيون (End Users)', 'الأشخاص الذين يستخدمون التطبيقات والأنظمة لإنجاز أعمالهم اليومية (طلاب، أطباء، عملاء).'],
        ],
      },
    ],
    keyPointsEn: [
      'OS comparison from Lab 01 (p. 14): **Windows 11** (native support for Code::Blocks, Visual Studio & university labs), **macOS Apple Silicon** (UNIX-based terminal, Clang/GCC + VS Code), **Linux Ubuntu/Fedora** (open-source standard for servers, systems programming, and compilers).',
      'System Software is **mandatory** for the computer to boot and operate; Application Software is optional depending on user needs.',
      'Protocol standards (`TCP/IP`, `HTTP`, `DNS`) ensure devices from completely different manufacturers can communicate reliably.',
    ],
    keyPointsAr: [
      'مقارنة أنظمة التشغيل في Lab 01 (ص 14): **Windows 11** (دعم مباشر لـ Code::Blocks و Visual Studio ومعامل الجامعة)، **macOS** (نواة UNIX ممتازة مع Clang/VS Code)، **Linux** (المعيار مفتوح المصدر للسيرفرات وبرمجة الأنظمة).',
      '**برمجيات النظام إجبارية** لتشغيل الجهاز؛ بينما **البرمجيات التطبيقية اختيارية** حسب حاجة المستخدم.',
      'بروتوكولات الشبكة (`TCP/IP`, `HTTP`, `DNS`) هي القواعد المشتركة التي تسمح لأجهزة مختلفة بالتواصل عبر الإنترنت.',
    ],
  },
  {
    number: '8.6',
    titleEn: 'From Human Problem to Machine Hardware: The 6-Step Bridge (3 + 5) & Pseudocode',
    titleAr: 'من المشكلة البشرية إلى الهاردوير: رحلة الـ 6 خطوات (3 + 5) والكود الوهمي',
    sourceRef: 'Lab 01 (pp. 15–19)',
    summaryEn:
      'Computers have zero intuition—they only follow explicit algorithms. Lab 01 shows how a simple human thought ("add 3 + 5") travels downward through 6 abstraction layers until electrical signals pass through logic gates inside the CPU.',
    summaryAr:
      'الكمبيوتر معندوش حدس أو فهم تلقائي — هو فقط بينفّذ خطوات صريحة. معمل 1 بيوضحلنا إزاي فكرة بشرية بسيطة ("اجمع `3 + 5`") بتمر بـ **6 مستويات متتالية** لحد ما تتحول لإشارات كهربائية داخل البوابات المنطقية والمعالج.',
    paragraphsEn: [
      'Before writing a single line of C++, computer scientists express solutions as an **Algorithm**—a well-defined, step-by-step sequence of instructions. Every valid algorithm must satisfy **3 mandatory properties** (Lab 01 p. 15): **(1) Well-Defined** (unambiguous steps with clear rules), **(2) Finite** (must terminate after a finite number of steps), and **(3) Effective** (produces a correct, reliable output).',
      'We often sketch algorithms first in **Pseudocode**—plain structured English/logic that ignores strict language punctuation. For example, making tea in Lab 01 (p. 16): `BEGIN → Boil water → Put tea in cup → Add hot water → Wait a few minutes → IF want sugar THEN Add sugar END IF → Serve → END`.',
    ],
    paragraphsAr: [
      'قبل ما نكتب سطر كود C++ واحد، بنصيغ الحل في صورة **خوارزمية (Algorithm)** — وهي سلسلة خطوات واضحة ومرتبة. أي خوارزمية صحيحة لازم تحقق **3 شروط أساسية** (Lab 01 ص 15): **(1) محددة بوضوح (Well-Defined)** بدون غموض، **(2) منتهية (Finite)** بتقف بعد عدد محدد من الخطوات، **(3) فعّالة (Effective)** بتطلع ناتج صحيح وموثوق.',
      'غالبًا بنكتب الخوارزمية الأول بصورة **كود وهمي (Pseudocode)** بعيدًا عن تفاصيل علامات الترقيم للغة البرمجة، زي مثال عمل الشاي في المعمل: `BEGIN → Boil water → Put tea in cup → Add hot water → Wait → IF want sugar THEN Add sugar END IF → Serve → END`.',
    ],
    steps: [
      {
        badge: '01',
        titleEn: 'Problem Solving (Human Thinking)',
        titleAr: 'فهم المشكلة (التفكير البشري)',
        detailEn: 'Identify the goal clearly: "I need to add two numbers (3 and 5) and obtain their sum."',
        detailAr: 'تحديد الهدف بوضوح: "أحتاج لجمع رقمين (3 و 5) والحصول على الناتج."',
      },
      {
        badge: '02',
        titleEn: 'Algorithm & Flowchart',
        titleAr: 'الخوارزمية وخريطة التدفق (Algorithm / Flowchart)',
        detailEn: 'Express the logic as ordered steps: `Start → Input two numbers → Add them → Output result → End`.',
        detailAr: 'كتابة المنطق في خطوات مرتبة: `Start → Input two numbers → Add them → Output result → End`.',
      },
      {
        badge: '03',
        titleEn: 'High-Level C++ Code',
        titleAr: 'كود C++ عالي المستوى',
        detailEn: 'Translate the algorithm into legal C++ syntax: `int result = 3 + 5;` (chosen in CAI115 for speed, low-level insight, and transferable fundamentals).',
        detailAr: 'ترجمة الخطوات إلى كود C++ سليم: `int result = 3 + 5;` (واخترنا C++ في المادة لسرعتها الفائقة وتدريسها أساسيات الذاكرة المشتركة بين كل اللغات).',
      },
      {
        badge: '04',
        titleEn: 'Data Representation (Binary)',
        titleAr: 'تمثيل البيانات بالثنائي (Binary)',
        detailEn: 'Behind the scenes, `3` and `5` are converted into binary sequences of `0`s and `1`s (`0011` and `0101`).',
        detailAr: 'خلف الكواليس، الأرقام `3` و `5` مش بتتخزن كأرقام عشرية، بل تتحول لثنائي (`0011` و `0101`).',
      },
      {
        badge: '05',
        titleEn: 'Digital Logic Gates',
        titleAr: 'البوابات المنطقية (Logic Gates)',
        detailEn: 'Physical circuits built from `AND`, `OR`, and `XOR` gates combine the bits to perform binary addition (`0011 + 0101 = 1000`).',
        detailAr: 'دوائر مادية من بوابات `AND` و `OR` و `XOR` تجمع البتات فعليًا لتنتج `1000` (أي `8`).',
      },
      {
        badge: '06',
        titleEn: 'Computer Architecture (Physical Hardware)',
        titleAr: 'معمارية الحاسب (الهاردوير الفعلي)',
        detailEn: 'All execution happens physically inside the **CPU** (ALU + CU), **Registers**, and **Memory**.',
        detailAr: 'كل ده بيحصل فعليًا داخل المكونات المادية: **المعالج (CPU)** و**المسجلات (Registers)** و**الذاكرة (RAM)**.',
      },
    ],
    keyPointsEn: [
      'This 6-step bridge is the **entire map of CAI115**—every module you study zooms in on one of these 6 layers!',
      'Memorize the 3 algorithm criteria: **Well-Defined**, **Finite**, and **Effective**.',
    ],
    keyPointsAr: [
      'رحلة الـ 6 خطوات دي هي **خريطة منهج CAI115 بالكامل** — كل درس في المنصة بيعمل زوم على طبقة منهم!',
      'احفظ شروط الخوارزمية الثلاثة: **محددة بوضوح (Well-Defined)**، **منتهية (Finite)**، **فعّالة (Effective)**.',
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
      'The Central Processing Unit (CPU) is the electronic brain of the computer, built from four tightly coupled internal elements—Control Unit (CU), Arithmetic Logic Unit (ALU), Registers, and Cache—communicating with memory and I/O over three system buses.',
    summaryAr:
      'وحدة المعالجة المركزية (CPU) هي العقل الإلكتروني للحاسب، وتتكون داخليًا من 4 عناصر مترابطة — وحدة التحكم (`CU`)، وحدة الحساب والمنطق (`ALU`)، المسجلات (`Registers`)، والذاكرة المخبئية (`Cache`) — وتتواصل مع الذاكرة والأجهزة عبر 3 نواقل (Buses).',
    paragraphsEn: [
      'When data enters a computer (`INPUT = DATA`), it flows into Memory and the CPU, where instructions transform it into meaningful output (`OUTPUT = INFORMATION`). Inside the CPU chip itself, four specialized units share the workload at nanosecond speeds.',
      'To talk to RAM and external peripherals, the CPU relies on microscopic electrical pathways called **Buses**. Each bus has a distinct role and direction: the **Data Bus** moves actual data values back and forth (bidirectional), the **Address Bus** specifies *which* memory location to read or write (unidirectional from CPU), and the **Control Bus** carries timing and command signals (Read, Write, Clock, Interrupt).',
    ],
    paragraphsAr: [
      'لما البيانات تدخل الكمبيوتر (`INPUT = DATA`) بتنتقل للذاكرة والمعالج عشان تتنفّذ عليها التعليمات وتخرج في صورة مفيدة (`OUTPUT = INFORMATION`). وجوه شريحة الـ CPU نفسها فيه 4 وحدات متخصصة بتشتغل مع بعض بسرعة النانو ثانية.',
      'وعشان المعالج يتكلم مع الرام وباقي المكونات بيستخدم مسارات كهربائية دقيقة اسمها **النواقل (Buses)**، وكل ناقل ليه وظيفة واتجاه محدد: **ناقل البيانات (Data Bus)** ثنائي الاتجاه لنقل القيم، و**ناقل العناوين (Address Bus)** أحادي الاتجاه من المعالج لتحديد *مكان* الخلية في الذاكرة، و**ناقل التحكم (Control Bus)** لنقل إشارات القراءة والكتابة والتزامن.',
    ],
    tables: [
      {
        captionEn: 'The 4 Core Internal Components of a CPU (Lec 2, pp. 4–5)',
        captionAr: 'المكونات الداخلية الأربعة للمعالج (المحاضرة 2 — ص 4–5)',
        headersEn: ['Component', 'Role Inside the CPU'],
        headersAr: ['المكوّن', 'الوظيفة داخل المعالج'],
        rowsEn: [
          ['Control Unit (CU)', 'The "traffic conductor": fetches instructions from memory, decodes opcodes, and directs data flow between ALU, registers, memory, and I/O. Does NOT do math itself.'],
          ['Arithmetic Logic Unit (ALU)', 'The "calculator & decision-maker": executes all arithmetic (`+`, `-`, `*`, `/`) and logical/comparison operations (`AND`, `OR`, `NOT`, `<`, `==`, `>`).'],
          ['Registers', 'Ultra-fast tiny temporary storage slots directly inside the CPU acting as a working scratchpad (e.g., Program Counter `PC`, Accumulator, Instruction Register).'],
          ['Cache Memory (L1 / L2 / L3)', 'High-speed on-chip memory storing frequently used instructions and data to bridge the huge speed gap between the CPU and main RAM.'],
        ],
        rowsAr: [
          ['وحدة التحكم (Control Unit - CU)', 'بمثابة "المايسترو": تجلب التعليمات من الذاكرة، وتفك تشفيرها (Decode)، وتوجّه حركة البيانات بين الـ ALU والمسجلات والذاكرة. (لا تقوم بالحساب بنفسها).'],
          ['وحدة الحساب والمنطق (ALU)', 'المسؤولة عن تنفيذ كل العمليات الحسابية (`+`, `-`, `*`, `/`) والمنطقية والمقارنات (`AND`, `OR`, `NOT`, `<`, `==`, `>`).'],
          ['المسجلات (Registers)', 'خلايا تخزين فائقة السرعة وصغيرة جدًا داخل المعالج تعمل كـ "ورقة مسودة" للعمل الفوري (مثل عداد البرنامج `PC` ومسجل التعليمات).'],
          ['الذاكرة المخبئية (Cache L1/L2/L3)', 'ذاكرة سريعة جدًا على شريحة المعالج تخزّن البيانات والتعليمات المتكررة لسد الفجوة الكبيرة في السرعة بين المعالج والرام.'],
        ],
      },
      {
        captionEn: 'The 3 System Buses Connecting CPU, Memory & I/O (Lec 2, p. 4)',
        captionAr: 'النواقل الثلاثة للنظام (System Buses — المحاضرة 2 ص 4)',
        headersEn: ['Bus Name', 'Direction', 'What It Carries'],
        headersAr: ['اسم الناقل', 'الاتجاه', 'ماذا ينقل؟'],
        rowsEn: [
          ['Data Bus', 'Bidirectional (↔)', 'Actual binary data and program instructions moving between CPU, RAM, and I/O devices.'],
          ['Address Bus', 'Unidirectional (CPU →)', 'Memory location addresses specifying *where* to read from or write to in RAM/I/O.'],
          ['Control Bus', 'Control Signals (↔)', 'Timing clock pulses and command signals (Memory Read, Memory Write, Interrupts, Status).'],
        ],
        rowsAr: [
          ['ناقل البيانات (Data Bus)', 'ثنائي الاتجاه (↔)', 'البيانات الثنائية الفعلية وتعليمات البرامج رايح جاي بين المعالج والرام ووحدات الإدخال/الإخراج.'],
          ['ناقل العناوين (Address Bus)', 'أحادي الاتجاه (من CPU →)', 'عناوين المواقع في الذاكرة لتحديد *أين* سيتم القراءة أو الكتابة.'],
          ['ناقل التحكم (Control Bus)', 'إشارات تحكم (↔)', 'إشارات التزامن (Clock) وأوامر القراءة والكتابة والمقاطعات (Interrupts).'],
        ],
      },
    ],
    keyPointsEn: [
      '**CU** directs & decodes; **ALU** calculates & compares; **Registers** hold active operands/addresses; **Cache** minimizes slow trips to RAM.',
      'Only the **Data Bus** moves data in both directions between CPU and Memory; the **Address Bus** carries addresses out from the CPU.',
    ],
    keyPointsAr: [
      '**CU** توجّه وتفك الشفرة؛ **ALU** تحسب وتقارن؛ **Registers** مسودة فورية داخل المعالج؛ **Cache** تقلّل الرجوع البطيء للرام.',
      '**ناقل البيانات** ثنائي الاتجاه (↔)، بينما **ناقل العناوين** أحادي الاتجاه يخرج من المعالج لتحديد العنوان المطلوب.',
    ],
  },
  {
    number: '9.2',
    titleEn: 'The 4-Step Instruction Cycle & Processor Performance Factors',
    titleAr: 'دورة تنفيذ التعليمات (4 خطوات) وعوامل أداء المعالج',
    sourceRef: 'Lec 2 (pp. 6–8) · Lab 01 (p. 8)',
    summaryEn:
      'Every single machine instruction runs through a continuous 4-step heartbeat—Fetch, Decode, Execute, Writeback—and how fast a CPU completes billions of these cycles depends on 4 key hardware factors: Clock Speed, Core Count, Threads (SMT), and Cache Size.',
    summaryAr:
      'كل تعليمة برمجية داخل المعالج بتتنفّذ في دورة مستمرة من 4 خطوات — الجلب (`Fetch`)، فك التشفير (`Decode`)، التنفيذ (`Execute`)، والكتابة (`Writeback`) — وسرعة المعالج في إنجاز مليارات الدورات تعتمد على 4 عوامل رئيسية: تردد الساعة، عدد الأنوية، المسارات (`Threads`)، وحجم الكاش.',
    paragraphsEn: [
      'Even a tiny C++ line like `z = x + y;` compiles into machine instructions that the CPU executes one cycle at a time. The **Program Counter (PC)** register tracks the memory address of the *next* instruction to fetch so the CPU never loses its place.',
      'When shopping for a laptop or evaluating C++ compilation speed (Lab 01 p. 8), never look at Gigahertz (`GHz`) alone! Single-core clock speed drives sequential work, **multi-core** processors run parallel tasks simultaneously, **Hyper-Threading / SMT** lets each physical core handle 2 logical threads, **Cache** keeps hot data close, and the **Instruction Set Architecture** (`x86-64` vs `ARM`) defines how instructions are encoded.',
    ],
    paragraphsAr: [
      'حتى سطر C++ صغير زي `z = x + y;` بيتحوّل لتعليمات آلة بينفّذها المعالج خطوة بخطوة. مسجل اسمه **عداد البرنامج (`Program Counter - PC`)** بيحتفظ دايمًا بعنوان التعليمة *التالية* عشان المعالج ما يتوهش أبدًا.',
      'ولما تيجي تقارن بين معالجين أو تختار لابتوب للبرمجة (Lab 01 ص 8)، متبصّش على الجيجاهرتز (`GHz`) لوحدها! سرعة التردد بتسرّع المهمة الواحدة، لكن **تعدد الأنوية (Cores)** بيشغّل مهام متوازية، وتقنية **تعدد المسارات (`Hyper-Threading / SMT`)** بتخلّي النواة الواحدة تدير مسارين منطقيين، وحجم **الكاش** بيقلل الانتظار، و**المعمارية (`x86-64` ضد `ARM`)** بتحدد لغة التعليمات الداخلية.',
    ],
    steps: [
      {
        badge: '01 · Fetch',
        titleEn: 'Fetch Instruction',
        titleAr: 'الجلب (Fetch)',
        detailEn: 'The CPU reads the next instruction from RAM/Cache using the address held in the **Program Counter (`PC`)**, then increments `PC`.',
        detailAr: 'يجلب المعالج التعليمة التالية من الرام/الكاش باستخدام العنوان الموجود في **عداد البرنامج (`PC`)** ثم يزيد الـ `PC` للتعليمة اللي بعدها.',
      },
      {
        badge: '02 · Decode',
        titleEn: 'Decode Instruction',
        titleAr: 'فك التشفير (Decode)',
        detailEn: 'The **Control Unit (CU)** interprets the binary opcode to determine *what* operation is required and *which* registers/data are needed.',
        detailAr: 'تقوم **وحدة التحكم (`CU`)** بتحليل كود العملية الثنائي لمعرفة نوع العملية المطلوبة وأي مسجلات أو بيانات ستُستخدم.',
      },
      {
        badge: '03 · Execute',
        titleEn: 'Execute Operation',
        titleAr: 'التنفيذ (Execute)',
        detailEn: 'The **ALU** (or control/data transfer unit) actually carries out the math, logic comparison, or memory transfer.',
        detailAr: 'تقوم **وحدة الحساب والمنطق (`ALU`)** بتنفيذ العملية الحسابية أو المنطقية أو نقل البيانات فعليًا.',
      },
      {
        badge: '04 · Writeback',
        titleEn: 'Writeback (Store Result)',
        titleAr: 'حفظ النتيجة (Writeback)',
        detailEn: 'The computed result is written back into a CPU **Register** or **Main Memory (RAM)**, completing the cycle.',
        detailAr: 'تُكتب النتيجة النهائية مرة أخرى في أحد **مسجلات المعالج** أو في **الذاكرة الرئيسية (RAM)** لتبدأ الدورة التالية.',
      },
    ],
    tables: [
      {
        captionEn: 'The 4 Processor Performance Factors + Architecture (Lec 2 p. 8 & Lab 01 p. 8)',
        captionAr: 'العوامل الأربعة لأداء المعالج + المعمارية (المحاضرة 2 ص 8 و Lab 01)',
        headersEn: ['Factor', 'Unit / Spec', 'How It Boosts Performance'],
        headersAr: ['العامل', 'الوحدة / المواصفة', 'تأثيره على الأداء'],
        rowsEn: [
          ['1. Clock Speed (Frequency)', '`GHz` (billions of cycles/sec)', 'Higher clock = more cycles per second (e.g. `3.5 GHz` = 3.5 billion cycles/sec). Directly accelerates single-threaded work & C++ compilation.'],
          ['2. Number of Cores', 'e.g., 4, 8, 16+ physical cores', 'Each core is an independent processing unit; more cores allow true parallel multitasking & multi-file builds.'],
          ['3. Threads (Hyper-Threading / SMT)', 'Typically 2 threads per core', 'Simultaneous Multithreading allows one physical core to juggle two instruction streams, keeping execution units busy.'],
          ['4. Cache Size (L1 / L2 / L3)', 'KB (L1/L2) to tens of MB (L3)', 'Larger on-chip cache holds more active data/instructions, dramatically reducing slow trips to main RAM.'],
          ['Architecture (Lab 01)', '`x86-64` vs `ARM`', 'Defines the processor\'s native instruction set (`x86-64` common in Intel/AMD PCs; `ARM` dominant in phones & Apple Silicon).'],
        ],
        rowsAr: [
          ['1. سرعة الساعة (Clock Speed)', '`GHz` (مليار دورة/ثانية)', 'كلما زاد التردد زادت الدورات في الثانية (`3.5 GHz` = 3.5 مليار دورة/ثانية)، وده بيسرّع المهام التسلسلية والترجمة.'],
          ['2. عدد الأنوية (Cores)', 'مثل 4 أو 8 أو 16 نواة فعلية', 'كل نواة هي معالج مستقل؛ زيادة الأنوية تسمح بتنفيذ مهام متعددة بالتوازي الحقيقي.'],
          ['3. المسارات (Threads / SMT)', 'عادةً مساران لكل نواة', 'تقنية Hyper-Threading / SMT تتيح للنواة الواحدة التعامل مع مسارين منطقيين معًا لتقليل وقت الخمول.'],
          ['4. حجم الكاش (Cache Size)', 'من KB في L1/L2 إلى عشرات MB في L3', 'كلما كبر الكاش قلّ احتياج المعالج للرجوع إلى الرام الأبطأ بكثير.'],
          ['المعمارية (Lab 01)', '`x86-64` ضد `ARM`', 'مجموعة التعليمات الأساسية للمعالج (`x86-64` في أغلب حواسيب Intel/AMD، و `ARM` في الهواتف وأجهزة Apple Silicon).'],
        ],
      },
    ],
    keyPointsEn: [
      'Memorize the exact order of the Instruction Cycle: **Fetch → Decode → Execute → Writeback**.',
      'A `4-core` CPU with Hyper-Threading (SMT) exposes `8 logical threads` to the Operating System.',
    ],
    keyPointsAr: [
      'احفظ الترتيب الدقيق لدورة التعليمات: **Fetch ← Decode ← Execute ← Writeback**.',
      'معالج بـ `4` أنوية فعلية مع Hyper-Threading (SMT) بيظهر لنظام التشغيل كـ `8` مسارات (`Threads`).',
    ],
  },
  {
    number: '9.3',
    titleEn: 'Primary Memory: RAM, ROM & Cache',
    titleAr: 'الذاكرة الأساسية (Primary Memory): RAM و ROM و Cache',
    sourceRef: 'Lec 2 (pp. 9–10) · Lab 01 (p. 9)',
    summaryEn:
      'Primary Memory is the fast memory directly accessible by the CPU. It includes volatile RAM (active workspace), non-volatile ROM (permanent startup firmware), and ultra-fast on-chip Cache (L1/L2/L3).',
    summaryAr:
      'الذاكرة الأساسية (Primary Memory) هي الذاكرة السريعة التي يصل إليها المعالج مباشرةً، وتشمل: **RAM** المتطايرة (مساحة العمل النشطة)، و**ROM** غير المتطايرة (تعليمات الإقلاع الثابتة)، و**Cache** فائقة السرعة داخل المعالج.',
    paragraphsEn: [
      '**RAM (Random Access Memory)** is your computer\'s active workspace. Whenever you open Windows, Chrome, or your C++ IDE, the OS loads them into RAM so the CPU can read and write their data rapidly. Because RAM is **volatile**, everything inside it vanishes the instant power is turned off.',
      '**ROM (Read-Only Memory)** is **non-volatile**—its contents remain intact even without electricity. It permanently stores low-level startup firmware (**BIOS / UEFI**) that wakes up your hardware and finds the operating system every time you press the power button.',
      '**RAM Sizing Guide for CS Students (Lab 01 p. 9):** `8 GB` is only an entry baseline for basic browsing/text editing; **`16 GB` is the optimal standard** for C++ IDEs, compilers, and student virtual machines; **`32 GB+`** targets heavy workloads like multiple VMs, AI model training, and 3D rendering.',
    ],
    paragraphsAr: [
      'ذاكرة **RAM (ذاكرة الوصول العشوائي)** هي "مكتب العمل النشط" للكمبيوتر. أول ما تفتح نظام التشغيل أو المتصفح أو برنامج كتابة الكود، بيتحمّلوا جوه الرام عشان المعالج يقرأ ويكتب فيهم بسرعة. ولأن الرام **متطايرة (Volatile)**، كل اللي فيها بيتمسح فور انقطاع الكهرباء.',
      'أما ذاكرة **ROM (ذاكرة القراءة فقط)** فهي **غير متطايرة (Non-Volatile)** — بياناتها تفضل محفوظة حتى لو الكهرباء اتفصلت. وظيفتها حفظ برمجيات الإقلاع الأساسية (**BIOS / UEFI**) اللي بتفحص الهاردوير وتشغّل نظام التشغيل أول ما تدوس زر الباور.',
      '**دليل اختيار حجم الرام لطلبة حاسبات (Lab 01 ص 9):** حجم `8 GB` مناسب فقط للتصفح والكتابة البسيطة؛ **`16 GB` هو المعيار المثالي** للبرمجة وترجمة C++ وتشغيل بيئات التطوير؛ و **`32 GB+`** للأعمال الثقيلة زي الآلات الافتراضية وتدريب نماذج الذكاء الاصطناعي والـ 3D.',
    ],
    tables: [
      {
        captionEn: 'Detailed Comparison: RAM vs ROM (Official Lec 2, p. 10)',
        captionAr: 'مقارنة شاملة: RAM ضد ROM (المحاضرة 2 — ص 10)',
        headersEn: ['Feature', 'RAM (Random Access Memory)', 'ROM (Read-Only Memory)'],
        headersAr: ['وجه المقارنة', 'RAM (ذاكرة الوصول العشوائي)', 'ROM (ذاكرة القراءة فقط)'],
        rowsEn: [
          ['Nature of Data', 'Temporary working data: active OS, running applications, open files, program variables.', 'Permanent firmware & low-level startup instructions (`BIOS / UEFI`).'],
          ['Operations', 'Read **and** Write (data constantly changes during execution).', 'Primarily **Read-Only** (rarely modified, e.g., firmware flashing).'],
          ['Data Retention', '**Volatile** — all data is lost when power turns off.', '**Non-Volatile** — data stays permanently even without power.'],
          ['Typical Capacity', 'Large: `8 GB` to `64 GB+` in modern PCs.', 'Very small: just a few **Megabytes (`MB`)**.'],
          ['Primary Use', 'Active multitasking workspace directly feeding the CPU.', 'Booting the computer and initializing core hardware at power-on.'],
        ],
        rowsAr: [
          ['طبيعة البيانات', 'بيانات عمل مؤقتة: نظام التشغيل النشط، التطبيقات المفتوحة، ومتغيرات البرامج.', 'برمجيات ثابتة (Firmware) وتعليمات الإقلاع الأولي (`BIOS / UEFI`).'],
          ['العمليات المسموحة', 'قراءة **وكتابة** (تتغير محتوياتها باستمرار أثناء التشغيل).', '**قراءة فقط** بشكل أساسي (لا تُعدّل إلا نادرًا عند تحديث الـ Firmware).'],
          ['الاحتفاظ بالبيانات', '**متطايرة (Volatile)** — تفقد كل محتوياتها فور انقطاع الكهرباء.', '**غير متطايرة (Non-Volatile)** — تحتفظ ببياناتها دائمًا حتى بدون كهرباء.'],
          ['السعة المعتادة', 'كبيرة: من `8 GB` إلى `64 GB+` في الأجهزة الحديثة.', 'صغيرة جدًا: بضعة **ميجابايت (`MB`)** فقط.'],
          ['الاستخدام الرئيسي', 'مساحة العمل النشطة لتعدد المهام وتغذية المعالج مباشرة.', 'إقلاع الحاسب وتهيئة الهاردوير عند تشغيل الجهاز.'],
        ],
      },
    ],
    keyPointsEn: [
      'RAM = **Volatile**, Read/Write, `8–64 GB+`, holds running apps; ROM = **Non-Volatile**, Read-Only, few `MB`, holds `BIOS/UEFI`.',
      'Cache (`L1` fastest/smallest → `L2` → `L3` largest/shared) sits directly on the CPU chip and is faster than RAM.',
    ],
    keyPointsAr: [
      'الـ **RAM** متطايرة + قراءة/كتابة + سعة `8–64 GB+`؛ الـ **ROM** غير متطايرة + قراءة فقط + بضعة `MB` + فيها `BIOS/UEFI`.',
      'الكاش (`L1` الأسرع والأصغر ← `L2` ← `L3` الأكبر والمشترك) موجودة على شريحة المعالج وأسرع بكتير من الرام.',
    ],
  },
  {
    number: '9.4',
    titleEn: 'Secondary Storage, Data Flow & Detailed 5-Point SSD vs HDD Comparison',
    titleAr: 'التخزين الثانوي وتدفق البيانات ومقارنة الـ 5 نقاط بين SSD و HDD',
    sourceRef: 'Lec 2 (pp. 11–15)',
    summaryEn:
      'Secondary Storage (HDD, SSD, USB Flash) preserves your OS, programs, and files permanently without power. Crucially, the CPU cannot access secondary storage directly—data must first be copied into Main Memory (RAM).',
    summaryAr:
      'التخزين الثانوي (`HDD`, `SSD`, `USB Flash`) يحفظ نظام التشغيل وبرامجك وملفاتك بشكل دائم حتى بدون كهرباء. والقاعدة الذهبية: **المعالج لا يصل للتخزين الثانوي مباشرةً** — لازم البيانات تتنقل الأول إلى الذاكرة الرئيسية (`RAM`)!',
    paragraphsEn: [
      'Why do we need both Primary Memory and Secondary Storage? Because Primary Memory (RAM) is fast but expensive and loses everything on shutdown, whereas Secondary Storage is **non-volatile** (permanent) and offers huge capacity at lower cost—at the trade-off of slower access speeds.',
      'Look closely at the **Data Flow Rule (Lec 2 p. 15)**: `Secondary Storage (HDD/SSD)` → *(Data Transfer)* → `Main Memory (RAM)` → *(Direct Access)* → `CPU`. Every time you double-click a `.exe` file, the OS transfers it from your SSD/HDD into RAM before the CPU fetches its very first instruction!',
    ],
    paragraphsAr: [
      'ليه بنحتاج ذاكرة أساسية وتخزين ثانوي مع بعض؟ لأن الذاكرة الأساسية (`RAM`) سريعة جدًا لكنها غالية وبتفقد بياناتها مع قفل الجهاز، بينما التخزين الثانوي **غير متطاير (دائم)** وسعته ضخمة بسعر أقل — لكنه أبطأ في الوصول.',
      'احفظ **قاعدة تدفق البيانات (محاضرة 2 ص 15)**: `Secondary Storage (HDD/SSD)` ← *(نقل البيانات)* ← `Main Memory (RAM)` ← *(وصول مباشر)* ← `CPU`. كل مرة تفتح فيها برنامج، نظام التشغيل بينسخه من القرص الصلب إلى الرام الأول قبل ما المعالج ينفّذ أول تعليمة!',
    ],
    tables: [
      {
        captionEn: 'Full 5-Criterion Comparison: HDD vs SSD (Official Lec 2, pp. 12–14)',
        captionAr: 'المقارنة الكاملة بـ 5 معايير: HDD ضد SSD (المحاضرة 2 — ص 12–14)',
        headersEn: ['Criterion', 'HDD (Hard Disk Drive)', 'SSD (Solid State Drive)'],
        headersAr: ['معيار المقارنة', 'القرص الميكانيكي (HDD)', 'قرص الحالة الصلبة (SSD)'],
        rowsEn: [
          ['1. Technology & Mechanism', 'Magnetic spinning platters + mechanical moving read/write arm.', 'Purely electronic **NAND Flash** memory chips; **zero moving parts**.'],
          ['2. Speed (Sequential)', 'Slow: **`80 – 160 MB/s`** (limited by physical spin & seek latency).', '**SATA SSD:** `500 – 600 MB/s` · **NVMe M.2 Gen 3:** `> 3,500 MB/s` · **Gen 4:** `> 7,000 MB/s` · **Gen 5:** up to **`14,000 MB/s`**!'],
          ['3. Durability & Reliability', 'Fragile — drops, shocks, or vibration can crash the read head into platters and cause data loss.', 'Highly resistant to physical shocks, drops, and vibration (ideal for laptops).'],
          ['4. Noise & Power', 'Audible humming/clicking from spinning motor; consumes more electrical power & generates heat.', 'Completely **silent**; lower power consumption → noticeably longer laptop battery life.'],
          ['5. Cost & Capacity', 'Lowest cost per GB; economical for massive archiving (`4 TB`, `8 TB+`).', 'Higher cost per GB (though falling rapidly); best for OS, compilers, apps, and active projects.'],
        ],
        rowsAr: [
          ['1. التقنية وآلية العمل', 'أقراص مغناطيسية دوّارة + ذراع ميكانيكي متحرك للقراءة والكتابة.', 'شرائح إلكترونية من نوع **NAND Flash**؛ **بدون أي أجزاء متحركة**.'],
          ['2. السرعة', 'بطيء: **`80 – 160 MB/s`** (محدود بسرعة الدوران وحركة الذراع).', '**SATA SSD:** `500 – 600 MB/s` · **NVMe M.2 Gen 3:** `> 3,500 MB/s` · **Gen 4:** `> 7,000 MB/s` · **Gen 5:** حتى **`14,000 MB/s`**!'],
          ['3. المتانة والاعتمادية', 'حسّاس للصدمات والسقوط والاهتزاز مما قد يتلف الأقراص ويفقد البيانات.', 'مقاوم جدًا للصدمات والاهتزاز (مثالي للابتوبات).'],
          ['4. الضوضاء واستهلاك الطاقة', 'يصدر صوت طنين/نقر من الموتور ويستهلك طاقة أعلى.', '**صامت تمامًا** ويستهلك طاقة أقل مما يطيل عمر بطارية اللابتوب.'],
          ['5. التكلفة والسعة', 'أرخص سعر لكل جيجابايت؛ ممتاز للأرشفة الضخمة (`4 TB`, `8 TB+`).', 'سعر أعلى لكل جيجابايت؛ الأفضل لنظام التشغيل والبرامج والمشاريع النشطة.'],
        ],
      },
    ],
    keyPointsEn: [
      'Memorize the exact speed tiers from Lec 2: HDD `80–160 MB/s` < SATA SSD `500–600 MB/s` < NVMe Gen3 `>3,500` < Gen4 `>7,000` < Gen5 `up to 14,000 MB/s`.',
      'CPU accesses **RAM directly**, NEVER HDD/SSD directly!',
    ],
    keyPointsAr: [
      'احفظ مستويات السرعة بالضبط من محاضرة 2: HDD `80–160 MB/s` < SATA SSD `500–600 MB/s` < NVMe Gen3 `>3,500` < Gen4 `>7,000` < Gen5 `حتى 14,000 MB/s`.',
      'المعالج يصل إلى **RAM مباشرة**، ولا يصل أبدًا إلى HDD/SSD مباشرة!',
    ],
  },
  {
    number: '9.5',
    titleEn: 'The 5-Level Memory Hierarchy & 5-Layer PC Internal Breakdown',
    titleAr: 'هرم الذاكرة (5 مستويات) وطبقات الهاردوير الـ 5 داخل الكمبيوتر',
    sourceRef: 'Lec 2 (pp. 17–18)',
    summaryEn:
      'Computer designers organize storage as a 5-level pyramid balancing speed, cost, and capacity: moving UP means faster, smaller, and pricier; moving DOWN means slower, larger, and cheaper per byte.',
    summaryAr:
      'مهندسو الحاسب بينظّموا التخزين في صورة هرم من 5 مستويات يوازن بين السرعة والتكلفة والسعة: كل ما نطلع **لفوق** الذاكرة تبقى أسرع وأصغر وأغلى، وكل ما ننزل **لتحت** تبقى أبطأ وأكبر وأرخص.',
    paragraphsEn: [
      'Why doesn\'t a PC just have 2 TB of CPU Registers? Because Registers cost millions of times more per byte than SSDs and cannot physically fit near the ALU. The **5-Level Memory Hierarchy** solves this by placing tiny ultra-fast memories closest to the CPU and massive economical storage further away.',
      'Inside a desktop tower, Lec 2 (p. 18) also groups all physical hardware into **5 clean functional layers**—Cooling, Motherboard, Graphics, Storage, and Power—making it easy to understand how every internal part fits together.',
    ],
    paragraphsAr: [
      'ليه ما نعملش الكمبيوتر كله `2 TB` من الـ Registers؟ لأن المسجلات أغلى بملايين المرات لكل بايت وما ينفعش فيزيائيًا تتسع جنب المعالج. **هرم الذاكرة ذو الـ 5 مستويات** بيحل المشكلة بوضع الذاكرة الأسرع والأصغر أقرب للمعالج، والتخزين الضخم الأرخص أبعد عنه.',
      'وفي المحاضرة 2 (ص 18) بنقسّم المكونات الداخلية لكيسة الكمبيوتر كمان إلى **5 طبقات وظيفية واضحة** (التبريد، اللوحة الأم، الرسوميات، التخزين، والطاقة) عشان الصورة الهندسية للجهاز تكون مكتملة.',
    ],
    steps: [
      {
        badge: 'Level 1 (Top)',
        titleEn: 'CPU Registers',
        titleAr: 'المستوى 1 (القمة): مسجلات المعالج (CPU Registers)',
        detailEn: 'Fastest possible access (sub-nanosecond), smallest capacity (bytes/kilobytes), located right inside the CPU core.',
        detailAr: 'الأسرع على الإطلاق (أقل من نانو ثانية)، وأصغر سعة (بايتات)، موجودة داخل نواة المعالج مباشرة.',
      },
      {
        badge: 'Level 2',
        titleEn: 'Cache Memory (L1 / L2 / L3)',
        titleAr: 'المستوى 2: الذاكرة المخبئية (Cache L1 / L2 / L3)',
        detailEn: 'Ultra-fast on-chip SRAM buffer (KB to tens of MB) holding the most frequently accessed instructions and data.',
        detailAr: 'ذاكرة سريعة جدًا على شريحة المعالج (من KB لعشرات MB) تخزّن البيانات والتعليمات الأكثر تكرارًا.',
      },
      {
        badge: 'Level 3',
        titleEn: 'Primary Memory (RAM / ROM)',
        titleAr: 'المستوى 3: الذاكرة الأساسية (RAM / ROM)',
        detailEn: 'Main working memory (8–64 GB+ volatile RAM + MBs of boot ROM) accessed directly by the CPU over the memory bus.',
        detailAr: 'ذاكرة العمل الرئيسية (`8–64 GB+` رام متطايرة + ROM للإقلاع) ويصل إليها المعالج مباشرة.',
      },
      {
        badge: 'Level 4',
        titleEn: 'Secondary Storage (SSD / HDD)',
        titleAr: 'المستوى 4: التخزين الثانوي (SSD / HDD)',
        detailEn: 'Permanent local storage (hundreds of GB to many TB); non-volatile and much slower than RAM.',
        detailAr: 'التخزين المحلي الدائم (من مئات GB لعدة TB)؛ غير متطاير وأبطأ بكثير من الرام.',
      },
      {
        badge: 'Level 5 (Base)',
        titleEn: 'Cloud Storage',
        titleAr: 'المستوى 5 (القاعدة): التخزين السحابي (Cloud Storage)',
        detailEn: 'Virtually unlimited remote storage accessed over the Internet (slowest latency, accessible anywhere, ideal for backup & sharing).',
        detailAr: 'سعة شبه غير محدودة عبر الإنترنت (الأبطأ في زمن الوصول، لكنه متاح من أي مكان وممتاز للنسخ الاحتياطي).',
      },
    ],
    tables: [
      {
        captionEn: 'The 5 Internal Hardware Layers of a PC (Lec 2, p. 18)',
        captionAr: 'الطبقات الـ 5 للهاردوير الداخلي في الكمبيوتر (المحاضرة 2 — ص 18)',
        headersEn: ['Layer', 'Physical Components Included'],
        headersAr: ['الطبقة', 'المكونات المادية الموجودة بها'],
        rowsEn: [
          ['1. Cooling Layer', 'Airflow mesh, case fans, liquid radiator, and CPU cooler—prevents thermal throttling.'],
          ['2. Motherboard Layer', 'Main printed circuit board (`Motherboard`), CPU socket, RAM DIMM slots, and onboard M.2 SSD slots.'],
          ['3. Graphics Layer', 'Discrete GPU card installed into high-bandwidth `PCIe` expansion slots.'],
          ['4. Storage Layer', '`3.5"` mechanical HDDs, `2.5"` SATA SSDs, and ultra-fast `M.2 NVMe` SSD drives.'],
          ['5. Power Layer', 'Power Supply Unit (`PSU`) and power cables converting AC wall electricity to regulated DC rails.'],
        ],
        rowsAr: [
          ['1. طبقة التبريد (Cooling Layer)', 'شبك التهوية، مراوح الكيسة، المبرد المائي/الهوائي (Radiator & CPU Cooler) لمنع ارتفاع الحرارة.'],
          ['2. طبقة اللوحة الأم (Motherboard Layer)', 'اللوحة الأم، مقبس المعالج (CPU)، شقوق الرام (RAM)، ومنافذ M.2 SSD.'],
          ['3. طبقة الرسوميات (Graphics Layer)', 'كارت الشاشة المنفصل (GPU) المثبت في شقوق التوسعة السريعة `PCIe`.'],
          ['4. طبقة التخزين (Storage Layer)', 'أقراص `3.5"` HDD، وأقراص `2.5"` SATA SSD، وشرائح `M.2 NVMe SSD`.'],
          ['5. طبقة الطاقة (Power Layer)', 'مزود الطاقة (`PSU`) والكابلات التي تحوّل كهرباء الحائط إلى جهود مستقرة لجميع القطع.'],
        ],
      },
    ],
    keyPointsEn: [
      'Golden pyramid rule (Lec 2 p. 17): **Up = faster, smaller, more expensive per byte; Down = slower, larger, cheaper per byte**.',
      'Exact 5-level order from fastest to slowest: **Registers → Cache → RAM/ROM → Secondary (SSD/HDD) → Cloud**.',
    ],
    keyPointsAr: [
      'قاعدة الهرم الذهبية (محاضرة 2 ص 17): **أعلى = أسرع وأصغر وأغلى؛ أسفل = أبطأ وأكبر وأرخص**.',
      'الترتيب الدقيق من الأسرع للأبطأ: **Registers ← Cache ← RAM/ROM ← SSD/HDD ← Cloud**.',
    ],
  },
  {
    number: '9.6',
    titleEn: 'GPU Deep Dive & CPU vs GPU Architecture',
    titleAr: 'معالج الرسوميات (GPU) والمقارنة الشاملة بين CPU و GPU',
    sourceRef: 'Lec 2 (pp. 19–21) · Lab 01 (p. 11)',
    summaryEn:
      'A Graphics Processing Unit (GPU) is a specialized parallel processor packing hundreds or thousands of smaller cores designed to run the exact same mathematical operation across massive amounts of data simultaneously—powering 3D graphics, gaming, and modern AI/ML.',
    summaryAr:
      'وحدة معالجة الرسوميات (`GPU`) هي معالج متخصص في المعالجة المتوازية بيحتوي على مئات أو آلاف الأنوية الصغيرة المصممة لتنفيذ نفس العملية الحسابية على كميات ضخمة من البيانات في وقت واحد — وده سر قوته في الجرافيكس والألعاب والذكاء الاصطناعي.',
    paragraphsEn: [
      'Originally built to accelerate pixel and frame-buffer calculations for 3D visuals, GPUs turned out to be phenomenal at **AI & Machine Learning**, **Data Science**, **Video Editing/Rendering**, and **Scientific Simulations**—anywhere millions of matrix multiplications can happen in parallel.',
      'GPUs come in two physical forms (Lec 2 p. 19 & Lab 01 p. 11): **Integrated GPU (`iGPU`)**, built directly onto the CPU die, sharing system RAM, consuming little power (sufficient for introductory C++, IDEs, and video playback); and **Discrete GPU (`dGPU`)**, a standalone expansion card (NVIDIA/AMD) with its own high-bandwidth **dedicated `VRAM`** and cooling fans (essential for 3D modeling, CUDA programming, gaming, and AI training).',
      '**How CPU and GPU Work Together (Lec 2 p. 21):** They are partners, not rivals! The **CPU acts as the Project Manager** running the OS, complex branching logic, and sequential control, while offloading massive repetitive parallel math to the **GPU** and collecting the finished results.',
    ],
    paragraphsAr: [
      'رغم إن الـ GPU اتصمّم في الأصل لتسريع حسابات البكسل ومخزن الإطارات (`Frame Buffer`) للرسوميات ثلاثية الأبعاد، لكنه أثبت تفوقًا مذهلًا في **الذكاء الاصطناعي وتعلّم الآلة (AI/ML)**، و**علم البيانات**، و**مونتاج الفيديو**، و**التعدين والمحاكاة العلمية** — أي مجال فيه ملايين عمليات المصفوفات المتوازية.',
      'يوجد نوعان من كروت الشاشة (محاضرة 2 ص 19 و Lab 01 ص 11): **مدمج (`iGPU`)** داخل شريحة المعالج ويشارك الرام الأساسية ويوفّر البطارية (كافٍ تمامًا لبرمجة C++ الأساسية)، و**منفصل (`dGPU`)** كارت مستقل من NVIDIA/AMD بذاكرة **`VRAM` مخصصة** وتبريد مستقل (ضروري للألعاب، التصميم ثلاثي الأبعاد، برمجة CUDA، وتدريب الذكاء الاصطناعي).',
      '**كيف يعمل CPU و GPU معًا (محاضرة 2 ص 21):** هما شريكان مش متنافسين! الـ **CPU هو مدير المشروع** اللي بيدير نظام التشغيل والمنطق المعقد والقرارات المتسلسلة، وبيبعث الحسابات المتوازية الضخمة للـ **GPU** ينجزها دفعة واحدة ويرجّعله النتائج.',
    ],
    analogy: {
      titleEn: 'Official Lec 2 Analogy: Master Chef (CPU) vs Army of 1,000 Line Cooks (GPU)',
      titleAr: 'تشبيه المحاضرة الرسمي: الشيف الماهر (CPU) ضد جيش من 1,000 طباخ (GPU)',
      textEn:
        'A **CPU** is like a few **Master Chefs** who can quickly prepare complex, multi-step gourmet recipes one after another (low latency, high flexibility). A **GPU** is like an **Army of 1,000 Line Cooks**—each does simpler work, but together they can chop 10,000 onions at the exact same second (massive parallel throughput)!',
      textAr:
        'المعالج **CPU** زي **شيف عالمي ماهر** يقدر يطبخ وصفات معقدة ومتنوعة بسرعة وذكاء خطوة ورا خطوة (زمن استجابة منخفض ومرونة عالية). أما الـ **GPU** فهو زي **جيش من 1,000 مساعد طباخ** — كل واحد بيعمل مهمة أبسط، لكن كلهم مع بعض يقطّعوا 10,000 بصلة في نفس الثانية (إنتاجية متوازية هائلة)!',
    },
    tables: [
      {
        captionEn: 'Side-by-Side Comparison: CPU vs GPU (Official Lec 2, p. 20)',
        captionAr: 'مقارنة وجهاً لوجه: CPU ضد GPU (المحاضرة 2 — ص 20)',
        headersEn: ['Feature', 'CPU (Central Processing Unit)', 'GPU (Graphics Processing Unit)'],
        headersAr: ['وجه المقارنة', 'المعالج المركزي (CPU)', 'معالج الرسوميات (GPU)'],
        rowsEn: [
          ['Core Count', 'Few powerful, complex cores (typically `4 – 24` cores).', 'Hundreds to **thousands** of smaller, simpler cores.'],
          ['Processing Style', '**Sequential processing** optimized for **low latency** (finishing one tricky task fast).', '**Parallel processing** optimized for **high throughput** (doing thousands of simple tasks at once).'],
          ['Primary Focus', 'General-purpose computing: OS, logic branching, compilers, databases, system coordination.', '3D rendering, gaming, AI/ML neural networks, matrix math, video editing, data science.'],
          ['Memory Access', 'Large multi-level caches + direct access to system `RAM`.', 'High-bandwidth dedicated `VRAM` (on discrete cards) or shared RAM (`iGPU`).'],
        ],
        rowsAr: [
          ['عدد الأنوية', 'عدد قليل من الأنوية القوية والمعقدة (عادةً `4 – 24` نواة).', 'مئات إلى **آلاف** الأنوية الأصغر والأبسط.'],
          ['أسلوب المعالجة', '**معالجة تسلسلية (Sequential)** تركز على **أقل زمن استجابة (Low Latency)**.', '**معالجة متوازية (Parallel)** تركز على **أعلى إنتاجية (High Throughput)** في نفس اللحظة.'],
          ['الاستخدام الأساسي', 'المهام العامة: نظام التشغيل، المنطق والتفرعات، المترجمات، وإدارة الجهاز.', 'الرسوميات 3D، الألعاب، شبكات الذكاء الاصطناعي، المصفوفات، ومونتاج الفيديو.'],
          ['الذاكرة', 'كاش كبير متعدد المستويات + وصول مباشر لـ `RAM` النظام.', 'ذاكرة **`VRAM` مخصصة** فائقة السرعة (في المنفصل) أو مشاركة الرام (في المدمج).'],
        ],
      },
    ],
    keyPointsEn: [
      '**CPU** = few powerful cores, low-latency sequential execution, "Master Chef / Project Manager".',
      '**GPU** = thousands of smaller cores, high-throughput parallel execution, "Army of 1,000 Line Cooks".',
      '**iGPU** shares system RAM (battery-friendly); **dGPU** has dedicated `VRAM` and cooling for AI/3D workloads.',
    ],
    keyPointsAr: [
      '**CPU** = أنوية قليلة قوية + تسلسلي + زمن استجابة منخفض ("الشيف الماهر / مدير المشروع").',
      '**GPU** = آلاف الأنوية الصغيرة + متوازي + إنتاجية ضخمة ("جيش الـ 1,000 طباخ").',
      '**iGPU** يشارك رام الجهاز؛ **dGPU** له ذاكرة `VRAM` وتبريد مستقل للذكاء الاصطناعي والـ 3D.',
    ],
  },
];

export const CS10_SECTIONS: ModuleSection[] = [
  {
    number: '10.1',
    titleEn: 'Bits, Bytes & Data Storage Units (Base 1024)',
    titleAr: 'البت والبايت ووحدات قياس التخزين (أساس 1024)',
    sourceRef: 'Lec 2 (p. 16) · Lec 3 (p. 49)',
    summaryEn:
      'Every piece of text, sound, image, and C++ instruction inside a computer is built out of Bits (0 or 1). Eight bits form one Byte (enough for one ASCII character), and larger storage units scale by powers of 2 (`1,024 = 2¹⁰`).',
    summaryAr:
      'كل نص أو صوت أو صورة أو تعليمة برمجية داخل الكمبيوتر مبنية في النهاية من **بتات (Bits: `0` أو `1`)**. كل 8 بتات بتكوّن **بايت (Byte)** واحد (يكفي لحرف ASCII واحد)، والوحدات الأكبر تتضاعف بقوى العدد 2 (`1,024 = 2¹⁰`).',
    paragraphsEn: [
      'Why do computers use binary (`0` and `1`) instead of decimal (`0–9`)? Because modern electronics are built from billions of microscopic transistor switches that reliably hold two electrical states: **OFF (`0`)** and **ON (`1`)**. Distinguishing just two voltage states makes hardware vastly simpler, faster, and immune to small electrical noise.',
      'In computing architecture (Lec 2 p. 16 & Lec 3 p. 49), storage sizes step up in factors of **`1,024` (`2¹⁰`)** rather than `1,000`. To convert from a **smaller unit to a larger unit**, divide by `1,024` (or by `8` from Bits → Bytes); to convert from a **larger unit to a smaller unit**, multiply by `1,024` (or by `8` from Bytes → Bits).',
    ],
    paragraphsAr: [
      'ليه الكمبيوتر بيشتغل بالثنائي (`0` و `1`) مش بالعشري (`0–9`)؟ لأن الدوائر الإلكترونية مبنية من مليارات المفاتيح الدقيقة (Transistors) اللي بتميّز بسهولة وموثوقية بين حالتين كهربائيتين فقط: **مغلق (`0`)** و**مفتوح (`1`)**، وده بيخلي الجهاز أسرع وأكثر مقاومة للتشويش.',
      'في علوم الحاسب (محاضرة 2 ص 16 ومحاضرة 3 ص 49)، وحدات التخزين بتتضاعف بمعامل **`1,024` (`2¹⁰`)** مش `1,000`. عند التحويل من **وحدة أصغر لأكبر** نقسم على `1,024` (وعلى `8` من Bit إلى Byte)، ومن **أكبر لأصغر** نضرب في `1,024` (وفي `8` من Byte إلى Bit).',
    ],
    tables: [
      {
        captionEn: 'Data Storage Units Hierarchy & Real-World Scale (Lec 2 p. 16 & Lec 3 p. 49)',
        captionAr: 'سلم وحدات قياس البيانات وأمثلتها الواقعية (المحاضرة 2 ص 16 والمحاضرة 3 ص 49)',
        headersEn: ['Unit', 'Exact Size', 'What It Holds (Real Example)'],
        headersAr: ['الوحدة', 'الحجم الدقيق', 'أمثلة واقعية'],
        monoCols: [1],
        rowsEn: [
          ['Bit (`b`)', '`0` or `1`', 'The smallest possible unit of data — a single binary state (ON/OFF).'],
          ['Byte (`B`)', '`8 bits`', 'One single ASCII character — e.g., letter `\'A\'` = `01000001` (decimal `65`).'],
          ['Kilobyte (`KB`)', '`1,024 Bytes`', 'A short plain-text document or a tiny source code file.'],
          ['Megabyte (`MB`)', '`1,024 KB`', 'A high-resolution photo, a short MP3 audio song, or a small PDF.'],
          ['Gigabyte (`GB`)', '`1,024 MB`', 'A full HD movie, large desktop applications, or modern RAM modules (`16 GB`).'],
          ['Terabyte (`TB`)', '`1,024 GB`', 'Huge media libraries, enterprise archives, and modern SSD/HDD drives.'],
        ],
        rowsAr: [
          ['البت (Bit - `b`)', '`0` أو `1`', 'أصغر وحدة بيانات ممكنة — حالة ثنائية واحدة (مفتوح/مغلق).'],
          ['البايت (Byte - `B`)', '`8 bits`', 'حرف ASCII واحد — مثل حرف `\'A\'` الذي يُخزّن كـ `01000001` (العشري `65`).'],
          ['الكيلوبايت (`KB`)', '`1,024 Bytes`', 'ملف نصي قصير أو ملف كود مصدري صغير.'],
          ['الميجابايت (`MB`)', '`1,024 KB`', 'صورة عالية الدقة أو ملف صوتي MP3 أو كتاب PDF متوسط.'],
          ['الجيجابايت (`GB`)', '`1,024 MB`', 'فيلم عالي الجودة أو برنامج ضخم أو شريحة رام (`16 GB`).'],
          ['التيرابايت (`TB`)', '`1,024 GB`', 'مكتبات وسائط ضخمة وأرشيفات وأقراص التخزين الحديثة (`1 TB` / `2 TB`).'],
        ],
      },
    ],
    keyPointsEn: [
      'Watch capitalization: lowercase `b` = **bits**, uppercase `B` = **Bytes** (`1 B = 8 b`).',
      'Quick memory hook: `1 KB = 2¹⁰ B`, `1 MB = 2²⁰ B`, `1 GB = 2³⁰ B`, `1 TB = 2⁴⁰ B`.',
    ],
    keyPointsAr: [
      'خد بالك من حالة الحرف: `b` صغير يعني **Bit**، و `B` كبير يعني **Byte** (`1 B = 8 b`).',
      'قاعدة سريعة للقوى: `1 KB = 2¹⁰ B`، `1 MB = 2²⁰ B`، `1 GB = 2³⁰ B`، `1 TB = 2⁴⁰ B`.',
    ],
  },
  {
    number: '10.2',
    titleEn: 'How Does a Computer Understand a Keyboard Character? (4-Step Pipeline)',
    titleAr: 'كيف يفهم الكمبيوتر الحرف الذي تضغطه على الكيبورد؟ (4 خطوات)',
    sourceRef: 'Lec 3 (p. 8)',
    summaryEn:
      'Pressing a key on your keyboard does NOT immediately send the letter "A" to the screen—it triggers a precise 4-stage hardware-to-OS translation pipeline from physical electrical contact to a standardized binary character code.',
    summaryAr:
      'لما تضغط على زرار في الكيبورد، الجهاز مبيبعتش حرف "A" مباشرة للشاشة؛ بل بيحصل مسار دقيق من **4 خطوات** يبدأ بدائرة كهربائية بسيطة وينتهي بشفرة ثنائية قياسية (ASCII أو Unicode) بتظهر على الشاشة.',
    paragraphsEn: [
      'Beneath your keyboard keys lies an invisible criss-cross grid of wires (a row-and-column **matrix**). Each physical key sits at a unique `(row, column)` intersection. Only after the keyboard\'s microcontroller and your Operating System cooperate does that physical press turn into a human-readable character.',
    ],
    paragraphsAr: [
      'تحت أزرار الكيبورد فيه شبكة خفية من الأسلاك المتقاطعة (صفوف وأعمدة — **Grid Matrix**). كل زرار موجود عند تقاطع `(صف، عمود)` فريد. ومش بيظهر الحرف على الشاشة غير بعد تعاون المتحكم الدقيق في الكيبورد مع نظام التشغيل في 4 خطوات متتالية:',
    ],
    steps: [
      {
        badge: '01',
        titleEn: 'Circuit Closure (Electrical Contact)',
        titleAr: 'إغلاق الدائرة الكهربائية (Circuit Closure)',
        detailEn: 'Pressing a key physically connects a specific row and column inside the keyboard\'s internal grid matrix, generating an electrical signal.',
        detailAr: 'الضغط على المفتاح يوصل صفًا معينًا بعمود معين داخل مصفوفة الكيبورد، مما يُولّد إشارة كهربائية.',
      },
      {
        badge: '02',
        titleEn: 'Scan Code Generation',
        titleAr: 'توليد كود المسح (Scan Code Generation)',
        detailEn: 'The keyboard\'s built-in **microcontroller** detects which `(row, col)` closed and translates it into a unique hardware **Scan Code** identifying that physical key.',
        detailAr: 'يكتشف **المتحكم الدقيق (Microcontroller)** داخل الكيبورد موقع الإشارة ويحوّلها إلى **كود مسح فريد (`Scan Code`)** يعبّر عن هذا المفتاح.',
      },
      {
        badge: '03',
        titleEn: 'Signal Transmission',
        titleAr: 'إرسال الإشارة (Signal Transmission)',
        detailEn: 'The scan code travels as digital packets from the keyboard to the computer via a **USB cable** or **wireless link** (e.g., Bluetooth).',
        detailAr: 'يُرسل كود المسح إلى الكمبيوتر عبر كابل **USB** أو اتصال لاسلكي مثل **Bluetooth**.',
      },
      {
        badge: '04',
        titleEn: 'OS & Character Translation',
        titleAr: 'ترجمة نظام التشغيل للحرف (OS Translation)',
        detailEn: 'The **Operating System** maps the scan code (plus Shift/layout state) into a standardized character encoding—**ASCII** or **Unicode**—producing the final binary code displayed on screen.',
        detailAr: 'يقوم **نظام التشغيل (OS)** بترجمة كود المسح (مع مراعاة Shift ولغة الكتابة) إلى ترميز قياسي — **ASCII** أو **Unicode** — فيظهر الحرف النهائي على الشاشة.',
      },
    ],
    keyPointsEn: [
      'Memorize the exact 4-step sequence (Lec 3 p. 8): **Circuit Closure → Scan Code Generation → Signal Transmission → OS Character Translation**.',
      'Because the OS translates scan codes, the exact same physical keyboard can type English, Arabic, or French just by switching the OS keyboard layout!',
    ],
    keyPointsAr: [
      'احفظ الترتيب الرسمي للخطوات الأربعة (محاضرة 3 ص 8): **إغلاق الدائرة ← توليد Scan Code ← إرسال الإشارة ← ترجمة نظام التشغيل إلى ASCII/Unicode**.',
      'عشان نظام التشغيل هو اللي بيترجم الـ Scan Code، نفس الكيبورد المادي يقدر يكتب إنجليزي أو عربي أو فرنساوي بمجرد تغيير لغة الكتابة في النظام!',
    ],
  },
  {
    number: '10.3',
    titleEn: 'Character Encoding: ASCII vs Unicode (UTF-8) & Hex RGB Colors',
    titleAr: 'ترميز الحروف: ASCII ضد Unicode (UTF-8) وألوان الـ Hex',
    sourceRef: 'Lec 3 (pp. 9–10)',
    summaryEn:
      'Character encoding standards assign a unique numeric/binary code to every text symbol. Standard ASCII covers 128 English characters in 7 bits, while Unicode (UTF-8/16/32) covers over 1.4 million characters across every human language and emoji.',
    summaryAr:
      'معايير ترميز الحروف بتربط كل حرف أو رمز برقم ثنائي فريد. معيار **ASCII** القياسي يغطي 128 حرفًا إنجليزيًا في 7 بتات، بينما **Unicode** (`UTF-8/16/32`) يغطي أكثر من 1.4 مليون رمز لكل لغات العالم (بما فيها العربية) والإيموجي.',
    paragraphsEn: [
      'In **ASCII** (American Standard Code for Information Interchange), every English letter, digit, and basic punctuation mark has a fixed number stored in a byte. Notice a critical exam property from Lec 3 (p. 10): **uppercase letters (`A`–`Z`, codes `65`–`90`) have SMALLER numeric codes than lowercase letters (`a`–`z`, codes `97`–`122`)**—always differing by exactly **`32`** (`\'a\' - \'A\' = 97 - 65 = 32`), while digits `\'0\'`–`\'9\'` sit at `48`–`57`!',
      '**UTF-8** is today\'s dominant Unicode encoding on the web because it is **100% backward-compatible with standard ASCII** (English characters still take just 1 byte) while smoothly expanding to 2–4 bytes for Arabic, Chinese, mathematical symbols, and emojis.',
      '**Bonus Data Representation — Digital Colors (RGB Hex):** Images are grids of pixels, and in 24-bit True Color each pixel uses 3 bytes (`#RRGGBB` — Red, Green, Blue, each from `00` to `FF` = `0..255`). For example, `#FF0000` is pure Red, `#00FF00` is pure Green, `#0000FF` is pure Blue, `#000000` is Black, and `#FFFFFF` is White.',
    ],
    paragraphsAr: [
      'في معيار **ASCII**، كل حرف إنجليزي ورقم وعلامة ترقيم له كود رقمي ثابت يُخزّن في بايت واحد. وركز جدًا في خاصية امتحانية مهمة من المحاضرة 3 (ص 10): **الحروف الكبيرة (`A`–`Z`: من `65` إلى `90`) قيمتها أصغر من الحروف الصغيرة (`a`–`z`: من `97` إلى `122`)** بفارق ثابت قدره **`32`** (`97 - 65 = 32`)، بينما الأرقام كحروف (`\'0\'`–`\'9\'`) تبدأ من `48` إلى `57`.',
      'ترميز **UTF-8** هو الأكثر انتشارًا عالميًا على الويب لأنه **متوافق تمامًا للخلف مع ASCII** (الحروف الإنجليزية تظل 1 بايت فقط لتوفير المساحة)، وفي نفس الوقت يتوسع لـ 2–4 بايتات لدعم العربية وكل اللغات والإيموجي.',
      '**تمثيل الألوان الرقمية (Hex RGB):** الصور الرقمية عبارة عن شبكة من وحدات البكسل، وفي نظام الألوان 24-bit يتم تمثيل كل بكسل بـ 3 بايتات (`#RRGGBB` للأحمر والأخضر والأزرق، كل قناة من `00` إلى `FF` أي `0..255`): فمثلًا `#FF0000` أحمر نقي، `#000000` أسود، و `#FFFFFF` أبيض.',
    ],
    tables: [
      {
        captionEn: 'Comparison: ASCII vs Unicode (Official Lec 3, p. 9)',
        captionAr: 'مقارنة رسمية: ASCII ضد Unicode (المحاضرة 3 — ص 9)',
        headersEn: ['Feature', 'ASCII', 'Unicode'],
        headersAr: ['الخاصية', 'ASCII', 'Unicode'],
        rowsEn: [
          ['Scope', 'English letters (`A–Z`, `a–z`), digits (`0–9`), basic punctuation & control codes.', 'Universal — virtually all world languages (Arabic, Chinese, etc.), scripts, math symbols & emojis.'],
          ['Bit Size & Capacity', '**7 bits** (stored in 1 byte) → `128` characters (`256` with 8-bit Extended ASCII).', 'Variable-length (**UTF-8, UTF-16, UTF-32**): `8` to `32` bits → **over 1.4 million** characters.'],
          ['Compatibility', 'Original legacy foundation for English text.', 'Includes all `128` standard ASCII characters as its exact first subset (`UTF-8` is 100% ASCII-compatible).'],
        ],
        rowsAr: [
          ['النطاق', 'الحروف الإنجليزية، الأرقام، علامات الترقيم الأساسية، ورموز التحكم فقط.', 'عالمي — يشمل تقريبًا كل لغات العالم (العربية، الصينية...) والرموز العلمية والإيموجي.'],
          ['حجم البتات والسعة', '**7 بتات** (تُخزّن في 1 بايت) ← `128` رمزًا (`256` في Extended ASCII).', 'متغير الطول (**UTF-8, UTF-16, UTF-32**): من `8` إلى `32` بت ← **أكثر من 1.4 مليون** رمز.'],
          ['التوافق', 'الأساس التاريخي لترميز النصوص الإنجليزية.', 'يتضمن رموز ASCII الـ 128 نفسها كأول جزء فيه (`UTF-8` متوافق 100% مع ASCII).'],
        ],
      },
      {
        captionEn: 'Official 6-Character ASCII Reference Table Across All 4 Bases (Lec 3, p. 10)',
        captionAr: 'جدول الـ 6 رموز الرسمية في ASCII بالأنظمة الأربعة (المحاضرة 3 — ص 10)',
        headersEn: ['Character', 'Decimal', 'Binary (8-bit)', 'Hexadecimal', 'Octal'],
        headersAr: ['الحرف / الرمز', 'العشري (Dec)', 'الثنائي (8-bit)', 'السداسي عشر (Hex)', 'الثماني (Oct)'],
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
    keyPointsEn: [
      'Because `\'A\'` (`65`) < `\'B\'` (`66`) < `\'a\'` (`97`), in C++ the expression `\'A\' < \'a\'` evaluates to `true`!',
      'Standard ASCII = `7 bits` (`0..127`); Arabic & emojis require **Unicode** (`UTF-8` / `UTF-16`).',
    ],
    keyPointsAr: [
      'لأن كود `\'A\'` (`65`) أصغر من `\'a\'` (`97`)، في C++ المقارنة `\'A\' < \'a\'` نتيجتها `true`!',
      'الـ ASCII القياسي `7 bits` (`0..127`) فقط؛ أي حرف عربي أو إيموجي يحتاج **Unicode** (`UTF-8` / `UTF-16`).',
    ],
  },
  {
    number: '10.4',
    titleEn: 'Binary-Coded Decimal (BCD) & BCD Addition (+0110 Correction Rule)',
    titleAr: 'الترميز العشري المشفّر ثنائيًا (BCD) وقاعدة التصحيح (+0110)',
    sourceRef: 'Lec 3 (pp. 30, 43–45)',
    summaryEn:
      'Binary-Coded Decimal (BCD) encodes each individual decimal digit (0–9) into its own separate 4-bit nibble. Unlike pure binary, BCD avoids rounding errors on decimal fractions (crucial in calculators & banking), at the cost of extra storage and a `+0110` (+6) correction step during addition.',
    summaryAr:
      'ترميز **BCD** بيحوّل **كل خانة عشرية (`0–9`) لوحدها** إلى مجموعة من 4 بتات (Nibble). عكس الثنائي الصرف، الـ BCD يمنع أخطاء التقريب في الكسور العشرية (مهم جدًا في الآلات الحاسبة والبنوك)، لكنه يستهلك مساحة أكبر ويحتاج قاعدة تصحيح `+0110` (+6) أثناء الجمع.',
    paragraphsEn: [
      '**Why Do We Need BCD? (Lec 3 p. 43):** Certain simple decimal fractions—like `0.1` or `33.34`—have NO exact finite binary representation (they repeat forever in base 2, causing tiny rounding errors in financial totals!). **BCD solves this** by representing every decimal digit (`0`–`9`) separately in 4 bits (`8421` weights), preserving exact decimal precision.',
      '**Critical Exam Contrast — BCD vs Pure Binary:** Take `(97)₁₀`: in **pure binary**, `97 = 64 + 32 + 1 = (1100001)₂` (7 bits). In **BCD**, you encode `9` (`1001`) and `7` (`0111`) separately → **`1001 0111`** (8 bits)! Similarly, `33.34` in BCD is `0011 0011 . 0011 0100`. Notice that 4-bit codes `1010` (`10`) through `1111` (`15`) are **INVALID in BCD**!',
      '**BCD Addition & The `+0110` (+6) Correction Rule (Lec 3 pp. 44–45):** When adding two BCD numbers using ordinary binary addition, a 4-bit nibble can produce a value ≥ `10` (`1010`–`1111`) or a carry out of bit 3. Because base 16 exceeds base 10 by `16 - 10 = 6`, you MUST **add `0110` (`6`)** to any invalid nibble (sum > 9 or nibble carry-out) to skip the 6 forbidden codes and propagate the carry into the next decimal digit!',
    ],
    paragraphsAr: [
      '**ليه بنحتاج BCD؟ (محاضرة 3 ص 43):** بعض الكسور العشرية البسيطة زي `0.1` أو `33.34` مالهاش تمثيل ثنائي منتهٍ دقيق (بتتكرر إلى ما لا نهاية في أساس 2 وتسبب أخطاء تقريب في المعاملات المالية!). الـ **BCD** بيحل المشكلة بتشفير كل رقم عشري (`0–9`) مستقلًا في 4 بتات، فيحافظ على الدقة العشرية 100%.',
      '**فخ امتحان قاتل — BCD ضد الثنائي الصرف:** الرقم `(97)₁₀` بالثنائي الصرف هو `(1100001)₂` (7 بتات)، لكن بـ **BCD** بنفكّه لـ `9` (`1001`) و `7` (`0111`) فيطلع **`1001 0111`** (8 بتات)! ونفس الفكرة `33.34` في BCD بتبقى `0011 0011 . 0011 0100`. ولاحظ إن الأكواد من `1010` (`10`) لحد `1111` (`15`) **غير صالحة في BCD**!',
      '**جمع BCD وقاعدة التصحيح `+0110` (+6) (محاضرة 3 ص 44–45):** عند جمع رقمين BCD بالجمع الثنائي العادي، لو ناتج أي مجموعة 4 بتات زاد عن `9` (أو طلع منها Carry)، الناتج بيكون غير صالح في BCD. ولأن الفرق بين الأساس 16 والأساس 10 هو `16 - 10 = 6`، بنجمع **`0110` (`6`)** على المجموعة دي لتخطي الأكواد الـ 6 الممنوعة وترحيل الـ Carry للخانة العشرية اللي بعدها!',
    ],
    steps: [
      {
        badge: 'Step 1',
        titleEn: 'Encode `$0.37 + $0.94` in BCD (Lec 3 p. 44)',
        titleAr: 'الخطوة 1: تحويل `$0.37 + $0.94` إلى BCD (محاضرة 3 ص 44)',
        detailEn: '`0.37` → `0000 . 0011 0111` and `0.94` → `0000 . 1001 0100`.',
        detailAr: 'الرقم `0.37` يصبح `0000 . 0011 0111` والرقم `0.94` يصبح `0000 . 1001 0100`.',
      },
      {
        badge: 'Step 2',
        titleEn: 'Add Rightmost Nibble (Hundredths: `7 + 4`)',
        titleAr: 'الخطوة 2: جمع الخانة اليمنى (أجزاء المائة: `7 + 4`)',
        detailEn: '`0111 + 0100 = 1011` (`11` > 9 → INVALID BCD!). Add correction `0110` (`+6`): `1011 + 0110 = 1 0001` → keep **`0001` (`1`)** and carry `1` to tenths.',
        detailAr: '`0111 + 0100 = 1011` (`11` أكبر من 9 ← غير صالح!). نجمع `0110` (`+6`): `1011 + 0110 = 1 0001` ← نكتب **`0001` (`1`)** ونرحّل `1` لخانة العُشر.',
      },
      {
        badge: 'Step 3',
        titleEn: 'Add Tenths Nibble (`3 + 9 + carry 1`)',
        titleAr: 'الخطوة 3: جمع خانة العُشر (`3 + 9 + Carry 1`)',
        detailEn: '`0011 + 1001 + 0001 = 1101` (`13` > 9 → INVALID BCD!). Add correction `0110` (`+6`): `1101 + 0110 = 1 0011` → keep **`0011` (`3`)** and carry `1` to units.',
        detailAr: '`0011 + 1001 + 0001 = 1101` (`13` أكبر من 9 ← غير صالح!). نجمع `0110` (`+6`): `1101 + 0110 = 1 0011` ← نكتب **`0011` (`3`)** ونرحّل `1` لخانة الآحاد.',
      },
      {
        badge: 'Step 4',
        titleEn: 'Add Units Nibble (`0 + 0 + carry 1`)',
        titleAr: 'الخطوة 4: جمع خانة الآحاد (`0 + 0 + Carry 1`)',
        detailEn: '`0000 + 0000 + 0001 = 0001` (`1` ≤ 9 → valid!). Final BCD result: `0001 . 0011 0001` = **`$1.31`** ✓ (`0.37 + 0.94 = 1.31`).',
        detailAr: '`0000 + 0000 + 0001 = 0001` (`1` ≤ 9 ← صالح!). الناتج النهائي: `0001 . 0011 0001` = **`$1.31`** ✓.',
      },
    ],
    keyPointsEn: [
      '**Advantage of BCD:** Exact decimal fractions with zero binary rounding error (used in calculators, digital clocks, financial systems).',
      '**Disadvantage of BCD:** Consumes more bits/storage than pure binary (every decimal digit always uses 4 full bits).',
      '**Correction rule:** Whenever a 4-bit BCD nibble sum > `9` (or generates a carry out), add **`0110` (`6`)** and propagate the carry.',
    ],
    keyPointsAr: [
      '**ميزة BCD:** دقة تامة للكسور العشرية بدون أخطاء تقريب (مستخدم في الآلات الحاسبة والساعات الرقمية والبنوك).',
      '**عيب BCD:** يستهلك مساحة تخزين أكبر من الثنائي الصرف لأن كل رقم عشري يحجز 4 بتات كاملة.',
      '**قاعدة التصحيح:** لو مجموع أي مجموعة 4 بتات > `9` (أو خرج منها Carry) نضيف **`0110` (`6`)** ونرحّل الـ Carry للخانة التالية.',
    ],
  },
  {
    number: '10.5',
    titleEn: 'Binary Real Numbers & Floating-Point Representation (m × 2^E)',
    titleAr: 'الأعداد الحقيقية الثنائية وتمثيل الفاصلة العائمة (Mantissa × 2^E)',
    sourceRef: 'Lec 3 (pp. 42, 46–48)',
    summaryEn:
      'Computers store very large or very small real numbers concisely using Binary Floating-Point notation (`N = m × 2^E`), splitting the bits into a **Mantissa** (significant digits) and an **Exponent** (binary shift count)—just like scientific notation in base 10.',
    summaryAr:
      'لتخزين الأعداد الحقيقية الكبيرة جدًا أو الصغيرة جدًا باختصار، يستخدم الحاسب تمثيل **الفاصلة العائمة الثنائية (`N = m × 2^E`)** حيث تُقسم البتات إلى جزئين: **Mantissa** (الأرقام المعنوية) و**Exponent** (الأُس الثنائي الذي يحدد إزاحة الفاصلة) — تمامًا زي الصيغة العلمية في العشري.',
    paragraphsEn: [
      '**Fixed-Point Binary Fractions (Lec 3 p. 42):** Bits left of the binary point carry positive powers of 2 (`2⁰, 2¹, 2²...`), while bits right of the binary point carry negative powers (`2⁻¹ = 0.5`, `2⁻² = 0.25`, `2⁻³ = 0.125`, `2⁻⁴ = 0.0625`). For example, `(0010.1101)₂ = 2 + 0.5 + 0.25 + 0.0625 = (2.8125)₁₀`. Going backwards (`2.8125 → binary`): convert integer `2 = 010`, then repeatedly multiply the fraction by 2 (`0.8125×2=1.625 → 1`, `0.625×2=1.25 → 1`, `0.25×2=0.5 → 0`, `0.5×2=1.0 → 1`) to get `(010.1101)₂`.',
      '**Concise Floating-Point Form (Lec 3 pp. 46–47):** Just as denary scientific notation writes `11.25` as `1.125 × 10¹`, binary floating-point normalizes a binary real number by placing the binary point right after the first digit and recording how many places the point moved as a binary **Exponent `E`**.',
    ],
    paragraphsAr: [
      '**الكسور الثنائية بالفاصلة الثابتة (محاضرة 3 ص 42):** البتات على يسار الفاصلة تحمل قوى 2 الموجبة (`2⁰, 2¹, 2²...`) وعلى يمينها تحمل قوى 2 السالبة (`2⁻¹ = 0.5`, `2⁻² = 0.25`, `2⁻³ = 0.125`, `2⁻⁴ = 0.0625`). مثال المحاضرة: `(0010.1101)₂ = 2 + 0.5 + 0.25 + 0.0625 = (2.8125)₁₀`. والعكس لتحويل `2.8125` لثنائي: الصحيح `2 = 010`، والكسر بالضرب المتكرر في 2 (`0.8125×2=1.625 → 1`, `0.625×2=1.25 → 1`, `0.25×2=0.5 → 0`, `0.5×2=1.0 → 1`) فنحصل على `(010.1101)₂`.',
      '**تمثيل الفاصلة العائمة (محاضرة 3 ص 46–47):** زي ما الصيغة العلمية العشرية بتكتب `11.25` على صورة `1.125 × 10¹`، تمثيل الفاصلة العائمة الثنائية بينظّم العدد بوضع الفاصلة بعد أول خانة وحفظ عدد الإزاحات في **الأس الثنائي (`Exponent E`)**.',
    ],
    tables: [
      {
        captionEn: 'Denary Scientific Notation vs Binary Floating-Point (Lec 3, p. 46)',
        captionAr: 'مقارنة الصيغة العلمية العشرية ضد الفاصلة العائمة الثنائية (المحاضرة 3 — ص 46)',
        headersEn: ['Aspect', 'Denary (Base-10) Scientific', 'Binary (Base-2) Floating-Point'],
        headersAr: ['وجه المقارنة', 'العشري (أساس 10)', 'الثنائي (أساس 2)'],
        rowsEn: [
          ['General Form', '`N = m × 10^E`', '`N = m × 2^E`'],
          ['Base / Radix', 'Base `10` raised to power `E`.', 'Base `2` raised to binary exponent `E`.'],
          ['Bit/Digit Split', 'Mantissa `m` (leading digit `0..9`) and Exponent `E`.', 'Bits split into two groups: **Mantissa** (significant bits) and **Exponent** (binary shift).'],
          ['Official Example', '`11.25 = 1.125 × 10¹`', '`1101.101₂ = 1.101101 × 2^(011)` (shifted 3 places = `011₂`).'],
        ],
        rowsAr: [
          ['الصيغة العامة', '`N = m × 10^E`', '`N = m × 2^E`'],
          ['الأساس', 'الأساس `10` مرفوعًا للأس `E`.', 'الأساس `2` مرفوعًا للأس الثنائي `E`.'],
          ['تقسيم البتات', 'الـ Mantissa `m` (رقم الآحاد `0..9`) والأس `E`.', 'تُقسم البتات لمجموعتين: **Mantissa** (الأرقام المعنوية) و**Exponent** (مقدار الإزاحة بالثنائي).'],
          ['مثال المحاضرة', '`11.25 = 1.125 × 10¹`', '`1101.101₂ = 1.101101 × 2^(011)` (إزاحة 3 خانات = `011₂`).'],
        ],
      },
    ],
    steps: [
      {
        badge: '01',
        titleEn: 'Separate Integer & Fractional Parts',
        titleAr: 'فصل الجزء الصحيح عن الكسري',
        detailEn: 'Convert the parts before and after the binary point into binary (e.g., `1101` and `.101`).',
        detailAr: 'نحوّل الجزء قبل الفاصلة والجزء بعد الفاصلة إلى ثنائي (مثلًا `1101` و `.101`).',
      },
      {
        badge: '02',
        titleEn: 'Combine & Place Point After First Digit',
        titleAr: 'دمج الجزئين ووضع الفاصلة بعد أول بت',
        detailEn: 'Start with `1101.101` → shift the binary point so it sits right after the first digit: **`1.101101`** (this is the **Mantissa**).',
        detailAr: 'نبدأ بـ `1101.101` ← نحرّك الفاصلة لتكون بعد أول خانة مباشرة: **`1.101101`** (وده الـ **Mantissa**).',
      },
      {
        badge: '03',
        titleEn: 'Count the Shift Distance',
        titleAr: 'حساب عدد خانات الإزاحة',
        detailEn: 'The point moved **`3` places** to the left → decimal exponent `E = 3`.',
        detailAr: 'الفاصلة اتحركت **`3` خانات** لليسار ← إذن قيمة الأس العشري `E = 3`.',
      },
      {
        badge: '04',
        titleEn: 'Convert the Exponent to Binary',
        titleAr: 'تحويل الأس إلى ثنائي',
        detailEn: 'Decimal `3` in 3-bit binary is **`011`**.',
        detailAr: 'الرقم العشري `3` بالثنائي (في 3 بتات) هو **`011`**. ',
      },
      {
        badge: '05',
        titleEn: 'Write Final Mantissa-Exponent Form',
        titleAr: 'كتابة الصيغة النهائية',
        detailEn: 'Result: **`1.101101 × 2^(011)`** (Mantissa = `1.101101`, Exponent = `011`).',
        detailAr: 'النتيجة النهائية: **`1.101101 × 2^(011)`** (الـ Mantissa = `1.101101`، والـ Exponent = `011`).',
      },
    ],
    keyPointsEn: [
      'A floating-point number has two parts: **Mantissa** (precision/digits) and **Exponent** (scale/range).',
      'Practice the exact 5-step Mantissa-Exponent conversion on `1101.101 → 1.101101 × 2^(011)` — directly from Lec 3 p. 47!',
    ],
    keyPointsAr: [
      'العدد ذو الفاصلة العائمة يتكون من جزئين: **Mantissa** (الدقة والأرقام) و**Exponent** (المدى وقيمة الإزاحة).',
      'اتدرّب على مثال المحاضرة 3 ص 47 بالخطوات الخمسة: `1101.101 → 1.101101 × 2^(011)`.',
    ],
  },
];
