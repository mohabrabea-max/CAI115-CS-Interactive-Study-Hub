import type { ModuleSection } from '../../types/course';

/**
 * Full textbook-grade bilingual Study Notes for Track 1 · C++ Modules 1, 2, 3, and 4.
 * Preserves 100% of official CAI115 Lec 5 (Parts 1 & 5), Lec 6, Lec 7 (Parts 1–3),
 * Lab 05, and Lab 06. Every Arabic code/operator token is wrapped in backticks for strict RTL/Bidi safety.
 */

export const CPP1_SECTIONS: ModuleSection[] = [
  {
    number: '1.1',
    titleEn: 'Programming Languages, Syntax, The 3 Generations & Translators',
    titleAr: 'لغات البرمجة، القواعد (Syntax)، الأجيال الثلاثة، والمترجمات',
    sourceRef: 'Lec 5 (pp. 4–6, 25–26)',
    summaryEn:
      'Computers natively understand ONLY binary Machine Language (`0`s and `1`s). Programming languages evolved through 3 generations—Machine → Assembly → High-Level (like C++)—requiring an **Assembler** or **Compiler** to translate human code into machine instructions.',
    summaryAr:
      'الحاسب لا يفهم مباشرةً إلا لغة الآلة الثنائية (`0` و `1`). تطورت لغات البرمجة عبر 3 أجيال — لغة الآلة ← لغة التجميع (`Assembly`) ← اللغات عالية المستوى (مثل C++) — ولذلك نحتاج إلى **مجمّع (`Assembler`)** أو **مترجم (`Compiler`)** لتحويل الكود للغة الآلة.',
    paragraphsEn: [
      '**Three Core Definitions (Lec 5 p. 4):**\n• **Programming Language:** A set of rules, symbols, and special words used to write computer programs.\n• **Computer Program:** A sequence of statements whose objective is to accomplish a specific task.\n• **Syntax:** The strict grammatical rules specifying which statements (instructions) are legal. For example, `perimeter = 2 * (length + width)` is **Legal**, whereas `perimeter = 2 * (length + width` (missing `)`) is **Illegal**.',
      '**Translators (Lec 5 pp. 25–26):** Because a CPU can ONLY execute machine language, every non-machine program must be translated first:\n• **Assembler:** Translates an **Assembly Language** program (human-readable mnemonics like `LOAD`, `MULT`, `STOR`) into Machine Language.\n• **Compiler:** Translates a **High-Level Language** program (such as C++, C, Pascal, FORTRAN) into Machine Language (object code).',
    ],
    paragraphsAr: [
      '**التعريفات الثلاثة الأساسية (محاضرة 5 ص 4):**\n• **لغة البرمجة (`Programming Language`):** مجموعة من القواعد والرموز والكلمات الخاصة تُستخدم لكتابة برامج الحاسب.\n• **البرنامج (`Computer Program`):** سلسلة متتابعة من التعليمات (Statements) هدفها إنجاز مهمة معينة.\n• **قواعد اللغة (`Syntax`):** القواعد الصارمة التي تحدد أي التعليمات قانوني ومقبول؛ فمثلًا `perimeter = 2 * (length + width)` **صحيح (`Legal`)**، بينما `perimeter = 2 * (length + width` (ناقص قوس إغلاق `)`) **غير قانوني (`Illegal`)**.',
      '**المترجمات (`Translators` — محاضرة 5 ص 25–26):** لأن المعالج لا ينفّذ إلا لغة الآلة، نحتاج لمترجم:\n• **المجمّع (`Assembler`):** يحوّل برنامج **لغة التجميع (`Assembly`)** (الاختصارات الرمزية مثل `LOAD`, `MULT`, `STOR`) إلى لغة الآلة.\n• **المترجم (`Compiler`):** يحوّل برنامج **اللغة عالية المستوى** (مثل C++) إلى لغة الآلة (`Object Program`).',
    ],
    tables: [
      {
        captionEn: 'Evolution of Programming Languages: Same Task `pay = rate × hours` (Lec 5, p. 6)',
        captionAr: 'تطور لغات البرمجة عبر 3 أجيال لنفس المهمة `pay = rate × hours` (المحاضرة 5 — ص 6)',
        headersEn: ['Generation', 'Language Level', 'Same Task (`pay = rate × hours`)', 'Translator Needed'],
        headersAr: ['الجيل', 'مستوى اللغة', 'نفس المهمة (`pay = rate × hours`)', 'المترجم المطلوب'],
        monoCols: [0, 2],
        rowsEn: [
          ['Gen 1', 'Machine Language (Native binary)', '100100 010001 / 100110 010010 / 100010 010011', 'None (CPU runs directly)'],
          ['Gen 2', 'Assembly Language (Mnemonics)', 'LOAD rate / MULT hours / STOR pay', '**Assembler**'],
          ['Gen 3', 'High-Level (Basic, FORTRAN, Pascal, C, C++, C#, Java)', 'pay = rate * hours;', '**Compiler** (or Interpreter)'],
        ],
        rowsAr: [
          ['الجيل 1', 'لغة الآلة (Machine Language)', '100100 010001 / 100110 010010 / 100010 010011', 'لا تحتاج (يعمل مباشرة على CPU)'],
          ['الجيل 2', 'لغة التجميع (Assembly — اختصارات)', 'LOAD rate / MULT hours / STOR pay', '**Assembler (مجمّع)**'],
          ['الجيل 3', 'لغات عالية المستوى (Basic, FORTRAN, Pascal, C, C++, C#, Java)', 'pay = rate * hours;', '**Compiler (مترجم)**'],
        ],
      },
      {
        captionEn: 'Official Assembly Mnemonics & Machine Codes (Lec 5, p. 25)',
        captionAr: 'جدول اختصارات الـ Assembly الرسمية وأكواد الآلة المقابلة (المحاضرة 5 — ص 25)',
        headersEn: ['Assembly Mnemonic', 'Binary Machine Code', 'Operation Meaning'],
        headersAr: ['اختصار Assembly', 'كود الآلة الثنائي', 'معنى العملية'],
        monoCols: [0, 1],
        rowsEn: [
          ['LOAD', '100100', 'Load a value from memory into a CPU register.'],
          ['STOR', '100010', 'Store a register value back into memory.'],
          ['MULT', '100110', 'Multiply two values.'],
          ['ADD', '100101', 'Add two values.'],
          ['SUB', '100011', 'Subtract two values.'],
        ],
        rowsAr: [
          ['LOAD', '100100', 'تحميل قيمة من الذاكرة إلى مسجل داخل المعالج.'],
          ['STOR', '100010', 'تخزين قيمة من المسجل إلى الذاكرة.'],
          ['MULT', '100110', 'ضرب قيمتين.'],
          ['ADD', '100101', 'جمع قيمتين.'],
          ['SUB', '100011', 'طرح قيمتين.'],
        ],
      },
    ],
    keyPointsEn: [
      'C++ is a **Generation 3 High-Level Language** translated into machine code by a **Compiler** (NOT an assembler!).',
      'Mnemonics (`LOAD`, `STOR`, `MULT`, `ADD`, `SUB`) belong to **Assembly Language (Gen 2)**.',
    ],
    keyPointsAr: [
      'لغة C++ هي **لغة عالية المستوى (الجيل الثالث)** وتُترجم إلى لغة الآلة بواسطة **Compiler** (وليس Assembler!).',
      'الاختصارات (`LOAD`, `STOR`, `MULT`, `ADD`, `SUB`) تخص **لغة التجميع Assembly (الجيل الثاني)**.',
    ],
  },
  {
    number: '1.2',
    titleEn: 'The 6 Steps to Execute a C++ Program & Syntax vs Logic Errors',
    titleAr: 'الخطوات الـ 6 لتنفيذ برنامج C++ والفرق بين أخطاء الـ Syntax وأخطاء المنطق',
    sourceRef: 'Lec 5 (pp. 28, 35–36) · Lec 6 (p. 10)',
    summaryEn:
      'Turning your typed `.cpp` source code into a running program follows an exact 6-step pipeline: **Editor → Preprocessor → Compiler → Linker → Loader → Execution**. Remember: the Compiler guarantees legal syntax, NOT logical correctness!',
    summaryAr:
      'تحويل ملف الكود `.cpp` إلى برنامج يعمل على جهازك يمر بـ **6 خطوات مرتبة بدقة**: **المحرر (`Editor`) ← المعالج المسبق (`Preprocessor`) ← المترجم (`Compiler`) ← الرابط (`Linker`) ← المحمّل (`Loader`) ← التنفيذ (`Execution`)**. وتذكر: نجاح الترجمة يعني سلامة الـ Syntax فقط، ولا يضمن صحة المنطق!',
    paragraphsEn: [
      '**File Transformation Trail (Lec 6 p. 10):** Source program (**`.cpp`**) → compiled to Object program (**`.obj`**) → linked with SDK libraries into Executable program (**`.exe`**) → loaded into Main Memory (**RAM**) → executed by the **CPU**.',
      '**The Problem Analysis–Coding–Execution Cycle (Lec 5 pp. 35–36):** If the Compiler finds a **Syntax Error** (like a missing `;` or mismatched quotes), compilation stops and sends you straight back to **Step 1 (Editor)** to fix it. Even after a program compiles with zero errors, it can STILL have a **Logic Error** (such as writing `area = length + width;` instead of `length * width;`, or writing `2 + 3 * 5` = `17` when you meant `(2 + 3) * 5` = `25`)—the compiler will NOT warn you!',
    ],
    paragraphsAr: [
      '**رحلة تحوّل الملفات (محاضرة 6 ص 10):** كود مصدري (**`.cpp`**) ← يُترجم إلى كود كائني (**`.obj`**) ← يُربط مع مكتبات الـ SDK إلى ملف تنفيذي (**`.exe`**) ← يُحمّل داخل الذاكرة الرئيسية (**RAM**) ← يُنفّذ بواسطة **CPU**.',
      '**دورة التحليل والكتابة والتنفيذ (محاضرة 5 ص 35–36):** إذا اكتشف المترجم **خطأ لغويًا (`Syntax Error`)** (مثل نسيان `;`) تتوقف العملية وتعود فورًا للخطوة 1 (`Editor`) لتصليحه. أما لو كُتب الكود بقواعد صحيحة لكن بمعادلة خاطئة مثل `area = length + width;` بدل `length * width;` أو `2 + 3 * 5` (`17`) بدل `(2 + 3) * 5` (`25`)، فهذا **خطأ منطقي (`Logic Error`)** يمر من المترجم بدون أي رسالة خطأ!',
    ],
    steps: [
      {
        badge: '01',
        titleEn: 'Editor (`.cpp` Source Program)',
        titleAr: '1. المحرر (Editor — ملف `.cpp`)',
        detailEn: 'You write and save your C++ source code in a text editor or IDE (e.g., `hello.cpp`).',
        detailAr: 'كتابة وحفظ الكود المصدري بلغة C++ داخل المحرر أو بيئة التطوير (مثل `hello.cpp`).',
      },
      {
        badge: '02',
        titleEn: 'Preprocessor (`#` Directives)',
        titleAr: '2. المعالج المسبق (Preprocessor — أوامر `#`)',
        detailEn: 'Processes all preprocessor directives starting with `#` (such as `#include <iostream>`) BEFORE the compiler runs.',
        detailAr: 'يعالج جميع الأوامر التي تبدأ بعلامة `#` (مثل `#include <iostream>`) قبل دخول الكود للمترجم.',
      },
      {
        badge: '03',
        titleEn: 'Compiler (`.obj` Object Program)',
        titleAr: '3. المترجم (Compiler — ملف `.obj`)',
        detailEn: 'Verifies syntax rules. If any syntax error exists → returns you to Step 1 (Editor). If clean → translates C++ into machine-language **Object Code** (`.obj`).',
        detailAr: 'يفحص قواعد اللغة (Syntax)؛ لو وجد خطأ يُرجعك للخطوة 1، ولو سليم يترجم الكود إلى لغة الآلة (**Object Program** `.obj`).',
      },
      {
        badge: '04',
        titleEn: 'Linker (`.exe` Executable Code)',
        titleAr: '4. الرابط (Linker — ملف `.exe`)',
        detailEn: 'Combines your `.obj` object program with precompiled library programs from the **SDK** (Software Development Kit) to build the final `.exe` executable.',
        detailAr: 'يربط ملف `.obj` الخاص بك مع ملفات المكتبات الجاهزة من الـ **SDK** لإنتاج الملف التنفيذي النهائي `.exe`.',
      },
      {
        badge: '05',
        titleEn: 'Loader (Into Main Memory / RAM)',
        titleAr: '5. المحمّل (Loader — التحميل للـ RAM)',
        detailEn: 'Loads the executable program from secondary storage into **Main Memory (RAM)** so the CPU can access it.',
        detailAr: 'ينقل البرنامج التنفيذي من القرص الصلب إلى **الذاكرة الرئيسية (`RAM`)** ليتمكن المعالج من قراءته.',
      },
      {
        badge: '06',
        titleEn: 'Execution (Running on CPU)',
        titleAr: '6. التنفيذ (Execution — التشغيل على المعالج)',
        detailEn: 'The CPU fetches and runs your instructions starting from `main()` and produces the program\'s output.',
        detailAr: 'يبدأ المعالج تنفيذ تعليمات البرنامج بدءًا من دالة `main()` وتظهر المخرجات للمستخدم.',
      },
    ],
    tables: [
      {
        captionEn: 'Syntax Error vs Logic Error (Lec 5 p. 36 & Lec 6 p. 10)',
        captionAr: 'مقارنة الخطأ اللغوي (Syntax Error) ضد الخطأ المنطقي (Logic Error)',
        headersEn: ['Feature', 'Syntax Error', 'Logic Error'],
        headersAr: ['وجه المقارنة', 'الخطأ اللغوي (Syntax Error)', 'الخطأ المنطقي (Logic Error)'],
        rowsEn: [
          ['What broke?', 'Grammar/spelling rules of C++.', 'Your math, formula, or algorithm design.'],
          ['Caught by Compiler?', '**YES** — program refuses to compile.', '**NO** — compiles & runs, but prints a **wrong answer**.'],
          ['Official Examples', 'Missing `;`, `cin << x;`, unclosed quote `"`, misspelled `cout`.', '`area = length + width;` instead of `*`; `2 + 3 * 5` instead of `(2 + 3) * 5`.'],
        ],
        rowsAr: [
          ['أين المشكلة؟', 'مخالفة قواعد كتابة لغة C++.', 'خطأ في المعادلة أو الفكرة أو ترتيب العمليات.'],
          ['هل يكتشفه المترجم؟', '**نعم** — يرفض الترجمة ويظهر رسالة خطأ.', '**لا** — يُترجم ويعمل لكنه يطبع **نتيجة خاطئة**.'],
          ['أمثلة رسمية', 'نسيان `;`، كتابة `cin << x;`، نسيان علامة تنصيص `"`.', '`area = length + width;` بدل `*`؛ أو `2 + 3 * 5` بدل `(2 + 3) * 5`.'],
        ],
      },
    ],
    keyPointsEn: [
      'Exam favorite: **Preprocessor** handles `#` lines; **Compiler** checks syntax & makes `.obj`; **Linker** adds SDK libraries to make `.exe`; **Loader** puts `.exe` into **RAM**.',
      'A program that compiles with 0 errors can STILL produce wrong results due to a **Logic Error**!',
    ],
    keyPointsAr: [
      'سؤال امتحان ثابت: **Preprocessor** لأوامر `#`، **Compiler** يفحص الـ Syntax ويصنع `.obj`، **Linker** يربط مكتبات الـ SDK ويصنع `.exe`، **Loader** يضع البرنامج في **RAM**.',
      'نجاح الترجمة بدون أخطاء **لا يعني** أن البرنامج صحيح — قد يحتوي على **Logic Error**!',
    ],
  },
  {
    number: '1.3',
    titleEn: 'Anatomy of Your First C++ Program, Comments & Escape Sequences',
    titleAr: 'تشريح أول برنامج C++، التعليقات، ورموز الهروب (Escape Sequences)',
    sourceRef: 'Lec 5 (pp. 30–31) · Lab 05',
    summaryEn:
      'Every C++ program starts executing inside `int main()`, uses `#include <iostream>` to access console output `cout <<`, ends every statement with a semicolon `;`, ignores comments (`//` and `/* */`), and prints special characters using backslash escape sequences (`\"`, `\n`, `\t`, `\\`).',
    summaryAr:
      'أي برنامج C++ يبدأ تنفيذه من داخل `int main()`، ويستخدم `#include <iostream>` لإتاحة الطباعة عبر `cout <<`، وتنتهي كل جملة برمجية بفاصلة منقوطة `;`، ويتجاهل المترجم التعليقات (`//` و `/* */`)، بينما نطبع الرموز الخاصة باستخدام **رموز الهروب (`Escape Sequences`)** مثل `\"` و `\n` و `\t` و `\\`.',
    paragraphsEn: [
      'Why do we need **Escape Sequences** (Lec 5 p. 31)? Inside a C++ string literal, a double quote `"` normally signals the *end* of the string. So if you want to print literal quotation marks around the word `"program"`, you MUST write `\"` to tell the compiler: *"treat this quote as a printable character, NOT the end of the string!"*',
    ],
    paragraphsAr: [
      'ليه بنحتاج **رموز الهروب (`Escape Sequences` — محاضرة 5 ص 31)**؟ لأن علامة التنصيص `"` داخل النص بتُنهي النص عند المترجم. فلو عايز تطبع كلمة `"program"` محاطة بعلامتي تنصيص فعليًا على الشاشة، لازم تكتب `\"` عشان تفهّم المترجم إن دي علامة تنصيص للطباعة مش لنهاية النص!',
    ],
    tables: [
      {
        captionEn: 'Line-by-Line Anatomy of a C++ Program (Lec 5, p. 30)',
        captionAr: 'شرح سطر بسطر لبنية أول برنامج C++ (المحاضرة 5 — ص 30)',
        headersEn: ['Code Element', 'Exact Purpose'],
        headersAr: ['السطر / العنصر', 'الوظيفة الدقيقة'],
        monoCols: [0],
        rowsEn: [
          ['#include <iostream>', 'Preprocessor directive that loads the standard Input/Output stream library (`cout`, `cin`, `endl`).'],
          ['using namespace std;', 'Lets us write `cout` and `cin` directly instead of `std::cout` and `std::cin`.'],
          ['int main() { ... }', 'Mandatory entry point—execution ALWAYS starts here. Curly braces `{ }` group the function body.'],
          ['// comment', 'Single-line comment: completely ignored by the compiler; explains code to humans.'],
          ['/* ... */', 'Multi-line comment: can span several lines; ignored by the compiler.'],
          ['cout << "..." << endl;', 'Prints output to screen; `endl` moves cursor to a new line. Must end with `;`.'],
          ['return 0;', 'Terminates `main()` and signals to the OS that the program finished successfully (0 errors).'],
        ],
        rowsAr: [
          ['#include <iostream>', 'أمر معالج مسبق يضمّن مكتبة الإدخال والإخراج القياسية (`cout`, `cin`, `endl`).'],
          ['using namespace std;', 'تسمح بكتابة `cout` و `cin` مباشرة بدل `std::cout` و `std::cin`.'],
          ['int main() { ... }', 'نقطة البداية الإلزامية لأي برنامج C++، والأقواس `{ }` تحصر جسم الدالة.'],
          ['// تعليق', 'تعليق من سطر واحد — يتجاهله المترجم تمامًا ويُكتب لتوضيح الكود للبشر.'],
          ['/* ... */', 'تعليق متعدد الأسطر — يتجاهله المترجم تمامًا.'],
          ['cout << "..." << endl;', 'أمر طباعة على الشاشة، و `endl` ينزل لسطر جديد، وتنتهي الجملة دائمًا بـ `;`.'],
          ['return 0;', 'يُنهي دالة `main()` ويُبلغ نظام التشغيل أن البرنامج انتهى بنجاح بدون أخطاء.'],
        ],
      },
      {
        captionEn: 'Common C++ Escape Sequences (Official Lec 5, p. 31)',
        captionAr: 'أشهر رموز الهروب في C++ (المحاضرة 5 — ص 31)',
        headersEn: ['Escape Sequence', 'Prints / Action', 'Example String'],
        headersAr: ['رمز الهروب', 'النتيجة / التأثير', 'مثال'],
        monoCols: [0, 2],
        rowsEn: [
          ['\\"', 'Literal double quote (`"`) inside a string.', '"My first C++ \\"program\\"."'],
          ['\\n', 'New line (moves cursor to next line).', '"Line 1\\nLine 2"'],
          ['\\t', 'Horizontal tab (indents/aligns columns).', '"Name:\\tAli"'],
          ['\\\\', 'Literal single backslash (`\\`).', '"C:\\\\CAI115"'],
        ],
        rowsAr: [
          ['\\"', 'طباعة علامة تنصيص مزدوجة (`"`) داخل النص.', '"My first C++ \\"program\\"."'],
          ['\\n', 'النزول إلى سطر جديد (New line).', '"Line 1\\nLine 2"'],
          ['\\t', 'مسافة جدولة أفقية (Tab) لتنسيق الأعمدة.', '"Name:\\tAli"'],
          ['\\\\', 'طباعة شرطة مائلة عكسية واحدة (`\\`).', '"C:\\\\CAI115"'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 5 First Program & Printing Quotation Marks',
        titleAr: 'البرنامج الرسمي من محاضرة 5 + طباعة علامات التنصيص',
        code: `#include <iostream>
using namespace std;

int main() {
    // This program is written for CAI115
    cout << "My first C++ program." << endl;
    cout << "My first C++ \\"program\\"." << endl;
    return 0;
}`,
        sampleOutput: `My first C++ program.\nMy first C++ "program".`,
        noteEn: 'Notice how `\\"` prints a real `"` without ending the string, and `//` is completely ignored.',
        noteAr: 'لاحظ كيف طبعت `\\"` علامة التنصيص `"` فعليًا بدون إنهاء النص، وتم تجاهل سطر التعليق `//` تمامًا.',
      },
    ],
    keyPointsEn: [
      'C++ is **case-sensitive**: `cout` and `int main()` must be lowercase (`Cout` or `Main()` causes a compile error!).',
      'Notice the arrow direction for output: **`cout <<`** (two less-than arrows pointing *out* toward `cout`).',
    ],
    keyPointsAr: [
      'لغة C++ **حسّاسة لحالة الأحرف (Case-Sensitive)**: يجب كتابة `cout` و `int main()` بحروف صغيرة (`Cout` أو `Main()` خطأ!).',
      'اتجاه أسهم الطباعة دائمًا **`cout <<`** (تشير نحو `cout` لإخراج البيانات للشاشة).',
    ],
  },
];

export const CPP2_SECTIONS: ModuleSection[] = [
  {
    number: '2.1',
    titleEn: 'Reserved Words (Keywords), Special Symbols & Identifier Rules',
    titleAr: 'الكلمات المحجوزة، الرموز الخاصة، وقواعد تسمية المعرّفات (Identifiers)',
    sourceRef: 'Lec 6 (p. 2)',
    summaryEn:
      'C++ programs are built from three lexical ingredients: **Reserved Words** (owned by C++, always lowercase), **Special Symbols** (no spaces inside 2-character operators like `<=` or `==`), and **Identifiers** (names you invent following strict rules).',
    summaryAr:
      'أي كود C++ بيتكوّن من 3 عناصر لغوية: **الكلمات المحجوزة (`Reserved Words`)** وهي ملك للغة وحروفها صغيرة دائمًا، و**الرموز الخاصة** (ممنوع ترك مسافة داخل رمز من حرفين مثل `<=` أو `==`)، و**المعرّفات (`Identifiers`)** وهي الأسماء التي تختارها لمتغيراتك ودوالك وفق 4 قواعد صارمة.',
    paragraphsEn: [
      '**Reserved Words (Keywords):** Words owned by the C++ language (`int`, `double`, `char`, `bool`, `const`, `void`, `return`, `if`, `else`, `switch`, `while`, `for`). They are **ALWAYS lowercase** and can **NEVER** be used as variable or function names.',
      '**Special Symbols:** Single characters (`+`, `-`, `*`, `/`, `;`, `,`, `<`, `>`) and two-character tokens (`<=`, `>=`, `==`, `!=`). Putting a space inside a two-character symbol (writing `< =` instead of `<=`) is a **syntax error**!',
      '**The 4 Golden Rules of Identifiers (Lec 6 p. 2):**\n1. May contain **ONLY** letters (`A–Z`, `a–z`), digits (`0–9`), and underscore (`_`).\n2. **MUST start with a letter or `_`** — NEVER a digit!\n3. **NO spaces** and **NO special symbols** (`+`, `-`, `@`, `$`, `#`, `.`).\n4. Cannot be a C++ keyword, and names are **case-sensitive** (`number`, `Number`, and `NUMBER` are three completely different identifiers!).',
    ],
    paragraphsAr: [
      '**الكلمات المحجوزة (`Keywords`):** كلمات مملوكة للغة C++ مثل `int`, `double`, `char`, `bool`, `const`, `void`, `return`, `if`, `else`, `switch`, `while`, `for`. تُكتب **بحروف صغيرة دائمًا** ولا يجوز أبدًا استخدامها كأسماء متغيرات.',
      '**الرموز الخاصة (`Special Symbols`):** رموز أحادية (`+`, `-`, `*`, `/`, `;`, `,`) وثنائية (`<=`, `>=`, `==`, `!=`). **ممنوع ترك مسافة** داخل رمز ثنائي (كتابة `< =` بدل `<=` تسبب خطأ ترجمة!).',
      '**القواعد الـ 4 لتسمية المعرّفات (`Identifiers` — محاضرة 6 ص 2):**\n1. تحتوي **فقط** على حروف (`A–Z`, `a–z`) وأرقام (`0–9`) والشرطة السفلية (`_`).\n2. **يجب أن تبدأ بحرف أو `_`** — ممنوع تبدأ برقم!\n3. **ممنوع المسافات** و**ممنوع الرموز الخاصة** (`+`, `-`, `$`, `@`).\n4. ليست كلمة محجوزة، واللغة **حسّاسة لحالة الحرف** (`number` و `Number` و `NUMBER` ثلاثة متغيرات مختلفة تمامًا!).',
    ],
    tables: [
      {
        captionEn: 'Legal vs Illegal C++ Identifiers (Official Lec 6, p. 2)',
        captionAr: 'جدول المعرّفات القانونية ضد غير القانونية (المحاضرة 6 — ص 2)',
        headersEn: ['Legal Identifier ✓', 'Why Valid', 'Illegal Identifier ✗', 'Why Illegal'],
        headersAr: ['معرّف صحيح ✓', 'سبب الصحة', 'معرّف خاطئ ✗', 'سبب الخطأ'],
        monoCols: [0, 2],
        rowsEn: [
          ['payRate', 'Letters only (camelCase).', 'pay rate', 'Contains a **space**.'],
          ['_count', 'Starts with underscore `_`.', '2nd', 'Starts with a **digit** (`2`).'],
          ['total2', 'Digit allowed after first character.', 'one+two', 'Contains illegal symbol (`+`).'],
          ['MAX_SIZE', 'Letters + underscore.', 'total-2', 'Hyphen `-` is subtraction, not `_`!'],
          ['Number', 'Capitalized, so not a keyword.', 'double', 'Reserved C++ **keyword**!'],
        ],
        rowsAr: [
          ['payRate', 'حروف فقط (صيغة camelCase).', 'pay rate', 'يحتوي على **مسافة**.'],
          ['_count', 'يبدأ بشرطة سفلية `_` (مسموح).', '2nd', 'يبدأ بـ **رقم** (`2`) — ممنوع!'],
          ['total2', 'الأرقام مسموحة بعد الحرف الأول.', 'one+two', 'يحتوي على رمز خاص (`+`).'],
          ['MAX_SIZE', 'حروف وشرطة سفلية `_`.', 'total-2', 'الشرطة `-` علامة طرح وليست `_`!'],
          ['Number', 'مختلف عن أي كلمة محجوزة.', 'double', '**كلمة محجوزة** في C++!'],
        ],
      },
    ],
    keyPointsEn: [
      'Watch the `-` vs `_` exam trap: `total_2` is **LEGAL**, `total-2` is **ILLEGAL**!',
      'Identifiers are **case-sensitive**: `int age = 18;` and `int Age = 20;` are two separate variables.',
    ],
    keyPointsAr: [
      'فخ امتحان شهير: `total_2` **صحيح** (شرطة سفلية)، بينما `total-2` **خاطئ** (علامة ناقص)!',
      'المعرّفات **حسّاسة لحالة الحرف**: `age` غير `Age` تمامًا.',
    ],
  },
  {
    number: '2.2',
    titleEn: 'Core C++ Data Types, Sizes, Scientific Notation & 0-Based Strings',
    titleAr: 'أنواع البيانات الأساسية في C++، أحجامها، الصيغة العلمية، والنصوص (Strings)',
    sourceRef: 'Lec 6 (p. 3)',
    summaryEn:
      'Every variable in C++ must declare a **Data Type** specifying how many bytes it reserves in RAM and what operations are allowed: `int` (4B), `double` (8B, ~15 digits), `float` (4B, 6–7 digits), `char` (1B, single quotes), `bool` (1B, `true`/`false`), and `string` (double quotes, `#include <string>`).',
    summaryAr:
      'كل متغير في C++ لازم نحدد له **نوع بيانات (`Data Type`)** يحدد عدد البايتات المحجوزة له في الرام والعمليات المسموحة عليه: `int` (4 بايت)، `double` (8 بايت، ~15 رقم دقة)، `float` (4 بايت، 6–7 أرقام)، `char` (1 بايت بعلامة تنصيص مفردة)، `bool` (1 بايت)، و `string` (علامتي تنصيص مزدوجة مع `#include <string>`).',
    paragraphsEn: [
      '**Numeric Literal Rules (Lec 6 p. 3):** NEVER write commas inside C++ numbers—write `1000`, NEVER `1,000`! Real numbers can also use **Scientific (`E`) Notation**: `7.8E3` means **`7.8 × 10³ = 7800.0`**, and `2.5E-2` means `0.025`. Prefer `double` over `float` for scientific/measurement calculations because `double` gives **~15 significant digits** instead of only 6–7.',
      '**`char` vs `string` & 0-Based Indexing (Lec 6 p. 3):** A `char` stores **one single character** inside **single quotes** (`\'A\'`, `\'0\'`, `\' \'`). A `string` stores text of any length inside **double quotes** (`"William Jacob"`) and requires `#include <string>`. Crucially, **string character positions ALWAYS start at `0`**: `"William Jacob"` has length **`13`** (including the space!), occupying positions **`0` through `12`**!',
    ],
    paragraphsAr: [
      '**قواعد كتابة الأرقام (محاضرة 6 ص 3):** ممنوع تمامًا كتابة فواصل داخل الأرقام — اكتب `1000` وليس `1,000`! ويمكن كتابة الأعداد العشرية بـ **الصيغة العلمية (`E`)**: فمثلًا `7.8E3` تعني **`7.8 × 10³ = 7800.0`**. ونفضّل `double` على `float` في الحسابات لأن دقته **~15 رقمًا معنويًا** بدل 6–7 فقط.',
      '**الفرق بين `char` و `string` والفهرسة الصفرية (محاضرة 6 ص 3):** النوع `char` يخزّن **حرفًا واحدًا فقط** داخل **علامتي تنصيص مفردتين** (`\'A\'`, `\'0\'`, `\' \'`). أما `string` فيخزّن نصًا كاملًا داخل **علامتي تنصيص مزدوجتين** (`"William Jacob"`) ويتطلب `#include <string>`. وتذكر دائمًا: **ترقيم حروف النص يبدأ من الصفر (`0`)**، فنص `"William Jacob"` طوله **`13`** (المسافة تُحسب حرفًا!) ومواقع حروفه من **`0` إلى `12`**!',
    ],
    tables: [
      {
        captionEn: 'The 6 Core C++ Data Types (Official Lec 6, p. 3)',
        captionAr: 'جدول أنواع البيانات الستة الأساسية في C++ (المحاضرة 6 — ص 3)',
        headersEn: ['Type', 'What It Holds', 'Examples', 'Typical Size / Requirement'],
        headersAr: ['النوع', 'ماذا يخزّن؟', 'أمثلة', 'الحجم المعتاد / الشرط'],
        monoCols: [0, 2, 3],
        rowsEn: [
          ['int', 'Whole numbers (positive, negative, zero — no decimals).', '-6728, 0, 78', '4 bytes'],
          ['double', 'Real numbers with decimals (~15 significant digits).', '2.54, 7.8E3', '8 bytes'],
          ['float', 'Real numbers with lower precision (6–7 significant digits).', '3.14f, 2.5f', '4 bytes'],
          ['char', 'Exactly ONE character enclosed in single quotes.', '\'A\', \'0\', \' \'', '1 byte'],
          ['bool', 'Logical truth value (`true` = 1, `false` = 0).', 'true, false', '1 byte'],
          ['string', 'Sequence of characters in double quotes (0-based positions).', '"William Jacob"', 'Needs #include <string>'],
        ],
        rowsAr: [
          ['int', 'الأعداد الصحيحة (موجب، سالب، صفر — بدون كسور).', '-6728, 0, 78', '4 bytes'],
          ['double', 'الأعداد الحقيقية بكسور (دقة ~15 رقمًا معنويًا).', '2.54, 7.8E3', '8 bytes'],
          ['float', 'أعداد حقيقية بدقة أقل (6–7 أرقام معنوية).', '3.14f, 2.5f', '4 bytes'],
          ['char', 'حرف واحد فقط داخل علامتي تنصيص مفردتين.', '\'A\', \'0\', \' \'', '1 byte'],
          ['bool', 'قيمة منطقية (`true` = 1 أو `false` = 0).', 'true, false', '1 byte'],
          ['string', 'سلسلة نصوص داخل علامتي تنصيص مزدوجتين (تبدأ من فهرس 0).', '"William Jacob"', 'يتطلب #include <string>'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Declaring & Printing All 6 Core Data Types',
        titleAr: 'تعريف وطباعة أنواع البيانات الستة الأساسية',
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int students = 20;
    double pi = 3.14159;
    char grade = 'A';
    bool passed = true;
    string name = "William Jacob";
    cout << name << " | Grade: " << grade << " | Passed: " << passed << endl;
    cout << "Students: " << students << " | Pi: " << pi << endl;
    return 0;
}`,
        sampleOutput: `William Jacob | Grade: A | Passed: 1\nStudents: 20 | Pi: 3.14159`,
        noteEn: 'Notice `cout` prints `bool` values as `1` (`true`) or `0` (`false`) by default.',
        noteAr: 'لاحظ أن `cout` يطبع القيمة المنطقية `bool` افتراضيًا كـ `1` (`true`) أو `0` (`false`).',
      },
    ],
    keyPointsEn: [
      'Watch the quote trap: `\'A\'` is a `char` (1 byte); `"A"` is a `string`! And `\'0\'` (ASCII 48) is NOT the integer `0`!',
      '`int` for counts/whole numbers; `double` for measurements/averages with decimals.',
    ],
    keyPointsAr: [
      'انتبه لفخ التنصيص: `\'A\'` نوعه `char`، بينما `"A"` نوعه `string`! والحرف `\'0\'` (كوده 48) ليس الرقم `0`!',
      'استخدم `int` للأعداد الصحيحة والعدادات، و `double` للقياسات والمتوسطات والكسور.',
    ],
  },
  {
    number: '2.3',
    titleEn: 'Named Constants (const), Variables, 3 Ways to Initialize & Tracing Assignments',
    titleAr: 'الثوابت المسمّاة (`const`)، المتغيرات، طرق الإسناد الـ 3، وتتبع التعيينات',
    sourceRef: 'Lec 6 (pp. 6–7)',
    summaryEn:
      'A **Variable** can change its value during execution, while a **Named Constant (`const`)** is locked forever at declaration. Every variable MUST receive a value in one of 3 ways before being read—otherwise it holds an unpredictable **Garbage Value**!',
    summaryAr:
      '**المتغير (`Variable`)** تتغير قيمته أثناء تشغيل البرنامج، بينما **الثابت المسمّى (`const`)** تُثبّت قيمته لحظة تعريفه ولا تتغير أبدًا. ويجب إعطاء كل متغير قيمة بإحدى الطرق الـ 3 قبل قراءته — وإلا سيحتوي على **قيمة عشوائية (`Garbage Value`)**!',
    paragraphsEn: [
      '**Named Constants (`const`):** Syntax: `const dataType IDENTIFIER = value;` (e.g., `const double CONVERSION = 2.54;`, `const int NO_OF_STUDENTS = 20;`). By convention, constant names use `UPPER_SNAKE_CASE`. Any later attempt to modify a `const` (like `CONVERSION = 3.0;`) causes an immediate **compile error**.',
      '**Three Ways to Give a Variable a Value (Lec 6 p. 6):**\n1. **At Declaration (Initialization):** `int feet = 35;`\n2. **Assignment Statement (`=`):** `feet = 35;`\n3. **User Input (`cin >>`):** `cin >> feet;`',
      '**How Assignment (`=`) Actually Works (Lec 6 p. 7):** In C++, `=` is **NOT** mathematical equality—it means **"evaluate the ENTIRE right-hand side first, then store that result into the variable on the left"**. That\'s why `num1 = num1 + 27;` is 100% legal: it reads the old `num1`, adds `27`, and overwrites `num1` with the new sum!',
    ],
    paragraphsAr: [
      '**الثوابت المسمّاة (`const`):** الصيغة: `const dataType IDENTIFIER = value;` (مثل `const double CONVERSION = 2.54;` و `const int NO_OF_STUDENTS = 20;`). يُفضل كتابة أسماء الثوابت بحروف كبيرة (`UPPER_SNAKE_CASE`). وأي محاولة لتغيير قيمة ثابت لاحقًا تُعطي **خطأ ترجمة فوريًا**.',
      '**الطرق الثلاث لإعطاء المتغير قيمة (محاضرة 6 ص 6):**\n1. **عند التعريف (التهيئة):** `int feet = 35;`\n2. **جملة الإسناد (`=`):** `feet = 35;`\n3. **الإدخال من المستخدم (`cin >>`):** `cin >> feet;`',
      '**كيف تعمل علامة الإسناد `=` (محاضرة 6 ص 7):** علامة `=` في C++ ليست مساواة رياضية؛ معناها **"احسب الطرف الأيمن بالكامل أولًا، ثم خزّن الناتج في المتغير على اليسار"**. لذلك جملة `num1 = num1 + 27;` صحيحة تمامًا لأنها تقرأ قيمة `num1` القديمة وتضيف 27 ثم تحفظ الناتج الجديد في `num1`!',
    ],
    analogy: {
      titleEn: 'Boxes with Labels Analogy',
      titleAr: 'تشبيه الصناديق المُلصق عليها أسماء',
      textEn:
        'A **variable** is a labeled box in RAM whose contents you can swap anytime (`x = 5; x = 9;`). A **`const`** is a labeled glass box locked with a padlock—everyone can read it, nobody can change it. An **uninitialized variable** is a used box that still has random leftover trash (**garbage value**) from whoever used that RAM cell before!',
      textAr:
        '**المتغير** مثل صندوق في الرام عليه اسم ويمكنك تغيير ما بداخله في أي وقت (`x = 5; x = 9;`). أما **`const`** فصندوق زجاجي مقفول بقفل — الكل يقرأ ما فيه ولا أحد يغيره. أما **المتغير غير المُهيأ** فصندوق مستعمل ما زال فيه بقايا عشوائية (**Garbage Value**) من برامج سابقة!',
    },
    tables: [
      {
        captionEn: 'Official Assignment Trace Table from Lec 6 (p. 7)',
        captionAr: 'جدول تتبع الإسنادات الرسمي من المحاضرة 6 (ص 7)',
        headersEn: ['Statement Executed', 'num1', 'num2', 'num3', 'Why?'],
        headersAr: ['الجملة المنفّذة', 'num1', 'num2', 'num3', 'التفسير'],
        monoCols: [0, 1, 2, 3],
        rowsEn: [
          ['int num1, num2, num3;', '?', '?', '?', 'Declared only — hold garbage values!'],
          ['num1 = 18;', '18', '?', '?', 'Stores `18` into `num1`.'],
          ['num1 = num1 + 27;', '45', '?', '?', 'RHS `18 + 27 = 45` overwrites `num1`.'],
          ['num2 = num1;', '45', '45', '?', 'Copies `45` into `num2` (`num1` stays `45`).'],
          ['num3 = num2 / 5;', '45', '45', '9', 'Integer division `45 / 5 = 9`.'],
          ['num3 = num3 / 4;', '45', '45', '2', 'Integer division `9 / 4 = 2` (fraction `.25` dropped!).'],
        ],
        rowsAr: [
          ['int num1, num2, num3;', '?', '?', '?', 'تُعرف فقط — تحتوي قيمًا عشوائية (Garbage)!'],
          ['num1 = 18;', '18', '?', '?', 'تخزين `18` في `num1`.'],
          ['num1 = num1 + 27;', '45', '?', '?', 'حساب الطرف الأيمن `18 + 27 = 45` وحفظه في `num1`.'],
          ['num2 = num1;', '45', '45', '?', 'نسخ `45` إلى `num2` (تظل `num1 = 45`).'],
          ['num3 = num2 / 5;', '45', '45', '9', 'قسمة صحيحة `45 / 5 = 9`.'],
          ['num3 = num3 / 4;', '45', '45', '2', 'قسمة صحيحة `9 / 4 = 2` (يُحذف الكسر `.25`!).'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 6 Assignment Tracing Program',
        titleAr: 'برنامج تتبع التعيينات الرسمي من محاضرة 6',
        code: `#include <iostream>
using namespace std;

int main() {
    int num1, num2, num3;
    num1 = 18;
    num1 = num1 + 27;
    num2 = num1;
    num3 = num2 / 5;
    num3 = num3 / 4;
    cout << num1 << " " << num2 << " " << num3 << endl;
    return 0;
}`,
        sampleOutput: `45 45 2`,
        noteEn: 'Run this in the compiler and verify every row matches the trace table above!',
        noteAr: 'جرّب تشغيله في الكومبايلر وتأكد من تطابق كل خطوة مع جدول التتبع أعلاه!',
      },
    ],
    keyPointsEn: [
      'A `const` MUST be initialized at declaration (`const double PI = 3.14;`) and can never appear on the left of `=` again.',
      'Never read a local variable before assigning or inputting a value—uninitialized local variables hold **garbage values**.',
    ],
    keyPointsAr: [
      'الثابت `const` يجب إعطاؤه قيمة فور تعريفه (`const double PI = 3.14;`) ولا يمكن تعديله لاحقًا.',
      'لا تستخدم أي متغير محلي قبل إسناد أو إدخال قيمة له — وإلا سيحتوي **قيمة عشوائية (Garbage Value)**.',
    ],
  },
];

export const CPP3_SECTIONS: ModuleSection[] = [
  {
    number: '3.1',
    titleEn: 'Console Input (cin >>) & Output (cout <<) Streams',
    titleAr: 'الإدخال (`cin >>`) والإخراج (`cout <<`) وتدفق البيانات',
    sourceRef: 'Lec 6 (p. 9)',
    summaryEn:
      'In C++, `cin >>` extracts typed values from the keyboard into variables (skipping spaces and newlines automatically), while `cout <<` inserts text, variables, and expressions onto the console screen.',
    summaryAr:
      'في C++، الأمر `cin >>` يستقبل القيم التي يكتبها المستخدم من الكيبورد ويخزنها في المتغيرات (ويتخطى المسافات والأسطر الفارغة تلقائيًا)، بينما `cout <<` يطبع النصوص وقيم المتغيرات والتعبيرات على الشاشة.',
    paragraphsEn: [
      '**The Arrow-Direction Memory Trick:** Look at which way the chevrons point!\n• **`cout << value;`** — arrows point **LEFT toward `cout` (screen)** → sending data **OUT** to the display.\n• **`cin >> variable;`** — arrows point **RIGHT toward `variable`** → pulling data **IN** from the keyboard into memory! Writing `cin << feet;` or `cin >> a, b;` is a classic **syntax/logic bug** (Lec 6 & Lab 06).',
      '**Chaining & Whitespace:** You can chain multiple inputs in one statement: `cin >> feet >> inches;`. When the user types `23 7` (separated by a space OR Enter), `cin` automatically skips whitespace and puts `23` into `feet` and `7` into `inches`. Always print a friendly **prompt** (`cout << "Enter ...";`) BEFORE `cin >>` so the user knows what to type!',
      '**Line Breaks & Formatting:** Both `endl` and `"\\n"` move output to a new line (`endl` also flushes the output buffer), while `"\\t"` inserts a horizontal tab.',
    ],
    paragraphsAr: [
      '**خدعة لا تُنسى لاتجاه الأسهم:** انظر لاتجاه الأسهم كأنها اتجاه سريان البيانات!\n• **`cout << value;`** — الأسهم تتجه **نحو `cout` (الشاشة)** ← إخراج البيانات للشاشة.\n• **`cin >> variable;`** — الأسهم تتجه **نحو المتغير** ← إدخال البيانات من الكيبورد للمتغير! كتابة `cin << feet;` أو `cin >> a, b;` من أشهر أخطاء الامتحانات (محاضرة 6 و Lab 06).',
      '**الإدخال المتسلسل (`Chaining`):** يمكنك قراءة أكثر من متغير في سطر واحد: `cin >> feet >> inches;`. عندما يكتب المستخدم `23 7` (بينهم مسافة أو Enter)، يتخطى `cin` المسافات تلقائيًا ويضع `23` في `feet` و `7` في `inches`. ودائمًا اطبع رسالة إرشادية (`Prompt`) بـ `cout <<` قبل `cin >>`!',
      '**الأسطر الجديدة والتنسيق:** كل من `endl` و `"\\n"` ينقل المؤشر لسطر جديد (مع ميزة `endl` في تفريغ المخزن المؤقت)، و `"\\t"` يضيف مسافة جدولة (Tab).',
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 6 Sample: Reading & Printing Feet and Inches',
        titleAr: 'مثال المحاضرة 6 الرسمي: قراءة وطباعة القدم والبوصة',
        code: `#include <iostream>
using namespace std;

int main() {
    int feet, inches;
    cout << "Enter feet and inches: ";
    cin >> feet >> inches;
    cout << "Feet = " << feet << endl;
    cout << "Inches = " << inches << "\\n";
    return 0;
}`,
        stdin: '23 7',
        sampleOutput: `Enter feet and inches: Feet = 23\nInches = 7`,
        noteEn: 'Because `cin >>` skips spaces and newlines, typing `23 7` on one line or two separate lines gives the exact same result.',
        noteAr: 'بما أن `cin >>` يتخطى المسافات والأسطر، إدخال `23 7` في سطر واحد أو سطرين يعطي نفس النتيجة تمامًا.',
      },
    ],
    keyPointsEn: [
      'Always use `cin >> a >> b;` (NEVER `cin >> a, b;` and NEVER `cin << a;`).',
      'Anything inside quotes (`"feet"`) prints literally as text; without quotes (`feet`) prints the variable\'s **stored value**!',
    ],
    keyPointsAr: [
      'اكتب دائمًا `cin >> a >> b;` (ممنوع `cin >> a, b;` وممنوع `cin << a;`).',
      'أي شيء داخل علامتي تنصيص (`"feet"`) يُطبع كنص حرفي، وبدون تنصيص (`feet`) تُطبع **قيمة المتغير**!',
    ],
  },
  {
    number: '3.2',
    titleEn: 'From Algorithm to Complete IPO Program (Feet & Inches → cm + Lab 06)',
    titleAr: 'من الخوارزمية إلى برنامج IPO كامل (تحويل القدم والبوصة لسم + تطبيقات Lab 06)',
    sourceRef: 'Lec 6 (pp. 11–12) · Lab 06',
    summaryEn:
      'Every introductory C++ program follows the **IPO (Input → Process → Output)** pattern: solve a sample case by hand first, declare named constants for fixed conversion factors, read inputs, compute step-by-step, and print clear results.',
    summaryAr:
      'أي برنامج C++ عملي يتبع نمط **IPO (إدخال ← معالجة ← إخراج)**: احل مثالًا يدويًا أولًا، عرّف الثوابت (`const`) لعوامل التحويل، اقرأ المدخلات، احسب الناتج، ثم اطبع المخرجات بوضوح.',
    paragraphsEn: [
      '**Official Lec 6 Worked Example — Convert Length (Feet & Inches → Centimeters):**\n• **Input:** `feet` and `inches` (whole `int` numbers).\n• **Output:** Length in `centimeters` (`double`).\n• **Known Facts (Named Constants):** `INCHES_PER_FOOT = 12` (`const int`) and `CENTIMETERS_PER_INCH = 2.54` (`const double`).\n• **Hand Verification (`15 ft 7 in`):** `totalInches = 12 × 15 + 7 = 187`, then `centimeters = 2.54 × 187 = 474.98 cm`!',
      '**Two Classic Lab 06 IPO Patterns:**\n1. **Average of 3 Marks:** Store average in a `double` and divide by **`3.0`** (NOT `3`!): `double avg = (a + b + c) / 3.0;` so integer division doesn\'t throw away the decimals.\n2. **Minutes to Hours & Remaining Minutes:** Use `/` for whole hours (`135 / 60 = 2`) and `%` for leftover minutes (`135 % 60 = 15`)!',
    ],
    paragraphsAr: [
      '**مثال المحاضرة 6 الكامل — تحويل الطول من قدم وبوصة إلى سنتيمتر:**\n• **المدخلات:** `feet` و `inches` (أعداد صحيحة `int`).\n• **المخرجات:** الطول بالسنتيمتر `centimeters` (`double`).\n• **الثوابت المسمّاة (`const`):** `INCHES_PER_FOOT = 12` و `CENTIMETERS_PER_INCH = 2.54`.\n• **التحقق اليدوي (`15 ft 7 in`):** `totalInches = 12 × 15 + 7 = 187`، ثم `centimeters = 2.54 × 187 = 474.98 cm`!',
      '**تطبيقان أساسيان من Lab 06:**\n1. **متوسط 3 درجات:** خزّن المتوسط في `double` واقسم على **`3.0`** (وليس `3`!): `double avg = (a + b + c) / 3.0;` لمنع حذف الكسور.\n2. **تحويل الدقائق إلى ساعات ودقائق متبقية:** نستخدم `/` للساعات الكاملة (`135 / 60 = 2`) و `%` للدقائق المتبقية (`135 % 60 = 15`)!',
    ],
    tables: [
      {
        captionEn: 'Algorithm-to-C++ Mapping for Convert Length (Official Lec 6, p. 11)',
        captionAr: 'ربط خطوات الخوارزمية بجُمل C++ في برنامج تحويل الطول (المحاضرة 6 — ص 11)',
        headersEn: ['Algorithm Stage', 'C++ Statements'],
        headersAr: ['مرحلة الخوارزمية', 'جُمل C++ المقابلة'],
        monoCols: [1],
        rowsEn: [
          ['1. Get length (Input)', 'cin >> feet >> inches;'],
          ['2. Convert to total inches (Process)', 'totalInches = INCHES_PER_FOOT * feet + inches;'],
          ['3. Convert to centimeters (Process)', 'centimeters = CENTIMETERS_PER_INCH * totalInches;'],
          ['4. Output centimeters (Output)', 'cout << "Centimeters = " << centimeters << endl;'],
        ],
        rowsAr: [
          ['1. قراءة الطول (إدخال)', 'cin >> feet >> inches;'],
          ['2. التحويل لإجمالي البوصات (معالجة)', 'totalInches = INCHES_PER_FOOT * feet + inches;'],
          ['3. التحويل لسنتيمتر (معالجة)', 'centimeters = CENTIMETERS_PER_INCH * totalInches;'],
          ['4. طباعة الناتج (إخراج)', 'cout << "Centimeters = " << centimeters << endl;'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Complete Runnable Lec 6 Program: Feet & Inches → Centimeters',
        titleAr: 'برنامج المحاضرة 6 الكامل: تحويل القدم والبوصة إلى سنتيمتر',
        code: `#include <iostream>
using namespace std;

const double CENTIMETERS_PER_INCH = 2.54;
const int INCHES_PER_FOOT = 12;

int main() {
    int feet, inches, totalInches;
    double centimeters;
    cin >> feet >> inches;
    totalInches = INCHES_PER_FOOT * feet + inches;
    centimeters = CENTIMETERS_PER_INCH * totalInches;
    cout << "Total inches = " << totalInches << endl;
    cout << "Centimeters = " << centimeters << endl;
    return 0;
}`,
        stdin: '15 7',
        sampleOutput: `Total inches = 187\nCentimeters = 474.98`,
        noteEn: 'Watch the Lab 06 Debug Trap: writing `totalInches = feet + inches * 12;` compiles cleanly (Logic Error!) because it multiplies inches by 12 instead of feet!',
        noteAr: 'انتبه لفخ Lab 06: كتابة `totalInches = feet + inches * 12;` تُترجم بدون خطأ لكنها **خطأ منطقي** لأنها ضربت البوصات في 12 بدل الأقدام!',
      },
      {
        titleEn: 'Lab 06 Challenge: Minutes to Hours & Leftover Minutes',
        titleAr: 'تطبيق Lab 06: تحويل الدقائق إلى ساعات ودقائق متبقية',
        code: `#include <iostream>
using namespace std;

const int MINUTES_PER_HOUR = 60;

int main() {
    int totalMinutes;
    cin >> totalMinutes;
    int hours = totalMinutes / MINUTES_PER_HOUR;
    int mins = totalMinutes % MINUTES_PER_HOUR;
    cout << hours << " hr " << mins << " min" << endl;
    return 0;
}`,
        stdin: '135',
        sampleOutput: `2 hr 15 min`,
        noteEn: 'Integer `/` gives whole hours (`135 / 60 = 2`), and `%` gives remaining minutes (`135 % 60 = 15`).',
        noteAr: 'القسمة الصحيحة `/` تعطي الساعات الكاملة (`135 / 60 = 2`) وباقي القسمة `%` يعطي الدقائق المتبقية (`135 % 60 = 15`).',
      },
    ],
    keyPointsEn: [
      'Always test your program against a **hand-calculated** sample (`15 ft 7 in → 187 in → 474.98 cm`) to catch logic errors immediately.',
      'Use `const` for fixed magic numbers (`2.54`, `12`, `60`) so your code is self-documenting and impossible to break accidentally.',
    ],
    keyPointsAr: [
      'اختبر برنامجك دائمًا على **مثال محسوب يدويًا** (`15 ft 7 in → 187 in → 474.98 cm`) لاكتشاف أي خطأ منطقي فورًا.',
      'استخدم `const` للأرقام الثابتة (`2.54`, `12`, `60`) لجعل الكود واضحًا ومحميًا من التعديل الخطأ.',
    ],
  },
  {
    number: '3.3',
    titleEn: 'Classic Pattern: Swapping Two Variables (With & Without temp)',
    titleAr: 'النمط الكلاسيكي: تبديل قيم متغيرين (باستخدام `temp` وبدونه)',
    sourceRef: 'Lab 05 (Trace 1)',
    summaryEn:
      'Writing `a = b; b = a;` FAILS because the first line overwrites `a` forever! To swap two variables safely, either save `a` in a third `temp` variable first (3 lines), or use Lab 05\'s arithmetic trick (`x = x + y; y = x - y; x = x - y;`).',
    summaryAr:
      'كتابة `a = b; b = a;` **تفشل** لأن السطر الأول يمسح قيمة `a` الأصلية للأبد! لتبديل متغيرين بشكل سليم نستخدم متغيرًا ثالثًا مؤقتًا `temp` (3 سطور)، أو الطريقة الحسابية من Lab 05 بدون متغير ثالث (`x = x + y; y = x - y; x = x - y;`).',
    paragraphsEn: [
      'Suppose `a = 5` and `b = 9`. If you naively write `a = b; b = a;`, after line 1 BOTH `a` and `b` equal `9`—the original `5` is lost forever! The standard, safest solution in C++ (works for `int`, `double`, `char`, `string`, everything) is the **3-step `temp` swap**: `int temp = a; a = b; b = temp;`.',
      'Lab 05 (Trace 1) also teaches the clever **no-`temp` arithmetic swap** for integers: `x = x + y; y = x - y; x = x - y;`. Trace it carefully in the table below—it\'s a favorite Output-Prediction question on quizzes!',
    ],
    paragraphsAr: [
      'تخيّل أن `a = 5` و `b = 9`. لو كتبت `a = b; b = a;`، بعد السطر الأول ستصبح `a = 9` و `b = 9` وتضيع القيمة `5` للأبد! الحل القياسي والآمن (ويعمل مع كل الأنواع `int`, `double`, `char`, `string`) هو استخدام متغير مؤقت **`temp`**: `int temp = a; a = b; b = temp;`.',
      'كما يعرض Lab 05 (Trace 1) طريقة **التبديل الحسابي بدون متغير ثالث** للأعداد: `x = x + y; y = x - y; x = x - y;` — تتبعها بدقة في الجدول التالي لأنها تأتي كثيرًا في أسئلة توقع الـ Output!',
    ],
    analogy: {
      titleEn: 'Two Cups of Juice Analogy',
      titleAr: 'تشبيه كوبايتي العصير',
      textEn:
        'You hold a cup of Orange Juice (`a`) and a cup of Apple Juice (`b`) and want to swap them. You can\'t pour `b` directly into `a` without spilling `a`—you grab an **empty third cup (`temp`)**, pour `a` into `temp`, pour `b` into `a`, then pour `temp` into `b`!',
      textAr:
        'معاك كوباية عصير برتقال (`a`) وكوباية عصير تفاح (`b`) وعايز تبدّلهم. ما ينفعش تصب `b` في `a` وإلا هتتلخبط وتضيع `a` — لازم تجيب **كوباية فاضية ثالثة (`temp`)**، تصب `a` في `temp`، ثم `b` في `a`، ثم `temp` في `b`!',
    },
    tables: [
      {
        captionEn: 'Step-by-Step Trace: Arithmetic Swap Without Third Variable (`x = 5, y = 9` — Lab 05)',
        captionAr: 'جدول تتبع التبديل الحسابي بدون متغير ثالث (`x = 5, y = 9` — Lab 05)',
        headersEn: ['Step / Statement', 'x', 'y', 'Calculation'],
        headersAr: ['السطر المنفّذ', 'x', 'y', 'الحساب'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['Initial values', '5', '9', 'Start state'],
          ['x = x + y;', '14', '9', '`5 + 9 = 14` (`x` now holds the sum)'],
          ['y = x - y;', '14', '5', '`14 - 9 = 5` (`y` gets original `x`!)'],
          ['x = x - y;', '9', '5', '`14 - 5 = 9` (`x` gets original `y`!)'],
        ],
        rowsAr: [
          ['القيم الابتدائية', '5', '9', 'بداية التتبع'],
          ['x = x + y;', '14', '9', '`5 + 9 = 14` (`x` تحمل المجموع مؤقتًا)'],
          ['y = x - y;', '14', '5', '`14 - 9 = 5` (`y` أخذت قيمة `x` الأصلية!)'],
          ['x = x - y;', '9', '5', '`14 - 5 = 9` (`x` أخذت قيمة `y` الأصلية!)'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Both Swap Patterns Side-by-Side (Runnable)',
        titleAr: 'طريقتا التبديل معًا (بـ `temp` وبدونه)',
        code: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 9;
    int temp = a;
    a = b;
    b = temp;
    cout << "With temp: " << a << " " << b << endl;

    int x = 5, y = 9;
    x = x + y;
    y = x - y;
    x = x - y;
    cout << "No temp: " << x << " " << y << endl;
    return 0;
}`,
        sampleOutput: `With temp: 9 5\nNo temp: 9 5`,
        noteEn: 'In real software engineering, prefer the `temp` swap—it works for every type and never risks integer overflow!',
        noteAr: 'في البرمجة العملية نفضّل طريقة `temp` لأنها أوضح وتعمل مع كل أنواع البيانات ولا تخشى من الـ Overflow.',
      },
    ],
    keyPointsEn: [
      'Always memorize the exact 3-line `temp` cycle: `temp = a; a = b; b = temp;` (notice the diagonal pattern!).',
      'Watch out for `a = b; b = a;` in Debug challenges—it always leaves both variables equal to `b`.',
    ],
    keyPointsAr: [
      'احفظ الدائرة الثلاثية للتبديل: `temp = a; a = b; b = temp;`.',
      'انتبه لخطأ `a = b; b = a;` في أسئلة تصليح الأخطاء — يجعل المتغيرين بنفس قيمة `b`!',
    ],
  },
];

export const CPP4_SECTIONS: ModuleSection[] = [
  {
    number: '4.1',
    titleEn: 'Arithmetic Operators, Integer Division Truncation & Mixed Expressions',
    titleAr: 'المعاملات الحسابية، فخ القسمة الصحيحة، والتعبيرات المختلطة',
    sourceRef: 'Lec 6 (pp. 4–5) · Lab 06',
    summaryEn:
      'C++ provides 5 arithmetic operators (`+`, `-`, `*`, `/`, `%`). The #1 exam trap in C++ is **Integer Division**: when BOTH operands of `/` are `int`, C++ **truncates (drops)** the entire fractional part (`7 / 2 = 3`, `2 / 3 = 0`)!',
    summaryAr:
      'توفّر C++ خمسة معاملات حسابية (`+`, `-`, `*`, `/`, `%`). أشهر فخ امتحاني في المنهج هو **القسمة الصحيحة (`Integer Division`)**: عندما يكون طرفا القسمة `/` من نوع `int`، تقوم C++ **بحذف الكسر تمامًا بدون تقريب** (`7 / 2 = 3` و `2 / 3 = 0`)!',
    paragraphsEn: [
      '**Integer Division vs Floating-Point Division (Lec 6 p. 4):** If BOTH operands of `/` are integers, the result is an integer with the fraction **discarded** (NOT rounded! `9 / 5 = 1`, NOT `2`; `2 / 3 = 0`). If **at least ONE** operand is `double`/`float` (`7.0 / 2`, `7 / 2.0`, or `7.0 / 2.0`), C++ promotes the other operand and produces a `double` (`3.5`).',
      '**Modulus (`%` — Remainder Operator):** Gives the integer remainder after division (`7 % 2 = 1`, `25 % 7 = 4`, `10 % 5 = 0`). **Strict Rule:** `%` works **ONLY with integers**—writing `7.5 % 2` is a **compile error**! Common uses: checking even/odd (`n % 2 == 0`), extracting the last digit (`n % 10`), and wrapping time (`mins % 60`).',
      '**Mixed-Type Expressions (Lec 6 p. 5):** C++ evaluates ONE operator at a time according to precedence—promotion happens **at each operation**, NOT globally at the start! Look at the famous Lec 6 example **`6 / 4 + 3.9`**:\n1. First evaluate `6 / 4` → BOTH are `int` → **`1`** (NOT `1.5`!).\n2. Next evaluate `1 + 3.9` → mixed `int + double` → `1` promotes to `1.0` → **`4.9`** (NOT `5.4`!).\nSimilarly: `5.4 * 2 - 13.6 + 18 / 2` → `10.8 - 13.6 + 9` → **`6.2`**.',
      '**Type Casting (Avoiding Truncation):** When dividing two `int` variables like `sum` and `count`, cast one operand to `double` using `static_cast<double>(sum) / count` or `(double)sum / count`, or divide by a floating literal like `sum / 6.0`.',
    ],
    paragraphsAr: [
      '**القسمة الصحيحة ضد العشرية (محاضرة 6 ص 4):** إذا كان طرفا `/` من نوع `int`، يُحذف الكسر نهائيًا **بدون تقريب** (`9 / 5 = 1` وليس `2`؛ `2 / 3 = 0`). أما إذا كان **أحد الطرفين على الأقل** عشريًا (`7.0 / 2` أو `7 / 2.0`)، يترقى الطرف الآخر وتكون النتيجة `double` (`3.5`).',
      '**باقي القسمة (`%` — Modulus):** يعطي باقي القسمة الصحيحة (`7 % 2 = 1`، `25 % 7 = 4`). **شرط صارم:** يعمل `%` **مع الأعداد الصحيحة فقط** — كتابة `7.5 % 2` خطأ ترجمة! استخداماته الأشهر: معرفة الزوجي/الفردي (`n % 2 == 0`)، استخراج آخر خانة (`n % 10`)، وحساب الدقائق المتبقية (`mins % 60`).',
      '**التعبيرات المختلطة (`Mixed Expressions` — محاضرة 6 ص 5):** C++ تحسب كل عملية لوحدها حسب الأولوية! انظر لأشهر سؤال في المحاضرة **`6 / 4 + 3.9`**:\n1. أولًا نحسب `6 / 4` ← الطرفان `int` ← الناتج **`1`** (وليس `1.5`!).\n2. ثانيًا نحسب `1 + 3.9` ← `int + double` ← تترقى `1` إلى `1.0` ← الناتج **`4.9`** (وليس `5.4`!).\nومثال آخر: `5.4 * 2 - 13.6 + 18 / 2` ← `10.8 - 13.6 + 9` ← **`6.2`**.',
      '**التحويل الصريح للنوع (`Type Casting`):** عند قسمة متغيرين `int` مثل `sum` و `count`، حوّل أحدهما بـ `static_cast<double>(sum) / count` أو `(double)sum / count` أو اقسم على `6.0` بدل `6`.',
    ],
    tables: [
      {
        captionEn: 'The 5 C++ Arithmetic Operators (Official Lec 6, p. 4)',
        captionAr: 'المعاملات الحسابية الخمسة في C++ (المحاضرة 6 — ص 4)',
        headersEn: ['Operator', 'Meaning', 'Examples & Results'],
        headersAr: ['المعامل', 'المعنى', 'أمثلة ونتائج'],
        monoCols: [0, 2],
        rowsEn: [
          ['+  -  *', 'Add, Subtract, Multiply', '7 * 2 → 14 · 2 + 3.5 → 5.5'],
          ['/ (int / int)', 'Integer division (drops fraction)', '7 / 2 → 3 · 2 / 3 → 0 · 17 / 5 → 3'],
          ['/ (double)', 'Floating-point division (keeps fraction)', '7.0 / 2 → 3.5 · 7 / 2.0 → 3.5'],
          ['%', 'Remainder / Modulus (integers ONLY!)', '7 % 2 → 1 · 17 % 5 → 2 · 25 % 7 → 4'],
        ],
        rowsAr: [
          ['+  -  *', 'الجمع، الطرح، الضرب', '7 * 2 → 14 · 2 + 3.5 → 5.5'],
          ['/ (int / int)', 'قسمة صحيحة (تحذف الكسر تمامًا)', '7 / 2 → 3 · 2 / 3 → 0 · 17 / 5 → 3'],
          ['/ (double)', 'قسمة عشرية (تحتفظ بالكسر)', '7.0 / 2 → 3.5 · 7 / 2.0 → 3.5'],
          ['%', 'باقي القسمة (للأعداد الصحيحة فقط!)', '7 % 2 → 1 · 17 % 5 → 2 · 25 % 7 → 4'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Integer Division, Modulus & Mixed Expressions Live Demo',
        titleAr: 'تجربة القسمة الصحيحة وباقي القسمة والتعبيرات المختلطة',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "7 / 2 = " << 7 / 2 << endl;
    cout << "7.0 / 2 = " << 7.0 / 2 << endl;
    cout << "17 / 5 + 17 % 5 = " << (17 / 5 + 17 % 5) << endl;
    cout << "6 / 4 + 3.9 = " << (6 / 4 + 3.9) << endl;
    return 0;
}`,
        sampleOutput: `7 / 2 = 3\n7.0 / 2 = 3.5\n17 / 5 + 17 % 5 = 5\n6 / 4 + 3.9 = 4.9`,
        noteEn: 'Checkpoint from Lec 7: `17 / 5 = 3` and `17 % 5 = 2`, so `3 + 2 = 5`!',
        noteAr: 'سؤال اختبار المحاضرة: `17 / 5 = 3` و `17 % 5 = 2`، إذن المجموع `3 + 2 = 5`!',
      },
    ],
    keyPointsEn: [
      '`double x = 7 / 2;` STILL stores **`3.0`** (NOT `3.5`) because `7 / 2` executes FIRST as `int / int = 3`, and only converts to `double` afterward!',
      '`%` works ONLY on integers; `a % b` when `0 <= a < b` is simply `a` (e.g., `2 % 5 = 2`).',
    ],
    keyPointsAr: [
      'فخ شهير: `double x = 7 / 2;` تخزّن **`3.0`** (وليس `3.5`) لأن `7 / 2` تُحسب أولًا كقسمة صحيحة (`3`) قبل التخزين!',
      'معامل `%` للأعداد الصحيحة فقط، وإذا كان المقسوم أصغر من المقسوم عليه مثل `2 % 5` فالناتج هو `2`.',
    ],
  },
  {
    number: '4.2',
    titleEn: 'Order of Precedence, Associativity & Compound Assignment',
    titleAr: 'أولوية العمليات الحسابية، اتجاه التجميع، ومعاملات الإسناد المركّب',
    sourceRef: 'Lec 6 (pp. 5, 8)',
    summaryEn:
      'C++ evaluates arithmetic in strict priority order: **(1) Parentheses `( )`**, **(2) `*`, `/`, `%`**, **(3) `+`, `-`**, resolving ties **Left → Right**. Compound assignment (`+=`, `-=`, `*=`, `/=`, `%=`) provides concise shorthand for updating a variable.',
    summaryAr:
      'تحسب C++ العمليات الحسابية بترتيب أولوية صارم: **(1) الأقواس `( )`**، **(2) الضرب والقسمة والباقي `*`, `/`, `%`**، **(3) الجمع والطرح `+`, `-`**، وعند التساوي في الأولوية ننفّذ من **اليسار لليمين**. وتوفّر معاملات الإسناد المركّب (`+=`, `-=`, `*=`, `/=`, `%=`) اختصارًا أنيقًا لتحديث المتغير.',
    paragraphsEn: [
      '**Step-by-Step Evaluation of Official Lec 6 Expression:** `3 * 7 - 6 + 2 * 5 / 4 + 6`\n1. Left-to-right `* / %`: `3 * 7 = 21` → `21 - 6 + 2 * 5 / 4 + 6`\n2. Next `*`: `2 * 5 = 10` → `21 - 6 + 10 / 4 + 6`\n3. Next `/` (integer!): `10 / 4 = 2` → `21 - 6 + 2 + 6`\n4. Left-to-right `+ -`: `21 - 6 = 15` → `15 + 2 = 17` → `17 + 6 = ` **`23`**!\nNotice how `10 / 4` became **`2`**, NOT `2.5`—if you did `5 / 4` first instead of left-to-right `2 * 5`, you would wrongly get `2 * 1 = 2` here by luck, or completely wrong answers on `3 * 5 / 4` (`15 / 4 = 3` vs `3 * 1 = 3` vs `5 / 2 * 2 = 4` vs `5 / 4 = 1`)!',
      '**Compound Assignment Subtlety:** In `x *= y + 2;`, the ENTIRE right-hand side is evaluated first as if wrapped in parentheses: `x = x * (y + 2);` (NOT `x * y + 2`!).',
    ],
    paragraphsAr: [
      '**تتبع مثال المحاضرة 6 الرسمي خطوة بخطوة:** `3 * 7 - 6 + 2 * 5 / 4 + 6`\n1. من اليسار لليمين لـ `* / %`: `3 * 7 = 21` ← `21 - 6 + 2 * 5 / 4 + 6`\n2. الضرب التالي: `2 * 5 = 10` ← `21 - 6 + 10 / 4 + 6`\n3. القسمة الصحيحة: `10 / 4 = 2` ← `21 - 6 + 2 + 6`\n4. الجمع والطرح من اليسار لليمين: `21 - 6 = 15` ← `15 + 2 = 17` ← `17 + 6 = ` **`23`**!',
      '**ملاحظة ذكية في الإسناد المركّب:** جملة `x *= y + 2;` تعني `x = x * (y + 2);` (يُحسب الطرف الأيمن كاملًا أولًا ثم يُضرب في `x`).',
    ],
    tables: [
      {
        captionEn: 'Compound Assignment Operators Table (Starting from `x = 10, y = 3` — Lec 6, p. 8)',
        captionAr: 'جدول معاملات الإسناد المركّب (بافتراض `x = 10, y = 3` لكل صف مستقل — محاضرة 6 ص 8)',
        headersEn: ['Statement', 'Equivalent To', 'Result (`x = 10, y = 3`)'],
        headersAr: ['الجملة المختصرة', 'تكافئ', 'الناتج (`x = 10, y = 3`)'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['x += 5;', 'x = x + 5;', '15'],
          ['x -= y;', 'x = x - y;', '7'],
          ['x *= y;', 'x = x * y;', '30'],
          ['x /= y;', 'x = x / y;', '3'],
          ['x %= y;', 'x = x % y;', '1'],
        ],
        rowsAr: [
          ['x += 5;', 'x = x + 5;', '15'],
          ['x -= y;', 'x = x - y;', '7'],
          ['x *= y;', 'x = x * y;', '30'],
          ['x /= y;', 'x = x / y;', '3'],
          ['x %= y;', 'x = x % y;', '1'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Verifying Lec 6 Precedence Expression & Compound Assignment',
        titleAr: 'التحقق من تعبير الأولويات والإسناد المركّب من محاضرة 6',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << (3 * 7 - 6 + 2 * 5 / 4 + 6) << endl;
    int x = 10, y = 3;
    x /= y;
    cout << "10 /= 3 -> " << x << endl;
    x = 10;
    x %= y;
    cout << "10 %= 3 -> " << x << endl;
    return 0;
}`,
        sampleOutput: `23\n10 /= 3 -> 3\n10 %= 3 -> 1`,
      },
    ],
    keyPointsEn: [
      'Precedence order: **`( )`** → **`*  /  %`** (Left → Right) → **`+  -`** (Left → Right).',
      'When in doubt on a complex formula, add explicit parentheses `( )`—they make your intent unmistakable and cost zero runtime speed!',
    ],
    keyPointsAr: [
      'ترتيب الأولوية: **`( )`** ← **`*  /  %`** (من اليسار لليمين) ← **`+  -`** (من اليسار لليمين).',
      'عند كتابة معادلة معقدة، استخدم الأقواس `( )` دائمًا لتوضيح قصدك ومنع أي خطأ منطقي.',
    ],
  },
  {
    number: '4.3',
    titleEn: 'Increment & Decrement: Prefix (++x / --x) vs Postfix (x++ / x--)',
    titleAr: 'الزيادة والنقصان: القبلي (`++x` / `--x`) ضد البعدي (`x++` / `x--`)',
    sourceRef: 'Lec 6 (p. 8) · Lec 7',
    summaryEn:
      'Both `++x` and `x++` add `1` to `x` (and `--x`/`x--` subtract `1`). When written alone (`x++;`), they behave identically—the difference appears ONLY when used inside a larger expression: **Prefix changes FIRST then uses; Postfix uses FIRST then changes!**',
    summaryAr:
      'كل من `++x` و `x++` يزيد `x` بمقدار `1` (و `--x` و `x--` ينقص `1`). عندما تُكتب منفردةً (`x++;`) لا يوجد فرق، ويظهر الفرق فقط داخل تعبير أكبر: **القبلي (`++x`) يغيّر أولًا ثم يستخدم؛ البعدي (`x++`) يستخدم القيمة القديمة أولًا ثم يغيّر!**',
    paragraphsEn: [
      '**Trace the Official Lec 6 & Lec 7 Examples:**\n• Example 1: `int x = 5; int y = x++; int z = ++x;`\n  - Line 1: `x = 5`.\n  - Line 2 (`y = x++`, Postfix): use OLD `x` (`5`) for `y` (`y = 5`), THEN increment `x` (`x = 6`).\n  - Line 3 (`z = ++x`, Prefix): increment `x` FIRST (`x = 7`), THEN use NEW `x` (`7`) for `z` (`z = 7`).\n  - Final values: **`x = 7, y = 5, z = 7`**!\n• Example 2 (Lec 7 Checkpoint): `int x = 5; int y = x++ + 2;` → Postfix uses `5`, so `y = 5 + 2 = 7`, then `x` becomes `6` ⇒ **`x = 6, y = 7`**!',
    ],
    paragraphsAr: [
      '**تتبع أمثلة المحاضرة 6 و 7 الرسمية:**\n• مثال 1: `int x = 5; int y = x++; int z = ++x;`\n  - السطر 1: `x = 5`.\n  - السطر 2 (`y = x++` — بعدي): نستخدم القيمة القديمة `5` لـ `y` (`y = 5`)، ثم نزيد `x` لتصبح `6`.\n  - السطر 3 (`z = ++x` — قبلي): نزيد `x` أولًا لتصبح `7`، ثم نعطيها لـ `z` (`z = 7`).\n  - القيم النهائية: **`x = 7, y = 5, z = 7`**!\n• مثال 2 (سؤال اختبار محاضرة 7): `int x = 5; int y = x++ + 2;` ← نستخدم `5` فيصبح `y = 5 + 2 = 7` ثم تصبح `x = 6` ⇒ **`x = 6, y = 7`**!',
    ],
    tables: [
      {
        captionEn: 'Prefix vs Postfix Side-by-Side (Lec 6, p. 8)',
        captionAr: 'مقارنة الزيادة والنقصان القبلية والبعدية (المحاضرة 6 — ص 8)',
        headersEn: ['Form', 'Rule', 'Starting `x = 5`', 'Resulting `y`', 'Resulting `x`'],
        headersAr: ['الصيغة', 'القاعدة', 'البداية `x = 5`', 'قيمة `y`', 'قيمة `x` بعد التنفيذ'],
        monoCols: [0, 2, 3, 4],
        rowsEn: [
          ['++x (Prefix)', '**Change first**, then use new value', 'y = ++x;', '6', '6'],
          ['x++ (Postfix)', '**Use old value first**, then change', 'y = x++;', '5', '6'],
          ['--x (Prefix)', '**Decrement first**, then use new value', 'y = --x;', '4', '4'],
          ['x-- (Postfix)', '**Use old value first**, then decrement', 'y = x--;', '5', '4'],
        ],
        rowsAr: [
          ['++x (قبلي)', '**غيّر أولًا** ثم استخدم القيمة الجديدة', 'y = ++x;', '6', '6'],
          ['x++ (بعدي)', '**استخدم القديمة أولًا** ثم غيّر', 'y = x++;', '5', '6'],
          ['--x (قبلي)', '**أنقص أولًا** ثم استخدم الجديدة', 'y = --x;', '4', '4'],
          ['x-- (بعدي)', '**استخدم القديمة أولًا** ثم أنقص', 'y = x--;', '5', '4'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Prefix & Postfix Trace Demo',
        titleAr: 'تجربة عملية للزيادة القبلية والبعدية',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int y = x++;
    int z = ++x;
    cout << "x=" << x << " y=" << y << " z=" << z << endl;
    return 0;
}`,
        sampleOutput: `x=7 y=5 z=7`,
      },
    ],
    callout: {
      labelEn: 'NEVER Write `i = i++;` (Lec 7 Watch-Out!)',
      labelAr: 'تحذير مهم من محاضرة 7: إوعى تكتب `i = i++;`!',
      textEn:
        'Writing `i = i++;` is undefined behavior in C++ and can leave `i` unchanged forever in a loop! Always write simply **`i++;`** or **`++i;`** or **`i += 1;`**.',
      textAr:
        'كتابة `i = i++;` سلوك غير معرّف (Undefined Behavior) في C++ وقد يوقف تحديث العداد تمامًا ويسبب حلقة لا نهائية! اكتب دائمًا **`i++;`** أو **`++i;`** فقط.',
      variant: 'trap',
    },
    keyPointsEn: [
      'Prefix (`++x`): **Change → Use**. Postfix (`x++`): **Use → Change**.',
      'As a standalone statement (`x++;` vs `++x;`), both simply add `1` to `x`.',
    ],
    keyPointsAr: [
      'القبلي (`++x`): **غيّر ← استخدم**. البعدي (`x++`): **استخدم ← غيّر**.',
      'كجملة مستقلة (`x++;` أو `++x;`)، الاثنان يزيدان `x` بواحد فقط بدون فرق.',
    ],
  },
];
