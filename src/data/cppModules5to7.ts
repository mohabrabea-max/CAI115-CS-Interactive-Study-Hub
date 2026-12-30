import type { StudyModule } from '../types/course';

export const CPP_MODULES_5_TO_7: StudyModule[] = [
  // ===================== MODULE 5 =====================
  {
    id: 5,
    track: 'cpp',
    moduleCode: 'C++ 5',
    accent: 'from-fuchsia-500 to-rose-500',
    titleEn: 'Selection Statements (if / else / switch)',
    titleAr: 'جمل الشرط والاختيار (if / else if / switch)',
    subtitleEn: 'Relational & Logical Ops, Nested if, Fall-Through switch & Converting if ↔ switch',
    subtitleAr: 'المقارنة والمنطق، الشرط المتداخل، switch وغياب break والتحويل بين if و switch',
    overviewEn:
      'Make your programs decide intelligently! Covers ALL 8 official Assignment 6 problems (Student Grade, Shopping Discount, Restaurant Menu, Days of Week, Greeting, Traffic Light, Library Card, Currency Exchange), Electricity Bill & Ticket Price from the Revision Sheet, plus intentional switch fall-through and converting if ↔ switch.',
    overviewAr:
      'خلّي برنامجك يأخذ قرارات ذكية! يشمل حلول واجب 6 الثمانية بالكامل (التقديرات، الخصم، المنيو، أيام الأسبوع، التحية، إشارة المرور، بطاقة المكتبة، تحويل العملة) ومسائل الفاتورة والتذكرة من شيت المراجعة، وفهم Fall-through في switch والتحويل بين if و switch.',
    sourceNote: {
      en: 'Grounded in ALL 8 official Assignment 6 .cpp solutions, Lec 7 (W8&&9), Lab 07 (W9), Official Quiz 3 (Models A–R), Revision Sheet G.2 & H.5–H.7.',
      ar: 'مبني بالكامل على حلول واجب 6 الرسمية الـ 8، محاضرة 7 (W8&&9)، لاب 07 (W9)، كويز 3 الرسمي (نماذج A–R)، وشيت المراجعة.',
    },
    labTitleEn: 'Selection & Assignment 6 Compiler',
    labTitleAr: 'كومبايلر جمل الشرط وحلول Assignment 6',
    labDescEn: 'Run, modify, and trace all official if/else and switch programs with your own test inputs.',
    labDescAr: 'شغّل وعدّل برامج if/else و switch الرسمية بمدخلاتك الخاصة وتابع مسار التنفيذ.',
    sections: [
      {
        number: '5.1',
        titleEn: 'Relational & Logical Operators',
        titleAr: 'عوامل المقارنة والعوامل المنطقية',
        summaryEn: 'Conditions evaluate to bool (true or false). Never confuse = with ==!',
        summaryAr: 'الشروط دائمًا تعطي true أو false. إياك أن تخلط بين = و ==!',
        keyPointsEn: [
          'Relational: == (equal to!), != (not equal), <, >, <=, >=.',
          'Logical: && (AND — both true), || (OR — at least one true), ! (NOT — flips true/false).',
          'Range check trap: write (score >= 0 && score <= 100), NEVER (0 <= score <= 100) in C++!',
          'Input validation first: check invalid range (score < 0 || score > 100) before grading.',
          'Stray semicolon trap: if (score >= 60); creates an EMPTY body — the next line ALWAYS executes!',
          'Dangling else rule: else always pairs with the nearest unmatched if (always use {} braces to stay clear).',
          "OR literal trap: NEVER write if (c == 'Y' || 'y') — 'y' is non-zero (always true!). Write (c == 'Y' || c == 'y').",
          'Order matters in else-if chains: checking (s >= 60) before (s >= 90) catches 95 as D!',
          'ASCII char comparison & Short-Circuit (Lec 7 / Lab 07): characters compare by ASCII code (`\'A\' < \'B\'` is true!). With `&&`, if the left side is false the right side is NOT evaluated; with `||`, if the left side is true the right side is skipped.',
        ],
        keyPointsAr: [
          'المقارنة: == (هل يساوي؟)، != (لا يساوي)، <، >، <=، >=.',
          'المنطقية: && (و — الشرطان معًا)، || (أو — واحد على الأقل)، ! (عكس الشرط).',
          'فخ مهم جدًا: لكتابة نطاق نكتب (score >= 0 && score <= 100) وليس (0 <= score <= 100)!',
          'ابدأ دائمًا بفحص القيم غير الصالحة (Validation) قبل باقي الشروط.',
          'فخ الفاصلة المنقوطة الشاردة: كتابة if (score >= 60); تنهي الشرط بجسم فارغ، والسطر التالي يُنفَّذ دائمًا!',
          'قاعدة else المعلقة: ترتبط else بأقرب if غير مرتبطة (استخدم الأقواس {} دائمًا للوضوح).',
          "فخ الحرف في OR: لا تكتب if (c == 'Y' || 'y') لأن 'y' دائمًا true! الصحيح: (c == 'Y' || c == 'y').",
          'ترتيب else if مهم جدًا: لو فحصت s >= 60 قبل s >= 90 فستأخذ 95 تقدير D!',
          'مقارنة الحروف و Short-Circuit (محاضرة 7 ولاب 07): الحروف تُقارن بأرقام ASCII (`\'A\' < \'B\'` صحيحة!). ومع `&&` إذا كان الطرف الأيسر خطأ لا يُحسب الأيمن، ومع `||` إذا كان الأيسر صح يُتجاهل الأيمن.',
        ],
      },
      {
        number: '5.2',
        titleEn: 'switch / case / break / default & Fall-Through',
        titleAr: 'جملة switch و break وأهمية Fall-Through',
        summaryEn: 'switch checks ONE discrete value (int or char) against constant case labels.',
        summaryAr: 'تُستخدم switch لمقارنة قيمة واحدة محددة (int أو char) بعدة حالات ثابتة case.',
        codeSnippet: `switch (c) {
    case 'R':
    case 'r':            // Intentional fall-through groups uppercase & lowercase!
        cout << "Stop" << endl;
        break;           // Stops execution from falling into next case!
    default:
        cout << "Invalid color" << endl;
}`,
        keyPointsEn: [
          'Without break;, execution continues straight into the next case (fall-through).',
          'Use intentional fall-through to group values cleanly: case 1: case 7: cout << "Weekend"; break;.',
          'switch ONLY works with integral types (int, char) — NEVER double/float or string ranges!',
          'switch on char is case-sensitive: \'b\' does NOT match case \'B\': (falls through to default:).',
          'Range trick (Lec 7 / Lab 07): switch (marks / 10) maps 90–100 → case 9: case 10:, 80–89 → case 8:, etc.!',
          'if ↔ switch: any switch can become if/else if (using == and ||); if/else if with ranges (> / <) CANNOT become switch.',
        ],
        keyPointsAr: [
          'بدون `break;` يستمر التنفيذ في الـ `case` التالية تلقائيًا (Fall-through).',
          'نستفيد من Fall-through لتجميع أكثر من حالة بنفس النتيجة مثل `case \'R\': case \'r\':`.',
          'تعمل `switch` مع `int` و `char` فقط — ولا تعمل مع `double` أو شروط المقارنة مثل `score >= 90`.',
          'المقارنة مع `char` في `switch` حساسة لحالة الأحرف: `\'b\'` لا يطابق `case \'B\':` ويذهب إلى `default:`.',
          'حيلة النطاقات (Lec 7 / Lab 07): استخدام `switch (marks / 10)` يحول 90–100 إلى `case 9: case 10:` و80–89 إلى `case 8:`.',
          'كل `switch` يمكن تحويلها لـ `if/else if` (باستخدام `==` و `||`)، لكن ليست كل `if` يمكن تحويلها لـ `switch`.',
        ],
      },
    ],
    rules: [
      {
        id: 'r5-cond',
        syntax: 'if (cond1) { ... } else if (cond2) { ... } else { ... }',
        titleEn: 'if / else if / else Chain',
        titleAr: 'سلسلة if / else if / else',
        sectionRef: '5.1',
        summaryEn: 'Only the FIRST matching branch runs; remaining branches are skipped.',
        summaryAr: 'يُنفَّذ أول شرط يتحقق فقط، ويتم تجاهل باقي الفروع.',
        symbols: [
          { symbol: '==', meaningEn: 'Comparison equality test', meaningAr: 'مقارنة التساوي', example: 'if (x == 5)' },
          { symbol: '=', meaningEn: 'Assignment (stores value — BUG in if!)', meaningAr: 'تعيين قيمة (خطأ شائع داخل if!)' },
          { symbol: '&&', meaningEn: 'AND: both conditions must be true', meaningAr: 'و: يجب تحقق الشرطين معًا' },
          { symbol: '||', meaningEn: 'OR: at least one condition is true', meaningAr: 'أو: يكفي تحقق شرط واحد' },
          { symbol: 'break;', meaningEn: 'Exits switch (or loop) immediately', meaningAr: 'يخرج فورًا من switch (أو الحلقة)' },
        ],
      },
    ],
    starters: [
      {
        id: 's5-q1',
        titleEn: 'Q1: Student Grade (if / else if)',
        titleAr: 'واجب 6 (1): تقديرات الطلاب',
        descEn: 'Official Assignment 6 q1_student_grade.cpp — try 85, 92, 40, and 120!',
        descAr: 'الحل الرسمي لـ q1_student_grade.cpp — جرّب 85 و 92 و 40 و 120!',
        code: `#include <iostream>
using namespace std;

int main() {
    int score;
    cout << "Enter score (0-100): ";
    cin >> score;

    if (score < 0 || score > 100) {
        cout << "Invalid score" << endl;
    } else if (score >= 90) {
        cout << "Grade: A" << endl;
    } else if (score >= 80) {
        cout << "Grade: B" << endl;
    } else if (score >= 70) {
        cout << "Grade: C" << endl;
    } else if (score >= 60) {
        cout << "Grade: D" << endl;
    } else {
        cout << "Grade: F" << endl;
    }

    return 0;
}`,
        defaultStdin: '85',
        sourceLabel: 'Assignment 6 Q1',
      },
      {
        id: 's5-q2',
        titleEn: 'Q2: Shopping Discount (Nested if)',
        titleAr: 'واجب 6 (2): خصم التسوق',
        descEn: 'Official Assignment 6 q2_shopping_discount.cpp — try 600, 1200, 150, -5.',
        descAr: 'الحل الرسمي لـ q2_shopping_discount.cpp — جرّب 600 و 1200 و 150.',
        code: `#include <iostream>
using namespace std;

int main() {
    double total;
    cout << "Enter total amount: ";
    cin >> total;

    if (total < 0) {
        cout << "Invalid amount" << endl;
    } else {
        double rate = 0.0;
        if (total >= 1000) {
            rate = 0.20;
        } else if (total >= 500) {
            rate = 0.10;
        } else if (total >= 200) {
            rate = 0.05;
        }
        double discount = total * rate;
        double finalPrice = total - discount;
        cout << "Discount: " << discount << endl;
        cout << "Final price: " << finalPrice << endl;
    }
    return 0;
}`,
        defaultStdin: '600',
        sourceLabel: 'Assignment 6 Q2',
      },
      {
        id: 's5-q3',
        titleEn: 'Q3: Restaurant Menu (switch + string)',
        titleAr: 'واجب 6 (3): قائمة المطعم (switch)',
        descEn: 'Official Assignment 6 Q3 — prints the menu, validates choice BEFORE reading quantity!',
        descAr: 'الحل الرسمي لواجب 6 (سؤال 3) — يعرض المنيو ويتحقق من choice قبل قراءة quantity!',
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << "===== Menu =====" << endl;
    cout << "1. Pizza  - 120 EGP" << endl;
    cout << "2. Burger - 90 EGP" << endl;
    cout << "3. Pasta  - 80 EGP" << endl;
    cout << "4. Salad  - 50 EGP" << endl;

    int choice;
    cin >> choice;

    string itemName;
    int price = 0;

    switch (choice) {
        case 1: itemName = "Pizza"; price = 120; break;
        case 2: itemName = "Burger"; price = 90; break;
        case 3: itemName = "Pasta"; price = 80; break;
        case 4: itemName = "Salad"; price = 50; break;
        default:
            cout << "Invalid choice" << endl;
            return 0;
    }

    int quantity;
    cin >> quantity;
    if (quantity <= 0) {
        cout << "Invalid quantity" << endl;
        return 0;
    }

    cout << itemName << " x " << quantity << " = " << price * quantity << " EGP" << endl;
    return 0;
}`,
        defaultStdin: '2 3',
        sourceLabel: 'Assignment 6 Q3',
      },
      {
        id: 's5-q4',
        titleEn: 'Q4: Days of Week (Fall-Through)',
        titleAr: 'واجب 6 (4): أيام الأسبوع و Fall-Through',
        descEn: 'Uses two switch blocks — second groups Weekend (1,7) and Working day (2..6)!',
        descAr: 'يستخدم switch ثانية لتجميع الإجازة (1,7) وأيام العمل (2..6) بدون break بينها!',
        code: `#include <iostream>
using namespace std;

int main() {
    int day;
    cin >> day;

    switch (day) {
        case 1: cout << "Saturday"; break;
        case 2: cout << "Sunday"; break;
        case 3: cout << "Monday"; break;
        case 4: cout << "Tuesday"; break;
        case 5: cout << "Wednesday"; break;
        case 6: cout << "Thursday"; break;
        case 7: cout << "Friday"; break;
        default:
            cout << "Invalid day number" << endl;
            return 0;
    }

    switch (day) {
        case 1:
        case 7:
            cout << " - Weekend" << endl;
            break;
        case 2: case 3: case 4: case 5: case 6:
            cout << " - Working day" << endl;
            break;
    }
    return 0;
}`,
        defaultStdin: '7',
        sourceLabel: 'Assignment 6 Q4',
      },
      {
        id: 's5-q5',
        titleEn: 'Q5: Language Greeting (switch — Assignment 6)',
        titleAr: 'واجب 6 (5): التحية حسب اللغة (switch)',
        descEn: 'Official Assignment 6 Q5 & Quiz 3 Model E Q1 — converts if/else if into switch with case-insensitive grouping.',
        descAr: 'الحل الرسمي لواجب 6 (سؤال 5) وكويز 3 نموذج E — يحوّل if إلى switch للحروف E/F/A.',
        code: `#include <iostream>
using namespace std;

int main() {
    char lang;
    cin >> lang;
    switch (lang) {
        case 'E':
        case 'e':
            cout << "Hello" << endl;
            break;
        case 'F':
        case 'f':
            cout << "Bonjour" << endl;
            break;
        case 'A':
        case 'a':
            cout << "Marhaba" << endl;
            break;
        default:
            cout << "Language not supported" << endl;
    }
    return 0;
}`,
        defaultStdin: 'A',
        sourceLabel: 'Assignment 6 Q5 / Quiz 3 E',
      },
      {
        id: 's5-q6',
        titleEn: 'Q6: Traffic Light (Case-Insensitive switch)',
        titleAr: 'واجب 6 (6): إشارة المرور (switch)',
        descEn: 'Groups uppercase and lowercase char cases using fall-through.',
        descAr: 'يجمع الحروف الكبيرة والصغيرة معًا باستخدام fall-through.',
        code: `#include <iostream>
using namespace std;

int main() {
    char c;
    cin >> c;
    switch (c) {
        case 'R':
        case 'r':
            cout << "Stop" << endl;
            break;
        case 'Y':
        case 'y':
            cout << "Get ready" << endl;
            break;
        case 'G':
        case 'g':
            cout << "Go" << endl;
            break;
        default:
            cout << "Invalid color" << endl;
    }
    return 0;
}`,
        defaultStdin: 'y',
        sourceLabel: 'Assignment 6 Q6',
      },
      {
        id: 's5-q7',
        titleEn: 'Q7: Library Card Borrow Limit (if/else if)',
        titleAr: 'واجب 6 (7): حد الاستعارة لبطاقة المكتبة',
        descEn: 'Official Assignment 6 Q7 & Quiz 3 Model G Q1 — includes case 4 AND invalid card check!',
        descAr: 'الحل الرسمي لواجب 6 (سؤال 7) وكويز 3 نموذج G — يشمل النوع 4 وفحص البطاقة غير الصالحة.',
        code: `#include <iostream>
using namespace std;

int main() {
    int type;
    cin >> type;
    if (type == 1 || type == 2) {
        cout << "Borrow limit: 10 books" << endl;
    } else if (type == 3) {
        cout << "Borrow limit: 15 books" << endl;
    } else if (type == 4) {
        cout << "Borrow limit: 3 books" << endl;
    } else {
        cout << "Invalid card type" << endl;
    }
    return 0;
}`,
        defaultStdin: '2',
        sourceLabel: 'Assignment 6 Q7 / Quiz 3 G',
      },
      {
        id: 's5-q8',
        titleEn: 'Q8: Currency Exchange (if/else if)',
        titleAr: 'واجب 6 (8): تحويل العملات (if / else if)',
        descEn: 'Official Assignment 6 Q8 & Quiz 3 Model H Q2 — converts D/E/R to EGP using ||.',
        descAr: 'الحل الرسمي لواجب 6 (سؤال 8) وكويز 3 نموذج H — تحويل الدولار واليورو والريال للجنيه.',
        code: `#include <iostream>
using namespace std;

int main() {
    char currency;
    int amount;
    cin >> currency >> amount;

    int rate = 0;
    if (currency == 'D' || currency == 'd') rate = 48;
    else if (currency == 'E' || currency == 'e') rate = 52;
    else if (currency == 'R' || currency == 'r') rate = 13;
    else {
        cout << "Invalid currency" << endl;
        return 0;
    }
    cout << "You get: " << amount * rate << " EGP" << endl;
    return 0;
}`,
        defaultStdin: 'e 20',
        sourceLabel: 'Assignment 6 Q8 / Quiz 3 H',
      },
      {
        id: 's5-marks-switch',
        titleEn: 'Grades with switch(marks / 10) Trick (Lab 07)',
        titleAr: 'حيلة switch (marks / 10) للتقديرات (لاب 07)',
        descEn: 'Official Lec 7 / Lab 07 g4-4 trick turning 0–100 ranges into discrete switch cases!',
        descAr: 'حيلة محاضرة 7 ولاب 07 لتحويل نطاقات الدرجات إلى حالات switch بالقسمة على 10.',
        code: `#include <iostream>
using namespace std;

int main() {
    int marks;
    cin >> marks;
    switch (marks / 10) {
        case 10:
        case 9: cout << "Grade: A" << endl; break;
        case 8: cout << "Grade: B" << endl; break;
        case 7: cout << "Grade: C" << endl; break;
        case 6: cout << "Grade: D" << endl; break;
        default: cout << "Grade: F" << endl;
    }
    return 0;
}`,
        defaultStdin: '85',
        sourceLabel: 'Lec 7 / Lab 07 g4-4',
      },
      {
        id: 's5-wages',
        titleEn: 'Weekly Wages with Overtime (Quiz 3 Model I)',
        titleAr: 'كويز 3 نموذج I: حساب الأجر الأسبوعي والساعات الإضافية',
        descEn: 'Official Quiz 3 Model I / Lec 7 solution — hours over 40 paid at 1.5× rate! Try 50 10.',
        descAr: 'الحل الرسمي من كويز 3 نموذج I ومحاضرة 7: أي ساعة فوق 40 تُحسب بـ 1.5× الأجر.',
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
        defaultStdin: '50 10',
        sourceLabel: 'Quiz 3 · Model I',
      },
      {
        id: 's5-seasons',
        titleEn: 'Seasons by Month (Quiz 3 Model D)',
        titleAr: 'كويز 3 نموذج D: فصول السنة باستخدام switch',
        descEn: 'Groups 3 months per season cleanly using intentional switch fall-through.',
        descAr: 'تجميع 3 أشهر لكل فصل باستخدام Fall-through المقصود في switch.',
        code: `#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    switch (m) {
        case 12: case 1: case 2:
            cout << "Winter" << endl; break;
        case 3: case 4: case 5:
            cout << "Spring" << endl; break;
        case 6: case 7: case 8:
            cout << "Summer" << endl; break;
        case 9: case 10: case 11:
            cout << "Autumn" << endl; break;
        default:
            cout << "Invalid month" << endl;
    }
    return 0;
}`,
        defaultStdin: '12',
        sourceLabel: 'Quiz 3 · Model D',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-5-1',
        titleEn: 'Assignment = Instead of == Inside if',
        titleAr: 'استخدام = بدل == داخل if',
        promptEn: 'Fix the condition so input "3" prints "NO" and input "5" prints "YES".',
        promptAr: 'أصلح الشرط ليطبع المدخل 3 كلمة NO والمدخل 5 كلمة YES.',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    if (x = 5)
        cout << "YES" << endl;
    else
        cout << "NO" << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;
    if (x == 5)
        cout << "YES" << endl;
    else
        cout << "NO" << endl;
    return 0;
}`,
        hintEn: 'Change = to == inside if (...).',
        hintAr: 'غيّر = إلى == داخل شرط if.',
        testCases: [
          { stdin: '5', expectedOutput: 'YES' },
          { stdin: '3', expectedOutput: 'NO' },
        ],
        sourceLabel: 'Classic C++ Trap',
      },
      {
        id: 'dbg-5-2',
        titleEn: 'Missing break Causes Fall-Through Bug',
        titleAr: 'نسيان break داخل switch',
        promptEn: 'Fix the switch so input "1" prints ONLY "One" and input "2" prints ONLY "Two".',
        promptAr: 'أصلح switch ليطبع المدخل 1 كلمة One فقط والمدخل 2 كلمة Two فقط.',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    switch (n) {
        case 1:
            cout << "One";
        case 2:
            cout << "Two";
        default:
            cout << "Other";
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    switch (n) {
        case 1:
            cout << "One";
            break;
        case 2:
            cout << "Two";
            break;
        default:
            cout << "Other";
    }
    return 0;
}`,
        hintEn: 'Add `break;` at the end of case 1 and case 2.',
        hintAr: 'أضف `break;` في نهاية `case 1` و `case 2`.',
        testCases: [
          { stdin: '1', expectedOutput: 'One' },
          { stdin: '2', expectedOutput: 'Two' },
          { stdin: '9', expectedOutput: 'Other' },
        ],
        sourceLabel: 'Assignment 6',
      },
      {
        id: 'dbg-5-3',
        titleEn: 'Even/Odd Condition Bug',
        titleAr: 'خطأ في شرط الزوجي والفردي',
        promptEn: 'Fix the condition so input "10" prints "EVEN" and "7" prints "ODD".',
        promptAr: 'أصلح الشرط ليطبع 10 كلمة EVEN ويطبع 7 كلمة ODD.',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n / 2 == 0)
        cout << "EVEN";
    else
        cout << "ODD";
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0)
        cout << "EVEN";
    else
        cout << "ODD";
    return 0;
}`,
        hintEn: 'To check evenness, check the remainder `n % 2 == 0`, not division `n / 2`.',
        hintAr: 'لفحص الزوجي نستخدم باقي القسمة n % 2 == 0 وليس القسمة n / 2.',
        testCases: [
          { stdin: '10', expectedOutput: 'EVEN' },
          { stdin: '7', expectedOutput: 'ODD' },
        ],
        sourceLabel: 'Revision Sheet G.2',
      },
      {
        id: 'dbg-5-4',
        titleEn: 'Quiz 3 Model A: Food Order (3 Bugs!)',
        titleAr: 'كويز 3 نموذج A: طلب المطعم (3 أخطاء!)',
        promptEn: 'Fix all 3 bugs (1 syntax + 2 logic) so input "1 2" prints "Pizza x 2", "2 0" prints "Invalid quantity", and "3 4" prints "Pasta x 4".',
        promptAr: 'أصلح الأخطاء الثلاثة (خطأ نحوي + خطأين منطقيين) ليطبع "1 2" الناتج "Pizza x 2"، و"2 0" الناتج "Invalid quantity"، و"3 4" الناتج "Pasta x 4".',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int choice, qty;
    cin >> choice >> qty;

    if (qty = 0) {
        cout << "Invalid quantity" << endl;
        return 0;
    }

    switch (choice) {
        case 1:
            cout << "Pizza x " << qty << endl;
        case 2:
            cout << "Burger x " << qty << endl;
            break;
        case 3
            cout << "Pasta x " << qty << endl;
            break;
        case 4:
            cout << "Salad x " << qty << endl;
            break;
        default:
            cout << "Invalid choice" << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int choice, qty;
    cin >> choice >> qty;

    if (qty <= 0) {
        cout << "Invalid quantity" << endl;
        return 0;
    }

    switch (choice) {
        case 1:
            cout << "Pizza x " << qty << endl;
            break;
        case 2:
            cout << "Burger x " << qty << endl;
            break;
        case 3:
            cout << "Pasta x " << qty << endl;
            break;
        case 4:
            cout << "Salad x " << qty << endl;
            break;
        default:
            cout << "Invalid choice" << endl;
    }
    return 0;
}`,
        hintEn: 'Fix (1) `if (qty = 0)` → `if (qty <= 0)`, (2) add `break;` after case 1, (3) add `:` after `case 3`.',
        hintAr: 'أصلح: (1) `if (qty = 0)` إلى `if (qty <= 0)`، (2) أضف `break;` بعد case 1، (3) أضف `:` بعد `case 3`.',
        testCases: [
          { stdin: '1 2', expectedOutput: 'Pizza x 2' },
          { stdin: '2 0', expectedOutput: 'Invalid quantity' },
          { stdin: '2 -3', expectedOutput: 'Invalid quantity' },
          { stdin: '3 4', expectedOutput: 'Pasta x 4' },
        ],
        sourceLabel: 'Quiz 3 · Model A Q3',
      },
    ],
    outputChallenges: [
      {
        id: 'out-5-1',
        titleEn: 'Stray Semicolon After if (Lec 7 / Lab 07)',
        titleAr: 'فخ الفاصلة المنقوطة الشاردة بعد if (لاب 07)',
        code: `#include <iostream>
using namespace std;

int main() {
    int score = 40;
    char grade = 'F';
    if (score >= 60);
    grade = 'P';
    cout << grade;
    return 0;
}`,
        stdin: '',
        expectedOutput: 'P',
        explanationEn: 'The semicolon `;` after `if (score >= 60);` creates an EMPTY body! So `grade = \'P\';` executes unconditionally and prints P!',
        explanationAr: 'الفاصلة المنقوطة بعد `if (score >= 60);` تنهي الشرط بجسم فارغ، فيُنفَّذ `grade = \'P\';` دائمًا ويطبع P!',
        sourceLabel: 'Lec 7 / Lab 07 g2-2',
      },
      {
        id: 'out-5-2',
        titleEn: 'switch Fall-Through Trap',
        titleAr: 'فخ غياب break داخل switch',
        code: `#include <iostream>
using namespace std;

int main() {
    int k = 2;
    switch (k) {
        case 1: cout << "A";
        case 2: cout << "B";
        case 3: cout << "C"; break;
        default: cout << "D";
    }
    return 0;
}`,
        stdin: '',
        expectedOutput: 'BC',
        explanationEn: 'Enters case 2, prints "B", has NO break so falls through into case 3, prints "C", then hits break!',
        explanationAr: 'يدخل عند case 2 ويطبع B، ولعدم وجود break يكمل لـ case 3 ويطبع C ثم يتوقف عند break.',
        sourceLabel: 'Assignment 6 Concept',
      },
      {
        id: 'out-5-3',
        titleEn: 'Library Card OR Logic (Assignment 6 Q7)',
        titleAr: 'بطاقة المكتبة (واجب 6 سؤال 7)',
        code: `#include <iostream>
using namespace std;

int main() {
    int type = 2;
    if (type == 1 || type == 2)
        cout << "Borrow limit: 10 books";
    else if (type == 3)
        cout << "Borrow limit: 15 books";
    else if (type == 4)
        cout << "Borrow limit: 3 books";
    else
        cout << "Invalid card type";
    return 0;
}`,
        stdin: '',
        expectedOutput: 'Borrow limit: 10 books',
        explanationEn: 'type == 2 makes (type == 1 || type == 2) true → prints "Borrow limit: 10 books". Invalid numbers like 6 hit the final else!',
        explanationAr: 'قيمة type هي 2، إذن الشرط (type == 1 || type == 2) يتحقق ← يطبع "Borrow limit: 10 books" وأي رقم خاطئ يذهب لـ else.',
        sourceLabel: 'Assignment 6 Q7',
      },
      {
        id: 'out-5-4',
        titleEn: 'Dangling else Pairing Trap (Lab 07 g3-1)',
        titleAr: 'فخ else المعلقة (Dangling else — لاب 07)',
        code: `#include <iostream>
using namespace std;

int main() {
    int a = 5;
    if (a > 0)
        if (a > 10) cout << "X";
        else cout << "Y";
    return 0;
}`,
        stdin: '',
        expectedOutput: 'Y',
        explanationEn: 'else ALWAYS pairs with the nearest unmatched if (`a > 10`). Since 5 > 0 is true and 5 > 10 is false, it prints "Y"!',
        explanationAr: 'ترتبط else بأقرب if غير مرتبطة (`a > 10`). ولأن 5 > 0 صحيح و 5 > 10 خطأ، يُطبع "Y"!',
        sourceLabel: 'Lab 07 g3-1',
      },
      {
        id: 'out-5-5',
        titleEn: 'Quiz 3 Model D: Wrong else-if Condition Order',
        titleAr: 'كويز 3 نموذج D: أثر ترتيب شروط else if',
        code: `#include <iostream>
using namespace std;

int main() {
    int s = 75;
    if (s >= 60) cout << "D";
    else if (s >= 70) cout << "C";
    else cout << "F";
    return 0;
}`,
        stdin: '',
        expectedOutput: 'D',
        explanationEn: 'Because 75 >= 60 is checked FIRST and is true, "D" prints and the rest of the else-if chain is skipped!',
        explanationAr: 'لأن الشرط الأول (75 >= 60) تحقق أولًا، يُطبع D وتُتجاهل باقي فروع else if!',
        sourceLabel: 'Quiz 3 · Model D Q2',
      },
    ],
    workedExamples: [
      {
        id: 'ex-5-1',
        titleEn: 'Converting switch → if/else if (Currency Exchange)',
        titleAr: 'تحويل switch إلى if / else if (تحويل العملة)',
        sectionRef: '5.2',
        givenEn: 'switch (currency) with D/d→48, E/e→52, R/r→13.',
        givenAr: 'تحويل برنامج العملات من switch إلى if / else if.',
        requiredEn: 'Write equivalent if/else if using ||.',
        requiredAr: 'اكتب الكود المكافئ باستخدام if/else if و ||.',
        formulaOrCode: `char currency = 'e';
int amount = 20, rate = 0;
if (currency == 'D' || currency == 'd') rate = 48;
else if (currency == 'E' || currency == 'e') rate = 52;
else if (currency == 'R' || currency == 'r') rate = 13;
else { cout << "Invalid currency"; return 0; }
cout << "You get: " << amount * rate << " EGP" << endl;`,
        isCode: true,
        steps: [
          { labelEn: 'Step 1', labelAr: 'الخطوة 1', content: 'Replace grouped fall-through cases (case \'D\': case \'d\':) with || condition.' },
          { labelEn: 'Step 2', labelAr: 'الخطوة 2', content: 'Replace default: with final else block.' },
        ],
        answerEn: 'Input e, amount 20 → You get: 1040 EGP.',
        answerAr: 'المدخل e والمبلغ 20 ← الناتج You get: 1040 EGP.',
      },
    ],
    misconceptions: [
      {
        mythEn: 'if (0 <= x <= 100) checks if x is between 0 and 100.',
        mythAr: 'كتابة if (0 <= x <= 100) تفحص هل x بين 0 و 100.',
        factEn: 'In C++, (0 <= x) becomes 0 or 1, which is ALWAYS <= 100! Always write (x >= 0 && x <= 100).',
        factAr: 'خطأ فادح! في C++ يُحسب (0 <= x) كـ 0 أو 1، وكلاهما أقل من 100 دائمًا! الصحيح: (x >= 0 && x <= 100).',
      },
      {
        mythEn: 'You can use switch on double scores like case >= 90:.',
        mythAr: 'يمكن استخدام switch مع شروط مثل case >= 90:.',
        factEn: 'switch only compares equality against constant int/char values — use if/else if for ranges!',
        factAr: 'جملة switch تقارن قيم int أو char ثابتة فقط — للنطاقات استخدم if/else if.',
      },
      {
        mythEn: 'Putting a semicolon after if (score >= 60); is harmless.',
        mythAr: 'وضع فاصلة منقوطة بعد شرط if (score >= 60); لا يؤثر.',
        factEn: 'It ends the if statement immediately with an EMPTY body — the next line ALWAYS executes even if the condition is false!',
        factAr: 'تُنهي جملة if بجسم فارغ، فيُنفَّذ السطر التالي دائمًا حتى لو كان الشرط خطأ!',
      },
      {
        mythEn: "if (c == 'Y' || 'y') checks whether c is 'Y' or 'y'.",
        mythAr: "الشرط if (c == 'Y' || 'y') يفحص هل c تساوي Y أو y.",
        factEn: "WRONG! 'y' alone is a non-zero ASCII code (121 = true), so the whole condition is ALWAYS true! Write (c == 'Y' || c == 'y').",
        factAr: "خطأ! القيمة 'y' وحدها تساوي رقم ASCII غير صفري (true دائمًا). الصحيح: (c == 'Y' || c == 'y').",
      },
    ],
    checklist: [
      { id: 'c5-1', textEn: 'Write range checks with && and validation with ||', textAr: 'أكتب فحص النطاق بـ && والقيم المرفوضة بـ ||' },
      { id: 'c5-2', textEn: 'Use switch with break and intentional fall-through', textAr: 'أستخدم switch مع break وتجميع الحالات (fall-through)' },
      { id: 'c5-3', textEn: 'Convert smoothly between if/else if and switch', textAr: 'أحوّل بسهولة بين if/else if و switch' },
    ],
    quiz: [
      {
        id: 'q5-1', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 Model B / Lab 07',
        questionEn: 'Which data type CANNOT be used directly in a C++ switch expression?',
        questionAr: 'أي نوع بيانات لا يمكن استخدامه داخل جملة switch في C++؟',
        optionsEn: ['int', 'char', 'double', 'Both int and char'],
        optionsAr: ['int', 'char', 'double', 'كل من int و char'],
        correctIndex: 2,
        explanationEn: 'switch only accepts integral types (int, char, enum) — not floating-point double/float.',
        explanationAr: 'switch تقبل الأعداد الصحيحة و char فقط، ولا تقبل double أو float.',
      },
      {
        id: 'q5-2', chapterId: 5, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lec 7 / Lab 07',
        questionEn: 'What happens if you omit `break;` at the end of a matching `case` in switch?',
        questionAr: 'ماذا يحدث إذا نسيت كتابة `break;` في نهاية case متحققة؟',
        optionsEn: ['Compile error', 'Execution falls through to the next case', 'Program exits immediately', 'Nothing prints'],
        optionsAr: ['خطأ كومبايل', 'يكمل التنفيذ في الـ case التالية (Fall-through)', 'ينهي البرنامج فورًا', 'لا يطبع شيئًا'],
        correctIndex: 1,
        explanationEn: 'Without break, C++ falls through into the following cases until a break or closing brace.',
        explanationAr: 'بدون break يستمر التنفيذ في الحالات التالية حتى يجد break أو نهاية switch.',
      },
      {
        id: 'q5-3', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model A Q2',
        questionEn: 'Which condition correctly checks that score is between 0 and 100 (inclusive)?',
        questionAr: 'أي شرط يفحص بشكل صحيح أن score بين 0 و 100 (شاملاً الطرفين)؟',
        optionsEn: ['0 <= score <= 100', 'score >= 0 && score <= 100', 'score >= 0 || score <= 100', 'score == 0 && 100'],
        optionsAr: ['0 <= score <= 100', 'score >= 0 && score <= 100', 'score >= 0 || score <= 100', 'score == 0 && 100'],
        correctIndex: 1,
        explanationEn: 'Use logical AND (&&) to require both lower and upper bounds.',
        explanationAr: 'نستخدم && لضمان تحقق الحدين الأدنى والأعلى معًا.',
      },
      {
        id: 'q5-4', chapterId: 5, track: 'cpp', sourceTag: 'revision', sourceLabel: 'Revision Sheet G.2',
        questionEn: 'What is the output printed by this C++ program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    if (x % 2 == 0) cout << "even";
    else cout << "odd";
    return 0;
}`,
        optionsEn: ['odd', 'even', '0', 'Error'],
        optionsAr: ['odd', 'even', '0', 'خطأ'],
        correctIndex: 1,
        explanationEn: '10 % 2 equals 0, so the condition is true and it prints "even".',
        explanationAr: 'باقي قسمة 10 على 2 يساوي 0 ← يطبع even.',
      },
      {
        id: 'q5-5', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model A',
        questionEn: 'What is the output printed by the following switch statement?',
        questionAr: 'ما هو الناتج الذي تطبعه جملة switch التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 3;
    switch (x) {
        case 1: cout << "A";
        case 2: cout << "B"; break;
        case 3: cout << "C";
        case 4: cout << "D"; break;
        default: cout << "E";
    }
    return 0;
}`,
        optionsEn: ['C', 'CD', 'CDE', 'D'],
        optionsAr: ['C', 'CD', 'CDE', 'D'],
        correctIndex: 1,
        explanationEn: 'x = 3 jumps to case 3 (prints C), has no break so falls into case 4 (prints D), then hits break → "CD".',
        explanationAr: 'عند x = 3 يطبع C وبدون break يكمل لـ case 4 ويطبع D ثم يتوقف عند break ← "CD".',
      },
      {
        id: 'q5-6', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model C',
        questionEn: "Which condition is true ONLY when char `c` is uppercase `'Y'` or lowercase `'y'`?",
        questionAr: "أي شرط يكون صحيحًا فقط عندما يكون الحرف `c` هو `'Y'` أو `'y'`؟",
        optionsEn: ["if (c == 'Y' || 'y')", "if (c == 'Y' || c == 'y')", 'if (c == "Y" || c == "y")', "if (c = 'Y' || c = 'y')"],
        optionsAr: ["if (c == 'Y' || 'y')", "if (c == 'Y' || c == 'y')", 'if (c == "Y" || c == "y")', "if (c = 'Y' || c = 'y')"],
        correctIndex: 1,
        explanationEn: "You must repeat `c ==` on both sides and use single quotes for char. `'y'` alone is always true, double quotes are strings, and `=` assigns.",
        explanationAr: "يجب تكرار `c ==` في الطرفين مع علامات تنصيص مفردة للحرف.",
      },
      {
        id: 'q5-7', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model D',
        questionEn: 'What is the output printed by this case-sensitive switch statement?',
        questionAr: 'ما هو الناتج الذي تطبعه جملة switch التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    char g = 'b';
    switch (g) {
        case 'A': cout << 1; break;
        case 'B': cout << 2; break;
        case 'C': cout << 3; break;
        default: cout << 4;
    }
    return 0;
}`,
        optionsEn: ['1', '2', '3', '4'],
        optionsAr: ['1', '2', '3', '4'],
        correctIndex: 3,
        explanationEn: "Lowercase `'b'` does NOT match uppercase `'B'`, so execution runs `default:` and prints 4.",
        explanationAr: "الحرف الصغير `'b'` لا يطابق الحرف الكبير `'B'`، فيُنفّذ `default:` ويطبع 4.",
      },
      {
        id: 'q5-8', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model C',
        questionEn: 'What is the output printed by these two independent if statements?',
        questionAr: 'ما هو الناتج الذي تطبعه جملتا if المستقلتان التاليتان؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 8;
    if (x % 2 == 0) cout << "E";
    if (x > 5) cout << "B";
    else cout << "S";
    return 0;
}`,
        optionsEn: ['E', 'EB', 'ES', 'B'],
        optionsAr: ['E', 'EB', 'ES', 'B'],
        correctIndex: 1,
        explanationEn: '8 % 2 == 0 prints E, and the separate second if (8 > 5) prints B → "EB".',
        explanationAr: 'الشرط الأول يطبع E، والثاني مستقل ويطبع B ← "EB".',
      },
      {
        id: 'q5-9', chapterId: 5, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lec 7 / Lab 07 g2-1',
        questionEn: "What is printed by the following logical expression with ASCII character comparison?",
        questionAr: 'ما القيمة التي يطبعها التعبير المنطقي التالي (بمقارنة حروف ASCII)؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    cout << ((24 >= 35) || ('A' < 'B'));
    return 0;
}`,
        optionsEn: ['0', '1', 'A', 'Compile error'],
        optionsAr: ['0', '1', 'A', 'خطأ كومبايل'],
        correctIndex: 1,
        explanationEn: "(24 >= 35) is false, but 'A' (65) < 'B' (66) is true, so false || true = true (prints 1).",
        explanationAr: "(24 >= 35) خطأ، لكن 'A' (65) < 'B' (66) صح، إذن false || true = 1.",
      },
      {
        id: 'q5-10', chapterId: 5, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model K Q1',
        questionEn: 'A shop gives a 20% discount when `total >= 500`. Which formula computes the FINAL price to pay after the 20% discount?',
        questionAr: 'متجر يعطي خصم 20% عندما يكون `total >= 500`. أي معادلة تحسب السعر النهائي بعد خصم 20%؟',
        optionsEn: ['total * 0.2', 'total * 0.8', 'total - 20', 'total / 0.2'],
        optionsAr: ['total * 0.2', 'total * 0.8', 'total - 20', 'total / 0.2'],
        correctIndex: 1,
        explanationEn: 'A 20% discount means you pay 80% of the total (`total * 0.8`, NOT `total * 0.2` which is only the discount amount!).',
        explanationAr: 'خصم 20% يعني أنك تدفع 80% من السعر (`total * 0.8`)، وليس `total * 0.2` (الذي يمثل قيمة الخصم فقط!).',
      },
      {
        id: 'q5-11', chapterId: 5, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lec 7 / Lab 07 g4-4',
        questionEn: 'What is printed by the following `switch (marks / 10)` program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج `switch (marks / 10)` التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int marks = 85;
    switch (marks / 10) {
        case 10: case 9: cout << "A"; break;
        case 8: cout << "B"; break;
        case 7: cout << "C"; break;
        default: cout << "F";
    }
    return 0;
}`,
        optionsEn: ['A', 'B', 'C', 'F'],
        optionsAr: ['A', 'B', 'C', 'F'],
        correctIndex: 1,
        explanationEn: 'Integer division `85 / 10 = 8`, which matches `case 8:` and prints B.',
        explanationAr: 'القسمة الصحيحة `85 / 10 = 8`، فتطابق `case 8:` وتطبع B.',
      },
    ],
  },

  // ===================== MODULE 6 =====================
  {
    id: 6,
    track: 'cpp',
    moduleCode: 'C++ 6',
    accent: 'from-amber-500 to-orange-600',
    titleEn: 'Loops & Repetition (for / while / do-while)',
    titleAr: 'حلقات التكرار (for / while / do-while)',
    subtitleEn: 'for/while/do-while, Nested Loops, Digit Tricks, Factorial/Prime & Loop Conversion',
    subtitleAr: 'الحلقات الثلاث، الحلقات المتداخلة، استخراج الأرقام، المضروب والأولي والتحويل بين الحلقات',
    overviewEn:
      'Stop repeating code manually! Master for, while, and do-while, PLUS nested loops (star triangles & multiplication grids), digit extraction (n % 10 & n / 10), factorial with long long, prime/palindrome checks, and converting for ↔ while ↔ do-while from Practical Quiz Models O–R!',
    overviewAr:
      'توقّف عن تكرار الكود يدويًا! افهم الحلقات الثلاث، الحلقات المتداخلة (مثلث النجوم وجدول الضرب)، تفكيك الأرقام بـ % 10 و / 10، المضروب باستخدام long long، فحص الأولي والـ Palindrome، وتحويل الحلقات (for ↔ while ↔ do-while) من نماذج الكويز العملي O–R!',
    sourceNote: {
      en: 'Grounded in Lec 7 (W8&&9), Lab 07 (W9), Lab 08 (W10 Loop Practice), Quiz 3 (Models I–R) & Revision Sheet H.2.',
      ar: 'مبني على محاضرة 7 (W8&&9)، لاب 07 (W9)، لاب 08 (W10)، كويز 3 (نماذج I–R)، وشيت المراجعة H.2.',
    },
    labTitleEn: 'Loop Tracer & Interactive Runner',
    labTitleAr: 'كومبايلر ومتتبع حلقات التكرار',
    labDescEn: 'Watch iteration counters, accumulators (sum), break, and continue in real time.',
    labDescAr: 'تابع قيم العداد i والمجموع sum لحظة بلحظة داخل الحلقات.',
    sections: [
      {
        number: '6.1',
        titleEn: 'Choosing the Right Loop: for vs while vs do-while',
        titleAr: 'متى نستخدم for ومتى while ومتى do-while؟',
        summaryEn: 'Pick the loop that matches your problem naturally.',
        summaryAr: 'اختيار الحلقة المناسبة يجعل الكود أوضح وأسهل في التتبع.',
        keyPointsEn: [
          'for (init; cond; update): best when you KNOW how many times to repeat (e.g., 1 to 10). Note: a variable declared inside `for (int i = 0; ...)` exists ONLY inside that loop!',
          'while (cond): checks condition BEFORE running — may run 0 times if condition starts false (great for unknown iteration counts like Collatz!).',
          'do { ... } while (cond);: runs body FIRST, checks condition AFTER — ALWAYS runs at least 1 time! Ideal for menus & input validation (`do { cin >> n; } while (n < 1 || n > 10);`). Don’t forget `;` at the end!',
        ],
        keyPointsAr: [
          'for (بداية; شرط; تحديث): الأفضل عندما يكون عدد التكرارات معروفًا مسبقًا. لاحظ أن المتغير المعرّف داخل `for (int i = 0; ...)` يقتصر نطاقه على الحلقة فقط!',
          'while (شرط): تفحص الشرط أولًا — قد لا تُنفَّذ ولا مرة لو الشرط خطأ من البداية (مثالية لعدد تكرارات غير معروف مسبقًا مثل مسألة Collatz).',
          'do { ... } while (شرط);: تنفّذ الجسم أولًا ثم تفحص الشرط — تعمل مرة واحدة على الأقل! مثالية للقوائم وفحص صحة المدخلات (`do { cin >> n; } while (n < 1 || n > 10);`). لا تنسَ `;` في الآخر!',
        ],
      },
      {
        number: '6.2',
        titleEn: 'Controlling Loops: break vs continue',
        titleAr: 'التحكم داخل الحلقة: break و continue',
        summaryEn: 'Alter loop flow cleanly without messy nested flags.',
        summaryAr: 'تحكم في مسار التكرار باستخدام break و continue.',
        keyPointsEn: [
          'break: STOPS the entire loop immediately and jumps after the loop.',
          'continue: SKIPS the rest of the current iteration — in `for`, it jumps to the UPDATE step then checks the condition; in `while`/`do-while`, it jumps DIRECTLY to the condition check (watch out for infinite loops if the update is below `continue;`!).',
          'Infinite Loop Trap: forgetting to update the loop variable inside while (i <= 5) runs forever!',
        ],
        keyPointsAr: [
          'break: تُنهي الحلقة بالكامل فورًا وتخرج بعدها.',
          'continue: تتخطى باقي الدورة الحالية فقط — في `for` تقفز إلى خطوة التحديث ثم الشرط، أما في `while`/`do-while` فتقفز للشرط مباشرة (احذر من الحلقة اللانهائية لو كان تحديث العداد أسفل `continue;`!).',
          'فخ الحلقة اللانهائية: نسيان تحديث العداد (مثل i++;) داخل while يجعل البرنامج يدور للأبد!',
        ],
      },
      {
        number: '6.3',
        titleEn: 'Nested for Loops & Patterns (Lab 08 & Quiz 3)',
        titleAr: 'الحلقات المتداخلة (Nested Loops) وأنماط الطباعة',
        summaryEn: 'Put one loop inside another to draw 2D shapes, star triangles, and multiplication grids.',
        summaryAr: 'وضع حلقة داخل أخرى لبناء أشكال ثنائية الأبعاد مثل مثلث النجوم وجدول الضرب.',
        codeSnippet: `int lines = 4;
for (int i = 1; i <= lines; i++) {   // Outer loop: rows
    for (int j = 1; j <= i; j++) {   // Inner loop: columns in row i
        cout << "*";
    }
    cout << endl;                    // Move to next row after inner loop!
}`,
        keyPointsEn: [
          'Outer loop controls the ROWS; inner loop runs completely for EACH row to print columns.',
          'Dependent inner limit (`j <= i`) draws a growing triangle; countdown outer loop (`i = rows; i >= 1; i--`) draws a shrinking triangle; fixed limit (`j <= cols`) draws an r × c rectangle or n × n multiplication grid.',
          'Total inner executions = outer runs × inner runs (e.g., 4×5 rectangle runs 20 times).',
          'Always place `cout << endl;` AFTER the inner loop (inside the outer loop), NOT inside the inner loop!',
        ],
        keyPointsAr: [
          'الحلقة الخارجية تتحكم في الصفوف (Rows)، والداخلية تنفَّذ بالكامل لكل صف لطباعة الأعمدة.',
          'شرط داخلي معتمد على الخارجي (`j <= i`) يرسم مثلثًا متصاعدًا، والعد التنازلي (`i--`) يرسم مثلثًا مقلوبًا، والشرط الثابت يرسم مستطيلًا أو جدول ضرب `n × n`.',
          'إجمالي مرات تنفيذ الجسم الداخلي = مرات الخارجي × مرات الداخلي (مثلاً مستطيل 4×5 ينفّذ 20 مرة).',
          'احرص دائمًا على كتابة `cout << endl;` بعد الحلقة الداخلية وليس بداخلها!',
        ],
      },
      {
        number: '6.4',
        titleEn: 'Classic Loop Applications & Converting for ↔ while ↔ do-while',
        titleAr: 'تطبيقات الحلقات الشهيرة والتحويل بين for و while و do-while',
        summaryEn: 'Core patterns tested heavily in Lab 07, Lab 08, and Practical Quiz Models O–R.',
        summaryAr: 'أهم الأنماط التي جاءت في لاب 07 ولاب 08 ونماذج الكويز العملي O–R.',
        keyPointsEn: [
          'Factorial: validate negative input first (`0! = 1`), initialize `long long fact = 1;` (NOT 0!) and multiply `fact *= i;` — use `long long` to prevent `int` overflow.',
          'Average of N items: divide by `double(N)` (e.g., `sum / 5.0` for 5 grades or `sum / 6.0` for 6) — NOT integer `sum / n`!',
          'Digit extraction (Lab 08): `n % 10` gets the LAST digit, and `n /= 10` removes it. (Use `do-while` to count digits so input `0` gives 1 digit!)',
          'Conditional counter inside a loop (Quiz 3 Model M Q3 / Lec 7): pair `for` with `if` to count matching items (e.g., hot days `temp > 25`, or separate `sumEven` and `sumOdd`).',
          'Loop conversion (Practical Quiz O–R): move `for` init before `while`, keep condition inside `while (...)`, and put update at the END of the body.',
        ],
        keyPointsAr: [
          'المضروب (Factorial): تحقق من الأرقام السالبة أولًا (`0! = 1`)، وابدأ بـ `long long fact = 1;` (وليس 0!) لمنع الـ Overflow.',
          'متوسط N عنصرًا: اقسم على قيمة `double` (مثل `sum / 5.0` لـ 5 درجات أو `(double)sum / n`) — وليس قسمة `int`!',
          'تفكيك الأرقام (لاب 08): `n % 10` يعطي آخر رقم و `n /= 10` يحذفه (استخدم `do-while` عند عد الأرقام كي يُحسب الصفر رقمًا واحدًا).',
          'العدّاد الشرطي داخل الحلقة (كويز 3 نموذج M ومحاضرة 7): اجمع `for` مع `if` لعدّ العناصر المطابقة (مثل عدد الأيام الحارة `temp > 25` أو فصل `sumEven` و `sumOdd`).',
          'التحويل بين الحلقات (الكويز العملي O–R): انقل قيمة البداية قبل `while`، وأبقِ الشرط بداخلها، وانقل التحديث لنهاية جسم الحلقة.',
        ],
      },
    ],
    rules: [
      {
        id: 'r6-loops',
        syntax: 'for (int i = 1; i <= n; i++) { ... }\ndo { ... } while (again == \'y\');',
        titleEn: 'Loop Structures & Controls',
        titleAr: 'صيغ حلقات التكرار',
        sectionRef: '6.1',
        summaryEn: 'Every loop needs: Initialization, Condition, and Update.',
        summaryAr: 'أي حلقة تحتاج 3 أركان: قيمة بداية، شرط استمرار، وتحديث يمنع التكرار اللانهائي.',
        symbols: [
          { symbol: 'for', meaningEn: 'Pre-test counter loop', meaningAr: 'حلقة عداد معروف عدد مراتها' },
          { symbol: 'while', meaningEn: 'Pre-test loop (0+ runs)', meaningAr: 'تفحص أولًا (0 أو أكثر)' },
          { symbol: 'do...while();', meaningEn: 'Post-test loop (1+ runs; ends with ;)', meaningAr: 'تفحص بعد التنفيذ (مرة واحدة على الأقل)' },
          { symbol: 'break;', meaningEn: 'Exit loop completely', meaningAr: 'تخرج من الحلقة تمامًا' },
          { symbol: 'continue;', meaningEn: 'Skip to next iteration', meaningAr: 'تتخطى الدورة الحالية فقط' },
        ],
      },
    ],
    starters: [
      {
        id: 's6-for',
        titleEn: 'Sum 1..N with for Loop',
        titleAr: 'جمع الأعداد من 1 إلى N بحلقة for',
        descEn: 'Step through the accumulator pattern (sum += i).',
        descAr: 'تتبّع فكرة المتغير التراكمي sum += i خطوة بخطوة.',
        code: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    cout << "Sum 1.." << n << " = " << sum << endl;
    return 0;
}`,
        defaultStdin: '5',
        sourceLabel: 'Core C++',
      },
      {
        id: 's6-calc-do',
        titleEn: 'Calculator Menu (do-while — Revision Sheet H.2)',
        titleAr: 'الآلة الحاسبة المتكررة do-while (شيت المراجعة H.2)',
        descEn: 'Exact loop pattern from Revision Sheet Section H Q2. Enter: 10 + 5 y 20 / 4 n',
        descAr: 'نمط الآلة الحاسبة الرسمي من شيت المراجعة! المدخلات التجريبية جاهزة.',
        code: `#include <iostream>
using namespace std;

double add(double a, double b)      { return a + b; }
double subtract(double a, double b) { return a - b; }
double multiply(double a, double b) { return a * b; }
double divide(double a, double b)   { return a / b; }

int main() {
    double num1, num2;
    char op, again;
    do {
        cin >> num1 >> op >> num2;
        switch (op) {
            case '+': cout << num1 << " + " << num2 << " = " << add(num1, num2) << endl; break;
            case '-': cout << num1 << " - " << num2 << " = " << subtract(num1, num2) << endl; break;
            case '*': cout << num1 << " * " << num2 << " = " << multiply(num1, num2) << endl; break;
            case '/':
                if (num2 == 0) cout << "Error: cannot divide by zero!" << endl;
                else cout << num1 << " / " << num2 << " = " << divide(num1, num2) << endl;
                break;
            default: cout << "Error: invalid operator!" << endl;
        }
        cin >> again;
    } while (again == 'y' || again == 'Y');
    cout << "Goodbye!" << endl;
    return 0;
}`,
        defaultStdin: '10 + 5 y 20 / 4 n',
        sourceLabel: 'Revision Sheet H.2',
      },
      {
        id: 's6-factorial',
        titleEn: 'Factorial with long long (Quiz 3 Model I)',
        titleAr: 'كويز 3 نموذج I: حساب المضروب (Factorial)',
        descEn: 'Official Quiz 3 Model I solution using long long to avoid overflow. Try 5 or 12!',
        descAr: 'الحل الرسمي من كويز 3 نموذج I باستخدام long long لمنع الـ Overflow.',
        code: `#include <iostream>
using namespace std;

int main() {
    int number;
    long long factorial = 1;
    cin >> number;
    for (int i = 1; i <= number; i++) {
        factorial = factorial * i;
    }
    cout << "Factorial = " << factorial << endl;
    return 0;
}`,
        defaultStdin: '5',
        sourceLabel: 'Quiz 3 · Model I',
      },
      {
        id: 's6-triangle',
        titleEn: 'Nested Loops: Star Triangle (Quiz 3 Model N)',
        titleAr: 'كويز 3 نموذج N: مثلث النجوم (حلقات متداخلة)',
        descEn: 'Outer loop walks rows; inner loop prints i stars per row.',
        descAr: 'الحلقة الخارجية للصفوف والداخلية لطباعة i من النجوم في كل صف.',
        code: `#include <iostream>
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
        defaultStdin: '4',
        sourceLabel: 'Quiz 3 · Model N',
      },
      {
        id: 's6-digits',
        titleEn: 'Digit Reverse & Palindrome (Lab 08 Ex 6)',
        titleAr: 'لاب 08: عكس الرقم وفحص Palindrome',
        descEn: 'Uses do-while + % 10 / 10 to reverse digits and check if number reads the same backwards! Try 121 or 1234.',
        descAr: 'يستخدم do-while مع % 10 و / 10 لعكس الرقم وفحصه. جرّب 121 أو 1234!',
        code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int original = n, rev = 0, sum = 0;
    do {
        int d = n % 10;
        sum += d;
        rev = rev * 10 + d;
        n /= 10;
    } while (n > 0);
    cout << "Sum=" << sum << " Rev=" << rev << " ";
    cout << (rev == original ? "YES" : "NO") << endl;
    return 0;
}`,
        defaultStdin: '121',
        sourceLabel: 'Lab 08 Ex 2 & 6',
      },
      {
        id: 's6-prime',
        titleEn: 'Prime Number Checker (Lab 08 Ex 8)',
        titleAr: 'لاب 08: فحص العدد الأولي (Prime)',
        descEn: 'Uses a bool flag and for loop to check divisors from 2 to n-1. Try 17 and 18.',
        descAr: 'يستخدم متغير flag من نوع bool للتحقق من القواسم. جرّب 17 و 18!',
        code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool prime = (n >= 2);
    for (int i = 2; i < n; i++) {
        if (n % i == 0) {
            prime = false;
            break;
        }
    }
    cout << (prime ? "PRIME" : "NOT PRIME") << endl;
    return 0;
}`,
        defaultStdin: '17',
        sourceLabel: 'Lab 08 Ex 8',
      },
      {
        id: 's6-multgrid',
        titleEn: 'Multiplication Grid & Total Sum (Lab 08 Ex 10)',
        titleAr: 'لاب 08: جدول الضرب المتداخل n × n والمجموع',
        descEn: 'Official Lab 08 Ex 10 nested loop printing an n × n multiplication grid plus total sum!',
        descAr: 'الحل الرسمي لـ Lab 08 Ex 10 لطباعة جدول ضرب n × n مع مجموع كل القيم.',
        code: `#include <iostream>
using namespace std;

int main() {
    int n, total = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            int p = i * j;
            cout << p << "\\t";
            total += p;
        }
        cout << endl;
    }
    cout << "Sum: " << total << endl;
    return 0;
}`,
        defaultStdin: '4',
        sourceLabel: 'Lab 08 Ex 10',
      },
      {
        id: 's6-collatz',
        titleEn: 'Collatz Steps with while (Lab 08 Ex 3)',
        titleAr: 'لاب 08: خطوات Collatz بحلقة while',
        descEn: 'Classic unknown-iteration while loop: if even divide by 2, if odd 3*n + 1, until n == 1! Try 6.',
        descAr: 'مثال شهير لـ while بعدد خطوات غير معروف: لو زوجي نقسم على 2 ولو فردي 3*n+1 حتى يصل إلى 1.',
        code: `#include <iostream>
using namespace std;

int main() {
    int n, steps = 0;
    cin >> n;
    while (n != 1) {
        if (n % 2 == 0) n = n / 2;
        else n = 3 * n + 1;
        steps++;
    }
    cout << "Steps = " << steps << endl;
    return 0;
}`,
        defaultStdin: '6',
        sourceLabel: 'Lab 08 Ex 3',
      },
      {
        id: 's6-validate',
        titleEn: 'do-while Input Validation (Lab 08 Ex 4)',
        titleAr: 'لاب 08: التحقق من صحة المدخل بـ do-while',
        descEn: 'Repeats reading until n is in 1..10 using out-of-range || condition. Try stdin "0 15 7"!',
        descAr: 'يعيد القراءة طالما الرقم خارج النطاق 1..10 باستخدام ||. جرّب "0 15 7"!',
        code: `#include <iostream>
using namespace std;

int main() {
    int n;
    do {
        cin >> n;
    } while (n < 1 || n > 10);
    cout << "Valid: " << n << endl;
    return 0;
}`,
        defaultStdin: '0 15 7',
        sourceLabel: 'Lab 08 Ex 4',
      },
      {
        id: 's6-hotdays',
        titleEn: 'Hot Days Counter (Quiz 3 Model M Q3)',
        titleAr: 'كويز 3 نموذج M: عدّاد الأيام الحارة داخل حلقة',
        descEn: 'Counts how many days had temperature > 25 inside a for loop with validation.',
        descAr: 'يعدّ عدد الأيام التي تجاوزت حرارتها 25 درجة داخل حلقة for.',
        code: `#include <iostream>
using namespace std;

int main() {
    int days;
    cin >> days;
    if (days <= 0) {
        cout << "Invalid days" << endl;
        return 0;
    }
    int hot = 0, temp;
    for (int i = 1; i <= days; i++) {
        cin >> temp;
        if (temp > 25) hot++;
    }
    cout << "Hot days = " << hot << endl;
    return 0;
}`,
        defaultStdin: '4 22 30 25 28',
        sourceLabel: 'Quiz 3 · Model M Q3',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-6-1',
        titleEn: 'Missing Semicolon After do-while',
        titleAr: 'نسيان الفاصلة المنقوطة بعد do-while',
        promptEn: 'Fix the do-while syntax so it prints: 1 2 3',
        promptAr: 'أصلح صيغة do-while ليطبع: 1 2 3',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int i = 1;
    do {
        cout << i << " ";
        i++;
    } while (i <= 3)
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int i = 1;
    do {
        cout << i << " ";
        i++;
    } while (i <= 3);
    return 0;
}`,
        hintEn: 'do { ... } while (...); MUST end with a semicolon (;).',
        hintAr: 'جملة do { ... } while (...); يجب أن تنتهي بفاصلة منقوطة ;.',
        testCases: [{ stdin: '', expectedOutput: '1 2 3' }],
        sourceLabel: 'Lec 7 / Lab 08',
      },
      {
        id: 'dbg-6-2',
        titleEn: 'Off-By-One Loop Bug',
        titleAr: 'خطأ في حد الحلقة (Off-By-One)',
        promptEn: 'Fix the loop condition so it prints the sum of 1+2+3+4+5 = 15.',
        promptAr: 'أصلح شرط الحلقة ليطبع مجموع الأعداد من 1 إلى 5 = 15.',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i < 5; i++) {
        sum += i;
    }
    cout << sum;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
    }
    cout << sum;
    return 0;
}`,
        hintEn: 'Change `i < 5` to `i <= 5` to include 5.',
        hintAr: 'غيّر الشرط من i < 5 إلى i <= 5 ليشمل العدد 5.',
        testCases: [{ stdin: '', expectedOutput: '15' }],
        sourceLabel: 'Core C++',
      },
      {
        id: 'dbg-6-3',
        titleEn: 'Quiz 3 Model J: Fix Average Integer Division',
        titleAr: 'كويز 3 نموذج J: إصلاح متوسط 5 درجات',
        promptEn: 'Fix the division so input "80 85 90 92 84" prints exactly: 86.2',
        promptAr: 'أصلح القسمة ليطبع متوسط الدرجات "80 85 90 92 84" النتيجة الدقيقة: 86.2',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int grade, sum = 0;
    for (int i = 1; i <= 5; i++) {
        cin >> grade;
        sum += grade;
    }
    cout << sum / 5 << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int grade, sum = 0;
    for (int i = 1; i <= 5; i++) {
        cin >> grade;
        sum += grade;
    }
    cout << sum / 5.0 << endl;
    return 0;
}`,
        hintEn: 'Divide by `5.0` instead of `5` so C++ keeps the decimal fraction!',
        hintAr: 'اقسم على `5.0` بدلًا من `5` حتى لا تُحذف العلامة العشرية!',
        testCases: [{ stdin: '80 85 90 92 84', expectedOutput: '86.2' }],
        sourceLabel: 'Quiz 3 · Model J',
      },
      {
        id: 'dbg-6-4',
        titleEn: 'Fix Infinite while Loop (Lab 07 g5-5)',
        titleAr: 'إصلاح حلقة while اللانهائية (لاب 07)',
        promptEn: 'Add the missing update so the loop prints: 1 2 3 4',
        promptAr: 'أضف التحديث المفقود داخل while ليطبع البرنامج: 1 2 3 4',
        buggyCode: `#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i <= 4) {
        cout << i << " ";
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i <= 4) {
        cout << i << " ";
        i++;
    }
    return 0;
}`,
        hintEn: 'Add `i++;` inside the while body so `i` eventually exceeds 4.',
        hintAr: 'أضف `i++;` داخل جسم حلقة while حتى يتغير العداد وتتوقف الحلقة.',
        testCases: [{ stdin: '', expectedOutput: '1 2 3 4' }],
        sourceLabel: 'Lab 07 · g5-5',
      },
    ],
    outputChallenges: [
      {
        id: 'out-6-1',
        titleEn: 'Loop with continue',
        titleAr: 'تتبع حلقة for مع continue',
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue;
        cout << i << " ";
    }
    return 0;
}`,
        stdin: '',
        expectedOutput: '1 2 4 5',
        explanationEn: 'When i == 3, continue skips cout and jumps to i++. So 3 is skipped.',
        explanationAr: 'عند i == 3 تتخطى continue الطباعة وتنتقل للرقم التالي، فيُطبع 1 2 4 5.',
        sourceLabel: 'Core C++',
      },
      {
        id: 'out-6-2',
        titleEn: 'do-while Runs Once Even When False',
        titleAr: 'حلقة do-while تعمل مرة حتى لو الشرط خطأ',
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    do {
        cout << x;
    } while (x < 5);
    return 0;
}`,
        stdin: '',
        expectedOutput: '10',
        explanationEn: 'do-while executes the body FIRST, printing 10, THEN checks (10 < 5) which is false and exits.',
        explanationAr: 'تنفذ الجسم أولًا فتطبع 10، ثم تفحص الشرط (10 < 5) فتجده خطأ وتخرج.',
        sourceLabel: 'Core C++',
      },
      {
        id: 'out-6-3',
        titleEn: 'Nested Loop: 3-Row Star Triangle',
        titleAr: 'حلقة متداخلة: مثلث نجوم من 3 صفوف',
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
        stdin: '',
        expectedOutput: '*\n**\n***',
        explanationEn: 'Row 1 prints 1 star, row 2 prints 2 stars, row 3 prints 3 stars.',
        explanationAr: 'الصف 1 يطبع نجمة، الصف 2 نجمتين، الصف 3 ثلاث نجوم.',
        sourceLabel: 'Lab 07 / Quiz 3 N',
      },
      {
        id: 'out-6-4',
        titleEn: 'Quiz 3 Model L: Countdown Loop',
        titleAr: 'كويز 3 نموذج L: عد تنازلي Liftoff!',
        code: `#include <iostream>
using namespace std;

int main() {
    int n = 3;
    for (int i = n; i >= 1; i--) {
        cout << i << endl;
    }
    cout << "Liftoff!" << endl;
    return 0;
}`,
        stdin: '',
        expectedOutput: '3\n2\n1\nLiftoff!',
        explanationEn: 'Counts down 3, 2, 1 each on its own line, then prints "Liftoff!" after the loop ends.',
        explanationAr: 'يطبع 3 ثم 2 ثم 1 في أسطر منفصلة ثم يطبع "Liftoff!" بعد انتهاء الحلقة.',
        sourceLabel: 'Quiz 3 · Model L',
      },
      {
        id: 'out-6-5',
        titleEn: 'Lab 08: Sum of Digits Trace',
        titleAr: 'لاب 08: جمع خانات الرقم',
        code: `#include <iostream>
using namespace std;

int main() {
    int n = 1234, sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    cout << sum;
    return 0;
}`,
        stdin: '',
        expectedOutput: '10',
        explanationEn: 'Extracts 4 + 3 + 2 + 1 = 10 using `% 10` and `/= 10`.',
        explanationAr: 'يستخرج الأرقام 4 + 3 + 2 + 1 = 10 باستخدام `% 10` و `/= 10`.',
        sourceLabel: 'Lab 08 Ex 2',
      },
      {
        id: 'out-6-6',
        titleEn: 'Shrinking Star Triangle (Lec 7)',
        titleAr: 'مثلث النجوم المقلوب التنازلي (محاضرة 7)',
        code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 3; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
        stdin: '',
        expectedOutput: '***\n**\n*',
        explanationEn: 'Outer loop counts DOWN (3, 2, 1), so row 1 prints 3 stars, row 2 prints 2, row 3 prints 1.',
        explanationAr: 'الحلقة الخارجية تعد تنازليًا (3، 2، 1)، فتُطبع 3 نجوم ثم نجمتان ثم نجمة واحدة.',
        sourceLabel: 'Lec 7 · EX.stars',
      },
    ],
    workedExamples: [
      {
        id: 'ex-6-1',
        titleEn: 'Trace Table for while Loop',
        titleAr: 'جدول تتبع لحلقة while',
        sectionRef: '6.1',
        givenEn: 'int i = 1, s = 0; while (i <= 4) { s += i; i++; }',
        givenAr: 'تتبع قيم i و s في كل دورة حتى يتوقف الشرط.',
        requiredEn: 'Find final s.',
        requiredAr: 'أوجد القيمة النهائية للمتغير s.',
        formulaOrCode: 'i=1→s=1 | i=2→s=3 | i=3→s=6 | i=4→s=10 | i=5 (STOP)',
        steps: [
          { labelEn: 'Iter 1', labelAr: 'الدورة 1', content: 'i=1 ≤ 4: s = 0+1 = 1, i becomes 2.' },
          { labelEn: 'Iter 2', labelAr: 'الدورة 2', content: 'i=2 ≤ 4: s = 1+2 = 3, i becomes 3.' },
          { labelEn: 'Iter 3', labelAr: 'الدورة 3', content: 'i=3 ≤ 4: s = 3+3 = 6, i becomes 4.' },
          { labelEn: 'Iter 4', labelAr: 'الدورة 4', content: 'i=4 ≤ 4: s = 6+4 = 10, i becomes 5 → stops.' },
        ],
        answerEn: 's = 10',
        answerAr: 's = 10',
      },
    ],
    misconceptions: [
      {
        mythEn: 'while and do-while behave identically.',
        mythAr: 'لا يوجد فرق بين while و do-while.',
        factEn: 'while can run 0 times (pre-test). do-while ALWAYS runs at least 1 time (post-test).',
        factAr: 'while قد تعمل 0 مرة، أما do-while فتعمل مرة واحدة على الأقل دائمًا.',
      },
      {
        mythEn: 'Adding a semicolon after while (x > 0); is fine.',
        mythAr: 'وضع فاصلة منقوطة بعد while (x > 0); أمر طبيعي.',
        factEn: 'It creates an EMPTY loop body — if x > 0, the loop runs forever because the update block is never reached!',
        factAr: 'ينشئ حلقة فارغة لا نهائية لأن التحديث داخل `{}` لن يُنفَّذ أبدًا!',
      },
      {
        mythEn: 'Writing i = i++; safely increments i by 1.',
        mythAr: 'كتابة i = i++; تزيد المتغير i بمقدار 1 بشكل سليم.',
        factEn: 'No! In C++ `i = i++;` is a bug/undefined pattern — simply write `i++;`!',
        factAr: 'خطأ! الصيغة الصحيحة في C++ هي `i++;` فقط بدون إسنادها لنفسها.',
      },
    ],
    checklist: [
      { id: 'c6-1', textEn: 'Choose correctly between for, while, and do-while', textAr: 'أختار الحلقة المناسبة للمشكلة' },
      { id: 'c6-2', textEn: 'Trace break vs continue and avoid infinite loops', textAr: 'أتتبع break و continue وأمنع الحلقات اللانهائية' },
    ],
    quiz: [
      {
        id: 'q6-1', chapterId: 6, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 07 · g5-1',
        questionEn: 'Which loop is GUARANTEED to execute its body at least once?',
        questionAr: 'أي حلقة تكرار مضمون أنها تُنفَّذ مرة واحدة على الأقل؟',
        optionsEn: ['for', 'while', 'do-while', 'if'],
        optionsAr: ['for', 'while', 'do-while', 'if'],
        correctIndex: 2,
        explanationEn: 'do-while checks its condition at the bottom AFTER running the body once.',
        explanationAr: 'حلقة do-while تفحص الشرط في النهاية بعد تنفيذ الجسم مرة على الأقل.',
      },
      {
        id: 'q6-2', chapterId: 6, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Core C++',
        questionEn: 'Which statement skips ONLY the current iteration of a loop?',
        questionAr: 'أي أمر يتخطى الدورة الحالية فقط ويكمل باقي الحلقة؟',
        optionsEn: ['break;', 'continue;', 'return 0;', 'exit;'],
        optionsAr: ['break;', 'continue;', 'return 0;', 'exit;'],
        correctIndex: 1,
        explanationEn: 'continue skips to the next iteration; break exits the entire loop.',
        explanationAr: 'الأمر continue يتخطى الدورة الحالية؛ بينما break تُنهي الحلقة تمامًا.',
      },
      {
        id: 'q6-3', chapterId: 6, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Core C++',
        questionEn: 'What is the output printed by the following loop?',
        questionAr: 'ما هو الناتج الذي تطبعه الحلقة التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue;
        cout << i << " ";
    }
    return 0;
}`,
        optionsEn: ['1 2 3 4 5', '1 2 4 5', '1 2', '3 4 5'],
        optionsAr: ['1 2 3 4 5', '1 2 4 5', '1 2', '3 4 5'],
        correctIndex: 1,
        explanationEn: 'When i == 3, continue skips cout and jumps to i++, printing 1 2 4 5.',
        explanationAr: 'عندما i == 3 يتخطى الأمر continue الطباعة وينتقل لـ i++، فيُطبع 1 2 4 5.',
      },
      {
        id: 'q6-4', chapterId: 6, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lec 7 / Lab 08',
        questionEn: 'What is the output printed by this do-while loop?',
        questionAr: 'ما هو الناتج الذي تطبعه حلقة do-while التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    do {
        cout << x;
    } while (x < 5);
    return 0;
}`,
        optionsEn: ['Nothing prints', '10', '5', 'Infinite loop'],
        optionsAr: ['لا يطبع شيئًا', '10', '5', 'حلقة لا نهائية'],
        correctIndex: 1,
        explanationEn: 'do-while executes the body first (printing 10), then checks (10 < 5) which is false and exits.',
        explanationAr: 'تنفّذ do-while الجسم مرة واحدة أولًا فتطبع 10، ثم تفحص الشرط (10 < 5) فتجده خطأ وتخرج.',
      },
      {
        id: 'q6-5', chapterId: 6, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 07 (W9)',
        questionEn: 'How many times does the loop execute (what value is printed)?',
        questionAr: 'كم مرة تعمل الحلقة التالية (ما القيمة المطبوعة)؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int c = 0;
    for (int i = 1; i < 20; i += 2) {
        c++;
    }
    cout << c;
    return 0;
}`,
        optionsEn: ['9', '10', '11', '20'],
        optionsAr: ['9', '10', '11', '20'],
        correctIndex: 1,
        explanationEn: 'Visits odd numbers 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 → exactly 10 iterations.',
        explanationAr: 'تمر بالأعداد الفردية من 1 إلى 19 ← بالضبط 10 تكرارات.',
      },
      {
        id: 'q6-6', chapterId: 6, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model I',
        questionEn: 'What is the output printed by this factorial program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج المضروب (Factorial) التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    long long f = 1;
    for (int i = 1; i <= n; i++) {
        f *= i;
    }
    cout << f;
    return 0;
}`,
        optionsEn: ['24', '120', '15', '720'],
        optionsAr: ['24', '120', '15', '720'],
        correctIndex: 1,
        explanationEn: '5! = 1 × 2 × 3 × 4 × 5 = 120.',
        explanationAr: 'مضروب 5 = 1 × 2 × 3 × 4 × 5 = 120.',
      },
      {
        id: 'q6-7', chapterId: 6, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Practical Quiz · Model R',
        questionEn: 'What is the exact output printed by this while loop?',
        questionAr: 'ما هو الناتج الذي تطبعه حلقة while التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i <= 5) {
        cout << i * i << " ";
        i++;
    }
    return 0;
}`,
        optionsEn: ['1 2 3 4 5', '1 4 9 16 25', '2 4 6 8 10', '1 4 9 16'],
        optionsAr: ['1 2 3 4 5', '1 4 9 16 25', '2 4 6 8 10', '1 4 9 16'],
        correctIndex: 1,
        explanationEn: 'Prints squares of 1..5: 1, 4, 9, 16, 25.',
        explanationAr: 'يطبع مربعات الأعداد من 1 إلى 5: 1 4 9 16 25.',
      },
      {
        id: 'q6-8', chapterId: 6, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 08 (W10)',
        questionEn: 'What is printed by the following digit-extraction snippet?',
        questionAr: 'ما هو الناتج الذي يطبعه كود تفكيك الرقم التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int n = 1234;
    cout << n % 10 << " " << n / 10;
    return 0;
}`,
        optionsEn: ['1 234', '4 123', '4 123.4', '34 12'],
        optionsAr: ['1 234', '4 123', '4 123.4', '34 12'],
        correctIndex: 1,
        explanationEn: '`n % 10` extracts the last digit (4), and integer `n / 10` removes it (123).',
        explanationAr: 'العامل `% 10` يستخرج آخر رقم (4)، والقسمة الصحيحة `/ 10` تحذفه (123).',
      },
      {
        id: 'q6-9', chapterId: 6, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 08 Ex 5',
        questionEn: 'Why is `do-while` preferred over `while (n > 0)` when counting the digits of a non-negative integer `n`?',
        questionAr: 'لماذا نفضّل `do-while` على `while (n > 0)` عند حساب عدد خانات رقم غير سالب `n`؟',
        optionsEn: ['do-while runs faster', 'For input n = 0, while (n > 0) gives 0 digits instead of 1', 'while cannot use /= 10', 'do-while needs no semicolon'],
        optionsAr: ['لأن do-while أسرع', 'لأنه عند إدخال n = 0 تعطي while (n > 0) صفر خانات بدل خانة واحدة', 'لأن while لا تدعم /= 10', 'لأن do-while لا تحتاج فاصلة منقوطة'],
        correctIndex: 1,
        explanationEn: 'The number 0 has 1 digit. A `do-while` executes once before checking `n > 0`, correctly counting 1 digit.',
        explanationAr: 'الرقم 0 يتكون من خانة واحدة؛ و `do-while` تعمل مرة قبل الفحص فتحسبها خانة واحدة بدقة.',
      },
      {
        id: 'q6-10', chapterId: 6, track: 'cpp', sourceTag: 'quiz', sourceLabel: 'Quiz 3 · Model K / P',
        questionEn: 'What is printed by the following nested multiplication loop?',
        questionAr: 'ما هو الناتج الذي تطبعه الحلقة المتداخلة التالية؟',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 2; i++) {
        for (int j = 1; j <= 3; j++) {
            sum += i * j;
        }
    }
    cout << sum;
    return 0;
}`,
        optionsEn: ['12', '18', '6', '15'],
        optionsAr: ['12', '18', '6', '15'],
        correctIndex: 1,
        explanationEn: 'Row i=1 adds 1+2+3 = 6; Row i=2 adds 2+4+6 = 12. Total = 6 + 12 = 18.',
        explanationAr: 'الصف i=1 يضيف 1+2+3=6، والصف i=2 يضيف 2+4+6=12 ← المجموع 18.',
      },
    ],
  },

  // ===================== MODULE 7 =====================
  {
    id: 7,
    track: 'cpp',
    moduleCode: 'C++ 7',
    accent: 'from-emerald-500 to-cyan-500',
    titleEn: 'Functions, Scope, Defaults, Overloading & Call by Reference',
    titleAr: 'الدوال، النطاق، الافتراضيات، Overloading والاستدعاء بالمرجع (&)',
    subtitleEn: '<cmath>, Prototypes, Value vs Reference (&), Scope/Shadowing, Defaults & Overloading',
    subtitleAr: '<cmath>، النماذج الأولية، Value مقابل Reference، النطاق، القيم الافتراضية و Overloading',
    overviewEn:
      'Master EVERY official CAI115 Functions topic from Lec 8 (W10&&11), Lab 09 (W11) & Lec 9 (W13): <cmath> library helpers, prototypes, returning multiple values via &, Call by Value vs Reference, local/global variable shadowing, rightmost default parameters, function overloading rules, and the ternary ?: operator!',
    overviewAr:
      'أتقن كل مواضيع الدوال الرسمية من محاضرة 8 (W10&&11) ولاب 09 (W11) ومحاضرة 9 (W13): مكتبة <cmath>، الـ Prototypes، الاستدعاء بالقيمة والمرجع (&)، نطاق المتغيرات (Scope/Shadowing)، المعاملات الافتراضية، Function Overloading، والعامل الثلاثي ?:!',
    sourceNote: {
      en: 'Grounded in Lec 8 (W10&&11 Functions), Lab 09 (W11), Lec 9 (W13 Call by Value/Reference) & Revision Sheet Section H.',
      ar: 'مبني بالكامل على محاضرة 8 (W10&&11) ولاب 09 (W11) ومحاضرة 9 (W13) وشيت المراجعة قسم H.',
    },
    labTitleEn: 'Call by Value vs Reference Memory Visualizer',
    labTitleAr: 'مختبر الدوال والذاكرة (Value مقابل Reference &)',
    labDescEn: 'Step through main() → function() and WATCH the glowing "& → main.x" alias link in Memory Watch!',
    labDescAr: 'نفّذ الكود خطوة بخطوة وشاهد علامة الربط المباشر "& ← main.x" في شاشة الذاكرة!',
    sections: [
      {
        number: '7.1',
        titleEn: 'Writing & Calling Functions',
        titleAr: 'كتابة واستدعاء الدوال (Functions)',
        summaryEn: 'A function bundles a reusable task with a return type, name, parameters, and body.',
        summaryAr: 'الدالة تجمع مهمة محددة لتستدعيها في أي وقت بدون إعادة كتابة الكود.',
        codeSnippet: `int sum(int a, int b) {     // Function definition
    return a + b;
}
int main() {
    int result = sum(5, 8); // Function call -> 13
    cout << result << endl;
    return 0;
}`,
        keyPointsEn: [
          'Use a return type (`int`, `double`, `char`, `bool`, `string`) when the function computes and returns a value (e.g., `bool isEven(int n)` or `bool isPrime(int n)` from Lab 09 Group 6).',
          'Use `void` when the function performs an action (prints or mutates reference params) without returning a value. You MAY use bare `return;` inside a `void` function to exit early, and you CANNOT assign a `void` call to a variable (`int x = printLine(10);` is a compile error!).',
          'Argument order matters (Lec 8): `raiseToPower(2, 3)` returns `8`, whereas `raiseToPower(3, 2)` returns `9`!',
          'Define helper functions above main(), or declare a prototype above main().',
        ],
        keyPointsAr: [
          'استخدم نوع إرجاع (`int`, `double`, `char`, `bool`, `string`) إذا كانت الدالة تعيد نتيجة عبر `return` (مثل دوال `bool isEven` و `bool isPrime` في لاب 09).',
          'استخدم `void` إذا كانت الدالة لا تعيد قيمة؛ ويمكن كتابة `return;` مبكرًا داخل دالة `void` للخروج منها، ولكن ممنوع إسناد استدعاء `void` لمتغير (`int x = printLine(10);` يعطي خطأ كومبايل!).',
          'ترتيب المعاملات مهم (محاضرة 8): `raiseToPower(2, 3)` يعطي `8` بينما `raiseToPower(3, 2)` يعطي `9`!',
          'عرّف الدوال المساعدة أعلى main() أو اكتب الـ prototype الخاص بها قبل main().',
        ],
      },
      {
        number: '7.2',
        titleEn: 'Call by Value vs Call by Reference (Lec 9 · W13)',
        titleAr: 'الفرق الحاسم: Call by Value مقابل Call by Reference (محاضرة 9)',
        summaryEn: 'One single ampersand (&) decides whether the caller’s original variable changes!',
        summaryAr: 'رمز واحد فقط وهو (&) يقرر هل سيتغير المتغير الأصلي داخل main() أم سيبقى كما هو!',
        codeSnippet: `void changeValue(int x)  { x = 100; }  // COPY — original unchanged!
void changeRef(int& x)   { x = 100; }  // ALIAS — original becomes 100!`,
        keyPointsEn: [
          'Call by Value — void f(int x): parameter x gets a SEPARATE COPY in memory. Modifying x does NOT change main()\'s variable!',
          'Call by Reference — void f(int& x): parameter x is an ALIAS (another name) for the ORIGINAL variable. Modifying x UPDATES main()\'s variable directly!',
          'Classic use case: void swapValues(int& a, int& b) — MUST use & so the swap survives back in main()!',
          'You CANNOT pass a literal like changeRef(10) to a non-const reference parameter — it needs a real variable!',
        ],
        keyPointsAr: [
          'Call by Value — void f(int x): الدالة تأخذ نسخة مستقلة في مكان آخر بالذاكرة. أي تغيير لـ x لا يؤثر على المتغير الأصلي في main()!',
          'Call by Reference — void f(int& x): المعامل x مجرد اسم آخر لنفس المتغير الأصلي. أي تعديل على x يغيّر الأصل فورًا!',
          'مثال عملي شهير: void swapValues(int& a, int& b) — يجب وضع & حتى يظهر التبديل داخل main().',
          'ممنوع إرسال رقم ثابت مثل changeRef(10) لمعامل مرجعي & — يجب إرسال اسم متغير حقيقي.',
        ],
      },
      {
        number: '7.3',
        titleEn: 'Library Functions (<cmath>), Prototypes & Multiple Outputs',
        titleAr: 'مكتبة الرياضيات (<cmath>)، النماذج الأولية (Prototypes) وإرجاع أكثر من قيمة',
        summaryEn: 'From Lec 8 & Lab 09 — reuse standard math functions, declare before calling, and return multiple outputs via &.',
        summaryAr: 'من محاضرة 8 ولاب 09 — استخدم دوال `<cmath>`، وصرّح بالدالة قبل استدعائها، وأعد عدة نتائج عبر `&`.',
        codeSnippet: `#include <cmath>
int square(int);  // Prototype (parameter name optional!)

int divide(int n, int d, int& rem) {
    rem = n % d;  // Extra output via reference (&)
    return n / d; // Primary return value
}`,
        keyPointsEn: [
          '<cmath> provides: `sqrt(x)`, `pow(x, y)`, `abs(x)`, `floor(x)`, `ceil(x)`.',
          'Parameter vs Argument: **parameter** is the variable in the function definition; **argument** is the value passed in the call.',
          'Top-to-bottom compilation: if a function is defined below `main()`, write its prototype above `main()` (e.g., `int square(int);`).',
          'A function has at most ONE `return` value — use reference parameters (`int&`) to send back multiple outputs (like quotient + remainder; guard against `d == 0` to prevent division by zero!).',
          'Argument Type Checking & Implicit Conversions (Lec 8 Sec 6): calling `void f(int x)` with `\'a\'` converts it to ASCII `97`, with `2.7` truncates to `2`, while passing `"hello"` is a COMPILE ERROR unless overloaded with `const char*`!',
        ],
        keyPointsAr: [
          'توفر `<cmath>` دوال مثل: `sqrt(x)`، `pow(x, y)`، `abs(x)`، `floor(x)`، `ceil(x)`.',
          'الفرق: **Parameter** هو المتغير في تعريف الدالة، و **Argument** هو القيمة المرسلة وقت الاستدعاء.',
          'إذا عرّفت دالة أسفل `main()` فاكتب لها **Prototype** أعلى `main()` مثل `int square(int);`.',
          'الدالة تُرجع قيمة واحدة فقط عبر `return` — ولإخراج أكثر من نتيجة نستخدم معاملات مرجعية (`&`) مع التحقق من `d != 0` عند القسمة.',
          'فحص أنواع المعاملات والتحويل الضمني (محاضرة 8 قسم 6): تمرير `\'a\'` لدالة تأخذ `int` يحوّله إلى `97`، وتمرير `2.7` يقصّه إلى `2`، أما تمرير `"hello"` فيعطي خطأ كومبايل ما لم توجد نسخة `const char*`!',
        ],
      },
      {
        number: '7.4',
        titleEn: 'Variable Scope (Local vs Global) & Shadowing',
        titleAr: 'نطاق المتغيرات (Local مقابل Global) والـ Shadowing',
        summaryEn: 'Where you declare a variable controls who can see and modify it.',
        summaryAr: 'مكان تعريف المتغير يحدد الأماكن المسموح لها برؤيته وتعديله.',
        keyPointsEn: [
          'Local variable: declared inside a function/block — only visible there and destroyed when the block exits.',
          'Global variable: declared outside all functions — visible in every function defined below it (prefer parameters over globals for clean code!).',
          'Shadowing: declaring a local `int limit = 5;` inside a function hides global `int limit = 10;` WITHOUT modifying the global!',
        ],
        keyPointsAr: [
          'المتغير المحلي (Local): يُعرَّف داخل دالة أو `{}` ولا يُرى خارجها.',
          'المتغير العام (Global): يُعرَّف خارج كل الدوال ويُرى في كل دالة مكتوبة أسفله (يفضَّل تمرير المعاملات بدل الاعتماد على globals).',
          'الـ Shadowing: تعريف متغير محلي بنفس اسم متغير عام يُخفي العام مؤقتًا دون تعديل قيمته الأصلية.',
        ],
      },
      {
        number: '7.5',
        titleEn: 'Default Parameters, Overloading & Lec 8 Safe Patterns',
        titleAr: 'المعاملات الافتراضية، Function Overloading وأهم ملاحظات محاضرة 8',
        summaryEn: 'C++ lets you omit trailing arguments, reuse function names with different signatures, and write compact conditionals.',
        summaryAr: 'تسمح C++ بقيم افتراضية في أقصى اليمين، وتكرار اسم الدالة بأنواع أو أعداد معاملات مختلفة.',
        codeSnippet: `int divide(int a, int b = 2) { return a / b; } // Default rightmost!
int maxOf(int a, int b) { return (a > b) ? a : b; } // Ternary ?:
int maxOf(int a, int b, int c) { return maxOf(maxOf(a, b), c); }`,
        keyPointsEn: [
          'Default parameters MUST be placed at the rightmost end (`int f(int a, int b = 2)` ✓; `int f(int a = 2, int b)` ✗). Specify the default ONLY ONCE (in prototype if present, else in definition).',
          'Function Overloading: same name, DIFFERENT parameter count or types. Return type ALONE CANNOT overload!',
          'Ambiguous overload trap: calling `operate(5.0, 2.0)` (`double` literals) when only `int` and `float` overloads exist fails to compile!',
          'Safe C++ fixes (Lec 8): use `num % 2 != 0` (NOT `== 1`) because `-3 % 2 == -1`, use `long long` for `12^10`, and use `const char*` for string literal params.',
        ],
        keyPointsAr: [
          'المعاملات الافتراضية يجب أن تكون في أقصى اليمين فقط وتُكتب مرة واحدة (في الـ prototype إن وجد).',
          'الـ Overloading: نفس الاسم بعدد أو نوع معاملات مختلف — نوع الإرجاع وحده لا يكفي!',
          'استدعاء `operate(5.0, 2.0)` غامض (Ambiguous) إذا كانت النسخ الموجودة `int` و `float` فقط.',
          'ملاحظات أمان (Lec 8): استخدم `num % 2 != 0` بدل `== 1` لأن `-3 % 2 == -1`، واستخدم `long long` للقوى الكبيرة مثل `12^10`، واستخدم `const char*` لمعاملات النصوص الثابتة (String Literals).',
        ],
      },
    ],
    rules: [
      {
        id: 'r7-ref',
        syntax: 'void f(int x)   // Copy (Value)\nvoid f(int& x)  // Alias (Reference)',
        titleEn: 'Parameter Passing Rules (Week 13)',
        titleAr: 'قواعد تمرير المعاملات (الأسبوع 13)',
        sectionRef: '7.2',
        summaryEn: 'Always check every parameter individually for & when tracing exam code!',
        summaryAr: 'عند تتبع سؤال في الامتحان، افحص كل معامل على حدة: هل يوجد & أم لا؟',
        symbols: [
          { symbol: 'int x', meaningEn: 'Pass by Value: separate copy in memory', meaningAr: 'تمرير بالقيمة: نسخة منفصلة — لا تغيّر الأصل' },
          { symbol: 'int& x', meaningEn: 'Pass by Reference: alias to original variable', meaningAr: 'تمرير بالمرجع: مرتبط بالأصل — يغيّره مباشرة' },
          { symbol: 'void', meaningEn: 'Function returns no value', meaningAr: 'الدالة لا تعيد قيمة (return)' },
          { symbol: 'return v;', meaningEn: 'Sends value v back to the caller', meaningAr: 'يعيد القيمة v لمكان الاستدعاء' },
        ],
      },
      {
        id: 'r7-advanced',
        syntax: 'int f(int a, int b = 2);   |   (a > b) ? a : b   |   sqrt(x), pow(x, y)',
        titleEn: 'Prototypes, Defaults, Overloading & <cmath>',
        titleAr: 'النماذج الأولية، الافتراضيات، Overloading و <cmath>',
        sectionRef: '7.5',
        summaryEn: 'Key function tools from Lec 8 (W10&&11) and Lab 09 (W11).',
        summaryAr: 'أدوات الدوال المتقدمة من محاضرة 8 ولاب 09.',
        symbols: [
          { symbol: 'int f(int);', meaningEn: 'Function prototype (names optional)', meaningAr: 'تصريح مسبق قبل main() (اسم المعامل اختياري)' },
          { symbol: 'b = 2', meaningEn: 'Default argument (rightmost only, once!)', meaningAr: 'قيمة افتراضية (في أقصى اليمين وتُكتب مرة واحدة)' },
          { symbol: 'f(int) / f(double)', meaningEn: 'Valid overload (different param types/count)', meaningAr: 'Overloading صحيح (اختلاف عدد/نوع المعاملات)' },
          { symbol: 'cond ? a : b', meaningEn: 'Ternary operator shorthand for if/else value', meaningAr: 'العامل الثلاثي لاختيار قيمة حسب الشرط' },
          { symbol: '<cmath>', meaningEn: 'sqrt, pow, abs, floor, ceil', meaningAr: 'مكتبة الدوال الرياضية القياسية' },
        ],
      },
    ],
    starters: [
      {
        id: 's7-compare',
        titleEn: 'Week 13: Call by Value vs Reference',
        titleAr: 'الأسبوع 13: مقارنة Value و Reference',
        descEn: 'Step through both calls and watch Memory Watch prove why only one changes number!',
        descAr: 'نفّذ بـ Step وشاهد الذاكرة لتعرف لماذا تتغير number مع & فقط!',
        code: `#include <iostream>
using namespace std;

void byValue(int x) {
    x = 100;
}

void byReference(int& x) {
    x = 100;
}

int main() {
    int number = 10;
    byValue(number);
    cout << "After byValue:     " << number << endl;

    byReference(number);
    cout << "After byReference: " << number << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 9 (W13)',
      },
      {
        id: 's7-swap',
        titleEn: 'Week 13: swapValues(int& a, int& b)',
        titleAr: 'الأسبوع 13: دالة التبديل swapValues بالمرجع',
        descEn: 'Official Week 13 Slide 7 example — try removing & and see it break!',
        descAr: 'المثال الرسمي من شريحة 7 بالأسبوع 13 — جرّب حذف & وشاهد ماذا يحدث!',
        code: `#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 9;
    swapValues(x, y);
    cout << "x = " << x << ", y = " << y << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 9 (W13) · Slide 7',
      },
      {
        id: 's7-sum',
        titleEn: 'Revision Sheet H.1: sum(a, b)',
        titleAr: 'شيت المراجعة H.1: دالة جمع عددين sum',
        descEn: 'Official Revision Sheet Section H Q1 solution.',
        descAr: 'الحل الرسمي للسؤال الأول من شيت المراجعة القسم H.',
        code: `#include <iostream>
using namespace std;

int sum(int a, int b) {
    return a + b;
}

int main() {
    int x, y;
    cin >> x >> y;
    int result = sum(x, y);
    cout << "Sum = " << result << endl;
    return 0;
}`,
        defaultStdin: '12 8',
        sourceLabel: 'Revision Sheet H.1',
      },
      {
        id: 's7-cmath',
        titleEn: 'Lab 09: <cmath> & Function Prototype',
        titleAr: 'لاب 09: مكتبة <cmath> والـ Prototype',
        descEn: 'Computes hypotenuse with sqrt/pow and circle area using a prototype declared above main().',
        descAr: 'يحسب الوتر باستخدام sqrt و pow ومساحة الدائرة مع استخدام Prototype أعلى main().',
        code: `#include <iostream>
#include <cmath>
using namespace std;

double hypotenuse(double a, double b); // Prototype

int main() {
    double a, b;
    cin >> a >> b;
    cout << "Hypotenuse = " << hypotenuse(a, b) << endl;
    cout << "Circle r=2 area = " << 3.14159 * pow(2, 2) << endl;
    return 0;
}

double hypotenuse(double a, double b) {
    return sqrt(pow(a, 2) + pow(b, 2));
}`,
        defaultStdin: '3 4',
        sourceLabel: 'Lab 09 · g1 & g3',
      },
      {
        id: 's7-overload',
        titleEn: 'Lec 8 & Lab 09: Defaults, Overloading & ?: Ternary',
        titleAr: 'محاضرة 8 ولاب 09: الافتراضيات و Overloading والعامل ?:',
        descEn: 'Demonstrates default arguments, overloaded maxOf(2) vs maxOf(3), and multiple outputs via &.',
        descAr: 'يوضح القيم الافتراضية، و Overloading لدالة maxOf، وإرجاع نتيجتين عبر &.',
        code: `#include <iostream>
using namespace std;

int divide(int a, int b = 2) { return a / b; }
int maxOf(int a, int b) { return (a > b) ? a : b; }
int maxOf(int a, int b, int c) { return maxOf(maxOf(a, b), c); }
void sumAndProduct(int a, int b, int& sum, int& prod) {
    sum = a + b;
    prod = a * b;
}

int main() {
    cout << divide(12) << " " << divide(20, 4) << endl;
    cout << "Max = " << maxOf(4, 9, 6) << endl;
    int s = 0, p = 0;
    sumAndProduct(5, 6, s, p);
    cout << "Sum=" << s << " Prod=" << p << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 8 + Lab 09',
      },
      {
        id: 's7-scope',
        titleEn: 'Lab 09: Local vs Global Scope Shadowing',
        titleAr: 'لاب 09: نطاق المتغيرات (Local مقابل Global)',
        descEn: 'Watch how local limit=5 hides global limit=10 without changing it!',
        descAr: 'شاهد كيف يُخفي المتغير المحلي limit=5 المتغير العام limit=10 دون تغييره!',
        code: `#include <iostream>
using namespace std;

int limit = 10; // Global

void show() {
    int limit = 5; // Local (shadows global!)
    cout << "Inside show(): " << limit << endl;
}

int main() {
    show();
    cout << "Inside main(): " << limit << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lab 09 · g5',
      },
      {
        id: 's7-bool-prime',
        titleEn: 'Lab 09: bool Helpers (isEven & isPrime) + Power',
        titleAr: 'لاب 09: دوال bool (isEven و isPrime) و raiseToPower',
        descEn: 'Official Lab 09 Group 6 bool helper functions with early return + Lec 8 raiseToPower.',
        descAr: 'دوال bool الرسمية من لاب 09 (المجموعة 6) مع early return ودالة الأسس من محاضرة 8.',
        code: `#include <iostream>
using namespace std;

bool isEven(int n) {
    return n % 2 == 0;
}

bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i < n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

long long raiseToPower(long long base, int exp) {
    long long res = 1;
    for (int i = 0; i < exp; i++) res *= base;
    return res;
}

int main() {
    cout << "isEven(8)=" << isEven(8) << " isPrime(17)=" << isPrime(17) << endl;
    cout << "2^3=" << raiseToPower(2, 3) << " vs 3^2=" << raiseToPower(3, 2) << endl;
    return 0;
}`,
        defaultStdin: '',
        sourceLabel: 'Lec 8 + Lab 09 g6-4',
      },
    ],
    debugChallenges: [
      {
        id: 'dbg-7-1',
        titleEn: 'Fix swapValues Missing Reference (&)',
        titleAr: 'إصلاح دالة swapValues (نسيان &)',
        promptEn: 'Fix swapValues so x=5 and y=9 swap and print: 9 5',
        promptAr: 'أصلح دالة swapValues ليتم التبديل الفعلي ويطبع: 9 5',
        buggyCode: `#include <iostream>
using namespace std;

void swapValues(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 9;
    swapValues(x, y);
    cout << x << " " << y;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 9;
    swapValues(x, y);
    cout << x << " " << y;
    return 0;
}`,
        hintEn: 'Add `&` to both parameters: `void swapValues(int& a, int& b)`.',
        hintAr: 'أضف علامة & للمعاملين: void swapValues(int& a, int& b).',
        testCases: [{ stdin: '', expectedOutput: '9 5' }],
        sourceLabel: 'Lec 9 (W13) · Slide 7',
      },
      {
        id: 'dbg-7-2',
        titleEn: 'Missing return Statement',
        titleAr: 'نسيان جملة return في دالة ترجع قيمة',
        promptEn: 'Fix add() so input "4 7" prints: 11',
        promptAr: 'أصلح الدالة add() ليطبع المدخل "4 7" النتيجة: 11',
        buggyCode: `#include <iostream>
using namespace std;

int add(int a, int b) {
    int s = a + b;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << add(x, y);
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int add(int a, int b) {
    int s = a + b;
    return s;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << add(x, y);
    return 0;
}`,
        hintEn: 'Add `return s;` inside add().',
        hintAr: 'أضف return s; داخل الدالة add().',
        testCases: [
          { stdin: '4 7', expectedOutput: '11' },
          { stdin: '10 25', expectedOutput: '35' },
        ],
        sourceLabel: 'Lab 09 · g2',
      },
      {
        id: 'dbg-7-3',
        titleEn: 'Lab 09: Fix Average Return Type & Integer Division',
        titleAr: 'لاب 09: إصلاح نوع إرجاع average والقسمة الصحيحة',
        promptEn: 'Fix average() so input "5 2" prints exactly: 3.5',
        promptAr: 'أصلح الدالة average() ليطبع المدخل "5 2" النتيجة: 3.5',
        buggyCode: `#include <iostream>
using namespace std;

int average(int a, int b) {
    return (a + b) / 2;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << average(x, y);
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

double average(int a, int b) {
    return (a + b) / 2.0;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << average(x, y);
    return 0;
}`,
        hintEn: 'Change return type from `int` to `double`, AND change `/ 2` to `/ 2.0`.',
        hintAr: 'غيّر نوع الإرجاع إلى `double` واقسم على `2.0` بدلًا من `2`.',
        testCases: [
          { stdin: '5 2', expectedOutput: '3.5' },
          { stdin: '7 4', expectedOutput: '5.5' },
        ],
        sourceLabel: 'Lab 09 · g2',
      },
      {
        id: 'dbg-7-4',
        titleEn: 'Lec 8: Fix Non-Rightmost Default Parameter',
        titleAr: 'محاضرة 8: إصلاح ترتيب المعامل الافتراضي',
        promptEn: 'Fix the default parameter order in add() so calling add(10) prints: 15',
        promptAr: 'أصلح ترتيب المعامل الافتراضي في دالة add() ليطبع add(10) النتيجة: 15',
        buggyCode: `#include <iostream>
using namespace std;

int add(int a = 5, int b) {
    return a + b;
}

int main() {
    cout << add(10);
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int add(int a, int b = 5) {
    return a + b;
}

int main() {
    cout << add(10);
    return 0;
}`,
        hintEn: 'Default parameters must be at the rightmost end: `int add(int a, int b = 5)`.',
        hintAr: 'المعاملات الافتراضية يجب أن تكون في أقصى اليمين: `int add(int a, int b = 5)`.',
        testCases: [{ stdin: '', expectedOutput: '15' }],
        sourceLabel: 'Lec 8 · Sec 10',
      },
      {
        id: 'dbg-7-5',
        titleEn: 'Out-of-Scope Local Variable Bug (Lab 09 g5-4)',
        titleAr: 'خطأ استخدام متغير محلي خارج نطاقه (لاب 09)',
        promptEn: 'Fix the scope bug so main() receives the limit from getLimit() (or a global variable) and prints: 100',
        promptAr: 'أصلح خطأ النطاق (Scope) ليتمكن main() من طباعة القيمة 100 بشكل صحيح.',
        buggyCode: `#include <iostream>
using namespace std;

void setup() {
    int limit = 100;
}

int main() {
    setup();
    cout << limit;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int getLimit() {
    int limit = 100;
    return limit;
}

int main() {
    int limit = getLimit();
    cout << limit;
    return 0;
}`,
        hintEn: '`limit` inside `setup()` is LOCAL and destroyed when `setup()` returns. Return it from the function (or declare it in scope)!',
        hintAr: 'المتغير `limit` داخل `setup()` محلي (Local) ولا يُرى داخل `main()`. أرجع قيمته باستخدام `return` أو عرّفه في النطاق المناسب!',
        testCases: [{ stdin: '', expectedOutput: '100' }],
        sourceLabel: 'Lab 09 · g5-4',
      },
    ],
    outputChallenges: [
      {
        id: 'out-7-1',
        titleEn: 'Week 13 Slide 8 — Official Check Your Understanding',
        titleAr: 'الأسبوع 13 شريحة 8 — سؤال الفهم الرسمي',
        code: `#include <iostream>
using namespace std;

void update(int a, int& b) {
    a = 20;
    b = 30;
}

int main() {
    int x = 1, y = 2;
    update(x, y);
    cout << x << " " << y;
    return 0;
}`,
        stdin: '',
        expectedOutput: '1 30',
        explanationEn: 'a is passed by VALUE (copy) so x stays 1. b is passed by REFERENCE (&) so y becomes 30!',
        explanationAr: 'a تمرير بالقيمة (نسخة) فتظل x = 1. بينما b تمرير بالمرجع (&) فتتغير y إلى 30!',
        sourceLabel: 'Lec 9 (W13) · Slide 8',
      },
      {
        id: 'out-7-2',
        titleEn: 'Call by Value Does NOT Change Original',
        titleAr: 'الاستدعاء بالقيمة لا يغيّر الأصل',
        code: `#include <iostream>
using namespace std;

void changeValue(int x) {
    x = 100;
}

int main() {
    int number = 10;
    changeValue(number);
    cout << number;
    return 0;
}`,
        stdin: '',
        expectedOutput: '10',
        explanationEn: 'x is only a local copy inside changeValue(). Original number remains 10.',
        explanationAr: 'المتغير x مجرد نسخة محلية داخل الدالة، لذلك number الأصلية تظل 10.',
        sourceLabel: 'Lec 9 (W13) · Slide 3',
      },
      {
        id: 'out-7-3',
        titleEn: 'Call by Reference Updates Original',
        titleAr: 'الاستدعاء بالمرجع يغيّر الأصل',
        code: `#include <iostream>
using namespace std;

void changeValue(int& x) {
    x = 100;
}

int main() {
    int number = 10;
    changeValue(number);
    cout << number;
    return 0;
}`,
        stdin: '',
        expectedOutput: '100',
        explanationEn: 'Because of &, x refers directly to number, so assigning 100 changes number to 100!',
        explanationAr: 'بسبب وجود &، يشير x لنفس مكان number في الذاكرة فتتغير إلى 100!',
        sourceLabel: 'Lec 9 (W13) · Slide 5',
      },
      {
        id: 'out-7-4',
        titleEn: 'Lab 09: Global vs Local Shadowing Trace',
        titleAr: 'لاب 09: تتبع نطاق المتغيرات (Shadowing)',
        code: `#include <iostream>
using namespace std;

int limit = 10;

void show() {
    int limit = 5;
    cout << limit << " ";
}

int main() {
    show();
    cout << limit;
    return 0;
}`,
        stdin: '',
        expectedOutput: '5 10',
        explanationEn: 'Inside show(), local limit (5) shadows global limit (10). Back in main(), global limit is still 10!',
        explanationAr: 'داخل show() يُخفي المتغير المحلي (5) المتغير العام (10). وفي main() تبقى قيمة العام 10!',
        sourceLabel: 'Lab 09 · g5',
      },
      {
        id: 'out-7-5',
        titleEn: 'Lec 8: Default Parameter Trace',
        titleAr: 'محاضرة 8: تتبع المعامل الافتراضي',
        code: `#include <iostream>
using namespace std;

int divide(int a, int b = 2) {
    return a / b;
}

int main() {
    cout << divide(12) << " " << divide(20, 4);
    return 0;
}`,
        stdin: '',
        expectedOutput: '6 5',
        explanationEn: 'divide(12) uses default b=2 → 6; divide(20, 4) overrides b=4 → 5.',
        explanationAr: 'divide(12) يستخدم القيمة الافتراضية b=2 ← 6، و divide(20, 4) يمرر b=4 ← 5.',
        sourceLabel: 'Lec 8 · Sec 10',
      },
      {
        id: 'out-7-6',
        titleEn: 'Lab 09: <cmath> & Overloaded maxOf',
        titleAr: 'لاب 09: دوال <cmath> و Overloading',
        code: `#include <iostream>
#include <cmath>
using namespace std;

int maxOf(int a, int b) { return (a > b) ? a : b; }
int maxOf(int a, int b, int c) { return maxOf(maxOf(a, b), c); }

int main() {
    cout << pow(2, 3) + sqrt(16) << " " << maxOf(4, 9, 6);
    return 0;
}`,
        stdin: '',
        expectedOutput: '12 9',
        explanationEn: 'pow(2, 3) = 8, sqrt(16) = 4 → 12. maxOf(4, 9, 6) calls the 3-arg overload → 9.',
        explanationAr: 'pow(2, 3) = 8 و sqrt(16) = 4 ← 12. ثم maxOf(4, 9, 6) تستدعي نسخة الـ 3 معاملات ← 9.',
        sourceLabel: 'Lab 09 · g1 & g6',
      },
      {
        id: 'out-7-7',
        titleEn: 'Lab 09: <cmath> floor, ceil & abs Trace',
        titleAr: 'لاب 09: تتبع دوال floor و ceil و abs',
        code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    cout << floor(3.9) << " " << ceil(3.1) << " " << abs(-7);
    return 0;
}`,
        stdin: '',
        expectedOutput: '3 4 7',
        explanationEn: 'floor(3.9) rounds DOWN to 3; ceil(3.1) rounds UP to 4; abs(-7) gives absolute value 7.',
        explanationAr: 'floor(3.9) تقرّب لأسفل (3)، و ceil(3.1) تقرّب لأعلى (4)، و abs(-7) تعطي القيمة المطلقة (7).',
        sourceLabel: 'Lab 09 · g1',
      },
    ],
    workedExamples: [
      {
        id: 'ex-7-1',
        titleEn: 'Side-by-Side Memory Trace: update(x, y)',
        titleAr: 'تتبع الذاكرة لسؤال update(x, y)',
        sectionRef: '7.2',
        givenEn: 'void update(int a, int& b) { a = 20; b = 30; } with x=1, y=2.',
        givenAr: 'استدعاء update(x, y) حيث a بالقيمة و b بالمرجع.',
        requiredEn: 'Determine output of cout << x << " " << y;',
        requiredAr: 'ما الذي سيُطبع في main()؟',
        formulaOrCode: 'main: x=1, y=2  |  update: a(copy)=20, b(alias→main.y)=30',
        steps: [
          { labelEn: 'Step 1', labelAr: 'الخطوة 1', content: 'main creates x=1 and y=2.' },
          { labelEn: 'Step 2', labelAr: 'الخطوة 2', content: 'a receives a separate copy (1→20). main.x is untouched!' },
          { labelEn: 'Step 3', labelAr: 'الخطوة 3', content: 'b aliases main.y directly (2→30). main.y becomes 30!' },
        ],
        answerEn: '1 30',
        answerAr: '1 30',
      },
    ],
    misconceptions: [
      {
        mythEn: 'Changing a parameter inside ANY function updates the variable in main().',
        mythAr: 'تعديل أي معامل داخل دالة يغيّر المتغير في main() تلقائيًا.',
        factEn: 'FALSE! Only parameters declared with & (Call by Reference) modify the caller’s variable.',
        factAr: 'خطأ! فقط المعاملات التي تحتوي على & (Call by Reference) تغيّر المتغير الأصلي.',
      },
      {
        mythEn: 'Two functions with the same name and parameters can be overloaded by changing only the return type.',
        mythAr: 'يمكن عمل Overloading لدالتين بنفس المعاملات عن طريق تغيير نوع الإرجاع فقط.',
        factEn: 'FALSE! Return type alone CANNOT distinguish overloads — parameter count or parameter types must differ.',
        factAr: 'خطأ! نوع الإرجاع وحده لا يكفي للـ Overloading؛ يجب اختلاف عدد أو نوع المعاملات.',
      },
      {
        mythEn: 'Checking num % 2 == 1 detects all odd integers.',
        mythAr: 'الشرط num % 2 == 1 يكتشف كل الأعداد الفردية.',
        factEn: 'In C++, `-3 % 2` equals `-1` (NOT `1`)! Always use `num % 2 != 0` for odd checks.',
        factAr: 'في C++ ناتج `-3 % 2` هو `-1` وليس `1`! استخدم `num % 2 != 0` دائمًا لفحص العدد الفردي.',
      },
      {
        mythEn: 'int can safely hold 12^10 (61,917,364,224).',
        mythAr: 'النوع int يكفي لتخزين 12^10.',
        factEn: 'FALSE! 32-bit int overflows above ~2.1 billion. Use `long long` for large powers and factorials!',
        factAr: 'خطأ! النوع int يفيض (Overflow) فوق 2.1 مليار تقريبًا. استخدم `long long`!',
      },
    ],
    checklist: [
      { id: 'c7-1', textEn: 'Write functions with return values and void', textAr: 'أكتب دوال تعيد قيمًا ودوال void' },
      { id: 'c7-2', textEn: 'Distinguish int x (copy) vs int& x (alias) in memory', textAr: 'أفرّق بدقة بين int x (نسخة) و int& x (مرجع)' },
      { id: 'c7-3', textEn: 'Explain why swapValues MUST use reference parameters', textAr: 'أشرح لماذا تحتاج swapValues إلى & في معاملاتها' },
      { id: 'c7-4', textEn: 'Use <cmath> functions, prototypes, and multiple outputs via &', textAr: 'أستخدم دوال <cmath> والـ Prototypes وإرجاع أكثر من قيمة عبر &' },
      { id: 'c7-5', textEn: 'Apply scope/shadowing, rightmost defaults, and overloading rules', textAr: 'أطبّق قواعد النطاق والمعاملات الافتراضية و Overloading' },
    ],
    quiz: [
      {
        id: 'q7-1', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13) · Slide 8',
        questionEn: 'What is the exact output printed by the following C++ program?',
        questionAr: 'ما هو الناتج (Output) الذي يطبعه برنامج C++ التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

void update(int a, int& b) {
    a = 20;
    b = 30;
}

int main() {
    int x = 1, y = 2;
    update(x, y);
    cout << x << " " << y;
    return 0;
}`,
        optionsEn: ['20 30', '1 2', '1 30', '20 2'],
        optionsAr: ['20 30', '1 2', '1 30', '20 2'],
        correctIndex: 2,
        explanationEn: 'a is passed by value (copy), so x stays 1. b is passed by reference (&), so y becomes 30.',
        explanationAr: 'المعامل a يُمرَّر بالقيمة (نسخة) فتظل x = 1، بينما b يُمرَّر بالمرجع (&) فتتغير y إلى 30.',
      },
      {
        id: 'q7-2', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13)',
        questionEn: 'Which symbol declares a Call by Reference parameter in C++?',
        questionAr: 'أي رمز يُستخدم لتعريف معامل تمرير بالمرجع (Call by Reference) في C++؟',
        optionsEn: ['*', '&', '%', '#'],
        optionsAr: ['*', '&', '%', '#'],
        correctIndex: 1,
        explanationEn: 'The ampersand (&) declares a reference parameter (e.g., int& x).',
        explanationAr: 'الرمز & يوضع بعد النوع مثل int& x لتمرير المتغير بالمرجع.',
      },
      {
        id: 'q7-3', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13) · Slide 7',
        questionEn: 'Which function signature properly swaps two caller variables in main()?',
        questionAr: 'أي ترويسة دالة تقوم بتبديل متغيرين فعليًا داخل main()؟',
        optionsEn: ['void swapValues(int a, int b)', 'void swapValues(int& a, int& b)', 'int swapValues(int a)', 'void swapValues(const int& a, const int& b)'],
        optionsAr: ['void swapValues(int a, int b)', 'void swapValues(int& a, int& b)', 'int swapValues(int a)', 'void swapValues(const int& a, const int& b)'],
        correctIndex: 1,
        explanationEn: 'Both parameters must be non-const references (&) so writes update both caller variables.',
        explanationAr: 'يجب أن يكون المعاملان مرجعين (&) غير ثابتين ليتم التبديل في الأصل.',
      },
      {
        id: 'q7-4', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13) · Slide 3',
        questionEn: 'What is the output printed by this Call by Value program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج التمرير بالقيمة التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

void changeValue(int x) {
    x = 100;
}

int main() {
    int number = 10;
    changeValue(number);
    cout << number;
    return 0;
}`,
        optionsEn: ['10', '100', '0', '110'],
        optionsAr: ['10', '100', '0', '110'],
        correctIndex: 0,
        explanationEn: 'x is a local copy (no &), so number inside main() remains unchanged at 10.',
        explanationAr: 'المعامل x مجرد نسخة محلية (بدون &)، لذلك تظل number داخل main() تساوي 10.',
      },
      {
        id: 'q7-5', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 9 (W13) Practice',
        questionEn: 'What is the output printed by this Call by Reference program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج التمرير بالمرجع التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

void doubleVal(int& n) {
    n = n * 2;
}

int main() {
    int k = 7;
    doubleVal(k);
    cout << k;
    return 0;
}`,
        optionsEn: ['7', '14', '2', '9'],
        optionsAr: ['7', '14', '2', '9'],
        correctIndex: 1,
        explanationEn: 'Because n is a reference (int& n), doubling n updates k directly to 14.',
        explanationAr: 'بسبب وجود & يرتبط n مباشرة بـ k، فتصبح قيمة k هي 14.',
      },
      {
        id: 'q7-6', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 (W10&11)',
        questionEn: 'Where must default parameter values be placed in a C++ function signature?',
        questionAr: 'أين يجب وضع المعاملات الافتراضية (Default Parameters) في ترويسة الدالة؟',
        optionsEn: ['Only at the leftmost end', 'Only at the rightmost end of the parameter list', 'Anywhere in the list', 'Inside the function body'],
        optionsAr: ['في أقصى اليسار فقط', 'في أقصى اليمين من قائمة المعاملات فقط', 'في أي مكان بالقائمة', 'داخل جسم الدالة'],
        correctIndex: 1,
        explanationEn: 'Default arguments must be trailing (rightmost), and written only once (in prototype if present).',
        explanationAr: 'يجب أن تكون المعاملات الافتراضية في أقصى اليمين وتُكتب مرة واحدة فقط (في الـ prototype إن وجد).',
      },
      {
        id: 'q7-7', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 (W10&11)',
        questionEn: 'Which pair is NOT a valid function overload in C++?',
        questionAr: 'أي زوج دوال مما يلي لا يُعد Function Overloading صحيحًا في C++؟',
        optionsEn: ['`show(int x)` and `show(double x)`', '`maxOf(int a, int b)` and `maxOf(int a, int b, int c)`', '`int g(int x)` and `double g(int x)`', '`area(int r)` and `area(double w, double h)`'],
        optionsAr: ['`show(int x)` و `show(double x)`', '`maxOf(int a, int b)` و `maxOf(int a, int b, int c)`', '`int g(int x)` و `double g(int x)`', '`area(int r)` و `area(double w, double h)`'],
        correctIndex: 2,
        explanationEn: 'Return type alone cannot distinguish overloaded functions — the parameter list must differ.',
        explanationAr: 'نوع الإرجاع وحده لا يكفي للتمييز بين الدوال؛ يجب اختلاف عدد أو نوع المعاملات.',
      },
      {
        id: 'q7-8', chapterId: 7, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 09 (W11)',
        questionEn: 'What is the output printed by this scope shadowing program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج نطاق المتغيرات التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int limit = 10;

void show() {
    int limit = 5;
    cout << limit << " ";
}

int main() {
    show();
    cout << limit;
    return 0;
}`,
        optionsEn: ['10 10', '5 5', '5 10', '10 5'],
        optionsAr: ['10 10', '5 5', '5 10', '10 5'],
        correctIndex: 2,
        explanationEn: 'Local `limit` (5) shadows global `limit` (10) inside `show()`; `main()` still sees global 10.',
        explanationAr: 'المتغير المحلي (5) يخفي العام (10) داخل `show()` فقط، وتبقى قيمة العام 10 في `main()`.',
      },
      {
        id: 'q7-9', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 (W10&11)',
        questionEn: 'What is the output printed by this default-argument program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج المعامل الافتراضي التالي؟',
        codeSnippet: `#include <iostream>
using namespace std;

int divide(int a, int b = 2) {
    return a / b;
}

int main() {
    cout << divide(12) << " " << divide(20, 4);
    return 0;
}`,
        optionsEn: ['6 5', '6 10', '12 5', 'Compile error'],
        optionsAr: ['6 5', '6 10', '12 5', 'خطأ كومبايل'],
        correctIndex: 0,
        explanationEn: '`divide(12)` uses default `b = 2` → 6; `divide(20, 4)` uses `b = 4` → 5.',
        explanationAr: 'الاستدعاء `divide(12)` يستخدم `b = 2` فيطبع 6، و `divide(20, 4)` يطبع 5.',
      },
      {
        id: 'q7-10', chapterId: 7, track: 'cpp', sourceTag: 'lab', sourceLabel: 'Lab 09 (W11)',
        questionEn: 'What is the output printed by this `<cmath>` program?',
        questionAr: 'ما هو الناتج الذي يطبعه برنامج `<cmath>` التالي؟',
        codeSnippet: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    cout << pow(2, 3) + sqrt(16);
    return 0;
}`,
        optionsEn: ['10', '12', '14', '24'],
        optionsAr: ['10', '12', '14', '24'],
        correctIndex: 1,
        explanationEn: '`pow(2, 3)` is 8 and `sqrt(16)` is 4, so 8 + 4 = 12.',
        explanationAr: 'قيمة `pow(2, 3)` هي 8 و `sqrt(16)` هي 4، إذن الناتج 12.',
      },
      {
        id: 'q7-11', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 · Sec 6',
        questionEn: 'Given `void printNum(int x) { cout << x; }`, what happens if you call `printNum(\'a\')` and `printNum(2.7)`?',
        questionAr: 'بفرض وجود `void printNum(int x) { cout << x; }`، ماذا يحدث عند استدعاء `printNum(\'a\')` و `printNum(2.7)`؟',
        optionsEn: ['Both cause compile errors', 'Prints 97 and 2 (implicit ASCII & int truncation)', 'Prints a and 2.7', 'Prints 65 and 3'],
        optionsAr: ['كلاهما يعطي خطأ كومبايل', 'يطبع 97 و 2 (تحويل ASCII ضمني وقص الكسر لـ int)', 'يطبع a و 2.7', 'يطبع 65 و 3'],
        correctIndex: 1,
        explanationEn: 'C++ implicitly converts char \'a\' to its ASCII int (97) and truncates double 2.7 to int (2). Passing `"hello"` would fail to compile!',
        explanationAr: 'تقوم C++ بتحويل الحرف \'a\' إلى كود ASCII (97) وقص 2.7 إلى 2؛ بينما تمرير `"hello"` يسبب خطأ كومبايل!',
      },
      {
        id: 'q7-12', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 · Quiz Q7',
        questionEn: 'If ONLY `int operate(int a, int b)` and `float operate(float a, float b)` are defined, what happens when calling `operate(5.0, 2.0)`?',
        questionAr: 'إذا كانت النسختان الوحيدتان هما `int operate(int, int)` و `float operate(float, float)`، ماذا يحدث عند استدعاء `operate(5.0, 2.0)`؟',
        optionsEn: ['Calls the float version', 'Calls the int version', 'Compile error: ambiguous call (`5.0` is double)', 'Prints 10.0'],
        optionsAr: ['يستدعي نسخة float', 'يستدعي نسخة int', 'خطأ كومبايل: استدعاء غامض (Ambiguous لأن 5.0 نوعها double)', 'يطبع 10.0'],
        correctIndex: 2,
        explanationEn: 'In C++, decimal literals like `5.0` are `double`. Converting `double` to `int` or `float` is equally ranked, so the compiler reports an ambiguous overload error!',
        explanationAr: 'الرقم `5.0` في C++ نوعه `double` وليس `float`، والتحويل من `double` إلى `int` أو `float` متكافئان فيحدث خطأ استدعاء غامض!',
      },
      {
        id: 'q7-13', chapterId: 7, track: 'cpp', sourceTag: 'pdf', sourceLabel: 'Lec 8 · Quiz Q1',
        questionEn: 'Given `void printLine(int n)`, which statement is ILLEGAL in C++?',
        questionAr: 'بفرض أن `void printLine(int n)` دالة من نوع `void`، أي جملة مما يلي غير قانونية (Compile Error)؟',
        optionsEn: ['Calling `printLine(10);` as a statement', 'Using bare `return;` inside `printLine` to exit early', 'Assigning `int x = printLine(10);`', 'Calling `printLine(5)` inside a loop'],
        optionsAr: ['استدعاء `printLine(10);` كجملة مستقلة', 'كتابة `return;` مبكرًا داخل `printLine` للخروج', 'إسناد `int x = printLine(10);` لمتغير', 'استدعاء `printLine(5)` داخل حلقة'],
        correctIndex: 2,
        explanationEn: 'A `void` function returns no value, so assigning its result to `int x` is a compile error. Bare `return;` inside `void` is completely valid!',
        explanationAr: 'دالة `void` لا تعيد قيمة أصلًا، لذا إسنادها إلى `int x` يعطي خطأ كومبايل، بينما `return;` بدون قيمة مسموحة داخل `void`.',
      },
    ],
  },
];
