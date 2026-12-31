import type { ModuleSection } from '../../types/course';

/**
 * Full textbook-grade bilingual Study Notes for Track 2 · CS Modules 11, 12, and 13.
 * Preserves 100% of official CAI115 Lec 3, Binary_Arithmetic_Operations.html,
 * Lab 02, Lab 03, Lab 04, and Lec 5 (Parts 2–4).
 */

export const CS11_SECTIONS: ModuleSection[] = [
  {
    number: '11.1',
    titleEn: 'The Four Number Systems & Positional Place-Value System',
    titleAr: 'أنظمة العد الأربعة ومبدأ القيمة المكانية (Positional System)',
    sourceRef: 'Lec 3 (pp. 11–17) · Lab 02',
    summaryEn:
      'A number system represents quantities using a defined alphabet of digits and a Base (Radix). Computing relies on four positional systems: Decimal (Base-10), Binary (Base-2), Octal (Base-8), and Hexadecimal (Base-16), where every digit\'s value equals `digit × base^(position)`.',
    summaryAr:
      'نظام العد هو طريقة لتمثيل الكميات باستخدام مجموعة محددة من الرموز (الأرقام) و**أساس (Base / Radix)**. نستخدم في علوم الحاسب 4 أنظمة موضعية: العشري (أساس 10)، الثنائي (أساس 2)، الثماني (أساس 8)، والسداسي عشر (أساس 16)، حيث قيمة كل خانة تساوي `الرقم × (الأساس)^(الترتيب)`.',
    paragraphsEn: [
      'All four systems share the exact same **positional (place-value)** principle: digits to the **left** of the radix point carry non-negative powers (`b⁰, b¹, b², ...` starting at `0`!), while digits to the **right** of the radix point carry negative powers (`b⁻¹, b⁻², b⁻³, ...`).',
      'Look at all **four official worked expansions from Lec 3 (pp. 13–16)**:\n• **Decimal:** `(543.451)₁₀ = 5×10² + 4×10¹ + 3×10⁰ + 4×10⁻¹ + 5×10⁻² + 1×10⁻³ = 500 + 40 + 3 + 0.4 + 0.05 + 0.001`.\n• **Binary:** `(101.101)₂ = 1×2² + 0×2¹ + 1×2⁰ + 1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 4 + 0 + 1 + 0.5 + 0 + 0.125 = (5.625)₁₀`.\n• **Octal:** `(124.160)₈ = 1×8² + 2×8¹ + 4×8⁰ + 1×8⁻¹ + 6×8⁻² + 0×8⁻³ = 64 + 16 + 4 + 0.125 + 0.09375 = (84.21875)₁₀`.\n• **Hexadecimal:** `(1A3)₁₆ = 1×16² + 10×16¹ + 3×16⁰ = 256 + 160 + 3 = (419)₁₀` (substituting `A=10, B=11, C=12, D=13, E=14, F=15`).',
    ],
    paragraphsAr: [
      'الأنظمة الأربعة كلها مبنية على نفس القاعدة **الموضعية (Place-Value)**: الخانات على **يسار** الفاصلة تحمل قوى غير سالبة تبدأ من الصفر (`b⁰, b¹, b², ...`)، والخانات على **يمين** الفاصلة تحمل قوى سالبة (`b⁻¹, b⁻², b⁻³, ...`).',
      'راجع الأمثلة الأربعة الرسمية من المحاضرة 3 (ص 13–16):\n• **عشري:** `(543.451)₁₀ = 5×10² + 4×10¹ + 3×10⁰ + 4×10⁻¹ + 5×10⁻² + 1×10⁻³`.\n• **ثنائي:** `(101.101)₂ = 4 + 0 + 1 + 0.5 + 0 + 0.125 = (5.625)₁₀`.\n• **ثماني:** `(124.160)₈ = 1×64 + 2×8 + 4×1 + 1×0.125 + 6×0.015625 = (84.21875)₁₀`.\n• **سداسي عشر:** `(1A3)₁₆ = 1×256 + 10×16 + 3×1 = (419)₁₀` (حيث `A=10, B=11, C=12, D=13, E=14, F=15`).',
    ],
    tables: [
      {
        captionEn: 'The 4 Number Systems Used in Computing (Lec 3, p. 12)',
        captionAr: 'أنظمة العد الأربعة في علوم الحاسب (المحاضرة 3 — ص 12)',
        headersEn: ['System', 'Base', 'Allowed Digits', 'Computing Role'],
        headersAr: ['النظام', 'الأساس', 'الأرقام المسموحة', 'دوره في الحوسبة'],
        monoCols: [1, 2],
        rowsEn: [
          ['Decimal', '10', '0–9', 'Everyday human counting and arithmetic.'],
          ['Binary', '2', '0, 1', 'Native language of all digital hardware & logic gates.'],
          ['Octal', '8', '0–7', 'Compact shorthand for binary — each digit = **3 binary bits** (`2³ = 8`).'],
          ['Hexadecimal', '16', '0–9, A–F', 'Ultra-compact shorthand for binary — each digit = **4 binary bits** (`2⁴ = 16`); used in memory addresses, colors & debugging.'],
        ],
        rowsAr: [
          ['العشري (Decimal)', '10', '0–9', 'النظام اليومي الذي يستخدمه الإنسان في الحساب.'],
          ['الثنائي (Binary)', '2', '0, 1', 'اللغة الأم لكل الهاردوير الرقمي والبوابات المنطقية.'],
          ['الثماني (Octal)', '8', '0–7', 'اختصار مضغوط للثنائي — كل خانة ثمانية تساوي **3 بتات** (`2³ = 8`).'],
          ['السداسي عشر (Hex)', '16', '0–9, A–F', 'اختصار شديد للثنائي — كل خانة تساوي **4 بتات** (`2⁴ = 16`)؛ يُستخدم في عناوين الذاكرة والألوان والـ Debugging.'],
        ],
      },
      {
        captionEn: 'Master 0–15 Mapping Table (Memorize for Instant Exam Conversions! — Lec 3 p. 17)',
        captionAr: 'الجدول الذهبي من 0 إلى 15 (احفظه لتحويلات الامتحان الفورية! — المحاضرة 3 ص 17)',
        headersEn: ['Decimal', 'Binary (4-bit)', 'Octal', 'Hex'],
        headersAr: ['العشري (Dec)', 'الثنائي (4-bit)', 'الثماني (Oct)', 'السداسي عشر (Hex)'],
        monoCols: [0, 1, 2, 3],
        rowsEn: [
          ['0', '0000', '0', '0'],
          ['1', '0001', '1', '1'],
          ['2', '0010', '2', '2'],
          ['3', '0011', '3', '3'],
          ['4', '0100', '4', '4'],
          ['5', '0101', '5', '5'],
          ['6', '0110', '6', '6'],
          ['7', '0111', '7', '7'],
          ['8', '1000', '10', '8'],
          ['9', '1001', '11', '9'],
          ['10', '1010', '12', 'A'],
          ['11', '1011', '13', 'B'],
          ['12', '1100', '14', 'C'],
          ['13', '1101', '15', 'D'],
          ['14', '1110', '16', 'E'],
          ['15', '1111', '17', 'F'],
        ],
        rowsAr: [
          ['0', '0000', '0', '0'],
          ['1', '0001', '1', '1'],
          ['2', '0010', '2', '2'],
          ['3', '0011', '3', '3'],
          ['4', '0100', '4', '4'],
          ['5', '0101', '5', '5'],
          ['6', '0110', '6', '6'],
          ['7', '0111', '7', '7'],
          ['8', '1000', '10', '8'],
          ['9', '1001', '11', '9'],
          ['10', '1010', '12', 'A'],
          ['11', '1011', '13', 'B'],
          ['12', '1100', '14', 'C'],
          ['13', '1101', '15', 'D'],
          ['14', '1110', '16', 'E'],
          ['15', '1111', '17', 'F'],
        ],
      },
    ],
    keyPointsEn: [
      'A digit can NEVER equal or exceed its base! E.g., `(182)₈` is **INVALID** because `8` is not an octal digit (`0..7` only).',
      'Quick Hex anchors: `A = 1010 (10)`, `C = 1100 (12)`, `F = 1111 (15)` — every other letter is 1 step away!',
    ],
    keyPointsAr: [
      'ممنوع تمامًا وجود رقم يساوي أو أكبر من الأساس! مثلًا `(182)₈` **غير صحيح** لأن النظام الثماني أرقامه `0..7` فقط.',
      'علامات حفظ سريعة للـ Hex: `A = 1010 (10)`، `C = 1100 (12)`، `F = 1111 (15)` — وباقي الحروف فرقها 1 فقط!',
    ],
  },
  {
    number: '11.2',
    titleEn: 'Converting FROM Decimal (10 → 2, 8, 16) — Integers & Fractions',
    titleAr: 'التحويل من النظام العشري إلى أي نظام (صحيح وكسور)',
    sourceRef: 'Lec 3 (pp. 18–24) · Lab 02',
    summaryEn:
      'To convert a decimal number to Base `b` (`2`, `8`, or `16`), split it at the decimal point: repeatedly **divide the integer part by `b`** (reading remainders **bottom-to-top ↑**), and repeatedly **multiply the fractional part by `b`** (reading integer carries **top-to-bottom ↓**).',
    summaryAr:
      'لتحويل أي رقم عشري إلى الأساس `b` (`2` أو `8` أو `16`)، افصله عند العلامة العشرية: **الجزء الصحيح بالقسمة المتكررة على `b`** (ونقرأ البواقي من **تحت لفوق ↑**)، و**الجزء الكسري بالضرب المتكرر في `b`** (ونقرأ الأرقام الصحيحة الناتجة من **فوق لتحت ↓**).',
    paragraphsEn: [
      '**Two Methods for Decimal → Binary (Lec 3 pp. 18–19):**\n1. **Method 1 — Repeated Division by 2:** Divide by `2` until the quotient reaches `0`, recording each remainder (`0` or `1`). The FIRST remainder is the **LSB** (rightmost bit) and the LAST remainder is the **MSB** (leftmost bit), so read **bottom → top ↑**.\n2. **Method 2 — Sum of Powers of 2:** Write down the powers of 2 (`64, 32, 16, 8, 4, 2, 1`), pick the largest power that fits inside the remaining value, mark `1` for every power used and `0` for skipped powers! Example `(125)₁₀ = 64 + 32 + 16 + 8 + 4 + 0 + 1 = (1111101)₂`.',
      '**Decimal → Octal (÷ 8) & Decimal → Hex (÷ 16):** Use the exact same repeated-division engine with `8` or `16`. Remember for Hex: any remainder `10..15` MUST be converted to letters `A..F`! Official Lec 3 exercises: `(33)₁₀ = (41)₈`, `(88)₁₀ = (130)₈`, `(158)₁₀ = (236)₈`, `(166)₁₀ = (246)₈`, and `(910)₁₀ = (38E)₁₆`.',
      '**Fractional Part (`0.f → Base b`):** Multiply ONLY the fractional part by `b`. Record the whole-number part that crosses the decimal point, keep ONLY the remaining fraction for the next step, and stop when the fraction becomes `0` or reaches the requested precision. Read the captured digits **top → bottom ↓**! Example: `0.8125 → Base 2`: `0.8125×2=1.625 (1)` → `0.625×2=1.25 (1)` → `0.25×2=0.5 (0)` → `0.5×2=1.0 (1)` ⇒ **`(.1101)₂`**. Similarly `(35.45)₁₀ → Octal`: integer `35 = (43)₈`, fraction `0.45×8=3.6 (3)`, `0.6×8=4.8 (4)`, `0.8×8=6.4 (6)`, `0.4×8=3.2 (3)` ⇒ **`(43.3463...)₈`**.',
    ],
    paragraphsAr: [
      '**طريقتان للتحويل من عشري إلى ثنائي (محاضرة 3 ص 18–19):**\n1. **الطريقة الأولى — القسمة المتكررة على 2:** اقسم على `2` حتى يصل خارج القسمة إلى `0` وسجّل كل باقي (`0` أو `1`). أول باقي هو الـ **LSB** (أقصى اليمين) وآخر باقي هو الـ **MSB** (أقصى اليسار)، لذلك نقرأ البواقي من **تحت لفوق ↑**.\n2. **الطريقة الثانية — مجموع قوى العدد 2:** اكتب الأوزان (`64, 32, 16, 8, 4, 2, 1`) وحط `1` تحت القوى اللي مجموعها يساوي الرقم و `0` تحت الباقي! مثال المحاضرة: `(125)₁₀ = 64 + 32 + 16 + 8 + 4 + 0 + 1 = (1111101)₂`.',
      '**من عشري إلى ثماني (`÷ 8`) وإلى سداسي عشر (`÷ 16`):** نفس طريقة القسمة المتكررة تمامًا مع تبديل القاسم إلى `8` أو `16`، وفي السداسي عشر أي باقي من `10` إلى `15` يتحول فورًا إلى `A..F`! أمثلة المحاضرة 3 الرسمية: `(33)₁₀ = (41)₈`، `(88)₁₀ = (130)₈`، `(158)₁₀ = (236)₈`، `(166)₁₀ = (246)₈`، و `(910)₁₀ = (38E)₁₆`.',
      '**تحويل الكسر العشري (`0.f → الأساس b`):** اضرب **الجزء الكسري فقط** في `b`، خُد الرقم الصحيح اللي ظهر قبل العلامة، واحتفظ بالباقي الكسري فقط للخطوة التالية. نقرأ النواتج من **فوق لتحت ↓**! مثال: `0.8125` للثنائي: `0.8125×2=1.625 (1)` ← `0.625×2=1.25 (1)` ← `0.25×2=0.5 (0)` ← `0.5×2=1.0 (1)` ⇒ **`(.1101)₂`**. ومثال `(35.45)₁₀` للثماني: الصحيح `35 = (43)₈` والكسر `0.45×8=3.6 (3)`، `0.6×8=4.8 (4)`، `0.8×8=6.4 (6)`، `0.4×8=3.2 (3)` ⇒ **`(43.3463...)₈`**.',
    ],
    tables: [
      {
        captionEn: 'Official Worked Division Tables: (21)₁₀ → Bin, (166)₁₀ → Oct, (910)₁₀ → Hex (Lec 3 pp. 18, 20, 23)',
        captionAr: 'جداول القسمة الرسمية من المحاضرة 3: `(21)₁₀` ثنائي، `(166)₁₀` ثماني، `(910)₁₀` سداسي عشر',
        headersEn: ['Conversion', 'Division Steps (Read Remainders Bottom ↑ Top)', 'Final Answer'],
        headersAr: ['التحويل', 'خطوات القسمة (اقرأ البواقي من أسفل ↑ لأعلى)', 'الناتج النهائي'],
        monoCols: [0, 2],
        rowsEn: [
          ['(21)₁₀ → Bin', '`21÷2 = 10 R1` · `10÷2 = 5 R0` · `5÷2 = 2 R1` · `2÷2 = 1 R0` · `1÷2 = 0 R1`', '(10101)₂'],
          ['(166)₁₀ → Oct', '`166÷8 = 20 R6` · `20÷8 = 2 R4` · `2÷8 = 0 R2`', '(246)₈'],
          ['(910)₁₀ → Hex', '`910÷16 = 56 R14 (E)` · `56÷16 = 3 R8` · `3÷16 = 0 R3`', '(38E)₁₆'],
        ],
        rowsAr: [
          ['(21)₁₀ → Bin', '`21÷2 = 10 R1` · `10÷2 = 5 R0` · `5÷2 = 2 R1` · `2÷2 = 1 R0` · `1÷2 = 0 R1`', '(10101)₂'],
          ['(166)₁₀ → Oct', '`166÷8 = 20 R6` · `20÷8 = 2 R4` · `2÷8 = 0 R2`', '(246)₈'],
          ['(910)₁₀ → Hex', '`910÷16 = 56 R14 (E)` · `56÷16 = 3 R8` · `3÷16 = 0 R3`', '(38E)₁₆'],
        ],
      },
      {
        captionEn: 'Method 2 Visual: Sum of Powers of 2 for (125)₁₀ (Lec 3, p. 18)',
        captionAr: 'الطريقة الثانية بالجدول: مجموع قوى 2 للرقم `(125)₁₀` (المحاضرة 3 — ص 18)',
        headersEn: ['Power', '2⁶ (64)', '2⁵ (32)', '2⁴ (16)', '2³ (8)', '2² (4)', '2¹ (2)', '2⁰ (1)'],
        headersAr: ['القوة (الوزن)', '2⁶ (64)', '2⁵ (32)', '2⁴ (16)', '2³ (8)', '2² (4)', '2¹ (2)', '2⁰ (1)'],
        monoCols: [1, 2, 3, 4, 5, 6, 7],
        rowsEn: [
          ['Bit (125 = 64+32+16+8+4+1)', '1', '1', '1', '1', '1', '0', '1'],
        ],
        rowsAr: [
          ['البت (125 = 64+32+16+8+4+1)', '1', '1', '1', '1', '1', '0', '1'],
        ],
      },
    ],
    keyPointsEn: [
      '**Golden Direction Trap:** Integer division remainders are read **Bottom → Top ↑**; Fractional multiplication carries are read **Top → Bottom ↓**!',
      'When multiplying fractions, NEVER include the whole-number digit in the next multiplication—strip it off and multiply only the fractional remainder!',
    ],
    keyPointsAr: [
      '**أشهر فخ في الامتحان (اتجاه القراءة):** بواقي قسمة الجزء الصحيح تُقرأ من **تحت لفوق ↑**، أما نواتج ضرب الجزء الكسري فتُقرأ من **فوق لتحت ↓**!',
      'أثناء ضرب الكسور، **تخلّص من الرقم الصحيح** بعد تسجيله واضرب الجزء الكسري المتبقي فقط في الخطوة التالية.',
    ],
  },
  {
    number: '11.3',
    titleEn: 'Converting TO Decimal (2, 8, 16 → 10) — Positional Weight Expansion',
    titleAr: 'التحويل من أي نظام إلى النظام العشري (فك الأوزان المكانية)',
    sourceRef: 'Lec 3 (pp. 13–16, 20, 23)',
    summaryEn:
      'Every conversion TO Decimal uses one universal formula: multiply each digit by its positional weight `b^i` (starting at `i = 0` immediately left of the radix point and `-1` immediately right) and sum all products.',
    summaryAr:
      'أي تحويل **إلى النظام العشري** بيستخدم قانون واحد شامل: اضرب كل خانة في وزنها المكاني `b^i` (حيث `i = 0` للخانة الأولى يسار العلامة و `-1` لأول خانة يمينها) واجمع النواتج.',
    paragraphsEn: [
      'The universal formula is **`Value₁₀ = Σ (digitᵢ × Baseⁱ)`**. The biggest mistake students make on exams is starting the integer exponent at `1` instead of **`0`**—remember that the units position ALWAYS has weight `b⁰ = 1`!',
      'Let\'s verify three official Lec 3 examples:\n• **Octal → Decimal:** `(246)₈ = (2 × 8²) + (4 × 8¹) + (6 × 8⁰) = 128 + 32 + 6 = (166)₁₀`.\n• **Hex → Decimal:** `(1A3)₁₆ = (1 × 16²) + (10 × 16¹) + (3 × 16⁰) = 256 + 160 + 3 = (419)₁₀`.\n• **Binary → Decimal:** `(101.101)₂ = (1 × 4) + (0 × 2) + (1 × 1) + (1 × 0.5) + (0 × 0.25) + (1 × 0.125) = (5.625)₁₀`.',
    ],
    paragraphsAr: [
      'القانون العام هو **`Value₁₀ = Σ (digitᵢ × Baseⁱ)`**. أشهر غلطة في الامتحان هي البدء بالأس `1` بدل **`0`** — تذكر دائمًا أن أول خانة على يسار الفاصلة وزنها `b⁰ = 1`!',
      'تأكيد بثلاثة أمثلة رسمية من المحاضرة 3:\n• **ثماني ← عشري:** `(246)₈ = (2 × 64) + (4 × 8) + (6 × 1) = 128 + 32 + 6 = (166)₁₀`.\n• **سداسي عشر ← عشري:** `(1A3)₁₆ = (1 × 256) + (10 × 16) + (3 × 1) = 256 + 160 + 3 = (419)₁₀`.\n• **ثنائي ← عشري:** `(101.101)₂ = 4 + 0 + 1 + 0.5 + 0 + 0.125 = (5.625)₁₀`.',
    ],
    tables: [
      {
        captionEn: 'Quick Positional Weights Reference Table (Bases 2, 8, and 16)',
        captionAr: 'مرجع سريع لأوزان الخانات (قوى 2 و 8 و 16)',
        headersEn: ['Base', 'Positive Powers (Left of Point)', 'Negative Powers (Right of Point)'],
        headersAr: ['الأساس', 'القوى الموجبة (يسار الفاصلة)', 'القوى السالبة (يمين الفاصلة)'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['Base 2', '128, 64, 32, 16, 8, 4, 2, 1', '0.5, 0.25, 0.125, 0.0625'],
          ['Base 8', '512 (8³), 64 (8²), 8 (8¹), 1 (8⁰)', '0.125 (8⁻¹), 0.015625 (8⁻²)'],
          ['Base 16', '4096 (16³), 256 (16²), 16 (16¹), 1 (16⁰)', '0.0625 (16⁻¹), 0.00390625 (16⁻²)'],
        ],
        rowsAr: [
          ['أساس 2', '128, 64, 32, 16, 8, 4, 2, 1', '0.5, 0.25, 0.125, 0.0625'],
          ['أساس 8', '512 (8³), 64 (8²), 8 (8¹), 1 (8⁰)', '0.125 (8⁻¹), 0.015625 (8⁻²)'],
          ['أساس 16', '4096 (16³), 256 (16²), 16 (16¹), 1 (16⁰)', '0.0625 (16⁻¹), 0.00390625 (16⁻²)'],
        ],
      },
    ],
    keyPointsEn: [
      'For fast Binary → Decimal on 8-bit numbers, simply write `128  64  32  16  8  4  2  1` above the bits and add ONLY the weights sitting above a `1`!',
      'Always convert Hex letters (`A=10..F=15`) BEFORE multiplying by powers of `16`.',
    ],
    keyPointsAr: [
      'للتحويل السريع من ثنائي لعشري (8 بت)، اكتب `128  64  32  16  8  4  2  1` فوق البتات واجمع الأوزان اللي تحتها `1` فقط!',
      'حوّل حروف السداسي عشر (`A=10..F=15`) لأرقامها العشرية أولًا قبل الضرب في قوى `16`.',
    ],
  },
  {
    number: '11.4',
    titleEn: 'Fast Grouping Shortcuts: Binary ↔ Octal (3-Bit) & Binary ↔ Hex (4-Bit)',
    titleAr: 'اختصارات التجميع المباشر: الثنائي ↔ الثماني (3 بت) والثنائي ↔ السداسي عشر (4 بت)',
    sourceRef: 'Lec 3 (pp. 22, 25) · Lab 02',
    summaryEn:
      'Because `8 = 2³` and `16 = 2⁴`, converting between Binary and Octal/Hex requires ZERO division or multiplication—just direct bit-group substitution outward from the binary point!',
    summaryAr:
      'لأن `8 = 2³` و `16 = 2⁴`، التحويل بين الثنائي والثماني أو السداسي عشر **لا يحتاج أي قسمة أو ضرب** — مجرد تجميع واستبدال مباشر بدءًا من الفاصلة الثنائية للخارج!',
    paragraphsEn: [
      '**Binary ↔ Octal (3-Bit Groups, Lec 3 p. 22):** Every octal digit (`0..7`) replaces or comes from **exactly 3 bits** (`4-2-1` weights).\n• **Octal → Binary:** `(246)₈` → `2=010`, `4=100`, `6=110` ⇒ **`(010100110)₂`**.\n• **Binary → Octal (with fraction!):** `(10101011.1)₂` → group in 3s outward from the dot, **padding LEFT on the integer part and RIGHT on the fractional part**: `010 · 101 · 011 . 100` ⇒ `2 · 5 · 3 . 4` ⇒ **`(253.4)₈`**!',
      '**Binary ↔ Hexadecimal (4-Bit Groups, Lec 3 p. 25):** Every hex digit (`0..F`) replaces or comes from **exactly 4 bits** (`8-4-2-1` weights).\n• **Hex → Binary:** `(1A3)₁₆` → `1=0001`, `A=1010`, `3=0011` ⇒ **`(000110100011)₂`**.\n• **Binary → Hex:** `(1101 0111 1111 1000)₂` → `1101=D`, `0111=7`, `1111=F`, `1000=8` ⇒ **`(D7F8)₁₆`**.',
    ],
    paragraphsAr: [
      '**ثنائي ↔ ثماني (مجموعات 3 بتات — محاضرة 3 ص 22):** كل خانة ثمانية (`0..7`) تقابل **3 بتات بالضبط** (أوزان `4-2-1`).\n• **ثماني ← ثنائي:** `(246)₈` ← `2=010`, `4=100`, `6=110` ⇒ **`(010100110)₂`**.\n• **ثنائي ← ثماني (بكسور!):** `(10101011.1)₂` ← قسّم لمجموعات من 3 من عند الفاصلة للخارج مع **إكمال الأصفار يسار الجزء الصحيح ويمين الجزء الكسري**: `010 · 101 · 011 . 100` ⇒ `2 · 5 · 3 . 4` ⇒ **`(253.4)₈`**!',
      '**ثنائي ↔ سداسي عشر (مجموعات 4 بتات — محاضرة 3 ص 25):** كل خانة سداسي عشر (`0..F`) تقابل **4 بتات بالضبط** (أوزان `8-4-2-1`).\n• **سداسي عشر ← ثنائي:** `(1A3)₁₆` ← `1=0001`, `A=1010`, `3=0011` ⇒ **`(000110100011)₂`**.\n• **ثنائي ← سداسي عشر:** `(1101 0111 1111 1000)₂` ← `1101=D`, `0111=7`, `1111=F`, `1000=8` ⇒ **`(D7F8)₁₆`**.',
    ],
    callout: {
      labelEn: 'CRITICAL ZERO-PADDING RULE (Never Pad the Wrong Side!)',
      labelAr: 'قاعدة إكمال الأصفار الذهبية (ممنوع تعكس الجهة!)',
      textEn:
        'For **integers** (left of the point), pad missing zeros on the **LEFT** (`10 → 010`). For **fractions** (right of the point), pad missing zeros on the **RIGHT** (`.1 → .100`, which is `.4₈`, NOT `.001 = .1₈`!).',
      textAr:
        'للجزء **الصحيح** (يسار الفاصلة) نُكمل الأصفار على **اليسار** (`10 → 010`). أما للجزء **الكسري** (يمين الفاصلة) فنُكمل الأصفار على **اليمين** (`.1 → .100` فتصبح `.4₈` وليست `.001 = .1₈`!).',
      variant: 'trap',
    },
    keyPointsEn: [
      'Always start grouping **from the binary point outward**—leftward for the integer part, rightward for the fractional part.',
      'Never drop leading zeros inside middle groups when expanding Octal/Hex to Binary (e.g., `1` in Hex must be written `0001`, NOT `1`!).',
    ],
    keyPointsAr: [
      'ابدأ التجميع دائمًا **من الفاصلة الثنائية للخارج** — لليسار في الصحيح، ولليمين في الكسر.',
      'لا تحذف أبدًا الأصفار البادئة داخل المجموعات الوسطى عند فك الثماني أو السداسي عشر لثنائي (مثلًا `1` في الـ Hex يُكتب `0001` وليس `1`!).',
    ],
  },
  {
    number: '11.5',
    titleEn: 'Bridge Conversions (Octal ↔ Hex) & Complete 12-Route Master Matrix',
    titleAr: 'التحويل الجسري (الثماني ↔ السداسي عشر) وجدول الـ 12 مسارًا الكامل',
    sourceRef: 'Lec 3 (p. 26) · Lab 02',
    summaryEn:
      'There is no direct 1-step shortcut between Octal and Hexadecimal—use **Binary as a fast 2-step bridge** (`Octal → 3-bit Binary → Regroup 4-bit → Hex` and vice versa), avoiding slow decimal arithmetic completely.',
    summaryAr:
      'مفيش تحويل مباشر بخطوة واحدة بين الثماني والسداسي عشر — نستخدم **الثنائي كجسر سريع في خطوتين** (`ثماني ← 3 بتات ثنائي ← إعادة تجميع 4 بتات ← سداسي عشر` والعكس)، وده أسرع وأدق بكتير من المرور بالعشري.',
    paragraphsEn: [
      '**Example: `(253.4)₈ → Hex`:** Step 1 (expand each octal digit to 3 bits): `2=010`, `5=101`, `3=011`, `.4=.100` → `010101011.100₂`. Step 2 (regroup into 4s outward from the point): `0000 1010 1011 . 1000` → `A B . 8` ⇒ **`(AB.8)₁₆`**! Reverse check: `(AB.8)₁₆ → 1010 1011 . 1000 → 010 101 011 . 100 = (253.4)₈` ✓.',
    ],
    paragraphsAr: [
      '**مثال: تحويل `(253.4)₈` إلى سداسي عشر:** الخطوة 1 (فك كل خانة ثمانية إلى 3 بتات): `2=010`, `5=101`, `3=011`, `.4=.100` ← `010101011.100₂`. الخطوة 2 (أعد التجميع في مجموعات من 4 من عند الفاصلة): `1010 1011 . 1000` ← `A B . 8` ⇒ **`(AB.8)₁₆`**! وللتأكد بالعكس: `(AB.8)₁₆ → 1010 1011 . 1000 → 010 101 011 . 100 = (253.4)₈` ✓.',
    ],
    tables: [
      {
        captionEn: 'Complete 12-Route Number System Conversion Cheat Sheet (All Base Pairs)',
        captionAr: 'الخريطة الشاملة لجميع مسارات التحويل الـ 12 بين أنظمة العد',
        headersEn: ['From → To', 'Exact Method'],
        headersAr: ['من ← إلى', 'الطريقة الدقيقة'],
        monoCols: [0],
        rowsEn: [
          ['Dec → Bin / Oct / Hex', 'Integer: Repeated `÷ b` (read bottom ↑ top) · Fraction: Repeated `× b` (read top ↓ bottom).'],
          ['Bin / Oct / Hex → Dec', 'Positional expansion `Σ digit × b^i` (left: `b⁰, b¹...`; right: `b⁻¹, b⁻²...`).'],
          ['Bin → Oct / Oct → Bin', 'Group into **3-bit** blocks outward from point / replace each digit with 3 bits.'],
          ['Bin → Hex / Hex → Bin', 'Group into **4-bit** blocks outward from point / replace each digit with 4 bits.'],
          ['Oct → Hex', 'Bridge via Binary: `Oct → 3-bit Bin → Regroup 4-bit → Hex`.'],
          ['Hex → Oct', 'Bridge via Binary: `Hex → 4-bit Bin → Regroup 3-bit → Oct`.'],
        ],
        rowsAr: [
          ['Dec → Bin / Oct / Hex', 'الصحيح: قسمة متكررة `÷ b` (من تحت ↑ لفوق) · الكسر: ضرب متكرر `× b` (من فوق ↓ لتحت).'],
          ['Bin / Oct / Hex → Dec', 'فك الأوزان المكانية `Σ digit × b^i` (يسارًا `b⁰, b¹...` ويمينًا `b⁻¹, b⁻²...`).'],
          ['Bin → Oct / Oct → Bin', 'تجميع كل **3 بتات** من الفاصلة للخارج / أو استبدال كل خانة ثمانية بـ 3 بتات.'],
          ['Bin → Hex / Hex → Bin', 'تجميع كل **4 بتات** من الفاصلة للخارج / أو استبدال كل خانة بـ 4 بتات.'],
          ['Oct → Hex', 'عبر جسر الثنائي: `ثماني ← 3 بتات ثنائي ← إعادة تجميع 4 بتات ← سداسي عشر`.'],
          ['Hex → Oct', 'عبر جسر الثنائي: `سداسي عشر ← 4 بتات ثنائي ← إعادة تجميع 3 بتات ← ثماني`.'],
        ],
      },
    ],
    keyPointsEn: [
      'Using Binary as the bridge for `Octal ↔ Hex` is faster and far less error-prone than converting through Decimal.',
      'Practice all 12 pairs live in the **Interactive Sim** tab right next to these notes!',
    ],
    keyPointsAr: [
      'استخدام الثنائي كجسر في `Octal ↔ Hex` أسرع وأقل أخطاءً بكثير من المرور بالعشري.',
      'جرّب الـ 12 مسار عمليًا خطوة بخطوة في تاب **المحاكي التفاعلي** في نفس الدرس!',
    ],
  },
];

export const CS12_SECTIONS: ModuleSection[] = [
  {
    number: '12.1',
    titleEn: 'Binary Addition: Rules, Carry Chains & Binary Points',
    titleAr: 'الجمع الثنائي: القواعد، سلاسل الترحيل (Carries)، والكسور الثنائية',
    sourceRef: 'Lec 3 (pp. 28–29) · Binary Arithmetic Live · Lab 03',
    summaryEn:
      'Binary addition works identically to decimal column addition (right to left), except the carry threshold is **2** (`10₂`) instead of 10—there is no digit "2" in binary, so `1 + 1 = 0` carry `1`, and `1 + 1 + 1 = 1` carry `1`.',
    summaryAr:
      'الجمع الثنائي يعمل بنفس فكرة الجمع العشري (من اليمين لليسار عمودًا بعمود)، والفرق الوحيد أن عتبة الترحيل (Carry) هي **2** (`10₂`) بدل 10؛ لأن الثنائي لا يحتوي على الرقم "2"، فـ `1 + 1 = 0` ومعانا `1`، و `1 + 1 + 1 = 1` ومعانا `1`.',
    paragraphsEn: [
      '**Warm-Up Insight from Binary Arithmetic Live:** What is `1 + 1`? It depends on the domain! In **Decimal**, `1 + 1 = 2`; in **Binary Arithmetic**, `1 + 1 = 10₂`; in **Boolean Logic (OR)**, `1 OR 1 = 1`! Keep those three worlds crystal clear.',
      '**Official Worked Examples (Lec 3 p. 28 & Binary Arithmetic Live):**\n• **Standard Carry Chain:** `(01010)₂ + (11101)₂ = (100111)₂` (Decimal check: `10 + 29 = 39 ✓`).\n• **Growing a 5th Bit:** `1011 + 0110 = 10001` (`11 + 6 = 17 ✓` — a carry out of the leftmost column adds a new bit!).\n• **Ripple Carry:** `11011 + 10101 = 110000` (`27 + 21 = 48 ✓`).\n• **Binary Fractions (Line up the binary points!):** `101.11 + 011.01 = 1001.00` (`5.75 + 3.25 = 9.0 ✓`).',
    ],
    paragraphsAr: [
      '**تفرقة ذكية من المحاضرة التفاعلية:** ما ناتج `1 + 1`؟ يعتمد على السياق! في **العشري** = `2`، في **الجمع الثنائي** = `10₂`، وفي **البوابات المنطقية (`OR`)** = `1`! لا تخلط بينهم أبدًا.',
      '**الأمثلة الرسمية المحلولة (محاضرة 3 ص 28 و Binary Arithmetic Live):**\n• **مثال المحاضرة 3:** `(01010)₂ + (11101)₂ = (100111)₂` (التحقق بالعشري: `10 + 29 = 39 ✓`).\n• **ظهور بت إضافي:** `1011 + 0110 = 10001` (`11 + 6 = 17 ✓` — الترحيل الأخير ينزل كبت خامس).\n• **سلسلة ترحيل:** `11011 + 10101 = 110000` (`27 + 21 = 48 ✓`).\n• **جمع الكسور الثنائية (صفّ العلامات تحت بعضها!):** `101.11 + 011.01 = 1001.00` (`5.75 + 3.25 = 9.0 ✓`).',
    ],
    tables: [
      {
        captionEn: 'The 5 Single-Bit Binary Addition Rules (Lec 3 p. 28 & Lab 03 p. 3)',
        captionAr: 'قواعد الجمع الثنائي الخمسة (المحاضرة 3 ص 28 و Lab 03 ص 3)',
        headersEn: ['Operation', 'Sum Bit', 'Carry Out', 'Meaning'],
        headersAr: ['العملية', 'بت الناتج', 'الترحيل (Carry)', 'الشرح'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['0 + 0', '0', '0', 'No carry.'],
          ['0 + 1', '1', '0', 'No carry.'],
          ['1 + 0', '1', '0', 'No carry.'],
          ['1 + 1', '0', '1', 'Equals `10₂` (two) → write `0`, carry `1` left.'],
          ['1 + 1 + 1', '1', '1', 'Two `1`s + incoming carry `1` = `11₂` (three) → write `1`, carry `1` left.'],
        ],
        rowsAr: [
          ['0 + 0', '0', '0', 'بدون ترحيل.'],
          ['0 + 1', '1', '0', 'بدون ترحيل.'],
          ['1 + 0', '1', '0', 'بدون ترحيل.'],
          ['1 + 1', '0', '1', 'يساوي `10₂` (اثنين) ← نكتب `0` ونرحّل `1` لليسار.'],
          ['1 + 1 + 1', '1', '1', 'بتّان `1` + ترحيل داخل `1` = `11₂` (ثلاثة) ← نكتب `1` ونرحّل `1` لليسار.'],
        ],
      },
    ],
    keyPointsEn: [
      'Always verify your exam binary addition by converting both operands and your answer to decimal!',
      'When adding binary fractions, **align the binary points** and pad trailing zeros if needed.',
    ],
    keyPointsAr: [
      'راجع حلك دائمًا في الامتحان بتحويل الرقمين والناتج إلى العشري للتأكد 100%!',
      'عند جمع الكسور الثنائية، **رتّب الفواصل الثنائية تحت بعضها تمامًا** قبل الجمع.',
    ],
  },
  {
    number: '12.2',
    titleEn: 'Binary Subtraction by Direct Borrowing (Domino Borrow & Fractions)',
    titleAr: 'الطرح الثنائي بالاستلاف المباشر (الاستلاف المتتابع والكسور)',
    sourceRef: 'Binary Arithmetic Live · Lab 03 (pp. 5–6)',
    summaryEn:
      'In direct binary subtraction, borrowing `1` from the column on the left brings **`2` (`10₂`)** into your current column. When intermediate bits are `0`, a **Domino Borrow** flips every intermediate `0` into `1` until it reaches a `1` to decrement.',
    summaryAr:
      'في الطرح الثنائي بالاستلاف المباشر، استلاف `1` من الخانة التي على اليسار يعطي الخانة الحالية قيمة **`2` (`10₂`)**. ولو الخانات اللي على اليسار أصفار، بيحصل **استلاف متتابع (Domino Borrow)** بيقلب كل `0` في الطريق إلى `1` لحد ما يوصل لأول `1` ويخليه `0`.',
    paragraphsEn: [
      '**Official Worked Examples (Binary Arithmetic Live & Lab 03):**\n• **Standard Borrows:** `11010 − 01101 = 01101` (Decimal check: `26 − 13 = 13 ✓`, 3 borrows).\n• **Domino (Repeated) Borrow:** `100000 − 000001`: the rightmost `0` borrows all the way from bit 5 (`1` becomes `0`, every `0` in between becomes `1`, and bit 0 becomes `10₂`), yielding **`011111`** (`32 − 1 = 31 ✓`)! Same pattern on `1000 − 0001 = 0111` (`8 − 1 = 7`).\n• **Fractional Subtraction:** `110.1 − 11.11` → pad trailing zero to align (`110.10 − 011.11`) → **`10.11`** (`6.5 − 3.75 = 2.75 ✓`).\n• **Smaller Minus Bigger (`01001 − 10100`):** By hand, swap them (`10100 − 01001 = 01011`), then attach a minus sign → **`−1011`** (`9 − 20 = −11 ✓`). **Why this leads to §12.3:** a CPU has no pencil to "remember a minus sign"—it MUST encode negative numbers in pure `0`s and `1`s!',
    ],
    paragraphsAr: [
      '**الأمثلة الرسمية المحلولة (Binary Arithmetic Live و Lab 03):**\n• **استلاف عادي:** `11010 − 01101 = 01101` (التحقق: `26 − 13 = 13 ✓` بـ 3 استلافات).\n• **الاستلاف المتتابع (Domino Borrow):** `100000 − 000001`: الصفر اليمين يستلف من البت الخامس فيصبح `0` وكل الأصفار في الوسط تصبح `1` وأول خانة تصبح `10₂`، والناتج **`011111`** (`32 − 1 = 31 ✓`)! ونفسه في `1000 − 0001 = 0111` (`8 − 1 = 7`).\n• **طرح الكسور:** `110.1 − 11.11` ← أضف صفرًا للمحاذاة (`110.10 − 011.11`) ← الناتج **`10.11`** (`6.5 − 3.75 = 2.75 ✓`).\n• **أصغر ناقص أكبر (`01001 − 10100`):** يدويًا نبدّل (`10100 − 01001 = 01011`) ونضع إشارة سالب ← **`−1011`** (`9 − 20 = −11 ✓`). لكن **المعالج لا يملك إشارة سالب** — وده السبب إننا بندرس المتممات في الجزئية التالية!',
    ],
    tables: [
      {
        captionEn: 'The 5 Binary Subtraction Borrowing Rules (Binary Arithmetic Live & Lab 03)',
        captionAr: 'قواعد الطرح الثنائي بالاستلاف الخمسة',
        headersEn: ['Operation', 'Result Bit', 'Borrow Needed?'],
        headersAr: ['العملية', 'بت الناتج', 'هل يحتاج استلاف؟'],
        monoCols: [0, 1],
        rowsEn: [
          ['0 − 0', '0', 'No borrow.'],
          ['1 − 0', '1', 'No borrow.'],
          ['1 − 1', '0', 'No borrow.'],
          ['0 − 1', '1', '**Borrow 1** from left → `10₂ − 1 = 1`.'],
          ['0 − 1 − 1 (borrow owed)', '0', '**Borrow 1** from left → `10₂ − 1 − 1 = 0`.'],
        ],
        rowsAr: [
          ['0 − 0', '0', 'بدون استلاف.'],
          ['1 − 0', '1', 'بدون استلاف.'],
          ['1 − 1', '0', 'بدون استلاف.'],
          ['0 − 1', '1', '**استلاف 1** من اليسار ← تصبح `10₂ − 1 = 1`.'],
          ['0 − 1 − 1 (مع استلاف سابق)', '0', '**استلاف 1** من اليسار ← تصبح `10₂ − 1 − 1 = 0`.'],
        ],
      },
    ],
    keyPointsEn: [
      'A `1` borrowed from the left column is ALWAYS worth **`2` (`10₂`)** in the current column (NOT 10 decimal!).',
      'In a domino borrow like `100000 − 000001`, every `0` the borrow passes through becomes `1` and the donating `1` becomes `0`.',
    ],
    keyPointsAr: [
      'الـ `1` المستلف من الخانة اليسرى قيمته دائمًا **`2` (`10₂`)** في الخانة الحالية (وليس 10 عشري!).',
      'في الاستلاف المتتابع (`100000 − 000001`)، كل `0` يمر به الاستلاف يتحول إلى `1` والـ `1` المُقرِض يصبح `0`.',
    ],
  },
  {
    number: '12.3',
    titleEn: 'Representing Negative Numbers: Sign-Magnitude vs 1\'s vs 2\'s Complement',
    titleAr: 'تمثيل الأعداد السالبة: Sign-Magnitude ضد المتمم الأول والمتمم الثاني',
    sourceRef: 'Lec 3 (pp. 31–41) · Binary Arithmetic Live',
    summaryEn:
      'Computers store negative integers using 3 classic encoding schemes—Sign-Magnitude, One\'s Complement, and Two\'s Complement. Modern CPUs universally choose **Two\'s Complement** because it has a **unique zero (`00000000`)**, supports an extra negative value (`-128` in 8 bits), and lets one single adder circuit perform BOTH addition and subtraction.',
    summaryAr:
      'يُمثّل الحاسب الأعداد السالبة بـ 3 طرق معروفة: **Sign-Magnitude**، و**المتمم الأول (1\'s Complement)**، و**المتمم الثاني (2\'s Complement)**. كل المعالجات الحديثة تعتمد **المتمم الثاني** لأنه يملك **صفرًا واحدًا فقط (`00000000`)**، ويسمح لدارة جمع واحدة بتنفيذ الجمع والطرح معًا بدون دوائر إضافية.',
    paragraphsEn: [
      '**1. Sign-Magnitude (Lec 3 pp. 35–37, 40):** The leftmost bit (**MSB**) is the sign flag (`0` = positive, `1` = negative) and the remaining `n-1` bits hold the absolute magnitude. Example in 8 bits: `+45 = 0 0101101`, `−45 = 1 0101101`; `+5 = 00000101`, `−5 = 10000101`. **Three Fatal Flaws:** (a) Dual zero (`00000000 = +0` and `10000000 = −0`), (b) Inconsistent arithmetic (`00101101 + 10101101 ≠ 00000000`), and (c) The ALU must inspect signs separately and cannot simply add.',
      '**2. One\'s Complement (Lec 3 p. 40):** Negate a number by **flipping every bit** (`0 → 1`, `1 → 0`). Example: `+45 = 00101101` → `−45 = 11010010`; `+5 = 00000101` → `−5 = 11111010`. **Key Check:** A number plus its 1\'s complement ALWAYS equals all `1`s (`00101101 + 11010010 = 11111111 = −0`). **Remaining Flaw:** Still suffers from **dual zero** (`00000000 = +0` and `11111111 = −0`)!',
      '**3. Two\'s Complement — The Universal Standard (Lec 3 pp. 38, 41):** Negate a number by **(1) taking 1\'s complement (flip all bits)**, then **(2) adding `1`**. **Fast Exam Shortcut:** Copy bits from **right to left** unchanged up to and including the **first `1`**, then flip all remaining bits to the left! **Proofs from Lec 3 p. 41:**\n• Arithmetic check: `+45 (00101101) + (−45) (11010011) = 1 00000000` → discard 9th carry bit → **`00000000` (`0`) ✓**!\n• Unique zero check: 2\'s complement of `00000000` = `11111111 + 1 = 1 00000000` → discard 9th bit → **`00000000`** (ZERO has only ONE representation!).',
    ],
    paragraphsAr: [
      '**1. طريقة الإشارة والمقدار (`Sign-Magnitude` — محاضرة 3 ص 35–37، 40):** أقصى بت يسارًا (**MSB**) للإشارة (`0` موجب، `1` سالب) وباقي الـ `n-1` بتات للقيمة المطلقة. مثال 8-bit: `+45 = 0 0101101` و `−45 = 1 0101101`؛ `+5 = 00000101` و `−5 = 10000101`. **عيوبها الـ 3 القاتلة:** (أ) وجود صفرين (`+0 = 00000000` و `−0 = 10000000`)، (ب) الجمع المباشر يفشل (`45 + (−45) ≠ 0`)، (ج) تعقيد دوائر الـ ALU.',
      '**2. المتمم الأول (`One\'s Complement` — محاضرة 3 ص 40):** نعكس كل البتات (`0 → 1` و `1 → 0`). مثال: `+45 = 00101101` ← `−45 = 11010010`؛ `+5 = 00000101` ← `−5 = 11111010`. **خاصية التحقق:** أي رقم + متممه الأول يساوي كل البتات وحايد (`11111111`). **العيب المتبقي:** لا يزال يوجد **صفران** (`00000000` و `11111111 = −0`)!',
      '**3. المتمم الثاني (`Two\'s Complement` — المعيار العالمي، محاضرة 3 ص 38، 41):** **(1) اقلب كل البتات (1\'s Comp)** ثم **(2) اجمع `1`**. **اختصار الامتحان السريع:** انسخ البتات من **اليمين لليسار** كما هي حتى أول **`1`** (بما فيه هذا الـ `1`) ثم اقلب كل ما تبقى يساره! **إثباتات المحاضرة 3 ص 41:**\n• التحقق الحسابي: `+45 (00101101) + (−45) (11010011) = 1 00000000` ← نتجاهل البت التاسع ← **`00000000` (`0`) ✓**!\n• إثبات الصفر الوحيد: المتمم الثاني لـ `00000000` هو `11111111 + 1 = 1 00000000` ← بعد حذف البت التاسع يعود **`00000000`**!',
    ],
    tables: [
      {
        captionEn: 'Master Comparison of Signed Binary Schemes (4-bit & 8-bit Ranges — Lec 3 pp. 31–41)',
        captionAr: 'المقارنة الشاملة لأنظمة الأعداد السالبة ونطاقاتها في 4-bit و 8-bit',
        headersEn: ['Scheme', '−5 in 8-bit', 'Zero Representations', 'n-bit Range', '8-bit Range'],
        headersAr: ['النظام', 'تمثيل −5 (8-bit)', 'تمثيل الصفر', 'المدى العام (n-bit)', 'المدى في 8-bit'],
        monoCols: [1, 2, 3, 4],
        rowsEn: [
          ['Unsigned (Positive only)', 'N/A', '00000000 (1 zero)', '0 .. 2^n − 1', '0 .. +255'],
          ['Sign-Magnitude', '10000101', '00000000 & 10000000 (2)', '−(2^(n−1)−1) .. +(2^(n−1)−1)', '−127 .. +127'],
          ['One\'s Complement', '11111010', '00000000 & 11111111 (2)', '−(2^(n−1)−1) .. +(2^(n−1)−1)', '−127 .. +127'],
          ['Two\'s Complement ★', '11111011', '00000000 ONLY (1 unique)', '−2^(n−1) .. +(2^(n−1)−1)', '−128 .. +127'],
        ],
        rowsAr: [
          ['غير مؤشّر (Unsigned)', 'غير ممكن', '00000000 (صفر واحد)', '0 .. 2^n − 1', '0 .. +255'],
          ['Sign-Magnitude', '10000101', '00000000 و 10000000 (صفران)', '−(2^(n−1)−1) .. +(2^(n−1)−1)', '−127 .. +127'],
          ['المتمم الأول (1\'s Comp)', '11111010', '00000000 و 11111111 (صفران)', '−(2^(n−1)−1) .. +(2^(n−1)−1)', '−127 .. +127'],
          ['المتمم الثاني (2\'s Comp) ★', '11111011', '00000000 فقط (صفر وحيد)', '−2^(n−1) .. +(2^(n−1)−1)', '−128 .. +127'],
        ],
      },
    ],
    keyPointsEn: [
      'Exam favorite: in 8-bit **2\'s Complement**, the range is **`−128` to `+127`** (asymmetric by 1 because `10000000 = −128` instead of wasting a code on `−0`!).',
      'In 4-bit 2\'s complement, the range is **`−8` to `+7`**; in 4-bit Sign-Magnitude or 1\'s complement, it is `−7` to `+7`.',
      'Quick mental check for any 8-bit 2\'s complement number starting with `1` (like `11111110`): take its 2\'s complement (`00000010 = 2`) and attach minus → **`−2`**!',
    ],
    keyPointsAr: [
      'سؤال امتحان مضمون: مدى 8-bit في **المتمم الثاني** هو **`−128` إلى `+127`** (لأننا وفّرنا كود `−0` لصالح `−128 = 10000000`).',
      'في 4-bit: مدى المتمم الثاني هو **`−8` إلى `+7`**، بينما Sign-Magnitude والمتمم الأول `−7` إلى `+7`.',
      'لقراءة أي رقم 2\'s Complement يبدأ بـ `1` (مثل `11111110`): خذ متممه الثاني (`00000010 = 2`) وضع إشارة سالب ← **`−2`**!',
    ],
  },
  {
    number: '12.4',
    titleEn: 'CPU Subtraction by Adding: 1\'s Comp (End-Around Carry) vs 2\'s Comp (Discard Carry)',
    titleAr: 'الطرح بالجمع داخل المعالج: المتمم الأول (End-Around) ضد المتمم الثاني (إهمال Carry)',
    sourceRef: 'Binary Arithmetic Live · Lab 03 (pp. 7–14)',
    summaryEn:
      'CPUs compute `A − B` using ONLY an adder circuit: `A + Complement(B)`. Master the **single golden difference** between 1\'s and 2\'s complement when a Carry-Out appears: **1\'s Complement ADDS it back (End-Around Carry); 2\'s Complement DISCARDS it!**',
    summaryAr:
      'المعالج بيحسب `A − B` باستخدام دارة الجمع فقط: `A + متمم(B)`. احفظ **الفرق الذهبي الوحيد** بين المتمم الأول والثاني عند ظهور Carry-Out: **في المتمم الأول نجمعه على الناتج (End-Around Carry)، وفي المتمم الثاني نهمله ونحذفه فورًا!**',
    paragraphsEn: [
      '**Why Does Discarding the Carry Work in 2\'s Complement? (Binary Arithmetic Live):** In `n` bits, the 2\'s complement of `B` equals `2ⁿ − B`. Therefore `A + (2ⁿ − B) = 2ⁿ + (A − B)`. That extra `+ 2ⁿ` is literally the `1` sitting in the `(n+1)`-th carry-out bit! Dropping that carry subtracts `2ⁿ` and leaves the exact positive answer `A − B`.',
      '**Official Worked Walkthroughs (Binary Arithmetic Live & Lab 03):**\n• **Positive Result (Carry-Out = 1):** `10111 − 01001` (23 − 9): 2\'s comp of `01001` is `10111`. Add: `10111 + 10111 = 1 01110`. Carry = `1` → **Discard it** → positive **`+01110` (`+14`) ✓**.\n• **Negative Result (No Carry-Out):** `01010 − 10011` (10 − 19): 2\'s comp of `10011` is `01101`. Add: `01010 + 01101 = 10111` (5 bits, NO carry out). Result is **negative** → take 2\'s comp of `10111` = `01001` and add minus → **`−01001` (`−9`) ✓**.\n• **8-bit Signed Addition:** `−4 + 10`: `11111100 + 00001010 = 1 00000110` → discard carry → **`+6` ✓**. And `20 − 25`: `00010100 + 11100111 = 11111011` (no carry, MSB=1) → 2\'s comp is `00000101` → **`−5` ✓**.',
      '**Signed Overflow Detection Rule:** In fixed `n`-bit signed 2\'s complement arithmetic, **Overflow** happens ONLY when adding two numbers of the **same sign** produces a sum with the **opposite sign bit** (e.g., in 8-bit: `(+100) + (+50) = +150 > +127` wraps to negative; `(−100) + (−50) = −150 < −128` wraps to positive). Adding a positive and a negative number can NEVER overflow!',
    ],
    paragraphsAr: [
      '**ليه حذف الـ Carry في المتمم الثاني بيعطي الناتج الصح رياضيًا؟** في `n` بت، المتمم الثاني للعدد `B` يساوي `2ⁿ − B`. فلما نجمع `A + (2ⁿ − B)` الناتج بيكون `2ⁿ + (A − B)`. الزيادة `+ 2ⁿ` هي بالضبط البت الإضافي (Carry-Out)! فحذف الـ Carry معناها طرح `2ⁿ` فيتبقى `A − B` بالضبط!',
      '**أمثلة المحاضرة التفاعلية و Lab 03 المحلولة:**\n• **ناتج موجب (يوجد Carry-Out = 1):** `10111 − 01001` (`23 − 9`): المتمم الثاني لـ `01001` هو `10111`. نجمع: `10111 + 10111 = 1 01110`. يوجد Carry ← **نحذفه** ← الناتج موجب **`+01110` (`+14`) ✓**.\n• **ناتج سالب (لا يوجد Carry-Out):** `01010 − 10011` (`10 − 19`): المتمم الثاني لـ `10011` هو `01101`. نجمع: `01010 + 01101 = 10111` (لا يوجد Carry). الناتج **سالب** ← نأخذ المتمم الثاني لـ `10111` = `01001` ونضع سالب ← **`−01001` (`−9`) ✓**.\n• **أمثلة 8-bit مؤشّرة:** `−4 + 10`: `11111100 + 00001010 = 1 00000110` ← احذف Carry ← **`+6` ✓**. و `20 − 25`: `00010100 + 11100111 = 11111011` ← سالب، متممه `00000101` ← **`−5` ✓**.',
      '**قاعدة كشف الفيض (`Signed Overflow`):** في المتمم الثاني ذي الحجم الثابت `n` بت، يحدث Overflow فقط إذا جمعت رقمين **لهما نفس الإشارة** فظهر ناتج **بإشارة معاكسة** (مثلًا في 8-bit: `(+100) + (+50) = +150 > +127` فيتحول البت الأيسر إلى `1`!). أما جمع رقم موجب مع سالب فمستحيل يعمل Overflow أبدًا.',
    ],
    tables: [
      {
        captionEn: 'THE Golden Comparison: 1\'s Complement vs 2\'s Complement Subtraction (A − B)',
        captionAr: 'المقارنة الذهبية: الطرح بالمتمم الأول ضد الطرح بالمتمم الثاني (`A − B`)',
        headersEn: ['Step / Case', '1\'s Complement Method', '2\'s Complement Method'],
        headersAr: ['الخطوة / الحالة', 'طريقة المتمم الأول (1\'s Comp)', 'طريقة المتمم الثاني (2\'s Comp)'],
        rowsEn: [
          ['Step 1: Pad Equal Width', 'Pad `A` and `B` with leading zeros to the same bit width `n`.', 'Pad `A` and `B` with leading zeros to the same bit width `n`.'],
          ['Step 2: Transform `B` & Add', 'Compute `1\'s Comp(B)` (flip bits) and add `A + 1\'s(B)`.', 'Compute `2\'s Comp(B)` (flip bits + 1) and add `A + 2\'s(B)`.'],
          ['Case 1: Carry-Out = `1` (Positive)', 'Result is **POSITIVE (+)** → **ADD the carry back** to the LSB (**End-Around Carry**)!', 'Result is **POSITIVE (+)** → **DISCARD (drop) the carry**! Remaining `n` bits are the final answer.'],
          ['Case 2: Carry-Out = `0` (Negative)', 'Result is **NEGATIVE (−)** → Take **`1\'s Comp`** of the sum and put a `−` sign.', 'Result is **NEGATIVE (−)** → Take **`2\'s Comp`** of the sum and put a `−` sign.'],
        ],
        rowsAr: [
          ['خطوة 1: توحيد عدد البتات', 'وحّد طول `A` و `B` بإضافة أصفار على اليسار ليصبحا `n` بت.', 'وحّد طول `A` و `B` بإضافة أصفار على اليسار ليصبحا `n` بت.'],
          ['خطوة 2: المتمم ثم الجمع', 'احسب `1\'s Comp(B)` (اقلب البتات) واجمع `A + 1\'s(B)`.', 'احسب `2\'s Comp(B)` (اقلب البتات + 1) واجمع `A + 2\'s(B)`.'],
          ['حالة 1: يوجد Carry-Out (`1`)', 'الناتج **موجب (+)** ← **اجمع الـ Carry على أقصى اليمين (`End-Around Carry`)**!', 'الناتج **موجب (+)** ← **أهمل واحذف الـ Carry**! والباقي هو الناتج النهائي مباشرة.'],
          ['حالة 2: لا يوجد Carry-Out (`0`)', 'الناتج **سالب (−)** ← خُذ **`1\'s Comp`** للمجموع وضع إشارة `−`.', 'الناتج **سالب (−)** ← خُذ **`2\'s Comp`** للمجموع وضع إشارة `−`.'],
        ],
      },
    ],
    keyPointsEn: [
      'NEVER forget Step 1 (equal bit-width padding)! E.g., for `10111 − 1001`, pad `1001` to `01001` BEFORE flipping bits!',
      'Special case `A − 0` in 2\'s complement: `2\'s Comp(0) = 0` with an implicit wrap carry, so `A − 0 = +A` (and `0 − 0 = 0`).',
    ],
    keyPointsAr: [
      'إوعى تنسى توحيد عدد البتات قبل قلب البتات! مثلًا في `10111 − 1001` لازم تكتب `01001` الأول قبل ما تجيب المتمم!',
      'حالة خاصة: `A − 0` يساوي دائمًا `+A` (و `0 − 0 = 0`) لأن طرح الصفر لا يغير القيمة ولا يعطي ناتجًا سالبًا.',
    ],
  },
];

export const CS13_SECTIONS: ModuleSection[] = [
  {
    number: '13.1',
    titleEn: 'Analog vs Digital Signals & Analog-to-Digital Conversion (ADC)',
    titleAr: 'الإشارات التناظرية والرقمية والتحويل التناظري-الرقمي (ADC)',
    sourceRef: 'Lec 3 (pp. 3–7) · Binary Arithmetic Live (Part 2)',
    summaryEn:
      'Nature is mostly **Analog** (smooth, continuous, infinitely many values like voice and temperature), while computers are **Digital** (discrete `0` and `1` voltage levels). An **ADC** bridges the two worlds in 3 steps: **Sample → Quantize → Encode**.',
    summaryAr:
      'الطبيعة حولنا أغلبها **تناظرية (Analog)** (موجات متصلة ذات قيم لا نهائية كالصوت والحرارة)، بينما الكمبيوتر **رقمي (Digital)** يعمل بحالتين منفصلتين فقط (`0` و `1`). محوّل **ADC** يربط العالمين في 3 خطوات: **أخذ العينات (`Sample`) ← التكميم (`Quantize`) ← التشفير (`Encode`)**.',
    paragraphsEn: [
      '**Two Coupled Worlds (Lec 3 p. 3 & 7):** Modern electronic devices combine **Hardware** (physical circuits studied in Digital Logic Design) and **Software** (programs studied in Computer Science). Every digital circuit builds upward in 3 foundational layers: **(1) Two-Value Logic** (`0/1`, `ON/OFF`, `TRUE/FALSE`), **(2) Logic Gates** (elementary switches implementing logical rules), and **(3) Integrated Circuits (ICs)** (silicon chips combining gates into useful processors and controllers).',
      '**Analog vs Digital Examples:** Analog signals include human **voice**, **room temperature**, **light brightness**, and **old analog TV broadcasts**. Digital devices include **computers**, **smartphones**, **calculators**, and **digital microchips**. Digital wins for computing because signals resist noise, can be cleanly regenerated, store compactly in RAM/SSD, and execute reliably on logic gates.',
    ],
    paragraphsAr: [
      '**الركائز الثلاث لتصميم المنطق الرقمي (محاضرة 3 ص 3 و 7):** أي جهاز رقمي حديث يجمع بين **الهاردوير** (الدوائر المادية — تصميم المنطق الرقمي) و**السوفتوير** (البرامج — علوم الحاسب)، وتُبنى الأجهزة الرقمية على 3 مستويات: **(1) المنطق ثنائي القيمة** (`0/1`, `ON/OFF`)، **(2) البوابات المنطقية (Logic Gates)**، و**(3) الدوائر المتكاملة (`ICs`)** التي تدمج البوابات داخل شرائح السيليكون.',
      '**أمثلة سريعة:** التناظري (Analog) مثل **صوت الإنسان، درجة الحرارة، شدة الإضاءة، والبث التلفزيوني القديم**. والرقمي (Digital) مثل **الكمبيوتر، الهاتف الذكي، الآلة الحاسبة، والشرائح الرقمية**. ويتفوّق النظام الرقمي في الحوسبة لمقاومته العالية للتشويش وسهولة تخزينه ومعالجته.',
    ],
    steps: [
      {
        badge: '01 · Sample',
        titleEn: 'Sample (Measure at Regular Intervals)',
        titleAr: '1. أخذ العينات (Sample)',
        detailEn: 'Measure the amplitude of the continuous analog wave at fixed, regular moments in time (sampling rate). Sampling twice as often captures a closer copy of the sound—at the cost of twice as many bits to store!',
        detailAr: 'قياس ارتفاع الموجة التناظرية المتصلة على فترات زمنية ثابتة ومنتظمة. مضاعفة معدل أخذ العينات تعطي صوتًا أدق لكنها تضاعف حجم التخزين (البتات).',
      },
      {
        badge: '02 · Quantize',
        titleEn: 'Quantize (Round to Nearest Discrete Level)',
        titleAr: '2. التكميم / التقريب (Quantize)',
        detailEn: 'Round each continuous sample measurement to the closest allowed discrete step level.',
        detailAr: 'تقريب قيمة كل عينة مستمرة إلى أقرب مستوى رقمي منفصل مسموح به.',
      },
      {
        badge: '03 · Encode',
        titleEn: 'Encode (Convert Level to Binary)',
        titleAr: '3. التشفير الثنائي (Encode)',
        detailEn: 'Write each quantized level as a fixed-width binary number (`0`s and `1`s) ready for computer storage and processing.',
        detailAr: 'كتابة كل مستوى رقمي في صورة عدد ثنائي (`0` و `1`) جاهز للتخزين والمعالجة داخل الكمبيوتر.',
      },
    ],
    tables: [
      {
        captionEn: 'Head-to-Head Comparison: Analog vs Digital Systems (Lec 3 p. 5 & Binary Arithmetic Live)',
        captionAr: 'مقارنة كاملة من 7 أوجه: الأنظمة التناظرية ضد الرقمية (محاضرة 3 ص 5)',
        headersEn: ['Aspect', 'Analog System', 'Digital System'],
        headersAr: ['وجه المقارنة', 'النظام التناظري (Analog)', 'النظام الرقمي (Digital)'],
        rowsEn: [
          ['1. Nature', 'Continuous wave with infinitely many possible values.', 'Discrete fixed values (`0`s and `1`s).'],
          ['2. Accuracy', 'Degrades easily across copies and distance.', 'Highly precise with fixed voltage levels.'],
          ['3. Noise Resistance', 'Noise permanently distorts the waveform.', 'Robust; noisy digital signals can be cleanly regenerated.'],
          ['4. Storage', 'Hard to store; needs specialized physical media (tapes/vinyl).', 'Easy and compact on Flash, RAM, SSD, and HDD.'],
          ['5. Processing', 'Hard to modify or reprogram once built.', 'Easily processed and reprogrammed by CPUs & DSP chips.'],
          ['6. Temperature Stability', 'Drifts as temperature and physical conditions change.', 'Highly stable across operating conditions.'],
          ['7. Portability', 'Hard to transfer across different hardware.', 'Ports effortlessly between devices and platforms.'],
        ],
        rowsAr: [
          ['1. الطبيعة', 'موجة متصلة تأخذ عددًا لا نهائيًا من القيم.', 'قيم منفصلة ومحددة (`0` و `1`).'],
          ['2. الدقة', 'تتدهور الجودة بسهولة مع النسخ والمسافة.', 'دقة عالية جدًا بفضل مستويات الجهد الثابتة.'],
          ['3. مقاومة التشويش', 'التشويش يغيّر شكل الموجة بشكل دائم.', 'مقاومة قوية؛ يمكن إعادة توليد الإشارة الرقمية بنقاء تام.'],
          ['4. التخزين', 'صعب التخزين ويتطلب وسائط خاصة.', 'سهل جدًا ومضغوط على الرام والـ SSD والفلاشة.'],
          ['5. المعالجة', 'صعب التعديل أو إعادة البرمجة.', 'سهل المعالجة وإعادة البرمجة عبر المعالجات وشرائح DSP.'],
          ['6. الثبات الحراري', 'يتأثر ويتغير بتغير الحرارة والظروف البيئية.', 'مستقر وثابت عبر الظروف المختلفة.'],
          ['7. قابلية النقل', 'صعب نقله بين أجهزة مختلفة.', 'يُنسخ ويُنتقل بسهولة تامة بين مختلف المنصات.'],
        ],
      },
    ],
    keyPointsEn: [
      'Memorize the exact 3 ADC stages: **1. Sample → 2. Quantize → 3. Encode**.',
      'Higher sampling rate = higher fidelity (closer to original sound), but requires proportionally more storage bits.',
    ],
    keyPointsAr: [
      'احفظ مراحل الـ ADC الثلاثة بالترتيب: **1. Sample (عينات) ← 2. Quantize (تكميم) ← 3. Encode (تشفير ثنائي)**.',
      'زيادة معدل أخذ العينات يرفع جودة الصوت لكنه يزيد حجم الملف (عدد البتات المطلوبة للتخزين).',
    ],
  },
  {
    number: '13.2',
    titleEn: 'The 7 Logic Gates, Truth Tables, 74xx ICs, De Morgan\'s Laws & Circuit Design',
    titleAr: 'البوابات المنطقية الـ 7، جداول الحقيقة، شرائح 74xx، وقوانين دي مورجان وتصميم الدوائر',
    sourceRef: 'Lec 3 (pp. 50–52) · Binary Arithmetic Live · Lab 04',
    summaryEn:
      'Logic gates are the physical building blocks of all digital circuits—taking binary inputs and producing a single binary output. Master all 7 gates, their 74xx DIP-14 IC chips, De Morgan\'s Laws, and Lab 04\'s 4-step bidirectional circuit design method.',
    summaryAr:
      'البوابات المنطقية (Logic Gates) هي لبنات البناء الأساسية لكل الدوائر الرقمية — تستقبل مدخلات ثنائية وتخرج ناتجًا ثنائيًا واحدًا. أتقن البوابات الـ 7 وأرقام شرائحها `74xx`، وقوانين دي مورجان، وطريقة Lab 04 ذات الـ 4 خطوات لتحويل التعبير لدائرة والعكس.',
    paragraphsEn: [
      '**Three Major Applications of Logic Gates (Lab 04 p. 4):** **(1) Digital Computers** (building ALUs, Control Units, Registers, Memory circuits, and CPUs), **(2) Memory Systems** (Latches, Flip-flops, Registers, SRAM cells, Counters), and **(3) Control Systems** (automatic doors, elevators, washing machines, industrial machinery, robotics).',
      '**Quick Visual & Opposite-Pair Tricks (Lab 04 p. 13):** A **small circle (bubble)** on a gate\'s output ALWAYS means **NOT** (inverts the output). Notice the three exact opposite pairs: **`AND ↔ NAND`**, **`OR ↔ NOR`**, and **`XOR ↔ XNOR`**. On standard 14-pin DIP (`74xx`) lab ICs (Tinkercad / physical breadboard), **Pin 14 = `VCC` (+5V power)** and **Pin 7 = `GND` (ground)**.',
      '**De Morgan\'s Laws (Essential for Simplification & Quiz 2):**\n• **`(A · B)\' = A\' + B\'`** ("Break the bar, change the sign": NAND equals OR of inverted inputs).\n• **`(A + B)\' = A\' · B\'`** ("Break the bar, change the sign": NOR equals AND of inverted inputs).',
      '**Lab Door Circuit Puzzle (Binary Arithmetic Live):** "The lab door opens if you tap your card (`A`) **AND** enter your PIN (`B`), **OR** if the guard (`C`) overrides." Boolean expression: **`Door = (A · B) + C`**. When `A=0, B=0, C=1`, `Door = 1` (guard alone opens it!).',
    ],
    paragraphsAr: [
      '**التطبيقات الثلاثة الرئيسية للبوابات المنطقية (Lab 04 ص 4):** **(1) الحواسيب الرقمية** (بناء `ALU` و `CU` والمسجلات ودوائر الذاكرة والمعالجات)، **(2) أنظمة الذاكرة** (`Latches`, `Flip-flops`, `SRAM`, العدادات)، و**(3) أنظمة التحكم** (الأبواب الأوتوماتيكية، المصاعد، الغسالات، الروبوتات، والآلات الصناعية).',
      '**أسرار سريعة للامتحان والمعمل (Lab 04 ص 13):** وجود **دائرة صغيرة (Bubble)** عند مخرج أي بوابة يعني **نفي (`NOT`)**. وهناك 3 أزواج متعاكسة تمامًا: **`AND ↔ NAND`**، **`OR ↔ NOR`**، **`XOR ↔ XNOR`**. وفي شرائح المعمل `74xx` (ذات 14 رجلًا - DIP-14): **الرجل 14 = `VCC` (+5V)** و**الرجل 7 = `GND` (الأرضي)**.',
      '**قوانين دي مورجان (`De Morgan\'s Laws` — أساسية جدًا في كويز 2):**\n• **`(A · B)\' = A\' + B\'`** ("اقسم الشرطة واعكس العلامة": `NAND` تكافئ `OR` للمدخلات المنفية).\n• **`(A + B)\' = A\' · B\'`** ("اقسم الشرطة واعكس العلامة": `NOR` تكافئ `AND` للمدخلات المنفية).',
      '**لغز باب المعمل من المحاضرة:** "يفتح الباب إذا مررت الكارت (`A`) **و** أدخلت الرقم السري (`B`)، **أو** قام الحارس (`C`) بالفتح اليدوي." التعبير: **`Door = (A · B) + C`** — فلو `A=0, B=0, C=1` الباب يفتح (`1`)!',
    ],
    tables: [
      {
        captionEn: 'Master Reference: All 7 Logic Gates, Expressions, Rules & 74xx ICs (Lab 04 pp. 5–12)',
        captionAr: 'المرجع الشامل للبوابات المنطقية الـ 7 ومعادلاتها وأرقام شرائح `74xx` (Lab 04)',
        headersEn: ['Gate', 'Boolean Expr', '74xx IC', 'Output Rule (When Is Output = 1?)'],
        headersAr: ['البوابة', 'التعبير البولياني', 'شريحة 74xx', 'قاعدة الخرج (متى يكون الخرج = 1؟)'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['NOT', 'Y = A\'', '7404 (Hex)', 'Inverts single input (`0 → 1`, `1 → 0`).'],
          ['AND', 'Y = A · B', '7408 (Quad)', '`1` **only** when ALL inputs are `1`.'],
          ['OR', 'Y = A + B', '7432 (Quad)', '`1` when **at least one** input is `1`.'],
          ['NAND', 'Y = (A · B)\'', '7400 / 7401', 'Inverse of AND: `0` only when all inputs are `1` (Universal Gate).'],
          ['NOR', 'Y = (A + B)\'', '7402 (Quad)', 'Inverse of OR: `1` **only** when all inputs are `0` (Universal Gate).'],
          ['XOR', 'Y = A ⊕ B', '7486 (Quad)', '`1` when the two inputs are **different** (`0,1` or `1,0`).'],
          ['XNOR', 'Y = (A ⊕ B)\'', '74266 (Quad)', '`1` when the two inputs are **equal** (`0,0` or `1,1`).'],
        ],
        rowsAr: [
          ['NOT', 'Y = A\'', '7404 (Hex)', 'تعكس المدخل الواحد (`0 → 1` و `1 → 0`).'],
          ['AND', 'Y = A · B', '7408 (Quad)', 'تخرج `1` **فقط** إذا كانت كل المدخلات `1`.'],
          ['OR', 'Y = A + B', '7432 (Quad)', 'تخرج `1` إذا كان **واحد على الأقل** من المدخلات `1`.'],
          ['NAND', 'Y = (A · B)\'', '7400 / 7401', 'عكس AND: تخرج `0` فقط إذا كان الكل `1` (بوابة شاملة Universal).'],
          ['NOR', 'Y = (A + B)\'', '7402 (Quad)', 'عكس OR: تخرج `1` **فقط** إذا كان الكل `0` (بوابة شاملة Universal).'],
          ['XOR', 'Y = A ⊕ B', '7486 (Quad)', 'تخرج `1` إذا كان المدخلان **مختلفين** (`0,1` أو `1,0`).'],
          ['XNOR', 'Y = (A ⊕ B)\'', '74266 (Quad)', 'تخرج `1` إذا كان المدخلان **متشابهين** (`0,0` أو `1,1`).'],
        ],
      },
      {
        captionEn: 'Combined Truth Table for All Six 2-Input Gates (Lab 04, p. 13)',
        captionAr: 'جدول الحقيقة المجمّع لكل البوابات ثنائية المدخلات (Lab 04 — ص 13)',
        headersEn: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'],
        headersAr: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'],
        monoCols: [0, 1, 2, 3, 4, 5, 6, 7],
        rowsEn: [
          ['0', '0', '0', '0', '1', '1', '0', '1'],
          ['0', '1', '0', '1', '1', '0', '1', '0'],
          ['1', '0', '0', '1', '1', '0', '1', '0'],
          ['1', '1', '1', '1', '0', '0', '0', '1'],
        ],
        rowsAr: [
          ['0', '0', '0', '0', '1', '1', '0', '1'],
          ['0', '1', '0', '1', '1', '0', '1', '0'],
          ['1', '0', '0', '1', '1', '0', '1', '0'],
          ['1', '1', '1', '1', '0', '0', '0', '1'],
        ],
      },
    ],
    steps: [
      {
        badge: 'Expr → Circuit',
        titleEn: '4 Steps: From Boolean Expression to Logic Circuit (Lab 04 p. 14)',
        titleAr: '4 خطوات: من التعبير البولياني إلى الدائرة المنطقية (Lab 04 ص 14)',
        detailEn: '1) Split expression into terms/operations · 2) Draw one gate per operation starting from **innermost brackets** · 3) Connect each gate output into the next gate until final output `Y` · 4) Verify with a truth table (`2^n` rows).',
        detailAr: '1) قسّم التعبير إلى حدود وعمليات · 2) ارسم بوابة لكل عملية بدءًا من **الأقواس الداخلية أولًا** · 3) وصّل خرج كل بوابة بالبوابة التالية حتى الخرج النهائي `Y` · 4) تحقّق بجدول حقيقة (`2^n` صفًا).',
      },
      {
        badge: 'Circuit → Expr',
        titleEn: '4 Steps: From Logic Circuit to Boolean Expression (Lab 04 p. 14)',
        titleAr: '4 خطوات: من الدائرة المنطقية إلى التعبير البولياني (Lab 04 ص 14)',
        detailEn: '1) Label every intermediate gate output (`X1, X2, ...`) from left to right · 2) Write each gate\'s expression from its inputs · 3) Substitute step-by-step until you reach `Y` · 4) Verify with a truth table.',
        detailAr: '1) سمِّ خرج كل بوابة وسيطة (`X1, X2, ...`) من اليسار لليمين · 2) اكتب تعبير كل بوابة من مدخلاتها · 3) عوّض تدريجيًا حتى تصل للتعبير الكامل لـ `Y` · 4) تحقّق بجدول الحقيقة.',
      },
    ],
    keyPointsEn: [
      'Truth table with `n` input variables ALWAYS has **`2^n` rows** (2 vars → 4 rows, 3 vars → 8 rows, 4 vars → 16 rows).',
      '**NAND** (`7400/7401`) and **NOR** (`7402`) are called **Universal Gates** because any other logic gate can be built using only NANDs or only NORs.',
    ],
    keyPointsAr: [
      'جدول الحقيقة لعدد `n` من المتغيرات يحتوي دائمًا على **`2^n` صفًا** (متغيران = 4 صفوف، 3 متغيرات = 8 صفوف).',
      'بوابتي **NAND** (`7400/7401`) و **NOR** (`7402`) تُسمّيان **بوابات شاملة (Universal Gates)** لأنه يمكن بناء أي بوابة أخرى باستخدام إحداهما فقط.',
    ],
  },
  {
    number: '13.3',
    titleEn: 'Bitwise Operations (&, |, ^, ~) & Bit Shifting (<<, >>, Circular Shift)',
    titleAr: 'العمليات على البتات (Bitwise) وإزاحة البتات (Shift & Circular Shift)',
    sourceRef: 'Lec 3 (pp. 53–61) · Binary Arithmetic Live (Mission 111)',
    summaryEn:
      'Bitwise operators apply Boolean logic column-by-column across multi-bit binary words (`&` masks/clears, `|` sets, `~` flips, `^` toggles/encrypts), while Bit Shifting slides bits left (`<<` = `× 2^N`), right (`>>` = `÷ 2^N`), or wraps them around in a **Circular Shift** without losing any bit.',
    summaryAr:
      'عمليات البتات (`Bitwise`) تطبّق المنطق البولياني بتًا ببت على الأعداد الثنائية (`&` للتصفية/التصفير، `|` للتشغيل، `~` للقلب، `^` للتبديل والتشفير)، بينما **إزاحة البتات** تحرك البتات يسارًا (`<<` = ضرب في `2^N`) أو يمينًا (`>>` = قسمة على `2^N`) أو تدورها دائريًا (**Circular Shift**) بدون فقد أي بت.',
    paragraphsEn: [
      '**1. Bitwise AND (`&`) — Masking / Clearing Bits (Lec 3 p. 53 & Binary Arithmetic Live):** Mask bit `0` **clears**; mask bit `1` **keeps**! Example 1: `1100 & 1001 = 1000`. Example 2 (isolate lower nibble): `10110110 & 00001111 = 00000110`.',
      '**2. Bitwise OR (`|`) — Setting Bits to `1` (Lec 3 p. 54 & Binary Arithmetic Live):** Mask bit `1` **forces ON**; mask bit `0` **leaves unchanged**! Example 1: `1100 | 1001 = 1101`. Example 2 (smart-home lights — turn ON rooms 0 and 2 without changing rooms 5 and 7): `10100000 | 00000101 = 10100101`.',
      '**3. Bitwise NOT (`~`) — Unary Bit Flip (Lec 3 p. 55):** Takes ONE operand and flips every bit (`~1011 = 0100`; `~10110010 = 01001101`)—identical to computing **1\'s Complement**!',
      '**4. Bitwise XOR (`^`) — Toggling & Secret-Key Encryption (Binary Arithmetic Live):** Outputs `1` where bits differ. **XOR Magic:** XORing a message with the same secret key **twice** restores the exact original message (`(msg ^ key) ^ key = msg`)! Example: `11001010 ^ 01100110 = 10101100` (locked), then `10101100 ^ 01100110 = 11001010` (unlocked!). Used in encryption, parity bits, and checksums.',
      '**5. Logical & Circular Bit Shifts (Lec 3 pp. 56–57):**\n• **Logical Left Shift (`<< N`):** Slides all bits left by `N` positions and fills `0`s on the right (`00101101 << 2 = 10110100`). For unsigned integers, `<< N` equals **multiplying by `2^N`**!\n• **Logical Right Shift (`>> N`):** Slides all bits right by `N` positions and fills `0`s on the left (`00101101 >> 2 = 00001011`). For unsigned integers, `>> N` equals **integer division by `2^N`**!\n• **Left Circular Shift (Rotate Left):** Every bit shifts left, and the bit pushed out of the **MSB** does NOT disappear—it **wraps around into the LSB**, so **zero bits are lost** (`1011001` rotated left by 1 → `0110011`)!',
    ],
    paragraphsAr: [
      '**1. عملية `AND` البتية (`&`) — القناع وتصفير البتات (Masking):** في القناع، الصفر `0` **يمسح/يصفر** والواحد `1` **يبقي على القيمة**! مثال 1: `1100 & 1001 = 1000`. مثال 2 (عزل النصف الأيمن): `10110110 & 00001111 = 00000110`.',
      '**2. عملية `OR` البتية (`|`) — تشغيل البتات (Setting Bits):** في القناع، الواحد `1` **يشغّل البت (`1`)** والصفر `0` **يتركه كما هو**! مثال 1: `1100 | 1001 = 1101`. مثال 2 (إضاءة غرفتي 0 و 2 دون المساس بغرفتي 5 و 7): `10100000 | 00000101 = 10100101`.',
      '**3. عملية `NOT` البتية (`~`) — قلب كل البتات:** عملية أحادية تقلب كل بت (`~1011 = 0100` و `~10110010 = 01001101`) — وهي بالضبط **المتمم الأول (`1\'s Complement`)**!',
      '**4. عملية `XOR` البتية (`^`) — التبديل والتشفير:** تخرج `1` عند اختلاف البتّين. **سحر الـ `XOR`:** تطبيق `XOR` بنفس المفتاح السري **مرتين** يعيد الرسالة الأصلية كما هي (`(msg ^ key) ^ key = msg`)! مثال: `11001010 ^ 01100110 = 10101100` (تشفير)، ثم `10101100 ^ 01100110 = 11001010` (فك التشفير!).',
      '**5. إزاحة البتات المنطقية والدائرية (محاضرة 3 ص 56–57):**\n• **الإزاحة لليسار (`<< N`):** تحرك كل البتات يسارًا بمقدار `N` وتدخل أصفارًا من اليمين (`00101101 << 2 = 10110100`) — وتكافئ للأعداد غير المؤشرة **الضرب في `2^N`**!\n• **الإزاحة لليمين (`>> N`):** تحرك البتات يمينًا بمقدار `N` وتدخل أصفارًا من اليسار (`00101101 >> 2 = 00001011`) — وتكافئ **القسمة الصحيحة على `2^N`**!\n• **الإزاحة الدائرية لليسار (`Left Circular Shift`):** البت الذي يخرج من أقصى اليسار (**MSB**) لا يُفقد، بل **يدور ويدخل في أقصى اليمين (`LSB`)** (`1011001` ← `0110011`)!',
    ],
    tables: [
      {
        captionEn: 'Bitwise & Shift Operations Summary Table (Lec 3 pp. 50–57)',
        captionAr: 'ملخص عمليات البتات والإزاحة (المحاضرة 3 — ص 50–57)',
        headersEn: ['Operator', 'Action / Effect', 'Official Example'],
        headersAr: ['المعامل', 'الوظيفة / التأثير', 'مثال المحاضرة الرسمي'],
        monoCols: [0, 2],
        rowsEn: [
          ['AND (&)', 'Masks/clears bits (`0` clears, `1` keeps).', '1100 & 1001 = 1000'],
          ['OR (|)', 'Sets selected bits (`1` sets, `0` keeps).', '1100 | 1001 = 1101'],
          ['NOT (~)', 'Flips every bit (1\'s complement).', '~1011 = 0100'],
          ['XOR (^)', 'Toggles bits / reversible encryption & parity.', '11001010 ^ 01100110 = 10101100'],
          ['Left Shift (<<)', 'Shifts left, fills `0`s right (`× 2^N`).', '00101101 << 2 = 10110100'],
          ['Right Shift (>>)', 'Shifts right, fills `0`s left (`÷ 2^N`).', '00101101 >> 2 = 00001011'],
          ['Circular Shift', 'MSB wraps around to LSB — **no bits lost**.', '1011001 → 0110011'],
        ],
        rowsAr: [
          ['AND (&)', 'قناع وتصفير (`0` يصفر، `1` يبقي).', '1100 & 1001 = 1000'],
          ['OR (|)', 'تشغيل بتات محددة (`1` يشغل، `0` يبقي).', '1100 | 1001 = 1101'],
          ['NOT (~)', 'قلب كل البتات (المتمم الأول).', '~1011 = 0100'],
          ['XOR (^)', 'تبديل البتات / التشفير القابل للعكس وفحص التكافؤ.', '11001010 ^ 01100110 = 10101100'],
          ['إزاحة يسار (<<)', 'إزاحة يسار وإدخال أصفار يمينًا (`× 2^N`).', '00101101 << 2 = 10110100'],
          ['إزاحة يمين (>>)', 'إزاحة يمين وإدخال أصفار يسارًا (`÷ 2^N`).', '00101101 >> 2 = 00001011'],
          ['إزاحة دائرية', 'الـ MSB يلف ويدخل في الـ LSB — **بدون فقد بتات**.', '1011001 → 0110011'],
        ],
      },
    ],
    keyPointsEn: [
      'Memory hook from Binary Arithmetic Live: **`&` clears, `|` sets, `~` flips, `^` toggles**!',
      'Left shift by `3` (`<< 3`) multiplies an unsigned integer by `2³ = 8`; Right shift by `2` (`>> 2`) divides by `2² = 4`.',
    ],
    keyPointsAr: [
      'قاعدة الحفظ السريعة: **`&` يصفر، `|` يشغل، `~` يقلب، `^` يبدل**!',
      'الإزاحة يسارًا بـ `3` (`<< 3`) تضرب في `2³ = 8`، والإزاحة يمينًا بـ `2` (`>> 2`) تقسم صحيحًا على `2² = 4`.',
    ],
  },
  {
    number: '13.4',
    titleEn: 'Problem Solving, Algorithms, Flowcharts & Variable Trace Tables',
    titleAr: 'حل المشكلات، الخوارزميات، خرائط التدفق (Flowcharts)، وجداول التتبع',
    sourceRef: 'Lec 5 (pp. 8–23)',
    summaryEn:
      'Before writing code, solve the problem in 3 stages (**Analyze → Outline Requirements → Design Algorithm**), draw its visual **Flowchart** using the 5 standard symbols, and verify every variable step-by-step using a **Variable Trace Table**.',
    summaryAr:
      'قبل كتابة أي سطر كود، نحل المشكلة بـ 3 خطوات (**تحليل المشكلة ← تحديد المتطلبات ← تصميم الخوارزمية**)، ونرسم **خريطة التدفق (Flowchart)** بالرموز الـ 5 القياسية، ونتحقق من الحل بـ **جدول تتبع المتغيرات (Trace Table)**.',
    paragraphsEn: [
      '**Algorithms & Problem Solving (Lec 5 pp. 8–9):** Programming is a problem-solving process: **(1) Analyze the problem** (what is given & what is asked), **(2) Outline problem requirements** (inputs, outputs, formulas, rules), and **(3) Design an Algorithm**—a step-by-step problem-solving process that arrives at a solution in a **finite amount of time**.',
      '**Control Structures in Flowcharts (Lec 5 pp. 16–17):** Flowcharts organize logic using two fundamental structures: **Sequence Structure** (actions executed strictly one after another, top to bottom—like the Gross Pay program) and **Decision Structure** (a Diamond tests a Yes/No condition and chooses one of two branches). When a flowchart is too tall for one column or page, use matching **Connector circles** (`A`, `B`, ...) so the reader knows exactly where flow resumes.',
    ],
    paragraphsAr: [
      '**حل المشكلات والخوارزميات (محاضرة 5 ص 8–9):** البرمجة في جوهرها عملية حل مشكلات تمر بـ 3 مراحل: **(1) تحليل المشكلة** (المعطيات والمطلوب)، **(2) تحديد المتطلبات** (المدخلات والمخرجات والقوانين)، و**(3) تصميم خوارزمية (Algorithm)** — وهي خطوات متسلسلة واضحة تصل للحل في **وقت محدود (Finite Time)**.',
      '**هياكل التحكم في خرائط التدفق (محاضرة 5 ص 16–17):** تعتمد الخرائط على هيكلين أساسيين: **التسلسل (Sequence)** (خطوات تُنفذ بالترتيب من أعلى لأسفل مثل حساب الأجر)، و**اتخاذ القرار (Decision)** (المعيّن يفحص شرطًا بنعم/لا ويختار أحد مسارين). وعندما تطول الخريطة عن عمود أو صفحة، نستخدم **دوائر الربط (Connectors)** بحروف متطابقة (`A`, `B`, ...) لإكمال التدفق.',
    ],
    analogy: {
      titleEn: 'Official Lec 5 Analogy: An Algorithm Is a Cooking Recipe',
      titleAr: 'تشبيه المحاضرة الرسمي: الخوارزمية مثل وصفة الطبخ',
      textEn:
        'Just like a clear recipe lists exact ingredients (Inputs), unambiguous steps in strict order (Processing), and always finishes with a dish (Finite Output), a good algorithm leaves zero guesswork for the computer!',
      textAr:
        'تمامًا مثل وصفة الطبخ الواضحة التي تحدد المقادير (مدخلات)، ثم خطوات مرتبة بلا غموض (معالجة)، وتنتهي دائمًا بطبق جاهز في وقت محدد (مخرجات منتهية)!',
    },
    tables: [
      {
        captionEn: 'The 5 Standard Flowchart Symbols (Official Lec 5, pp. 11 & 17)',
        captionAr: 'الرموز القياسية الخمسة لخرائط التدفق (المحاضرة 5 — ص 11 و 17)',
        headersEn: ['Symbol Shape', 'Name', 'Purpose / Usage'],
        headersAr: ['الشكل الهندسي', 'الاسم', 'الوظيفة والاستخدام'],
        rowsEn: [
          ['Rounded Rectangle / Oval', 'Terminal (Start / End)', 'Marks the entry (`Start`) and exit (`End` / `Stop`) of a flowchart.'],
          ['Parallelogram', 'Input / Output (I/O)', 'Reads user input (`Read`, `Input`) or displays output (`Print`, `Display`).'],
          ['Rectangle', 'Process', 'Calculations, variable assignments, and internal data manipulation (`Sum = A + B`).'],
          ['Diamond', 'Decision (Branch)', 'Tests a Yes/No (True/False) condition; splits flow into 2 branches.'],
          ['Small Circle (A, B...)', 'Connector', 'Connects long flowcharts seamlessly across columns or pages using matching letters.'],
        ],
        rowsAr: [
          ['مستطيل مستدير / بيضاوي', 'البداية والنهاية (Terminal)', 'يحدد نقطة بداية (`Start`) ونهاية (`End` / `Stop`) الخريطة.'],
          ['متوازي أضلاع', 'إدخال / إخراج (Input / Output)', 'قراءة مدخلات المستخدم (`Read / Input`) أو عرض النتائج (`Print / Display`).'],
          ['مستطيل', 'عملية (Process)', 'العمليات الحسابية وتعيين قيم المتغيرات (`Sum = A + B`).'],
          ['معيّن (Diamond)', 'قرار (Decision)', 'فحص شرط نتيجته نعم/لا (`Yes / No`) للتفرع إلى مسارين.'],
          ['دائرة صغيرة (`A, B`)', 'موصل (Connector)', 'ربط أجزاء الخريطة الطويلة عبر الأعمدة أو الصفحات بنفس الحرف.'],
        ],
      },
      {
        captionEn: 'Official 6-Step Variable Trace Table: Gross Pay (Hours = 40, Pay Rate = 20 — Lec 5 pp. 12–15)',
        captionAr: 'جدول التتبع الرسمي من 6 خطوات لحساب الأجر (الساعات = 40، الأجر = 20 — محاضرة 5 ص 12–15)',
        headersEn: ['Step', 'Symbol', 'Action Executed', 'Hours', 'Pay Rate', 'Gross Pay'],
        headersAr: ['الخطوة', 'الرمز', 'العملية المنفّذة', 'Hours', 'Pay Rate', 'Gross Pay'],
        monoCols: [0, 3, 4, 5],
        rowsEn: [
          ['1', 'Output', 'Display `"How many hours did you work?"`', '?', '?', '?'],
          ['2', 'Input', 'Read `Hours` (user types `40`)', '40', '?', '?'],
          ['3', 'Output', 'Display `"How much do you get paid per hour?"`', '40', '?', '?'],
          ['4', 'Input', 'Read `Pay Rate` (user types `20`)', '40', '20', '?'],
          ['5', 'Process', '`Gross Pay = Hours × Pay Rate = 40 × 20`', '40', '20', '800'],
          ['6', 'Output', 'Display `"Your gross pay is 800"`', '40', '20', '800'],
        ],
        rowsAr: [
          ['1', 'إخراج', 'طباعة `"How many hours did you work?"`', '?', '?', '?'],
          ['2', 'إدخال', 'قراءة `Hours` (المستخدم أدخل `40`)', '40', '?', '?'],
          ['3', 'إخراج', 'طباعة `"How much do you get paid per hour?"`', '40', '?', '?'],
          ['4', 'إدخال', 'قراءة `Pay Rate` (المستخدم أدخل `20`)', '40', '20', '?'],
          ['5', 'معالجة', '`Gross Pay = Hours × Pay Rate = 40 × 20`', '40', '20', '800'],
          ['6', 'إخراج', 'طباعة `"Your gross pay is 800"`', '40', '20', '800'],
        ],
      },
      {
        captionEn: 'Summary of All 5 Official Worked Flowcharts (Lec 5, pp. 19–23)',
        captionAr: 'ملخص الأمثلة الـ 5 الرسمية لخرائط التدفق (المحاضرة 5 — ص 19–23)',
        headersEn: ['Example', 'Core Algorithm & Flowchart Logic'],
        headersAr: ['المثال الرسمي', 'منطق الخوارزمية وخريطة التدفق'],
        rowsEn: [
          ['Ex 1: Pass / Fail Grade', 'Input 4 marks `M1, M2, M3, M4` → `GRADE = (M1+M2+M3+M4)/4` → Decision: `is GRADE < 50?` → Yes: Print `"FAIL"`, No: Print `"PASS"`.'],
          ['Ex 2: Feet to Centimeters', 'Input `Lft` → Process `Lcm = Lft × 30` (note: Lec 5 uses `30` as simple slide factor; exact conversion in Lec 6 is `30.48 cm/ft`) → Print `Lcm`.'],
          ['Ex 3: Area & Perimeter of Rectangle', 'Input `length, width` → Process `area = length * width`, `perimeter = 2 * (length + width)` → Print results.'],
          ['Ex 4: Add Two Numbers', 'Declare `num1, num2, sum` → Read `num1, num2` → `sum = num1 + num2` → Display `sum`.'],
          ['Ex 5: Largest of Three (`A, B, C`)', 'Nested Decisions: `A > B?` → Yes branch tests `A > C?` (`A` vs `C`); No branch tests `B > C?` (`B` vs `C`).'],
        ],
        rowsAr: [
          ['مثال 1: ناجح أم راسب', 'إدخال 4 درجات `M1..M4` ← `GRADE = (M1+M2+M3+M4)/4` ← قرار `GRADE < 50?` ← نعم: `"FAIL"`، لا: `"PASS"`.'],
          ['مثال 2: القدم إلى سنتيمتر', 'إدخال `Lft` ← عملية `Lcm = Lft × 30` (ملاحظة: محاضرة 5 استخدمت `30` للتبسيط، والدقيق في محاضرة 6 هو `30.48`) ← طباعة `Lcm`.'],
          ['مثال 3: مساحة ومحيط المستطيل', 'إدخال `length, width` ← `area = length * width` و `perimeter = 2 * (length + width)` ← طباعة الناتج.'],
          ['مثال 4: جمع رقمين', 'تعريف `num1, num2, sum` ← قراءة `num1, num2` ← `sum = num1 + num2` ← عرض `sum`.'],
          ['مثال 5: أكبر 3 أرقام (`A, B, C`)', 'قراران متداخلان: هل `A > B`؟ لو نعم افحص `A > C` (`A` أو `C`)؛ ولو لا افحص `B > C` (`B` أو `C`).'],
        ],
      },
    ],
    keyPointsEn: [
      'A variable holds an unknown garbage value (`?`) until an Input or Process step explicitly assigns it a value.',
      'Lec 5 Assignment Practice Topics (p. 38): Circle Area (`π × r²`), Quadratic Roots (`D = b² − 4ac` with 3 cases `D > 0`, `D = 0`, `D < 0`), and Smallest of Three Numbers.',
    ],
    keyPointsAr: [
      'أي متغير يظل مجهول القيمة (`?`) في جدول التتبع حتى تُسند له قيمة عبر خطوة إدخال أو معالجة.',
      'تدريبات واجب محاضرة 5 (ص 38): مساحة الدائرة (`π × r²`)، جذور المعادلة التربيعية (`D = b² − 4ac` بحالاتها الثلاث `D > 0`, `D = 0`, `D < 0`)، وأصغر 3 أرقام.',
    ],
  },
];
