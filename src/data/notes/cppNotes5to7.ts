import type { ModuleSection } from '../../types/course';

/**
 * Full textbook-grade bilingual Study Notes for Track 1 · C++ Modules 5, 6, and 7.
 * Preserves 100% of official CAI115 Lec 5 (p. 33), Lec 7 (Parts 4–5), Lec 8 (ALL 11 sections
 * + Nine Corrections), Lec 9 (ALL 8 slides), and Labs 07, 08, 09.
 * Every Arabic code/operator token is wrapped in backticks for strict RTL/Bidi safety.
 */

export const CPP5_SECTIONS: ModuleSection[] = [
  {
    number: '5.1',
    titleEn: 'Relational & Logical Operators + Short-Circuit Evaluation',
    titleAr: 'معاملات المقارنة والمنطق والتقييم المختصر (Short-Circuit)',
    sourceRef: 'Lec 7 (Part 4) · Lab 07',
    summaryEn:
      'Every decision in C++ evaluates a Boolean condition (`true` = `1`, `false` = `0`) built from **6 Relational Operators** (`==`, `!=`, `<`, `<=`, `>`, `>=`) combined with **3 Logical Operators** (`!`, `&&`, `||`).',
    summaryAr:
      'أي قرار في C++ يعتمد على شرط منطقي نتيجته (`true` = `1` أو `false` = `0`)، يُبنى باستخدام **6 معاملات مقارنة** (`==`, `!=`, `<`, `<=`, `>`, `>=`) و**3 معاملات منطقية** (`!`, `&&`, `||`).',
    paragraphsEn: [
      '**The #1 Condition Bug — `=` vs `==` (Lec 7):** A single `=` **assigns** a value, while double `==` **compares**! Writing `if (x = 5)` sets `x` to `5` (non-zero = `true`), so the branch ALWAYS runs even when `x` wasn\'t `5`! Always write **`if (x == 5)`**.',
      '**Character Comparisons & Compound Ranges:** Characters compare using their ASCII codes (`\'A\'` is `65`, `\'B\'` is `66`, `\'a\'` is `97`), so `\'A\' < \'B\'` is **`true`**! Also NEVER chain ranges mathematically like `10 <= x <= 20`—C++ evaluates `(10 <= x)` as `0` or `1`, which is ALWAYS `<= 20`! Always write **`x >= 10 && x <= 20`**.',
      '**Short-Circuit Evaluation:** In `A && B`, if `A` is `false`, C++ **skips evaluating `B`** because the whole `&&` is already guaranteed `false` (great for safely guarding `den != 0 && num / den > 2`!). In `A || B`, if `A` is `true`, C++ **skips `B`** because the whole `||` is already guaranteed `true`.',
    ],
    paragraphsAr: [
      '**أشهر خطأ في الشروط — `=` ضد `==` (محاضرة 7):** علامة `=` الواحدة **تُسند قيمة**، أما `==` المزدوجة **تقارن**! كتابة `if (x = 5)` تغيّر قيمة `x` إلى `5` (غير صفري = `true`) فينفّذ الشرط دائمًا بالخطأ! اكتب دائمًا **`if (x == 5)`**.',
      '**مقارنة الحروف والمدى المركّب:** الحروف تُقارن بأكواد ASCII الخاصة بها (`\'A\' = 65`, `\'B\' = 66`, `\'a\' = 97`)، لذلك `\'A\' < \'B\'` نتيجتها **`true`**! ولا تكتب أبدًا مدى رياضيًا متصلًا مثل `10 <= x <= 20` لأن C++ تحسب `(10 <= x)` أولًا كـ `0` أو `1` فتكون دائمًا `<= 20`! الصواب هو **`x >= 10 && x <= 20`**.',
      '**التقييم المختصر (`Short-Circuit`):** في `A && B` لو `A` كانت `false` لا تُقيّم C++ الطرف `B` أصلًا (مفيد لحماية القسمة على صفر: `den != 0 && num / den > 2`)، وفي `A || B` لو `A` كانت `true` تتخطى `B` فورًا.',
    ],
    tables: [
      {
        captionEn: 'Relational Operators Reference (Official Lec 7, Part 4)',
        captionAr: 'جدول معاملات المقارنة (المحاضرة 7 — القسم 4)',
        headersEn: ['Operator', 'Meaning', 'Official Example', 'Result'],
        headersAr: ['المعامل', 'المعنى', 'مثال المحاضرة', 'النتيجة'],
        monoCols: [0, 2, 3],
        rowsEn: [
          ['==', 'Equal to (NOT `=`!)', '6 == 6', 'true'],
          ['!=', 'Not equal to', '6 != 6', 'false'],
          ['<  <=', 'Less than / Less than or equal', '8 < 15', 'true'],
          ['>  >=', 'Greater than / Greater than or equal', '2.5 > 5.8', 'false'],
        ],
        rowsAr: [
          ['==', 'يساوي (انتبه: ليست `=`!)', '6 == 6', 'true'],
          ['!=', 'لا يساوي', '6 != 6', 'false'],
          ['<  <=', 'أصغر من / أصغر من أو يساوي', '8 < 15', 'true'],
          ['>  >=', 'أكبر من / أكبر من أو يساوي', '2.5 > 5.8', 'false'],
        ],
      },
      {
        captionEn: 'Logical Operators & Official Lec 7 Worked Evaluations',
        captionAr: 'المعاملات المنطقية وأمثلة التقييم الرسمية (المحاضرة 7)',
        headersEn: ['Operator / Expression', 'Rule / Step-by-Step Evaluation', 'Value'],
        headersAr: ['المعامل / التعبير', 'القاعدة / التحليل', 'القيمة'],
        monoCols: [0, 2],
        rowsEn: [
          ['! (NOT)', 'True when the operand is `false` (flips truth value).', '!true → false'],
          ['&& (AND)', 'True **only** when BOTH operands are `true`.', 'T && F → false'],
          ['|| (OR)', 'True when **at least one** operand is `true`.', 'F || T → true'],
          ['!(6 <= 7)', '`6 <= 7` is `true` → `!true`', 'false'],
          ['(14 >= 5) && (\'A\' < \'B\')', '`true && true`', 'true'],
          ['(24 >= 35) && (\'A\' < \'B\')', '`false && true`', 'false'],
          ['(24 >= 35) || (\'A\' < \'B\')', '`false || true`', 'true'],
        ],
        rowsAr: [
          ['! (NOT)', 'يكون `true` إذا كان الشرط `false` (يعكس النتيجة).', '!true → false'],
          ['&& (AND)', 'يكون `true` **فقط** إذا تحقق الشرطان معًا.', 'T && F → false'],
          ['|| (OR)', 'يكون `true` إذا تحقق **أحد الشرطين على الأقل**.', 'F || T → true'],
          ['!(6 <= 7)', '`6 <= 7` هي `true` ← `!true`', 'false'],
          ['(14 >= 5) && (\'A\' < \'B\')', '`true && true`', 'true'],
          ['(24 >= 35) && (\'A\' < \'B\')', '`false && true`', 'false'],
          ['(24 >= 35) || (\'A\' < \'B\')', '`false || true`', 'true'],
        ],
      },
    ],
    keyPointsEn: [
      'Precedence order for conditions: **`!`** (highest) → Arithmetic → Relational (`<, <=, >, >=` then `==, !=`) → **`&&`** → **`||`** (lowest).',
      'In C++, **`0` is `false`** and **ANY non-zero number** (`1`, `-5`, `42`) is treated as **`true`**!',
    ],
    keyPointsAr: [
      'أولوية تنفيذ الشروط: **`!`** (الأعلى) ← الحساب ← المقارنات ← **`&&`** ← **`||`** (الأدنى).',
      'في C++، الصفر **`0` يُعتبر `false`** وأي رقم غير صفري (`1`, `-5`, `42`) يُعتبر **`true`**!',
    ],
  },
  {
    number: '5.2',
    titleEn: 'Selection Structures: if, if-else, else if Ladder, Nested if & Traps',
    titleAr: 'جُمل الاختيار: `if` و `if-else` وسلسلة `else if` والتداخل والفخاخ',
    sourceRef: 'Lec 5 (p. 33) · Lec 7 (Part 4) · Lab 07',
    summaryEn:
      'Selection statements let a program choose different execution paths based on conditions: single-way `if`, two-way `if-else`, multi-way `else if` ladder (executes ONLY the first matching branch), Nested `if`, and the concise Ternary operator `cond ? a : b`.',
    summaryAr:
      'جُمل الاختيار تسمح للبرنامج بتغيير مسار التنفيذ حسب الشروط: `if` (مسار واحد)، `if-else` (مساران)، سلسلة `else if` (تنفّذ أول فرع يتحقق فقط)، الـ `if` المتداخلة (`Nested if`)، والمعامل الثلاثي `cond ? a : b`.',
    paragraphsEn: [
      '**Compound Blocks `{ }` & Dangling `else` Rule (Lec 7):** Without `{ }`, an `if` or `else` controls **ONLY the single next statement**! Always wrap multi-statement branches in curly braces `{ }`. In nested `if` statements without braces, C++ applies the **Dangling `else` Rule**: *every `else` pairs with the **nearest unmatched `if`** above it* (ignoring indentation!).',
      '**The Stray Semicolon Trap (Lec 7 Checkpoint!):** Look at `char grade = \'F\'; if (score >= 60); grade = \'P\';` with `score = 40`. That tiny `;` right after `(score >= 60)` ends the `if` with an **empty body**, so `grade = \'P\';` runs **UNCONDITIONALLY** and `grade` becomes **`\'P\'`** even though `score` is `40`!',
      '**Ternary Operator (`?:`):** Compact shorthand for simple `if-else` value selection: `int maxVal = (a > b) ? a : b;`.',
    ],
    paragraphsAr: [
      '**الأقواس `{ }` وقاعدة الـ `else` المتدلية (`Dangling else`):** بدون أقواس `{ }` تتحكم `if` أو `else` في **جملة واحدة فقط** بعدها! لذلك استخدم `{ }` دائمًا عند وجود أكثر من سطر. وفي حالة `if` المتداخلة بدون أقواس، ترتبط كل `else` بـ **أقرب `if` غير مرتبطة فوقها** (بغض النظر عن المسافات البادئة!).',
      '**فخ الفاصلة المنقوطة الشاردة (سؤال اختبار محاضرة 7!):** انظر إلى `char grade = \'F\'; if (score >= 60); grade = \'P\';` مع `score = 40`. الفاصلة المنقوطة `;` بعد الشرط مباشرة تُنهي جملة `if` بجسم فارغ، فيتم تنفيذ `grade = \'P\';` **في كل الأحوال** وتصبح النتيجة **`\'P\'`** رغم أن الدرجة `40`!',
      '**المعامل الثلاثي (`Ternary ?:`):** اختصار أنيق لـ `if-else` البسيطة: `int maxVal = (a > b) ? a : b;`.',
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Example 1: Wages with Overtime (> 40 hrs paid at 1.5×)',
        titleAr: 'مثال المحاضرة 7 الأول: حساب الأجر مع الوقت الإضافي (فوق 40 ساعة بـ 1.5×)',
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
        noteEn: 'For `50` hours at rate `10`: `40 * 10 + 1.5 * 10 * 10 = 400 + 150 = 550`.',
        noteAr: 'عند إدخال `50` ساعة بسعر `10`: أول 40 ساعة = `400`، و10 ساعات إضافية × `15` = `150` ← المجموع `550`.',
      },
      {
        titleEn: 'Official Lec 7 Example 2: Letter Grade with an `else if` Ladder',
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
        noteEn: 'Because it is an `else if` ladder, once `score >= 80` matches for `85`, C++ skips `>= 70`, `>= 60`, and `else` completely!',
        noteAr: 'بسبب استخدام `else if`، بمجرد تحقق `score >= 80` للدرجة `85` يتخطى البرنامج باقي الفروع تمامًا ولا يطبع `C` أو `D`!',
      },
    ],
    keyPointsEn: [
      'NEVER put `;` immediately after `if (condition)` — it breaks the `if` silently without a compile error!',
      'Using separate `if` statements instead of `else if` would print `B`, `C`, AND `D` for `score = 85`!',
    ],
    keyPointsAr: [
      'لا تضع `;` أبدًا بعد `if (condition)` مباشرة — ده خطأ منطقي صامت لا يوقفه المترجم!',
      'لو استخدمت جُمل `if` منفصلة بدل `else if` للدرجة `85` سيطبع `B` و `C` و `D` معًا!',
    ],
  },
  {
    number: '5.3',
    titleEn: 'The switch Statement, break;, Fall-Through & Range Trick',
    titleAr: 'جملة `switch` و `break;` والسقوط التلقائي (Fall-Through) وخدعة المدى',
    sourceRef: 'Lec 7 (Part 4) · Lab 07',
    summaryEn:
      'A `switch` chooses among exact constant values of an **integral expression (`int` or `char` ONLY—never `double` or `string`)**. Forgetting `break;` causes **Fall-Through**, executing every subsequent `case` until a `break;` or closing `}` is hit!',
    summaryAr:
      'جملة `switch` تختار بين قيم ثابتة محددة لتعبير من نوع **`int` أو `char` فقط (ممنوع `double` أو `string`)**. ونسيان `break;` يسبب **السقوط التلقائي (`Fall-Through`)** حيث يستمر التنفيذ في كل الـ `case` التالية حتى يقابل `break;` أو نهاية الـ `switch`!',
    paragraphsEn: [
      '**Fall-Through Behavior (Lec 7 Checkpoint!):** If `grade = \'C\'` enters a grade `switch` with **NO `break;`** statements (`case \'A\':`, `case \'B\':`, `case \'C\':`, `case \'D\':`, `case \'F\':`, `default:`), execution jumps straight to `case \'C\':` and then falls through into `case \'D\':`, `case \'F\':`, AND `default:`—printing **4 lines**! Sometimes fall-through is **intentional** (grouping cases like `case \'A\': case \'a\':` to handle both uppercase and lowercase!).',
      '**The Range Trick (`switch (marks / 10)` — Lec 7):** Since `switch` only matches exact integers, you can convert 10-point score ranges into single integers via integer division: `marks / 10` maps `90–99 → 9`, `80–89 → 8`, `70–79 → 7`, `60–69 → 6` (with `case 10: case 9:` grouped together for `A`!).',
    ],
    paragraphsAr: [
      '**السقوط التلقائي (`Fall-Through` — سؤال محاضرة 7):** لو `grade = \'C\'` دخلت `switch` **بدون `break;`** فيها حالات `A, B, C, D, F, default`، سيبدأ التنفيذ من `case \'C\':` ثم يسقط وينفّذ `D` و `F` و `default` — فيطبع **4 أسطر**! وأحيانًا نستخدم الـ Fall-Through **عن قصد** لدمج أكثر من حالة مثل `case \'A\': case \'a\':` لدعم الحرف الكبير والصغير معًا.',
      '**خدعة تحويل المدى في `switch` (`switch (marks / 10)` — محاضرة 7):** بما أن `switch` لا تقبل شروطًا مثل `>= 80`، نقسم الدرجة قسمة صحيحة على `10` فتتحول `80–89` إلى `case 8:` و `70–79` إلى `case 7:` وندمج `case 10: case 9:` لتقدير `A`!',
    ],
    tables: [
      {
        captionEn: 'When to Use `if-else` vs `switch`',
        captionAr: 'متى نستخدم `if-else` ومتى نستخدم `switch`؟',
        headersEn: ['Feature', 'if / else if / else', 'switch / case'],
        headersAr: ['وجه المقارنة', '`if / else if / else`', '`switch / case`'],
        rowsEn: [
          ['Supported Types', 'ANY type (`int`, `double`, `char`, `bool`, `string`).', '**ONLY `int` and `char`** (integral types — NO `double`, NO `string`!).'],
          ['Conditions Allowed', 'Ranges (`x >= 80`), compound logic (`&&`, `||`), inequalities.', 'Exact constant matches only (`case 1:`, `case \'A\':`).'],
          ['Branch Exit', 'Automatically exits after matching branch.', 'Requires explicit **`break;`** — otherwise **Falls Through**!'],
          ['Fallback Clause', '`else`', '`default:` (optional, runs when no `case` matches).'],
        ],
        rowsAr: [
          ['الأنواع المدعومة', 'كل الأنواع (`int`, `double`, `char`, `bool`, `string`).', '**`int` و `char` فقط** (ممنوع `double` وممنوع `string`!).'],
          ['نوع الشروط', 'نطاقات (`x >= 80`) وشروط مركّبة (`&&`, `||`) ومقارنات.', 'تطابق تام مع ثوابت فقط (`case 1:`, `case \'A\':`).'],
          ['الخروج من الفرع', 'يخرج تلقائيًا بعد انتهاء الفرع المتحقق.', 'يتطلب كتابة **`break;`** صراحةً وإلا يحدث **Fall-Through**!'],
          ['الحالة الافتراضية', '`else`', '`default:` (تعمل عندما لا تتطابق أي `case`).'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Range Trick: `switch (marks / 10)`',
        titleAr: 'مثال المحاضرة 7: خدعة المدى `switch (marks / 10)`',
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
        noteEn: '`85 / 10` evaluates to `8` (integer division), jumping straight to `case 8:`, printing `B`, and exiting at `break;`.',
        noteAr: 'القسمة الصحيحة `85 / 10` تعطي `8` فيقفز مباشرة إلى `case 8:` ويطبع `B` ثم يخرج عند `break;`.',
      },
    ],
    keyPointsEn: [
      'A `switch` expression CANNOT be `double`, `float`, or `string`—only `int` or `char`!',
      '`char` cases are **case-sensitive**: `\'B\'` does NOT match `\'b\'` unless you group `case \'B\': case \'b\':`.',
    ],
    keyPointsAr: [
      'تعبير `switch` لا يقبل `double` أو `float` أو `string` — يقبل `int` أو `char` فقط!',
      'حالات `char` حساسة لحالة الحرف: `\'B\'` لا تطابق `\'b\'` إلا لو جمعتهما `case \'B\': case \'b\':`.',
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
      'C++ provides three repetition loops: **`while`** (pre-test, may run `0` times), **`do-while`** (post-test, ALWAYS runs at least `1` time and ends with `;`), and **`for`** (compact counter loop ideal when iteration count is known).',
    summaryAr:
      'توفّر C++ ثلاث حلقات تكرار: **`while`** (تفحص الشرط قبل الدخول وقد تعمل `0` مرة)، و**`do-while`** (تفحص بعد التنفيذ فتعمل **مرة واحدة على الأقل** وتنتهي بـ `;`)، و**`for`** (الأفضل عندما يكون عدد التكرارات معروفًا).',
    paragraphsEn: [
      '**Three Classic Loop Control Styles:**\n1. **Counter-Controlled Loop:** Runs an exact known number of times (e.g., average of `6` students → ideal for `for`).\n2. **Sentinel-Controlled Loop:** Keeps reading input until a special stop value (sentinel, e.g., `-1` or `0`) is entered (ideal for `while`).\n3. **Flag-Controlled / Validation Loop:** Repeats until a Boolean flag flips or valid input is entered (menus & input validation → ideal for `do-while`).',
      '**How `for (init; cond; update)` Executes (4 Exact Steps):** (1) Run `init` **ONCE** at start → (2) Test `cond` (if `false`, exit!) → (3) Execute loop **body** → (4) Run `update`, then jump back to Step (2)! **Lec 7 Checkpoint:** How many times does `for (int i = 1; i <= 20; i = i + 2)` run? `i` takes odd values `1, 3, 5, 7, 9, 11, 13, 15, 17, 19` → exactly **`10` times**! C++ also allows **multi-variable `for` loops** separated by commas, e.g., `for (int i = 0, j = 3; i < j; i++, j--)`.',
    ],
    paragraphsAr: [
      '**أنماط التحكم الثلاثة في الحلقات:**\n1. **حلقة بعداد (`Counter-Controlled`):** عدد التكرارات معروف مسبقًا (مثل قراءة درجات `6` طلاب ← مثالية لـ `for`).\n2. **حلقة بقيمة حارسة (`Sentinel-Controlled`):** تستمر في القراءة حتى يُدخل المستخدم قيمة توقف خاصة مثل `-1` (مثالية لـ `while`).\n3. **حلقة بعلم منطقي أو تحقق من الإدخال (`Flag / Validation`):** تكرر القائمة أو الطلب حتى يدخل المستخدم قيمة صالحة (مثالية لـ `do-while`).',
      '**آلية تنفيذ `for (init; cond; update)` في 4 خطوات:** (1) تنفيذ `init` **مرة واحدة فقط** ← (2) فحص `cond` (لو `false` اخرج!) ← (3) تنفيذ **جسم الحلقة** ← (4) تنفيذ `update` ثم العودة للخطوة (2). **سؤال محاضرة 7:** كم مرة تعمل `for (int i = 1; i <= 20; i = i + 2)`؟ قيم `i` هي `1, 3, 5, ..., 19` ← بالضبط **`10` مرات**! كما تدعم C++ تعدد المتغيرات بفاصلة مثل `for (int i = 0, j = 3; i < j; i++, j--)`.',
    ],
    tables: [
      {
        captionEn: 'Master Side-by-Side Comparison: `while` vs `do-while` vs `for` (Lec 7 & Lab 08)',
        captionAr: 'المقارنة الشاملة بين الحلقات الثلاث (`while` ضد `do-while` ضد `for`)',
        headersEn: ['Feature', 'while', 'do-while', 'for'],
        headersAr: ['وجه المقارنة', '`while`', '`do-while`', '`for`'],
        rowsEn: [
          ['Syntax', '`while (cond) { body }`', '`do { body } while (cond);`', '`for (init; cond; update) { body }`'],
          ['Condition Tested', '**Before** body (Pre-test)', '**After** body (Post-test)', '**Before** body (Pre-test)'],
          ['Minimum Executions', '**0 times** (if initially false)', '**1 time** (GUARANTEED!)', '**0 times** (if initially false)'],
          ['Trailing Semicolon `;`', '**NO** (`while(c);` is a bug!)', '**REQUIRED** after `while(c);`!', '**NO** (`for(...);` is a bug!)'],
          ['Best Use Case', 'Sentinel / unknown count loops.', 'Menus & input validation (run ≥ 1).', 'Known count / counter loops.'],
        ],
        rowsAr: [
          ['الصيغة', '`while (cond) { body }`', '`do { body } while (cond);`', '`for (init; cond; update) { body }`'],
          ['موعد فحص الشرط', '**قبل** الجسم (اختبار قبلي)', '**بعد** الجسم (اختبار بعدي)', '**قبل** الجسم (اختبار قبلي)'],
          ['الحد الأدنى للتنفيذ', '**0 مرة** (لو الشرط خاطئ من البداية)', '**مرة واحدة على الأقل** (مضمون!)', '**0 مرة** (لو الشرط خاطئ من البداية)'],
          ['الفاصلة المنقوطة `;`', '**ممنوعة** (`while(c);` فخ!)', '**إلزامية** بعد `while(c);`!', '**ممنوعة** (`for(...);` فخ!)'],
          ['أفضل استخدام', 'عدد غير معروف / قيمة توقف (Sentinel).', 'القوائم والتحقق من صحة الإدخال.', 'تكرار بعدد معروف / عدّاد واضح.'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Demo: `while` vs `do-while` Starting at `i = 11` (`i <= 10`)',
        titleAr: 'مثال المحاضرة 7 الرسمي: فرق `while` ضد `do-while` عند `i = 11`',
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
        noteEn: 'Both start with `11 <= 10` (`false`), yet ONLY `do-while` runs its body once and prints `11`!',
        noteAr: 'الاثنان يبدآن بشرط خاطئ (`11 <= 10`)، لكن `do-while` فقط تنفّذ جسمها مرة واحدة وتطبع `11`!',
      },
    ],
    keyPointsEn: [
      'Remember the mandatory semicolon `;` at the end of **`do { ... } while (cond);`**!',
      'Any `for` loop can be rewritten as an equivalent `while` loop (and vice versa).',
    ],
    keyPointsAr: [
      'لا تنسَ أبدًا الفاصلة المنقوطة الإلزامية في نهاية **`do { ... } while (cond);`**!',
      'يمكن تحويل أي حلقة `for` إلى `while` مكافئة لها تمامًا (والعكس).',
    ],
  },
  {
    number: '6.2',
    titleEn: 'Loop Control (break vs continue) & Infinite Loop Traps',
    titleAr: 'التحكم في الحلقات (`break` ضد `continue`) وفخاخ الحلقات اللانهائية',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      '`break;` **terminates the entire loop immediately**, while `continue;` **skips only the remaining statements of the current iteration** and jumps directly to the next iteration check/update.',
    summaryAr:
      'الأمر `break;` **يوقف الحلقة بالكامل ويخرج منها فورًا**، أما `continue;` **فيتخطى باقي سطور التكرار الحالي فقط** وينتقل مباشرة إلى التكرار التالي.',
    paragraphsEn: [
      '**Subtle Difference Between `continue;` in `for` vs `while`:** In a `for (int i = 1; i <= 5; i++)` loop, `continue;` jumps to the **`update` step (`i++`)** before re-testing the condition, so the loop advances safely. In a `while (i <= 5)` loop, `continue;` jumps straight back to the **condition**—so if `i++` sits *below* `continue;`, `i` NEVER changes and you get an **INFINITE LOOP**!',
      '**The 4 Most Common Infinite Loop Bugs:** (1) Forgetting to update the loop counter inside `while`, (2) Putting `continue;` BEFORE `i++` in `while`, (3) Writing `i = i++;` instead of `i++;`, and (4) Putting a stray semicolon after `while (i < 5);`!',
    ],
    paragraphsAr: [
      '**فخ دقيق بين `continue;` في `for` و `while`:** في حلقة `for`، يقفز `continue;` إلى **خطوة التحديث (`i++`)** ثم يعيد الفحص، فالعداد يزيد بأمان. أما في `while`، فيقفز مباشرة إلى **الشرط** — فلو كان `i++` مكتوبًا *بعد* `continue;`، لن يتغير `i` أبدًا وستدخل في **حلقة لا نهائية (Infinite Loop)**!',
      '**أشهر 4 أسباب للحلقات اللانهائية:** (1) نسيان تحديث العداد داخل `while`، (2) وضع `continue;` قبل `i++` في `while`، (3) كتابة `i = i++;` بدل `i++;`، و(4) الفاصلة المنقوطة الشاردة `while (i < 5);`!',
    ],
    codeExamples: [
      {
        titleEn: 'Side-by-Side Demo: `break;` vs `continue;`',
        titleAr: 'مقارنة عملية: تأثير `break;` ضد `continue;`',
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
        noteEn: '`continue;` skipped ONLY `3` and kept going (`4 5`), while `break;` ended the loop completely at `3`!',
        noteAr: 'لاحظ أن `continue;` تخطّت الرقم `3` فقط وأكملت (`4 5`)، بينما `break;` أوقفت الحلقة تمامًا عند `3`!',
      },
    ],
    keyPointsEn: [
      '`break;` exits ONLY the **innermost** enclosing loop (or `switch`), NOT outer nested loops.',
      'In a `while` loop, ALWAYS update the counter BEFORE `continue;` to avoid an infinite loop.',
    ],
    keyPointsAr: [
      'الأمر `break;` يخرج من **الحلقة الداخلية الأقرب فقط** (وليس كل الحلقات المتداخلة).',
      'داخل `while`، حدّث العداد دائمًا **قبل** `continue;` لتجنب الحلقة اللانهائية.',
    ],
  },
  {
    number: '6.3',
    titleEn: 'Classic Loop Applications & Converting for ↔ while ↔ do-while',
    titleAr: 'تطبيقات الحلقات الكلاسيكية (المتوسط والمضروب) والتحويل بين الحلقات',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      'Master the two golden accumulator patterns from Lec 7 & Lab 08: **Sum/Average** (initialize `sum = 0`, divide by `6.0` NOT `6`!) and **Product/Factorial** (`5! = 120`, initialize `fact = 1` NOT `0`!).',
    summaryAr:
      'أتقن نمطي التجميع الأساسيين من محاضرة 7 و Lab 08: **المجموع والمتوسط** (ابدأ `sum = 0` واقسم على `6.0` وليس `6`!)، و**حاصل الضرب والمضروب (`5! = 120`)** (ابدأ `fact = 1` وليس `0`!).',
    paragraphsEn: [
      '**Accumulator Initialization Rule:**\n• For **Sum / Count**, start the accumulator at **`0`** (the additive identity: `0 + x = x`).\n• For **Product / Factorial (`n!`)**, start the accumulator at **`1`** (the multiplicative identity: `1 * x = x` — starting at `0` makes the product stay `0` forever!).',
      '**Official Lec 7 Average-of-6-Grades Trap:** When summing 6 integer grades (say total = `487`), writing `sum / 6` gives **`81`** (truncated integer!), whereas **`sum / 6.0`** gives the accurate `double` average **`81.1667`**!',
    ],
    paragraphsAr: [
      '**قاعدة تهيئة المتغير المجمّع (`Accumulator`):**\n• للـ **جمع أو العدّ (`sum / count`)**: نبدأ دائمًا من **`0`** (المحايد الجمعي).\n• للـ **ضرب أو المضروب (`fact / prod`)**: نبدأ دائمًا من **`1`** (المحايد الضربي — البداية بـ `0` تجعل الناتج صفرًا للأبد!).',
      '**فخ متوسط 6 درجات من محاضرة 7:** لو مجموع 6 درجات صحيحة = `487`، كتابة `sum / 6` تعطي **`81`** (تحذف الكسر!)، بينما **`sum / 6.0`** تعطي المتوسط الصحيح **`81.1667`**!',
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 7 Examples: Average of 6 Students & Factorial `5! = 120`',
        titleAr: 'أمثلة المحاضرة 7 الرسمية: متوسط 6 طلاب وحساب المضروب `5! = 120`',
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
        noteEn: 'Notice `sum = 0` for addition, `fact = 1` for multiplication, and `/ 6.0` for exact floating-point average!',
        noteAr: 'لاحظ `sum = 0` للجمع، و `fact = 1` للضرب، والقسمة على `6.0` لحساب المتوسط العشري الدقيق!',
      },
    ],
    keyPointsEn: [
      'Sum accumulator starts at **`0`**; Product/Factorial accumulator starts at **`1`**.',
      'To rewrite `for (init; cond; update) { body }` as `while`: place `init;` BEFORE `while (cond)`, and put `update;` at the END of `{ body }`.',
    ],
    keyPointsAr: [
      'مجمّع الجمع يبدأ من **`0`**، ومجمّع الضرب والمضروب يبدأ من **`1`**.',
      'لتحويل `for (init; cond; update)` إلى `while`: ضع `init;` قبل `while (cond)`، وضع `update;` في آخر جسم الحلقة.',
    ],
  },
  {
    number: '6.4',
    titleEn: 'Nested Loops & 2D Star / Number Patterns',
    titleAr: 'الحلقات المتداخلة (`Nested Loops`) ورسم أنماط النجوم والأرقام',
    sourceRef: 'Lec 7 (Part 5) · Lab 08',
    summaryEn:
      'In a nested loop, the **Outer Loop controls the Rows** and the **Inner Loop controls the Columns** inside each row. For every SINGLE step of the outer loop, the inner loop runs ALL the way from start to finish!',
    summaryAr:
      'في الحلقات المتداخلة، **الحلقة الخارجية تتحكم في الصفوف (`Rows`)** و**الحلقة الداخلية تتحكم في الأعمدة (`Columns`)** داخل كل صف. ومع كل خطوة واحدة للحلقة الخارجية، تدور الحلقة الداخلية **كامل دوراتها من البداية للنهاية**!',
    paragraphsEn: [
      '**How to Read Any Pattern Loop Instantly:**\n1. Check how many rows the outer loop runs (e.g., `for (int i = 1; i <= 4; i++)` → 4 rows).\n2. Look at the inner loop\'s upper bound: if it is a fixed constant (`j <= 5`), you get a **rectangle** (`4 × 5 = 20` stars). If it depends on `i` (`j <= i`), row `i` prints **`i` stars** → a **right-angled triangle** (`1 + 2 + 3 + 4 = 10` stars)!\n3. Don\'t forget `cout << endl;` **AFTER the inner loop ends** (inside the outer loop) to jump to the next row!',
    ],
    paragraphsAr: [
      '**كيف تفهم أي حلقة أنماط في ثوانٍ:**\n1. عدّ الصفوف من الحلقة الخارجية (`for (int i = 1; i <= 4; i++)` ← 4 صفوف).\n2. انظر لشرط الحلقة الداخلية: لو ثابت (`j <= 5`) ينتج **مستطيل** (`4 × 5 = 20` نجمة)، ولو معتمد على `i` (`j <= i`) يطبع في الصف `i` عدد **`i` نجوم** ← **مثلث قائم** (`1 + 2 + 3 + 4 = 10` نجوم)!\n3. لا تنسَ `cout << endl;` **بعد انتهاء الحلقة الداخلية** (داخل الخارجية) للنزول للصف التالي!',
    ],
    tables: [
      {
        captionEn: 'Trace of Official Lec 7 Right-Angled Star Triangle (`rows = 4`)',
        captionAr: 'جدول تتبع مثلث النجوم الرسمي من محاضرة 7 (`rows = 4`)',
        headersEn: ['Outer `i` (Row)', 'Inner `j` Values (`1 .. i`)', 'Row Printed'],
        headersAr: ['قيمة `i` (الصف)', 'قيم `j` الداخلية (`1 .. i`)', 'الناتج في الصف'],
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
        titleAr: 'مثال المحاضرة 7 و Lab 08: رسم مثلث النجوم',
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
      'Total inner-body executions for a rectangle = `outerCount × innerCount`; for a triangle `1..N` = `N * (N + 1) / 2`.',
      'Always use **different counter names** (`i` for outer, `j` for inner) so the inner loop never corrupts the outer counter!',
    ],
    keyPointsAr: [
      'إجمالي التكرارات في المستطيل = `عدد الصفوف × عدد الأعمدة`؛ وفي المثلث `1..N` يساوي `N * (N + 1) / 2`.',
      'استخدم **اسمين مختلفين** للعدادين (`i` للخارجية و `j` للداخلية) حتى لا تفسد الحلقة الداخلية عداد الخارجية!',
    ],
  },
];

export const CPP7_SECTIONS: ModuleSection[] = [
  {
    number: '7.1',
    titleEn: 'What Functions Are, Reuse vs Copy-Paste & 5-Part Function Anatomy',
    titleAr: 'ما هي الدوال (Functions)؟ إعادة الاستخدام وتشريح الأجزاء الـ 5 للدالة',
    sourceRef: 'Lec 8 (§§ 1–4) · Lab 09',
    summaryEn:
      'A **function** is a named, reusable block of statements that performs one clear job. Instead of copy-pasting the same loop three times, you define a function **once** with its 5 core parts and invoke (call) it anywhere—passing arguments by position.',
    summaryAr:
      '**الدالة (`Function`)** هي كتلة مسمّاة وقابلة لإعادة الاستخدام من التعليمات تؤدي مهمة واحدة واضحة. بدل نسخ ولصق نفس الكود مرات عديدة، نعرّف الدالة **مرة واحدة** بأجزائها الخمسة ونستدعيها من أي مكان مع تمرير القيم بالترتيب.',
    paragraphsEn: [
      '**Three Core Benefits of Functions (Lec 8 §1):** **(1) Conceptual Organization** (each function has one clear name so `main()` reads like a clean list of steps), **(2) Structured Programming** (small modules can be written, tested, and debugged independently), and **(3) Smaller Programs** (define once, call many times—every bug fix is made in ONE place instead of copy-pasted everywhere!).',
      '**Words to Keep Straight (Lec 8 §3–4):** A **Parameter** (formal parameter) is the variable declared in the function header (`int base, int exponent`). An **Argument** (actual argument) is the real value passed during a call (`raiseToPower(3, 4)`). Arguments copy into parameters **strictly by position**: `raiseToPower(2, 3)` computes `2³ = 8`, whereas `raiseToPower(3, 2)` computes `3² = 9`!',
      '**Important Lec 8 Correction #5 (Integer Overflow):** In the classic `raiseToPower` example for `3^4`, `6^5`, and `12^10`, note that `12^10 = 61,917,364,224` exceeds the 32-bit `int` maximum (`2,147,483,647`)! In real C++ (g++), storing `12^10` in an `int` overflows to a wrong number (`1787822080`), so real code must use **`long long`** for huge powers.',
    ],
    paragraphsAr: [
      '**الفوائد الثلاث الأساسية للدوال (محاضرة 8 §1):** **(1) التنظيم المفاهيمي** (كل دالة تؤدي وظيفة واحدة باسم واضح فتصبح `main()` سهلة القراءة)، **(2) البرمجة المهيكلة** (كتابة واختبار وتصليح كل جزء مستقلًا)، و**(3) برامج أصغر** (تكتب الكود مرة وتستدعيه عشرات المرات وأي تعديل يتم في مكان واحد فقط!).',
      '**مصطلحان مهمان جدًا في الامتحان (محاضرة 8 §§3–4):** **المُعامل الشكلي (`Parameter`)** هو المتغير المكتوب في رأس الدالة (`int base, int exponent`)، بينما **القيمة المُمرّرة (`Argument`)** هي القيمة الفعلية وقت الاستدعاء (`raiseToPower(3, 4)`). والترتيب مهم جدًا: `raiseToPower(2, 3)` تعطي `2³ = 8`، بينما `raiseToPower(3, 2)` تعطي `3² = 9`!',
      '**تصحيح محاضرة 8 الرسمي (#5 — فيض `int`):** عند حساب `12^10 = 61,917,364,224` في C++ الحقيقية، هذا الرقم أكبر بكثير من الحد الأقصى لـ `int` (`2,147,483,647`) فيحدث Overflow ويعطي رقمًا خاطئًا؛ لذا في البرامج الحقيقية نستخدم **`long long`** للأسس الضخمة.',
    ],
    tables: [
      {
        captionEn: 'The 5 Parts of a C++ Function Definition (Official Lec 8, §3)',
        captionAr: 'الأجزاء الخمسة لتعريف أي دالة في C++ (المحاضرة 8 — §3)',
        headersEn: ['Part', 'Example (`raiseToPower`)', 'Role'],
        headersAr: ['الجزء', 'المثال (`raiseToPower`)', 'الوظيفة'],
        monoCols: [1],
        rowsEn: [
          ['1. Return Type', 'int', 'Type of the value sent back (or `void` if nothing is returned).'],
          ['2. Function Name', 'raiseToPower', 'Legal C++ identifier used to invoke the function.'],
          ['3. Parameter List', '(int base, int exponent)', 'Input variables receiving arguments by position (may be empty `()`).'],
          ['4. Function Body', '{ ... }', 'Statements inside `{ }` that do the work.'],
          ['5. Return Statement', 'return result;', 'Sends the computed value back to the caller and exits the function.'],
        ],
        rowsAr: [
          ['1. نوع الإرجاع (Return Type)', 'int', 'نوع القيمة التي ترجعها الدالة (أو `void` إذا لم تُرجع قيمة).'],
          ['2. اسم الدالة (Name)', 'raiseToPower', 'معرّف قانوني يُستخدم لاستدعاء الدالة.'],
          ['3. قائمة المعاملات (Parameters)', '(int base, int exponent)', 'المتغيرات التي تستقبل القيم المُمرّرة بالترتيب (وقد تكون فارغة `()`).'],
          ['4. جسم الدالة (Body)', '{ ... }', 'مجموعة الأوامر المحصورة بين `{ }` التي تنفّذ المهمة.'],
          ['5. جملة الإرجاع (Return)', 'return result;', 'تعيد النتيجة إلى مكان الاستدعاء وتُنهي الدالة فورًا.'],
        ],
      },
    ],
    steps: [
      {
        badge: '01',
        titleEn: '`main()` Reaches Call & Pauses',
        titleAr: '1. توقف `main()` مؤقتًا عند الاستدعاء',
        detailEn: '`main()` encounters `raiseToPower(3, 4)` and pauses execution.',
        detailAr: 'تصل `main()` إلى `raiseToPower(3, 4)` فتتوقف مؤقتًا.',
      },
      {
        badge: '02',
        titleEn: 'Arguments Copy to Parameters by Position',
        titleAr: '2. نسخ القيم إلى المعاملات بالترتيب',
        detailEn: '`base` receives `3` and `exponent` receives `4`.',
        detailAr: 'يأخذ `base` القيمة `3` ويأخذ `exponent` القيمة `4`.',
      },
      {
        badge: '03',
        titleEn: 'Function Body Executes',
        titleAr: '3. تنفيذ جسم الدالة',
        detailEn: '`result` starts at `1` and multiplies by `3` four times: `1 → 3 → 9 → 27 → 81`.',
        detailAr: 'يبدأ `result` بـ `1` ويُضرب في `3` أربع مرات: `1 ← 3 ← 9 ← 27 ← 81`.',
      },
      {
        badge: '04',
        titleEn: '`return result;` Resumes `main()`',
        titleAr: '4. إرجاع القيمة واستكمال `main()`',
        detailEn: '`81` replaces the function call expression in `main()`, and `main()` continues.',
        detailAr: 'ترجع القيمة `81` لتحل محل الاستدعاء داخل `main()` ويكمل البرنامج التنفيذ.',
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Reuse Example: `raiseToPower` & Positional Arguments',
        titleAr: 'مثال المحاضرة 8 الرسمي: دالة `raiseToPower` وأهمية ترتيب المعاملات',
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
      },
    ],
    keyPointsEn: [
      'A function header + body together is the **Function Definition**.',
      'Arguments match parameters strictly **left-to-right by position**!',
    ],
    keyPointsAr: [
      'رأس الدالة مع جسمها يُسمى **تعريف الدالة (`Function Definition`)**.',
      'تُطابق القيم المُمرّرة (`Arguments`) مع المعاملات (`Parameters`) **من اليسار لليمين بالترتيب**!',
    ],
  },
  {
    number: '7.2',
    titleEn: 'Return Values, void, Early return;, Argument Types & <cmath> Library',
    titleAr: 'القيم المُرجعة، دوال `void`، الإرجاع المبكر، فحص الأنواع، ومكتبة `<cmath>`',
    sourceRef: 'Lec 8 (§§ 5–6) · Lab 09',
    summaryEn:
      'A function returns **at most ONE value** matching its return type (or nothing with **`void`**). Any `return` immediately exits the function—even early in the middle. The compiler also strictly checks argument types, and `<cmath>` gives ready-made math functions.',
    summaryAr:
      'الدالة تُرجع **قيمة واحدة على الأكثر** من نوع الإرجاع المحدد (أو لا تُرجع شيئًا باستخدام **`void`**). أي أمر `return` يُنهي الدالة فورًا حتى لو كان في المنتصف. كما يفحص المترجم أنواع القيم المُمرّرة بدقة، وتوفر `<cmath>` دوالًا رياضية جاهزة.',
    paragraphsEn: [
      '**`void` Functions & Early `return;` (Lec 8 §5):** Use `void` when a function only performs an action (like printing) and sends no value back. A `void` function cannot return a value (`return 5;` is an error!), **but it CAN use bare `return;`** to exit early and skip the rest of the body! Look at Lec 8\'s **`printNumberIfEven` (Correction #6)**: always test oddness with **`num % 2 != 0`** (NOT `num % 2 == 1`, because in C++ `-3 % 2` is `-1`, which would wrongly treat negative odd numbers as even!).',
      '**Strict Return & Argument Type Checking (Lec 8 §§5–6):** Returning `"hello"` from an `int` function is a compile error (a string literal is `const char[]`, so since C++11 a function returning a string literal must have return type **`const char*`** or `string`—Lec 8 Corrections #3 & #4!). When passing arguments to `void printOnNewLine(int x)`, C++ allows implicit conversions (`\'a\' → 97`, `2.7 → 2` truncated) but **rejects `"hello"`** as a compile error!',
    ],
    paragraphsAr: [
      '**دوال `void` والإرجاع المبكر `return;` (محاضرة 8 §5):** نستخدم `void` للدوال التي تؤدي مهمة (كالطباعة) ولا تُرجع قيمة. لا يجوز كتابة `return 5;` داخل `void`، **لكن يجوز كتابة `return;` فارغة** للخروج المبكر وتخطي باقي الدالة! ولاحظ **تصحيح محاضرة 8 (#6)** في `printNumberIfEven`: افحص العدد الفردي دائمًا بـ **`num % 2 != 0`** (وليس `== 1` لأن `-3 % 2 = -1` في C++!).',
      '**فحص أنواع الإرجاع والمعاملات (محاضرة 8 §§5–6):** لا يمكن إرجاع نص `"hello"` من دالة نوعها `int`، ومنذ معيار C++11 أي نص ثابت نوعه `const char*` (وليس `char*` — تصحيح #3 و #4 في محاضرة 8). وعند تمرير قيم إلى `printOnNewLine(int x)`، تتحول `\'a\'` تلقائيًا إلى `97` وتُقتطع `2.7` إلى `2`، لكن تمرير `"hello"` يرفضه المترجم فورًا!',
    ],
    tables: [
      {
        captionEn: 'Argument Type Checking for `void printOnNewLine(int x)` (Official Lec 8, §6)',
        captionAr: 'فحص المترجم لأنواع القيم المُمرّرة لدالة `printOnNewLine(int x)` (المحاضرة 8 — §6)',
        headersEn: ['Function Call', 'What Happens', 'Why?'],
        headersAr: ['استدعاء الدالة', 'النتيجة', 'السبب'],
        monoCols: [0],
        rowsEn: [
          ['printOnNewLine(3);', 'Prints `3`', 'Exact `int` match.'],
          ['printOnNewLine(\'a\');', 'Prints `97`', '`char` implicitly converts to its ASCII integer code (`97`).'],
          ['printOnNewLine(2.7);', 'Prints `2`', '`double` truncates to `int` (fraction `.7` is dropped!).'],
          ['printOnNewLine("hello");', '**Compile Error!**', 'A string cannot convert to `int` (needs `string` or `const char*`).'],
        ],
        rowsAr: [
          ['printOnNewLine(3);', 'يطبع `3`', 'تطابق تام مع النوع `int`.'],
          ['printOnNewLine(\'a\');', 'يطبع `97`', 'الحرف `char` يتحول تلقائيًا إلى كود ASCII (`97`).'],
          ['printOnNewLine(2.7);', 'يطبع `2`', 'يتم اقتطاع الكسر `.7` عند التحويل إلى `int`!'],
          ['printOnNewLine("hello");', '**خطأ ترجمة!**', 'النص لا يتحول إلى `int` (يحتاج دالة تستقبل `string` أو `const char*`).'],
        ],
      },
      {
        captionEn: 'Essential Predefined `<cmath>` Library Functions (Lab 09 — requires `#include <cmath>`)',
        captionAr: 'أهم دوال مكتبة `<cmath>` الجاهزة (Lab 09 — تتطلب `#include <cmath>`)',
        headersEn: ['Function', 'Purpose', 'Example & Result'],
        headersAr: ['الدالة', 'الوظيفة', 'مثال ونتيجة'],
        monoCols: [0, 2],
        rowsEn: [
          ['sqrt(x)', 'Square root of `x` (returns `double`).', 'sqrt(25.0) → 5'],
          ['pow(x, y)', 'Raises `x` to power `y` (`x^y`).', 'pow(2.0, 3.0) → 8'],
          ['abs(x) / fabs(x)', 'Absolute value (removes minus sign).', 'abs(-7) → 7'],
          ['floor(x)', 'Rounds DOWN to nearest integer value.', 'floor(3.9) → 3'],
          ['ceil(x)', 'Rounds UP to nearest integer value.', 'ceil(3.1) → 4'],
          ['round(x)', 'Rounds to nearest integer.', 'round(3.6) → 4'],
        ],
        rowsAr: [
          ['sqrt(x)', 'الجذر التربيعي للعدد `x`.', 'sqrt(25.0) → 5'],
          ['pow(x, y)', 'حساب الأس `x^y`.', 'pow(2.0, 3.0) → 8'],
          ['abs(x) / fabs(x)', 'القيمة المطلقة (إزالة الإشارة السالبة).', 'abs(-7) → 7'],
          ['floor(x)', 'التقريب لأسفل لأقرب عدد صحيح.', 'floor(3.9) → 3'],
          ['ceil(x)', 'التقريب لأعلى لأقرب عدد صحيح.', 'ceil(3.1) → 4'],
          ['round(x)', 'التقريب لأقرب عدد صحيح.', 'round(3.6) → 4'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Early `return;` in a `void` Function (with Correction #6)',
        titleAr: 'مثال المحاضرة 8: الإرجاع المبكر `return;` داخل دالة `void` (بعد التصحيح #6)',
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
        noteEn: 'Using `num % 2 != 0` handles `-3` accurately as `"odd number"` AND fixes the slide typo where `4` printed `"number is 3"`!',
        noteAr: 'استخدام `num % 2 != 0` يعالج `-3` بشكل صحيح كعدد فردي، ويعالج الخطأ المطبعي في الشرائح عند `4`!',
      },
    ],
    keyPointsEn: [
      'A `void` function call stands alone as a statement (`printNumber(4);`)—it CANNOT be printed with `cout <<` or assigned to a variable!',
      'A value-returning call IS an expression and can be combined freely: `double r = sqrt(25.0) + 1;` → `6`.',
    ],
    keyPointsAr: [
      'استدعاء دالة `void` يُكتب كجملة مستقلة (`printNumber(4);`) ولا يجوز وضعه داخل `cout <<` أو إسناده لمتغير!',
      'استدعاء الدالة التي تُرجع قيمة يمكن استخدامه داخل أي تعبير حسابي مثل `double r = sqrt(25.0) + 1;` ← `6`.',
    ],
  },
  {
    number: '7.3',
    titleEn: 'Declaration (Prototype) vs Definition & Top-Down Compilation',
    titleAr: 'الإعلان (`Prototype`) ضد التعريف (`Definition`) وقاعدة القراءة من أعلى لأسفل',
    sourceRef: 'Lec 8 (§7) · Lab 09',
    summaryEn:
      'The C++ compiler reads your file **strictly from top to bottom**. Calling a function before the compiler has seen it causes an error—fixed either by **reordering** functions or by placing a **Function Prototype (Declaration)** ending with `;` at the top.',
    summaryAr:
      'يقرأ مترجم C++ الملف **من أعلى إلى أسفل**. استدعاء دالة قبل أن يراها المترجم يسبب خطأ ترجمة — والحل إما **إعادة ترتيب** الدوال أو كتابة **إعلان مسبق (`Function Prototype`)** ينتهي بـ `;` في أعلى الملف.',
    paragraphsEn: [
      '**Declaration (Prototype) vs Definition (Lec 8 §7 & Correction #7):**\n• A **Prototype (Declaration)** tells the compiler only the function\'s signature: return type, name, and parameter types, ending with a **semicolon `;`** (`int square(int);` — parameter names are optional!).\n• A **Definition** includes the full header AND the `{ body }` (a definition is also a declaration).\n• **Strict Matching Rule (Correction #8):** The prototype and definition MUST match identically on **return type**, **number**, **order**, and **types** of parameters—otherwise compilation or linking fails!',
    ],
    paragraphsAr: [
      '**الفرق الدقيق بين الإعلان (`Prototype`) والتعريف (`Definition` — محاضرة 8 §7 وتصحيح #7):**\n• **الإعلان (`Prototype / Declaration`):** يخبر المترجم بتوقيع الدالة فقط (نوع الإرجاع، الاسم، وأنواع المعاملات) وينتهي بـ **فاصلة منقوطة `;`** (مثل `int square(int);` — وأسماء المتغيرات فيه اختيارية!).\n• **التعريف (`Definition`):** يشمل الرأس مع جسم الدالة `{ ... }` كاملًا.\n• **شرط التطابق الصارم (تصحيح #8):** يجب أن يتطابق الإعلان مع التعريف تمامًا في نوع الإرجاع وعدد وترتيب وأنواع المعاملات وإلا يفشل البناء!',
    ],
    tables: [
      {
        captionEn: 'Function Declaration (Prototype) vs Function Definition (Official Lec 8, §7)',
        captionAr: 'مقارنة الإعلان (`Prototype`) ضد التعريف (`Definition`) — المحاضرة 8 §7',
        headersEn: ['Term', 'Syntax Example', 'Ends with `;`?', 'Meaning'],
        headersAr: ['المصطلح', 'مثال الصيغة', 'ينتهي بـ `;`؟', 'المعنى'],
        monoCols: [1],
        rowsEn: [
          ['Declaration (Prototype)', 'int square(int);', '**YES**', 'Promises compiler the function exists and will be defined below.'],
          ['Definition', 'int square(int x) { return x * x; }', '**NO** (ends with `}`)', 'Provides the actual executable implementation body.'],
        ],
        rowsAr: [
          ['إعلان (Prototype)', 'int square(int);', '**نعم**', 'يُعلم المترجم بوجود الدالة وأن جسمها سيأتي لاحقًا بالأسفل.'],
          ['تعريف (Definition)', 'int square(int x) { return x * x; }', '**لا** (ينتهي بـ `}`)', 'يوفّر الكود الفعلي والتنفيذ الكامل للدالة.'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 Prototype Example (`square` called by `cube`)',
        titleAr: 'مثال المحاضرة 8: استخدام الـ Prototype قبل التعريف',
        code: `#include <iostream>
using namespace std;

int square(int); // Prototype (parameter name optional)

int cube(int x) {
    return x * square(x);
}

int main() {
    cout << "cube(3) = " << cube(3) << endl;
    return 0;
}

int square(int x) { // Full Definition below main()
    return x * x;
}`,
        sampleOutput: `cube(3) = 27`,
      },
    ],
    keyPointsEn: [
      'Two legal fixes for *"was not declared in this scope"*: **(1) Define helper functions above `main()`**, OR **(2) Put prototypes above `main()`**.',
      'Parameter names are optional in a prototype (`int add(int, int);`), but **types are mandatory**!',
    ],
    keyPointsAr: [
      'الحلان القانونيان لخطأ `was not declared in this scope`: **(1) تعريف الدوال فوق `main()`**، أو **(2) وضع الـ Prototypes فوق `main()`**.',
      'أسماء المتغيرات اختيارية في الـ Prototype (`int add(int, int);`) لكن **الأنواع إجبارية**!',
    ],
  },
  {
    number: '7.4',
    titleEn: 'Call by Value vs Call by Reference (&) & Returning Multiple Values',
    titleAr: 'التمرير بالقيمة (`Call by Value`) ضد المرجع (`Call by Reference &`) وإرجاع عدة قيم',
    sourceRef: 'Lec 8 (§§ 8–9) · Lec 9 (ALL 8 Slides) · Lab 09',
    summaryEn:
      'In **Call by Value (`int x`)**, the function works on an independent **copy**—changes NEVER affect the caller. In **Call by Reference (`int& x`)**, the ampersand `&` makes `x` an **alias** to the caller\'s original variable—so changes directly modify the caller and allow returning **multiple outputs**!',
    summaryAr:
      'في **التمرير بالقيمة (`int x`)** تأخذ الدالة **نسخة منفصلة**، فأي تعديل عليها لا يغيّر المتغير الأصلي أبدًا. أما في **التمرير بالمرجع (`int& x`)** فعلامة `&` تجعل `x` **اسمًا بديلًا (`Alias`)** لنفس المتغير الأصلي في الذاكرة — فيسمع أي تعديل في `main()` ويمكننا من إرجاع **أكثر من قيمة**!',
    paragraphsEn: [
      '**Memory Difference (Lec 9 Slides 3–6):** When you call `changeValue(number)` with `void changeValue(int x)`, RAM holds **TWO separate boxes**: `number = 10` in `main()` and `x = 100` in `changeValue()`. When `changeValue` finishes, `number` is STILL `10`. When you add `&` (`void changeValue(int& x)`), `x` and `number` point to the **EXACT SAME memory location**, so `x = 100;` overwrites `number` to **`100`**!',
      '**Returning Multiple Results via Reference Output Parameters (Lec 8 §9):** Because `return` can send back ONLY **one** value, pass extra reference parameters to return multiple results! In Lec 8\'s `divide(int numerator, int denominator, int& remainder)`, the function returns the **quotient** via `return` AND writes the **remainder** into the caller\'s `rem` via `&remainder`! *(Lec 8 Note #9: real code should always guard `denominator != 0` because division by zero is undefined behavior.)*',
    ],
    paragraphsAr: [
      '**الفرق في الذاكرة (محاضرة 9 شرائح 3–6):** في `void changeValue(int x)` يوجد **مكانان منفصلان في الرام**: `number = 10` داخل `main()` و `x = 100` داخل الدالة، فتبقى `number = 10`. أما عند إضافة `&` في `void changeValue(int& x)` فيشير `x` و `number` إلى **نفس عنوان الذاكرة تمامًا**، فالأمر `x = 100;` يغيّر `number` الأصلية إلى **`100`**!',
      '**إرجاع أكثر من قيمة من دالة واحدة (محاضرة 8 §9):** بما أن `return` تُرجع قيمة واحدة فقط، نمرّر معاملات إضافية بالمرجع (`Output Parameters`)! مثال المحاضرة `divide(int num, int den, int& remainder)`: تُرجع الدالة **خارج القسمة** عبر `return` وتكتب **الباقي** مباشرة في متغير `rem` عبر `&remainder`! *(ملاحظة محاضرة 8 #9: يجب دائمًا التحقق من `den != 0` لتجنب القسمة على صفر.)*',
    ],
    analogy: {
      titleEn: 'Photocopy vs Shared Google Doc Analogy',
      titleAr: 'تشبيه الورقة المصوّرة ضد ملف Google Doc المشترك',
      textEn:
        '**Call by Value (`int x`)** is handing someone a **photocopy** of your notes—they can scribble all over their copy, and your original notebook stays untouched! **Call by Reference (`int& x`)** is sharing edit access to your **live Google Doc**—every edit they type immediately changes your original document!',
      textAr:
        '**التمرير بالقيمة (`int x`)** زي ما تدي صاحبك **نسخة مصورة** من كشكولك — لو شخبط عليها كشكولك الأصلي سليم تمامًا! أما **التمرير بالمرجع (`int& x`)** فزي مشاركة **ملف Google Doc مشترك** — أي تعديل يعمله بيظهر فورًا في ملفك الأصلي!',
    },
    tables: [
      {
        captionEn: 'Side-by-Side Comparison: Call by Value vs Call by Reference (Official Lec 9, Slide 6)',
        captionAr: 'المقارنة الرسمية: التمرير بالقيمة ضد التمرير بالمرجع (المحاضرة 9 — شريحة 6)',
        headersEn: ['Feature', 'Call by Value', 'Call by Reference'],
        headersAr: ['وجه المقارنة', 'التمرير بالقيمة (Call by Value)', 'التمرير بالمرجع (Call by Reference)'],
        rowsEn: [
          ['Syntax', '`void f(int x)`', '`void f(int& x)` (notice `&`!)'],
          ['Memory Storage', 'Separate copy in its own memory slot.', 'Alias referring directly to caller\'s original variable.'],
          ['Effect on Caller', 'Changes to `x` do **NOT** affect the caller.', 'Changes to `x` **DIRECTLY update** the caller\'s variable!'],
          ['Can Pass Literal (e.g., `f(5)`)?', '**YES** (`5` can be copied).', '**NO** (must pass a real variable like `f(num)`!).'],
          ['Classic Uses', 'Read-only inputs, protecting caller data.', '`swapValues(a, b)`, returning multiple outputs (`divide`).'],
        ],
        rowsAr: [
          ['الصيغة', '`void f(int x)`', '`void f(int& x)` (لاحظ علامة `&`!)'],
          ['في الذاكرة', 'نسخة مستقلة في مكان منفصل في الرام.', 'اسم بديل يشير مباشرةً لنفس مكان المتغير الأصلي.'],
          ['التأثير على `main()`', 'تغيير `x` **لا يغيّر** المتغير الأصلي أبدًا.', 'تغيير `x` **يغيّر المتغير الأصلي فورًا**!'],
          ['تمرير رقم ثابت مثل `f(5)`؟', '**مسموح** (يتم نسخه).', '**ممنوع** (يجب تمرير متغير فعلي مثل `f(num)`!).'],
          ['الاستخدام الأشهر', 'مدخلات للقراءة فقط وحماية البيانات الأصلية.', 'دالة التبديل `swapValues` وإرجاع عدة مخرجات (`divide`).'],
        ],
      },
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 9 Slides 7–8: `swapValues` & `update(int a, int& b)` Trace',
        titleAr: 'أمثلة المحاضرة 9 الرسمية (شرائح 7–8): التبديل `swapValues` وتتبع `update(int a, int& b)`',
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
        noteEn: 'In `update(x, y)`, `a` is by value (so `x` stays **`1`**!) while `b` is by reference (so `y` becomes **`30`**!) → **`1 30`**!',
        noteAr: 'في `update(x, y)`: المعامل `a` بالقيمة (فتبقى `x = 1`) بينما `b` بالمرجع (فتتغير `y` إلى `30`) ← الناتج **`1 30`**!',
      },
      {
        titleEn: 'Official Lec 8 §9: Returning Quotient + Remainder via Reference',
        titleAr: 'مثال المحاضرة 8 §9: إرجاع خارج القسمة والباقي معًا باستخدام المرجع',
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
      },
    ],
    keyPointsEn: [
      'Spot the `&` in every function trace exam question! No `&` = original unchanged; `&` = original updated!',
      'NEVER pass a constant literal like `changeValue(10);` to a non-const reference parameter `int& x` — it is a compile error.',
    ],
    keyPointsAr: [
      'ابحث دائمًا عن علامة `&` في أسئلة تتبع الدوال: بدون `&` الأصلي لا يتغير؛ مع `&` الأصلي يتغير!',
      'ممنوع تمرير رقم ثابت مثل `changeValue(10);` لمعامل بالمرجع `int& x` — يعطي خطأ ترجمة.',
    ],
  },
  {
    number: '7.5',
    titleEn: 'Variable Scope, Default Parameters & Function Overloading',
    titleAr: 'نطاق المتغيرات (`Scope`)، القيم الافتراضية، وتعدد الأشكال (`Overloading`)',
    sourceRef: 'Lec 8 (§§ 10–11 & Corrections) · Lab 09',
    summaryEn:
      'Master three advanced C++ function features from Lec 8 & Lab 09: **Variable Scope** (Local vs Global & Shadowing), **Default Parameters** (rightmost-only, declared once), and **Function Overloading** (same name, distinct parameter lists—NEVER return type alone!).',
    summaryAr:
      'أتقن 3 خصائص متقدمة للدوال من محاضرة 8 و Lab 09: **نطاق المتغيرات (`Scope`)** (المحلي ضد العام والتظليل)، و**القيم الافتراضية (`Default Parameters`)** (من أقصى اليمين فقط وتُكتب مرة واحدة)، و**تحميل الدوال الزائد (`Overloading`)** (نفس الاسم بقوائم معاملات مختلفة — وممنوع الاختلاف في نوع الإرجاع فقط!).',
    paragraphsEn: [
      '**1. Variable Scope & Shadowing (Lab 09):**\n• **Local Variable:** Declared inside a function or `{ }` block; exists ONLY inside that block and is destroyed when the block ends.\n• **Global Variable:** Declared outside all functions; accessible throughout the file.\n• **Shadowing:** If a local variable has the same name as a global variable, the **local variable hides (shadows)** the global one inside that function!',
      '**2. Default Parameters — 3 Strict Rules (Lec 8 §10):** Default values automatically fill in omitted trailing arguments (e.g., `int divide(int a, int b = 2)` → `divide(12)` uses `b = 2` → `6`, while `divide(20, 4)` overrides `b` to `4` → `5`).\n• **Rule 1:** Defaults MUST go on the **rightmost** parameters (`int f(int a = 1, int b);` is a **compile error**!).\n• **Rule 2:** Arguments still match left-to-right — you CANNOT skip a middle parameter.\n• **Rule 3:** Specify a default **ONLY ONCE** — in the prototype if one exists, otherwise in the definition (repeating `= 2` in both is a compile error!).',
      '**3. Function Overloading — 3 Strict Rules (Lec 8 §11):** Multiple functions may share the exact same name if the compiler can tell them apart from the call arguments (e.g., `int operate(int a, int b)` vs `float operate(float a, float b)`).\n• **Rule 1:** Overloaded functions MUST differ in the **number** OR **types** of their parameters.\n• **Rule 2:** A different **return type alone is ILLEGAL** (`int g(int);` and `double g(int);` cannot coexist!).\n• **Rule 3:** If two overloads match equally well, the call is **ambiguous** and fails to compile — e.g., calling `operate(5.0, 2.0)` with `double` literals when only `int` and `float` overloads exist is ambiguous! Pass `float` variables or `float` literals with the `f` suffix (`5.0f, 2.0f`).',
    ],
    paragraphsAr: [
      '**1. نطاق المتغيرات (`Scope`) والتظليل (`Shadowing` — Lab 09):**\n• **المتغير المحلي (`Local`):** يُعرّف داخل دالة أو بلوك `{ }` ويُرى بداخله فقط ويُحذف فور انتهائه.\n• **المتغير العام (`Global`):** يُعرّف خارج كل الدوال ويُرى في كامل الملف.\n• **التظليل (`Shadowing`):** إذا تساوى اسم متغير محلي مع متغير عام، يغطي **المحلي** على العام داخل تلك الدالة!',
      '**2. القيم الافتراضية (`Default Parameters`) — القواعد الـ 3 الصارمة (محاضرة 8 §10):** تعوّض المعاملات الناقصة في الاستدعاء (`int divide(int a, int b = 2)` ← `divide(12)` تستخدم `b = 2` وتعطي `6`، و `divide(20, 4)` تعطي `5`).\n• **قاعدة 1:** القيم الافتراضية توضع في **أقصى اليمين فقط** (`int f(int a = 1, int b);` **خطأ ترجمة**!).\n• **قاعدة 2:** المطابقة تتم من اليسار لليمين ولا يمكن تخطي معامل أوسط.\n• **قاعدة 3:** تُكتب القيمة الافتراضية **مرة واحدة فقط** — إما في الـ Prototype إن وُجد أو في التعريف (تكرارها في الاثنين خطأ!).',
      '**3. التحميل الزائد للدوال (`Function Overloading`) — القواعد الـ 3 الصارمة (محاضرة 8 §11):** يمكن لأكثر من دالة مشاركة نفس الاسم بشرط أن يميزها المترجم من المعاملات (مثل `int operate(int, int)` و `float operate(float, float)`).\n• **قاعدة 1:** يجب أن تختلف الدوال في **عدد** المعاملات أو **أنواعها**.\n• **قاعدة 2:** الاختلاف في **نوع الإرجاع فقط غير قانوني** (`int g(int);` مع `double g(int);` خطأ ترجمة!).\n• **قاعدة 3:** إذا تطابق استدعاء مع نسختين بالتساوي يصبح **غامضًا (`Ambiguous`)** ويرفضه المترجم — مثل استدعاء `operate(5.0, 2.0)` (من نوع `double`)؛ استخدم متغيرات `float` أو اللاحقة `f` مثل `5.0f, 2.0f`!',
    ],
    codeExamples: [
      {
        titleEn: 'Official Lec 8 §§ 10–11: Default Parameters + Overloaded `operate`',
        titleAr: 'أمثلة المحاضرة 8 §§10–11: القيم الافتراضية + دالة `operate` المحمّلة زائدًا',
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
        noteEn: '`operate(x, y)` picks the `int` version (`5 * 2 = 10`), while `operate(5.0f, 2.0f)` picks the `float` version (`5.0 / 2.0 = 2.5`)!',
        noteAr: 'الاستدعاء `operate(x, y)` يختار نسخة `int` (`5 * 2 = 10`)، بينما `operate(5.0f, 2.0f)` يختار نسخة `float` (`5.0 / 2.0 = 2.5`)!',
      },
    ],
    callout: {
      labelEn: 'Lec 8 Recap — Six Things to Remember & Slide Corrections',
      labelAr: 'الخلاصة الذهبية لمحاضرة 8 (6 قواعد + تنبيهات الشرائح)',
      textEn:
        '1) Define once, call anywhere · 2) Declare/prototype before calling · 3) `return` sends back 1 value (use `void` for none) · 4) `&` passes by reference & enables multiple outputs · 5) Defaults go on the right (defined ONCE) · 6) Overloading picks by parameter count/type (NEVER return type alone; watch `int` overflow on `12^10`, use `!= 0` for negative odd checks, and guard `denominator != 0`).',
      textAr:
        '1) عرّف الدالة مرة واستدعها من أي مكان · 2) أعلن (`Prototype`) قبل الاستدعاء · 3) `return` تُرجع قيمة واحدة فقط (و `void` بدون قيمة) · 4) `&` للتمرير بالمرجع وإرجاع عدة قيم · 5) القيم الافتراضية على اليمين فقط وتُكتب مرة واحدة · 6) الـ Overloading يعتمد على عدد/نوع المعاملات فقط (وليس نوع الإرجاع أبدًا؛ وانتبه لـ `!= 0` للأعداد السالبة الفردية وفحص `denominator != 0`).',
      variant: 'tip',
    },
    keyPointsEn: [
      'Illegal default parameter example: `int f(int a = 1, int b);` (non-default `b` cannot follow default `a`!).',
      'Illegal overloading example: `int g(int x);` and `double g(int x);` (differ ONLY in return type!).',
    ],
    keyPointsAr: [
      'مثال خاطئ للقيم الافتراضية: `int f(int a = 1, int b);` (ممنوع وجود معامل بلا افتراضي على يمين معامل افتراضي!).',
      'مثال خاطئ للـ Overloading: `int g(int x);` و `double g(int x);` (الاختلاف في نوع الإرجاع فقط ممنوع!).',
    ],
  },
];
