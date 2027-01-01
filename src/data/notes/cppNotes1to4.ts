import type { ModuleSection } from '../../types/course';

/**
 * Visual PDF-slide-style bilingual Study Notes for Track 1 · C++ Modules 1, 2, 3, and 4.
 * Echoes the exact clean slide layouts of Lec 5, Lec 6, Lab 05 & Lab 06.
 * Strict RTL/Bidi safety: every C++ operator/statement in Arabic text is wrapped in backticks.
 */

export const CPP1_SECTIONS: ModuleSection[] = [
  {
    number: '1.1',
    titleEn: 'Programming Languages, Syntax, The 3 Generations & Translators',
    titleAr: 'لغات البرمجة، القواعد (`Syntax`)، الأجيال الثلاثة، والمترجمات',
    sourceRef: 'Lec 5 (pp. 4–6, 25–26)',
    summaryEn:
      'CPUs understand ONLY binary Machine Language (`0`s and `1`s). Languages evolved across **3 generations** (`Machine → Assembly → High-Level C++`), needing an **Assembler** or **Compiler** to translate human code into machine instructions.',
    summaryAr:
      'المعالج لا يفهم إلا لغة الآلة الثنائية (`0` و `1`). تطورت اللغات عبر **3 أجيال** (`الآلة ← Assembly ← اللغات عالية المستوى مثل C++`) ولذلك نحتاج إلى **`Assembler`** أو **`Compiler`** للترجمة.',
    cardGrids: [
      {
        titleEn: 'The 3 Basic Definitions (Official Lec 5, p. 4)',
        titleAr: 'التعريفات الثلاثة الأساسية (المحاضرة 5 — ص 4)',
        columns: 3,
        cards: [
          {
            badge: '{ }',
            color: 'cyan',
            titleEn: 'Programming Language',
            titleAr: 'لغة البرمجة',
            bodyEn: 'A set of rules, symbols, and special words used to write computer programs.',
            bodyAr: 'مجموعة من القواعد والرموز والكلمات الخاصة لكتابة برامج الحاسب.',
          },
          {
            badge: '.cpp',
            color: 'indigo',
            titleEn: 'Computer Program',
            titleAr: 'البرنامج الحاسوبي',
            bodyEn: 'A sequence of statements whose objective is to accomplish a specific task.',
            bodyAr: 'سلسلة مرتبة من التعليمات (`Statements`) هدفها إنجاز مهمة محددة.',
          },
          {
            badge: 'Aa',
            color: 'amber',
            titleEn: 'Syntax (Grammar Rules)',
            titleAr: 'قواعد الكتابة (`Syntax`)',
            bulletsEn: [
              'Rules defining which statements are legal.',
              '**Legal:** `perimeter = 2 * (length + width)`',
              '**Illegal:** `perimeter = 2 * (length + width` (missing `)`).',
            ],
            bulletsAr: [
              'القواعد التي تحدد الجُمل القانونية في اللغة.',
              '**صحيح:** `perimeter = 2 * (length + width)`',
              '**خاطئ:** `perimeter = 2 * (length + width` (ناقص قوس `)`).',
            ],
          },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: 'Translators Into Machine Language (Official Lec 5, pp. 25–26)',
        captionAr: 'المترجمات إلى لغة الآلة (المحاضرة 5 — ص 25–26)',
        left: {
          badge: 'GEN 2',
          accent: 'amber',
          titleEn: 'Assembler',
          titleAr: 'المجمّع (`Assembler`)',
          pointsEn: [
            'Translates **Assembly Language** → **Machine Language**.',
            'Converts short mnemonics (`LOAD`, `MULT`, `STOR`, `ADD`, `SUB`) into binary opcodes.',
          ],
          pointsAr: [
            'يحوّل برنامج **لغة التجميع (`Assembly`)** ← **لغة الآلة**.',
            'يترجم الاختصارات الرمزية (`LOAD`, `MULT`, `STOR`, `ADD`, `SUB`) إلى أكواد ثنائية.',
          ],
        },
        right: {
          badge: 'GEN 3 ★',
          accent: 'cyan',
          titleEn: 'Compiler',
          titleAr: 'المترجم (`Compiler`)',
          pointsEn: [
            'Translates **High-Level Language** (C++, C, Pascal, FORTRAN) → **Machine Language**.',
            'Checks syntax rules first, then builds `.obj` object code.',
          ],
          pointsAr: [
            'يحوّل برنامج **اللغة عالية المستوى** (مثل C++) ← **لغة الآلة**.',
            'يفحص قواعد اللغة (`Syntax`) أولًا ثم ينتج ملف الكود الكائني `.obj`.',
          ],
        },
      },
    ],
    tables: [
      {
        captionEn: 'Evolution Across 3 Generations (`pay = rate × hours`) & Assembly Mnemonics (Lec 5, pp. 6 & 25)',
        captionAr: 'الأجيال الثلاثة لنفس المهمة (`pay = rate × hours`) واختصارات Assembly الرسمية',
        headersEn: ['Gen / Mnemonic', 'Level / Binary Code', 'Example / Operation'],
        headersAr: ['الجيل / الاختصار', 'المستوى / كود الآلة', 'المثال / العملية'],
        monoCols: [0, 1],
        rowsEn: [
          ['Gen 1 · Machine', 'Binary 0s & 1s', '`100100 010001 / 100110 010010 / 100010 010011`'],
          ['Gen 2 · Assembly', 'Mnemonics + Assembler', '`LOAD rate / MULT hours / STOR pay`'],
          ['Gen 3 · High-Level', 'C++, C, Java, C#, Pascal', '`pay = rate * hours;` (uses **Compiler**)'],
          ['LOAD / STOR', '100100 / 100010', 'Load from memory / Store back to memory'],
          ['MULT / ADD / SUB', '100110 / 100101 / 100011', 'Multiply / Add / Subtract'],
        ],
        rowsAr: [
          ['الجيل 1 · الآلة', 'ثنائي `0` و `1`', '`100100 010001 / 100110 010010 / 100010 010011`'],
          ['الجيل 2 · Assembly', 'اختصارات + Assembler', '`LOAD rate / MULT hours / STOR pay`'],
          ['الجيل 3 · عالية المستوى', 'C++, C, Java, C#, Pascal', '`pay = rate * hours;` (تستخدم **Compiler**)'],
          ['LOAD / STOR', '100100 / 100010', 'تحميل من الذاكرة / حفظ في الذاكرة'],
          ['MULT / ADD / SUB', '100110 / 100101 / 100011', 'ضرب / جمع / طرح'],
        ],
      },
    ],
    keyPointsEn: [
      'C++ is **Generation 3 (High-Level)** and uses a **Compiler** (NEVER an Assembler!).',
      'Mnemonics (`LOAD`, `STOR`, `MULT`, `ADD`, `SUB`) belong to **Assembly (Gen 2)**.',
    ],
    keyPointsAr: [
      'لغة C++ من **الجيل الثالث** وتُترجم بواسطة **Compiler** (وليس Assembler!).',
      'الاختصارات (`LOAD`, `STOR`, `MULT`, `ADD`, `SUB`) تخص **لغة Assembly (الجيل الثاني)**.',
    ],
  },
  {
    number: '1.2',
    titleEn: 'The 6 Steps to Execute a C++ Program & Syntax vs Logic Errors',
    titleAr: 'الخطوات الـ 6 لتنفيذ برنامج C++ والفرق بين أخطاء الـ `Syntax` وأخطاء المنطق',
    sourceRef: 'Lec 5 (pp. 28, 35–36) · Lec 6 (p. 10)',
    summaryEn:
      'Every C++ program travels through **6 exact stages** (`Editor → Preprocessor → Compiler → Linker → Loader → Execution`). Passing the Compiler guarantees legal syntax—NOT a logically correct answer!',
    summaryAr:
      'يمر أي برنامج C++ بـ **6 خطوات مرتبة بدقة** (`Editor ← Preprocessor ← Compiler ← Linker ← Loader ← Execution`). وتذكر: نجاح الترجمة يضمن سلامة الـ `Syntax` فقط، ولا يضمن صحة المنطق!',
    flows: [
      {
        titleEn: 'Six Steps to Execute a C++ Program (`.cpp → .obj → .exe → RAM` — Lec 5 p. 28)',
        titleAr: 'رحلة الخطوات الـ 6 لتنفيذ برنامج C++ (`.cpp ← .obj ← .exe ← RAM`)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Editor', titleAr: 'المحرر (Editor)', subEn: 'Write source code (`.cpp`).', subAr: 'كتابة الكود المصدري (`.cpp`).' },
          { badge: '02', color: 'indigo', titleEn: 'Preprocessor', titleAr: 'المعالج المسبق', subEn: 'Handles `#` directives (`#include`).', subAr: 'يعالج أوامر `#` مثل `#include`.' },
          { badge: '03', color: 'amber', titleEn: 'Compiler', titleAr: 'المترجم (Compiler)', subEn: 'Checks syntax (error → Step 1!) → `.obj`.', subAr: 'يفحص الـ Syntax (خطأ ← خطوة 1!) ← `.obj`.' },
          { badge: '04', color: 'violet', titleEn: 'Linker', titleAr: 'الرابط (Linker)', subEn: 'Joins `.obj` + SDK libraries → `.exe`.', subAr: 'يربط `.obj` + مكتبات الـ SDK ← `.exe`.' },
          { badge: '05', color: 'emerald', titleEn: 'Loader', titleAr: 'المحمّل (Loader)', subEn: 'Loads `.exe` into Main Memory (`RAM`).', subAr: 'يحمّل `.exe` داخل الـ `RAM`.' },
          { badge: '06', color: 'rose', titleEn: 'Execution', titleAr: 'التنفيذ (Execution)', subEn: 'CPU runs instructions from `main()`.', subAr: 'ينفّذ المعالج الكود من `main()`.' },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: 'Syntax Error vs Logic Error (Official Lec 5 p. 36 & Lec 6 p. 10)',
        captionAr: 'الخطأ اللغوي (`Syntax Error`) ضد الخطأ المنطقي (`Logic Error`)',
        left: {
          badge: 'CAUGHT BY COMPILER',
          accent: 'rose',
          titleEn: 'Syntax Error',
          titleAr: 'الخطأ اللغوي (Syntax Error)',
          pointsEn: [
            'Breaks C++ grammar/punctuation rules.',
            'Compiler **STOPS** and sends you back to **Step 1 (Editor)**.',
            'Examples: missing `;`, `cin << x;`, unclosed `"`, typo `Cout`.',
          ],
          pointsAr: [
            'مخالفة قواعد كتابة لغة C++.',
            'المترجم **يوقف البناء** ويعيدك للخطوة 1 (`Editor`).',
            'أمثلة: نسيان `;`، كتابة `cin << x;`، نسيان `"`، أو خطأ إملائي.',
          ],
        },
        right: {
          badge: 'SILENT BUG!',
          accent: 'amber',
          titleEn: 'Logic Error',
          titleAr: 'الخطأ المنطقي (Logic Error)',
          pointsEn: [
            '100% legal syntax, but **wrong math or algorithm**.',
            'Compiler gives **ZERO errors**—program runs and prints the **wrong result**!',
            'Examples: `area = length + width;` instead of `*`; `2 + 3 * 5` (`17`) instead of `(2 + 3) * 5` (`25`).',
          ],
          pointsAr: [
            'قواعد كتابة صحيحة 100% لكن **المعادلة أو الفكرة خاطئة**.',
            'المترجم لا يظهر أي خطأ — يعمل البرنامج ويطبع **نتيجة خاطئة**!',
            'أمثلة: `area = length + width;` بدل `*`؛ أو `2 + 3 * 5` (`17`) بدل `(2 + 3) * 5` (`25`).',
          ],
        },
      },
    ],
    keyPointsEn: [
      '**Preprocessor** = `#` lines · **Compiler** = syntax & `.obj` · **Linker** = SDK libs → `.exe` · **Loader** = into `RAM`.',
      'Always test output by hand—compiling cleanly does NOT guarantee logic correctness!',
    ],
    keyPointsAr: [
      '**Preprocessor** لأوامر `#` · **Compiler** للـ Syntax و `.obj` · **Linker** لمكتبات SDK ← `.exe` · **Loader** للـ `RAM`.',
      'اختبر مخرجات برنامجك يدويًا دائمًا — نجاح الترجمة لا يعني عدم وجود **Logic Error**!',
    ],
  },
  {
    number: '1.3',
    titleEn: 'Anatomy of Your First C++ Program, Comments & Escape Sequences',
    titleAr: 'تشريح أول برنامج C++، التعليقات، ورموز الهروب (`Escape Sequences`)',
    sourceRef: 'Lec 5 (pp. 30–31) · Lab 05',
    summaryEn:
      'Every C++ program starts in `int main()`, includes `<iostream>` for `cout <<`, ends every statement with `;`, ignores comments (`//`, `/* */`), and prints special symbols with backslash escape sequences (`\\"`, `\\n`, `\\t`, `\\\\`).',
    summaryAr:
      'يبدأ كل برنامج C++ من `int main()`، ويضمّن `<iostream>` للطباعة عبر `cout <<`، وتنتهي كل جملة بـ `;`، وتُطبع الرموز الخاصة بـ **رموز الهروب** (`\\"`, `\\n`, `\\t`, `\\\\`).',
    tables: [
      {
        captionEn: 'Line-by-Line Anatomy of a C++ Program (Lec 5, p. 30)',
        captionAr: 'شرح سطر بسطر لأول برنامج C++ (المحاضرة 5 — ص 30)',
        headersEn: ['Code Element', 'Exact Purpose'],
        headersAr: ['العنصر / السطر', 'الوظيفة الدقيقة'],
        monoCols: [0],
        rowsEn: [
          ['#include <iostream>', 'Preprocessor directive loading console I/O (`cout`, `cin`, `endl`).'],
          ['using namespace std;', 'Lets us write `cout` instead of `std::cout`.'],
          ['int main() { ... }', 'Mandatory starting point; `{ }` group the body statements.'],
          ['// ...  or  /* ... */', 'Single-line / multi-line comments (ignored by compiler).'],
          ['cout << "..." << endl;', 'Prints output & moves to a new line. Ends with `;`.'],
          ['return 0;', 'Ends `main()` and tells the OS the program succeeded.'],
        ],
        rowsAr: [
          ['#include <iostream>', 'أمر معالج مسبق يضمّن مكتبة الإدخال والإخراج (`cout`, `cin`, `endl`).'],
          ['using namespace std;', 'يسمح بكتابة `cout` مباشرةً بدل `std::cout`.'],
          ['int main() { ... }', 'نقطة البداية الإلزامية، والأقواس `{ }` تحصر جسم الدالة.'],
          ['// ...  أو  /* ... */', 'تعليقات (سطر واحد أو عدة أسطر) يتجاهلها المترجم تمامًا.'],
          ['cout << "..." << endl;', 'أمر الطباعة والانتقال لسطر جديد، وينتهي دائمًا بـ `;`.'],
          ['return 0;', 'يُنهي `main()` ويُبلغ النظام بنجاح التشغيل.'],
        ],
      },
      {
        captionEn: 'Common Escape Sequences (Official Lec 5, p. 31 — Why `\\"`?)',
        captionAr: 'أشهر رموز الهروب في C++ (المحاضرة 5 — ص 31)',
        headersEn: ['Sequence', 'Effect / Prints', 'Example'],
        headersAr: ['الرمز', 'النتيجة / التأثير', 'مثال'],
        monoCols: [0, 2],
        rowsEn: [
          ['\\"', 'Literal double quote `"` (without ending string!)', '"My first C++ \\"program\\"."'],
          ['\\n', 'New line', '"Line 1\\nLine 2"'],
          ['\\t', 'Horizontal tab', '"Name:\\tAli"'],
          ['\\\\', 'Literal single backslash `\\`', '"C:\\\\CAI115"'],
        ],
        rowsAr: [
          ['\\"', 'طباعة علامة تنصيص `"` حرفيًا بدون إنهاء النص!', '"My first C++ \\"program\\"."'],
          ['\\n', 'سطر جديد', '"Line 1\\nLine 2"'],
          ['\\t', 'مسافة جدولة (Tab)', '"Name:\\tAli"'],
          ['\\\\', 'طباعة شرطة مائلة عكسية واحدة `\\`', '"C:\\\\CAI115"'],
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
        noteEn: '`\\"` tells the compiler to print a real `"` instead of closing the string!',
        noteAr: 'الرمز `\\"` يخبر المترجم أن يطبع علامة التنصيص `"` نفسها بدل إغلاق النص!',
      },
    ],
    keyPointsEn: [
      'C++ is **case-sensitive**: `cout` and `int main()` must be lowercase (`Cout` fails to compile!).',
      'Output arrows point left toward `cout`: **`cout <<`**.',
    ],
    keyPointsAr: [
      'لغة C++ **حسّاسة لحالة الحرف**: يجب كتابة `cout` و `int main()` بحروف صغيرة (`Cout` خطأ!).',
      'أسهم الطباعة تشير دائمًا نحو `cout`: **`cout <<`**.',
    ],
  },
];

export const CPP2_SECTIONS: ModuleSection[] = [
  {
    number: '2.1',
    titleEn: 'Reserved Words (Keywords), Special Symbols & Identifier Rules',
    titleAr: 'الكلمات المحجوزة، الرموز الخاصة، وقواعد تسمية المعرّفات (`Identifiers`)',
    sourceRef: 'Lec 6 (p. 2)',
    summaryEn:
      'Reserved words belong to C++ (always lowercase, never usable as names), 2-character symbols allow **no space inside** (`<=`, not `< =`), and Identifiers follow **4 strict naming rules**.',
    summaryAr:
      'الكلمات المحجوزة ملك للغة (حروف صغيرة دائمًا)، والرموز الثنائية **ممنوع فصلها بمسافة** (`<=` وليست `< =`)، وتسمية المعرّفات (`Identifiers`) تخضع لـ **4 قواعد صارمة**.',
    syntaxBoxes: [
      {
        color: 'indigo',
        labelEn: 'Reserved Words (Always Lowercase · Never Variable Names)',
        labelAr: 'الكلمات المحجوزة (حروف صغيرة دائمًا · ممنوع استخدامها كأسماء)',
        chips: ['int', 'double', 'char', 'bool', 'const', 'void', 'return', 'if', 'else', 'switch', 'while', 'for'],
      },
      {
        color: 'cyan',
        labelEn: 'Special Symbols (NO Space Inside 2-Char Symbols!)',
        labelAr: 'الرموز الخاصة (ممنوع ترك مسافة داخل رمز من حرفين!)',
        chips: ['+', '-', '*', '/', ';', ',', '<=', '>=', '==', '!='],
        noteEn: 'Write `<=`, NEVER `< =`!',
        noteAr: 'اكتب `<=` وليس `< =` أبدًا!',
      },
    ],
    cardGrids: [
      {
        titleEn: 'The 4 Rules of Choosing Legal Identifiers (Matching Lec 6, p. 2)',
        titleAr: 'القواعد الـ 4 لتسمية المعرّفات (`Identifiers`)',
        columns: 2,
        cards: [
          { badge: 'Rule 1', color: 'cyan', titleEn: 'Allowed Characters ONLY', titleAr: 'الرموز المسموحة فقط', bodyEn: 'Letters (`A–Z`, `a–z`), digits (`0–9`), and underscore (`_`) ONLY.', bodyAr: 'حروف (`A–Z`, `a–z`) وأرقام (`0–9`) والشرطة السفلية (`_`) فقط.' },
          { badge: 'Rule 2', color: 'emerald', titleEn: 'Must Start with Letter or `_`', titleAr: 'البداية بحرف أو `_`', bodyEn: 'NEVER start with a digit (`2nd` is ILLEGAL; `_count` is LEGAL!).', bodyAr: 'ممنوع البداية برقم (`2nd` خاطئ؛ `_count` صحيح!).' },
          { badge: 'Rule 3', color: 'amber', titleEn: 'No Spaces or Symbols', titleAr: 'ممنوع المسافات والرموز', bodyEn: 'No spaces (`pay rate`), no `+`, `-`, `$`, `@` (`total-2` is ILLEGAL!).', bodyAr: 'ممنوع المسافات (`pay rate`) وممنوع `+`, `-`, `@` (`total-2` خاطئ!).' },
          { badge: 'Rule 4', color: 'violet', titleEn: 'Case-Sensitive & Non-Keyword', titleAr: 'حساس لحالة الحرف وليس محجوزًا', bodyEn: '`number ≠ Number ≠ NUMBER` (three different variables!); keywords forbidden.', bodyAr: '`number` غير `Number` غير `NUMBER`؛ وممنوع استخدام كلمة محجوزة.' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Legal vs Illegal C++ Identifiers (Official Lec 6, p. 2)',
        captionAr: 'أمثلة المعرّفات الصحيحة ضد الخاطئة (المحاضرة 6 — ص 2)',
        headersEn: ['Legal ✓', 'Why Valid', 'Illegal ✗', 'Why Illegal'],
        headersAr: ['صحيح ✓', 'سبب الصحة', 'خاطئ ✗', 'سبب الخطأ'],
        monoCols: [0, 2],
        rowsEn: [
          ['payRate', 'Letters only', 'pay rate', 'Contains a **space**'],
          ['_count', 'Starts with `_`', '2nd', 'Starts with a **digit**'],
          ['total2', 'Digit after first char', 'one+two', 'Illegal `+` symbol'],
          ['total_2', 'Underscore `_` allowed', 'total-2', 'Hyphen `-` is minus!'],
          ['Number', 'Not lowercase keyword', 'double', 'Reserved **keyword**!'],
        ],
        rowsAr: [
          ['payRate', 'حروف فقط', 'pay rate', 'يحتوي على **مسافة**'],
          ['_count', 'يبدأ بـ `_`', '2nd', 'يبدأ بـ **رقم**'],
          ['total2', 'رقم بعد أول حرف', 'one+two', 'يحتوي رمز `+` ممنوع'],
          ['total_2', 'شرطة سفلية `_` مسموحة', 'total-2', 'علامة `-` طرح وليست `_`!'],
          ['Number', 'ليس كلمة محجوزة', 'double', '**كلمة محجوزة**!'],
        ],
      },
    ],
    keyPointsEn: [
      'Exam trap: `total_2` is **LEGAL**; `total-2` is **ILLEGAL**!',
      'Identifiers are **case-sensitive**: `age` and `Age` are two separate variables.',
    ],
    keyPointsAr: [
      'فخ امتحان شهير: `total_2` **صحيح**، بينما `total-2` **خاطئ**!',
      'المعرّفات **حسّاسة لحالة الحرف**: `age` متغير مختلف تمامًا عن `Age`.',
    ],
  },
  {
    number: '2.2',
    titleEn: 'Core C++ Data Types, Sizes, Scientific Notation & 0-Based Strings',
    titleAr: 'أنواع البيانات الأساسية في C++، الأحجام، الصيغة العلمية، والنصوص',
    sourceRef: 'Lec 6 (p. 3)',
    summaryEn:
      'Every C++ variable declares a **Data Type** fixing its RAM size and operations: `int` (4B), `double` (8B, ~15 digits), `float` (4B, 6–7 digits), `char` (1B, single quotes), `bool` (1B), and `string` (`#include <string>`).',
    summaryAr:
      'كل متغير في C++ له **نوع بيانات (`Data Type`)** يحدد حجمه في الرام: `int` (4 بايت)، `double` (8 بايت ~15 رقم دقة)، `float` (4 بايت 6–7 أرقام)، `char` (1 بايت)، `bool` (1 بايت)، و `string` (`#include <string>`).',
    tables: [
      {
        captionEn: 'The 6 Core C++ Data Types (Official Lec 6, p. 3)',
        captionAr: 'جدول أنواع البيانات الستة الأساسية (المحاضرة 6 — ص 3)',
        headersEn: ['Type', 'Holds', 'Examples', 'Size / Header'],
        headersAr: ['النوع', 'ماذا يخزّن؟', 'أمثلة', 'الحجم / المكتبة'],
        monoCols: [0, 2, 3],
        rowsEn: [
          ['int', 'Whole numbers (no fraction)', '-6728, 0, 78', '4 bytes'],
          ['double', 'Real numbers (~15 sig. digits)', '2.54, 7.8E3', '8 bytes'],
          ['float', 'Real numbers (6–7 sig. digits)', '3.14f, 2.5f', '4 bytes'],
          ['char', 'One character in single quotes', '\'A\', \'0\', \' \'', '1 byte'],
          ['bool', 'Logical truth (`true` = 1, `false` = 0)', 'true, false', '1 byte'],
          ['string', 'Text in double quotes', '"William Jacob"', '#include <string>'],
        ],
        rowsAr: [
          ['int', 'أعداد صحيحة بدون كسور', '-6728, 0, 78', '4 bytes'],
          ['double', 'أعداد حقيقية (~15 رقم دقة)', '2.54, 7.8E3', '8 bytes'],
          ['float', 'أعداد حقيقية (6–7 أرقام دقة)', '3.14f, 2.5f', '4 bytes'],
          ['char', 'حرف واحد بعلامتي تنصيص مفردتين', '\'A\', \'0\', \' \'', '1 byte'],
          ['bool', 'قيمة منطقية (`true` = 1، `false` = 0)', 'true, false', '1 byte'],
          ['string', 'نص بعلامتي تنصيص مزدوجتين', '"William Jacob"', '#include <string>'],
        ],
      },
    ],
    cardGrids: [
      {
        titleEn: '3 Essential Rules Below the Lec 6 Table (p. 3)',
        titleAr: '3 قواعد مهمة جدًا من أسفل جدول المحاضرة 6 (ص 3)',
        columns: 3,
        cards: [
          { badge: 'Numbers', color: 'cyan', titleEn: 'No Commas & `E` Notation', titleAr: 'ممنوع الفواصل والصيغة العلمية', bodyEn: 'Write `1000`, NEVER `1,000`! Scientific `7.8E3` means **`7.8 × 10³ = 7800.0`**.', bodyAr: 'اكتب `1000` وليس `1,000`! والصيغة `7.8E3` تعني **`7.8 × 10³ = 7800.0`**.' },
          { badge: 'Quotes', color: 'amber', titleEn: '`\'A\'` (`char`) vs `"A"` (`string`)', titleAr: 'الفرق بين `\'A\'` و `"A"`', bodyEn: 'Single quotes = `char` (1 byte); double quotes = `string`. And `\'0\'` (ASCII 48) ≠ integer `0`!', bodyAr: 'المفردة للـ `char` والمزدوجة للـ `string`. والحرف `\'0\'` (كوده 48) ليس الرقم `0`!' },
          { badge: '0-Based', color: 'emerald', titleEn: 'String Positions Start at `0`', titleAr: 'فهرسة النصوص تبدأ من `0`', bodyEn: '`"William Jacob"` has length **`13`** (space counts!) at positions **`0` to `12`**.', bodyAr: 'النص `"William Jacob"` طوله **`13`** (المسافة تُحسب!) ومواقعه من **`0` إلى `12`**.' },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Declaring & Printing All Core Data Types',
        titleAr: 'تعريف وطباعة الأنواع الأساسية',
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
        noteEn: 'By default, `cout` prints `true` as `1` and `false` as `0`.',
        noteAr: 'يطبع `cout` القيمة `true` افتراضيًا كـ `1` والقيمة `false` كـ `0`.',
      },
    ],
    keyPointsEn: [
      'Use `int` for whole counts and `double` (15-digit precision) for decimals and averages.',
      'Never put commas inside numeric literals (`1000`, NOT `1,000`).',
    ],
    keyPointsAr: [
      'استخدم `int` للأعداد الصحيحة و `double` (دقة ~15 رقمًا) للكسور والمتوسطات.',
      'ممنوع تمامًا وضع فواصل داخل الأرقام (`1000` وليس `1,000`).',
    ],
  },
  {
    number: '2.3',
    titleEn: 'Named Constants (const), Variables, 3 Ways to Initialize & Tracing',
    titleAr: 'الثوابت (`const`)، المتغيرات، طرق الإسناد الـ 3، وتتبع التعيينات',
    sourceRef: 'Lec 6 (pp. 6–7)',
    summaryEn:
      'A **Named Constant (`const`)** never changes after declaration, while a **Variable** can change anytime. Always give every variable a value in one of **3 ways** before using it—otherwise it holds a **Garbage Value**!',
    summaryAr:
      '**الثابت (`const`)** تُقفل قيمته للأبد عند تعريفه، بينما **المتغير** تتغير قيمته. يجب إعطاء كل متغير قيمة بإحدى **الطرق الـ 3** قبل قراءته وإلا سيحتوي **قيمة عشوائية (`Garbage Value`)**!',
    comparisons: [
      {
        captionEn: 'Named Constant vs Variable (Matching Lec 6, p. 6)',
        captionAr: 'الثابت المسمّى (`const`) ضد المتغير (المحاضرة 6 — ص 6)',
        left: {
          badge: 'NEVER CHANGES',
          accent: 'indigo',
          titleEn: 'Named Constant (`const`)',
          titleAr: 'الثابت المسمّى (`const`)',
          pointsEn: [
            'Syntax: `const dataType IDENT = value;`',
            'Must be initialized at declaration; modifying later = **compile error**.',
            'Convention: `UPPER_SNAKE_CASE`.',
          ],
          pointsAr: [
            'الصيغة: `const dataType IDENT = value;`',
            'يجب إعطاؤه قيمة فور تعريفه، وأي تعديل لاحق = **خطأ ترجمة**.',
            'يُكتب عادةً بحروف كبيرة (`UPPER_SNAKE_CASE`).',
          ],
          code: `const double CONVERSION = 2.54;\nconst int NO_OF_STUDENTS = 20;`,
        },
        right: {
          badge: 'CAN CHANGE',
          accent: 'cyan',
          titleEn: 'Variable',
          titleAr: 'المتغير (`Variable`)',
          pointsEn: [
            'Syntax: `dataType ident1, ident2, ...;`',
            'Value can be reassigned as many times as needed.',
            'Assignment `=` evaluates the **entire RHS first**, then stores into LHS.',
          ],
          pointsAr: [
            'الصيغة: `dataType ident1, ident2, ...;`',
            'تتغير قيمته بحرية طوال تشغيل البرنامج.',
            'علامة `=` تحسب **الطرف الأيمن كاملًا أولًا** ثم تخزّن الناتج في اليسار.',
          ],
          code: `double amountDue;\nint x, y;`,
        },
      },
    ],
    cardGrids: [
      {
        titleEn: 'Three Ways to Give a Variable a Value (Matching Lec 6, p. 6)',
        titleAr: 'الطرق الثلاث لإعطاء المتغير قيمة (مطابق للمحاضرة 6 — ص 6)',
        columns: 3,
        cards: [
          { badge: '1 · AT DECLARATION', color: 'cyan', titleEn: 'Initialization', titleAr: 'عند التعريف', code: 'int feet = 35;' },
          { badge: '2 · ASSIGNMENT', color: 'indigo', titleEn: 'Assignment (`=`)', titleAr: 'جملة إسناد (`=`)', code: 'feet = 35;' },
          { badge: '3 · INPUT', color: 'emerald', titleEn: 'User Input (`cin >>`)', titleAr: 'إدخال من المستخدم', code: 'cin >> feet;' },
        ],
      },
    ],
    analogy: {
      titleEn: 'Labeled Boxes in RAM Analogy',
      titleAr: 'تشبيه الصناديق المُلصق عليها أسماء في الرام',
      textEn:
        'A **variable** is an open labeled box whose contents you can swap anytime. A **`const`** is locked with a padlock. An **uninitialized variable** still contains random leftover trash (**garbage value**) from previous programs!',
      textAr:
        '**المتغير** صندوق مفتوح تغيّر ما بداخله وقتما تشاء. أما **`const`** فصندوق مقفول بقفل. أما **المتغير غير المُهيّأ** فصندوق مستعمل ما زالت به بقايا عشوائية (**Garbage Value**)!',
    },
    tables: [
      {
        captionEn: 'Official Assignment Trace Table (Lec 6, p. 7)',
        captionAr: 'جدول تتبع الإسنادات الرسمي (المحاضرة 6 — ص 7)',
        headersEn: ['Statement', 'num1', 'num2', 'num3', 'What Happened'],
        headersAr: ['الجملة', 'num1', 'num2', 'num3', 'ماذا حدث؟'],
        monoCols: [0, 1, 2, 3],
        rowsEn: [
          ['int num1, num2, num3;', '?', '?', '?', 'Uninitialized (garbage!)'],
          ['num1 = 18;', '18', '?', '?', 'Stores `18` in `num1`'],
          ['num1 = num1 + 27;', '45', '?', '?', '`18 + 27 = 45` overwrites `num1`'],
          ['num2 = num1;', '45', '45', '?', 'Copies `45` into `num2`'],
          ['num3 = num2 / 5;', '45', '45', '9', '`45 / 5 = 9`'],
          ['num3 = num3 / 4;', '45', '45', '2', 'Integer division `9 / 4 = 2`!'],
        ],
        rowsAr: [
          ['int num1, num2, num3;', '?', '?', '?', 'غير مُهيّأة (قيم عشوائية!)'],
          ['num1 = 18;', '18', '?', '?', 'تخزين `18` في `num1`'],
          ['num1 = num1 + 27;', '45', '?', '?', '`18 + 27 = 45` تُحفظ في `num1`'],
          ['num2 = num1;', '45', '45', '?', 'نسخ `45` إلى `num2`'],
          ['num3 = num2 / 5;', '45', '45', '9', '`45 / 5 = 9`'],
          ['num3 = num3 / 4;', '45', '45', '2', 'قسمة صحيحة `9 / 4 = 2`!'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 6 Assignment Trace Program',
        titleAr: 'برنامج تتبع التعيينات الرسمي (محاضرة 6)',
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
      },
    ],
    keyPointsEn: [
      'A `const` MUST be initialized when declared and can NEVER be assigned to again.',
      'Never read an uninitialized local variable—it holds an unpredictable **garbage value**.',
    ],
    keyPointsAr: [
      'الثابت `const` يُعطى قيمة لحظة تعريفه ولا يُسمح بتعديله لاحقًا أبدًا.',
      'ممنوع قراءة متغير محلي قبل تهيئته وإلا حصلت على **Garbage Value**.',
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
      '`cin >>` reads typed values from the keyboard into variables (skipping whitespace automatically), while `cout <<` prints text and expression values to the screen.',
    summaryAr:
      'الأمر `cin >>` يقرأ القيم من الكيبورد ويخزنها في المتغيرات (مع تخطي المسافات تلقائيًا)، بينما `cout <<` يطبع النصوص وقيم التعبيرات على الشاشة.',
    syntaxBoxes: [
      {
        color: 'emerald',
        labelEn: 'Input Stream (`cin >>` — Arrows Point IN to Variable)',
        labelAr: 'الإدخال (`cin >>` — الأسهم تتجه نحو المتغير)',
        syntax: 'cin >> variable1 >> variable2;',
        noteEn: 'Reads typed values in order, skipping spaces/newlines. NEVER write `cin << x;` or `cin >> a, b;`!',
        noteAr: 'يقرأ القيم بالترتيب متخطيًا المسافات. ممنوع `cin << x;` وممنوع `cin >> a, b;`!',
      },
      {
        color: 'cyan',
        labelEn: 'Output Stream (`cout <<` — Arrows Point OUT to Screen)',
        labelAr: 'الإخراج (`cout <<` — الأسهم تتجه نحو الشاشة)',
        syntax: 'cout << expression << endl;',
        noteEn: 'Text in `"..."` prints literally; without quotes prints variable value. `endl` or `"\\n"` = new line; `"\\t"` = tab.',
        noteAr: 'ما داخل `"..."` يُطبع حرفيًا؛ وبدون تنصيص تُطبع قيمة المتغير. `endl` أو `"\\n"` سطر جديد، و `"\\t"` مسافة جدولة.',
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 6 Sample: Input & Output of Feet and Inches (p. 9)',
        titleAr: 'مثال المحاضرة 6 الرسمي: قراءة وطباعة القدم والبوصة (ص 9)',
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
        noteEn: 'Typing `23 7` separated by a space OR pressing Enter between them works identically!',
        noteAr: 'إدخال `23 7` بمسافة بينهما أو على سطرين يعطي نفس النتيجة تمامًا!',
      },
    ],
    keyPointsEn: [
      'Always chain reads with `>>`: **`cin >> a >> b;`** (NEVER `cin >> a, b;` or `cin << a;`).',
      'Print a clear prompt (`cout << "Enter ...";`) BEFORE every `cin >>`.',
    ],
    keyPointsAr: [
      'اربط المتغيرات دائمًا بـ `>>`: **`cin >> a >> b;`** (ممنوع `cin >> a, b;` وممنوع `cin << a;`).',
      'اطبع رسالة إرشادية بـ `cout <<` قبل `cin >>` ليعرف المستخدم ماذا يدخل.',
    ],
  },
  {
    number: '3.2',
    titleEn: 'From Algorithm to Complete IPO Program (Convert Length + Lab 06)',
    titleAr: 'من الخوارزمية إلى برنامج IPO كامل (تحويل الطول + تطبيقات Lab 06)',
    sourceRef: 'Lec 6 (pp. 11–12) · Lab 06',
    summaryEn:
      'Solve real problems using **IPO (Input → Process → Output)**: test a sample by hand first, lock conversion constants with `const`, then translate each algorithm step cleanly into C++.',
    summaryAr:
      'صمّم برامجك بمنهجية **IPO (إدخال ← معالجة ← إخراج)**: احسب مثالًا يدويًا أولًا، عرّف الثوابت بـ `const`، ثم حوّل كل خطوة في الخوارزمية إلى سطر C++.',
    cardGrids: [
      {
        titleEn: 'Official Lec 6 Worked Example Blueprint: Feet & Inches → cm (Matching p. 12)',
        titleAr: 'خطة مثال المحاضرة 6 الرسمي: تحويل القدم والبوصة لسم (مطابق لـ ص 12)',
        columns: 3,
        cards: [
          { badge: 'INPUT', color: 'cyan', titleEn: 'Whole Numbers', titleAr: 'المدخلات', bodyEn: '`feet` and `inches` (`int`).', bodyAr: '`feet` و `inches` (`int`).' },
          { badge: 'OUTPUT', color: 'emerald', titleEn: 'Centimeters', titleAr: 'المخرجات', bodyEn: '`centimeters` (`double`).', bodyAr: '`centimeters` (`double`).' },
          { badge: 'FACTS & HAND CHECK', color: 'amber', titleEn: '`15 ft 7 in` → `474.98 cm`', titleAr: 'الثوابت والتحقق اليدوي', bodyEn: '`1 ft = 12 in`, `1 in = 2.54 cm` → `12×15 + 7 = 187 in` → `2.54 × 187 =` **`474.98 cm`**.', bodyAr: '`1 ft = 12 in` و `1 in = 2.54 cm` ← `12×15 + 7 = 187` ← `2.54 × 187 =` **`474.98 cm`**.' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Algorithm-to-C++ Step Mapping (Official Lec 6, p. 11)',
        captionAr: 'تحويل خطوات الخوارزمية إلى جُمل C++ (المحاضرة 6 — ص 11)',
        headersEn: ['Algorithm Step', 'C++ Statement'],
        headersAr: ['خطوة الخوارزمية', 'جملة C++ المقابلة'],
        monoCols: [1],
        rowsEn: [
          ['1. Get length (Input)', 'cin >> feet >> inches;'],
          ['2. Convert to total inches', 'totalInches = INCHES_PER_FOOT * feet + inches;'],
          ['3. Convert to centimeters', 'centimeters = CENTIMETERS_PER_INCH * totalInches;'],
          ['4. Output result', 'cout << "Centimeters = " << centimeters << endl;'],
        ],
        rowsAr: [
          ['1. قراءة الطول', 'cin >> feet >> inches;'],
          ['2. التحويل لإجمالي البوصات', 'totalInches = INCHES_PER_FOOT * feet + inches;'],
          ['3. التحويل لسنتيمتر', 'centimeters = CENTIMETERS_PER_INCH * totalInches;'],
          ['4. طباعة الناتج', 'cout << "Centimeters = " << centimeters << endl;'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Complete Runnable Lec 6 Program: Feet & Inches → Centimeters',
        titleAr: 'برنامج المحاضرة 6 الكامل: القدم والبوصة إلى سنتيمتر',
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
        noteEn: 'Lab 06 Debug Trap: `feet + inches * 12` compiles cleanly (Logic Error!) because it multiplies inches by 12 instead of feet!',
        noteAr: 'فخ Lab 06: كتابة `feet + inches * 12` خطأ منطقي صامت لأنها تضرب البوصة في 12 بدل القدم!',
      },
      {
        titleEn: 'Lab 06 Challenge: Minutes → Hours & Leftover Minutes (`/` and `%`)',
        titleAr: 'تطبيق Lab 06: تحويل الدقائق إلى ساعات ودقائق متبقية (`/` و `%`)',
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
        noteEn: 'Also in Lab 06: for Average of 3 Marks, always write `(a + b + c) / 3.0` (NOT `/ 3`)!',
        noteAr: 'وفي Lab 06 أيضًا: لمتوسط 3 درجات اكتب دائمًا `(a + b + c) / 3.0` (وليس `/ 3`)!',
      },
    ],
    keyPointsEn: [
      'Hand-test every IPO program (`15 ft 7 in → 474.98 cm`) to catch logic errors immediately.',
      'Use `const` for fixed conversion factors (`12`, `2.54`, `60`).',
    ],
    keyPointsAr: [
      'اختبر برنامجك دائمًا على مثال محسوب يدويًا (`15 ft 7 in → 474.98 cm`) لكشف الأخطاء المنطقية.',
      'استخدم `const` لكل عوامل التحويل الثابتة (`12`, `2.54`, `60`).',
    ],
  },
  {
    number: '3.3',
    titleEn: 'Classic Pattern: Swapping Two Variables (With & Without temp)',
    titleAr: 'النمط الكلاسيكي: تبديل قيم متغيرين (بـ `temp` وبدونه)',
    sourceRef: 'Lab 05 (Trace 1)',
    summaryEn:
      'Writing `a = b; b = a;` FAILS because line 1 destroys `a`! Swap safely using a third variable `temp` (best for all types) or Lab 05\'s arithmetic trick without `temp`.',
    summaryAr:
      'كتابة `a = b; b = a;` **تفشل** لأن السطر الأول يمسح `a` للأبد! بدّل بأمان باستخدام متغير ثالث `temp` (الأفضل لكل الأنواع) أو بالطريقة الحسابية من Lab 05.',
    analogy: {
      titleEn: 'Two Cups of Juice Analogy',
      titleAr: 'تشبيه كوبايتي العصير',
      textEn:
        'To swap Orange Juice (`a`) and Apple Juice (`b`), grab an **empty third cup (`temp`)**: pour `a → temp`, pour `b → a`, pour `temp → b`!',
      textAr:
        'لتبديل كوباية برتقال (`a`) بكوباية تفاح (`b`)، نحتاج **كوباية فاضية ثالثة (`temp`)**: صب `a ← temp`، ثم `b ← a`، ثم `temp ← b`!',
    },
    comparisons: [
      {
        captionEn: 'Two Valid Ways to Swap `a` and `b`',
        captionAr: 'الطريقتان الصحيحتان لتبديل متغيرين',
        left: {
          badge: '★ RECOMMENDED',
          accent: 'emerald',
          titleEn: 'With `temp` Variable',
          titleAr: 'باستخدام متغير ثالث (`temp`) ★',
          pointsEn: [
            'Works for **EVERY type** (`int`, `double`, `char`, `string`).',
            'Crystal clear & zero overflow risk.',
          ],
          pointsAr: [
            'تعمل مع **كل أنواع البيانات** (`int`, `double`, `char`, `string`).',
            'واضحة جدًا وآمنة تمامًا بدون خطر Overflow.',
          ],
          code: `int temp = a;\na = b;\nb = temp;`,
        },
        right: {
          badge: 'LAB 05 TRICK',
          accent: 'amber',
          titleEn: 'Arithmetic Swap (No `temp`)',
          titleAr: 'التبديل الحسابي (بدون `temp`)',
          pointsEn: [
            'Uses `+` and `-` on numeric variables only.',
            'Favorite Trace-the-Output quiz question (`5, 9 → 14, 9 → 14, 5 → 9, 5`)!',
          ],
          pointsAr: [
            'تعمل مع الأعداد فقط عبر `+` و `-`.',
            'مشهورة جدًا في أسئلة تتبع الكود (`5, 9 → 14, 9 → 14, 5 → 9, 5`)!',
          ],
          code: `x = x + y;\ny = x - y;\nx = x - y;`,
        },
      },
    ],
    codeExamples: [
      {
        titleEn: 'Both Swap Patterns Live Demo (Runnable)',
        titleAr: 'تجربة طريقتي التبديل معًا',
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
      },
    ],
    keyPointsEn: [
      'Memorize the diagonal `temp` cycle: `temp = a; a = b; b = temp;`.',
      'Watch out for buggy `a = b; b = a;`—it leaves BOTH variables equal to `b`!',
    ],
    keyPointsAr: [
      'احفظ الدائرة الثلاثية: `temp = a; a = b; b = temp;`.',
      'انتبه للكود الخاطئ `a = b; b = a;` — يجعل المتغيرين بنفس قيمة `b`!',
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
      'The #1 C++ exam trap is **Integer Division**: when BOTH operands of `/` are `int`, C++ **drops the entire fraction** (`7 / 2 = 3`, `2 / 3 = 0`)—and in mixed expressions like `6 / 4 + 3.9`, integer division happens FIRST (`1 + 3.9 = 4.9`)!',
    summaryAr:
      'أشهر فخ في امتحانات C++ هو **القسمة الصحيحة**: إذا كان طرفا `/` من نوع `int` يُحذف الكسر تمامًا بدون تقريب (`7 / 2 = 3` و `2 / 3 = 0`) — وفي `6 / 4 + 3.9` تحدث القسمة الصحيحة أولًا فتصبح `1 + 3.9 = 4.9`!',
    tables: [
      {
        captionEn: 'The 5 Arithmetic Operators (Official Lec 6, p. 4)',
        captionAr: 'المعاملات الحسابية الخمسة (المحاضرة 6 — ص 4)',
        headersEn: ['Operator', 'Meaning', 'Official Examples'],
        headersAr: ['المعامل', 'المعنى', 'أمثلة المحاضرة'],
        monoCols: [0, 2],
        rowsEn: [
          ['+  -  *', 'Add, subtract, multiply', '7 * 2 → 14 · 2 + 3.5 → 5.5'],
          ['/ (int / int)', 'Integer division (truncates fraction)', '7 / 2 → 3 · 2 / 3 → 0 · 17 / 5 → 3'],
          ['/ (double)', 'Floating division (keeps fraction)', '7.0 / 2 → 3.5 · 7 / 2.0 → 3.5'],
          ['%', 'Remainder / Modulus (**integers ONLY**)', '7 % 2 → 1 · 17 % 5 → 2 · 25 % 7 → 4'],
        ],
        rowsAr: [
          ['+  -  *', 'الجمع، الطرح، الضرب', '7 * 2 → 14 · 2 + 3.5 → 5.5'],
          ['/ (int / int)', 'قسمة صحيحة (تحذف الكسر نهائيًا)', '7 / 2 → 3 · 2 / 3 → 0 · 17 / 5 → 3'],
          ['/ (double)', 'قسمة عشرية (تحتفظ بالكسر)', '7.0 / 2 → 3.5 · 7 / 2.0 → 3.5'],
          ['%', 'باقي القسمة (**للأعداد الصحيحة فقط**)', '7 % 2 → 1 · 17 % 5 → 2 · 25 % 7 → 4'],
        ],
      },
    ],
    cardGrids: [
      {
        titleEn: '3 High-Frequency Exam Traps on Arithmetic (Lec 6 pp. 4–5)',
        titleAr: '3 فخاخ امتحانية متكررة في العمليات الحسابية',
        columns: 3,
        cards: [
          {
            badge: 'TRAP 1',
            color: 'rose',
            titleEn: '`double x = 7 / 2;` → `3.0`!',
            titleAr: '`double x = 7 / 2;` تعطي `3.0`!',
            bodyEn: '`7 / 2` runs FIRST as `int / int = 3`, then converts to `3.0`. Fix: write `7.0 / 2` or `(double)sum / n`!',
            bodyAr: '`7 / 2` تُحسب أولًا كقسمة صحيحة (`3`) قبل التخزين! الحل: اكتب `7.0 / 2` أو `(double)sum / n`.',
          },
          {
            badge: 'TRAP 2',
            color: 'amber',
            titleEn: '`%` Works on Integers ONLY',
            titleAr: 'معامل `%` للصحيح فقط',
            bodyEn: '`7.5 % 2` is a **compile error**! Use `%` for even/odd (`n % 2 == 0`), last digit (`n % 10`), and minutes (`m % 60`).',
            bodyAr: '`7.5 % 2` **خطأ ترجمة**! نستخدم `%` للزوجي/الفردي (`n % 2 == 0`) وآخر خانة (`n % 10`).',
          },
          {
            badge: 'TRAP 3',
            color: 'indigo',
            titleEn: 'Mixed: `6 / 4 + 3.9` = `4.9`',
            titleAr: 'المختلط: `6 / 4 + 3.9` = `4.9`',
            bodyEn: 'Promotion happens ONE operator at a time: `6 / 4` → `1` (int!), then `1 + 3.9` → **`4.9`** (NOT `5.4`!).',
            bodyAr: 'الترقية تحصل عند كل عملية لوحدها: `6 / 4` ← `1`، ثم `1 + 3.9` ← **`4.9`** (وليس `5.4`!).',
          },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Integer Division, Modulus & Mixed Expressions Demo',
        titleAr: 'تجربة القسمة الصحيحة والباقي والتعبيرات المختلطة',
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
        noteEn: 'Lec 7 Checkpoint: `17 / 5 = 3` and `17 % 5 = 2`, so `3 + 2 = 5`!',
        noteAr: 'اختبار المحاضرة 7: `17 / 5 = 3` و `17 % 5 = 2` ← المجموع `5`!',
      },
    ],
    keyPointsEn: [
      'When both operands of `/` are `int`, the fraction is **truncated** (dropped, NOT rounded!).',
      'Divide by `6.0` (or cast with `(double)`) whenever you need a decimal average.',
    ],
    keyPointsAr: [
      'عند قسمة `int / int` يُحذف الكسر **بدون تقريب** (`9 / 5 = 1`).',
      'اقسم على `6.0` أو استخدم `(double)` دائمًا لحساب المتوسط العشري.',
    ],
  },
  {
    number: '4.2',
    titleEn: 'Order of Precedence, Associativity & Compound Assignment',
    titleAr: 'أولوية العمليات الحسابية ومعاملات الإسناد المركّب',
    sourceRef: 'Lec 6 (pp. 5, 8)',
    summaryEn:
      'C++ evaluates expressions in strict priority order: **`( )`** → **`*  /  %`** → **`+  -`**, breaking ties **Left → Right**. Compound operators (`+=`, `-=`, `*=`, `/=`, `%=`) shorten updates cleanly.',
    summaryAr:
      'أولوية العمليات الحسابية في C++ صارمة: **`( )`** ← **`*  /  %`** ← **`+  -`**، وعند التساوي نبدأ من **اليسار لليمين**. ومعاملات الإسناد المركّب (`+=`, `-=`, `*=`, `/=`, `%=`) تختصر التحديث.',
    flows: [
      {
        titleEn: 'Arithmetic Operator Precedence Hierarchy (Lec 6, p. 5)',
        titleAr: 'ترتيب أولوية العمليات الحسابية (المحاضرة 6 — ص 5)',
        nodes: [
          { badge: '1st (Highest)', color: 'rose', titleEn: 'Parentheses `( )`', titleAr: 'الأقواس `( )`', subEn: 'Innermost parentheses evaluated first.', subAr: 'الأقواس الداخلية تُحسب أولًا.' },
          { badge: '2nd', color: 'amber', titleEn: 'Multiply / Div / Mod', titleAr: 'الضرب والقسمة والباقي', subEn: '`*`, `/`, `%` (Left → Right).', subAr: '`*`, `/`, `%` (من اليسار لليمين).' },
          { badge: '3rd (Lowest)', color: 'cyan', titleEn: 'Add / Subtract', titleAr: 'الجمع والطرح', subEn: '`+`, `-` (Left → Right).', subAr: '`+`, `-` (من اليسار لليمين).' },
        ],
        footerNoteEn: 'Official Lec 6 Trace: `3 * 7 - 6 + 2 * 5 / 4 + 6` → `21 - 6 + 10 / 4 + 6` → `21 - 6 + 2 + 6` = **`23`**!',
        footerNoteAr: 'تتبع المحاضرة 6 الرسمي: `3 * 7 - 6 + 2 * 5 / 4 + 6` ← `21 - 6 + 10 / 4 + 6` ← `21 - 6 + 2 + 6` = **`23`**!',
      },
    ],
    tables: [
      {
        captionEn: 'Compound Assignment Operators Table (`x = 10, y = 3` — Official Lec 6, p. 8)',
        captionAr: 'جدول معاملات الإسناد المركّب (`x = 10, y = 3` لكل صف — المحاضرة 6 ص 8)',
        headersEn: ['Statement', 'Equivalent Means', 'Result (`x = 10, y = 3`)'],
        headersAr: ['الجملة المختصرة', 'المعنى المكافئ', 'الناتج (`x = 10, y = 3`)'],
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
        titleEn: 'Verify Lec 6 Precedence Expression & Compound Assignment',
        titleAr: 'التحقق العملي من الأولويات والإسناد المركّب',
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
        noteEn: 'Note: `x *= y + 2;` evaluates the entire right side first: `x = x * (y + 2);`!',
        noteAr: 'ملاحظة: `x *= y + 2;` تعني `x = x * (y + 2);` (الطرف الأيمن بالكامل أولًا)!',
      },
    ],
    keyPointsEn: [
      'Same-level operators (`*`, `/`, `%` or `+`, `-`) ALWAYS run **Left → Right**.',
      'Add explicit `( )` whenever a formula could be misread!',
    ],
    keyPointsAr: [
      'المعاملات المتساوية في الأولوية تُنفذ دائمًا من **اليسار لليمين**.',
      'استخدم الأقواس `( )` دائمًا في المعادلات المعقدة لمنع أي خطأ منطقي.',
    ],
  },
  {
    number: '4.3',
    titleEn: 'Increment & Decrement: Prefix (++x / --x) vs Postfix (x++ / x--)',
    titleAr: 'الزيادة والنقصان: القبلي (`++x` / `--x`) ضد البعدي (`x++` / `x--`)',
    sourceRef: 'Lec 6 (p. 8) · Lec 7',
    summaryEn:
      'Alone (`x++;`), prefix and postfix both simply add `1`. Inside an expression, remember 4 words: **Prefix = Change FIRST, then use · Postfix = Use FIRST, then change!**',
    summaryAr:
      'كجملة منفردة (`x++;`) لا يوجد فرق. أما داخل تعبير فاحفظ القاعدة الذهبية: **القبلي (`++x`) يغيّر أولًا ثم يستخدم · البعدي (`x++`) يستخدم القديمة أولًا ثم يغيّر!**',
    comparisons: [
      {
        captionEn: 'Prefix vs Postfix Side-by-Side (Official Lec 6, p. 8)',
        captionAr: 'مقارنة القبلي ضد البعدي (المحاضرة 6 — ص 8)',
        left: {
          badge: 'PREFIX',
          accent: 'cyan',
          titleEn: '`++x` / `--x`',
          titleAr: 'القبلي (`++x` / `--x`)',
          subtitleEn: 'Change FIRST, then use',
          subtitleAr: 'غيّر أولًا ثم استخدم الجديدة',
          pointsEn: [
            'Updates `x` **before** its value is read.',
            'Starting `x = 5`: `int y = ++x;` → `x = 6, y = 6`.',
          ],
          pointsAr: [
            'يحدّث `x` **قبل** استخدام قيمتها في التعبير.',
            'مع `x = 5`: جملة `int y = ++x;` ← `x = 6` و `y = 6`.',
          ],
        },
        right: {
          badge: 'POSTFIX',
          accent: 'amber',
          titleEn: '`x++` / `x--`',
          titleAr: 'البعدي (`x++` / `x--`)',
          subtitleEn: 'Use FIRST, then change',
          subtitleAr: 'استخدم القديمة أولًا ثم غيّر',
          pointsEn: [
            'Uses the **old** value of `x`, then updates `x` afterward.',
            'Starting `x = 5`: `int y = x++ + 2;` → `y = 7, x = 6` (Lec 7 Checkpoint!).',
          ],
          pointsAr: [
            'يستخدم القيمة **القديمة** لـ `x` أولًا ثم يحدّثها بعدها.',
            'مع `x = 5`: `int y = x++ + 2;` ← `y = 7` و `x = 6` (اختبار محاضرة 7!).',
          ],
        },
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 6 Trace: `y = x++;` then `z = ++x;`',
        titleAr: 'مثال المحاضرة 6 الرسمي: `y = x++;` ثم `z = ++x;`',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int y = x++; // y = 5, then x = 6
    int z = ++x; // x = 7, then z = 7
    cout << "x=" << x << " y=" << y << " z=" << z << endl;
    return 0;
}`,
        sampleOutput: `x=7 y=5 z=7`,
        noteEn: 'Step 1: `y` gets old `5`, `x` becomes `6`. Step 2: `x` becomes `7` first, then `z` gets `7`!',
        noteAr: 'خطوة 1: `y` تأخذ `5` القديمة وتصبح `x = 6`. خطوة 2: تزيد `x` إلى `7` أولًا ثم تأخذها `z`!',
      },
    ],
    callout: {
      labelEn: 'NEVER Write `i = i++;` (Lec 7 Watch-Out!)',
      labelAr: 'تحذير مهم من محاضرة 7: ممنوع كتابة `i = i++;`!',
      textEn:
        '`i = i++;` is **undefined behavior** in C++ and can leave `i` stuck forever! Always write simply **`i++;`** or **`++i;`**.',
      textAr:
        'كتابة `i = i++;` سلوك غير معرّف (`Undefined Behavior`) وقد توقف العداد وتسبب حلقة لا نهائية! اكتب **`i++;`** أو **`++i;`** فقط.',
      variant: 'trap',
    },
    keyPointsEn: [
      'Prefix (`++x`): **Change → Use** · Postfix (`x++`): **Use → Change**.',
      'Standalone `x++;` and `++x;` have the exact same effect (`x = x + 1`).',
    ],
    keyPointsAr: [
      'القبلي (`++x`): **غيّر ← استخدم** · البعدي (`x++`): **استخدم ← غيّر**.',
      'كجملة مستقلة (`x++;` أو `++x;`)، الاثنان يزيدان `x` بمقدار 1 فقط.',
    ],
  },
];
