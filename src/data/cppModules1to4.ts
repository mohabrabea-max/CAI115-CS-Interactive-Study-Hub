import type { StudyModule } from '../types/course';

export const CPP_MODULES_1_TO_4: StudyModule[] = [
  // ===================== MODULE 1 =====================
  {
    id: 1,
    track: 'cpp',
    moduleCode: 'C++ 1',
    accent: 'from-cyan-500 to-blue-600',
    titleEn: 'C++ Foundations, Execution Cycle & Output',
    titleAr: 'أساسيات C++ ودورة التنفيذ والطباعة (cout)',
    subtitleEn: 'Language Generations, 6-Step Pipeline, Program Anatomy, Escape Sequences & Errors',
    subtitleAr: 'أجيال اللغات، خطوات تشغيل البرنامج الـ 6، هيكل C++، رموز الهروب والأخطاء',
    overviewEn:
      'Start from absolute zero! Understand how human-readable C++ becomes 0s and 1s, every single line of your first program, escape sequences (\\n, \\t, \\", \\\\), comments, and the difference between Syntax Errors and Logic Errors.',
    overviewAr:
      'ابدأ من الصفر تمامًا! افهم إزاي كود الـ C++ بيتحول لأصفار ووحايد، معنى كل سطر في أول برنامج ليك، رموز الهروب (\\n, \\t, \\", \\\\)، التعليقات، والفرق الجوهري بين أخطاء القواعد (Syntax) والأخطاء المنطقية (Logic).',
    sourceNote: {
      en: 'Grounded in Lecture 5 (Programming Languages & First C++ Program), Lecture 6, Practical 5 Lab & Revision Sheet.',
      ar: 'مبني بالكامل على محاضرة 5 ومحاضرة 6 ولاب 5 العملي وشيت المراجعة الرسمي.',
    },
    labTitleEn: 'C++ Mini-Compiler & Output Sandbox',
    labTitleAr: 'كومبايلر C++ مبسّط للطباعة ورموز الهروب',
    labDescEn: 'Edit the code, test escape sequences, and step through execution line by line.',
    labDescAr: 'عدّل الكود وجرّب رموز الهروب (\\n و \\t و \\") ونفّذ السطور خطوة بخطوة.',
    sections: [
      {
        number: '1.1',
        titleEn: 'Three Generations of Programming Languages & Translators',
        titleAr: 'أجيال لغات البرمجة الثلاثة والمترجمات',
        summaryEn: 'Computers only execute binary machine code (0s and 1s). Higher-level languages need translators.',
        summaryAr: 'الكمبيوتر لا يفهم سوى لغة الآلة (0 و 1). لذلك نحتاج مترجمات لتحويل لغات البرمجة إلى لغة الآلة.',
        keyPointsEn: [
          'Programming Language = set of rules/symbols (Syntax) used to write a Computer Program (sequence of instructions solving a problem).',
          'Machine Language (1st Gen): raw 0s and 1s executed directly by the CPU; fastest but hardest for humans.',
          'Assembly Language (2nd Gen): low-level mnemonics translated by an Assembler — official Lec 5 opcodes: `LOAD=100100`, `STOR=100010`, `MULT=100110`, `ADD=100101`, `SUB=100011`.',
          'High-Level Languages (3rd Gen): English-like (e.g., `pay = rate * hours;` in C++, Python, Java) translated by a Compiler (whole program → .obj/.exe) or Interpreter.',
          'C++ is a compiled, case-sensitive language (cout ≠ Cout).',
        ],
        keyPointsAr: [
          'لغة البرمجة هي مجموعة قواعد ورموز (Syntax) تُستخدم لكتابة برنامج (تسلسل أوامر يحل مشكلة).',
          'لغة الآلة (Machine Language): أصفار ووحايد فقط يفهمها المعالج مباشرة — سريعة جدًا وصعبة على الإنسان.',
          'لغة التجميع (Assembly): لغة منخفضة المستوى تستخدم اختصارات يترجمها الـ Assembler — أكواد محاضرة 5: `LOAD=100100`، `STOR=100010`، `MULT=100110`، `ADD=100101`، `SUB=100011`.',
          'لغات المستوى العالي (High-Level): مثل C++ و Python قريبة من الإنجليزية (`pay = rate * hours;`) — يترجمها Compiler إلى ملف تنفيذي أو مفسّر (Interpreter).',
          'لغة C++ حساسة لحالة الأحرف (Case-Sensitive): cout غير Cout، وmain غير Main.',
        ],
      },
      {
        number: '1.2',
        titleEn: 'The 6 Steps to Execute a C++ Program',
        titleAr: 'الخطوات الست لتشغيل برنامج C++',
        summaryEn: 'Every time you press "Run", your source file travels through six stages from .cpp to .exe.',
        summaryAr: 'في كل مرة تضغط Run، يمر الكود بـ 6 مراحل متتالية حتى يصبح برنامجًا يعمل في الـ RAM.',
        keyPointsEn: [
          '1. Editor: you write source code and save it as program.cpp.',
          '2. Preprocessor: handles lines starting with # (e.g., #include <iostream>).',
          '3. Compiler: checks syntax rules and converts source code into object code (.obj).',
          '4. Linker: combines object code with standard library code to build the executable (.exe).',
          '5. Loader: copies the .exe program from storage (SSD/HDD) into Main Memory (RAM).',
          '6. Execution: the CPU fetches and executes instructions one by one.',
          'Problem Analysis–Coding–Execution Cycle (Lec 5 & Lab 5): Understand problem → Analyze I/O → Design algorithm → Draw flowchart → Write C++ → Compile & test. Syntax errors loop back to Coding; wrong output (Logic Errors) loops back to Analysis / Algorithm Design!',
        ],
        keyPointsAr: [
          '1. المحرر (Editor): كتابة الكود وحفظه بامتداد .cpp.',
          '2. المعالج المسبق (Preprocessor): ينفّذ السطور التي تبدأ بـ # مثل #include <iostream>.',
          '3. المترجم (Compiler): يفحص الأخطاء النحوية ويحول الكود إلى ملف .obj (Object Code).',
          '4. الرابط (Linker): يدمج ملف .obj مع المكتبات لإنتاج الملف التنفيذي .exe.',
          '5. المحمّل (Loader): يرفع البرنامج من الهارد/SSD إلى الـ RAM.',
          '6. التنفيذ (Execution): المعالج CPU ينفّذ التعليمات سطرًا بسطر.',
          'دورة حل المشكلات (محاضرة 5 ولاب 5): فهم المشكلة ← تحليل المدخلات/المخرجات ← تصميم الخوارزمية ← رسم Flowchart ← كتابة C++ ← الترجمة والاختبار. خطأ القواعد يعيدك للكود، أما الخطأ المنطقي فيعيدك للتحليل وتصميم الخوارزمية!',
        ],
      },
      {
        number: '1.3',
        titleEn: 'Anatomy of Your First C++ Program & Escape Sequences',
        titleAr: 'تشريح أول برنامج C++ ورموز الهروب',
        summaryEn: 'Every line has an exact job. Memorize this skeleton — you will write it in every single lab and exam.',
        summaryAr: 'كل سطر له وظيفة محددة. احفظ الهيكل الأساسي ده لأنك هتكتبه في كل برنامج وكل امتحان.',
        codeSnippet: `#include <iostream>      // Library for cout & cin
using namespace std;     // So we write cout instead of std::cout

int main() {             // Program ALWAYS starts here
    cout << "Hello, FCAI!\\n";
    cout << "Name:\\tMohab\\n";
    cout << "He said \\"Hi\\"!" << endl;
    return 0;            // 0 = program finished successfully
}`,
        keyPointsEn: [
          'Single-line comment: // ignored by compiler. Multi-line comment: /* ... */ ignored by compiler.',
          'Every statement MUST end with a semicolon (;). Do NOT place a semicolon after `#include <iostream>`, `int main()`, or `{ }` blocks!',
          'Escape sequences inside quotes: \\n (new line), \\t (tab space), \\" (print quote), \\\\ (print backslash).',
          'Syntax Error: breaks C++ rules (missing ;, wrong keyword) — caught by the compiler, program will NOT run.',
          'Logic Error: compiles & runs fine, but gives the WRONG answer (e.g., printing + instead of *).',
        ],
        keyPointsAr: [
          'التعليق لسطر واحد: // ، ولأكثر من سطر: /* ... */ (يتجاهلهما الكومبايلر تمامًا).',
          'كل أمر (Statement) في C++ يجب أن ينتهي بفاصلة منقوطة (;)، ولكن لا نضع فاصلة منقوطة بعد `#include` أو `int main()` أو أقواس `{ }`!',
          'رموز الهروب داخل النص: \\n سطر جديد، \\t مسافة Tab، \\" لطباعة علامة تنصيص، \\\\ لطباعة الشرطة المائلة.',
          'Syntax Error: خطأ في قواعد اللغة (نسيان ; أو قوس) — يوقفه الكومبايلر ولا يعمل البرنامج.',
          'Logic Error: البرنامج يعمل بدون أخطاء لكن النتيجة غلط (مثل الجمع بدل الضرب!).',
        ],
        callout: {
          labelEn: 'Golden Exam Tip',
          labelAr: 'نصيحة ذهبية للامتحان',
          textEn: 'A program with zero compile/syntax errors does NOT guarantee correct results — it can still have Logic Errors!',
          textAr: 'كون البرنامج اشتغل بدون أخطاء كومبايل لا يعني أن النتيجة صحيحة — ممكن يكون فيه خطأ منطقي (Logic Error)!',
          variant: 'warning',
        },
      },
    ],
    rules: [
      {
        id: 'r1-skeleton',
        syntax: '#include <iostream>\nusing namespace std;\nint main() { ... return 0; }',
        titleEn: 'Mandatory C++ Program Skeleton',
        titleAr: 'الهيكل الأساسي الإلزامي لبرنامج C++',
        sectionRef: '1.3',
        summaryEn: 'The minimum valid C++ program structure that handles console input/output.',
        summaryAr: 'أصغر هيكل صحيح لبرنامج C++ يتعامل مع الشاشة والكيبورد.',
        symbols: [
          { symbol: '#include <iostream>', meaningEn: 'Preprocessor directive loading cout & cin', meaningAr: 'توجيه يحضّر مكتبة الإدخال والإخراج', example: '#include <string>' },
          { symbol: 'using namespace std;', meaningEn: 'Avoids typing std:: before cout/cin/endl', meaningAr: 'يغنينا عن كتابة std:: قبل cout و cin و endl' },
          { symbol: 'int main() { ... }', meaningEn: 'Entry point where execution always begins', meaningAr: 'نقطة البداية التي يبدأ منها تنفيذ البرنامج دائمًا' },
          { symbol: 'return 0;', meaningEn: 'Signals successful completion to the OS', meaningAr: 'يُخبر نظام التشغيل أن البرنامج انتهى بنجاح' },
          { symbol: ';', meaningEn: 'Statement terminator (required!)', meaningAr: 'علامة نهاية كل أمر برمجي' },
        ],
      },
      {
        id: 'r1-escapes',
        syntax: '"\\n"   "\\t"   "\\""   "\\\\"   endl',
        titleEn: 'Escape Sequences & Newline',
        titleAr: 'رموز الهروب وسطر جديد',
        sectionRef: '1.3',
        summaryEn: 'Special backslash codes interpreted inside double-quoted strings.',
        summaryAr: 'رموز خاصة تبدأ بـ \\ داخل علامات التنصيص لتنسيق الطباعة.',
        symbols: [
          { symbol: '\\n', meaningEn: 'Moves cursor to a new line', meaningAr: 'ينزل إلى سطر جديد' },
          { symbol: '\\t', meaningEn: 'Horizontal tab spacing', meaningAr: 'يضيف مسافة جدول (Tab)' },
          { symbol: '\\"', meaningEn: 'Prints a literal double quote "', meaningAr: 'يطبع علامة تنصيص مزدوجة "' },
          { symbol: '\\\\', meaningEn: 'Prints a single backslash \\', meaningAr: 'يطبع شرطة مائلة عكسية \\' },
          { symbol: 'endl', meaningEn: 'Newline + flushes output buffer', meaningAr: 'سطر جديد ويفرغ ذاكرة الإخراج' },
        ],
      },
    ],
    starters: [
      {
        id: 's1-hello',
        titleEn: 'First Program & Escape Sequences',
        titleAr: 'أول برنامج ورموز الهروب',
        descEn: 'See how \\n, \\t, \\", and \\\\ render in console output.',
        descAr: 'شاهد كيف تظهر \\n و \\t و \\" و \\\\ على شاشة المخرجات.',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to CAI115!" << endl;
    cout << "Line 1\\nLine 2" << endl;
    cout << "ID:\\t26150416" << endl;
    cout << "Quote: \\"Code every day\\"" << endl;
    cout << "Path: C:\\\\FCAI\\\\Lab1" << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 5',
      },
      {
        id: 's1-comments',
        titleEn: 'Comments & Multiple cout Chains',
        titleAr: 'التعليقات وربط أكثر من `<<` في سطر واحد',
        descEn: 'Notice comments never execute and cout prints on the same line unless you add endl or \\n.',
        descAr: 'لاحظ أن التعليقات لا تُنفَّذ وأن cout يطبع في نفس السطر ما لم تضف endl أو \\n.',
        code: `#include <iostream>
using namespace std;

int main() {
    // Single-line comment: ignored!
    /* Multi-line
       comment: also ignored! */
    cout << "May ";
    cout << "University ";
    cout << "in Cairo" << endl;
    cout << "Score: " << 100 << " / " << 100 << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 5',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-1-1',
        titleEn: 'Missing Semicolon & Wrong cout Case',
        titleAr: 'نسيان الفاصلة المنقوطة وحرف كبير في cout',
        promptEn: 'Fix the syntax errors so the program prints exactly: Hello C++',
        promptAr: 'أصلح أخطاء القواعد ليطبع البرنامج بالضبط: Hello C++',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    Cout << "Hello C++" << endl
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello C++" << endl;
    return 0;
}`,
        hintEn: 'Check capitalization of Cout and the end of line 5 (;).',
        hintAr: 'راجع حرف C في Cout ونهاية السطر 5 (الفاصلة المنقوطة ;).',
        testCases: [{ stdin: '', expectedOutput: 'Hello C++' }],
        sourceLabel: 'Practical 5 Lab',
      },
      {
        id: 'dbg-1-2',
        titleEn: 'Wrong Arrow Operator with cout',
        titleAr: 'اتجاه السهم خاطئ مع cout',
        promptEn: 'Fix the operator and typo so the program prints: FCAI Student',
        promptAr: 'أصلح اتجاه السهم والخطأ الإملائي ليطبع البرنامج: FCAI Student',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    cout >> "FCAI Student" << endl;
    retrun 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "FCAI Student" << endl;
    return 0;
}`,
        hintEn: 'cout uses << (arrows point toward cout!). Also check the spelling of return.',
        hintAr: 'مع `cout` نستخدم `<<` (الأسهم تشير لـ `cout`). وراجع إملاء كلمة `return`.',
        testCases: [{ stdin: '', expectedOutput: 'FCAI Student' }],
        sourceLabel: 'Practical 5 Lab',
      },
      {
        id: 'dbg-1-3',
        titleEn: 'Malformed #include & Missing Closing Brace',
        titleAr: 'خطأ في #include وقوس مفقود',
        promptEn: 'Fix the header and closing brace so the program prints: Done!',
        promptAr: 'أصلح سطر الهيدر والقوس المغلق ليطبع البرنامج: Done!',
        buggyCode: `#include <iostream<
using namespace std;

int main() {
    cout << "Done!" << endl;
    return 0;`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Done!" << endl;
    return 0;
}`,
        hintEn: 'Look at line 1 (<iostream>) and add the missing } at the end.',
        hintAr: 'راجع السطر 1 (<iostream>) وأضف القوس } في نهاية الكود.',
        testCases: [{ stdin: '', expectedOutput: 'Done!' }],
        sourceLabel: 'Practical 5 Lab · Syntax',
      },
    ],
    outputChallenges: [
      {
        id: 'out-1-1',
        titleEn: 'Chained cout without endl',
        titleAr: 'جمل cout متتالية بدون endl',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "A";
    cout << "B" << endl;
    cout << "C";
    return 0;
}`,
        stdin: '',
        expectedOutput: 'AB\nC',
        explanationEn: '"A" and "B" print on the same line because there is no endl after "A". Only "C" moves to line 2.',
        explanationAr: 'الحرفان A و B يُطبعان على نفس السطر لعدم وجود endl بعد A. ثم endl تنزل C للسطر الثاني.',
        sourceLabel: 'Lec 5',
      },
      {
        id: 'out-1-2',
        titleEn: 'Escape Sequence \\n and Quotes',
        titleAr: 'رمز الهروب \\n وعلامات التنصيص',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hi\\n\\"CS\\"";
    return 0;
}`,
        stdin: '',
        expectedOutput: 'Hi\n"CS"',
        explanationEn: '\\n creates a newline, and \\" prints a double quote character without ending the string.',
        explanationAr: 'الرمز \\n ينشئ سطرًا جديدًا، والرمز \\" يطبع علامة تنصيص فعلية داخل النص.',
        sourceLabel: 'Lec 5',
      },
      {
        id: 'out-1-3',
        titleEn: 'String vs Math Expression',
        titleAr: 'الفرق بين النص والعملية الحسابية',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "2+3=" << 2 + 3 << endl;
    return 0;
}`,
        stdin: '',
        expectedOutput: '2+3=5',
        explanationEn: '"2+3=" is inside quotes so it prints literally. Outside quotes, 2 + 3 evaluates to 5.',
        explanationAr: '"2+3=" داخل علامتي تنصيص فتُطبع كما هي كنص، بينما 2 + 3 خارجها تُحسب وتُطبع 5.',
        sourceLabel: 'Lec 7 / Lab 06',
      },
    ],
    workedExamples: [
      {
        id: 'ex-1-1',
        titleEn: 'Tracing the 6 Execution Stages',
        titleAr: 'تتبع المراحل الست لتحويل وتشغيل برنامج',
        sectionRef: '1.2',
        givenEn: 'A student writes main.cpp containing #include <iostream> and cout.',
        givenAr: 'طالب يكتب ملف main.cpp يحتوي على #include <iostream> و cout.',
        requiredEn: 'Order the stages and specify which file types are produced.',
        requiredAr: 'رتّب مراحل التشغيل واذكر امتداد الملف الناتج في كل مرحلة.',
        formulaOrCode: 'main.cpp → Preprocessor → Compiler → main.obj → Linker → main.exe → Loader → RAM → CPU',
        steps: [
          { labelEn: 'Step 1–2', labelAr: 'الخطوة 1–2', content: 'Editor creates main.cpp → Preprocessor expands #include <iostream>.' },
          { labelEn: 'Step 3', labelAr: 'الخطوة 3', content: 'Compiler verifies syntax and translates code into object file (main.obj).' },
          { labelEn: 'Step 4', labelAr: 'الخطوة 4', content: 'Linker merges main.obj with library code into executable (main.exe).' },
          { labelEn: 'Step 5–6', labelAr: 'الخطوة 5–6', content: 'Loader copies main.exe into RAM → CPU executes instructions.' },
        ],
        answerEn: 'Edit → Preprocess → Compile (.obj) → Link (.exe) → Load (RAM) → Execute (CPU)',
        answerAr: 'محرر ← معالج مسبق ← كومبايلر (.obj) ← لينكر (.exe) ← لودر (RAM) ← تنفيذ (CPU)',
      },
    ],
    misconceptions: [
      {
        mythEn: 'If my code compiles with 0 errors, my output must be right.',
        mythAr: 'طالما الكود عمل Run من غير أخطاء يبقى حلي صح 100%.',
        factEn: 'Compiling only checks Syntax Errors. A program can still contain Logic Errors (wrong formula, wrong condition).',
        factAr: 'الكومبايلر يفحص قواعد اللغة فقط (Syntax). ممكن الكود يشتغل بس يطبع ناتج غلط (Logic Error).',
        example: 'cout << 5 + 3; // when you meant 5 * 3',
      },
      {
        mythEn: 'cout << "endl" moves to a new line.',
        mythAr: 'كتابة `cout << "endl"` تنزل سطر جديد.',
        factEn: 'Inside double quotes, "endl" is just the word endl. Without quotes, endl inserts a newline.',
        factAr: 'داخل علامات التنصيص تُطبع كلمة endl حرفيًا. بدون تنصيص فقط تنزل سطرًا جديدًا.',
      },
    ],
    checklist: [
      { id: 'c1-1', textEn: 'Distinguish Machine, Assembly, and High-Level languages', textAr: 'أفرّق بين لغة الآلة والتجميع ولغات المستوى العالي' },
      { id: 'c1-2', textEn: 'Memorize all 6 steps: Edit → Preprocess → Compile → Link → Load → Execute', textAr: 'أحفظ الخطوات الست لتنفيذ برنامج C++ وامتدادات .cpp/.obj/.exe' },
      { id: 'c1-3', textEn: 'Use `cout <<`, `endl`, and escape sequences (`\\n`, `\\t`, `\\"`, `\\\\`) accurately', textAr: 'أستخدم `cout <<` و `endl` ورموز الهروب بدون أخطاء' },
      { id: 'c1-4', textEn: 'Explain the difference between Syntax Errors and Logic Errors', textAr: 'أشرح الفرق بين Syntax Error و Logic Error' },
    ],
    quiz: [
      {
        id: 'q1-1', chapterId: 1, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'Which language consists solely of 0s and 1s?',
        questionAr: 'أي لغة برمجة تتكون من أصفار ووحايد (0s and 1s) فقط؟',
        optionsEn: ['Assembly', 'Machine language', 'C++', 'Flowchart'],
        optionsAr: ['Assembly', 'لغة الآلة (Machine language)', 'C++', 'Flowchart'],
        correctIndex: 1,
        explanationEn: 'Machine language is pure binary (0s and 1s) understood directly by the CPU.',
        explanationAr: 'لغة الآلة هي اللغة الثنائية الصرفة (0 و 1) التي يفهمها المعالج مباشرة.',
      },
      {
        id: 'q1-2', chapterId: 1, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'Which language uses mnemonics such as LOAD, MOV, and ADD?',
        questionAr: 'أي لغة تستخدم اختصارات (Mnemonics) مثل LOAD و MOV و ADD؟',
        optionsEn: ['Machine language', 'Assembly language', 'Python', 'HTML'],
        optionsAr: ['لغة الآلة', 'لغة التجميع (Assembly)', 'Python', 'HTML'],
        correctIndex: 1,
        explanationEn: 'Assembly language uses human-readable mnemonics translated by an Assembler.',
        explanationAr: 'لغة التجميع Assembly تستخدم اختصارات إنجليزية ويترجمها الـ Assembler.',
      },
      {
        id: 'q1-3', chapterId: 1, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'Lines starting with #include are handled by the:',
        questionAr: 'السطور التي تبدأ بـ #include يتم التعامل معها بواسطة:',
        optionsEn: ['Loader', 'Linker', 'Preprocessor', 'CPU'],
        optionsAr: ['Loader', 'Linker', 'المعالج المسبق (Preprocessor)', 'CPU'],
        correctIndex: 2,
        explanationEn: 'The preprocessor expands #include directives before compilation begins.',
        explanationAr: 'المعالج المسبق (Preprocessor) يعالج توجيهات # مثل #include قبل الترجمة.',
      },
      {
        id: 'q1-4', chapterId: 1, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'What is the role of the Linker?',
        questionAr: 'ما هي وظيفة الـ Linker (الرابط)؟',
        optionsEn: ['Checks spelling', 'Combines object code (.obj) with library code to make .exe', 'Draws flowcharts', 'Loads code into RAM'],
        optionsAr: ['يدقق الإملاء', 'يدمج ملف الكائن (.obj) مع المكتبات لإنتاج .exe', 'يرسم Flowchart', 'يرفع البرنامج للـ RAM'],
        correctIndex: 1,
        explanationEn: 'The Linker links your compiled object file with standard libraries (like iostream) into an executable.',
        explanationAr: 'الـ Linker يربط ملف .obj مع المكتبات لإنتاج الملف التنفيذي .exe.',
      },
      {
        id: 'q1-5', chapterId: 1, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'Which header provides cin and cout in C++?',
        questionAr: 'أي مكتبة (Header) توفر cin و cout في لغة C++؟',
        optionsEn: ['<math>', '<iostream>', '<string>', '<stdio>'],
        optionsAr: ['<math>', '<iostream>', '<string>', '<stdio>'],
        correctIndex: 1,
        explanationEn: '<iostream> stands for Input/Output Stream and provides cin, cout, and endl.',
        explanationAr: 'المكتبة <iostream> هي المسؤولة عن cin و cout و endl.',
      },
      {
        id: 'q1-6', chapterId: 1, track: 'cpp', type: 'tf', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'True or False: A program with no compile errors always produces correct results.',
        questionAr: 'صح أم خطأ: البرنامج الذي يخلو من أخطاء الكومبايل يعطي نتائج صحيحة دائمًا.',
        optionsEn: ['True', 'False'], optionsAr: ['صح (True)', 'خطأ (False)'],
        correctIndex: 1,
        explanationEn: 'False! It can still have Logic Errors (e.g., wrong formula or wrong condition).',
        explanationAr: 'خطأ! قد يحتوي البرنامج على أخطاء منطقية (Logic Errors) رغم نجاح الترجمة.',
      },
      {
        id: 'q1-7', chapterId: 1, track: 'cpp', type: 'tf', sourceTag: 'revision', sourceLabel: 'Revision Sheet F',
        questionEn: 'True or False: C++ is case sensitive (cout and Cout are different).',
        questionAr: 'صح أم خطأ: لغة C++ حساسة لحالة الأحرف (cout تختلف عن Cout).',
        optionsEn: ['True', 'False'], optionsAr: ['صح (True)', 'خطأ (False)'],
        correctIndex: 0,
        explanationEn: 'True! Every keyword and identifier distinguishes uppercase from lowercase.',
        explanationAr: 'صح! لغة C++ تفرّق بين الحروف الكبيرة والصغيرة.',
      },
      {
        id: 'q1-8', chapterId: 1, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 5 PDF',
        questionEn: 'Which escape sequence prints a horizontal tab space?',
        questionAr: 'أي رمز هروب (Escape Sequence) يطبع مسافة Tab أفقية؟',
        optionsEn: ['\\n', '\\t', '\\\\', '\\"'],
        optionsAr: ['\\n', '\\t', '\\\\', '\\"'],
        correctIndex: 1,
        explanationEn: '\\t inserts a tab; \\n inserts a newline; \\\\ prints backslash; \\" prints a quote.',
        explanationAr: '\\t يطبع مسافة Tab؛ و\\n ينزل سطر جديد.',
      },
    ],
  },

  // ===================== MODULE 2 =====================
  {
    id: 2,
    track: 'cpp',
    moduleCode: 'C++ 2',
    accent: 'from-sky-500 to-indigo-600',
    titleEn: 'Identifiers, Data Types, Variables & Constants',
    titleAr: 'المتغيرات وأنواع البيانات والثوابت (const)',
    subtitleEn: 'Reserved Words, Legal Names, int/double/float/char/bool/string & Garbage Values',
    subtitleAr: 'الكلمات المحجوزة، قواعد التسمية، أنواع البيانات، القيم العشوائية والثوابت',
    overviewEn:
      'Every piece of data lives in a typed memory box. Master legal vs illegal variable names, all 6 core C++ data types (and their sizes), scientific notation, const named constants, and why uninitialized variables hold garbage values.',
    overviewAr:
      'كل بيانات البرنامج تُخزَّن داخل "صناديق" في الذاكرة لها اسم ونوع. هتتعلم قواعد تسمية المتغيرات، أنواع البيانات الستة الأساسية، الصيغة العلمية للأرقام، الثوابت const، وخطر استخدام متغير قبل إعطائه قيمة ابتدائية.',
    sourceNote: {
      en: 'Grounded in FCAI_CAI115_LEC 6.pdf (Data Types, Identifiers, Variables & Constants) & Lab 06 (W8_Lab_06_C++).',
      ar: 'مبني بالكامل على محاضرة 6 (FCAI_CAI115_LEC 6.pdf) ولاب 06 (W8_Lab_06_C++).',
    },
    labTitleEn: 'Variables, Types & const Playground',
    labTitleAr: 'ملعب المتغيرات وأنواع البيانات والثوابت',
    labDescEn: 'Declare variables, inspect their types and values in the live Memory Watch, and test const rules.',
    labDescAr: 'عرّف متغيرات وشاهد نوعها وقيمتها لحظة بلحظة في شاشة الذاكرة، وجرّب قيود const.',
    sections: [
      {
        number: '2.1',
        titleEn: 'Reserved Words & Legal Identifier Rules',
        titleAr: 'الكلمات المحجوزة وقواعد تسمية المتغيرات',
        summaryEn: 'An identifier names a variable, constant, or function. Break one rule and the compiler rejects it.',
        summaryAr: 'الـ Identifier هو اسم المتغير أو الدالة. لو خالفت أي قاعدة من القواعد التالية سيظهر خطأ كومبايل.',
        keyPointsEn: [
          'Must start with a letter (A–Z, a–z) or underscore (_). NEVER start with a digit!',
          'Can contain only letters, digits (0–9), and underscore (_). No spaces, hyphens (-), or special symbols ($/@/!).',
          'Cannot be a C++ reserved keyword (all reserved words are strictly lowercase: int, double, return, if, while, for, const, void, switch, class...). Also avoid reusing predefined identifiers like `cout` or `cin`!',
          'Two-character special symbols have NO space inside (`<=`, `>=`, `==`, `!=` — NOT `< =`).',
          'Legal: studentAge, _total, score1, final_grade. Illegal: 2ndPlace, total-cost, my age, int.',
        ],
        keyPointsAr: [
          'يجب أن يبدأ بحرف (A–Z أو a–z) أو شرطة سفلية (_). ممنوع يبدأ برقم!',
          'يُسمح فقط بالحروف والأرقام و (_) — ممنوع المسافات أو (-) أو الرموز الخاصة.',
          'ممنوع استخدام الكلمات المحجوزة في C++ (وهي دائمًا بحروف صغيرة lowercase مثل int, return, if, for, while, const, switch)، وتجنّب إعادة استخدام المعرّفات المعرّفة مسبقًا مثل `cout` و `cin`.',
          'الرموز الخاصة المكونة من حرفين لا يُوضع بينها مسافة أبدًا (`<=` و `!=` و `==` وليس `< =`).',
          'أمثلة صحيحة: studentAge, _total, score1. أمثلة خاطئة: 2ndPlace, total-cost, my age, int.',
        ],
      },
      {
        number: '2.2',
        titleEn: 'Core C++ Data Types & Memory',
        titleAr: 'أنواع البيانات الأساسية في C++',
        summaryEn: 'Choose the right data type so memory isn’t wasted and decimals aren’t lost.',
        summaryAr: 'اختيار النوع الصحيح يمنع ضياع الكسور ويحافظ على دقة البيانات.',
        keyPointsEn: [
          'int (4 bytes): whole numbers only (e.g., -5, 0, 42). Stores NO decimal fraction!',
          'long long (8 bytes): huge whole integers beyond int\'s ~2.1 billion limit (e.g., 12^10 = 61,917,364,224 or factorials!).',
          'float (4 bytes, 6–7 significant digits) & double (8 bytes, ~15 digits precision): decimals & scientific notation (7.8E3 = 7800).',
          'char (1 byte): a single character in SINGLE quotes (\'A\', \'5\', \'+\') — stored internally as its ASCII code!',
          'bool (1 byte): logical true (prints 1) or false (prints 0).',
          'string (#include <string>): text in DOUBLE quotes ("Cairo", "Pizza"); 0-based indexing ("William Jacob" length 13 → indices 0..12). Never put commas in numbers (1000, not 1,000)!',
        ],
        keyPointsAr: [
          'int (4 بايت): أعداد صحيحة فقط بدون كسور (مثل 42 أو -5).',
          'long long (8 بايت): أعداد صحيحة ضخمة تتجاوز حد int (~2.1 مليار)، مثل 12^10 = 61,917,364,224 أو المضروب (Factorial).',
          'float (4 بايت، دقة 6–7 أرقام معنوية) و double (8 بايت، دقة ~15 رقمًا): أعداد عشرية وصيغة علمية مثل 7.8E3 (= 7800).',
          'char (1 بايت): حرف واحد فقط بين علامتي تنصيص مفردتين \'A\' — يُخزَّن داخليًا كرقم ASCII!',
          'bool (1 بايت): قيمة منطقية true (تُطبع 1) أو false (تُطبع 0).',
          'string (تحتاج #include <string>): نص بين علامتي تنصيص مزدوجتين (مثل "Cairo" أو "Pizza") والفهرسة تبدأ من 0 (مثال محاضرة 6: `"William Jacob"` طولها 13 ← خانات `0..12`). لا تكتب فواصل داخل الأرقام (`1000` وليس `1,000`)!',
        ],
      },
      {
        number: '2.3',
        titleEn: 'const Named Constants & Uninitialized Garbage Values',
        titleAr: 'الثوابت (const) وقيم القمامة العشوائية (Garbage Values)',
        summaryEn: 'Lock values that must never change with const, and ALWAYS initialize variables before reading them.',
        summaryAr: 'استخدم const لحماية القيم الثابتة من التعديل، وتأكد دائمًا من إعطاء المتغير قيمة ابتدائية قبل استخدامه.',
        codeSnippet: `const double CM_PER_INCH = 2.54; // Cannot be changed later!
int count = 0;                   // Safe initialization
int mystery;                     // Uninitialized -> garbage value in C++!`,
        keyPointsEn: [
          'const locks a variable permanently — trying to reassign it later triggers a compiler error.',
          'Reading an uninitialized variable in real C++ yields a random leftover value from RAM (garbage value).',
          'Three ways to give a variable a value (Lec 6 p. 6): (1) At declaration (`int feet = 35;`), (2) Assignment statement (`feet = 35;`), (3) Input statement (`cin >> feet;`).',
          'Best practice: initialize variables at declaration (e.g., double rate = 0.0;).',
        ],
        keyPointsAr: [
          'كلمة const تجعل القيمة ثابتة للأبد — أي محاولة لتغييرها لاحقًا تعطي خطأ كومبايل.',
          'قراءة متغير لم يُعطَ قيمة ابتدائية في C++ الحقيقي يعطي قيمة عشوائية متبقية في الـ RAM (Garbage Value).',
          'الطرق الثلاث لإعطاء قيمة لمتغير (محاضرة 6 صـ6): (1) عند التعريف (`int feet = 35;`)، (2) بجملة إسناد (`feet = 35;`)، (3) بقراءة إدخال (`cin >> feet;`).',
          'عادة ممتازة: أعطِ المتغير قيمة مبدئية عند تعريفه (مثل double rate = 0.0;).',
        ],
      },
    ],
    rules: [
      {
        id: 'r2-types',
        syntax: 'int x = 5;  double y = 3.14;  char c = \'A\';  bool ok = true;  string s = "Hi";',
        titleEn: 'Variable & Constant Declarations',
        titleAr: 'تعريف المتغيرات والثوابت',
        sectionRef: '2.2',
        summaryEn: 'Syntax: [const] dataType identifier [= initialValue];',
        summaryAr: 'الصيغة: [const] نوع_البيانات اسم_المتغير [= قيمة_ابتدائية];',
        symbols: [
          { symbol: 'int', meaningEn: 'Whole integers (no fraction)', meaningAr: 'أعداد صحيحة بدون كسور', example: 'int age = 19;' },
          { symbol: 'long long', meaningEn: '64-bit huge integers (prevents overflow!)', meaningAr: 'أعداد صحيحة ضخمة (8 بايت) لمنع Overflow', example: 'long long f = 1;' },
          { symbol: 'float', meaningEn: 'Single-precision decimal (4B, 6–7 digits)', meaningAr: 'رقم عشري (4 بايت، 6–7 أرقام)', example: 'float r = 2.5;' },
          { symbol: 'double', meaningEn: 'High-precision decimal number (8B, ~15 digits)', meaningAr: 'رقم عشري عالي الدقة (8 بايت)', example: 'double price = 99.5;' },
          { symbol: 'char', meaningEn: "Single character in single quotes ' '", meaningAr: "حرف واحد بين علامتي تنصيص مفردة ' '", example: "char g = 'A';" },
          { symbol: 'bool', meaningEn: 'Boolean true (1) or false (0)', meaningAr: 'قيمة منطقية صح (1) أو خطأ (0)', example: 'bool pass = true;' },
          { symbol: 'string', meaningEn: 'Text sequence in double quotes " "', meaningAr: 'نص بين علامتي تنصيص مزدوجة " "', example: 'string name = "Ali";' },
          { symbol: 'const', meaningEn: 'Read-only constant (must initialize)', meaningAr: 'ثابت لا يتغير (يجب إعطاؤه قيمة فورًا)', example: 'const double PI = 3.14;' },
        ],
      },
    ],
    starters: [
      {
        id: 's2-types',
        titleEn: 'All 6 Core Data Types & const',
        titleAr: 'أنواع البيانات الستة الأساسية و const',
        descEn: 'Run and inspect every variable box in the Memory Watch panel.',
        descAr: 'شغّل الكود ولاحظ كل متغير ونوعه وقيمته في شاشة الذاكرة.',
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    const double PI = 3.14159;
    int age = 19;
    double gpa = 3.75;
    char grade = 'A';
    bool enrolled = true;
    string name = "Mohab";

    cout << "Student: " << name << endl;
    cout << "Age: " << age << ", GPA: " << gpa << endl;
    cout << "Grade: " << grade << ", Enrolled: " << enrolled << endl;
    cout << "PI = " << PI << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 6',
      },
      {
        id: 's2-assignments',
        titleEn: 'Sequential Assignments & Truncation (Lec 6 / Lab 06)',
        titleAr: 'تتبع الإسناد المتتابع وقص الكسور (محاضرة 6 ولاب 06)',
        descEn: 'Official Lec 6 p. 7 & Lab 06 Task C2 (assignments.cpp) — trace num1, num2, and num3 step-by-step!',
        descAr: 'برنامج assignments.cpp الرسمي من محاضرة 6 صـ7 ولاب 06 — تتبّع قيم num1 و num2 و num3 خطوة بخطوة!',
        code: `#include <iostream>
using namespace std;

int main() {
    int num1 = 18;
    num1 = num1 + 27;
    int num2 = num1;
    int num3 = num2 / 5;
    num3 = num3 / 4;
    cout << "num1 = " << num1 << endl;
    cout << "num2 = " << num2 << endl;
    cout << "num3 = " << num3 << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 6 p.7 / Lab 06 C2',
      },
      {
        id: 's2-ascii',
        titleEn: 'char & ASCII Codes Link',
        titleAr: 'علاقة char بأرقام ASCII',
        descEn: 'Casting a char to (int) reveals its exact ASCII number from Lecture 3!',
        descAr: 'تحويل char إلى (int) يُظهر كود ASCII الخاص بالحرف من محاضرة 3!',
        code: `#include <iostream>
using namespace std;

int main() {
    char upper = 'A';
    char lower = upper + 32; // A(65) + 32 = a(97)!
    cout << upper << " -> ASCII " << (int)upper << endl;
    cout << lower << " -> ASCII " << (int)lower << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 3 + Lec 6',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-2-1',
        titleEn: 'Illegal Variable Name & Wrong Quotes',
        titleAr: 'اسم متغير يبدأ برقم وعلامات تنصيص خاطئة',
        promptEn: 'Fix the variable name and char quotes so it prints: A 10',
        promptAr: 'أصلح اسم المتغير وعلامات التنصيص ليطبع: A 10',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int 1score = 10;
    char grade = "A";
    cout << grade << " " << 1score << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int score1 = 10;
    char grade = 'A';
    cout << grade << " " << score1 << endl;
    return 0;
}`,
        hintEn: 'Identifiers cannot start with a digit (rename 1score → score1), and char uses single quotes \'A\'.',
        hintAr: 'أسماء المتغيرات لا تبدأ برقم (غيّر 1score إلى score1)، والنوع char يحتاج علامة مفردة \'A\'.',
        testCases: [{ stdin: '', expectedOutput: 'A 10' }],
        sourceLabel: 'Lec 6',
      },
      {
        id: 'dbg-2-2',
        titleEn: 'Cannot Reassign const Variable',
        titleAr: 'محاولة تعديل ثابت const',
        promptEn: 'Fix the bug so the final price prints: 120',
        promptAr: 'أصلح الخطأ ليطبع البرنامج: 120',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    const int price = 100;
    price = 120;
    cout << price << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int price = 100;
    price = 120;
    cout << price << endl;
    return 0;
}`,
        hintEn: 'Remove const if price is meant to change.',
        hintAr: 'أزل كلمة const إذا كان المتغير price يجب أن يتغير.',
        testCases: [{ stdin: '', expectedOutput: '120' }],
        sourceLabel: 'Lec 6',
      },
      {
        id: 'dbg-2-3',
        titleEn: 'Truncating Decimal into int',
        titleAr: 'تخزين عدد عشري داخل int يفقد الكسر',
        promptEn: 'Fix the data type so the program prints exactly: 3.5',
        promptAr: 'أصلح نوع المتغير ليطبع البرنامج: 3.5',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int gpa = 3.5;
    cout << gpa << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    double gpa = 3.5;
    cout << gpa << endl;
    return 0;
}`,
        hintEn: 'Use double instead of int to keep the decimal .5.',
        hintAr: 'استخدم double بدل int حتى لا يُحذف الكسر .5.',
        testCases: [{ stdin: '', expectedOutput: '3.5' }],
        sourceLabel: 'Lec 6',
      },
    ],
    outputChallenges: [
      {
        id: 'out-2-1',
        titleEn: 'bool Output Value',
        titleAr: 'قيمة طباعة bool',
        code: `#include <iostream>
using namespace std;

int main() {
    bool a = true;
    bool b = false;
    cout << a << " " << b;
    return 0;
}`,
        stdin: '',
        expectedOutput: '1 0',
        explanationEn: 'By default in C++, cout prints true as 1 and false as 0.',
        explanationAr: 'افتراضيًا في C++ يطبع cout القيمة true على هيئة 1 و false على هيئة 0.',
        sourceLabel: 'Lec 6',
      },
      {
        id: 'out-2-2',
        titleEn: 'Assigning Decimal to int',
        titleAr: 'إسناد عدد عشري لمتغير int',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 9.99;
    cout << x;
    return 0;
}`,
        stdin: '',
        expectedOutput: '9',
        explanationEn: 'C++ truncates (cuts off) the decimal part when storing into int — it does NOT round to 10!',
        explanationAr: 'لغة C++ تقص الكسر العشري (Truncation) عند التخزين في int — لا تقرّب العدد إلى 10!',
        sourceLabel: 'Lec 6',
      },
      {
        id: 'out-2-3',
        titleEn: 'Reassigning Variables Step by Step',
        titleAr: 'تغيير قيمة متغير بالترتيب',
        code: `#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = a;
    a = 12;
    cout << a << " " << b;
    return 0;
}`,
        stdin: '',
        expectedOutput: '12 5',
        explanationEn: 'b copied the value 5 when a was 5. Changing a later to 12 does NOT change b.',
        explanationAr: 'المتغير b نسخ القيمة 5 وقتها. تعديل a بعد ذلك إلى 12 لا يغيّر قيمة b.',
        sourceLabel: 'Lec 6',
      },
    ],
    workedExamples: [
      {
        id: 'ex-2-1',
        titleEn: 'Classifying Legal vs Illegal Identifiers',
        titleAr: 'تمييز أسماء المتغيرات الصحيحة والخاطئة',
        sectionRef: '2.1',
        givenEn: 'Identifiers: first_name, 2ndValue, total-sum, _count, double, score2',
        givenAr: 'الأسماء: first_name, 2ndValue, total-sum, _count, double, score2',
        requiredEn: 'Label each as Legal or Illegal and state why.',
        requiredAr: 'حدّد كل اسم هل هو صحيح أم خاطئ مع السبب.',
        formulaOrCode: 'Rule: [A-Za-z_][A-Za-z0-9_]* and NOT a reserved keyword',
        steps: [
          { labelEn: 'first_name, _count, score2', labelAr: 'صحيحة ✓', content: 'Start with letter or _, only letters/digits/_, not keywords.' },
          { labelEn: '2ndValue', labelAr: 'خاطئ ✗', content: 'Starts with a digit (2).' },
          { labelEn: 'total-sum', labelAr: 'خاطئ ✗', content: 'Contains hyphen (-), which C++ reads as subtraction.' },
          { labelEn: 'double', labelAr: 'خاطئ ✗', content: 'Reserved C++ keyword.' },
        ],
        answerEn: 'Legal: first_name, _count, score2 · Illegal: 2ndValue, total-sum, double',
        answerAr: 'صحيحة: first_name, _count, score2 · خاطئة: 2ndValue, total-sum, double',
      },
    ],
    misconceptions: [
      {
        mythEn: 'int x = 3.9; rounds x up to 4.',
        mythAr: 'int x = 3.9; يقرّب الرقم إلى 4.',
        factEn: 'It ALWAYS truncates toward zero: x becomes 3, NOT 4.',
        factAr: 'الـ int يحذف الجزء العشري دائمًا (Truncation): تصبح 3 وليس 4.',
      },
      {
        mythEn: "'A' and \"A\" mean the same thing in C++.",
        mythAr: "'A' و \"A\" نفس الشيء في C++.",
        factEn: "'A' is a single char (1 byte, numeric ASCII 65). \"A\" is a string literal (text).",
        factAr: "'A' حرف واحد من نوع char، بينما \"A\" نص من نوع string.",
      },
    ],
    checklist: [
      { id: 'c2-1', textEn: 'Spot illegal identifiers immediately', textAr: 'أميز أسماء المتغيرات الصحيحة والخاطئة فورًا' },
      { id: 'c2-2', textEn: 'Choose correctly among int, double, char, bool, string', textAr: 'أختار نوع البيانات الأنسب بين int/double/char/bool/string' },
      { id: 'c2-3', textEn: 'Explain const and garbage values', textAr: 'أفهم استخدام const ومعنى Garbage Value' },
    ],
    quiz: [
      {
        id: 'q2-1', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which of the following is a LEGAL C++ identifier?',
        questionAr: 'أي مما يلي اسم متغير صحيح (Legal Identifier) في C++؟',
        optionsEn: ['2total', 'my-score', '_finalGrade', 'return'],
        optionsAr: ['2total', 'my-score', '_finalGrade', 'return'],
        correctIndex: 2,
        explanationEn: '_finalGrade starts with an underscore and contains only letters. Others start with a digit, contain -, or are a keyword.',
        explanationAr: '_finalGrade يبدأ بـ _ ويحتوي على حروف فقط. الباقي يبدأ برقم أو فيه شرطة أو كلمة محجوزة.',
      },
      {
        id: 'q2-2', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'What is printed by the following C++ program?',
        questionAr: 'ما القيمة التي يطبعها برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 7.89;
    cout << x;
    return 0;
}`,
        optionsEn: ['8', '7.89', '7', 'Compile error'],
        optionsAr: ['8', '7.89', '7', 'خطأ كومبايل'],
        correctIndex: 2,
        explanationEn: 'Assigning a decimal to int truncates the fractional part, leaving 7.',
        explanationAr: 'النوع int يقص الكسر العشري دائمًا فتُخزن القيمة 7.',
      },
      {
        id: 'q2-3', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'What is 7.8E3 in standard decimal notation?',
        questionAr: 'كم تساوي الصيغة العلمية 7.8E3 في النظام العشري العادي؟',
        optionsEn: ['780', '7800', '78', '0.0078'],
        optionsAr: ['780', '7800', '78', '0.0078'],
        correctIndex: 1,
        explanationEn: '7.8 × 10³ = 7800.',
        explanationAr: '7.8 × 10³ = 7800.',
      },
      {
        id: 'q2-4', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'An uninitialized local variable in C++ holds a:',
        questionAr: 'المتغير المحلي الذي لم يُعطَ قيمة ابتدائية في C++ يحتوي على:',
        optionsEn: ['Always 0', 'Garbage value (random leftover data)', 'NULL string', 'Compile error'],
        optionsAr: ['صفر دائمًا', 'قيمة عشوائية (Garbage value)', 'نص فارغ', 'خطأ كومبايل'],
        correctIndex: 1,
        explanationEn: 'Always initialize variables before reading them to avoid unpredictable garbage values.',
        explanationAr: 'يحتوي على قيمة عشوائية متبقية في الذاكرة (Garbage value).',
      },
      {
        id: 'q2-5', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which keyword prevents a variable from being modified after initialization?',
        questionAr: 'أي كلمة مفتاحية تمنع تعديل قيمة المتغير بعد تعريفه؟',
        optionsEn: ['fixed', 'static', 'const', 'final'],
        optionsAr: ['fixed', 'static', 'const', 'final'],
        correctIndex: 2,
        explanationEn: 'const declares a named constant that cannot be reassigned.',
        explanationAr: 'الكلمة const تجعل المتغير ثابتًا لا يمكن تغييره.',
      },
      {
        id: 'q2-6', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which type stores a single character like \'B\'?',
        questionAr: 'أي نوع بيانات يُستخدم لتخزين حرف واحد مثل \'B\'؟',
        optionsEn: ['string', 'char', 'bool', 'int'],
        optionsAr: ['string', 'char', 'bool', 'int'],
        correctIndex: 1,
        explanationEn: 'char stores a single character inside single quotes.',
        explanationAr: 'النوع char يخزّن حرفًا واحدًا بين علامتي تنصيص مفردتين.',
      },
      {
        id: 'q2-7', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF · p.3',
        questionEn: 'In C++ 0-based string indexing, what are the valid character positions for `"William Jacob"` (length 13)?',
        questionAr: 'في فهرسة النصوص `string` في C++ (تبدأ من 0)، ما هي مواضع الحروف الصحيحة للنص `"William Jacob"` (طوله 13)؟',
        optionsEn: ['1 to 13', '0 to 12', '0 to 13', '1 to 12'],
        optionsAr: ['من 1 إلى 13', 'من 0 إلى 12', 'من 0 إلى 13', 'من 1 إلى 12'],
        correctIndex: 1,
        explanationEn: 'Strings are 0-based: a string of length 13 has valid indices 0 through 12 (the space counts as a character!).',
        explanationAr: 'الفهرسة تبدأ من 0 دائمًا، لذا نص طوله 13 (بما فيها المسافة) خاناته من 0 إلى 12.',
      },
      {
        id: 'q2-8', chapterId: 2, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which of the following is an ILLEGAL numeric literal in C++?',
        questionAr: 'أي من الأرقام التالية كتابته غير قانونية (Illegal) في لغة C++؟',
        optionsEn: ['1000', '7.8E3', '1,000', '-42'],
        optionsAr: ['1000', '7.8E3', '1,000', '-42'],
        correctIndex: 2,
        explanationEn: 'Never put commas inside numeric literals in C++ — write 1000 instead of 1,000.',
        explanationAr: 'ممنوع وضع فواصل داخل الأرقام في C++؛ نكتب 1000 وليس 1,000.',
      },
    ],
  },

  // ===================== MODULE 3 =====================
  {
    id: 3,
    track: 'cpp',
    moduleCode: 'C++ 3',
    accent: 'from-blue-500 to-teal-500',
    titleEn: 'Input/Output (cin & cout) & Complete IPO Programs',
    titleAr: 'الإدخال والإخراج (cin & cout) وبرامج الإدخال-المعالجة-الإخراج',
    subtitleEn: 'Interactive Input, Chained cin, Swap Technique & Real Lab Formulas',
    subtitleAr: 'قراءة البيانات من المستخدم، تبديل المتغيرات (Swap)، ومسائل اللاب الرسمية',
    overviewEn:
      'Turn static programs into interactive apps using cin >>! Learn chained input, arrow direction memory tricks, and build official CAI115 programs: Rectangle Area/Perimeter, Feet & Inches to cm, and Swapping two variables (with and without temp).',
    overviewAr:
      'حوّل برامجك لبرامج تفاعلية باستخدام `cin >>`! اتعلم القراءة المتتالية، حيلة حفظ اتجاه الأسهم، ونفّذ برامج المنهج الرسمية: المستطيل، تحويل القدم والبوصة إلى سم، وتبديل قيمتين (مع وبدون متغير مؤقت `temp`).',
    sourceNote: {
      en: 'Grounded in Lec 6 (Feet/Inches to cm), Practical 5 Lab (Swap without temp) & Revision Sheet Section H.',
      ar: 'مبني على محاضرة 6 ولاب 5 العملي (Swap بدون temp) وشيت المراجعة قسم H.',
    },
    labTitleEn: 'Interactive cin/cout Runner',
    labTitleAr: 'كومبايلر الإدخال والإخراج التفاعلي (cin)',
    labDescEn: 'Type input values inside the cin Input Box (separated by spaces/newlines) and run the program!',
    labDescAr: 'اكتب المدخلات داخل خانة cin (بمسافات أو أسطر جديدة) واضغط Run لتشغيل البرنامج!',
    sections: [
      {
        number: '3.1',
        titleEn: 'Reading Data with cin >>',
        titleAr: 'قراءة البيانات باستخدام `cin >>`',
        summaryEn: 'cin extracts whitespace-separated values typed by the user and stores them into variables.',
        summaryAr: 'الأمر cin يقرأ ما يكتبه المستخدم (مفصولًا بمسافات أو Enter) ويضعه داخل المتغيرات.',
        codeSnippet: `int a, b;
cout << "Enter two numbers: ";
cin >> a >> b;   // Arrows point FROM cin INTO the variables!
cout << "Sum = " << a + b << endl;`,
        keyPointsEn: [
          'Memory trick: cout << pushes data OUT to the screen (arrows point left toward cout). cin >> pours data INTO a variable (arrows point right into the variable).',
          'You can chain multiple inputs: cin >> length >> width;',
          'Always print a clear prompt with cout before cin so the user knows what to type.',
        ],
        keyPointsAr: [
          'طريقة سهلة للحفظ: مع `cout <<` السهم متجه للـ `cout` (إخراج للشاشة). مع `cin >>` السهم متجه للمتغير (إدخال للذاكرة).',
          'يمكن قراءة أكثر من متغير في سطر واحد: `cin >> length >> width;`',
          'اكتب دائمًا رسالة توضيحية بـ `cout` قبل `cin`.',
        ],
      },
      {
        number: '3.2',
        titleEn: 'Classic Pattern: Swapping Two Variables',
        titleAr: 'مهارة أساسية: تبديل قيمتي متغيرين (Swap)',
        summaryEn: 'From Practical 5 Lab & Week 13 — learn both the temp-variable method and the math trick without temp!',
        summaryAr: 'من لاب 5 العملي والأسبوع 13 — تعلّم الطريقتين: باستخدام متغير مؤقت temp أو بدون متغير ثالث!',
        codeSnippet: `// Method 1: Using temp variable (classic & safest)
int temp = a;
a = b;
b = temp;

// Method 2: Without temp (Practical 5 Lab!)
a = a + b;
b = a - b;
a = a - b;`,
        keyPointsEn: [
          'Writing a = b; b = a; fails because a’s original value is overwritten immediately!',
          'With a = 5, b = 9: temp=5 → a=9 → b=5.',
          'Without temp: a = 5+9 = 14 → b = 14-9 = 5 → a = 14-5 = 9.',
        ],
        keyPointsAr: [
          'كتابة a = b; b = a; خطأ! لأن قيمة a الأصلية ضاعت فور تنفيذ أول سطر.',
          'بطريقة temp: نحفظ a مؤقتًا، ثم نضع b في a، ثم نضع temp في b.',
          'بطريقة بدون temp (من لاب 5): a = a + b ثم b = a - b ثم a = a - b.',
        ],
      },
    ],
    rules: [
      {
        id: 'r3-io',
        syntax: 'cin >> var1 >> var2;\ncout << expr1 << expr2 << endl;',
        titleEn: 'Input & Output Stream Operators',
        titleAr: 'عوامل الإدخال والإخراج (`<<` و `>>`)',
        sectionRef: '3.1',
        summaryEn: 'Never flip the direction of `<<` and `>>`!',
        summaryAr: 'انتبه دائمًا لاتجاه العلامتين `<<` و `>>`!',
        symbols: [
          { symbol: 'cout <<', meaningEn: 'Insertion operator (outputs to console)', meaningAr: 'عامل الإخراج إلى الشاشة', example: 'cout << x;' },
          { symbol: 'cin >>', meaningEn: 'Extraction operator (reads into variable)', meaningAr: 'عامل الإدخال من المستخدم إلى المتغير', example: 'cin >> x;' },
          { symbol: 'cin >> a >> b', meaningEn: 'Space/newline separates chained inputs', meaningAr: 'المسافة أو Enter تفصل القيم المقروءة', example: 'cin >> a >> b;' },
        ],
      },
    ],
    starters: [
      {
        id: 's3-feet',
        titleEn: 'Feet & Inches → Centimeters (Lec 6)',
        titleAr: 'تحويل القدم والبوصة إلى سنتيمتر (محاضرة 6)',
        descEn: 'Official Lecture 6 worked program using named constants and chained cin.',
        descAr: 'البرنامج الرسمي من محاضرة 6 باستخدام الثوابت const وقراءة cin متتالية.',
        code: `#include <iostream>
using namespace std;

int main() {
    const double CM_PER_INCH = 2.54;
    const int INCHES_PER_FOOT = 12;

    int feet, inches;
    cout << "Enter feet and inches: ";
    cin >> feet >> inches;

    int totalInches = feet * INCHES_PER_FOOT + inches;
    double centimeters = totalInches * CM_PER_INCH;

    cout << "Total inches = " << totalInches << endl;
    cout << "Centimeters = " << centimeters << " cm" << endl;
    return 0;
}`,
        defaultStdin: '5 8',
        sourceLabel: 'Lec 6 PDF',
      },
      {
        id: 's3-rect',
        titleEn: 'Rectangle Perimeter & Area (Revision Sheet)',
        titleAr: 'محيط ومساحة المستطيل (شيت المراجعة)',
        descEn: 'Official Revision Sheet Section H Q3 solution.',
        descAr: 'حل السؤال الثالث من شيت المراجعة القسم H.',
        code: `#include <iostream>
using namespace std;

int main() {
    double length, width;
    cout << "Enter length: ";
    cin >> length;
    cout << "Enter width: ";
    cin >> width;

    cout << "Perimeter = " << 2 * (length + width) << endl;
    cout << "Area = " << length * width << endl;
    return 0;
}`,
        defaultStdin: '6 4',
        sourceLabel: 'Revision Sheet H.3',
      },
      {
        id: 's3-swap',
        titleEn: 'Swap Without Temp Variable (Practical 5)',
        titleAr: 'تبديل متغيرين بدون متغير مؤقت (لاب 5)',
        descEn: 'Try changing the two inputs and watch a and b trade places in Memory Watch!',
        descAr: 'غيّر المدخلين وتابع تبديل قيم a و b خطوة بخطوة في الذاكرة!',
        code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << "Before: a=" << a << " b=" << b << endl;
    a = a + b;
    b = a - b;
    a = a - b;
    cout << "After:  a=" << a << " b=" << b << endl;
    return 0;
}`,
        defaultStdin: '7 15',
        sourceLabel: 'Practical 5 Lab',
      },
      {
        id: 's3-film',
        titleEn: 'Film Duration: Hours & Minutes → Total Minutes (Lab 07)',
        titleAr: 'مدة الفيلم: ساعات ودقائق ← إجمالي الدقائق (لاب 07)',
        descEn: 'Official Lab 07 Group 1 Q5 IPO program using a named constant.',
        descAr: 'برنامج لاب 07 (المجموعة 1، سؤال 5) لحساب إجمالي الدقائق باستخدام ثابت const.',
        code: `#include <iostream>
using namespace std;

int main() {
    const int MINUTES_PER_HOUR = 60;
    int hours, mins;
    cin >> hours >> mins;
    int totalMinutes = hours * MINUTES_PER_HOUR + mins;
    cout << "Total = " << totalMinutes << " minutes" << endl;
    return 0;
}`,
        defaultStdin: '2 15',
        sourceLabel: 'Lab 07 Group 1 Q5',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-3-1',
        titleEn: 'Wrong Arrow Operator with cin',
        titleAr: 'علامة خاطئة مع cin',
        promptEn: 'Fix cin so input "5" prints: Double = 10',
        promptAr: 'أصلح جملة cin ليطبع المدخل 5 النتيجة: Double = 10',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int x;
    cin << x;
    cout << "Double = " << x * 2 << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    cout << "Double = " << x * 2 << endl;
    return 0;
}`,
        hintEn: 'cin uses >> (points into variable x).',
        hintAr: 'استخدم `>>` مع `cin` وليس `<<`.',
        testCases: [{ stdin: '5', expectedOutput: 'Double = 10' }, { stdin: '9', expectedOutput: 'Double = 18' }],
        sourceLabel: 'Lec 6',
      },
      {
        id: 'dbg-3-2',
        titleEn: 'Broken Swap Logic Error',
        titleAr: 'خطأ منطقي في تبديل المتغيرات Swap',
        promptEn: 'Fix the swap so input "3 8" prints: 8 3',
        promptAr: 'أصلح التبديل ليطبع المدخل "3 8" النتيجة: 8 3',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    a = b;
    b = a;
    cout << a << " " << b << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int temp = a;
    a = b;
    b = temp;
    cout << a << " " << b << endl;
    return 0;
}`,
        hintEn: 'Save `a` in a temporary variable `int temp = a;` before overwriting `a`.',
        hintAr: 'احفظ قيمة a في متغير مؤقت temp قبل أن تستبدلها بـ b.',
        testCases: [{ stdin: '3 8', expectedOutput: '8 3' }, { stdin: '10 2', expectedOutput: '2 10' }],
        sourceLabel: 'Practical 5 Lab',
      },
      {
        id: 'dbg-3-3',
        titleEn: 'Feet & Inches Formula Logic Bug (Lab 06)',
        titleAr: 'خطأ منطقي في معادلة القدم والبوصة (لاب 06)',
        promptEn: 'Fix the formula so 5 feet 8 inches prints: 68',
        promptAr: 'أصلح المعادلة ليطبع المدخل "5 8" إجمالي البوصات الصحيح: 68',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int feet, inches;
    cin >> feet >> inches;
    int totalInches = feet + inches * 12;
    cout << totalInches << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int feet, inches;
    cin >> feet >> inches;
    int totalInches = feet * 12 + inches;
    cout << totalInches << endl;
    return 0;
}`,
        hintEn: '1 foot = 12 inches — multiply `feet` by 12, not `inches`!',
        hintAr: 'القدم = 12 بوصة — اضرب feet في 12 وليس inches!',
        testCases: [{ stdin: '5 8', expectedOutput: '68' }, { stdin: '6 0', expectedOutput: '72' }],
        sourceLabel: 'Lab 06 Debug Q3',
      },
      {
        id: 'dbg-3-4',
        titleEn: 'Centimeters Truncation Bug (Lab 07 Group 1 Q4)',
        titleAr: 'خطأ فقد الكسر في حساب السنتيمتر (لاب 07)',
        promptEn: 'Fix the variable type so input "187" inches prints: 474.98',
        promptAr: 'أصلح نوع المتغير ليطبع المدخل 187 بوصة النتيجة الدقيقة: 474.98',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    const double CM_PER_INCH = 2.54;
    int totalInches;
    cin >> totalInches;
    int centimeters = CM_PER_INCH * totalInches;
    cout << centimeters << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    const double CM_PER_INCH = 2.54;
    int totalInches;
    cin >> totalInches;
    double centimeters = CM_PER_INCH * totalInches;
    cout << centimeters << endl;
    return 0;
}`,
        hintEn: 'Change `int centimeters` to `double centimeters` so `.98` is not truncated!',
        hintAr: 'غيّر `int centimeters` إلى `double centimeters` حتى لا يضيع الكسر العشري!',
        testCases: [{ stdin: '187', expectedOutput: '474.98' }, { stdin: '10', expectedOutput: '25.4' }],
        sourceLabel: 'Lab 07 Group 1 Q4',
      },
    ],
    outputChallenges: [
      {
        id: 'out-3-1',
        titleEn: 'Arithmetic Swap Trace',
        titleAr: 'تتبع Swap بدون temp',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 4, y = 10;
    x = x + y;
    y = x - y;
    x = x - y;
    cout << x << " " << y;
    return 0;
}`,
        stdin: '',
        expectedOutput: '10 4',
        explanationEn: 'x becomes 14 → y = 14 - 10 = 4 → x = 14 - 4 = 10. Values are cleanly swapped!',
        explanationAr: 'x تصبح 14 ← y = 14 - 10 = 4 ← x = 14 - 4 = 10. تم التبديل بنجاح!',
        sourceLabel: 'Practical 5 Lab',
      },
      {
        id: 'out-3-2',
        titleEn: 'Chained cin Input Trace',
        titleAr: 'تتبع cin المتتالية',
        code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << 2 * (a + b);
    return 0;
}`,
        stdin: '7 3',
        expectedOutput: '20',
        explanationEn: 'cin reads a=7 and b=3. 2 * (7 + 3) = 2 * 10 = 20.',
        explanationAr: 'يقرأ a=7 و b=3. الناتج 2 × (7 + 3) = 20.',
        sourceLabel: 'Revision Sheet',
      },
    ],
    workedExamples: [
      {
        id: 'ex-3-1',
        titleEn: 'Rectangle Area & Perimeter',
        titleAr: 'مساحة ومحيط المستطيل',
        sectionRef: '3.1',
        givenEn: 'length = 6, width = 4',
        givenAr: 'الطول = 6، العرض = 4',
        requiredEn: 'Compute Perimeter and Area.',
        requiredAr: 'احسب المحيط والمساحة.',
        formulaOrCode: `double length = 6, width = 4;
double perimeter = 2 * (length + width);
double area = length * width;
cout << "Perimeter = " << perimeter << ", Area = " << area << endl;`,
        isCode: true,
        steps: [
          { labelEn: 'Step 1', labelAr: 'الخطوة 1', content: 'Parentheses first: (6 + 4) = 10.' },
          { labelEn: 'Step 2', labelAr: 'الخطوة 2', content: 'Perimeter = 2 * 10 = 20.' },
          { labelEn: 'Step 3', labelAr: 'الخطوة 3', content: 'Area = 6 * 4 = 24.' },
        ],
        answerEn: 'Perimeter = 20, Area = 24',
        answerAr: 'المحيط = 20، المساحة = 24',
      },
    ],
    misconceptions: [
      {
        mythEn: 'cin << x; reads input into x.',
        mythAr: 'الأمر `cin << x;` يقرأ قيمة المتغير.',
        factEn: 'Wrong direction! Always use `cin >> x;` and `cout << x;`.',
        factAr: 'الاتجاه مقلوب! الصحيح هو `cin >> x;` و `cout << x;`.',
      },
    ],
    checklist: [
      { id: 'c3-1', textEn: 'Never confuse `cout <<` with `cin >>`', textAr: 'لا أخلط أبدًا بين `cout <<` و `cin >>`' },
      { id: 'c3-2', textEn: 'Write complete IPO programs with cin prompts', textAr: 'أكتب برنامج كامل: إدخال + حساب + إخراج' },
      { id: 'c3-3', textEn: 'Trace both Swap methods (with temp & without temp)', textAr: 'أتتبع طريقتي Swap بسهولة' },
    ],
    quiz: [
      {
        id: 'q3-1', chapterId: 3, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which statement correctly reads two integers a and b from the keyboard?',
        questionAr: 'أي جملة تقرأ عددين صحيحين a و b من لوحة المفاتيح بشكل صحيح؟',
        optionsEn: ['cin << a << b;', 'cin >> a >> b;', 'cout >> a >> b;', 'cin >> a, b;'],
        optionsAr: ['cin << a << b;', 'cin >> a >> b;', 'cout >> a >> b;', 'cin >> a, b;'],
        correctIndex: 1,
        explanationEn: 'Chain extraction operators with >> for each variable: cin >> a >> b;.',
        explanationAr: 'نستخدم `>>` لكل متغير بالتتابع: `cin >> a >> b;`.',
      },
      {
        id: 'q3-2', chapterId: 3, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Practical 5 Lab',
        questionEn: 'What is the exact output printed by the following swap program?',
        questionAr: 'ما هو الناتج (Output) الذي يطبعه برنامج التبديل التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 9;
    a = a + b;
    b = a - b;
    a = a - b;
    cout << a << " " << b;
    return 0;
}`,
        optionsEn: ['5 9', '9 5', '14 5', '9 9'],
        optionsAr: ['5 9', '9 5', '14 5', '9 9'],
        correctIndex: 1,
        explanationEn: 'a = 14 → b = 14 - 9 = 5 → a = 14 - 5 = 9.',
        explanationAr: 'الخطوات: a = 14 ثم b = 14 - 9 = 5 ثم a = 14 - 5 = 9.',
      },
      {
        id: 'q3-3', chapterId: 3, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Practical 5 Lab',
        questionEn: 'What is printed when attempting to swap a and b without a temp variable as shown below?',
        questionAr: 'ماذا يطبع الكود التالي عند محاولة تبديل قيمتي a و b بدون متغير مؤقت؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 9;
    a = b;
    b = a;
    cout << a << " " << b;
    return 0;
}`,
        optionsEn: ['9 5', '5 9', '9 9', '5 5'],
        optionsAr: ['9 5', '5 9', '9 9', '5 5'],
        correctIndex: 2,
        explanationEn: "a = b overwrites a with 9 before b receives a's old value, so both become 9 → prints 9 9.",
        explanationAr: 'السطر a = b يمسح قيمة a القديمة فورًا قبل نقلها إلى b، فتصبح القيمتان 9 9.',
      },
      {
        id: 'q3-4', chapterId: 3, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 06 Program 4',
        questionEn: 'To compute the exact decimal average of three `int` marks `a`, `b`, `c`, which expression avoids integer truncation?',
        questionAr: 'لحساب المتوسط العشري الدقيق لـ 3 درجات `int` هي `a` و `b` و `c`، أي تعبير يتجنب حذف الكسر؟',
        optionsEn: ['(a + b + c) / 3', 'a + b + c / 3.0', '(a + b + c) / 3.0', 'int(a + b + c) / 3'],
        optionsAr: ['(a + b + c) / 3', 'a + b + c / 3.0', '(a + b + c) / 3.0', 'int(a + b + c) / 3'],
        correctIndex: 2,
        explanationEn: 'Parentheses sum all 3 marks first, and dividing by `3.0` (double) keeps the fractional part.',
        explanationAr: 'الأقواس تجمع الدرجات الثلاث أولًا، والقسمة على `3.0` (double) تحافظ على الكسر العشري.',
      },
      {
        id: 'q3-5', chapterId: 3, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 / Lab 06 program.cpp',
        questionEn: 'What is printed by the following official Lec 6 / Lab 06 program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج محاضرة 6 ولاب 06 التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    const int NUMBER = 12;
    int firstNum = 18, secondNum = 5;
    firstNum = firstNum + NUMBER + 2 * secondNum;
    cout << firstNum;
    return 0;
}`,
        optionsEn: ['35', '40', '70', '30'],
        optionsAr: ['35', '40', '70', '30'],
        correctIndex: 1,
        explanationEn: '2 * 5 = 10 first, then 18 + 12 + 10 = 40.',
        explanationAr: 'الضرب أولًا: 2 × 5 = 10، ثم 18 + 12 + 10 = 40.',
      },
      {
        id: 'q3-6', chapterId: 3, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF · p.6',
        questionEn: 'Which of the following is NOT one of the three ways to give a variable a value in C++ (Lec 6)?',
        questionAr: 'أي مما يلي ليس من الطرق الثلاث لإعطاء قيمة لمتغير في C++ (محاضرة 6)؟',
        optionsEn: ['Initialize at declaration (int x = 5;)', 'Assignment statement (x = 5;)', 'Input statement (cin >> x;)', 'Output statement (cout << x;)'],
        optionsAr: ['التهيئة عند التعريف (`int x = 5;`)', 'جملة الإسناد (`x = 5;`)', 'جملة الإدخال (`cin >> x;`)', 'جملة الإخراج (`cout << x;`)'],
        correctIndex: 3,
        explanationEn: '`cout << x` only prints the variable; it never assigns a value into `x`.',
        explanationAr: 'الأمر `cout << x` يطبع قيمة المتغير فقط ولا يسند له قيمة.',
      },
    ],
  },

  // ===================== MODULE 4 =====================
  {
    id: 4,
    track: 'cpp',
    moduleCode: 'C++ 4',
    accent: 'from-violet-500 to-purple-600',
    titleEn: 'Operators, Precedence, Integer Division & ++/--',
    titleAr: 'العمليات الحسابية والأولوية والقسمة الصحيحة و ++/--',
    subtitleEn: '+ - * / %, Truncation (7/2=3), Precedence, Compound Assignments & Prefix vs Postfix',
    subtitleAr: 'العامل %، حذف الكسر في int، ترتيب الأولويات، += و الفرق بين ++x و x++',
    overviewEn:
      'Most C++ exam trick questions live right here! Master integer division truncation (7/2 = 3, 6/4 + 3.9 = 4.9), modulo %, operator precedence, compound assignments (+=, *=), and the huge difference between prefix (++x) and postfix (x++).',
    overviewAr:
      'أغلب خدع أسئلة الامتحانات (Predict the Output) بتيجي من الدرس ده! افهم القسمة الصحيحة (7/2 = 3)، باقي القسمة %، ترتيب الأولويات، الاختصارات += و *=، والفرق القاتل بين ++x و x++.',
    sourceNote: {
      en: 'Grounded in FCAI_CAI115_LEC 6.pdf, Lec 7 (W8&&9), Lab 06 (W8_Lab_06_C++), Revision Sheet G.1, Midterm Exam 2.C & Lec 5 Assignment.',
      ar: 'مبني على محاضرة 6 ومحاضرة 7 (الأسبوع 8 و 9) ولاب 06 وشيت المراجعة G.1 وسؤال الميدتيرم الرسمي 2.C وواجب 5.',
    },
    labTitleEn: 'Operators & Precedence Tester',
    labTitleAr: 'مختبر العمليات والأولوية و ++/--',
    labDescEn: 'Experiment with int vs double division, %, and prefix/postfix increments in real time.',
    labDescAr: 'جرّب القسمة الصحيحة والعشرية و % و ++x / x++ وشاهد النتيجة فورًا.',
    sections: [
      {
        number: '4.1',
        titleEn: 'Arithmetic Operators & Integer Division Trap',
        titleAr: 'العمليات الحسابية وفخ القسمة الصحيحة',
        summaryEn: 'In C++, the / operator behaves differently depending on operand types!',
        summaryAr: 'العامل / في C++ يغيّر سلوكه حسب نوع الرقمين على جانبيه!',
        keyPointsEn: [
          'int / int → ALWAYS truncates decimal! 7 / 2 = 3 (NOT 3.5), 6 / 4 = 1, and small-by-large 2 / 3 = 0.',
          'double / int or int / double → keeps decimals! 7.0 / 2 = 3.5, and 15 / 2.0 * 2 = 15.',
          'Mixed expression trap (Lec 6): 6 / 4 + 3.9 → first 6 / 4 = 1 (both int!), then 1 + 3.9 = 4.9 (NOT 5.4!). Similarly 5.4 * 2 - 13.6 + 18 / 2 = 6.2.',
          'Modulo (%) gives the remainder after integer division: 10 % 3 = 1, 10 % 2 = 0. NEVER use % with double/float!',
        ],
        keyPointsAr: [
          'int / int ← يحذف الكسر دائمًا! مثلاً 7 / 2 = 3 وليس 3.5، و 6 / 4 = 1، وقسمة الصغير على الكبير 2 / 3 = 0.',
          'لو أحد الطرفين عشري (double): 7.0 / 2 = 3.5 يحتفظ بالكسر، و 15 / 2.0 * 2 = 15.',
          'فخ مشهور في الامتحان: 6 / 4 + 3.9 ← تُحسب 6/4 أولًا = 1، ثم 1 + 3.9 = 4.9 (وليس 5.4!). وكذلك 5.4 * 2 - 13.6 + 18 / 2 = 6.2.',
          'باقي القسمة % يعمل مع int فقط: 10 % 3 = 1، 10 % 2 = 0 (يعرفك هل الرقم زوجي أم فردي).',
        ],
      },
      {
        number: '4.2',
        titleEn: 'Order of Precedence & Compound Assignment',
        titleAr: 'ترتيب الأولويات والعوامل المركّبة',
        summaryEn: 'C++ evaluates expressions strictly by precedence, NOT simply left-to-right.',
        summaryAr: 'لغة C++ لا تنفّذ الحسابات عشوائيًا من اليسار لليمين، بل حسب جدول الأولويات.',
        keyPointsEn: [
          '1st: Parentheses ( ) — innermost first.',
          '2nd: Unary ++, --, !, unary -.',
          '3rd: Multiplication *, Division /, Modulo % (left-to-right).',
          '4th: Addition +, Subtraction - (left-to-right).',
          'Compound assignments: `x += 5` means `x = x + 5`; `x *= 3` means `x = x * 3`. RHS Precedence Trap (Lab 06 C3): `x *= y + 1` evaluates the ENTIRE right-hand side first → `x = x * (y + 1)` (with x=10, y=3 → 40, NOT 31!).',
        ],
        keyPointsAr: [
          '1. الأقواس ( ) أولًا من الداخل للخارج.',
          '2. المعاملات الأحادية ++, --, !, السالب.',
          '3. الضرب * والقسمة / وباقي القسمة % (من اليسار لليمين).',
          '4. الجمع + والطرح - (من اليسار لليمين).',
          'الاختصارات المركّبة: `x += 5` تعني `x = x + 5`. فخ الأولوية (لاب 06 C3): في `x *= y + 1` يُحسب الطرف الأيمن بالكامل أولًا أي `x = x * (y + 1)` (عند x=10 و y=3 تعطي 40 وليس 31!).',
        ],
      },
      {
        number: '4.3',
        titleEn: 'Prefix (++x / --x) vs Postfix (x++ / x--)',
        titleAr: 'الفرق الدقيق بين Prefix (++x / --x) و Postfix (x++ / x--)',
        summaryEn: 'Increment (++ adds 1) and Decrement (-- subtracts 1) return DIFFERENT values depending on prefix vs postfix!',
        summaryAr: 'الزيادة (++ تضيف 1) والإنقاص (-- تطرح 1) تُرجع قيمة مختلفة في نفس السطر حسب مكان العلامة (قبل أم بعد)!',
        codeSnippet: `int x = 5;
int a = ++x; // Prefix: increment FIRST (x=6), THEN assign -> a = 6
int y = 5;
int b = y--; // Postfix: assign OLD value FIRST (b=5), THEN decrement -> y = 4`,
        keyPointsEn: [
          'Prefix (`++x`, `--x`): Change FIRST, then use the NEW value.',
          'Postfix (`x++`, `x--`): Use the OLD value FIRST, then change.',
          'When standing alone as a statement (`x++;` or `x--;`), both simply add/subtract 1.',
          'Anti-pattern Warning (Lec 7 / Lab 07): NEVER write `i = i++;` (undefined/buggy) — simply write `i++;`!',
        ],
        keyPointsAr: [
          'Prefix (`++x` أو `--x`): عدّل القيمة أولًا ثم استخدم القيمة الجديدة.',
          'Postfix (`x++` أو `x--`): استخدم القيمة القديمة أولًا ثم عدّلها.',
          'لو كانت لوحدها في سطر (`x++;` أو `x--;`) فالتأثير واحد.',
          'تحذير مهم (محاضرة 7 ولاب 7): لا تكتب أبدًا `i = i++;` — اكتب ببساطة `i++;`!',
        ],
      },
    ],
    rules: [
      {
        id: 'r4-ops',
        syntax: '()  →  *  /  %  →  +  -  →  =  +=  -=  *=  /=  %=',
        titleEn: 'Arithmetic Precedence Ladder',
        titleAr: 'سُلّم أولويات العمليات الحسابية',
        sectionRef: '4.2',
        summaryEn: 'Higher priority operators execute before lower ones; ties break left-to-right.',
        summaryAr: 'العمليات الأعلى أولوية تُنفّذ أولًا؛ وعند التساوي نبدأ من اليسار لليمين.',
        symbols: [
          { symbol: '/', meaningEn: 'Integer division if both int; decimal otherwise', meaningAr: 'قسمة صحيحة إذا كان الطرفان int، وعشرية غير ذلك', example: '7/2=3, 7.0/2=3.5' },
          { symbol: '%', meaningEn: 'Remainder (integers only!)', meaningAr: 'باقي القسمة (للأعداد الصحيحة فقط)', example: '17 % 5 = 2' },
          { symbol: '++x / --x', meaningEn: 'Prefix: change first, then use new value', meaningAr: 'يعدّل أولًا (+1 أو -1) ثم يُستخدم', example: 'x=5 → --x gives 4' },
          { symbol: 'x++ / x--', meaningEn: 'Postfix: use old value, then change', meaningAr: 'يُستخدم أولًا ثم يعدّل القيمة', example: 'x=5 → x-- gives 5, x=4' },
          { symbol: '*=', meaningEn: 'Compound op evaluates entire RHS first!', meaningAr: 'يحسب الطرف الأيمن كاملًا أولًا!', example: 'x *= y + 1 ≡ x = x * (y + 1)' },
        ],
      },
    ],
    starters: [
      {
        id: 's4-div',
        titleEn: 'Integer Division & Precedence Lab',
        titleAr: 'مختبر القسمة الصحيحة والأولويات',
        descEn: 'Compare 7/2 vs 7.0/2 and watch 6/4 + 3.9 evaluate to 4.9!',
        descAr: 'قارن بين 7/2 و 7.0/2 وشاهد لماذا 6/4 + 3.9 تساوي 4.9!',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "7 / 2 = " << 7 / 2 << endl;
    cout << "7.0 / 2 = " << 7.0 / 2 << endl;
    cout << "6 / 4 + 3.9 = " << 6 / 4 + 3.9 << endl;
    cout << "17 % 5 = " << 17 % 5 << endl;
    cout << "3 + 4 * 2 = " << 3 + 4 * 2 << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 6 + Rev G.1',
      },
      {
        id: 's4-inc',
        titleEn: 'Prefix/Postfix (++/--) & Compound RHS Trace',
        titleAr: 'تتبع ++ / -- وفخ الأولوية في x *= y + 1',
        descEn: 'Use Step mode to watch ++x, y--, and x *= y + 1 (Lab 06 Task C3) change line by line.',
        descAr: 'استخدم زر Step لمتابعة ++x و y-- وفخ x *= y + 1 (لاب 06) سطرًا بسطر.',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 5;
    int a = x--;
    int b = --y;
    cout << "a=" << a << " b=" << b << " x=" << x << " y=" << y << endl;

    int p = 10, q = 3;
    p *= q + 1;   // Evaluates q + 1 = 4 FIRST -> 10 * 4 = 40!
    cout << "After p *= q + 1: p=" << p << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 6 + Lab 06 C3',
      },
      {
        id: 's4-time',
        titleEn: 'Minutes → Hours & Minutes (Lab 06)',
        titleAr: 'تحويل الدقائق إلى ساعات ودقائق (لاب 06)',
        descEn: 'Official Lab 06 Program 5 using integer division / 60 and modulo % 60.',
        descAr: 'البرنامج الخامس من لاب 06 باستخدام / 60 و % 60. جرّب 135!',
        code: `#include <iostream>
using namespace std;

int main() {
    int minutes;
    cin >> minutes;
    int hours = minutes / 60;
    int rem = minutes % 60;
    cout << hours << " h " << rem << " min" << endl;
    return 0;
}`,
        defaultStdin: '135',
        sourceLabel: 'Lab 06 Program 5',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-4-1',
        titleEn: 'Fix Integer Division in Average',
        titleAr: 'إصلاح القسمة الصحيحة في حساب المتوسط',
        promptEn: 'Fix the bug so the average of 5 and 2 prints exactly: 3.5',
        promptAr: 'أصلح الخطأ ليطبع متوسط 5 و 2 بالضبط: 3.5',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 2;
    double avg = (a + b) / 2;
    cout << avg << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 2;
    double avg = (a + b) / 2.0;
    cout << avg << endl;
    return 0;
}`,
        hintEn: '(a + b) / 2 divides two ints! Change 2 to 2.0.',
        hintAr: '(a + b) / 2 يقسم رقمين int! غيّر 2 إلى 2.0.',
        testCases: [{ stdin: '', expectedOutput: '3.5' }],
        sourceLabel: 'Lec 6',
      },
      {
        id: 'dbg-4-2',
        titleEn: 'Modulo on double Error',
        titleAr: 'خطأ استخدام % مع double',
        promptEn: 'Fix the variable type so 17 % 5 prints: 2',
        promptAr: 'أصلح نوع المتغير ليطبع باقي قسمة 17 على 5: 2',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    double a = 17;
    int b = 5;
    cout << a % b << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a = 17;
    int b = 5;
    cout << a % b << endl;
    return 0;
}`,
        hintEn: 'Operator % only accepts integers — change `double a` to `int a`.',
        hintAr: 'العامل % يعمل مع int فقط — غيّر double a إلى int a.',
        testCases: [{ stdin: '', expectedOutput: '2' }],
        sourceLabel: 'Lec 6',
      },
    ],
    outputChallenges: [
      {
        id: 'out-4-1',
        titleEn: 'Parentheses, Multiply & Modulo Precedence (Lab 06)',
        titleAr: 'أولوية الأقواس والضرب وباقي القسمة (لاب 06)',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << (3 + 4) * 2 - 10 % 3;
    return 0;
}`,
        stdin: '',
        expectedOutput: '13',
        explanationEn: '(3 + 4) = 7 → 7 * 2 = 14; 10 % 3 = 1; 14 - 1 = 13.',
        explanationAr: 'الأقواس أولًا: (3 + 4) = 7 ثم 7 × 2 = 14، وباقي القسمة 10 % 3 = 1 ← الناتج 14 − 1 = 13.',
        sourceLabel: 'Lab 06 Task B2',
      },
      {
        id: 'out-4-2',
        titleEn: 'Small-by-Large Int Division vs Double Promotion (Lec 6)',
        titleAr: 'قسمة الصغير على الكبير مقابل الترقية لـ double (محاضرة 6)',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << 2 / 3 << " " << 15 / 2.0 * 2;
    return 0;
}`,
        stdin: '',
        expectedOutput: '0 15',
        explanationEn: '2 / 3 truncates to 0 (both int!). 15 / 2.0 = 7.5 (double), then 7.5 * 2 = 15.',
        explanationAr: '2 / 3 تعطي 0 (قسمة int على int!). بينما 15 / 2.0 = 7.5 ثم 7.5 × 2 = 15.',
        sourceLabel: 'Lec 6 / Lab 06',
      },
      {
        id: 'out-4-3',
        titleEn: 'Arithmetic & Compound Assignment Trace',
        titleAr: 'تتبع العمليات الحسابية والعوامل المركبة',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 4;
    x = x + y;
    y = x / 4;
    x += 2;
    cout << x << " " << y;
    return 0;
}`,
        stdin: '',
        expectedOutput: '16 3',
        explanationEn: 'x=10+4=14 → y=14/4=3 (int truncation!) → x=14+2=16.',
        explanationAr: 'x تصبح 14 ← y = 14/4 = 3 (حذف الكسر) ← x += 2 تصبح 16.',
        sourceLabel: 'Practice Trace',
      },
      {
        id: 'out-4-4',
        titleEn: 'Postfix then Prefix',
        titleAr: 'Postfix ثم Prefix',
        code: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int p = n++;
    int q = ++n;
    cout << p << " " << q << " " << n;
    return 0;
}`,
        stdin: '',
        expectedOutput: '4 6 6',
        explanationEn: 'p=n++ takes 4 (n becomes 5). q=++n increments n to 6 and assigns 6.',
        explanationAr: 'p=n++ تأخذ 4 ثم تصبح n=5. بعدها q=++n تزيد n إلى 6 وتضع 6 في q.',
        sourceLabel: 'Lec 6',
      },
      {
        id: 'out-4-5',
        titleEn: 'Decrement (--x / x--) & Increment Mix (Lab 06)',
        titleAr: 'الإنقاص (--x / x--) مع الزيادة (لاب 06)',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 5;
    int r1 = x-- + y;
    int r2 = x++ - --y;
    cout << r1 << " " << r2;
    return 0;
}`,
        stdin: '',
        expectedOutput: '15 5',
        explanationEn: 'r1 = 10 + 5 = 15 (x becomes 9). Then --y makes y=4 and x++ uses 9 (x becomes 10), so r2 = 9 - 4 = 5.',
        explanationAr: 'r1 = 10 + 5 = 15 (وتصبح x=9). ثم --y تجعل y=4 و x++ تستخدم 9 ← r2 = 9 − 4 = 5.',
        sourceLabel: 'Lec 7 / Lab 06',
      },
      {
        id: 'out-4-6',
        titleEn: 'Compound Assignment RHS Precedence Trap (Lab 06 C3)',
        titleAr: 'فخ أولوية الطرف الأيمن في x *= y + 1 (لاب 06)',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 3;
    x *= y + 1;
    cout << x;
    return 0;
}`,
        stdin: '',
        expectedOutput: '40',
        explanationEn: 'x *= y + 1 means x = x * (y + 1) = 10 * 4 = 40 — NOT 10 * 3 + 1 = 31!',
        explanationAr: 'x *= y + 1 تعني x = x * (y + 1) = 10 × 4 = 40 وليس 31!',
        sourceLabel: 'Lab 06 Task C3',
      },
    ],
    workedExamples: [
      {
        id: 'ex-4-1',
        titleEn: 'Evaluating Complex Expression Step-by-Step',
        titleAr: 'حل تعبير حسابي بالأولويات خطوة بخطوة',
        sectionRef: '4.2',
        givenEn: 'Evaluate: 15 % 4 + 7 / 2 * 3',
        givenAr: 'احسب: 15 % 4 + 7 / 2 * 3',
        requiredEn: 'Find the exact integer result.',
        requiredAr: 'أوجد الناتج الصحيح الدقيق.',
        formulaOrCode: '15 % 4 + (7 / 2) * 3',
        steps: [
          { labelEn: 'Step 1', labelAr: 'الخطوة 1', content: '15 % 4 = 3 (since 15 = 3×4 + 3).' },
          { labelEn: 'Step 2', labelAr: 'الخطوة 2', content: '7 / 2 = 3 (integer division left-to-right before *).' },
          { labelEn: 'Step 3', labelAr: 'الخطوة 3', content: '3 * 3 = 9.' },
          { labelEn: 'Step 4', labelAr: 'الخطوة 4', content: '3 + 9 = 12.' },
        ],
        answerEn: '12',
        answerAr: '12',
      },
    ],
    misconceptions: [
      {
        mythEn: 'x = 7 / 2; stores 3.5 if x is a double.',
        mythAr: 'لو عرّفت double x = 7 / 2; هتطلع 3.5.',
        factEn: 'NO! The RHS (7 / 2) evaluates BEFORE assignment — both are int, so 7 / 2 = 3, then x stores 3.0!',
        factAr: 'لأ! الطرف الأيمن (7/2) يُحسب قبل التخزين — كلاهما int، فالناتج 3 ثم يُخزن كـ 3.0!',
        example: 'Fix: double x = 7.0 / 2;',
      },
    ],
    checklist: [
      { id: 'c4-1', textEn: 'Predict int/int vs double/int results accurately', textAr: 'أتوقع ناتج القسمة الصحيحة والعشرية بدقة' },
      { id: 'c4-2', textEn: 'Apply (), * / %, + - precedence in exact order', textAr: 'أطبّق ترتيب الأولويات بدون أخطاء' },
      { id: 'c4-3', textEn: 'Trace ++x vs x++ and +=, -=, *=', textAr: 'أتتبع ++x و x++ والعوامل المركبة' },
    ],
    quiz: [
      {
        id: 'q4-1', chapterId: 4, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet G.1',
        questionEn: 'What is the output printed by this C++ program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int a = 3, b = 4;
    cout << a + b * 2;
    return 0;
}`,
        optionsEn: ['14', '11', '10', '9'],
        optionsAr: ['14', '11', '10', '9'],
        correctIndex: 1,
        explanationEn: 'b * 2 = 8 first, then 3 + 8 = 11.',
        explanationAr: 'الضرب أولًا: 4 × 2 = 8، ثم 3 + 8 = 11.',
      },
      {
        id: 'q4-2', chapterId: 4, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'What value is printed by this C++ program?',
        questionAr: 'ما القيمة التي يطبعها برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    double z = 6 / 4 + 3.9;
    cout << z;
    return 0;
}`,
        optionsEn: ['5.4', '4.9', '4', '5'],
        optionsAr: ['5.4', '4.9', '4', '5'],
        correctIndex: 1,
        explanationEn: '6 / 4 is integer division (= 1), then 1 + 3.9 = 4.9.',
        explanationAr: '6 / 4 تعطي 1 (حذف الكسر)، ثم 1 + 3.9 = 4.9.',
      },
      {
        id: 'q4-3', chapterId: 4, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'Which operator is ONLY valid on integers (not double/float)?',
        questionAr: 'أي عامل يُستخدم مع الأعداد الصحيحة int فقط؟',
        optionsEn: ['/', '*', '%', '+'],
        optionsAr: ['/', '*', '%', '+'],
        correctIndex: 2,
        explanationEn: 'Modulo (%) only works on integer types.',
        explanationAr: 'باقي القسمة (%) يعمل مع الأعداد الصحيحة فقط.',
      },
      {
        id: 'q4-4', chapterId: 4, track: 'cpp', sourceTag: 'midterm-exam', sourceLabel: 'Midterm Exam 2.C', excludeFromMidtermMock: true,
        questionEn: 'What is the output printed when the following C++ program is executed?',
        questionAr: 'ما هو الناتج (Output) الذي يطبعه برنامج C++ التالي عند تنفيذه؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int y = 4;
    x = x + 6;
    y = x / y;
    cout << "x = " << x << ", y = " << y;
    return 0;
}`,
        optionsEn: ['x = 16, y = 4', 'x = 10, y = 4', 'x = 16, y = 2', 'x = 4, y = 16'],
        optionsAr: ['x = 16, y = 4', 'x = 10, y = 4', 'x = 16, y = 2', 'x = 4, y = 16'],
        correctIndex: 0,
        explanationEn: 'x = 10 + 6 = 16, then y = 16 / 4 = 4 → prints "x = 16, y = 4".',
        explanationAr: 'تصبح x = 10 + 6 = 16، ثم y = 16 / 4 = 4 ← يطبع "x = 16, y = 4".',
      },
      {
        id: 'q4-5', chapterId: 4, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 6 PDF',
        questionEn: 'What is the output printed by the following C++ program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 5;
    int y = x++;
    cout << y << " " << x;
    return 0;
}`,
        optionsEn: ['6 6', '5 6', '5 5', '6 5'],
        optionsAr: ['6 6', '5 6', '5 5', '6 5'],
        correctIndex: 1,
        explanationEn: 'Postfix x++ returns the OLD value (5) for y, then increments x to 6.',
        explanationAr: 'Postfix تعيد القيمة القديمة (5) لـ y ثم تزيد x إلى 6.',
      },
      {
        id: 'q4-6', chapterId: 4, track: 'cpp', sourceTag: 'midterm-exam', sourceLabel: 'Midterm Exam 2.C', excludeFromMidtermMock: true,
        questionEn: 'What is the output printed when the following C++ program is executed?',
        questionAr: 'ما هو الناتج (Output) الذي يطبعه برنامج C++ التالي عند تنفيذه؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int side = 7;
    int area = side * side;
    cout << "Area = " << area << endl;
    return 0;
}`,
        optionsEn: ['Area = 14', 'Area = 49', 'Area = 28', '7 * 7'],
        optionsAr: ['Area = 14', 'Area = 49', 'Area = 28', '7 * 7'],
        correctIndex: 1,
        explanationEn: 'side = 7, so area = 7 * 7 = 49 → prints "Area = 49".',
        explanationAr: 'side = 7، إذن area = 7 * 7 = 49 ← يطبع "Area = 49".',
      },
      {
        id: 'q4-7', chapterId: 4, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 06 (W8)',
        questionEn: 'What is the output printed by this C++ program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    cout << 17 / 5 + 17 % 5;
    return 0;
}`,
        optionsEn: ['5', '5.4', '6', '3'],
        optionsAr: ['5', '5.4', '6', '3'],
        correctIndex: 0,
        explanationEn: '17 / 5 = 3 (integer division) and 17 % 5 = 2 (remainder). 3 + 2 = 5.',
        explanationAr: '17 / 5 = 3 (قسمة صحيحة) و 17 % 5 = 2 (باقي القسمة). المجموع 3 + 2 = 5.',
      },
      {
        id: 'q4-8', chapterId: 4, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 06 (W8)',
        questionEn: 'What is the output printed by this precedence expression?',
        questionAr: 'ما هو ناتج تطبيق أولويات العمليات الحسابية في الكود التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    cout << 3 * 7 - 6 + 2 * 5 / 4 + 6;
    return 0;
}`,
        optionsEn: ['21', '23', '24', '19'],
        optionsAr: ['21', '23', '24', '19'],
        correctIndex: 1,
        explanationEn: '3*7 = 21; 2*5 = 10 → 10/4 = 2 (int division); then 21 - 6 + 2 + 6 = 23.',
        explanationAr: '3×7=21 و 2×5=10 ثم 10/4=2 (قسمة صحيحة) ← 21 − 6 + 2 + 6 = 23.',
      },
      {
        id: 'q4-9', chapterId: 4, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lec 7 / Lab 06',
        questionEn: 'What is printed by the following decrement trace?',
        questionAr: 'ما هو الناتج الذي يطبعه كود الإنقاص (--x و x--) التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10, y = 5;
    int a = x--;
    int b = --y;
    cout << a << " " << b << " " << x;
    return 0;
}`,
        optionsEn: ['9 4 9', '10 4 9', '10 5 9', '9 5 10'],
        optionsAr: ['9 4 9', '10 4 9', '10 5 9', '9 5 10'],
        correctIndex: 1,
        explanationEn: 'a = x-- takes old x (10), then x becomes 9. b = --y decrements y to 4 first, then assigns 4 → prints 10 4 9.',
        explanationAr: 'a = x-- تأخذ 10 أولًا ثم تنقص x إلى 9؛ و b = --y تنقص y إلى 4 أولًا ثم تخزنها ← الناتج 10 4 9.',
      },
      {
        id: 'q4-10', chapterId: 4, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 06 Task C3',
        questionEn: 'What is printed by the following compound assignment program?',
        questionAr: 'ما هو الناتج الذي يطبعه كود العامل المركب التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 6, y = 4;
    x *= y + 2;
    cout << x;
    return 0;
}`,
        optionsEn: ['26', '36', '24', '12'],
        optionsAr: ['26', '36', '24', '12'],
        correctIndex: 1,
        explanationEn: 'The entire RHS evaluates first: x *= y + 2 ≡ x = x * (y + 2) = 6 * 6 = 36 (NOT 6 * 4 + 2 = 26!).',
        explanationAr: 'يُحسب الطرف الأيمن بالكامل أولًا: x = x * (y + 2) = 6 × 6 = 36 (وليس 6 × 4 + 2 = 26!).',
      },
    ],
  },
];
