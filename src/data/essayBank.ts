import type { EssayQuestion } from '../types/course';

export const ESSAY_BANK: EssayQuestion[] = [
  // ---- Theory & Comparisons (Lab 01 Sections E & F) ----
  {
    id: 'es-1', chapterId: 8, track: 'cs', category: 'theory',
    titleEn: 'Define Algorithm & Its 3 Properties',
    titleAr: 'عرّف الخوارزمية واذكر خصائصها الثلاث مع مثال يومي',
    promptEn: 'Define the term algorithm. Explain the three properties of a good algorithm and give one everyday example (other than making tea).',
    promptAr: 'عرّف الخوارزمية (Algorithm)، واشرح خصائص الخوارزمية الجيدة الثلاث، واذكر مثالًا من حياتك اليومية (غير عمل الشاي).',
    modelAnswerEn: 'An algorithm is a well-defined, step-by-step sequence of instructions to solve a problem. Three properties: (1) Well-defined (each step is clear and unambiguous), (2) Finite (must terminate after a finite number of steps), (3) Effective (each step is practical and doable). Example: ATM cash withdrawal — insert card → enter PIN → check balance → dispense cash → eject card.',
    modelAnswerAr: 'الخوارزمية هي مجموعة خطوات واضحة ومرتبة لحل مشكلة ما. الخصائص الثلاث: (1) محددة بوضوح (Well-defined)، (2) منتهية (Finite — لا تستمر للأبد)، (3) فعّالة وقابلة للتنفيذ (Effective). مثال: سحب مبلغ من ماكينة ATM.',
    rubricPointsEn: ['Clear definition of algorithm', 'All 3 properties: Well-defined, Finite, Effective', 'Valid everyday step-by-step example'],
    rubricPointsAr: ['تعريف دقيق للخوارزمية', 'ذكر الخصائص الثلاث مع الشرح', 'مثال يومي مرتّب الخطوات'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet E.1',
  },
  {
    id: 'es-2', chapterId: 9, track: 'cs', category: 'comparison',
    titleEn: 'Compare SSD vs HDD',
    titleAr: 'قارن بين SSD و HDD',
    promptEn: 'Compare Solid-State Drives (SSD) and Hard Disk Drives (HDD) in terms of mechanism, speed, durability, and price.',
    promptAr: 'قارن بين وحدات التخزين SSD و HDD من حيث طريقة العمل والسرعة والتحمّل والسعر.',
    modelAnswerEn: 'HDD uses spinning magnetic platters and mechanical read/write arms (slower, sensitive to shocks, cheaper per GB). SSD uses flash memory with NO moving parts (much faster — SATA 500–600 MB/s, NVMe Gen4 ~7,000 MB/s, silent, shock-resistant, higher cost per GB).',
    modelAnswerAr: 'HDD يعتمد على أقراص مغناطيسية دوّارة وذراع ميكانيكي (أبطأ، يتأثر بالصدمات، أرخص للجيجابايت). SSD يعتمد على ذاكرة فلاش بدون أجزاء متحركة (أسرع بكثير، صامت، مقاوم للصدمات، أغلى قليلًا).',
    rubricPointsEn: ['Mechanical platters vs flash memory', 'Speed difference (SATA/NVMe vs HDD)', 'Durability & price tradeoff'],
    rubricPointsAr: ['الأقراص المتحركة مقابل الفلاش', 'فرق السرعة', 'المتانة والسعر'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet F.1',
  },
  {
    id: 'es-3', chapterId: 9, track: 'cs', category: 'comparison',
    titleEn: 'Compare RAM vs ROM',
    titleAr: 'قارن بين RAM و ROM',
    promptEn: 'Compare RAM and ROM in terms of volatility, read/write access, and role in a computer.',
    promptAr: 'قارن بين RAM و ROM من حيث التطاير وإمكانية الكتابة والوظيفة.',
    modelAnswerEn: 'RAM (Random Access Memory) is volatile (loses data on power off), Read/Write, stores currently running programs and data (optimal 16 GB for C++). ROM (Read-Only Memory) is non-volatile (retains data permanently), Read-Only, stores firmware/BIOS needed to boot the computer.',
    modelAnswerAr: 'RAM متطايرة (تمسح عند فصل الكهرباء)، للقراءة والكتابة، تحفظ البرامج المفتوحة مؤقتًا. ROM غير متطايرة، للقراءة فقط، تحفظ برنامج الإقلاع BIOS.',
    rubricPointsEn: ['Volatile vs Non-volatile', 'Read/Write vs Read-Only', 'Active programs vs BIOS/firmware'],
    rubricPointsAr: ['متطايرة مقابل دائمة', 'قراءة/كتابة مقابل قراءة فقط', 'البرامج الحالية مقابل BIOS'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet F.2',
  },
  {
    id: 'es-4', chapterId: 9, track: 'cs', category: 'comparison',
    titleEn: 'Compare Cache vs Register & CPU vs GPU',
    titleAr: 'قارن بين Cache و Register، وبين CPU و GPU',
    promptEn: 'Briefly compare (a) Cache vs Register and (b) CPU vs GPU (including VRAM vs RAM).',
    promptAr: 'قارن باختصار بين (أ) Cache و Register، و(ب) CPU و GPU.',
    modelAnswerEn: '(a) Registers are the tiniest, fastest storage directly inside the CPU core holding active operands/addresses (like PC). Cache (L1/L2/L3) is slightly larger & slower than registers, storing frequently used data/instructions from RAM. (b) CPU has a few powerful cores optimized for sequential complex tasks (like a Master Chef), whereas GPU has thousands of smaller parallel cores (like 1,000 line cooks) for graphics, 3D, CUDA & AI. (c) RAM vs VRAM: System RAM is general-purpose volatile memory shared by the CPU, OS, and integrated GPUs; VRAM is dedicated ultra-high-bandwidth memory mounted on a discrete GPU exclusively for rendering frames, textures, and AI tensors.',
    modelAnswerAr: '(أ) Registers أصغر وأسرع ذاكرة داخل نواة المعالج مباشرة (مثل PC). Cache أكبر قليلاً وتخزن البيانات كثيرة الاستخدام لتسريع الوصول للـ RAM. (ب) CPU يملك أنوية قليلة قوية للمهام التسلسلية، بينما GPU يملك آلاف الأنوية للعمل المتوازي. (ج) RAM مقابل VRAM: الـ RAM ذاكرة النظام العامة يتشاركها المعالج CPU ونظام التشغيل و iGPU، أما VRAM فذاكرة فائقة السرعة مخصصة داخل كارت الشاشة المنفصل (dGPU) للرسوميات و 3D والذكاء الاصطناعي.',
    rubricPointsEn: ['Registers faster & inside core vs Cache L1–L3', 'Sequential CPU vs Parallel GPU analogy', 'Direct comparison: shared System RAM vs dedicated dGPU VRAM'],
    rubricPointsAr: ['ترتيب السرعة بين Register و Cache', 'الفرق التسلسلي مقابل المتوازي', 'مقارنة صريحة بين RAM النظام و VRAM المنفصلة'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet F.3–F.5',
  },
  {
    id: 'es-5', chapterId: 9, track: 'cs', category: 'theory',
    titleEn: 'Explain CU, ALU & the Instruction Cycle',
    titleAr: 'اشرح وظيفة CU و ALU ودورة التعليمة (Instruction Cycle)',
    promptEn: 'Describe the functionality of the Control Unit (CU), the Arithmetic Logic Unit (ALU), and the 4 steps of the CPU Instruction Cycle.',
    promptAr: 'اشرح وظيفة وحدة التحكم CU، ووحدة الحساب والمنطق ALU، والخطوات الأربع لدورة تنفيذ التعليمة.',
    modelAnswerEn: 'CU directs and coordinates instruction execution and data flow across CPU/memory/I/O. ALU performs arithmetic (+, -, *, /) and logical comparisons (==, <, >, AND, OR). Instruction Cycle: (1) Fetch instruction from RAM using PC, (2) Decode it in CU, (3) Execute it in ALU/registers, (4) Writeback/Store the result.',
    modelAnswerAr: 'وحدة CU تنسق وتدير تدفق البيانات وتفسير الأوامر. وحدة ALU تجري العمليات الحسابية والمنطقية. دورة التعليمة: Fetch (جلب) ← Decode (فك التشفير) ← Execute (تنفيذ) ← Writeback (حفظ الناتج).',
    rubricPointsEn: ['CU role', 'ALU role', 'All 4 Instruction Cycle steps in order'],
    rubricPointsAr: ['وظيفة CU', 'وظيفة ALU', 'الخطوات الأربع بالترتيب'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet F.8–F.10',
  },
  {
    id: 'es-6', chapterId: 8, track: 'cs', category: 'comparison',
    titleEn: 'Compare System Software vs Application Software & Recommend a Student Laptop',
    titleAr: 'قارن بين برامج النظام والتطبيقات + توصية لابتوب لطالب FCAI',
    promptEn: 'Compare System Software and Application Software with examples, then recommend suitable laptop specs for a first-year FCAI student learning C++.',
    promptAr: 'قارن بين System Software و Application Software مع أمثلة، واقترح مواصفات لابتوب مناسبة لطالب سنة أولى FCAI.',
    modelAnswerEn: 'System Software manages hardware resources (OS like Windows/Linux/macOS, Device Drivers). Application Software serves end users directly (VS Code, Word, Web Browser). Recommended laptop: modern multi-core CPU (fast single-core GHz for compilation), 16 GB RAM (optimal for IDEs/VMs), fast NVMe SSD, Integrated GPU (sufficient for intro C++ & saves battery), Windows/Linux/macOS.',
    modelAnswerAr: 'برامج النظام تدير الهاردوير مثل Windows/Linux والتعريفات Drivers. برامج التطبيقات للمستخدم مثل المتصفح و Word و VS Code. المواصفات المقترحة: معالج سريع متعدد الأنوية، 16 GB RAM، SSD سريع، وكارت مدمج iGPU.',
    rubricPointsEn: ['System vs Application definitions + examples', '16 GB RAM justification', 'iGPU sufficient for intro C++'],
    rubricPointsAr: ['تعريف وأمثلة النوعين', 'تبرير 16 GB RAM', 'توضيح كفاية iGPU'],
    sourceTag: 'sheet', sourceLabel: 'Lab 01 Sheet E.2 & F.7',
  },

  // ---- Number Systems & Binary Arithmetic ----
  {
    id: 'es-7', chapterId: 11, track: 'cs', category: 'conversion',
    titleEn: 'Convert (256.75)₁₀ to Binary and (1011.1010)₂ to Decimal',
    titleAr: 'حوّل (256.75)₁₀ إلى ثنائي، و (1011.1010)₂ إلى عشري بالخطوات',
    promptEn: 'Show full conversion steps (not just the final answer) for: (a) (256.75)₁₀ → Binary, (b) (1011.1010)₂ → Decimal.',
    promptAr: 'اكتب الخطوات الكاملة للتحويل: (أ) (256.75)₁₀ إلى ثنائي، (ب) (1011.1010)₂ إلى عشري.',
    modelAnswerEn: '(a) 256 = 2⁸ = (100000000)₂. Fraction: 0.75×2 = 1.5 (1), 0.5×2 = 1.0 (1) → read top-down .11₂. Result: (100000000.11)₂.\n(b) Integer: 1×8 + 0×4 + 1×2 + 1×1 = 11. Fraction: 1×0.5 + 0×0.25 + 1×0.125 + 0×0.0625 = 0.625. Result: (11.625)₁₀.',
    modelAnswerAr: '(أ) 256 = 2⁸ = 100000000₂. الكسر: 0.75×2=1.5 (1)، 0.5×2=1.0 (1) ← .11₂. الناتج: 100000000.11₂.\n(ب) الصحيح: 8+2+1=11. الكسر: 0.5+0.125=0.625. الناتج: 11.625₁₀.',
    rubricPointsEn: ['Integer conversion 256 = 100000000₂', 'Fraction multiplication table read top-down (.11)', 'Positional powers for 1011.1010₂ = 11.625'],
    rubricPointsAr: ['تحويل 256 الصحيح', 'ضرب الكسر وقراءة من أعلى لأسفل', 'جمع الأوزان الموجبة والسالبة'],
    sourceTag: 'sheet', sourceLabel: 'Lab 02 Practice Sheet',
  },
  {
    id: 'es-8', chapterId: 11, track: 'cs', category: 'conversion',
    titleEn: 'Convert (37FD)₁₆ to Binary & Explain the Oct↔Hex Bridge',
    titleAr: 'حوّل (37FD)₁₆ إلى ثنائي واشرح قاعدة جسر Binary',
    promptEn: 'Convert (37FD)₁₆ to Binary with explicit 4-bit grouping, then explain why converting Octal ↔ Hexadecimal uses Binary as a bridge.',
    promptAr: 'حوّل (37FD)₁₆ إلى ثنائي بتفصيل كل 4 بتات، واشرح لماذا نستخدم الـ Binary كجسر بين Octal و Hex.',
    modelAnswerEn: '3 → 0011, 7 → 0111, F(15) → 1111, D(13) → 1101. Result: 0011 0111 1111 1101₂ (16 bits). Binary is used as a bridge because 8 = 2³ (3 bits) and 16 = 2⁴ (4 bits), whereas 16 is not an integer power of 8.',
    modelAnswerAr: '3→0011، 7→0111، F→1111، D→1101 ← الناتج 0011011111111101₂. نستخدم الثنائي كجسر لأن 8=2³ و 16=2⁴ ولا توجد علاقة أس صحيح مباشرة بين 8 و 16.',
    rubricPointsEn: ['Full 4-bit padding for every digit (esp. 3→0011, 7→0111)', 'Correct F=15 and D=13', 'Bridge explanation'],
    rubricPointsAr: ['استخدام 4 بتات كاملة لكل خانة', 'صحة قيم F=15 و D=13', 'توضيح سبب استخدام جسر Binary'],
    sourceTag: 'assignment', sourceLabel: 'Lab 02 Assignment 1 · Q10(f)',
  },
  {
    id: 'es-9', chapterId: 12, track: 'cs', category: 'arithmetic',
    titleEn: "Compare 1's & 2's Complement Subtraction Carry Rules",
    titleAr: 'اشرح وطبق الفرق بين الطرح بالمتمم الأول والثاني (1111 − 1000 و 0011 − 1001)',
    promptEn: "Perform (a) 1111 − 1000 using 1's Complement, and (b) 0011 − 1001 using 2's Complement. Clearly state the carry-out rule in each.",
    promptAr: 'احسب: (أ) 1111 − 1000 بالمتمم الأول، و(ب) 0011 − 1001 بالمتمم الثاني، مع توضيح قاعدة الـ Carry في كل حالة.',
    modelAnswerEn: "(a) 1's Comp of 1000 = 0111. Add: 1111 + 0111 = [1] 0110. Carry-out = 1 → POSITIVE! Add carry back (End-Around Carry): 0110 + 1 = 0111 (+7).\n(b) 2's Comp of 1001 = 0110 + 1 = 0111. Add: 0011 + 0111 = 1010 (NO carry!). Negative! Take 2's comp of 1010 → 0101 + 1 = 0110 → −0110 (−6).",
    modelAnswerAr: '(أ) المتمم الأول لـ 1000 هو 0111. نجمع 1111+0111 = [1] 0110. يوجد Carry إذن موجب ونجمعه على الأخير: 0110+1 = 0111 (+7).\n(ب) المتمم الثاني لـ 1001 هو 0111. نجمع 0011+0111 = 1010 (لا يوجد Carry!). إذن سالب: نأخذ المتمم الثاني لـ 1010 = 0110 ← −0110 (−6).',
    rubricPointsEn: ["Correct 1's comp & end-around carry (+7)", "Correct 2's comp & no-carry negative handling (-6)", 'Decimal verification'],
    rubricPointsAr: ['حساب المتمم الأول وجمع الـ Carry', 'حساب المتمم الثاني وحالة عدم وجود Carry', 'التحقق العشري'],
    sourceTag: 'lab', sourceLabel: 'Lab 03 Practice Sheet',
  },

  // ---- Logic Gates & Circuits ----
  {
    id: 'es-10', chapterId: 13, track: 'cs', category: 'logic',
    titleEn: "Tinkercad Circuit Truth Table: Y = (A·B)' · (B+C)",
    titleAr: 'جدول الحقيقة وشرح الدائرة: Y = (A·B)′ · (B+C)',
    promptEn: 'List the 3 ICs required for Y = (A·B)\' · (B+C), mention power pins, and list the input states (A,B,C) where the LED turns ON (Y=1).',
    promptAr: 'اذكر شرائح IC الثلاث المطلوبة للدائرة Y = (A·B)′ · (B+C) وأرجل الطاقة، واكتب جميع حالات (A,B,C) التي يضيء فيها الليد (Y=1).',
    modelAnswerEn: 'ICs: 74HC00 (NAND for X1 = (A·B)\'), 74HC32 (OR for X2 = B + C), 74HC08 (AND for Y = X1·X2). Power: Pin 14 → +5V (VCC), Pin 7 → GND. The LED turns ON (Y = 1) for exactly 4 input states: (0,0,1), (0,1,0), (0,1,1), and (1,0,1).',
    modelAnswerAr: 'الشرائح: 74HC00 (NAND)، 74HC32 (OR)، 74HC08 (AND). الطاقة: الرجل 14 إلى +5V، الرجل 7 إلى GND. يضيء الليد (Y=1) في 4 حالات بالضبط: (0,0,1)، (0,1,0)، (0,1,1)، (1,0,1).',
    rubricPointsEn: ['3 correct ICs (74HC00, 74HC32, 74HC08)', 'Pin 14 VCC & Pin 7 GND', 'Exact 4 ON states: 001, 010, 011, 101'],
    rubricPointsAr: ['الشرائح الثلاث الصحيحة', 'أرجل الطاقة 14 و 7', 'الحالات الأربع التي يكون فيها Y=1'],
    sourceTag: 'assignment', sourceLabel: 'Tinkercad Simulation Assignment',
  },

  // ---- Flowcharts (Revision Sheet + Midterm 2.C) ----
  {
    id: 'es-11', chapterId: 13, track: 'cs', category: 'flowchart',
    titleEn: 'Algorithm & Flowchart: Even or Odd (Revision Sheet)',
    titleAr: 'خوارزمية و Flowchart: فحص العدد زوجي أم فردي',
    promptEn: 'Write the algorithm steps and describe the standard flowchart symbols to read an integer n and print EVEN or ODD.',
    promptAr: 'اكتب خطوات الخوارزمية وصف رموز الـ Flowchart لقراءة عدد صحيح n وطباعة EVEN أو ODD.',
    modelAnswerEn: 'Check n % 2 == 0 using a Diamond decision symbol with two outgoing arrows (Yes → Print EVEN, No → Print ODD).',
    modelAnswerAr: 'نفحص الشرط n % 2 == 0 داخل شكل المعين (Decision) الذي يخرج منه سهمان: Yes لطباعة EVEN و No لطباعة ODD.',
    flowchartSteps: [
      'Oval: Start',
      'Parallelogram: Read n',
      'Diamond: Is n % 2 == 0?',
      'Yes → Parallelogram: Print "EVEN"',
      'No → Parallelogram: Print "ODD"',
      'Oval: End',
    ],
    rubricPointsEn: ['Correct Start/End ovals', 'Parallelogram for I/O', 'Diamond with 2 outgoing arrows (Yes/No)'],
    rubricPointsAr: ['بيضاوي للبداية والنهاية', 'متوازي أضلاع للإدخال والإخراج', 'معين بسهمين Yes/No'],
    sourceTag: 'revision', sourceLabel: 'Revision Sheet H.3',
  },
  {
    id: 'es-12', chapterId: 13, track: 'cs', category: 'flowchart',
    titleEn: 'Midterm 2.C: Temperature HOT / COLD Algorithm & Flowchart',
    titleAr: 'ميدتيرم رسمي 2.C: خوارزمية و Flowchart درجة الحرارة HOT / COLD',
    promptEn: 'Write an algorithm and flowchart that reads a temperature value (Temp): if Temp >= 30 print "HOT", otherwise print "COLD".',
    promptAr: 'اكتب خوارزمية و Flowchart تقرأ درجة الحرارة (Temp): لو أكبر من أو تساوي 30 اطبع HOT، وإلا اطبع COLD.',
    modelAnswerEn: 'Official Midterm solution reads temperature Temp, checks Temp >= 30 in a Decision Diamond, prints "HOT" on Yes and "COLD" on No, then ends.',
    modelAnswerAr: 'نقرأ درجة الحرارة Temp، ثم نفحص الشرط Temp >= 30 داخل المعين: لو نعم نطبع HOT ولو لا نطبع COLD ثم End.',
    flowchartSteps: [
      'Oval: Start',
      'Parallelogram: Read Temp',
      'Diamond: Is Temp >= 30?',
      'Yes → Parallelogram: Print "HOT"',
      'No → Parallelogram: Print "COLD"',
      'Oval: End',
    ],
    rubricPointsEn: ['Reads temperature input', 'Checks Temp >= 30 decision', 'Prints HOT / COLD properly'],
    rubricPointsAr: ['قراءة درجة الحرارة', 'فحص شرط Temp >= 30', 'طباعة HOT أو COLD'],
    sourceTag: 'midterm-exam', sourceLabel: 'Midterm Exam 2.C',
  },

  // ---- C++ Complete Programs (Revision Sheet H + Lec 5 Assignment) ----
  {
    id: 'es-13', chapterId: 5, track: 'cpp', category: 'cpp-program',
    titleEn: 'Write C++ Program: Ticket Price (if / else if)',
    titleAr: 'اكتب برنامج C++: سعر التذكرة حسب العمر (if / else if)',
    promptEn: 'Read age and print: negative → Invalid age; <5 → Free; 5–17 → 30 EGP; 18–59 → 50 EGP; ≥60 → 20 EGP.',
    promptAr: 'اقرأ العمر واطبع: سالب ← Invalid age؛ أقل من 5 ← Free؛ 5–17 ← 30 EGP؛ 18–59 ← 50 EGP؛ 60 فأكثر ← 20 EGP.',
    modelAnswerEn: 'Validate negative age first, then cascade else-if checks in ascending order (<5, <=17, <=59, else).',
    modelAnswerAr: 'ابدأ بفحص العمر السالب أولًا، ثم رتب else if تصاعديًا لتجنب تداخل النطاقات.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    int age;
    cout << "Enter age: ";
    cin >> age;

    if (age < 0)
        cout << "Invalid age" << endl;
    else if (age < 5)
        cout << "Ticket: Free" << endl;
    else if (age <= 17)
        cout << "Ticket: 30 EGP" << endl;
    else if (age <= 59)
        cout << "Ticket: 50 EGP" << endl;
    else
        cout << "Ticket: 20 EGP" << endl;
    return 0;
}`,
    rubricPointsEn: ['Handles age < 0 validation first', 'No gaps or overlaps between age ranges', 'Clean output formatting'],
    rubricPointsAr: ['فحص العمر السالب أولًا', 'عدم وجود فجوات بين النطاقات', 'طباعة واضحة ومطابقة للمطلوب'],
    sourceTag: 'revision', sourceLabel: 'Revision Sheet H.7',
  },
  {
    id: 'es-14', chapterId: 5, track: 'cpp', category: 'cpp-program',
    titleEn: 'Write C++ Program: Largest of Three Numbers',
    titleAr: 'اكتب برنامج C++: إيجاد أكبر رقم من 3 أرقام',
    promptEn: 'Read three integers a, b, c and print the largest one.',
    promptAr: 'اقرأ ثلاثة أعداد صحيحة a, b, c واطبع الأكبر بينهم.',
    modelAnswerEn: 'Assume largest = a, then update largest if b > largest, and again if c > largest.',
    modelAnswerAr: 'نفترض أن largest = a، ثم نقارن مع b ونحدث، ثم نقارن مع c ونحدث.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c, largest;
    cout << "Enter three numbers: ";
    cin >> a >> b >> c;

    largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;

    cout << "Largest = " << largest << endl;
    return 0;
}`,
    rubricPointsEn: ['Handles equal numbers correctly', 'Uses independent if statements (not else if!)', 'Prints the exact largest value'],
    rubricPointsAr: ['يتعامل مع الأرقام المتساوية بشكل صحيح', 'استخدام if مستقلة وليست else if', 'طباعة القيمة الأكبر'],
    sourceTag: 'revision', sourceLabel: 'Revision Sheet H.5',
  },
  {
    id: 'es-15', chapterId: 5, track: 'cpp', category: 'cpp-program',
    titleEn: 'Write C++ Program: Electricity Bill',
    titleAr: 'اكتب برنامج C++: حساب فاتورة الكهرباء',
    promptEn: 'Read units used. If units > 100, price per unit is 0.5; otherwise 0.3. Compute and print the bill.',
    promptAr: 'اقرأ عدد الوحدات المستخدمة. لو أكثر من 100 فالسعر 0.5 للوحدة؛ وإلا 0.3. احسب واطبع الفاتورة.',
    modelAnswerEn: 'Use double for units, price, and bill so fractional values are preserved.',
    modelAnswerAr: 'استخدم النوع double للحفاظ على الكسور العشرية.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    double units, price, bill;
    cout << "Enter units used: ";
    cin >> units;

    if (units > 100)
        price = 0.5;
    else
        price = 0.3;

    bill = units * price;
    cout << "Bill = " << bill << endl;
    return 0;
}`,
    rubricPointsEn: ['Uses double (not int!)', 'Correct > 100 condition', 'Computes units * price'],
    rubricPointsAr: ['استخدام double وليس int', 'شرط > 100 الصحيح', 'حساب الفاتورة بضرب الوحدات × السعر'],
    sourceTag: 'revision', sourceLabel: 'Revision Sheet H.6',
  },
  {
    id: 'es-16', chapterId: 7, track: 'cpp', category: 'cpp-program',
    titleEn: 'Explain Call by Value vs Call by Reference with swapValues()',
    titleAr: 'اشرح الفرق بين Call by Value و Call by Reference مع دالة swapValues',
    promptEn: 'Compare Call by Value and Call by Reference in C++ (syntax, memory behavior, and effect on caller variables), and write a working swapValues function.',
    promptAr: 'قارن بين Call by Value و Call by Reference من حيث الصيغة والذاكرة والتأثير على المتغير الأصلي، واكتب دالة swapValues صحيحة.',
    modelAnswerEn: 'Call by Value (void f(int x)) passes a separate copy in memory; changes inside f do NOT modify the caller variable. Call by Reference (void f(int& x)) uses & so the parameter aliases the original caller variable; changes immediately update the original.',
    modelAnswerAr: 'Call by Value (void f(int x)) ترسل نسخة مستقلة فلا يتغير المتغير الأصلي. Call by Reference (void f(int& x)) تربط المعامل بالأصل باستخدام & فأي تعديل يغيّر الأصل فورًا.',
    modelCode: `#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 9;
    swapValues(x, y);
    cout << x << " " << y << endl; // 9 5
    return 0;
}`,
    rubricPointsEn: ['Syntax difference: int x vs int& x', 'Memory explanation (copy vs alias)', 'Working swapValues using & and temp'],
    rubricPointsAr: ['الفرق في الكتابة: int x و int& x', 'توضيح الذاكرة (نسخة مقابل مرجع)', 'دالة swapValues صحيحة بـ & و temp'],
    sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13) · Slide 7',
  },
  // ---- New Official Drive Content (Quiz 2/3, Practical Quizzes O–R, Lab 08/09, Lec 8) ----
  {
    id: 'es-17', chapterId: 6, track: 'cpp', category: 'cpp-program',
    titleEn: 'Write C++ Programs: Weekly Wages (Overtime) & Factorial',
    titleAr: 'اكتب برنامجي C++: الأجر الأسبوعي بالوقت الإضافي والمضروب (Factorial)',
    promptEn: 'Write (a) a program reading hours and rate (hours > 40 paid at 1.5× rate), and (b) a program computing n! using a for loop and long long.',
    promptAr: 'اكتب: (أ) برنامج الأجر الأسبوعي (ما فوق 40 ساعة يُحسب بـ 1.5× الأجر)، و(ب) برنامج حساب مضروب عدد n باستخدام long long.',
    modelAnswerEn: 'Use double for hours/rate/wages so fractions are kept, and initialize `long long factorial = 1;` (never 0!) before looping 1..n.',
    modelAnswerAr: 'استخدم double للأجر والساعات، وابدأ بـ `long long factorial = 1;` (وليس 0!) قبل حلقة الضرب من 1 إلى n.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    // (a) Weekly Wages
    double hours, rate, wages;
    cin >> hours >> rate;
    if (hours > 40.0)
        wages = 40.0 * rate + 1.5 * rate * (hours - 40.0);
    else
        wages = hours * rate;
    cout << "Wages = " << wages << endl;

    // (b) Factorial
    int n;
    long long factorial = 1;
    cin >> n;
    for (int i = 1; i <= n; i++)
        factorial *= i;
    cout << "Factorial = " << factorial << endl;
    return 0;
}`,
    rubricPointsEn: ['Correct overtime formula (40*rate + 1.5*rate*(hours-40))', 'Uses long long and initializes factorial = 1', 'Correct for loop bounds 1..n'],
    rubricPointsAr: ['صحة معادلة الوقت الإضافي', 'استخدام long long والبدء بـ 1', 'حدود الحلقة الصحيحة من 1 إلى n'],
    sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model I',
  },
  {
    id: 'es-18', chapterId: 6, track: 'cpp', category: 'cpp-program',
    titleEn: 'Nested Loops: Star Triangle Pattern',
    titleAr: 'الحلقات المتداخلة: طباعة مثلث النجوم',
    promptEn: 'Write a C++ program that reads number of lines. If lines <= 0, print "Invalid number of lines"; otherwise print a right triangle of stars with i stars on row i.',
    promptAr: 'اكتب برنامج C++ يقرأ عدد الصفوف: لو أقل من أو يساوي 0 يطبع رسالة خطأ، وإلا يطبع مثلث نجوم بحيث يحتوي الصف i على i نجمة.',
    modelAnswerEn: 'Validate lines <= 0 first. Outer loop runs i = 1..lines; inner loop runs j = 1..i printing "*"; endl comes right after the inner loop.',
    modelAnswerAr: 'تحقق من lines <= 0 أولًا، ثم حلقة خارجية للصفوف i وداخلية للأعمدة j من 1 إلى i، ثم endl بعد الحلقة الداخلية.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    int lines;
    cin >> lines;
    if (lines <= 0) {
        cout << "Invalid number of lines" << endl;
    } else {
        for (int i = 1; i <= lines; i++) {
            for (int j = 1; j <= i; j++) {
                cout << "*";
            }
            cout << endl;
        }
    }
    return 0;
}`,
    rubricPointsEn: ['Input validation (lines <= 0)', 'Dependent inner loop (j <= i)', 'endl placed after inner loop'],
    rubricPointsAr: ['التحقق من صحة المدخل', 'شرط الحلقة الداخلية j <= i', 'وضع endl بعد الحلقة الداخلية'],
    sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model N',
  },
  {
    id: 'es-19', chapterId: 6, track: 'cpp', category: 'cpp-program',
    titleEn: 'Code Conversion: for ↔ while ↔ do-while & if ↔ switch',
    titleAr: 'تحويل الكود: for ↔ while ↔ do-while و if ↔ switch',
    promptEn: 'Rewrite a `for (int i = 1; i <= n; i++) sum += i;` loop using `while`, and explain the 3 rules for converting between `for` and `while` (plus `if` vs `switch`).',
    promptAr: 'أعد كتابة حلقة `for` للجمع من 1 إلى n باستخدام `while`، واذكر قواعد التحويل بين `for` و `while` (وبين `if` و `switch`).',
    modelAnswerEn: 'To convert for → while: (1) put initialization BEFORE while, (2) keep the condition inside while(...), (3) put the update at the END of the while body. For if ↔ switch: replace equality checks/|| with grouped case labels and break;, and final else with default:.',
    modelAnswerAr: 'لتحويل for إلى while: (1) انقل التهيئة قبل while، (2) ضع الشرط داخل while(...)، (3) ضع التحديث في آخر جسم الحلقة. ولتحويل if إلى switch استخدم case/break و default.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0, i = 1; // (1) init before while
    cin >> n;
    while (i <= n) {       // (2) condition
        sum += i;
        i++;               // (3) update at end of body
    }
    cout << "Sum: " << sum << endl;

    // do-while equivalent (for n >= 1):
    int j = 2;
    do {
        cout << j << " ";
        j += 2;
    } while (j <= 10);

    // switch equivalent of if (cmd == 1/2/3):
    int cmd = 1;
    switch (cmd) {
        case 1: cout << "Start"; break;
        case 2: cout << "Pause"; break;
        case 3: cout << "Stop"; break;
        default: cout << "Invalid";
    }
    return 0;
}`,
    rubricPointsEn: ['Init moved before while', 'Exact same condition (i <= n)', 'Update placed inside end of loop body'],
    rubricPointsAr: ['نقل البداية قبل while', 'نفس الشرط تمامًا', 'وضع i++ في نهاية جسم الحلقة'],
    sourceTag: 'quiz', sourceLabel: 'Practical Quiz · Model O–R',
  },
  {
    id: 'es-20', chapterId: 6, track: 'cpp', category: 'cpp-program',
    titleEn: 'Reverse Digits & Palindrome Check (Lab 08)',
    titleAr: 'عكس الأرقام وفحص Palindrome (لاب 08)',
    promptEn: 'Read a non-negative integer n, reverse its digits using % 10 and / 10, and print the reversed number followed by YES if it is a palindrome or NO otherwise.',
    promptAr: 'اقرأ عددًا صحيحًا غير سالب n، واعكس خاناته باستخدام % 10 و / 10، ثم اطبع الرقم المعكوس و YES إن كان Palindrome أو NO غير ذلك.',
    modelAnswerEn: 'Save `int original = n;` BEFORE the loop modifies n! Use `do { rev = rev * 10 + n % 10; n /= 10; } while (n > 0);` so n=0 still executes once cleanly.',
    modelAnswerAr: 'احفظ `original = n;` قبل تعديل n داخل الحلقة! واستخدم `do-while` كي يعمل البرنامج حتى عند إدخال 0.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int original = n, rev = 0;
    do {
        rev = rev * 10 + (n % 10);
        n /= 10;
    } while (n > 0);
    cout << rev << " " << (rev == original ? "YES" : "NO") << endl;
    return 0;
}`,
    rubricPointsEn: ['Preserves original copy before loop', 'Uses rev = rev * 10 + n % 10 and n /= 10', 'Uses do-while to handle input 0'],
    rubricPointsAr: ['حفظ النسخة الأصلية قبل الحلقة', 'استخدام معادلة العكس الصحيحة', 'استخدام do-while لمعالجة الصفر'],
    sourceTag: 'lab', sourceLabel: 'Lab 08 · Ex 6',
  },
  {
    id: 'es-21', chapterId: 7, track: 'cpp', category: 'cpp-program',
    titleEn: 'Functions: Overloading, Default Parameters & Multiple Outputs',
    titleAr: 'الدوال: Overloading والمعاملات الافتراضية وإرجاع أكثر من قيمة',
    promptEn: 'Write (a) `int divide(int a, int b, int& rem)` returning quotient and writing remainder by reference, (b) overloaded `maxOf(int, int)` and `maxOf(int, int, int)`, and state the rules for default parameters.',
    promptAr: 'اكتب: (أ) دالة `divide` تُرجع خارج القسمة وتكتب الباقي عبر المرجع `&`، (ب) دالتي `maxOf` بـ Overloading، واذكر قواعد المعاملات الافتراضية.',
    modelAnswerEn: 'Reference parameter `int& rem` lets a single-return function output a second value. Overloaded functions must differ in parameter count or types (never return type alone). Default parameters must sit at the rightmost end and be specified only once.',
    modelAnswerAr: 'المرجع `int& rem` يسمح بإخراج قيمة ثانية بجانب `return`. في Overloading يجب اختلاف عدد أو نوع المعاملات. والمعاملات الافتراضية تكون في أقصى اليمين وتُكتب مرة واحدة فقط.',
    modelCode: `#include <iostream>
using namespace std;

int divide(int a, int b, int& rem) {
    rem = a % b;
    return a / b;
}
int powerOrDouble(int a, int b = 2) { return a * b; } // Default parameter (rightmost!)
int maxOf(int a, int b) { return (a > b) ? a : b; }
int maxOf(int a, int b, int c) { return maxOf(maxOf(a, b), c); }

int main() {
    int rem = 0;
    int q = divide(17, 5, rem);
    cout << q << " rem " << rem << endl;
    cout << "default=" << powerOrDouble(7) << " override=" << powerOrDouble(7, 3) << endl;
    cout << "max = " << maxOf(4, 9, 6) << endl;
    return 0;
}`,
    rubricPointsEn: ['Correct reference output parameter (int& rem)', 'Valid overloading by parameter count', 'States rightmost & single-declaration default rules'],
    rubricPointsAr: ['استخدام معامل مرجعي لإخراج الباقي', 'Overloading صحيح بعدد المعاملات', 'ذكر قواعد القيم الافتراضية'],
    sourceTag: 'pdf', sourceLabel: 'Lec 8 & Lab 09',
  },
  {
    id: 'es-22', chapterId: 13, track: 'cs', category: 'logic',
    titleEn: "De Morgan's Law & Truth Table: Y = (A + B)' · C",
    titleAr: "قانون دي مورجان وجدول الحقيقة للدائرة: Y = (A + B)' · C",
    promptEn: "Rewrite Y = (A + B)' · C using De Morgan's Law and list all (A, B, C) rows where Y = 1.",
    promptAr: "أعد كتابة Y = (A + B)' · C باستخدام قانون دي مورجان (De Morgan's Law)، واذكر جميع الحالات التي يكون فيها Y = 1.",
    modelAnswerEn: "By De Morgan's Law, (A + B)' = A' · B', so Y = A' · B' · C. Across all 8 rows of (A, B, C), Y = 1 ONLY for one state: (A=0, B=0, C=1)!",
    modelAnswerAr: "حسب قانون دي مورجان: (A + B)' = A' · B' ← إذن Y = A' · B' · C. يكون الخرج Y = 1 في حالة واحدة فقط من أصل 8: (0, 0, 1).",
    rubricPointsEn: ["Applies (A + B)' = A' · B'", "States equivalent form Y = A' · B' · C", 'Identifies unique ON state (0, 0, 1)'],
    rubricPointsAr: ['تطبيق قانون دي مورجان صحيحًا', "كتابة الصيغة المكافئة A' · B' · C", 'تحديد الحالة الوحيدة (0,0,1)'],
    sourceTag: 'quiz', sourceLabel: 'Quiz 2 · Model D',
  },
  // ---- Phase 3 Essay Bank Expansion (Ch 1-4, Ch 10, Calculator H.2, if <-> switch) ----
  {
    id: 'es-23', chapterId: 1, track: 'cpp', category: 'theory',
    titleEn: 'The 6 Steps to Execute a C++ Program & Syntax vs Logic Errors',
    titleAr: 'اشرح الخطوات الست لتشغيل برنامج C++ والفرق بين Syntax و Logic Errors',
    promptEn: 'List and briefly explain the 6 stages from writing a `.cpp` file to CPU execution (mentioning `.cpp`, `.obj`, `.exe`, and RAM), then distinguish Syntax Errors from Logic Errors.',
    promptAr: 'اذكر واشرح باختصار المراحل الست من كتابة ملف `.cpp` حتى التنفيذ داخل الـ CPU (مع ذكر الامتدادات `.cpp` و `.obj` و `.exe` والـ RAM)، ثم فرّق بين Syntax Error و Logic Error.',
    modelAnswerEn: '1. Editor: write source code (`main.cpp`). 2. Preprocessor: processes `#` directives like `#include <iostream>`. 3. Compiler: checks syntax and translates to object code (`main.obj`). 4. Linker: combines `.obj` with library code into executable (`main.exe`). 5. Loader: loads `.exe` from storage into RAM. 6. Execution: CPU fetches & runs instructions. Syntax Errors violate language grammar and block compilation; Logic Errors compile and run cleanly but produce incorrect output.',
    modelAnswerAr: '1. المحرر (Editor): كتابة الكود `main.cpp`. 2. المعالج المسبق (Preprocessor): ينفّذ سطور `#include`. 3. المترجم (Compiler): يفحص القواعد وينتج `main.obj`. 4. الرابط (Linker): يدمج `.obj` مع المكتبات لإنتاج `main.exe`. 5. المحمّل (Loader): يرفع البرنامج للـ RAM. 6. التنفيذ (Execution): المعالج CPU ينفّذ التعليمات. أخطاء Syntax تمنع الترجمة؛ أما أخطاء Logic فيعمل فيها البرنامج ولكن بنتيجة خاطئة.',
    rubricPointsEn: ['All 6 stages in exact order', 'File extensions (.cpp, .obj, .exe) & RAM', 'Clear Syntax vs Logic error distinction'],
    rubricPointsAr: ['الخطوات الست بالترتيب الصحيح', 'ذكر الامتدادات .cpp / .obj / .exe والـ RAM', 'التفريق الدقيق بين Syntax و Logic Error'],
    sourceTag: 'pdf', sourceLabel: 'Lec 5 · Execution Cycle',
  },
  {
    id: 'es-24', chapterId: 3, track: 'cpp', category: 'cpp-program',
    titleEn: 'Complete IPO Program: Feet & Inches to Centimeters + Swap',
    titleAr: 'برنامج IPO كامل: تحويل القدم والبوصة إلى سنتيمتر مع قواعد const و cin',
    promptEn: 'Write a complete C++ program using named constants (`INCHES_PER_FOOT = 12`, `CM_PER_INCH = 2.54`) that reads feet and inches, computes total inches and centimeters, and explains why `double` is required for centimeters.',
    promptAr: 'اكتب برنامج C++ كامل يستخدم الثوابت (`const`) لقراءة القدم والبوصة وحساب إجمالي البوصات والسنتيمترات، ووضّح لماذا يجب استخدام `double` للسنتيمتر.',
    modelAnswerEn: 'Declare `const int INCHES_PER_FOOT = 12;` and `const double CM_PER_INCH = 2.54;`. Use `double centimeters` (not `int`!) so the fractional `.98` is not truncated (Lab 07 Group 1 Q4 trap).',
    modelAnswerAr: 'نعرّف الثوابت بـ `const` ونخزّن النتيجة في `double centimeters` (وليس `int`!) حتى لا يُقص الجزء العشري.',
    modelCode: `#include <iostream>
using namespace std;

int main() {
    const int INCHES_PER_FOOT = 12;
    const double CM_PER_INCH = 2.54;
    int feet, inches;
    cin >> feet >> inches;
    int totalInches = feet * INCHES_PER_FOOT + inches;
    double centimeters = totalInches * CM_PER_INCH;
    cout << "Total inches = " << totalInches << endl;
    cout << "Centimeters = " << centimeters << endl;
    return 0;
}`,
    rubricPointsEn: ['Uses const for conversion factors', 'Correct formula feet * 12 + inches', 'Uses double for centimeters to avoid truncation'],
    rubricPointsAr: ['استخدام const للثوابت', 'صحة المعادلة feet * 12 + inches', 'استخدام double لمنع قص الكسر'],
    sourceTag: 'pdf', sourceLabel: 'Lec 6 & Lab 07 G1',
  },
  {
    id: 'es-25', chapterId: 4, track: 'cpp', category: 'cpp-program',
    titleEn: 'Trace Integer Division, Precedence, ++/-- & Compound Assignment',
    titleAr: 'اشرح وتتبع القسمة الصحيحة و ++/-- و x *= y + 1',
    promptEn: 'Explain why `6 / 4 + 3.9` evaluates to `4.9` (not `5.4`), why `x *= y + 1` with `x=10, y=3` gives `40` (not `31`), and contrast `++x` vs `x++` and `--x` vs `x--`.',
    promptAr: 'اشرح لماذا تعطي `6 / 4 + 3.9` النتيجة `4.9`، ولماذا تعطي `x *= y + 1` (عند `x=10, y=3`) القيمة `40`، وقارن بين `++x / --x` و `x++ / x--`.',
    modelAnswerEn: '(1) `6 / 4` divides two ints first → truncates to `1`, then `1 + 3.9 = 4.9`. (2) Compound assignment evaluates the ENTIRE RHS first: `x *= y + 1` means `x = x * (y + 1) = 10 * 4 = 40`. (3) Prefix (`++x`, `--x`) modifies first then uses the new value; Postfix (`x++`, `x--`) uses the old value first then modifies.',
    modelAnswerAr: '(1) `6 / 4` قسمة رقمين `int` فتُحذف الكسور لتصبح `1` ثم `1 + 3.9 = 4.9`. (2) في العوامل المركبة يُحسب الطرف الأيمن كاملًا أولًا: `x = x * (y + 1) = 10 * 4 = 40`. (3) Prefix (`++x`/`--x`) يعدّل أولًا ثم يُستخدم، أما Postfix (`x++`/`x--`) فيُستخدم بالقديم أولًا ثم يعدّل.',
    rubricPointsEn: ['Explains int/int truncation in 6/4 + 3.9', 'Explains RHS grouping in x *= y + 1', 'Contrasts prefix vs postfix for both ++ and --'],
    rubricPointsAr: ['تفسير حذف الكسر في 6/4 + 3.9', 'تفسير أولوية الطرف الأيمن في x *= y + 1', 'المقارنة بين Prefix و Postfix لـ ++ و --'],
    sourceTag: 'lab', sourceLabel: 'Lec 6 & Lab 06',
  },
  {
    id: 'es-26', chapterId: 10, track: 'cs', category: 'theory',
    titleEn: 'Compare ASCII vs Unicode, BCD (+0110) & Floating-Point (Mantissa × 2^E)',
    titleAr: 'قارن بين ASCII و Unicode، واشرح BCD (+0110) وتمثيل Floating-Point',
    promptEn: '(a) Compare ASCII and Unicode. (b) Represent 97 in BCD vs pure binary and explain why BCD addition adds `0110` (+6). (c) Normalize `(1101.101)₂` into Mantissa–Exponent form.',
    promptAr: '(أ) قارن بين ASCII و Unicode. (ب) مثّل 97 في BCD مقابل الثنائي الصرف واشرح سبب إضافة `0110` (+6) في جمع BCD. (ج) اكتب `(1101.101)₂` بصيغة Floating-Point (`Mantissa × 2^E`).',
    modelAnswerEn: '(a) ASCII uses 7/8 bits (128 standard English chars); Unicode (UTF-8/16/32) covers >1.4 million characters across all world scripts & emojis while staying ASCII-compatible. (b) 97 in BCD = `1001 0111` (4 bits per decimal digit) vs pure binary `1100001`. When a 4-bit BCD sum > 9 or carries out, add `0110` (+6 = 16 − 10) to skip the 6 invalid codes (1010–1111). (c) `(1101.101)₂` shifts point 3 left → `1.101101 × 2³` = `1.101101 × 2^011`.',
    modelAnswerAr: '(أ) ASCII يستخدم 7/8 بت لـ 128 حرفًا إنجليزيًا فقط؛ أما Unicode فيغطي أكثر من 1.4 مليون رمز ويدعم العربية والإيموجي. (ب) 97 في BCD هي `1001 0111` مقابل `1100001` في الثنائي؛ ونضيف `0110` (+6) عند تجاوز 9 لتخطي الـ 6 أكواد غير الصالحة. (ج) `(1101.101)₂` ← إزاحة الفاصلة 3 لليسار ← `1.101101 × 2^011`.',
    rubricPointsEn: ['ASCII vs Unicode scope & bit size', 'BCD 97 = 1001 0111 and +0110 (+6) rationale', 'Correct normalized form 1.101101 × 2^011'],
    rubricPointsAr: ['المقارنة بين ASCII و Unicode', 'تمثيل 97 في BCD وسبب تصحيح +0110', 'التطبيع الصحيح 1.101101 × 2^011'],
    sourceTag: 'pdf', sourceLabel: 'Lec 3 PPTX · Data Rep',
  },
  {
    id: 'es-27', chapterId: 7, track: 'cpp', category: 'cpp-program',
    titleEn: 'Complete Modular C++ Program: 4-Function Calculator (Revision Sheet H.2)',
    titleAr: 'برنامج C++ متكامل بالدوال: الآلة الحاسبة بـ 4 دوال و switch و do-while (H.2)',
    promptEn: 'Write the official Revision Sheet H.2 calculator using 4 separate functions (`add`, `subtract`, `multiply`, `divide`), a `switch` for the operator, division-by-zero protection, and a `do-while` loop to repeat.',
    promptAr: 'اكتب برنامج الآلة الحاسبة الرسمي من شيت المراجعة H.2 باستخدام 4 دوال منفصلة (`add/subtract/multiply/divide`) و `switch` وحماية من القسمة على صفر وحلقة `do-while` للتكرار.',
    modelAnswerEn: 'Define 4 `double` functions above `main()`, wrap input/switch inside `do { ... } while (again == \'y\' || again == \'Y\');`, and check `if (num2 == 0)` inside `case \'/\'` before calling `divide()`.',
    modelAnswerAr: 'نعرّف 4 دوال من نوع `double` أعلى `main()`، ونضع القراءة و `switch` داخل حلقة `do-while`، مع فحص `num2 == 0` قبل استدعاء دالة القسمة.',
    modelCode: `#include <iostream>
using namespace std;

double add(double a, double b)      { return a + b; }
double subtract(double a, double b) { return a - b; }
double multiply(double a, double b) { return a * b; }
double divide(double a, double b)   { return a / b; }

int main() {
    double a, b;
    char op, again;
    do {
        cin >> a >> op >> b;
        switch (op) {
            case '+': cout << add(a, b) << endl; break;
            case '-': cout << subtract(a, b) << endl; break;
            case '*': cout << multiply(a, b) << endl; break;
            case '/':
                if (b == 0) cout << "Error: cannot divide by zero!" << endl;
                else cout << divide(a, b) << endl;
                break;
            default: cout << "Error: invalid operator!" << endl;
        }
        cin >> again;
    } while (again == 'y' || again == 'Y');
    return 0;
}`,
    rubricPointsEn: ['4 separate helper functions returning double', 'switch with break and default', 'Division-by-zero check and do-while repeat loop'],
    rubricPointsAr: ['4 دوال مساعدة منفصلة من نوع double', 'جملة switch مع break و default', 'فحص القسمة على صفر وحلقة do-while للتكرار'],
    sourceTag: 'revision', sourceLabel: 'Revision Sheet H.2',
  },
];
