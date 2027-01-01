import type { ModuleSection } from '../../types/course';

/**
 * Visual PDF-slide-style bilingual Study Notes for Track 1 · C++ Modules 5, 6, and 7.
 * Preserves 100% of official CAI115 Lec 5 (p. 33), Lec 7 (Parts 4–5), Lec 8 (ALL 11 sections
 * + Nine Corrections), Lec 9 (ALL 8 slides), and Labs 07, 08, 09 with zero dense text walls.
 */

export const CPP5_SECTIONS: ModuleSection[] = [
  {
    number: '5.1',
    titleEn: 'Relational & Logical Operators + Short-Circuit Evaluation',
    titleAr: 'معاملات المقارنة والمنطق والتقييم المختصر (`Short-Circuit`)',
    sourceRef: 'Lec 7 (Part 4) · Lab 07',
    summaryEn:
      'Every C++ condition evaluates to `true` (`1`) or `false` (`0`) using **6 Relational Operators** (`==`, `!=`, `<`, `<=`, `>`, `>=`) and **3 Logical Operators** (`!`, `&&`, `||`).',
    summaryAr:
      'كل شرط في C++ نتيجته `true` (`1`) أو `false` (`0`)، ويُبنى بـ **6 معاملات مقارنة** (`==`, `!=`, `<`, `<=`, `>`, `>=`) و**3 معاملات منطقية** (`!`, `&&`, `||`).',
    cardGrids: [
      {
        titleEn: '3 Golden Rules for Writing Bug-Free Conditions',
        titleAr: '3 قواعد ذهبية لكتابة الشروط بدون أخطاء',
        columns: 3,
        cards: [
          {
            badge: 'TRAP #1',
            color: 'rose',
            titleEn: '`=` Assigns · `==` Compares!',
            titleAr: '`=` للإسناد · `==` للمقارنة!',
            bodyEn: '`if (x = 5)` sets `x` to `5` (always `true`!). Always write **`if (x == 5)`**!',
            bodyAr: '`if (x = 5)` تغيّر `x` إلى `5` وتكون `true` دائمًا! اكتب **`if (x == 5)`**!',
          },
          {
            badge: 'TRAP #2',
            color: 'amber',
            titleEn: 'Never Chain `10 <= x <= 20`',
            titleAr: 'ممنوع `10 <= x <= 20`',
            bodyEn: 'C++ evaluates `(10 <= x)` as `0`/`1`, which is ALWAYS `<= 20`! Write **`x >= 10 && x <= 20`**.',
            bodyAr: 'C++ تحسب `(10 <= x)` كـ `0`/`1` فتظل `<= 20` دائمًا! الصواب **`x >= 10 && x <= 20`**.',
          },
          {
            badge: 'SMART',
            color: 'emerald',
            titleEn: 'Short-Circuit (`&&` / `||`)',
            titleAr: 'التقييم المختصر (`Short-Circuit`)',
            bodyEn: 'In `A && B`, if `A` is `false`, `B` is **skipped** (safe guard: `den != 0 && num / den > 2`)! In `A || B`, if `A` is `true`, `B` is skipped.',
            bodyAr: 'في `A && B` لو `A` خاطئة يُتخطى `B` فورًا (مفيد لـ `den != 0 && num / den > 2`)، وفي `A || B` لو `A` صحيحة يُتخطى `B`.',
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Relational & Logical Operators + Official Lec 7 Evaluations',
        captionAr: 'معاملات المقارنة والمنطق وأمثلة التقييم الرسمية (المحاضرة 7)',
        headersEn: ['Operator / Expression', 'Meaning / Evaluation', 'Result'],
        headersAr: ['المعامل / التعبير', 'المعنى / التحليل', 'النتيجة'],
        monoCols: [0, 2],
        rowsEn: [
          ['==   !=', 'Equal to / Not equal to (`6 == 6` → `true`, `6 != 6` → `false`)', 'true / false'],
          ['<  <=  >  >=', 'Comparisons (`8 < 15` → `true`, `2.5 > 5.8` → `false`, `\'A\' < \'B\'` → `true`)', 'ASCII for char'],
          ['!  &&  ||', 'NOT (flips), AND (both true), OR (at least one true)', 'Logical'],
          ['!(6 <= 7)', '`6 <= 7` is `true` → `!true`', 'false'],
          ['(14 >= 5) && (\'A\' < \'B\')', '`true && true`', 'true'],
          ['(24 >= 35) && (\'A\' < \'B\')', '`false && true`', 'false'],
          ['(24 >= 35) || (\'A\' < \'B\')', '`false || true`', 'true'],
        ],
        rowsAr: [
          ['==   !=', 'يساوي / لا يساوي (`6 == 6` ← `true`، `6 != 6` ← `false`)', 'true / false'],
          ['<  <=  >  >=', 'المقارنات (`8 < 15` ← `true`، `2.5 > 5.8` ← `false`، `\'A\' < \'B\'` ← `true`)', 'ASCII للحروف'],
          ['!  &&  ||', 'نفي (`!`)، و (`&&` كلاهما)، أو (`||` أحدهما على الأقل)', 'منطقية'],
          ['!(6 <= 7)', '`6 <= 7` هي `true` ← `!true`', 'false'],
          ['(14 >= 5) && (\'A\' < \'B\')', '`true && true`', 'true'],
          ['(24 >= 35) && (\'A\' < \'B\')', '`false && true`', 'false'],
          ['(24 >= 35) || (\'A\' < \'B\')', '`false || true`', 'true'],
        ],
      },
    ],
    keyPointsEn: [
      'Precedence: **`!`** → Arithmetic → Relational → **`&&`** → **`||`**.',
      'In C++, **`0` = `false`** and **ANY non-zero number** (`1`, `-5`, `42`) = **`true`**!',
    ],
    keyPointsAr: [
      'الأولوية: **`!`** ← الحساب ← المقارنات ← **`&&`** ← **`||`**.',
      'في C++: **`0` = `false`** وأي رقم غير صفري (`1`, `-5`, `42`) = **`true`**!',
    ],
  },
  {
    number: '5.2',
    titleEn: 'Selection Structures: if, if-else, else if Ladder, Nested if & Traps',
    titleAr: 'جُمل الاختيار: `if` و `if-else` وسلسلة `else if` والفخاخ',
    sourceRef: 'Lec 5 (p. 33) · Lec 7 (Part 4) · Lab 07',
    summaryEn:
      'Choose execution branches cleanly using `if`, `if-else`, `else if` ladders (runs ONLY the first true branch), nested `if`, or ternary `?:`—and NEVER put a stray `;` after `if (cond)`!',
    summaryAr:
      'تتيح جُمل الاختيار تفرّع المسار عبر `if` أو `if-else` أو سلسلة `else if` (تنفّذ أول شرط يتحقق فقط) أو المعامل الثلاثي `?:` — وإياك وضع `;` بعد شرط `if`!',
    cardGrids: [
      {
        titleEn: 'The 4 Selection Patterns & 2 Classic Exam Traps (Lec 7 Part 4)',
        titleAr: 'أنماط الاختيار الأربعة وأخطر فخّين في الامتحان',
        columns: 2,
        cards: [
          {
            badge: '1 · Single / 2-Way',
            color: 'cyan',
            titleEn: '`if` & `if-else` + `{ }` Blocks',
            titleAr: '`if` و `if-else` والأقواس `{ }`',
            bodyEn: 'Without `{ }`, `if`/`else` controls **ONLY the single next statement**. Wrap multi-line branches in `{ }`!',
            bodyAr: 'بدون `{ }` تتحكم `if`/`else` في **سطر واحد فقط** بعدها؛ استخدم `{ }` لأي فرع من عدة سطور.',
            code: `if (x < y) a = x * 2; // Lec 5 p.33`,
          },
          {
            badge: '2 · Multi-Way',
            color: 'indigo',
            titleEn: '`else if` Ladder & Ternary `?:`',
            titleAr: 'سلسلة `else if` والمعامل الثلاثي `?:`',
            bodyEn: '`else if` stops at the **first true branch** (separate `if`s would test all!). Ternary: `int m = (a > b) ? a : b;`.',
            bodyAr: 'سلسلة `else if` تقف عند **أول فرع يتحقق** (عكس `if` المنفصلة!). الثلاثي: `int m = (a > b) ? a : b;`.',
          },
          {
            badge: 'TRAP · Dangling else',
            color: 'amber',
            titleEn: 'Dangling `else` Rule',
            titleAr: 'قاعدة الـ `else` المتدلية',
            bodyEn: 'Without braces `{ }`, every `else` pairs with the **nearest unmatched `if`** above it (indentation is ignored!).',
            bodyAr: 'بدون `{ }` ترتبط كل `else` بـ **أقرب `if` غير مرتبطة فوقها** بغض النظر عن المسافات البادئة!',
          },
          {
            badge: 'TRAP · Stray ;',
            color: 'rose',
            titleEn: 'Stray Semicolon After `if (cond);`',
            titleAr: 'فخ الفاصلة المنقوطة بعد `if (cond);`',
            bodyEn: '`char g=\'F\'; if (score >= 60); g=\'P\';` with `score=40` sets **`g = \'P\'`** because `;` ends the `if` early!',
            bodyAr: 'مع `score = 40`: جملة `if (score >= 60); g=\'P\';` تُنهي الشرط عند `;` وتنفّذ `g = \'P\'` **دائمًا**!',
          },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Example 1: Overtime Wages (> 40 hrs at 1.5×)',
        titleAr: 'مثال المحاضرة 7 الأول: حساب الأجر مع الوقت الإضافي (1.5× فوق 40 ساعة)',
        code: `#include <iostream>
using namespace std;

int main() {
    double hours, rate, wages;
    cin >> hours >> rate;
    if (hours > 40.0)
        wages = 40.0 * rate + 1.5 * rate * (hours - 40.0);
    else
        wages = hours * rate;
    cout << "Wages = " << wages << endl;
    return 0;
}`,
        stdin: '50 10',
        sampleOutput: `Wages = 550`,
        noteEn: '`40 * 10 + 1.5 * 10 * (50 - 40) = 400 + 150 = 550`.',
        noteAr: 'أول 40 ساعة = `400` + 10 ساعات إضافية × `15` = `150` ← المجموع `550`.',
      },
      {
        titleEn: 'Official Lec 7 Example 2: Letter Grade `else if` Ladder',
        titleAr: 'مثال المحاضرة 7 الثاني: التقدير الحرفي بسلسلة `else if`',
        code: `#include <iostream>
using namespace std;

int main() {
    int score;
    cin >> score;
    if (score >= 90)
        cout << "Grade: A" << endl;
    else if (score >= 80)
        cout << "Grade: B" << endl;
    else if (score >= 70)
        cout << "Grade: C" << endl;
    else if (score >= 60)
        cout << "Grade: D" << endl;
    else
        cout << "Grade: F" << endl;
    return 0;
}`,
        stdin: '85',
        sampleOutput: `Grade: B`,
        noteEn: 'Stops at `score >= 80` (`B`) and skips `>= 70`, `>= 60`, and `else`!',
        noteAr: 'يقف عند `score >= 80` (`B`) ويتخطى باقي الفروع تمامًا!',
      },
    ],
    keyPointsEn: [
      'NEVER write `;` immediately after `if (condition)` — silent logic bug!',
      'Always use `{ }` for multi-statement `if` / `else` branches to prevent dangling-`else` bugs.',
    ],
    keyPointsAr: [
      'إياك ووضع `;` مباشرة بعد `if (condition)` — خطأ منطقي صامت!',
      'استخدم `{ }` دائمًا مع الفروع المتعددة لمنع أخطاء الـ `Dangling else`.',
    ],
  },
  {
    number: '5.3',
    titleEn: 'The switch Statement, break;, Fall-Through & Range Trick',
    titleAr: 'جملة `switch` و `break;` والسقوط التلقائي (`Fall-Through`) وخدعة المدى',
    sourceRef: 'Lec 7 (Part 4) · Lab 07',
    summaryEn:
      '`switch` matches exact constant values of **`int` or `char` ONLY** (never `double` or `string`). Missing `break;` causes **Fall-Through**, and `switch (marks / 10)` turns score ranges into exact cases!',
    summaryAr:
      'تطابق `switch` قيمًا ثابتة لمتغير من نوع **`int` أو `char` فقط** (ممنوع `double` و `string`). نسيان `break;` يسبب **Fall-Through**، وخدعة `switch (marks / 10)` تحوّل نطاق الدرجات إلى حالات دقيقة!',
    comparisons: [
      {
        captionEn: '`if / else if` vs `switch / case` (When to Pick Each)',
        captionAr: 'مقارنة `if / else if` ضد `switch / case`',
        left: {
          badge: 'FLEXIBLE',
          accent: 'cyan',
          titleEn: '`if / else if / else`',
          titleAr: '`if / else if / else`',
          pointsEn: [
            'Supports **ANY type** (`int`, `double`, `char`, `bool`, `string`).',
            'Supports ranges (`x >= 80`) and compound logic (`&&`, `||`).',
            'Exits automatically after the matching branch.',
          ],
          pointsAr: [
            'يدعم **كل الأنواع** (`int`, `double`, `char`, `bool`, `string`).',
            'يدعم النطاقات (`x >= 80`) والشروط المركّبة (`&&`, `||`).',
            'يخرج تلقائيًا بعد تنفيذ الفرع المتحقق.',
          ],
        },
        right: {
          badge: 'EXACT MATCH',
          accent: 'indigo',
          titleEn: '`switch / case / default`',
          titleAr: '`switch / case / default`',
          pointsEn: [
            '**ONLY `int` or `char`** (compile error on `double` / `string`!).',
            'Matches exact constant values (`case 8:`, `case \'B\':`).',
            'Needs **`break;`** — otherwise **Falls Through** to next `case`!',
          ],
          pointsAr: [
            '**`int` أو `char` فقط** (يرفض `double` و `string`!).',
            'تطابق تام مع ثوابت فقط (`case 8:`, `case \'B\':`).',
            'يتطلب **`break;`** وإلا يحدث **Fall-Through** للحالات التالية!',
          ],
        },
      },
    ],
    cardGrids: [
      {
        titleEn: 'Two Essential `switch` Concepts Tested Every Semester (Lec 7)',
        titleAr: 'فكرتان أساسيتان في `switch` تتكرران في كل امتحان',
        columns: 2,
        cards: [
          {
            badge: 'FALL-THROUGH',
            color: 'amber',
            titleEn: 'Without `break;` (Lec 7 Checkpoint)',
            titleAr: 'السقوط التلقائي بدون `break;`',
            bodyEn: 'For `\'C\'` in `A, B, C, D, F, default` with NO `break;`, execution prints `C`, `D`, `F`, AND `default` (**4 lines**)! Intentional grouping (`case \'A\': case \'a\':`) handles case-sensitivity.',
            bodyAr: 'بدون `break;` عند `\'C\'` يطبع `C` و `D` و `F` و `default` (**4 أسطر**)! ويُستخدم عمدًا لدمج الحروف مثل `case \'A\': case \'a\':`.',
          },
          {
            badge: 'RANGE TRICK',
            color: 'emerald',
            titleEn: '`switch (marks / 10)`',
            titleAr: 'خدعة المدى `switch (marks / 10)`',
            bodyEn: 'Integer division maps `90–99 → 9`, `80–89 → 8`, `70–79 → 7`, `60–69 → 6` (group `case 10: case 9:` for `A`).',
            bodyAr: 'القسمة الصحيحة تحوّل `80–89` إلى `case 8:` و `70–79` إلى `case 7:` وندمج `case 10: case 9:` لـ `A`!',
          },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Range Trick: `switch (marks / 10)`',
        titleAr: 'مثال المحاضرة 7: `switch (marks / 10)`',
        code: `#include <iostream>
using namespace std;

int main() {
    int marks;
    cin >> marks;
    switch (marks / 10) {
        case 10:
        case 9:
            cout << "A" << endl;
            break;
        case 8:
            cout << "B" << endl;
            break;
        case 7:
            cout << "C" << endl;
            break;
        case 6:
            cout << "D" << endl;
            break;
        default:
            cout << "F" << endl;
    }
    return 0;
}`,
        stdin: '85',
        sampleOutput: `B`,
        noteEn: '`85 / 10 = 8` → jumps to `case 8:`, prints `B`, exits at `break;`.',
        noteAr: '`85 / 10 = 8` ← يقفز إلى `case 8:` ويطبع `B` ويخرج عند `break;`.',
      },
    ],
    keyPointsEn: [
      '`switch` expression MUST be `int` or `char` (NEVER `double` or `string`).',
      '`char` cases are case-sensitive (`\'B\' ≠ \'b\'`); group `case \'B\': case \'b\':` when needed.',
    ],
    keyPointsAr: [
      'تعبير `switch` يجب أن يكون `int` أو `char` فقط (ممنوع `double` أو `string`).',
      'حالات `char` حساسة لحالة الحرف (`\'B\' ≠ \'b\'`)؛ ادمجهما عند الحاجة.',
    ],
  },
];

export const CPP6_SECTIONS: ModuleSection[] = [
  {
    number: '6.1',
    titleEn: 'The Three C++ Loops: while, do-while & for',
    titleAr: 'الحلقات التكرارية الثلاث: `while` و `do-while` و `for`',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      'Pick the right loop by test timing: **`while`** tests first (0+ runs), **`do-while`** tests last (**1+ runs guaranteed**, ends with `;`), and **`for`** packs `init; cond; update` cleanly for known counts.',
    summaryAr:
      'اختر الحلقة المناسبة حسب وقت الفحص: **`while`** تفحص أولًا (`0+` مرة)، **`do-while`** تفحص أخيرًا (**مرة واحدة على الأقل مضمونة** وتنتهي بـ `;`)، و**`for`** مثالية للعدادات المعروفة.',
    cardGrids: [
      {
        titleEn: 'The 3 Loops at a Glance (Matching Lec 7 Part 5 & Lab 08)',
        titleAr: 'الحلقات الثلاث في نظرة سريعة (المحاضرة 7 و Lab 08)',
        columns: 3,
        cards: [
          {
            badge: 'PRE-TEST · 0+',
            color: 'cyan',
            titleEn: '`while` Loop',
            titleAr: 'حلقة `while`',
            bulletsEn: [
              'Tests **before** entering body (may run **0 times**).',
              'Best for **sentinel** (`-1`) or unknown-count loops.',
              'NO `;` after `while (cond)`!',
            ],
            bulletsAr: [
              'تفحص **قبل** الجسم (قد تعمل **0 مرة**).',
              'مثالية للقيمة الحارسة (`Sentinel` مثل `-1`) أو عدد غير معروف.',
              'ممنوع `;` بعد `while (cond)`!',
            ],
            code: `while (cond) {\n    body;\n}`,
          },
          {
            badge: 'POST-TEST · 1+ ★',
            color: 'amber',
            titleEn: '`do-while` Loop',
            titleAr: 'حلقة `do-while`',
            bulletsEn: [
              'Tests **after** body — **ALWAYS runs ≥ 1 time**!',
              'Best for **menus** & **input validation**.',
              'Trailing `;` after `while (cond);` is **MANDATORY**!',
            ],
            bulletsAr: [
              'تفحص **بعد** الجسم — **تعمل مرة واحدة على الأقل دائمًا**!',
              'مثالية للقوائم والتحقق من صحة الإدخال.',
              'الفاصلة المنقوطة `;` في نهايتها **إلزامية**!',
            ],
            code: `do {\n    body;\n} while (cond);`,
          },
          {
            badge: 'COUNTER · 0+',
            color: 'emerald',
            titleEn: '`for` Loop',
            titleAr: 'حلقة `for`',
            bulletsEn: [
              'Pre-test with built-in `init; cond; update`.',
              'Best for **known iteration counts**.',
              'Supports multi-var: `for (int i=0, j=3; i<j; i++, j--)`.',
            ],
            bulletsAr: [
              'فحص قبلي يجمع `init; cond; update` في سطر واحد.',
              'مثالية عندما يكون **عدد التكرارات معروفًا**.',
              'تدعم تعدد المتغيرات: `for (int i=0, j=3; i<j; i++, j--)`.',
            ],
            code: `for (int i=0; i<10; i++) {\n    body;\n}`,
          },
        ],
      },
    ],
    flows: [
      {
        titleEn: 'Exact 4-Step Execution Order of `for (init; cond; update)`',
        titleAr: 'ترتيب تنفيذ `for (init; cond; update)` في 4 خطوات دقيقة',
        nodes: [
          { badge: '01 (Once)', color: 'cyan', titleEn: 'Init', titleAr: 'التهيئة (`init`)', subEn: 'Runs **ONCE** at start (`int i = 1`).', subAr: 'تُنفذ **مرة واحدة فقط** في البداية.' },
          { badge: '02 (Check)', color: 'amber', titleEn: 'Condition', titleAr: 'فحص الشرط', subEn: 'If `false` → exit loop immediately!', subAr: 'لو `false` ← اخرج فورًا!' },
          { badge: '03 (Run)', color: 'emerald', titleEn: 'Loop Body', titleAr: 'جسم الحلقة', subEn: 'Executes all statements in `{ }`.', subAr: 'تنفيذ كل الأوامر داخل `{ }`.' },
          { badge: '04 (Repeat)', color: 'indigo', titleEn: 'Update → Step 2', titleAr: 'التحديث ← خطوة 2', subEn: 'Updates counter (`i++`), loops back to Check.', subAr: 'يحدّث العداد (`i++`) ويعود للفحص.' },
        ],
        footerNoteEn: 'Lec 7 Checkpoint: `for (int i = 1; i <= 20; i = i + 2)` runs for `1, 3, 5, ..., 19` = exactly **`10` times**!',
        footerNoteAr: 'اختبار محاضرة 7: `for (int i = 1; i <= 20; i = i + 2)` تطبع الفردي `1..19` = بالضبط **`10` مرات**!',
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Demo: `while` vs `do-while` Starting at `i = 11` (`i <= 10`)',
        titleAr: 'مثال المحاضرة 7 الرسمي: `while` ضد `do-while` عند `i = 11`',
        code: `#include <iostream>
using namespace std;

int main() {
    int i = 11;
    cout << "while output:";
    while (i <= 10) {
        cout << " " << i;
        i++;
    }
    cout << endl;

    int j = 11;
    cout << "do-while output:";
    do {
        cout << " " << j;
        j++;
    } while (j <= 10);
    cout << endl;
    return 0;
}`,
        sampleOutput: `while output:\ndo-while output: 11`,
        noteEn: 'Both start with `11 <= 10` (`false`), yet ONLY `do-while` runs once and prints `11`!',
        noteAr: 'الشرط خاطئ من البداية (`11 <= 10`)، ومع ذلك `do-while` فقط تعمل مرة وتطبع `11`!',
      },
    ],
    keyPointsEn: [
      'Never forget the trailing `;` on **`do { ... } while (cond);`**!',
      'Three loop control styles: **Counter-Controlled**, **Sentinel-Controlled**, and **Flag/Validation**.',
    ],
    keyPointsAr: [
      'لا تنسَ الفاصلة المنقوطة الإلزامية في نهاية **`do { ... } while (cond);`**!',
      'أنماط التحكم الثلاثة: عدّاد معروف (`Counter`)، قيمة توقف (`Sentinel`)، وعلم/تحقق (`Flag`).',
    ],
  },
  {
    number: '6.2',
    titleEn: 'Loop Control (break vs continue) & Infinite Loop Traps',
    titleAr: 'التحكم في الحلقات (`break;` ضد `continue;`) وفخاخ الحلقات اللانهائية',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      '`break;` **exits the loop completely**, whereas `continue;` **skips only the rest of the current iteration** and moves straight to the next one.',
    summaryAr:
      'الأمر `break;` **يخرج من الحلقة بالكامل فورًا**، بينما `continue;` **يتخطى باقي التكرار الحالي فقط** وينتقل للتكرار التالي.',
    comparisons: [
      {
        captionEn: '`break;` vs `continue;` Inside Loops',
        captionAr: 'الفرق الدقيق بين `break;` و `continue;`',
        left: {
          badge: 'EXIT LOOP',
          accent: 'rose',
          titleEn: '`break;`',
          titleAr: 'الأمر `break;`',
          pointsEn: [
            '**Terminates** the innermost enclosing loop immediately.',
            'Execution resumes at the first line **after** the loop.',
            'In nested loops, exits **ONLY the inner loop**.',
          ],
          pointsAr: [
            '**يوقف** أقرب حلقة محيطة به ويخرج منها فورًا.',
            'يستكمل التنفيذ من أول سطر **بعد** الحلقة.',
            'في الحلقات المتداخلة، يخرج من **الحلقة الداخلية فقط**.',
          ],
        },
        right: {
          badge: 'SKIP TURN',
          accent: 'cyan',
          titleEn: '`continue;`',
          titleAr: 'الأمر `continue;`',
          pointsEn: [
            'Skips remaining lines of **this iteration only**.',
            'In `for`: jumps to **`update` (`i++`)** → safe!',
            'In `while`: jumps straight to **condition** → update counter BEFORE `continue;` or it loops forever!',
          ],
          pointsAr: [
            'يتخطى باقي سطور **التكرار الحالي فقط**.',
            'في `for`: يقفز لخطوة **التحديث (`i++`)** ← آمن!',
            'في `while`: يقفز مباشرة **للشرط** ← حدّث العداد قبل `continue;` وإلا دخلت في حلقة لا نهائية!',
          ],
        },
      },
    ],
    cardGrids: [
      {
        titleEn: 'The 4 Most Common Infinite Loop Bugs to Avoid',
        titleAr: 'أشهر 4 أخطاء تسبب حلقة لا نهائية (`Infinite Loop`)',
        columns: 2,
        cards: [
          { badge: 'Bug 1', color: 'rose', titleEn: 'Missing Counter Update', titleAr: 'نسيان تحديث العداد', bodyEn: 'Forgetting `i++;` inside a `while (i < 5)` loop.', bodyAr: 'نسيان `i++;` داخل جسم حلقة `while (i < 5)`.' },
          { badge: 'Bug 2', color: 'amber', titleEn: '`continue;` Before `i++` in `while`', titleAr: '`continue;` قبل `i++` في `while`', bodyEn: '`continue;` skips `i++`, freezing `i` at the exact same value forever!', bodyAr: 'يتخطى `continue;` سطر `i++` فتظل `i` ثابتة للأبد!' },
          { badge: 'Bug 3', color: 'indigo', titleEn: 'Stray Semicolon `while (i < 5);`', titleAr: 'الفاصلة المنقوطة الشاردة `while (i < 5);`', bodyEn: 'Turns the loop into an empty infinite body that never reaches `{ i++; }`!', bodyAr: 'تجعل الحلقة فارغة تدور حول نفسها للأبد دون الوصول إلى `{ i++; }`!' },
          { badge: 'Bug 4', color: 'violet', titleEn: 'Writing `i = i++;`', titleAr: 'كتابة `i = i++;`', bodyEn: 'Undefined behavior (Lec 7 Watch-out); always write `i++;` instead!', bodyAr: 'سلوك غير معرّف (تحذير محاضرة 7)؛ اكتب `i++;` فقط!' },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Side-by-Side Live Demo: `continue;` vs `break;`',
        titleAr: 'مقارنة عملية: `continue;` ضد `break;`',
        code: `#include <iostream>
using namespace std;

int main() {
    cout << "continue (skip 3):";
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue;
        cout << " " << i;
    }
    cout << endl << "break (stop at 3):";
    for (int i = 1; i <= 5; i++) {
        if (i == 3) break;
        cout << " " << i;
    }
    cout << endl;
    return 0;
}`,
        sampleOutput: `continue (skip 3): 1 2 4 5\nbreak (stop at 3): 1 2`,
      },
    ],
    keyPointsEn: [
      '`break;` exits the loop completely; `continue;` skips only the current iteration.',
      'In `while` loops, ALWAYS increment the counter BEFORE `continue;`.',
    ],
    keyPointsAr: [
      '`break;` يُنهي الحلقة تمامًا؛ `continue;` يتخطى التكرار الحالي فقط.',
      'داخل `while`، حدّث العداد دائمًا **قبل** `continue;`.',
    ],
  },
  {
    number: '6.3',
    titleEn: 'Classic Loop Applications & Converting for ↔ while ↔ do-while',
    titleAr: 'تطبيقات الحلقات الكلاسيكية (المتوسط والمضروب) والتحويل بين الحلقات',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      'Master the two essential accumulator patterns: **Sum / Average** (`sum = 0`, divide by `6.0`!) and **Product / Factorial** (`fact = 1`, NEVER `0`!), plus converting cleanly between `for` and `while`.',
    summaryAr:
      'أتقن نمطي التجميع الأساسيين: **المجموع والمتوسط** (`sum = 0` والقسمة على `6.0`!) و**المضروب** (`fact = 1` وليس `0`!)، بالإضافة لتحويل `for` إلى `while` بسهولة.',
    comparisons: [
      {
        captionEn: 'The Golden Accumulator Initialization Rule',
        captionAr: 'القاعدة الذهبية لتهيئة المتغير المجمّع (`Accumulator`)',
        left: {
          badge: 'INIT = 0',
          accent: 'cyan',
          titleEn: 'Sum & Average Accumulator',
          titleAr: 'مجمّع الجمع والمتوسط',
          pointsEn: [
            'Initialize **`int sum = 0;`** (additive identity: `0 + x = x`).',
            'Divide by **`6.0`** (NOT `6`!) so `487 / 6.0 = 81.1667` instead of truncated `81`!',
          ],
          pointsAr: [
            'ابدأ بـ **`int sum = 0;`** (المحايد الجمعي).',
            'اقسم على **`6.0`** (وليس `6`!) حتى لا تُحذف الكسور (`487 / 6 = 81`)!',
          ],
        },
        right: {
          badge: 'INIT = 1',
          accent: 'emerald',
          titleEn: 'Product & Factorial (`n!`)',
          titleAr: 'مجمّع الضرب والمضروب (`n!`)',
          pointsEn: [
            'Initialize **`int fact = 1;`** (multiplicative identity: `1 * x = x`).',
            'Starting at `0` traps the product at `0` forever! `5! = 5×4×3×2×1 = 120`.',
          ],
          pointsAr: [
            'ابدأ بـ **`int fact = 1;`** (المحايد الضربي).',
            'البداية بصفر تجعل الناتج صفرًا للأبد! ومضروب `5! = 120`.',
          ],
        },
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Examples: Average of 6 Students & Factorial `5! = 120`',
        titleAr: 'أمثلة المحاضرة 7 الرسمية: متوسط 6 طلاب ومضروب `5! = 120`',
        code: `#include <iostream>
using namespace std;

int main() {
    int sum = 0, g;
    for (int i = 1; i <= 6; i++) {
        cin >> g;
        sum += g;
    }
    double avg = sum / 6.0;
    cout << "Sum = " << sum << ", Avg = " << avg << endl;

    int n = 5, fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    cout << "5! = " << fact << endl;
    return 0;
}`,
        stdin: '80 85 90 75 82 78',
        sampleOutput: `Sum = 490, Avg = 81.6667\n5! = 120`,
      },
    ],
    keyPointsEn: [
      'Sum starts at **`0`**; Product/Factorial starts at **`1`**.',
      'To rewrite `for (init; cond; update) { body }` as `while`: put `init;` before `while (cond)` and `update;` at the end of `{ body }`.',
    ],
    keyPointsAr: [
      'مجمّع الجمع يبدأ بـ **`0`**؛ ومجمّع الضرب والمضروب يبدأ بـ **`1`**.',
      'لتحويل `for` إلى `while`: ضع `init;` قبل `while (cond)` وضع `update;` في آخر جسم الحلقة.',
    ],
  },
  {
    number: '6.4',
    titleEn: 'Nested Loops & 2D Star / Number Patterns',
    titleAr: 'الحلقات المتداخلة (`Nested Loops`) ورسم الأنماط',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      'In nested loops, the **Outer Loop picks the Row** and the **Inner Loop prints every Column** in that row—completing ALL its turns for EVERY single step of the outer loop!',
    summaryAr:
      'في الحلقات المتداخلة، **الحلقة الخارجية تختار الصف (`Row`)** و**الحلقة الداخلية تطبع الأعمدة (`Columns`)** كاملةً مع كل خطوة واحدة للحلقة الخارجية!',
    comparisons: [
      {
        captionEn: 'How to Read Any Nested Pattern Loop Instantly',
        captionAr: 'كيف تقرأ أي حلقة أنماط في ثوانٍ؟',
        left: {
          badge: 'OUTER (i)',
          accent: 'indigo',
          titleEn: 'Outer Loop = Rows',
          titleAr: 'الحلقة الخارجية = الصفوف',
          pointsEn: [
            'Controls total number of lines (`for (int i = 1; i <= 4; i++)` → 4 rows).',
            'Always place `cout << endl;` **AFTER** the inner loop ends!',
          ],
          pointsAr: [
            'تحدد عدد الأسطر (`i = 1..4` ← 4 صفوف).',
            'ضع `cout << endl;` دائمًا **بعد** انتهاء الحلقة الداخلية للنزول لسطر جديد!',
          ],
        },
        right: {
          badge: 'INNER (j)',
          accent: 'emerald',
          titleEn: 'Inner Loop = Columns',
          titleAr: 'الحلقة الداخلية = الأعمدة',
          pointsEn: [
            'Fixed bound (`j <= 5`) → **Rectangle** (`rows × cols` stars).',
            'Bound `j <= i` → **Triangle** (`1 + 2 + ... + N = N(N+1)/2` stars)!',
          ],
          pointsAr: [
            'حد ثابت (`j <= 5`) ← **مستطيل** (`صفوف × أعمدة`).',
            'حد معتمد على `i` (`j <= i`) ← **مثلث** (`1 + 2 + ... + N = N(N+1)/2` نجمة)!',
          ],
        },
      },
    ],
    tables: [
      {
        captionEn: 'Trace of Official Lec 7 Right-Angled Star Triangle (`rows = 4`)',
        captionAr: 'تتبع مثلث النجوم الرسمي من محاضرة 7 (`rows = 4`)',
        headersEn: ['Outer `i` (Row)', 'Inner `j` (`1 .. i`)', 'Printed Line'],
        headersAr: ['الصف `i`', 'الأعمدة `j` (`1 .. i`)', 'الناتج في السطر'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['i = 1', 'j = 1', '*'],
          ['i = 2', 'j = 1, 2', '**'],
          ['i = 3', 'j = 1, 2, 3', '***'],
          ['i = 4', 'j = 1, 2, 3, 4', '****'],
        ],
        rowsAr: [
          ['i = 1', 'j = 1', '*'],
          ['i = 2', 'j = 1, 2', '**'],
          ['i = 3', 'j = 1, 2, 3', '***'],
          ['i = 4', 'j = 1, 2, 3, 4', '****'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 & Lab 08 Star Triangle Pattern',
        titleAr: 'مثال المحاضرة 7 و Lab 08: مثلث النجوم',
        code: `#include <iostream>
using namespace std;

int main() {
    int rows = 4;
    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
        sampleOutput: `*\n**\n***\n****`,
      },
    ],
    keyPointsEn: [
      'Always use **distinct counter names** (`i` outer, `j` inner) so the inner loop never corrupts `i`.',
      'Rectangle iterations = `outer × inner`; Triangle `1..N` iterations = `N * (N + 1) / 2`.',
    ],
    keyPointsAr: [
      'استخدم **اسمين مختلفين** للعدادين (`i` و `j`) حتى لا تفسد الحلقة الداخلية عداد الخارجية.',
      'إجمالي التكرارات في المستطيل `outer × inner` وفي المثلث `N * (N + 1) / 2`.',
    ],
  },
];

export const CPP7_SECTIONS: ModuleSection[] = [
  {
    number: '7.1',
    titleEn: 'What Functions Are, Reuse vs Copy-Paste & 5-Part Anatomy',
    titleAr: 'ما هي الدوال (`Functions`)؟ إعادة الاستخدام والأجزاء الـ 5 للدالة',
    sourceRef: 'Lec 8 (§§ 1–4) · Lab 09',
    summaryEn:
      'A **function** is a named, reusable block of statements performing one clear task. Define it **once** with its 5 parts instead of copy-pasting loops, and pass arguments **by position**.',
    summaryAr:
      '**الدالة (`Function`)** كتلة مسمّاة وقابلة لإعادة الاستخدام تؤدي مهمة واحدة واضحة. عرّفها **مرة واحدة** بأجزائها الخمسة بدل نسخ الكود، ومرّر القيم بالترتيب.',
    cardGrids: [
      {
        titleEn: 'Why Functions? The 3 Core Benefits (Official Lec 8, §§ 1–2)',
        titleAr: 'لماذا نستخدم الدوال؟ الفوائد الثلاث الأساسية (المحاضرة 8 §§1–2)',
        columns: 3,
        cards: [
          { badge: '01', color: 'cyan', titleEn: 'Conceptual Organization', titleAr: 'تنظيم واضح', bodyEn: 'Each function does one clear job, so `main()` reads like a clean outline.', bodyAr: 'كل دالة تؤدي وظيفة واحدة باسم واضح فتصبح `main()` سهلة الفهم.' },
          { badge: '02', color: 'indigo', titleEn: 'Structured Programming', titleAr: 'برمجة مهيكلة', bodyEn: 'Small building blocks can be written, tested, and debugged one at a time.', bodyAr: 'يمكن كتابة واختبار وتصليح كل وحدة صغيرة على حدة.' },
          { badge: '03', color: 'emerald', titleEn: 'Smaller, DRY Programs', titleAr: 'لا تكرار للكود', bodyEn: 'Write `raiseToPower` once, call it for `3^4`, `6^5`, `12^10` — fix bugs in ONE place!', bodyAr: 'اكتب الدالة مرة واستدعها عشرات المرات، وأي تعديل يتم في مكان واحد فقط!' },
        ],
      },
    ],
    comparisons: [
      {
        captionEn: 'Words to Keep Straight: Parameter vs Argument (Lec 8 §§ 3–4)',
        captionAr: 'مصطلحان مهمان جدًا: المعامل (`Parameter`) ضد القيمة المُمرّرة (`Argument`)',
        left: {
          badge: 'IN DEFINITION',
          accent: 'indigo',
          titleEn: 'Parameter (Formal)',
          titleAr: 'المعامل الشكلي (`Parameter`)',
          pointsEn: [
            'The variable written inside the function header (`int base, int exponent`).',
            'Header + body together = **Function Definition**.',
          ],
          pointsAr: [
            'المتغير المكتوب في رأس الدالة (`int base, int exponent`).',
            'رأس الدالة + الجسم معًا = **تعريف الدالة (`Definition`)**.',
          ],
        },
        right: {
          badge: 'IN CALL',
          accent: 'emerald',
          titleEn: 'Argument (Actual)',
          titleAr: 'القيمة المُمرّرة (`Argument`)',
          pointsEn: [
            'The actual value passed at invocation (`raiseToPower(3, 4)`).',
            '**Order matters!** `raiseToPower(2, 3) = 8`, whereas `raiseToPower(3, 2) = 9`!',
          ],
          pointsAr: [
            'القيمة الفعلية وقت الاستدعاء (`raiseToPower(3, 4)`).',
            '**الترتيب حاسم!** `raiseToPower(2, 3) = 8` بينما `raiseToPower(3, 2) = 9`!',
          ],
        },
      },
    ],
    tables: [
      {
        captionEn: 'The 5 Parts of a C++ Function Definition (Official Lec 8, §3)',
        captionAr: 'الأجزاء الخمسة لتعريف أي دالة في C++ (المحاضرة 8 — §3)',
        headersEn: ['Part', 'Example', 'Purpose'],
        headersAr: ['الجزء', 'المثال', 'الوظيفة'],
        monoCols: [1],
        rowsEn: [
          ['1. Return Type', 'int', 'Type returned to caller (or `void` for none).'],
          ['2. Name', 'raiseToPower', 'Identifier used to invoke the function.'],
          ['3. Parameters', '(int base, int exponent)', 'Input variables filled by position (or `()`).'],
          ['4. Body', '{ ... }', 'Statements doing the work inside `{ }`.'],
          ['5. Return', 'return result;', 'Sends value back and exits function immediately.'],
        ],
        rowsAr: [
          ['1. نوع الإرجاع', 'int', 'نوع القيمة المُرجعة (أو `void` بدون قيمة).'],
          ['2. الاسم', 'raiseToPower', 'المعرّف المُستخدم لاستدعاء الدالة.'],
          ['3. المعاملات', '(int base, int exponent)', 'متغيرات تستقبل القيم بالترتيب (أو فارغة `()`).'],
          ['4. الجسم', '{ ... }', 'الأوامر داخل `{ }` التي تنفّذ المهمة.'],
          ['5. الإرجاع', 'return result;', 'يُعيد الناتج وينهي الدالة فورًا.'],
        ],
      },
    ],
    flows: [
      {
        titleEn: 'What Happens Step-by-Step When Calling `raiseToPower(3, 4)` (Lec 8 §4)',
        titleAr: 'ماذا يحدث خطوة بخطوة عند استدعاء `raiseToPower(3, 4)` (المحاضرة 8 §4)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: '`main()` Pauses', titleAr: 'توقف `main()`', subEn: 'Reaches `raiseToPower(3, 4)`.', subAr: 'تصل للاستدعاء وتنتظر.' },
          { badge: '02', color: 'indigo', titleEn: 'Copy Args', titleAr: 'نسخ القيم', subEn: '`base = 3`, `exponent = 4`.', subAr: '`base = 3` و `exponent = 4`.' },
          { badge: '03', color: 'amber', titleEn: 'Run Body', titleAr: 'تنفيذ الجسم', subEn: '`result`: `1→3→9→27→81`.', subAr: '`result`: `1←3←9←27←81`.' },
          { badge: '04', color: 'emerald', titleEn: 'Return `81`', titleAr: 'إرجاع `81`', subEn: 'Replaces call; `main()` resumes.', subAr: 'تحل محل الاستدعاء وتكمل `main()`.' },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Reuse Example: `raiseToPower` & Argument Order',
        titleAr: 'مثال المحاضرة 8 الرسمي: دالة `raiseToPower` وترتيب المعاملات',
        code: `#include <iostream>
using namespace std;

int raiseToPower(int base, int exponent) {
    int result = 1;
    for (int i = 0; i < exponent; i++) {
        result = result * base;
    }
    return result;
}

int main() {
    cout << "3^4 = " << raiseToPower(3, 4) << endl;
    cout << "2^3 = " << raiseToPower(2, 3) << endl;
    cout << "3^2 = " << raiseToPower(3, 2) << endl;
    return 0;
}`,
        sampleOutput: `3^4 = 81\n2^3 = 8\n3^2 = 9`,
        noteEn: 'Lec 8 Correction #5: `12^10 = 61,917,364,224` overflows 32-bit `int` (max `2,147,483,647`), so real g++ code needs `long long` for huge powers!',
        noteAr: 'تصحيح محاضرة 8 (#5): الرقم `12^10 = 61,917,364,224` أكبر من سعة `int` القصوى (`2,147,483,647`)، لذا نستخدم `long long` للأسس الضخمة!',
      },
    ],
    keyPointsEn: [
      'A function header + body is the **Definition**; arguments copy into parameters **left-to-right by position**.',
      'Use `long long` when powers exceed `2,147,483,647` (like `12^10`).',
    ],
    keyPointsAr: [
      'الرأس + الجسم = **تعريف الدالة**، وتُطابق القيم مع المعاملات **من اليسار لليمين بالترتيب**.',
      'استخدم `long long` للقيم الضخمة مثل `12^10` لتفادي Overflow.',
    ],
  },
  {
    number: '7.2',
    titleEn: 'Return Values, void, Early return;, Argument Types & <cmath>',
    titleAr: 'القيم المُرجعة، دوال `void`، الإرجاع المبكر، فحص الأنواع، و`<cmath>`',
    sourceRef: 'Lec 8 (§§ 5–6) · Lab 09',
    summaryEn:
      'A function returns **at most ONE value** matching its return type (or none with **`void`**). Bare `return;` can exit a `void` function early, the compiler enforces argument types, and `<cmath>` provides ready math tools.',
    summaryAr:
      'الدالة تُرجع **قيمة واحدة على الأكثر** (أو لا شيء مع **`void`**). يمكن استخدام `return;` فارغة للخروج المبكر من `void`، والمترجم يفحص أنواع المعاملات بدقة، وتوفّر `<cmath>` دوالًا رياضية جاهزة.',
    cardGrids: [
      {
        titleEn: 'Return Rules & Lec 8 Slide Corrections (#1, #3, #4, #6)',
        titleAr: 'قواعد الإرجاع وتصحيحات شرائح محاضرة 8 (#1، #3، #4، #6)',
        columns: 2,
        cards: [
          {
            badge: 'RETURN & VOID',
            color: 'cyan',
            titleEn: 'Single Value vs `void`',
            titleAr: 'قيمة واحدة ضد `void`',
            bulletsEn: [
              'Return value must match return type (`int foo() { return "hi"; }` = error; string literals require `const char*` or `string` since C++11 — Corrections #3 & #4!).',
              'A `void` call stands alone (`printNumber(4);`) — NEVER inside `cout <<`!',
            ],
            bulletsAr: [
              'يجب تطابق القيمة مع نوع الإرجاع (والنصوص الثابتة منذ C++11 تحتاج `const char*` أو `string` — تصحيح #3 و #4!).',
              'استدعاء `void` يُكتب كجملة مستقلة (`printNumber(4);`) وممنوع داخل `cout <<`!',
            ],
          },
          {
            badge: 'EARLY RETURN',
            color: 'emerald',
            titleEn: 'Early `return;` & Negative Odd Fix (#6)',
            titleAr: 'الإرجاع المبكر وفحص الفردي السالب (#6)',
            bulletsEn: [
              'Execution stops immediately at the **first `return`** hit.',
              'Always test odd integers with **`num % 2 != 0`** (NOT `== 1`, because `-3 % 2 = -1` in C++!).',
            ],
            bulletsAr: [
              'تنتهي الدالة فورًا عند أول أمر `return` يتم تنفيذه.',
              'افحص العدد الفردي دائمًا بـ **`num % 2 != 0`** (وليس `== 1` لأن `-3 % 2 = -1` في C++!).',
            ],
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Argument Type Checking on `void printOnNewLine(int x)` (Official Lec 8, §6)',
        captionAr: 'فحص المترجم لأنواع القيم المُمرّرة إلى `printOnNewLine(int x)` (المحاضرة 8 §6)',
        headersEn: ['Call', 'Result', 'Why?'],
        headersAr: ['الاستدعاء', 'النتيجة', 'السبب'],
        monoCols: [0],
        rowsEn: [
          ['printOnNewLine(3);', 'Prints `3`', 'Exact `int` match.'],
          ['printOnNewLine(\'a\');', 'Prints `97`', '`char` converts to its ASCII code (`97`).'],
          ['printOnNewLine(2.7);', 'Prints `2`', '`double` truncates to `int` (`.7` dropped!).'],
          ['printOnNewLine("hello");', '**Compile Error**', 'String cannot convert to `int` (needs `const char*` / `string`).'],
        ],
        rowsAr: [
          ['printOnNewLine(3);', 'يطبع `3`', 'تطابق تام مع `int`.'],
          ['printOnNewLine(\'a\');', 'يطبع `97`', 'الحرف `char` يتحول لكود ASCII (`97`).'],
          ['printOnNewLine(2.7);', 'يطبع `2`', 'يتم اقتطاع الكسر `.7` عند التحويل لـ `int`!'],
          ['printOnNewLine("hello");', '**خطأ ترجمة**', 'النص لا يتحول إلى `int`.'],
        ],
      },
      {
        captionEn: 'Essential Predefined `<cmath>` Functions (Lab 09 — requires `#include <cmath>`)',
        captionAr: 'أهم دوال مكتبة `<cmath>` الجاهزة (Lab 09 — تتطلب `#include <cmath>`)',
        headersEn: ['Function', 'Purpose', 'Example'],
        headersAr: ['الدالة', 'الوظيفة', 'مثال'],
        monoCols: [0, 2],
        rowsEn: [
          ['sqrt(x)', 'Square root', 'sqrt(25.0) → 5'],
          ['pow(x, y)', 'Power `x^y`', 'pow(2.0, 3.0) → 8'],
          ['abs(x) / fabs(x)', 'Absolute value', 'abs(-7) → 7'],
          ['floor(x) / ceil(x)', 'Round down / Round up', 'floor(3.9) → 3 · ceil(3.1) → 4'],
          ['round(x)', 'Nearest integer', 'round(3.6) → 4'],
        ],
        rowsAr: [
          ['sqrt(x)', 'الجذر التربيعي', 'sqrt(25.0) → 5'],
          ['pow(x, y)', 'الأس `x^y`', 'pow(2.0, 3.0) → 8'],
          ['abs(x) / fabs(x)', 'القيمة المطلقة', 'abs(-7) → 7'],
          ['floor(x) / ceil(x)', 'التقريب لأسفل / لأعلى', 'floor(3.9) → 3 · ceil(3.1) → 4'],
          ['round(x)', 'أقرب عدد صحيح', 'round(3.6) → 4'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Early `return;` in `void` (`printNumberIfEven`)',
        titleAr: 'مثال المحاضرة 8: الإرجاع المبكر في `void` (`printNumberIfEven`)',
        code: `#include <iostream>
using namespace std;

void printNumberIfEven(int num) {
    if (num % 2 != 0) {
        cout << "odd number" << endl;
        return;
    }
    cout << "number is " << num << endl;
}

int main() {
    printNumberIfEven(4);
    printNumberIfEven(5);
    printNumberIfEven(-3);
    return 0;
}`,
        sampleOutput: `number is 4\nodd number\nodd number`,
        noteEn: 'Fixes both slide typo #1 (`4` prints `number is 4`) and negative odd bug #6 (`-3` prints `odd number`)!',
        noteAr: 'يعالج خطأ الشرائح المطبعي (#1) ومشكلة الأعداد السالبة الفردية (#6 عند `-3`)!',
      },
    ],
    keyPointsEn: [
      'A value-returning call IS an expression (`double r = sqrt(25.0) + 1;` → `6`).',
      'A `void` function cannot return a value, only exit early with bare `return;`.',
    ],
    keyPointsAr: [
      'الدالة التي تُرجع قيمة يمكن استخدامها داخل تعبير (`double r = sqrt(25.0) + 1;` ← `6`).',
      'دالة `void` لا تُرجع قيمة أبدًا، وتستخدم `return;` فارغة للخروج المبكر فقط.',
    ],
  },
  {
    number: '7.3',
    titleEn: 'Declaration (Prototype) vs Definition & Top-Down Compilation',
    titleAr: 'الإعلان (`Prototype`) ضد التعريف (`Definition`) والقراءة من أعلى لأسفل',
    sourceRef: 'Lec 8 (§7) · Lab 09',
    summaryEn:
      'C++ compiles **top-to-bottom**. Calling a function before the compiler has seen it triggers an error—solved either by **defining it above** OR writing a **Prototype ending with `;`** at the top!',
    summaryAr:
      'يقرأ مترجم C++ الملف **من أعلى لأسفل**. استدعاء دالة قبل أن يراها المترجم يسبب خطأ ترجمة — والحل إما **تعريفها بالأعلى** أو كتابة **إعلان مسبق (`Prototype`) ينتهي بـ `;`**!',
    comparisons: [
      {
        captionEn: 'Declaration (Prototype) vs Definition (Official Lec 8 §7 & Corrections #7–8)',
        captionAr: 'الإعلان (`Prototype`) ضد التعريف (`Definition` — المحاضرة 8 §7)',
        left: {
          badge: 'ENDS WITH ;',
          accent: 'cyan',
          titleEn: 'Declaration (Prototype)',
          titleAr: 'الإعلان المسبق (`Prototype`)',
          pointsEn: [
            'Gives return type, name & parameter **types** only; ends with **`;`**.',
            'Parameter names are **optional** (`int square(int);`).',
            'Must match definition strictly on return type & parameter count/order/types!',
          ],
          pointsAr: [
            'يذكر نوع الإرجاع والاسم و**أنواع** المعاملات فقط وينتهي بـ **`;`**.',
            'أسماء المعاملات **اختيارية** (`int square(int);`).',
            'يجب أن يطابق التعريف تمامًا في نوع الإرجاع وعدد وترتيب وأنواع المعاملات!',
          ],
          code: `int square(int); // Prototype`,
        },
        right: {
          badge: 'HAS { BODY }',
          accent: 'emerald',
          titleEn: 'Function Definition',
          titleAr: 'تعريف الدالة (`Definition`)',
          pointsEn: [
            'Header PLUS full executable `{ body }` (NO `;` after header!).',
            'A definition is ALSO a declaration if placed above its caller.',
            'Two valid fixes: **Fix 1: Reorder above** · **Fix 2: Add Prototype**.',
          ],
          pointsAr: [
            'يشمل الرأس + جسم الدالة `{ ... }` كاملًا (بدون `;` بعد الرأس!).',
            'التعريف يُغني عن الإعلان لو كُتب فوق مكان الاستدعاء.',
            'الحلان القانونيان: **إعادة الترتيب فوق `main()`** أو **وضع Prototype**.',
          ],
          code: `int square(int x) {\n    return x * x;\n}`,
        },
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Prototype Example (`square` called inside `cube`)',
        titleAr: 'مثال المحاضرة 8: استخدام الـ Prototype (`square` و `cube`)',
        code: `#include <iostream>
using namespace std;

int square(int); // Prototype above caller

int cube(int x) {
    return x * square(x);
}

int main() {
    cout << "cube(3) = " << cube(3) << endl;
    return 0;
}

int square(int x) { // Full Definition below
    return x * x;
}`,
        sampleOutput: `cube(3) = 27`,
      },
    ],
    keyPointsEn: [
      'Error `"was not declared in this scope"` → either move function above caller OR add a **Prototype**.',
      'Parameter names are optional in a prototype, but **parameter types are mandatory**!',
    ],
    keyPointsAr: [
      'خطأ `"was not declared in this scope"` ← إما انقل الدالة للأعلى أو أضف **Prototype**.',
      'أسماء المتغيرات اختيارية في الـ Prototype لكن **الأنواع إجبارية**!',
    ],
  },
  {
    number: '7.4',
    titleEn: 'Call by Value vs Call by Reference (&) & Returning Multiple Values',
    titleAr: 'التمرير بالقيمة (`Value`) ضد المرجع (`Reference &`) وإرجاع عدة قيم',
    sourceRef: 'Lec 8 (§§ 8–9) · Lec 9 (ALL 8 Slides)',
    summaryEn:
      '**Call by Value (`int x`)** hands the function an isolated **copy** (original stays untouched). **Call by Reference (`int& x`)** passes an **alias** to the caller\'s original variable—allowing direct edits (`swapValues`) and **multiple outputs** (`divideWithRem`)!',
    summaryAr:
      '**التمرير بالقيمة (`int x`)** يعطي الدالة **نسخة منفصلة** (الأصل لا يتأثر). أما **التمرير بالمرجع (`int& x`)** فيمرّر **اسمًا بديلًا (`Alias`)** لنفس المتغير الأصلي — مما يتيح تعديله (`swapValues`) وإرجاع **أكثر من قيمة**!',
    analogy: {
      titleEn: 'Photocopy vs Shared Google Doc Analogy',
      titleAr: 'تشبيه النسخة المصوّرة ضد ملف Google Doc المشترك',
      textEn:
        '**Call by Value (`int x`)** = handing out a **photocopy** (scribbles never touch your original notebook). **Call by Reference (`int& x`)** = sharing a **live Google Doc** (every edit immediately changes your original)!',
      textAr:
        '**التمرير بالقيمة (`int x`)** زي ما تدي صاحبك **ورقة مصوّرة** (شخبطته مش بتلمس أصلك). **التمرير بالمرجع (`int& x`)** زي **ملف Google Doc مشترك** (أي تعديل يعمله بيغيّر ملفك الأصلي فورًا)!',
    },
    comparisons: [
      {
        captionEn: 'Side-by-Side Comparison: Call by Value vs Call by Reference (Official Lec 9, Slide 6)',
        captionAr: 'المقارنة الرسمية: التمرير بالقيمة ضد المرجع (المحاضرة 9 — شريحة 6)',
        left: {
          badge: 'SEPARATE COPY',
          accent: 'cyan',
          titleEn: 'Call by Value',
          titleAr: 'التمرير بالقيمة (`Call by Value`)',
          pointsEn: [
            'Occupies **separate memory storage** from caller\'s variable.',
            'Changes to `x` do **NOT** affect the caller (`number` stays `10`).',
            'Can pass constants/literals like `f(5)`.',
          ],
          pointsAr: [
            'يحتل **مكانًا منفصلًا في الرام** عن متغير `main()`.',
            'تعديل `x` **لا يغيّر** المتغير الأصلي (`number` تظل `10`).',
            'يسمح بتمرير ثوابت وأرقام مثل `f(5)`.',
          ],
          code: `void changeValue(int x) {\n    x = 100; // copy only!\n}`,
        },
        right: {
          badge: 'ORIGINAL ALIAS (&)',
          accent: 'emerald',
          titleEn: 'Call by Reference',
          titleAr: 'التمرير بالمرجع (`Call by Reference`)',
          pointsEn: [
            'Ampersand `&` binds parameter to caller\'s **original memory slot**.',
            'Changes to `x` **DIRECTLY modify** the caller (`number` becomes `100`!).',
            'MUST pass a real variable (passing `f(5)` is a compile error!).',
          ],
          pointsAr: [
            'علامة `&` تربط المعامل **بنفس عنوان المتغير الأصلي** في الرام.',
            'تعديل `x` **يغيّر المتغير الأصلي فورًا** (`number` تصبح `100`!).',
            'يجب تمرير متغير فعلي (تمرير `f(5)` خطأ ترجمة!).',
          ],
          code: `void changeValue(int& x) {\n    x = 100; // updates caller!\n}`,
        },
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 9 Slides 7–8: `swapValues` & `update(int a, int& b)` → `1 30`',
        titleAr: 'أمثلة المحاضرة 9 الرسمية (شرائح 7–8): `swapValues` وتتبع `update`',
        code: `#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

void update(int a, int& b) {
    a = 20;
    b = 30;
}

int main() {
    int p = 5, q = 9;
    swapValues(p, q);
    cout << "Swapped: " << p << " " << q << endl;

    int x = 1, y = 2;
    update(x, y);
    cout << "After update: " << x << " " << y << endl;
    return 0;
}`,
        sampleOutput: `Swapped: 9 5\nAfter update: 1 30`,
        noteEn: 'In `update(x, y)`: `a` is by value (`x` stays **`1`**!) while `b` is by reference (`y` becomes **`30`**!) → **`1 30`**!',
        noteAr: 'في `update(x, y)`: المعامل `a` بالقيمة (فتظل `x = 1`) و `b` بالمرجع (فتصبح `y = 30`) ← الناتج **`1 30`**!',
      },
      {
        titleEn: 'Official Lec 8 §9: Returning 2 Outputs (`quotient` + `&remainder`)',
        titleAr: 'مثال المحاضرة 8 §9: إرجاع قيمتين (خارج القسمة + الباقي عبر `&`)',
        code: `#include <iostream>
using namespace std;

int divideWithRem(int numerator, int denominator, int& remainder) {
    remainder = numerator % denominator;
    return numerator / denominator;
}

int main() {
    int num = 14, den = 4, rem;
    int result = divideWithRem(num, den, rem);
    cout << result << "*" << den << "+" << rem << "=" << num << endl;
    return 0;
}`,
        sampleOutput: `3*4+2=14`,
        noteEn: 'Lec 8 Note #9: Always guard `denominator != 0` in production code (division by zero is undefined behavior).',
        noteAr: 'ملاحظة محاضرة 8 (#9): تحقّق دائمًا من `denominator != 0` لتجنب القسمة على صفر.',
      },
    ],
    keyPointsEn: [
      'Always hunt for `&` in function trace questions: no `&` = original unchanged; `&` = original updated!',
      'Pass extra `&` output parameters whenever a function must return **more than one value**.',
    ],
    keyPointsAr: [
      'ابحث دائمًا عن علامة `&` في أسئلة تتبع الدوال: بدون `&` لا يتغير الأصل؛ مع `&` يتغير الأصل!',
      'استخدم معاملات مرجعية (`&`) متى احتجت الدالة لإرجاع **أكثر من قيمة**.',
    ],
  },
  {
    number: '7.5',
    titleEn: 'Variable Scope, Default Parameters & Function Overloading',
    titleAr: 'نطاق المتغيرات (`Scope`)، القيم الافتراضية، وتعدد الأشكال (`Overloading`)',
    sourceRef: 'Lec 8 (§§ 10–11 & Corrections) · Lab 09',
    summaryEn:
      'Master the 3 advanced C++ function features: **Scope & Shadowing** (Local hides Global), **Default Parameters** (rightmost-only, written ONCE), and **Overloading** (same name, distinct parameter count/types—NEVER return type alone!).',
    summaryAr:
      'أتقن الخصائص الثلاث المتقدمة للدوال: **النطاق والتظليل (`Scope`)**، و**القيم الافتراضية** (أقصى اليمين فقط وتُكتب مرة واحدة)، و**التحميل الزائد (`Overloading`)** (باختلاف عدد/نوع المعاملات فقط — وممنوع الاختلاف في نوع الإرجاع وحده!).',
    cardGrids: [
      {
        titleEn: 'The 3 Advanced Function Features & Strict Compiler Rules (Lec 8 §§ 10–11)',
        titleAr: 'القواعد الصارمة للخصائص الثلاث المتقدمة (المحاضرة 8 §§10–11)',
        columns: 3,
        cards: [
          {
            badge: '1 · SCOPE',
            color: 'cyan',
            titleEn: 'Local vs Global & Shadowing',
            titleAr: 'النطاق المحلي والعام والتظليل',
            bulletsEn: [
              '**Local:** Lives ONLY inside its function or `{ }` block.',
              '**Global:** Declared outside all functions; visible everywhere.',
              '**Shadowing:** A local with the same name **hides** the global inside that function!',
            ],
            bulletsAr: [
              '**المحلي (`Local`):** يعيش داخل دالته أو بلوك `{ }` فقط.',
              '**العام (`Global`):** يُعرّف خارج كل الدوال ويُرى في كامل الملف.',
              '**التظليل (`Shadowing`):** المتغير المحلي يغطي على العام إذا تشابه الاسم!',
            ],
          },
          {
            badge: '2 · DEFAULTS',
            color: 'amber',
            titleEn: 'Default Parameters (3 Rules)',
            titleAr: 'القيم الافتراضية (3 قواعد)',
            bulletsEn: [
              '**Rightmost ONLY:** `int f(int a=1, int b);` = **ERROR**!',
              '**Left-to-right:** Cannot skip a middle argument.',
              '**Define ONCE:** Put `= 2` in prototype OR definition (repeating in both = **ERROR**!).',
            ],
            bulletsAr: [
              '**أقصى اليمين فقط:** `int f(int a=1, int b);` **خطأ ترجمة**!',
              'المطابقة من اليسار لليمين ولا يمكن تخطي معامل أوسط.',
              '**تُكتب مرة واحدة فقط:** في الـ Prototype أو التعريف (تكرارها خطأ!).',
            ],
          },
          {
            badge: '3 · OVERLOADING',
            color: 'violet',
            titleEn: 'Function Overloading (3 Rules)',
            titleAr: 'التحميل الزائد (`Overloading` — 3 قواعد)',
            bulletsEn: [
              'Must differ in **number** OR **types** of parameters.',
              '**Return type alone is ILLEGAL:** `int g(int);` + `double g(int);` = **ERROR**!',
              'Avoid ambiguous calls: `operate(5.0, 2.0)` (`double`) is ambiguous between `int` & `float` — pass `5.0f, 2.0f`!',
            ],
            bulletsAr: [
              'يجب الاختلاف في **عدد** أو **أنواع** المعاملات.',
              '**نوع الإرجاع فقط ممنوع:** `int g(int);` مع `double g(int);` **خطأ ترجمة**!',
              'تجنّب الغموض: `operate(5.0, 2.0)` غامضة بين `int` و `float` — استخدم `5.0f, 2.0f`!',
            ],
          },
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 §§ 10–11: Default Parameters & Overloaded `operate`',
        titleAr: 'أمثلة المحاضرة 8 §§10–11: القيم الافتراضية ودالة `operate` المحمّلة زائدًا',
        code: `#include <iostream>
using namespace std;

int divideDefault(int a, int b = 2) {
    return a / b;
}

int operate(int a, int b) {
    return a * b;
}

float operate(float a, float b) {
    return a / b;
}

int main() {
    cout << divideDefault(12) << " " << divideDefault(20, 4) << endl;
    int x = 5, y = 2;
    cout << operate(x, y) << endl;
    cout << operate(5.0f, 2.0f) << endl;
    return 0;
}`,
        sampleOutput: `6 5\n10\n2.5`,
        noteEn: '`divideDefault(12)` uses default `b = 2` (`6`); `operate(x, y)` runs `int` (`10`); `operate(5.0f, 2.0f)` runs `float` (`2.5`)!',
        noteAr: '`divideDefault(12)` تستخدم الافتراضي `2` (`6`)؛ `operate(x, y)` تختار `int` (`10`)؛ `operate(5.0f, 2.0f)` تختار `float` (`2.5`)!',
      },
    ],
    callout: {
      labelEn: 'Lec 8 Six-Point Final Recap',
      labelAr: 'الخلاصة الذهبية لمحاضرة 8 (6 قواعد لا تُنسى)',
      textEn:
        '1) Define once, call anywhere · 2) Declare/prototype before calling · 3) `return` sends back 1 value (`void` for none) · 4) `&` passes by reference & returns multiple outputs · 5) Defaults go on the right (written ONCE) · 6) Overloading picks by parameter count/type (NEVER return type alone).',
      textAr:
        '1) عرّف الدالة مرة واستدعها من أي مكان · 2) أعلن (`Prototype`) قبل الاستدعاء · 3) `return` تُرجع قيمة واحدة (`void` بدون قيمة) · 4) `&` للمرجع وإرجاع عدة قيم · 5) القيم الافتراضية على اليمين فقط (تُكتب مرة واحدة) · 6) الـ Overloading بالمعاملات فقط وليس بنوع الإرجاع أبدًا.',
      variant: 'tip',
    },
    keyPointsEn: [
      'Illegal default: `int f(int a = 1, int b);` · Illegal overload: `int g(int);` + `double g(int);`.',
      'Pass `5.0f` suffix to unambiguously select a `float` overload over `int`!',
    ],
    keyPointsAr: [
      'افتراضي خاطئ: `int f(int a = 1, int b);` · تحميل زائد خاطئ: `int g(int);` مع `double g(int);`.',
      'استخدم اللاحقة `f` مثل `5.0f` لاختيار نسخة `float` بدون غموض!',
    ],
  },
];
