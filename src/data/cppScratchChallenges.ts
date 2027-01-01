import type { CppScratchChallenge } from '../types/course';

export const CPP_SCRATCH_CHALLENGES: CppScratchChallenge[] = [
  {
    id: 'scr_hello_escape',
    moduleId: 1,
    difficulty: 'easy',
    titleEn: 'Two-Line Welcome Banner',
    titleAr: 'طباعة رسالة ترحيب على سطرين',
    promptEn:
      'Write a complete C++ program from scratch that prints `Welcome to CAI115` on the first line and `FCAI - MUC` on the second line using `cout <<` and `endl` or `\\n`.',
    promptAr:
      'اكتب برنامج C++ كامل من الصفر يطبع `Welcome to CAI115` في السطر الأول و `FCAI - MUC` في السطر الثاني باستخدام `cout <<` و `endl` أو `\\n`.',
    inputFormatEn: 'No input required.',
    inputFormatAr: 'لا توجد مدخلات.',
    outputFormatEn: 'Two lines containing `Welcome to CAI115` then `FCAI - MUC`.',
    outputFormatAr: 'سطران يحتويان على `Welcome to CAI115` ثم `FCAI - MUC`.',
    sampleStdin: '',
    sampleStdout: 'Welcome to CAI115\nFCAI - MUC',
    testCases: [
      {
        labelEn: 'Exact Two Lines',
        labelAr: 'التحقق من السطرين',
        stdin: '',
        expectedDisplay: 'Welcome to CAI115\nFCAI - MUC',
        matchMode: 'tokens',
        expectedTokens: ['Welcome to CAI115', 'FCAI - MUC'],
        orderedTokens: true,
      },
    ],
    requirePatterns: [
      { pattern: 'cout\\s*<<', labelEn: 'Use `cout <<` to print output', labelAr: 'استخدم `cout <<` للطباعة' },
    ],
    hintEn: 'Include `<iostream>`, write `using namespace std;`, and put two `cout <<` statements inside `int main()`.',
    hintAr: 'اكتب `#include <iostream>` و `using namespace std;` ثم جملتي طباعة `cout <<` داخل `int main()`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to CAI115" << endl;
    cout << "FCAI - MUC" << endl;
    return 0;
}`,
    sourceLabel: 'Lab 06 · C++ 1',
  },
  {
    id: 'scr_rect_area',
    moduleId: 2,
    difficulty: 'easy',
    titleEn: 'Rectangle Perimeter & Area',
    titleAr: 'محيط ومساحة المستطيل',
    promptEn:
      'Write a C++ program that reads the `length` and `width` of a rectangle (as `double`), then calculates and prints its Perimeter `2 * (length + width)` and Area `length * width`.',
    promptAr:
      'اكتب برنامج C++ يقرأ الطول `length` والعرض `width` لمستطيل (من النوع `double`)، ثم يحسب ويطبع المحيط `2 * (length + width)` والمساحة `length * width`.',
    inputFormatEn: 'Two numbers separated by space: `length width` (e.g. `5 3`).',
    inputFormatAr: 'رقمان مفصولان بمسافة: `length width` (مثال: `5 3`).',
    outputFormatEn: 'Print the perimeter value and the area value (labels optional).',
    outputFormatAr: 'اطبع قيمة المحيط ثم قيمة المساحة (كتابة نصوص توضيحية اختيارية).',
    sampleStdin: '5 3',
    sampleStdout: 'Perimeter = 16\nArea = 15',
    testCases: [
      {
        labelEn: 'Integers (5 × 3)',
        labelAr: 'أعداد صحيحة (5 × 3)',
        stdin: '5 3',
        expectedDisplay: 'Perimeter = 16, Area = 15',
        matchMode: 'tokens',
        expectedTokens: ['16', '15'],
      },
      {
        labelEn: 'Decimals (4.5 × 2)',
        labelAr: 'أعداد عشرية (4.5 × 2)',
        stdin: '4.5 2',
        expectedDisplay: 'Perimeter = 13, Area = 9',
        matchMode: 'tokens',
        expectedTokens: ['13', '9'],
      },
    ],
    hintEn: 'Declare `double length, width;`, read them with `cin >> length >> width;`, then print `2 * (length + width)` and `length * width`.',
    hintAr: 'عرّف `double length, width;` واقرأهما بـ `cin >> length >> width;` ثم اطبع `2 * (length + width)` و `length * width`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    double length, width;
    cin >> length >> width;
    cout << "Perimeter = " << 2 * (length + width) << endl;
    cout << "Area = " << length * width << endl;
    return 0;
}`,
    sourceLabel: 'Revision Sheet H.3',
  },
  {
    id: 'scr_circle_const',
    moduleId: 2,
    difficulty: 'easy',
    titleEn: 'Circle Area Using const',
    titleAr: 'مساحة الدائرة باستخدام const',
    promptEn:
      'Declare a constant `const double PI = 3.14;`, read the circle radius `r` (`double`), and print the area `PI * r * r`.',
    promptAr:
      'عرّف الثابت `const double PI = 3.14;` واقرأ نصف القطر `r` (`double`) ثم اطبع مساحة الدائرة `PI * r * r`.',
    inputFormatEn: 'One number: radius `r`.',
    inputFormatAr: 'رقم واحد: نصف القطر `r`.',
    outputFormatEn: 'The computed area (`PI * r * r`).',
    outputFormatAr: 'مساحة الدائرة المحسوبة (`PI * r * r`).',
    sampleStdin: '10',
    sampleStdout: '314',
    testCases: [
      {
        labelEn: 'Radius = 10',
        labelAr: 'نصف القطر = 10',
        stdin: '10',
        expectedDisplay: '314',
        matchMode: 'tokens',
        expectedTokens: ['314'],
      },
      {
        labelEn: 'Radius = 5',
        labelAr: 'نصف القطر = 5',
        stdin: '5',
        expectedDisplay: '78.5',
        matchMode: 'tokens',
        expectedTokens: ['78.5'],
      },
    ],
    requirePatterns: [
      { pattern: '\\bconst\\b', labelEn: 'Must declare `PI` using `const`', labelAr: 'يجب استخدام `const` لتعريف الثابت `PI`' },
    ],
    hintEn: 'Use `const double PI = 3.14;` and remember a `const` variable must be initialized immediately.',
    hintAr: 'استخدم `const double PI = 3.14;` وتذكّر أن المتغير الثابت `const` يجب إعطاؤه قيمة فور تعريفه.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    const double PI = 3.14;
    double r;
    cin >> r;
    cout << PI * r * r << endl;
    return 0;
}`,
    sourceLabel: 'Lab 07 · C++ 2',
  },
  {
    id: 'scr_div_mod',
    moduleId: 3,
    difficulty: 'easy',
    titleEn: 'Integer Quotient & Remainder',
    titleAr: 'خارج القسمة الصحيحة والباقي',
    promptEn:
      'Read two integers `a` and `b`, then print the integer quotient `a / b` and the remainder `a % b`.',
    promptAr:
      'اقرأ عددين صحيحين `a` و `b` ثم اطبع خارج القسمة الصحيحة `a / b` وباقي القسمة `a % b`.',
    inputFormatEn: 'Two integers: `a b` (with `b != 0`).',
    inputFormatAr: 'عددان صحيحان: `a b` (حيث `b != 0`).',
    outputFormatEn: 'Print `a / b` then `a % b`.',
    outputFormatAr: 'اطبع ناتج `a / b` ثم ناتج `a % b`.',
    sampleStdin: '17 5',
    sampleStdout: 'Quotient = 3\nRemainder = 2',
    testCases: [
      {
        labelEn: '17 and 5',
        labelAr: '17 و 5',
        stdin: '17 5',
        expectedDisplay: 'Quotient = 3, Remainder = 2',
        matchMode: 'tokens',
        expectedTokens: ['3', '2'],
        orderedTokens: true,
      },
      {
        labelEn: '23 and 4',
        labelAr: '23 و 4',
        stdin: '23 4',
        expectedDisplay: 'Quotient = 5, Remainder = 3',
        matchMode: 'tokens',
        expectedTokens: ['5', '3'],
        orderedTokens: true,
      },
    ],
    hintEn: 'Use `int a, b;`, then compute `a / b` and `a % b`.',
    hintAr: 'عرّف `int a, b;` ثم اطبع `a / b` و `a % b`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << "Quotient = " << a / b << endl;
    cout << "Remainder = " << a % b << endl;
    return 0;
}`,
    sourceLabel: 'Lecture 5 · C++ 3',
  },
  {
    id: 'scr_temp_convert',
    moduleId: 3,
    difficulty: 'easy',
    titleEn: 'Celsius to Fahrenheit (Avoid Integer Division Trap!)',
    titleAr: 'تحويل الحرارة من سيلزيوس لفهرنهايت (فخ القسمة!)',
    promptEn:
      'Read a temperature in Celsius `c` (`double`), convert it to Fahrenheit using `F = c * 9.0 / 5.0 + 32`, and print `F`. Beware: writing `9 / 5` truncates to `1`!',
    promptAr:
      'اقرأ درجة الحرارة بالسيلزيوس `c` (`double`) وحوّلها لفهرنهايت بالمعادلة `F = c * 9.0 / 5.0 + 32` ثم اطبع `F`. انتبه: كتابة `9 / 5` تعطي `1` بسبب القسمة الصحيحة!',
    inputFormatEn: 'One number: Celsius temperature `c`.',
    inputFormatAr: 'رقم واحد: درجة الحرارة بالسيلزيوس `c`.',
    outputFormatEn: 'Fahrenheit temperature `F`.',
    outputFormatAr: 'درجة الحرارة بالفهرنهايت `F`.',
    sampleStdin: '25',
    sampleStdout: '77',
    testCases: [
      {
        labelEn: '0°C → 32°F',
        labelAr: '0°C ← 32°F',
        stdin: '0',
        expectedDisplay: '32',
        matchMode: 'tokens',
        expectedTokens: ['32'],
      },
      {
        labelEn: '100°C → 212°F',
        labelAr: '100°C ← 212°F',
        stdin: '100',
        expectedDisplay: '212',
        matchMode: 'tokens',
        expectedTokens: ['212'],
      },
      {
        labelEn: '25°C → 77°F',
        labelAr: '25°C ← 77°F',
        stdin: '25',
        expectedDisplay: '77',
        matchMode: 'tokens',
        expectedTokens: ['77'],
      },
    ],
    hintEn: 'Write `9.0 / 5.0` (or `1.8`) instead of `9 / 5` so floating-point division is used.',
    hintAr: 'اكتب `9.0 / 5.0` أو `1.8` بدلًا من `9 / 5` حتى تتم القسمة العشرية بدقة.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    double c;
    cin >> c;
    double f = c * 9.0 / 5.0 + 32;
    cout << f << endl;
    return 0;
}`,
    sourceLabel: 'Lab 07 · C++ 3',
  },
  {
    id: 'scr_even_odd',
    moduleId: 4,
    difficulty: 'easy',
    titleEn: 'Even or Odd Checker',
    titleAr: 'فحص العدد زوجي أم فردي',
    promptEn:
      'Read an integer `n`. If `n % 2 == 0`, print `EVEN`; otherwise print `ODD`.',
    promptAr:
      'اقرأ عددًا صحيحًا `n`. إذا كان `n % 2 == 0` اطبع `EVEN`، وإلا اطبع `ODD`.',
    inputFormatEn: 'One integer `n`.',
    inputFormatAr: 'عدد صحيح واحد `n`.',
    outputFormatEn: '`EVEN` or `ODD`.',
    outputFormatAr: 'كلمة `EVEN` أو `ODD`.',
    sampleStdin: '10',
    sampleStdout: 'EVEN',
    testCases: [
      {
        labelEn: 'Even number (10)',
        labelAr: 'عدد زوجي (10)',
        stdin: '10',
        expectedDisplay: 'EVEN',
        matchMode: 'tokens',
        expectedTokens: ['EVEN'],
        forbiddenTokens: ['ODD'],
      },
      {
        labelEn: 'Odd number (7)',
        labelAr: 'عدد فردي (7)',
        stdin: '7',
        expectedDisplay: 'ODD',
        matchMode: 'tokens',
        expectedTokens: ['ODD'],
        forbiddenTokens: ['EVEN'],
      },
      {
        labelEn: 'Zero (0)',
        labelAr: 'الصفر (0)',
        stdin: '0',
        expectedDisplay: 'EVEN',
        matchMode: 'tokens',
        expectedTokens: ['EVEN'],
        forbiddenTokens: ['ODD'],
      },
    ],
    requirePatterns: [
      { pattern: '\\bif\\s*\\(', labelEn: 'Use an `if` statement', labelAr: 'استخدم جملة الشرط `if`' },
    ],
    hintEn: 'Check `if (n % 2 == 0)` with `==` (not `=`).',
    hintAr: 'افحص الشرط `if (n % 2 == 0)` باستخدام `==` وليس `=`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0)
        cout << "EVEN" << endl;
    else
        cout << "ODD" << endl;
    return 0;
}`,
    sourceLabel: 'Revision Sheet H1.3',
  },
  {
    id: 'scr_largest_three',
    moduleId: 4,
    difficulty: 'easy',
    titleEn: 'Largest of Three Numbers',
    titleAr: 'إيجاد أكبر عدد بين ثلاثة أعداد',
    promptEn:
      'Write a program that reads three integers `a`, `b`, and `c`, and prints the largest one.',
    promptAr:
      'اكتب برنامجًا يقرأ ثلاثة أعداد صحيحة `a` و `b` و `c` ويطبع أكبر عدد بينها.',
    inputFormatEn: 'Three integers separated by spaces: `a b c`.',
    inputFormatAr: 'ثلاثة أعداد صحيحة مفصولة بمسافات: `a b c`.',
    outputFormatEn: 'The largest of the three integers.',
    outputFormatAr: 'أكبر عدد بين الثلاثة.',
    sampleStdin: '12 45 27',
    sampleStdout: 'Largest = 45',
    testCases: [
      {
        labelEn: 'Positive numbers (12 45 27)',
        labelAr: 'أعداد موجبة (12 45 27)',
        stdin: '12 45 27',
        expectedDisplay: '45',
        matchMode: 'tokens',
        expectedTokens: ['45'],
      },
      {
        labelEn: 'Negative numbers (-5 -2 -9)',
        labelAr: 'أعداد سالبة (-5 -2 -9)',
        stdin: '-5 -2 -9',
        expectedDisplay: '-2',
        matchMode: 'tokens',
        expectedTokens: ['-2'],
      },
      {
        labelEn: 'Tie values (8 8 3)',
        labelAr: 'قيم متساوية (8 8 3)',
        stdin: '8 8 3',
        expectedDisplay: '8',
        matchMode: 'tokens',
        expectedTokens: ['8'],
      },
    ],
    hintEn: 'Set `largest = a;`, then `if (b > largest) largest = b;` and `if (c > largest) largest = c;`.',
    hintAr: 'اجعل `largest = a;` ثم `if (b > largest) largest = b;` ثم `if (c > largest) largest = c;`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
    cout << "Largest = " << largest << endl;
    return 0;
}`,
    sourceLabel: 'Revision Sheet H.5',
  },
  {
    id: 'scr_elec_bill',
    moduleId: 4,
    difficulty: 'medium',
    titleEn: 'Electricity Bill Calculator',
    titleAr: 'حساب فاتورة الكهرباء',
    promptEn:
      'Read the number of `units` used (`double`). If `units > 100`, the price per unit is `0.5`; otherwise it is `0.3`. Calculate and print `bill = units * price`.',
    promptAr:
      'اقرأ عدد الوحدات المستهلكة `units` (`double`). إذا كانت `units > 100` يكون سعر الوحدة `0.5`، وإلا يكون `0.3`. احسب واطبع الفاتورة `bill = units * price`.',
    inputFormatEn: 'One number: `units`.',
    inputFormatAr: 'رقم واحد: عدد الوحدات `units`.',
    outputFormatEn: 'The total bill (`units * price`).',
    outputFormatAr: 'إجمالي الفاتورة (`units * price`).',
    sampleStdin: '150',
    sampleStdout: 'Bill = 75',
    testCases: [
      {
        labelEn: 'Above 100 (150 units → 75)',
        labelAr: 'أكثر من 100 (150 وحدة ← 75)',
        stdin: '150',
        expectedDisplay: '75',
        matchMode: 'tokens',
        expectedTokens: ['75'],
      },
      {
        labelEn: 'Below 100 (80 units → 24)',
        labelAr: 'أقل من 100 (80 وحدة ← 24)',
        stdin: '80',
        expectedDisplay: '24',
        matchMode: 'tokens',
        expectedTokens: ['24'],
      },
      {
        labelEn: 'Boundary (100 units → 30)',
        labelAr: 'الحد الفاصل (100 وحدة ← 30)',
        stdin: '100',
        expectedDisplay: '30',
        matchMode: 'tokens',
        expectedTokens: ['30'],
      },
    ],
    hintEn: 'Note the strict condition `units > 100` (so `100` uses `0.3`, giving `30`).',
    hintAr: 'انتبه للشرط الصارم `units > 100` (إذن `100` تُحسب بسعر `0.3` وتساوي `30`).',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    double units, price;
    cin >> units;
    if (units > 100)
        price = 0.5;
    else
        price = 0.3;
    cout << "Bill = " << units * price << endl;
    return 0;
}`,
    sourceLabel: 'Revision Sheet H.6',
  },
  {
    id: 'scr_ticket_price',
    moduleId: 4,
    difficulty: 'medium',
    titleEn: 'Ticket Price (if / else if Ladder)',
    titleAr: 'سعر التذكرة حسب العمر (if / else if)',
    promptEn:
      'Read a person\'s `age` (`int`) and print the ticket price:\n• `< 0`: `Invalid age`\n• `< 5`: `Free`\n• `5` to `17`: `30 EGP`\n• `18` to `59`: `50 EGP`\n• `60` or more: `20 EGP`',
    promptAr:
      'اقرأ عمر الشخص `age` (`int`) واطبع سعر التذكرة:\n• أقل من `0`: `Invalid age`\n• أقل من `5`: `Free`\n• من `5` إلى `17`: `30 EGP`\n• من `18` إلى `59`: `50 EGP`\n• `60` فأكثر: `20 EGP`',
    inputFormatEn: 'One integer: `age`.',
    inputFormatAr: 'عدد صحيح واحد: `age`.',
    outputFormatEn: '`Invalid age`, `Free`, `30 EGP`, `50 EGP`, or `20 EGP`.',
    outputFormatAr: 'النص المطابق للفئة: `Invalid age` أو `Free` أو `30 EGP` أو `50 EGP` أو `20 EGP`.',
    sampleStdin: '12',
    sampleStdout: 'Ticket: 30 EGP',
    testCases: [
      {
        labelEn: 'Negative age (-3)',
        labelAr: 'عمر سالب (-3)',
        stdin: '-3',
        expectedDisplay: 'Invalid age',
        matchMode: 'regex',
        regex: 'invalid',
      },
      {
        labelEn: 'Child under 5 (3)',
        labelAr: 'طفل أقل من 5 (3)',
        stdin: '3',
        expectedDisplay: 'Free',
        matchMode: 'regex',
        regex: 'free',
      },
      {
        labelEn: 'Youth 5..17 (12)',
        labelAr: 'فئة 5..17 (12)',
        stdin: '12',
        expectedDisplay: '30 EGP',
        matchMode: 'tokens',
        expectedTokens: ['30'],
        forbiddenTokens: ['50', '20', 'Free', 'Invalid'],
      },
      {
        labelEn: 'Adult 18..59 (35)',
        labelAr: 'فئة 18..59 (35)',
        stdin: '35',
        expectedDisplay: '50 EGP',
        matchMode: 'tokens',
        expectedTokens: ['50'],
        forbiddenTokens: ['30', '20', 'Free', 'Invalid'],
      },
      {
        labelEn: 'Senior 60+ (65)',
        labelAr: 'فئة 60 فأكثر (65)',
        stdin: '65',
        expectedDisplay: '20 EGP',
        matchMode: 'tokens',
        expectedTokens: ['20'],
        forbiddenTokens: ['30', '50', 'Free', 'Invalid'],
      },
    ],
    hintEn: 'Check `age < 0` FIRST so negative numbers do not accidentally match `age < 5`!',
    hintAr: 'افحص `age < 0` أولًا حتى لا يدخل العمر السالب في شرط `age < 5` بالخطأ!',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int age;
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
    sourceLabel: 'Revision Sheet H.7',
  },
  {
    id: 'scr_switch_day',
    moduleId: 5,
    difficulty: 'easy',
    titleEn: 'Weekday Name with switch + break',
    titleAr: 'اسم اليوم باستخدام switch و break',
    promptEn:
      'Read an integer `day` (`1` to `7`) and use `switch` with `break;` to print the weekday (`1=Saturday`, `2=Sunday`, `3=Monday`, `4=Tuesday`, `5=Wednesday`, `6=Thursday`, `7=Friday`), or `Invalid` in `default`.',
    promptAr:
      'اقرأ عددًا صحيحًا `day` (من `1` إلى `7`) واستخدم `switch` مع `break;` لطباعة اليوم (`1=Saturday`, `2=Sunday`, `3=Monday`, `4=Tuesday`, `5=Wednesday`, `6=Thursday`, `7=Friday`)، أو `Invalid` في حالة `default`.',
    inputFormatEn: 'One integer `day`.',
    inputFormatAr: 'عدد صحيح واحد `day`.',
    outputFormatEn: 'The corresponding weekday name or `Invalid`.',
    outputFormatAr: 'اسم اليوم المقابل أو `Invalid`.',
    sampleStdin: '4',
    sampleStdout: 'Tuesday',
    testCases: [
      {
        labelEn: 'Day 1 → Saturday',
        labelAr: 'اليوم 1 ← Saturday',
        stdin: '1',
        expectedDisplay: 'Saturday',
        matchMode: 'tokens',
        expectedTokens: ['Saturday'],
        forbiddenTokens: ['Sunday', 'Invalid'],
      },
      {
        labelEn: 'Day 4 → Tuesday',
        labelAr: 'اليوم 4 ← Tuesday',
        stdin: '4',
        expectedDisplay: 'Tuesday',
        matchMode: 'tokens',
        expectedTokens: ['Tuesday'],
        forbiddenTokens: ['Wednesday', 'Invalid'],
      },
      {
        labelEn: 'Day 7 → Friday',
        labelAr: 'اليوم 7 ← Friday',
        stdin: '7',
        expectedDisplay: 'Friday',
        matchMode: 'tokens',
        expectedTokens: ['Friday'],
        forbiddenTokens: ['Invalid'],
      },
      {
        labelEn: 'Day 9 → Invalid',
        labelAr: 'اليوم 9 ← Invalid',
        stdin: '9',
        expectedDisplay: 'Invalid',
        matchMode: 'regex',
        regex: 'invalid|error|wrong',
      },
    ],
    requirePatterns: [
      { pattern: '\\bswitch\\s*\\(', labelEn: 'Must use `switch (...)`', labelAr: 'يجب استخدام `switch (...)`' },
      { pattern: '\\bbreak\\s*;', labelEn: 'Must use `break;` to prevent fall-through', labelAr: 'يجب استخدام `break;` لمنع الـ Fall-through' },
    ],
    hintEn: 'Put `break;` at the end of every `case` so execution does not fall through into the next day.',
    hintAr: 'ضع `break;` في نهاية كل `case` حتى لا يستمر التنفيذ إلى الحالات التالية.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int day;
    cin >> day;
    switch (day) {
        case 1: cout << "Saturday" << endl; break;
        case 2: cout << "Sunday" << endl; break;
        case 3: cout << "Monday" << endl; break;
        case 4: cout << "Tuesday" << endl; break;
        case 5: cout << "Wednesday" << endl; break;
        case 6: cout << "Thursday" << endl; break;
        case 7: cout << "Friday" << endl; break;
        default: cout << "Invalid" << endl;
    }
    return 0;
}`,
    sourceLabel: 'Lecture 6 · C++ 5',
  },
  {
    id: 'scr_sum_1_to_n',
    moduleId: 6,
    difficulty: 'easy',
    titleEn: 'Sum from 1 to N (Loop)',
    titleAr: 'مجموع الأعداد من 1 إلى N باستخدام حلقة',
    promptEn:
      'Read a positive integer `n`, use a `for` or `while` loop to compute `1 + 2 + ... + n`, and print the total sum.',
    promptAr:
      'اقرأ عددًا صحيحًا موجبًا `n`، واستخدم حلقة `for` أو `while` لحساب مجموع `1 + 2 + ... + n` ثم اطبع الناتج.',
    inputFormatEn: 'One positive integer `n`.',
    inputFormatAr: 'عدد صحيح موجب `n`.',
    outputFormatEn: 'The sum `1 + 2 + ... + n`.',
    outputFormatAr: 'المجموع الكلي `1 + 2 + ... + n`.',
    sampleStdin: '5',
    sampleStdout: '15',
    testCases: [
      {
        labelEn: 'n = 5 → 15',
        labelAr: 'n = 5 ← 15',
        stdin: '5',
        expectedDisplay: '15',
        matchMode: 'tokens',
        expectedTokens: ['15'],
      },
      {
        labelEn: 'n = 10 → 55',
        labelAr: 'n = 10 ← 55',
        stdin: '10',
        expectedDisplay: '55',
        matchMode: 'tokens',
        expectedTokens: ['55'],
      },
      {
        labelEn: 'n = 4 → 10',
        labelAr: 'n = 4 ← 10',
        stdin: '4',
        expectedDisplay: '10',
        matchMode: 'tokens',
        expectedTokens: ['10'],
      },
    ],
    requirePatterns: [
      { pattern: '\\b(for|while)\\b', labelEn: 'Use a `for` or `while` loop', labelAr: 'استخدم حلقة `for` أو `while`' },
    ],
    hintEn: 'Initialize `int sum = 0;`, then loop `for (int i = 1; i <= n; i++) sum += i;`.',
    hintAr: 'ابدأ بـ `int sum = 0;` ثم اجمع في حلقة `for (int i = 1; i <= n; i++) sum += i;`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    cout << sum << endl;
    return 0;
}`,
    sourceLabel: 'Lab 08 · C++ 6',
  },
  {
    id: 'scr_factorial',
    moduleId: 6,
    difficulty: 'medium',
    titleEn: 'Factorial n! Using a Loop',
    titleAr: 'حساب المضروب n! باستخدام حلقة',
    promptEn:
      'Read an integer `n` (`0 <= n <= 12`), compute `n!` (`1 * 2 * ... * n`, with `0! = 1`) using a loop, and print the result.',
    promptAr:
      'اقرأ عددًا صحيحًا `n` (حيث `0 <= n <= 12`)، واحسب المضروب `n!` (مع تذكّر أن `0! = 1`) باستخدام حلقة ثم اطبع الناتج.',
    inputFormatEn: 'One integer `n` (`0 <= n <= 12`).',
    inputFormatAr: 'عدد صحيح واحد `n` (`0 <= n <= 12`).',
    outputFormatEn: 'The factorial value `n!`.',
    outputFormatAr: 'قيمة المضروب `n!`.',
    sampleStdin: '5',
    sampleStdout: '120',
    testCases: [
      {
        labelEn: '5! = 120',
        labelAr: '5! = 120',
        stdin: '5',
        expectedDisplay: '120',
        matchMode: 'tokens',
        expectedTokens: ['120'],
      },
      {
        labelEn: '0! = 1',
        labelAr: '0! = 1',
        stdin: '0',
        expectedDisplay: '1',
        matchMode: 'tokens',
        expectedTokens: ['1'],
      },
      {
        labelEn: '7! = 5040',
        labelAr: '7! = 5040',
        stdin: '7',
        expectedDisplay: '5040',
        matchMode: 'tokens',
        expectedTokens: ['5040'],
      },
    ],
    requirePatterns: [
      { pattern: '\\b(for|while)\\b', labelEn: 'Use a `for` or `while` loop', labelAr: 'استخدم حلقة `for` أو `while`' },
    ],
    hintEn: 'Start `long long fact = 1;` (never `0`!) and multiply `fact *= i;` for `i = 1` to `n`.',
    hintAr: 'ابدأ بـ `long long fact = 1;` (وليس `0`!) ثم اضرب `fact *= i;` من `1` إلى `n`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    cout << fact << endl;
    return 0;
}`,
    sourceLabel: 'Lecture 7 · Lab 08',
  },
  {
    id: 'scr_count_even_loop',
    moduleId: 6,
    difficulty: 'medium',
    titleEn: 'Count Even Numbers in N Inputs',
    titleAr: 'عدّ الأعداد الزوجية من بين N مدخلات',
    promptEn:
      'Read an integer `n`, then read `n` integers inside a loop, and print how many of them are even (`x % 2 == 0`).',
    promptAr:
      'اقرأ عددًا صحيحًا `n` ثم اقرأ `n` أعداد صحيحة داخل حلقة، واطبع كم عددًا منها زوجيًا (`x % 2 == 0`).',
    inputFormatEn: 'First integer `n`, followed by `n` integers separated by spaces.',
    inputFormatAr: 'العدد `n` أولًا، يليه `n` أعداد صحيحة مفصولة بمسافات.',
    outputFormatEn: 'Count of even integers.',
    outputFormatAr: 'عدد الأرقام الزوجية.',
    sampleStdin: '5 2 7 4 9 6',
    sampleStdout: '3',
    testCases: [
      {
        labelEn: '5 nums: 2 7 4 9 6 → 3',
        labelAr: '5 أعداد: 2 7 4 9 6 ← 3',
        stdin: '5 2 7 4 9 6',
        expectedDisplay: '3',
        matchMode: 'tokens',
        expectedTokens: ['3'],
      },
      {
        labelEn: '4 odd nums: 1 3 5 7 → 0',
        labelAr: '4 أعداد فردية: 1 3 5 7 ← 0',
        stdin: '4 1 3 5 7',
        expectedDisplay: '0',
        matchMode: 'tokens',
        expectedTokens: ['0'],
      },
      {
        labelEn: '3 even nums: 8 10 12 → 3',
        labelAr: '3 أعداد زوجية: 8 10 12 ← 3',
        stdin: '3 8 10 12',
        expectedDisplay: '3',
        matchMode: 'tokens',
        expectedTokens: ['3'],
      },
    ],
    requirePatterns: [
      { pattern: '\\b(for|while)\\b', labelEn: 'Use a loop (`for` or `while`)', labelAr: 'استخدم حلقة (`for` أو `while`)' },
    ],
    hintEn: 'Keep a counter `int count = 0;`, read `int x;` inside the loop, and do `if (x % 2 == 0) count++;`.',
    hintAr: 'عرّف عدّادًا `int count = 0;` واقرأ `int x;` داخل الحلقة ثم `if (x % 2 == 0) count++;`.',
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, x, count = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> x;
        if (x % 2 == 0) count++;
    }
    cout << count << endl;
    return 0;
}`,
    sourceLabel: 'Quiz 3 · C++ 6',
  },
  {
    id: 'scr_sum_function',
    moduleId: 7,
    difficulty: 'easy',
    titleEn: 'Sum of Two Numbers Using a Function',
    titleAr: 'مجموع عددين باستخدام دالة sum(a, b)',
    promptEn:
      'Write a function `int sum(int a, int b)` that returns `a + b`. In `main()`, read two integers, call `sum(x, y)`, and print the result.',
    promptAr:
      'اكتب دالة `int sum(int a, int b)` تُرجع `a + b`. داخل `main()` اقرأ عددين صحيحين واستدعِ `sum(x, y)` واطبع الناتج.',
    inputFormatEn: 'Two integers: `x y`.',
    inputFormatAr: 'عددان صحيحان: `x y`.',
    outputFormatEn: 'The sum returned by `sum(x, y)`.',
    outputFormatAr: 'المجموع العائد من الدالة `sum(x, y)`.',
    sampleStdin: '7 8',
    sampleStdout: 'Sum = 15',
    testCases: [
      {
        labelEn: '7 + 8 = 15',
        labelAr: '7 + 8 = 15',
        stdin: '7 8',
        expectedDisplay: '15',
        matchMode: 'tokens',
        expectedTokens: ['15'],
      },
      {
        labelEn: '-4 + 10 = 6',
        labelAr: '-4 + 10 = 6',
        stdin: '-4 10',
        expectedDisplay: '6',
        matchMode: 'tokens',
        expectedTokens: ['6'],
      },
    ],
    requirePatterns: [
      { pattern: '\\bint\\s+sum\\s*\\(', labelEn: 'Define `int sum(int a, int b)`', labelAr: 'عرّف الدالة `int sum(int a, int b)`' },
    ],
    hintEn: 'Define `int sum(int a, int b) { return a + b; }` above `int main()` and call it with `sum(x, y)`.',
    hintAr: 'عرّف `int sum(int a, int b) { return a + b; }` قبل `int main()` ثم استدعها بـ `sum(x, y)`.',
    solutionCode: `#include <iostream>
using namespace std;

int sum(int a, int b) {
    return a + b;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << "Sum = " << sum(x, y) << endl;
    return 0;
}`,
    sourceLabel: 'Revision Sheet H.1',
  },
  {
    id: 'scr_calc_functions',
    moduleId: 7,
    difficulty: 'hard',
    titleEn: '4-Function Calculator with Division-by-Zero Guard',
    titleAr: 'آلة حاسبة بـ 4 دوال وحماية القسمة على صفر',
    promptEn:
      'Write four functions: `add`, `subtract`, `multiply`, and `divide` (taking `double`s). Read `num1 op num2` (where `op` is `+`, `-`, `*`, or `/`) and print the result. If dividing by `0`, print an error message (containing `zero` or `error`).',
    promptAr:
      'اكتب أربع دوال: `add` و `subtract` و `multiply` و `divide` (تستقبل `double`). اقرأ `num1 op num2` (حيث `op` هي `+` أو `-` أو `*` أو `/`) واطبع الناتج. وعند القسمة على `0` اطبع رسالة خطأ (تحتوي على `zero` أو `error`).',
    inputFormatEn: 'Input order: `num1 op num2` (e.g. `10 + 5`). Note: `do-while (again == \'y\')` loops are also supported!',
    inputFormatAr: 'ترتيب المدخلات: `num1 op num2` (مثال: `10 + 5`). ملاحظة: حلقة `do-while` اختيارية ومدعومة تلقائيًا!',
    outputFormatEn: 'Computed result, or error message when dividing by zero.',
    outputFormatAr: 'الناتج المحسوب، أو رسالة خطأ عند القسمة على صفر.',
    sampleStdin: '10 + 5 n',
    sampleStdout: '10 + 5 = 15',
    testCases: [
      {
        labelEn: 'Addition (10 + 5)',
        labelAr: 'الجمع (10 + 5)',
        stdin: '10 + 5 n',
        expectedDisplay: '15',
        matchMode: 'tokens',
        expectedTokens: ['15'],
      },
      {
        labelEn: 'Subtraction (10 - 3)',
        labelAr: 'الطرح (10 - 3)',
        stdin: '10 - 3 n',
        expectedDisplay: '7',
        matchMode: 'tokens',
        expectedTokens: ['7'],
      },
      {
        labelEn: 'Multiplication (6 * 4)',
        labelAr: 'الضرب (6 * 4)',
        stdin: '6 * 4 n',
        expectedDisplay: '24',
        matchMode: 'tokens',
        expectedTokens: ['24'],
      },
      {
        labelEn: 'Division (10 / 2)',
        labelAr: 'القسمة (10 / 2)',
        stdin: '10 / 2 n',
        expectedDisplay: '5',
        matchMode: 'tokens',
        expectedTokens: ['5'],
      },
      {
        labelEn: 'Divide by zero (10 / 0)',
        labelAr: 'القسمة على صفر (10 / 0)',
        stdin: '10 / 0 n',
        expectedDisplay: 'Error: cannot divide by zero',
        matchMode: 'regex',
        regex: 'zero|error|cannot|invalid',
      },
    ],
    requirePatterns: [
      { pattern: '\\badd\\s*\\(', labelEn: 'Define and use `add(...)` function', labelAr: 'عرّف واستخدم دالة `add(...)`' },
      { pattern: '\\bdivide\\s*\\(', labelEn: 'Define and use `divide(...)` function', labelAr: 'عرّف واستخدم دالة `divide(...)`' },
    ],
    hintEn: 'Use `switch (op)` with `case \'+\':`, `case \'-\':`, `case \'*\':`, `case \'/\':` and check `if (num2 == 0)` before calling `divide(num1, num2)`.',
    hintAr: 'استخدم `switch (op)` للحالات الأربعة، وافحص `if (num2 == 0)` قبل استدعاء `divide(num1, num2)`.',
    solutionCode: `#include <iostream>
using namespace std;

double add(double a, double b)      { return a + b; }
double subtract(double a, double b) { return a - b; }
double multiply(double a, double b) { return a * b; }
double divide(double a, double b)   { return a / b; }

int main() {
    double num1, num2;
    char op;
    cin >> num1 >> op >> num2;
    switch (op) {
        case '+': cout << add(num1, num2) << endl; break;
        case '-': cout << subtract(num1, num2) << endl; break;
        case '*': cout << multiply(num1, num2) << endl; break;
        case '/':
            if (num2 == 0) cout << "Error: cannot divide by zero!" << endl;
            else cout << divide(num1, num2) << endl;
            break;
        default: cout << "Error: invalid operator!" << endl;
    }
    return 0;
}`,
    sourceLabel: 'Revision Sheet H.2',
  },
  {
    id: 'scr_swap_ref',
    moduleId: 7,
    difficulty: 'hard',
    titleEn: 'Swap Two Numbers (Call by Reference)',
    titleAr: 'تبديل قيمتي متغيرين بـ Call by Reference',
    promptEn:
      'Write a `void swapNums(int &a, int &b)` function using Call by Reference (`&`). Read two integers `x` and `y` in `main()`, call `swapNums(x, y)`, then print `x` followed by `y` after swapping.',
    promptAr:
      'اكتب دالة `void swapNums(int &a, int &b)` باستخدام الاستدعاء بالمرجع (`&`). اقرأ عددين صحيحين `x` و `y` في `main()` واستدعِ `swapNums(x, y)` ثم اطبع `x` يليه `y` بعد التبديل.',
    inputFormatEn: 'Two integers: `x y`.',
    inputFormatAr: 'عددان صحيحان: `x y`.',
    outputFormatEn: 'Print swapped `x` then `y` (in that exact order).',
    outputFormatAr: 'اطبع قيمة `x` الجديدة ثم قيمة `y` الجديدة (بهذا الترتيب).',
    sampleStdin: '3 9',
    sampleStdout: '9 3',
    testCases: [
      {
        labelEn: 'Swap 3 and 9 → 9 3',
        labelAr: 'تبديل 3 و 9 ← 9 3',
        stdin: '3 9',
        expectedDisplay: '9 3',
        matchMode: 'tokens',
        expectedTokens: ['9', '3'],
        orderedTokens: true,
      },
      {
        labelEn: 'Swap -2 and 15 → 15 -2',
        labelAr: 'تبديل -2 و 15 ← 15 -2',
        stdin: '-2 15',
        expectedDisplay: '15 -2',
        matchMode: 'tokens',
        expectedTokens: ['15', '-2'],
        orderedTokens: true,
      },
    ],
    requirePatterns: [
      { pattern: 'int\\s*&', labelEn: 'Use reference parameters (`int&`)', labelAr: 'استخدم معاملات بالمرجع (`int&`)' },
    ],
    hintEn: 'Use a temporary variable inside `void swapNums(int &a, int &b)`: `int temp = a; a = b; b = temp;`.',
    hintAr: 'استخدم متغيرًا مؤقتًا داخل `void swapNums(int &a, int &b)`: `int temp = a; a = b; b = temp;`.',
    solutionCode: `#include <iostream>
using namespace std;

void swapNums(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x, y;
    cin >> x >> y;
    swapNums(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,
    sourceLabel: 'Lecture 8 · Lab 09',
  },
];
