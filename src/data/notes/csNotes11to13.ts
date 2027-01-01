import type { ModuleSection } from '../../types/course';

/**
 * Visual PDF-slide-style bilingual Study Notes for Track 2 · CS Modules 11, 12, and 13.
 * Preserves 100% of official CAI115 Lec 3, Binary_Arithmetic_Operations.html,
 * Lab 02, Lab 03, Lab 04, and Lec 5 (Parts 2–4) with zero dense walls of text.
 */

export const CS11_SECTIONS: ModuleSection[] = [
  {
    number: '11.1',
    titleEn: 'The Four Number Systems & Positional Place-Value System',
    titleAr: 'أنظمة العد الأربعة ومبدأ القيمة المكانية',
    sourceRef: 'Lec 3 (pp. 11–17) · Lab 02',
    summaryEn:
      'Every number system uses a defined set of digits and a **Base (`b`)**. Digits left of the point carry powers `b⁰, b¹, b²...`, while digits right of the point carry negative powers `b⁻¹, b⁻²...`.',
    summaryAr:
      'كل نظام عد يعتمد على مجموعة أرقام و**أساس (`b`)**. الخانات يسار الفاصلة تحمل قوى موجبة تبدأ من الصفر (`b⁰, b¹, b²...`)، والخانات يمينها تحمل قوى سالبة (`b⁻¹, b⁻²...`).',
    cardGrids: [
      {
        titleEn: 'The 4 Computing Number Systems + Official Lec 3 Worked Examples (pp. 12–16)',
        titleAr: 'أنظمة العد الأربعة مع الأمثلة الرسمية من المحاضرة 3 (ص 12–16)',
        columns: 2,
        cards: [
          {
            badge: 'Base 10',
            color: 'cyan',
            titleEn: 'A — Decimal System',
            titleAr: 'أ — النظام العشري (Decimal)',
            bulletsEn: [
              '**Digits:** `0 – 9` (everyday human counting).',
              '**Example:** `(543.451)₁₀ = 5×10² + 4×10¹ + 3×10⁰ + 4×10⁻¹ + 5×10⁻² + 1×10⁻³`.',
            ],
            bulletsAr: [
              '**الأرقام:** `0 – 9` (الحساب البشري اليومي).',
              '**مثال:** `(543.451)₁₀ = 500 + 40 + 3 + 0.4 + 0.05 + 0.001`.',
            ],
          },
          {
            badge: 'Base 2',
            color: 'indigo',
            titleEn: 'B — Binary System',
            titleAr: 'ب — النظام الثنائي (Binary)',
            bulletsEn: [
              '**Digits:** `0, 1` (native language of all digital hardware).',
              '**Example:** `(101.101)₂ = 4 + 0 + 1 + 0.5 + 0 + 0.125 =` **`(5.625)₁₀`**.',
            ],
            bulletsAr: [
              '**الأرقام:** `0, 1` (اللغة الأم لكل الهاردوير الرقمي).',
              '**مثال:** `(101.101)₂ = 4 + 0 + 1 + 0.5 + 0 + 0.125 =` **`(5.625)₁₀`**.',
            ],
          },
          {
            badge: 'Base 8 (3-bit)',
            color: 'emerald',
            titleEn: 'C — Octal System',
            titleAr: 'ج — النظام الثماني (Octal)',
            bulletsEn: [
              '**Digits:** `0 – 7` (each octal digit = **3 binary bits**).',
              '**Example:** `(124.160)₈ = 64 + 16 + 4 + 0.125 + 0.09375 =` **`(84.21875)₁₀`**.',
            ],
            bulletsAr: [
              '**الأرقام:** `0 – 7` (كل خانة ثمانية = **3 بتات ثنائية**).',
              '**مثال:** `(124.160)₈ = 64 + 16 + 4 + 0.125 + 0.09375 =` **`(84.21875)₁₀`**.',
            ],
          },
          {
            badge: 'Base 16 (4-bit)',
            color: 'amber',
            titleEn: 'D — Hexadecimal System',
            titleAr: 'د — السداسي عشر (Hexadecimal)',
            bulletsEn: [
              '**Digits:** `0 – 9` and `A–F` (`10–15`); each hex digit = **4 binary bits**.',
              '**Example:** `(1A3)₁₆ = 1×256 + 10×16 + 3×1 =` **`(419)₁₀`**.',
            ],
            bulletsAr: [
              '**الرموز:** `0 – 9` و `A–F` (`10–15`)؛ كل خانة = **4 بتات ثنائية** (للعناوين والألوان).',
              '**مثال:** `(1A3)₁₆ = 1×256 + 10×16 + 3×1 =` **`(419)₁₀`**.',
            ],
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Master 0–15 Conversion Lookup Table (Memorize for Exams! — Lec 3, p. 17)',
        captionAr: 'الجدول الذهبي من 0 إلى 15 (احفظه لتحويلات الامتحان الفورية! — المحاضرة 3 ص 17)',
        headersEn: ['Dec', 'Binary (4-bit)', 'Octal', 'Hex', 'Dec', 'Binary (4-bit)', 'Octal', 'Hex'],
        headersAr: ['عشري', 'ثنائي (4-bit)', 'ثماني', 'Hex', 'عشري', 'ثنائي (4-bit)', 'ثماني', 'Hex'],
        monoCols: [0, 1, 2, 3, 4, 5, 6, 7],
        rowsEn: [
          ['0', '0000', '0', '0', '8', '1000', '10', '8'],
          ['1', '0001', '1', '1', '9', '1001', '11', '9'],
          ['2', '0010', '2', '2', '10', '1010', '12', 'A'],
          ['3', '0011', '3', '3', '11', '1011', '13', 'B'],
          ['4', '0100', '4', '4', '12', '1100', '14', 'C'],
          ['5', '0101', '5', '5', '13', '1101', '15', 'D'],
          ['6', '0110', '6', '6', '14', '1110', '16', 'E'],
          ['7', '0111', '7', '7', '15', '1111', '17', 'F'],
        ],
        rowsAr: [
          ['0', '0000', '0', '0', '8', '1000', '10', '8'],
          ['1', '0001', '1', '1', '9', '1001', '11', '9'],
          ['2', '0010', '2', '2', '10', '1010', '12', 'A'],
          ['3', '0011', '3', '3', '11', '1011', '13', 'B'],
          ['4', '0100', '4', '4', '12', '1100', '14', 'C'],
          ['5', '0101', '5', '5', '13', '1101', '15', 'D'],
          ['6', '0110', '6', '6', '14', '1110', '16', 'E'],
          ['7', '0111', '7', '7', '15', '1111', '17', 'F'],
        ],
      },
    ],
    keyPointsEn: [
      'A digit can NEVER equal or exceed its base (e.g., `(182)₈` is **INVALID** because octal only allows `0–7`).',
      'Fast Hex anchors: **`A = 1010 (10)`**, **`C = 1100 (12)`**, **`F = 1111 (15)`**.',
    ],
    keyPointsAr: [
      'ممنوع وجود رقم يساوي أو أكبر من الأساس (مثل `(182)₈` **خاطئ** لأن الثماني `0–7` فقط).',
      'علامات حفظ سريعة للـ Hex: **`A = 1010 (10)`**، **`C = 1100 (12)`**، **`F = 1111 (15)`**.',
    ],
  },
  {
    number: '11.2',
    titleEn: 'Converting FROM Decimal (10 → 2, 8, 16) — Integers & Fractions',
    titleAr: 'التحويل من النظام العشري إلى أي نظام (صحيح وكسور)',
    sourceRef: 'Lec 3 (pp. 18–24) · Lab 02',
    summaryEn:
      'Split any decimal number at the decimal point: **Integer part → repeated division `÷ b` (read bottom ↑ top)**; **Fractional part → repeated multiplication `× b` (read top ↓ bottom)**.',
    summaryAr:
      'افصل الرقم العشري عند العلامة: **الجزء الصحيح ← قسمة متكررة `÷ b` (اقرأ البواقي من تحت ↑ لفوق)**، و**الجزء الكسري ← ضرب متكرر `× b` (اقرأ الأرقام الصحيحة من فوق ↓ لتحت)**.',
    comparisons: [
      {
        captionEn: 'Two Official Methods for Decimal → Binary (Lec 3, pp. 18–19)',
        captionAr: 'طريقتا التحويل الرسميتان من العشري إلى الثنائي (المحاضرة 3 — ص 18–19)',
        left: {
          badge: 'METHOD 1',
          accent: 'cyan',
          titleEn: 'Repeated Division by `b`',
          titleAr: 'القسمة المتكررة على الأساس `b`',
          pointsEn: [
            'Works for **ALL target bases** (`÷ 2`, `÷ 8`, `÷ 16`).',
            'Divide until quotient = `0`, record every remainder.',
            'Read remainders **Bottom → Top ↑** (`LSB → MSB`).',
            'For Hex (`÷ 16`), convert remainders `10–15` to **`A–F`**!',
          ],
          pointsAr: [
            'تعمل مع **كل الأنظمة** (`÷ 2`, `÷ 8`, `÷ 16`).',
            'اقسم حتى يصل خارج القسمة إلى `0` وسجّل كل باقي.',
            'اقرأ البواقي من **تحت لفوق ↑** (`LSB → MSB`).',
            'في السداسي عشر (`÷ 16`) حوّل الباقي `10–15` إلى **`A–F`**!',
          ],
        },
        right: {
          badge: 'METHOD 2',
          accent: 'emerald',
          titleEn: 'Sum of Powers of 2 (Fast Binary!)',
          titleAr: 'مجموع قوى العدد 2 (الأسرع للثنائي!)',
          pointsEn: [
            'Write weights: `64, 32, 16, 8, 4, 2, 1`.',
            'Put `1` under every power you pick, `0` under skipped ones.',
            'Example `(125)₁₀ = 64 + 32 + 16 + 8 + 4 + 1` → **`(1111101)₂`**!',
            'Example `(21)₁₀ = 16 + 4 + 1` → **`(10101)₂`**!',
          ],
          pointsAr: [
            'اكتب أوزان قوى 2: `64, 32, 16, 8, 4, 2, 1`.',
            'ضع `1` تحت القوى المختارة و `0` تحت غير المختارة.',
            'مثال `(125)₁₀ = 64 + 32 + 16 + 8 + 4 + 1` ← **`(1111101)₂`**!',
            'مثال `(21)₁₀ = 16 + 4 + 1` ← **`(10101)₂`**!',
          ],
        },
      },
    ],
    tables: [
      {
        captionEn: 'Official Lec 3 Worked Division Examples (pp. 18, 20, 21, 23)',
        captionAr: 'أمثلة القسمة المتكررة الرسمية من المحاضرة 3 (ص 18، 20، 21، 23)',
        headersEn: ['Conversion', 'Division Steps (Read Bottom ↑ Top)', 'Answer'],
        headersAr: ['التحويل', 'خطوات القسمة (اقرأ من أسفل ↑ لأعلى)', 'الناتج'],
        monoCols: [0, 2],
        rowsEn: [
          ['(21)₁₀ → Bin', '`21÷2=10 R1` · `10÷2=5 R0` · `5÷2=2 R1` · `2÷2=1 R0` · `1÷2=0 R1`', '(10101)₂'],
          ['(166)₁₀ → Oct', '`166÷8=20 R6` · `20÷8=2 R4` · `2÷8=0 R2`', '(246)₈'],
          ['(33 / 88 / 158)₁₀ → Oct', 'Lec 3 p. 21 Practice: `33=(41)₈` · `88=(130)₈` · `158=(236)₈`', '41 / 130 / 236'],
          ['(910)₁₀ → Hex', '`910÷16=56 R14(E)` · `56÷16=3 R8` · `3÷16=0 R3`', '(38E)₁₆'],
        ],
        rowsAr: [
          ['(21)₁₀ → Bin', '`21÷2=10 R1` · `10÷2=5 R0` · `5÷2=2 R1` · `2÷2=1 R0` · `1÷2=0 R1`', '(10101)₂'],
          ['(166)₁₀ → Oct', '`166÷8=20 R6` · `20÷8=2 R4` · `2÷8=0 R2`', '(246)₈'],
          ['(33 / 88 / 158)₁₀ → Oct', 'تدريبات ص 21: `33=(41)₈` · `88=(130)₈` · `158=(236)₈`', '41 / 130 / 236'],
          ['(910)₁₀ → Hex', '`910÷16=56 R14(E)` · `56÷16=3 R8` · `3÷16=0 R3`', '(38E)₁₆'],
        ],
      },
      {
        captionEn: 'Method 2 Visual Table: `(125)₁₀` as Sum of Powers of 2 (Lec 3, p. 18)',
        captionAr: 'جدول الطريقة الثانية: `(125)₁₀` كمجموع قوى العدد 2 (المحاضرة 3 — ص 18)',
        headersEn: ['Power', '2⁶ (64)', '2⁵ (32)', '2⁴ (16)', '2³ (8)', '2² (4)', '2¹ (2)', '2⁰ (1)'],
        headersAr: ['الوزن', '2⁶ (64)', '2⁵ (32)', '2⁴ (16)', '2³ (8)', '2² (4)', '2¹ (2)', '2⁰ (1)'],
        monoCols: [1, 2, 3, 4, 5, 6, 7],
        rowsEn: [['Bit (125)', '1', '1', '1', '1', '1', '0', '1']],
        rowsAr: [['البت (125)', '1', '1', '1', '1', '1', '0', '1']],
      },
    ],
    cardGrids: [
      {
        titleEn: 'Converting Decimal Fractions (`0.f × b`, Read Top ↓ Bottom)',
        titleAr: 'تحويل الكسور العشرية (`0.f × b` — القراءة من فوق ↓ لتحت)',
        columns: 2,
        cards: [
          {
            badge: '× 2',
            color: 'indigo',
            titleEn: 'Example 1: `0.8125₁₀` → Binary',
            titleAr: 'مثال 1: `0.8125₁₀` إلى ثنائي',
            bulletsEn: [
              '`0.8125 × 2 = 1.625` → capture **`1`** (keep `.625`)',
              '`0.625 × 2 = 1.25` → capture **`1`** (keep `.25`)',
              '`0.25 × 2 = 0.50` → capture **`0`** · `0.50 × 2 = 1.0` → **`1`**',
            ],
            bulletsAr: [
              '`0.8125 × 2 = 1.625` ← خُد **`1`** (الباقي `.625`)',
              '`0.625 × 2 = 1.25` ← خُد **`1`** (الباقي `.25`)',
              '`0.25 × 2 = 0.50` ← **`0`** · `0.50 × 2 = 1.0` ← **`1`**',
            ],
            footerEn: 'Read Top ↓ Bottom ⇒ `(.1101)₂`',
            footerAr: 'القراءة من فوق ↓ لتحت ⇒ `(.1101)₂`',
          },
          {
            badge: '× 8',
            color: 'amber',
            titleEn: 'Example 2: `(35.45)₁₀` → Octal',
            titleAr: 'مثال 2: `(35.45)₁₀` إلى ثماني',
            bulletsEn: [
              'Integer: `35÷8 = 4 R3`, `4÷8 = 0 R4` ⇒ **`43`**.',
              'Fraction `×8`: `.45→3.6 (3)`, `.6→4.8 (4)`, `.8→6.4 (6)`, `.4→3.2 (3)`.',
            ],
            bulletsAr: [
              'الصحيح: `35÷8 = 4 R3` و `4÷8 = 0 R4` ⇒ **`43`**.',
              'الكسر `×8`: `.45→3.6 (3)`، `.6→4.8 (4)`، `.8→6.4 (6)`، `.4→3.2 (3)`.',
            ],
            footerEn: 'Result ⇒ `(43.3463...)₈` (verify in Sim!)',
            footerAr: 'الناتج ⇒ `(43.3463...)₈` (جرّبه في المحاكي!)',
          },
        ],
      },
    ],
    keyPointsEn: [
      '**Integer remainders:** Read **Bottom ↑ Top** · **Fraction carries:** Read **Top ↓ Bottom**!',
      'NEVER include the captured whole digit in the next fractional multiplication step!',
    ],
    keyPointsAr: [
      '**بواقي الصحيح:** من **تحت ↑ لفوق** · **نواتج الكسر:** من **فوق ↓ لتحت**!',
      'بعد أخذ الرقم الصحيح في ضرب الكسور، اضرب **الباقي الكسري فقط** في الخطوة التالية.',
    ],
  },
  {
    number: '11.3',
    titleEn: 'Converting TO Decimal (2, 8, 16 → 10) — Positional Expansion',
    titleAr: 'التحويل من أي نظام إلى العشري (فك الأوزان المكانية)',
    sourceRef: 'Lec 3 (pp. 13–16, 20, 23)',
    summaryEn:
      'Every conversion TO Decimal uses one universal formula: multiply each digit by its positional weight `Base^position` (starting at `0` left of the point and `-1` right) and sum all terms.',
    summaryAr:
      'كل تحويل إلى النظام العشري يستخدم قانونًا واحدًا فقط: اضرب كل خانة في وزنها المكاني `Base^position` (حيث `0` يسار العلامة و `-1` يمينها) واجمع النواتج.',
    syntaxBoxes: [
      {
        color: 'cyan',
        labelEn: 'Universal Any-Base → Decimal Formula',
        labelAr: 'القانون الشامل للتحويل من أي نظام إلى العشري',
        syntax: 'Value₁₀ = Σ ( digitᵢ × Baseⁱ )   [left of point: i = 0, 1, 2... | right: i = -1, -2...]',
        noteEn: 'Biggest exam trap: units digit ALWAYS has exponent `0` (`b⁰ = 1`), NEVER `1`!',
        noteAr: 'أشهر غلطة في الامتحان: أول خانة يسار الفاصلة أسّها **`0`** (`b⁰ = 1`) وليس `1`!',
      },
    ],
    cardGrids: [
      {
        titleEn: 'Official Lec 3 Worked Expansions',
        titleAr: 'تطبيقات محلولة من المحاضرة 3',
        columns: 3,
        cards: [
          { badge: 'Bin → Dec', color: 'cyan', titleEn: '`(101.101)₂`', titleAr: '`(101.101)₂`', bodyEn: '`1×4 + 0×2 + 1×1 + 1×0.5 + 0×0.25 + 1×0.125`', bodyAr: '`1×4 + 0×2 + 1×1 + 1×0.5 + 0×0.25 + 1×0.125`', footerEn: '= **`(5.625)₁₀`**', footerAr: '= **`(5.625)₁₀`**' },
          { badge: 'Oct → Dec', color: 'emerald', titleEn: '`(246)₈`', titleAr: '`(246)₈`', bodyEn: '`(2 × 8²) + (4 × 8¹) + (6 × 8⁰) = 128 + 32 + 6`', bodyAr: '`(2 × 64) + (4 × 8) + (6 × 1) = 128 + 32 + 6`', footerEn: '= **`(166)₁₀`**', footerAr: '= **`(166)₁₀`**' },
          { badge: 'Hex → Dec', color: 'amber', titleEn: '`(1A3)₁₆`', titleAr: '`(1A3)₁₆`', bodyEn: '`(1 × 16²) + (10 × 16¹) + (3 × 16⁰) = 256 + 160 + 3`', bodyAr: '`(1 × 256) + (10 × 16) + (3 × 1) = 256 + 160 + 3`', footerEn: '= **`(419)₁₀`**', footerAr: '= **`(419)₁₀`**' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Quick Positional Weights Cheat Sheet (Bases 2, 8 & 16)',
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
      'Fast 8-bit Binary → Decimal: write `128 64 32 16 8 4 2 1` above the bits and add ONLY weights above `1`s!',
      'Always replace Hex letters (`A=10..F=15`) BEFORE multiplying by powers of `16`.',
    ],
    keyPointsAr: [
      'أسرع طريقة للثنائي: اكتب `128 64 32 16 8 4 2 1` فوق البتات واجمع الأوزان التي تحتها `1` فقط!',
      'عوّض حروف الـ Hex (`A=10..F=15`) بأرقامها أولًا قبل الضرب في قوى `16`.',
    ],
  },
  {
    number: '11.4',
    titleEn: 'Fast Grouping Shortcuts: Binary ↔ Octal (3-Bit) & Binary ↔ Hex (4-Bit)',
    titleAr: 'اختصارات التجميع المباشر: الثنائي ↔ الثماني (3 بت) والثنائي ↔ السداسي عشر (4 بت)',
    sourceRef: 'Lec 3 (pp. 22, 25) · Lab 02',
    summaryEn:
      'Because `8 = 2³` and `16 = 2⁴`, converting Binary ↔ Octal or Binary ↔ Hex needs **ZERO arithmetic**—just direct 3-bit or 4-bit group substitution outward from the binary point!',
    summaryAr:
      'لأن `8 = 2³` و `16 = 2⁴`، التحويل بين الثنائي والثماني أو السداسي عشر **لا يحتاج أي ضرب أو قسمة** — فقط تجميع واستبدال مباشر لـ 3 بتات أو 4 بتات بدءًا من الفاصلة للخارج!',
    cardGrids: [
      {
        titleEn: 'Direct Bit-Grouping Rules & Official Lec 3 Examples',
        titleAr: 'قواعد التجميع المباشر والأمثلة الرسمية من المحاضرة 3',
        columns: 2,
        cards: [
          {
            badge: '3 BITS (4-2-1)',
            color: 'emerald',
            titleEn: 'Binary ↔ Octal (Lec 3 p. 22)',
            titleAr: 'الثنائي ↔ الثماني (3 بتات)',
            bulletsEn: [
              '**Octal → Binary:** Replace each digit with its 3 bits: `(246)₈` → `010 100 110` ⇒ **`(010100110)₂`**.',
              '**Binary → Octal (with fraction!):** `(10101011.1)₂` → pad LEFT on int, RIGHT on frac → `010 · 101 · 011 . 100` ⇒ **`(253.4)₈`**!',
            ],
            bulletsAr: [
              '**ثماني ← ثنائي:** استبدل كل خانة بـ 3 بتات: `(246)₈` ← `010 100 110` ⇒ **`(010100110)₂`**.',
              '**ثنائي ← ثماني (بكسور!):** `(10101011.1)₂` ← أكمل صفر يسار الصحيح وصفرين يمين الكسر ← `010 · 101 · 011 . 100` ⇒ **`(253.4)₈`**!',
            ],
          },
          {
            badge: '4 BITS (8-4-2-1)',
            color: 'amber',
            titleEn: 'Binary ↔ Hexadecimal (Lec 3 p. 25)',
            titleAr: 'الثنائي ↔ السداسي عشر (4 بتات)',
            bulletsEn: [
              '**Hex → Binary:** Replace each digit with its 4 bits: `(1A3)₁₆` → `0001 1010 0011` ⇒ **`(000110100011)₂`**.',
              '**Binary → Hex:** `(1101 0111 1111 1000)₂` → `D · 7 · F · 8` ⇒ **`(D7F8)₁₆`**!',
            ],
            bulletsAr: [
              '**سداسي عشر ← ثنائي:** استبدل كل خانة بـ 4 بتات: `(1A3)₁₆` ← `0001 1010 0011` ⇒ **`(000110100011)₂`**.',
              '**ثنائي ← سداسي عشر:** `(1101 0111 1111 1000)₂` ← `D · 7 · F · 8` ⇒ **`(D7F8)₁₆`**!',
            ],
          },
        ],
      },
    ],
    callout: {
      labelEn: 'CRITICAL ZERO-PADDING RULE (Never Pad the Wrong Side!)',
      labelAr: 'قاعدة إكمال الأصفار الذهبية (أخطر فخ في الامتحان!)',
      textEn:
        'For **integers** (left of `.`), pad missing zeros on the **LEFT** (`10 → 010`). For **fractions** (right of `.`), pad missing zeros on the **RIGHT** (`.1 → .100 = .4₈`, NEVER `.001 = .1₈`!).',
      textAr:
        'للجزء **الصحيح** (يسار الفاصلة) نُكمل الأصفار على **اليسار** (`10 → 010`). أما للجزء **الكسري** (يمين الفاصلة) فنُكمل الأصفار على **اليمين** (`.1 → .100 = .4₈` وليست `.001 = .1₈`!).',
      variant: 'trap',
    },
    keyPointsEn: [
      'Always start grouping **from the binary point outward** (leftward for integers, rightward for fractions).',
      'Never drop internal leading zeros when expanding Octal/Hex to Binary (`1` in Hex = `0001`, NOT `1`!).',
    ],
    keyPointsAr: [
      'ابدأ التجميع دائمًا **من الفاصلة الثنائية للخارج** (ليسار الصحيح، وليمين الكسر).',
      'لا تحذف أبدًا الأصفار البادئة داخل المجموعات الوسطى (`1` في Hex يُكتب `0001` وليس `1`!).',
    ],
  },
  {
    number: '11.5',
    titleEn: 'Bridge Conversions (Octal ↔ Hex) & Complete 12-Route Reference',
    titleAr: 'التحويل الجسري (`Octal ↔ Hex`) وخريطة الـ 12 مسارًا الكاملة',
    sourceRef: 'Lec 3 (p. 26) · Lab 02',
    summaryEn:
      'There is no direct 1-step shortcut between Octal and Hex—use **Binary as a fast 2-step bridge** (`Oct → 3-bit Bin → 4-bit Hex` and reverse), skipping slow decimal math entirely!',
    summaryAr:
      'لا يوجد اختصار مباشر بين الثماني والسداسي عشر — نستخدم **الثنائي كجسر سريع في خطوتين** (`ثماني ← 3 بتات ثنائي ← إعادة تجميع 4 بتات ← سداسي عشر` والعكس) بدون المرور بالعشري!',
    flows: [
      {
        titleEn: '2-Step Binary Bridge Example: `(253.4)₈` → Hexadecimal',
        titleAr: 'مثال التحويل عبر جسر الثنائي: `(253.4)₈` إلى سداسي عشر',
        nodes: [
          { badge: 'Start', color: 'emerald', titleEn: 'Octal Input', titleAr: 'الرقم الثماني', subEn: '`(253.4)₈`', subAr: '`(253.4)₈`', edgeLabelEn: '3 bits/digit', edgeLabelAr: 'فك كل خانة لـ 3 بت' },
          { badge: 'Bridge', color: 'cyan', titleEn: 'Binary Bridge', titleAr: 'جسر الثنائي', subEn: '`010 101 011 . 100`', subAr: '`010 101 011 . 100`', edgeLabelEn: 'Regroup 4s', edgeLabelAr: 'إعادة تجميع 4 بت' },
          { badge: 'Result', color: 'amber', titleEn: 'Hex Result', titleAr: 'الناتج سداسي عشر', subEn: '`1010 1011 . 1000` = **`(AB.8)₁₆`**', subAr: '`1010 1011 . 1000` = **`(AB.8)₁₆`**' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Complete 12-Route Number System Conversion Matrix (All Base Pairs)',
        captionAr: 'الخريطة الشاملة لكل مسارات التحويل الـ 12 بين أنظمة العد',
        headersEn: ['From → To', 'Exact Method'],
        headersAr: ['من ← إلى', 'الطريقة الدقيقة'],
        monoCols: [0],
        rowsEn: [
          ['Dec → Bin / Oct / Hex', 'Int: Repeated `÷ b` (read bottom ↑ top) · Frac: Repeated `× b` (read top ↓ bottom).'],
          ['Bin / Oct / Hex → Dec', 'Positional expansion `Σ digit × b^i` (`b⁰, b¹...` left; `b⁻¹, b⁻²...` right).'],
          ['Bin ↔ Oct', 'Direct **3-bit** grouping/substitution outward from the point.'],
          ['Bin ↔ Hex', 'Direct **4-bit** grouping/substitution outward from the point.'],
          ['Oct → Hex', 'Binary bridge: `Oct → 3-bit Bin → Regroup 4-bit → Hex`.'],
          ['Hex → Oct', 'Binary bridge: `Hex → 4-bit Bin → Regroup 3-bit → Oct`.'],
        ],
        rowsAr: [
          ['Dec → Bin / Oct / Hex', 'الصحيح: قسمة `÷ b` (من تحت ↑ لفوق) · الكسر: ضرب `× b` (من فوق ↓ لتحت).'],
          ['Bin / Oct / Hex → Dec', 'فك الأوزان `Σ digit × b^i` (`b⁰, b¹...` يسارًا؛ `b⁻¹, b⁻²...` يمينًا).'],
          ['Bin ↔ Oct', 'تجميع/استبدال مباشر كل **3 بتات** من الفاصلة للخارج.'],
          ['Bin ↔ Hex', 'تجميع/استبدال مباشر كل **4 بتات** من الفاصلة للخارج.'],
          ['Oct → Hex', 'عبر جسر الثنائي: `ثماني ← 3 بت ثنائي ← تجميع 4 بت ← سداسي عشر`.'],
          ['Hex → Oct', 'عبر جسر الثنائي: `سداسي عشر ← 4 بت ثنائي ← تجميع 3 بت ← ثماني`.'],
        ],
      },
    ],
    keyPointsEn: [
      'Binary bridge is faster and far less error-prone than converting `Octal ↔ Hex` via Decimal.',
      'Practice all 12 pairs live in the **Interactive Sim** tab right next to these notes!',
    ],
    keyPointsAr: [
      'جسر الثنائي أسرع وأدق بكثير من المرور بالعشري في تحويلات `Octal ↔ Hex`.',
      'تدرّب على الـ 12 مسارًا عمليًا في تاب **المحاكي التفاعلي**!',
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
      'Binary addition works right-to-left just like decimal, except carry triggers at **2 (`10₂`)**: `1 + 1 = 0` carry `1`, and `1 + 1 + 1 = 1` carry `1`.',
    summaryAr:
      'الجمع الثنائي يعمل من اليمين لليسار مثل العشري تمامًا، لكن الترحيل (Carry) يحدث عند **2 (`10₂`)**: فـ `1 + 1 = 0` ومعانا `1`، و `1 + 1 + 1 = 1` ومعانا `1`.',
    cardGrids: [
      {
        titleEn: 'Warm-Up Insight from Binary Arithmetic Live: What Is `1 + 1`?',
        titleAr: 'لغز المحاضرة التفاعلية: ما ناتج `1 + 1`؟',
        columns: 3,
        cards: [
          { badge: 'Decimal', color: 'cyan', titleEn: '`1 + 1 = 2`', titleAr: 'في العشري: `1 + 1 = 2`', bodyEn: 'Ordinary base-10 arithmetic.', bodyAr: 'الحساب العشري العادي.' },
          { badge: 'Binary', color: 'indigo', titleEn: '`1 + 1 = 10₂`', titleAr: 'في الثنائي: `1 + 1 = 10₂`', bodyEn: 'Write `0`, carry `1` to next column!', bodyAr: 'نكتب `0` ونرحّل `1` للخانة التالية!' },
          { badge: 'Boolean OR', color: 'emerald', titleEn: '`1 OR 1 = 1`', titleAr: 'في المنطق: `1 OR 1 = 1`', bodyEn: 'Single-bit logic gate (NO carry!).', bodyAr: 'بوابة منطقية `OR` (بدون ترحيل!).' },
        ],
      },
      {
        titleEn: 'Official Worked Binary Addition Examples (Lec 3 & Binary Arithmetic Live)',
        titleAr: 'الأمثلة الرسمية المحلولة للجمع الثنائي',
        columns: 2,
        cards: [
          { badge: 'Lec 3 p. 28', color: 'cyan', titleEn: '`01010 + 11101`', titleAr: '`01010 + 11101`', bodyEn: 'Result: **`100111₂`** (Check: `10 + 29 = 39 ✓`).', bodyAr: 'الناتج: **`100111₂`** (التحقق: `10 + 29 = 39 ✓`).' },
          { badge: '5th Bit!', color: 'indigo', titleEn: '`1011 + 0110`', titleAr: '`1011 + 0110`', bodyEn: 'Carry grows a 5th bit → **`10001₂`** (`11 + 6 = 17 ✓`).', bodyAr: 'الترحيل الأخير ينزل كبت خامس ← **`10001₂`** (`11 + 6 = 17 ✓`).' },
          { badge: 'Carry Chain', color: 'violet', titleEn: '`11011 + 10101`', titleAr: '`11011 + 10101`', bodyEn: 'Rippling carries → **`110000₂`** (`27 + 21 = 48 ✓`).', bodyAr: 'سلسلة ترحيل متتابعة ← **`110000₂`** (`27 + 21 = 48 ✓`).' },
          { badge: 'Fractions', color: 'emerald', titleEn: '`101.11 + 011.01`', titleAr: '`101.11 + 011.01`', bodyEn: 'Line up binary points → **`1001.00₂`** (`5.75 + 3.25 = 9 ✓`).', bodyAr: 'صفّ العلامات تحت بعضها ← **`1001.00₂`** (`5.75 + 3.25 = 9 ✓`).' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'The 5 Single-Bit Binary Addition Rules (Lec 3 p. 28 & Lab 03 p. 3)',
        captionAr: 'قواعد الجمع الثنائي الخمسة (المحاضرة 3 ص 28 و Lab 03 ص 3)',
        headersEn: ['Operation', 'Sum', 'Carry', 'Rule'],
        headersAr: ['العملية', 'الناتج', 'الترحيل', 'الشرح'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['0 + 0', '0', '0', 'No carry.'],
          ['0 + 1 / 1 + 0', '1', '0', 'No carry.'],
          ['1 + 1', '0', '1', 'Equals `10₂` → write `0`, carry `1` left.'],
          ['1 + 1 + 1', '1', '1', 'Two `1`s + carry in = `11₂` → write `1`, carry `1` left.'],
        ],
        rowsAr: [
          ['0 + 0', '0', '0', 'بدون ترحيل.'],
          ['0 + 1 / 1 + 0', '1', '0', 'بدون ترحيل.'],
          ['1 + 1', '0', '1', 'يساوي `10₂` ← نكتب `0` ونرحّل `1`.'],
          ['1 + 1 + 1', '1', '1', 'بتّان `1` + ترحيل داخل = `11₂` ← نكتب `1` ونرحّل `1`.'],
        ],
      },
    ],
    keyPointsEn: [
      'Always double-check exam binary addition by converting operands and sum to decimal!',
      'When adding binary fractions, **align the binary points** before adding.',
    ],
    keyPointsAr: [
      'تأكد دائمًا في الامتحان بتحويل الرقمين والناتج إلى العشري!',
      'عند جمع الكسور الثنائية، **صفّ الفواصل الثنائية تحت بعضها تمامًا**.',
    ],
  },
  {
    number: '12.2',
    titleEn: 'Binary Subtraction by Direct Borrowing (Domino Borrow & Fractions)',
    titleAr: 'الطرح الثنائي بالاستلاف المباشر (الاستلاف المتتابع والكسور)',
    sourceRef: 'Binary Arithmetic Live · Lab 03 (pp. 5–6)',
    summaryEn:
      'In direct subtraction, borrowing `1` from the left brings **`2` (`10₂`)** into your column. Borrowing across zeros triggers a **Domino Borrow** turning every intermediate `0` into `1`.',
    summaryAr:
      'في الطرح بالاستلاف المباشر، استلاف `1` من اليسار يعطي الخانة الحالية **`2` (`10₂`)**. والاستلاف عبر الأصفار يعمل **استلافًا متتابعًا (`Domino Borrow`)** يحوّل كل `0` في الطريق إلى `1`.',
    tables: [
      {
        captionEn: 'The 5 Binary Borrowing Rules (Binary Arithmetic Live & Lab 03)',
        captionAr: 'قواعد الطرح بالاستلاف الخمسة',
        headersEn: ['Operation', 'Result', 'Borrow Action'],
        headersAr: ['العملية', 'الناتج', 'الاستلاف'],
        monoCols: [0, 1],
        rowsEn: [
          ['0 − 0 / 1 − 1', '0', 'No borrow.'],
          ['1 − 0', '1', 'No borrow.'],
          ['0 − 1', '1', '**Borrow 1** from left → `10₂ − 1 = 1`.'],
          ['0 − 1 − 1 (borrow owed)', '0', '**Borrow 1** from left → `10₂ − 1 − 1 = 0`.'],
        ],
        rowsAr: [
          ['0 − 0 / 1 − 1', '0', 'بدون استلاف.'],
          ['1 − 0', '1', 'بدون استلاف.'],
          ['0 − 1', '1', '**استلاف 1** من اليسار ← `10₂ − 1 = 1`.'],
          ['0 − 1 − 1 (مع استلاف سابق)', '0', '**استلاف 1** من اليسار ← `10₂ − 1 − 1 = 0`.'],
        ],
      },
    ],
    cardGrids: [
      {
        titleEn: 'The 4 Official Worked Subtraction Patterns (Binary Arithmetic Live & Lab 03)',
        titleAr: 'الأنماط الأربعة الرسمية للطرح بالاستلاف',
        columns: 2,
        cards: [
          { badge: 'Standard', color: 'cyan', titleEn: '`11010 − 01101`', titleAr: '`11010 − 01101`', bodyEn: '3 ordinary borrows → **`01101₂`** (`26 − 13 = 13 ✓`).', bodyAr: '3 استلافات عادية ← **`01101₂`** (`26 − 13 = 13 ✓`).' },
          { badge: 'Domino!', color: 'amber', titleEn: '`100000 − 000001`', titleAr: 'الاستلاف المتتابع: `100000 − 000001`', bodyEn: 'Borrow ripples across all zeros → **`011111₂`** (`32 − 1 = 31 ✓`; also `1000 − 0001 = 0111`).', bodyAr: 'يمر الاستلاف بكل الأصفار ويقلبها وحايد ← **`011111₂`** (`32 − 1 = 31 ✓`).' },
          { badge: 'Fractions', color: 'emerald', titleEn: '`110.1 − 11.11`', titleAr: 'طرح الكسور: `110.1 − 11.11`', bodyEn: 'Pad trailing zero (`110.10 − 011.11`) → **`10.11₂`** (`6.5 − 3.75 = 2.75 ✓`).', bodyAr: 'أكمل بصفر (`110.10 − 011.11`) ← **`10.11₂`** (`6.5 − 3.75 = 2.75 ✓`).' },
          { badge: 'Swap (−)', color: 'rose', titleEn: 'Smaller − Bigger: `01001 − 10100`', titleAr: 'أصغر ناقص أكبر: `01001 − 10100`', bodyEn: 'Swap (`10100 − 01001 = 01011`), attach `−` → **`−1011₂`** (`9 − 20 = −11 ✓`).', bodyAr: 'بدّل واطرح (`01011`) ثم ضع سالب ← **`−1011₂`** (`9 − 20 = −11 ✓`).' },
        ],
      },
    ],
    keyPointsEn: [
      'A borrowed `1` is ALWAYS worth **`2` (`10₂`)** in the current column—never `10` decimal!',
      'Because CPUs cannot "remember a minus sign", hardware uses **Complements** (§12.3–12.4) instead of manual swaps.',
    ],
    keyPointsAr: [
      'الـ `1` المستلف قيمته دائمًا **`2` (`10₂`)** في الخانة الحالية وليس 10 عشري!',
      'لأن المعالج لا يملك إشارة سالب يدوية، يعتمد على **المتممات** في الشريحتين التاليتين.',
    ],
  },
  {
    number: '12.3',
    titleEn: 'Representing Negative Numbers: Sign-Magnitude vs 1\'s vs 2\'s Complement',
    titleAr: 'تمثيل الأعداد السالبة: Sign-Magnitude ضد المتمم الأول والمتمم الثاني',
    sourceRef: 'Lec 3 (pp. 31–41) · Binary Arithmetic Live',
    summaryEn:
      'Three binary encoding schemes represent negative integers—and **Two\'s Complement** wins universally because it has a **single unique zero (`00000000`)** and lets one ALU adder handle both `+` and `−`.',
    summaryAr:
      'توجد 3 طرق لتمثيل الأعداد السالبة بالثنائي، و**المتمم الثاني (`2\'s Complement`)** هو المعيار العالمي لأن له **صفرًا واحدًا فقط (`00000000`)** ويسمح لدارة جمع واحدة بتنفيذ الجمع والطرح معًا.',
    cardGrids: [
      {
        titleEn: 'The 3 Signed Binary Representations Compared on `−45` & `−5` (Lec 3 pp. 31–41)',
        titleAr: 'الطرق الثلاث لتمثيل السالب مطبّقة على `−45` و `−5` (المحاضرة 3 ص 31–41)',
        columns: 3,
        cards: [
          {
            badge: '01',
            color: 'rose',
            titleEn: 'Sign-Magnitude',
            titleAr: 'الإشارة والمقدار (Sign-Magnitude)',
            bulletsEn: [
              'MSB = sign (`0` pos, `1` neg); rest = magnitude.',
              '`+45 = 00101101` → `−45 = 10101101` (`−5 = 10000101`).',
              '**Flaws:** Dual zero (`00000000` & `10000000`), `45 + (−45) ≠ 0`, complex ALU.',
            ],
            bulletsAr: [
              'أقصى بت يسارًا للإشارة (`0` موجب، `1` سالب) والباقي للمقدار.',
              '`+45 = 00101101` ← `−45 = 10101101` (`−5 = 10000101`).',
              '**العيوب:** صفران (`+0` و `−0`)، فشل الجمع المباشر، وتعقيد الـ ALU.',
            ],
          },
          {
            badge: '02',
            color: 'amber',
            titleEn: 'One\'s Complement',
            titleAr: 'المتمم الأول (1\'s Complement)',
            bulletsEn: [
              'Flip every bit (`0 ↔ 1`).',
              '`+45 = 00101101` → `−45 = 11010010` (`−5 = 11111010`).',
              '**Flaw:** Still has dual zero (`00000000` & `11111111 = −0`), `45 + (−45) = 11111111`.',
            ],
            bulletsAr: [
              'اقلب كل البتات (`0 ↔ 1`).',
              '`+45 = 00101101` ← `−45 = 11010010` (`−5 = 11111010`).',
              '**العيب:** ما زال يوجد صفران (`00000000` و `11111111 = −0`).',
            ],
          },
          {
            badge: '03 ★ CPU Standard',
            color: 'emerald',
            titleEn: 'Two\'s Complement',
            titleAr: 'المتمم الثاني (2\'s Complement) ★',
            bulletsEn: [
              '**Flip all bits, then add `1`** (or right-to-left copy up to first `1`, flip rest!).',
              '`+45 = 00101101` → `−45 = 11010011` (`−5 = 11111011`).',
              '**Proof (p. 41):** `45 + (−45) = 1 00000000` → drop 9th bit → **`0` ✓** & **unique zero**!',
            ],
            bulletsAr: [
              '**اقلب كل البتات ثم اجمع `1`** (اختصار: انسخ من اليمين حتى أول `1` ثم اقلب الباقي!).',
              '`+45 = 00101101` ← `−45 = 11010011` (`−5 = 11111011`).',
              '**الإثبات (ص 41):** `45 + (−45) = 1 00000000` ← نحذف البت 9 ← **`0` ✓** وصفر وحيد!',
            ],
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Master Signed & Unsigned Ranges Table (4-bit, 8-bit & General `n`-bit)',
        captionAr: 'جدول نطاقات الأعداد (4-bit و 8-bit والصيغة العامة `n`-bit)',
        headersEn: ['Scheme', 'Zeros', '4-bit Range', '8-bit Range', 'General `n`-bit Range'],
        headersAr: ['النظام', 'عدد الأصفار', 'مدى 4-bit', 'مدى 8-bit', 'المدى العام (`n`-bit)'],
        monoCols: [2, 3, 4],
        rowsEn: [
          ['Unsigned', '1 (`00000000`)', '0 .. +15', '0 .. +255', '0 .. 2^n − 1'],
          ['Sign-Magnitude', '2 (`+0, −0`)', '−7 .. +7', '−127 .. +127', '−(2^(n−1)−1) .. +(2^(n−1)−1)'],
          ['One\'s Complement', '2 (`+0, −0`)', '−7 .. +7', '−127 .. +127', '−(2^(n−1)−1) .. +(2^(n−1)−1)'],
          ['Two\'s Complement ★', '1 ONLY (`00000000`)', '−8 .. +7', '−128 .. +127', '−2^(n−1) .. +(2^(n−1)−1)'],
        ],
        rowsAr: [
          ['غير مؤشّر (Unsigned)', '1 (`00000000`)', '0 .. +15', '0 .. +255', '0 .. 2^n − 1'],
          ['Sign-Magnitude', '2 (`+0, −0`)', '−7 .. +7', '−127 .. +127', '−(2^(n−1)−1) .. +(2^(n−1)−1)'],
          ['المتمم الأول (1\'s)', '2 (`+0, −0`)', '−7 .. +7', '−127 .. +127', '−(2^(n−1)−1) .. +(2^(n−1)−1)'],
          ['المتمم الثاني (2\'s) ★', '1 فقط (`00000000`)', '−8 .. +7', '−128 .. +127', '−2^(n−1) .. +(2^(n−1)−1)'],
        ],
      },
    ],
    keyPointsEn: [
      'Exam favorite: 8-bit 2\'s Complement range is **`−128 .. +127`** (asymmetric because `10000000 = −128`).',
      'Quick mental read: `11111110` (MSB=`1`) → take 2\'s comp `00000010` (`2`) → **`−2`**!',
    ],
    keyPointsAr: [
      'سؤال امتحان مضمون: مدى 8-bit في المتمم الثاني **`−128 .. +127`** (لأن `10000000 = −128`).',
      'لقراءة أي رقم 2\'s Comp يبدأ بـ `1` (مثل `11111110`): هات متممه الثاني `00000010` (`2`) وضع سالب ← **`−2`**!',
    ],
  },
  {
    number: '12.4',
    titleEn: 'CPU Subtraction by Adding: 1\'s Comp (End-Around) vs 2\'s Comp (Discard)',
    titleAr: 'الطرح بالجمع داخل المعالج: المتمم الأول (`End-Around`) ضد الثاني (`Discard`)',
    sourceRef: 'Binary Arithmetic Live · Lab 03 (pp. 7–14)',
    summaryEn:
      'CPUs compute `A − B` by adding `A + Complement(B)`. Master the **ONE golden rule** when a Carry-Out appears: **1\'s Comp ADDS it back (End-Around Carry); 2\'s Comp DISCARDS it!**',
    summaryAr:
      'ينفّذ المعالج `A − B` كعملية جمع: `A + متمم(B)`. احفظ **الفرق الذهبي الوحيد** عند ظهور Carry-Out: **المتمم الأول يجمعه على الناتج (`End-Around`)، والمتمم الثاني يحذفه ويهمله فورًا!**',
    comparisons: [
      {
        captionEn: 'THE Golden Difference: 1\'s Complement vs 2\'s Complement Subtraction (`A − B`)',
        captionAr: 'المقارنة الذهبية: الطرح بالمتمم الأول ضد المتمم الثاني (`A − B`)',
        left: {
          badge: '1\'s COMP',
          accent: 'amber',
          titleEn: '1\'s Complement Subtraction',
          titleAr: 'الطرح بالمتمم الأول',
          pointsEn: [
            '**Step 1:** Pad `A` & `B` to equal width `n`, flip `B`, add `A + 1\'s(B)`.',
            '**Carry-Out = 1 (Positive):** **ADD carry back** to LSB (**End-Around Carry**)!',
            '**No Carry (Negative):** Take **`1\'s Comp`** of sum and attach `−`.',
          ],
          pointsAr: [
            '**خطوة 1:** وحّد عدد بتات `A` و `B`، اقلب `B`، واجمع `A + 1\'s(B)`.',
            '**يوجد Carry (`1` — موجب):** **اجمعه على أقصى اليمين (`End-Around Carry`)**!',
            '**لا يوجد Carry (سالب):** خُذ **`1\'s Comp`** للمجموع وضع إشارة `−`.',
          ],
        },
        right: {
          badge: '2\'s COMP ★',
          accent: 'emerald',
          titleEn: '2\'s Complement Subtraction',
          titleAr: 'الطرح بالمتمم الثاني ★',
          pointsEn: [
            '**Step 1:** Pad `A` & `B` to equal width `n`, take `2\'s(B)`, add `A + 2\'s(B)`.',
            '**Carry-Out = 1 (Positive):** **DISCARD (drop) carry**! Remaining `n` bits = answer.',
            '**No Carry (Negative):** Take **`2\'s Comp`** of sum and attach `−`.',
          ],
          pointsAr: [
            '**خطوة 1:** وحّد عدد بتات `A` و `B`، هات `2\'s(B)`، واجمع `A + 2\'s(B)`.',
            '**يوجد Carry (`1` — موجب):** **أهمل واحذف الـ Carry**! والباقي هو الناتج مباشرة.',
            '**لا يوجد Carry (سالب):** خُذ **`2\'s Comp`** للمجموع وضع إشارة `−`.',
          ],
        },
        verdictEn: 'Why Dropping Carry Works: A + (2ⁿ − B) = 2ⁿ + (A − B). That extra 2ⁿ IS literally the carry bit—dropping it leaves exact (A − B)!',
        verdictAr: 'السبب الرياضي لحذف الـ Carry: لأن `A + (2ⁿ − B) = 2ⁿ + (A − B)` — الزيادة `2ⁿ` هي بالضبط بت الـ Carry فحذفه يترك `A − B` تمامًا!',
      },
    ],
    cardGrids: [
      {
        titleEn: 'Official Worked Traces (Binary Arithmetic Live & Lab 03)',
        titleAr: 'أمثلة محلولة بالخطوات من المحاضرة التفاعلية و Lab 03',
        columns: 2,
        cards: [
          { badge: 'Carry = 1 (+)', color: 'emerald', titleEn: '`10111 − 01001` (`23 − 9`)', titleAr: '`10111 − 01001` (`23 − 9`)', bodyEn: '`2\'s(01001) = 10111` → `10111 + 10111 = 1 01110` → drop carry → **`+01110` (`+14`) ✓**.', bodyAr: '`2\'s(01001) = 10111` ← الجمع `1 01110` ← احذف Carry ← **`+01110` (`+14`) ✓**.' },
          { badge: 'No Carry (−)', color: 'rose', titleEn: '`01010 − 10011` (`10 − 19`)', titleAr: '`01010 − 10011` (`10 − 19`)', bodyEn: '`2\'s(10011) = 01101` → `01010 + 01101 = 10111` (no carry) → `2\'s(10111) = 01001` → **`−9` ✓**.', bodyAr: '`2\'s(10011) = 01101` ← الجمع `10111` (بلا Carry) ← متممه `01001` ← **`−9` ✓**.' },
          { badge: '8-bit Signed', color: 'cyan', titleEn: '`−4 + 10` (`+6`)', titleAr: 'جمع مؤشّر: `−4 + 10` (`+6`)', bodyEn: '`11111100 + 00001010 = 1 00000110` → discard carry → **`+6` ✓**.', bodyAr: '`11111100 + 00001010 = 1 00000110` ← احذف Carry ← **`+6` ✓**.' },
          { badge: '8-bit Signed', color: 'indigo', titleEn: '`20 − 25` (`−5`)', titleAr: 'طرح مؤشّر: `20 − 25` (`−5`)', bodyEn: '`00010100 + 11100111 = 11111011` (MSB=`1`, no carry) → `2\'s = 00000101` → **`−5` ✓**.', bodyAr: '`00010100 + 11100111 = 11111011` (سالب) ← متممه `00000101` ← **`−5` ✓**.' },
        ],
      },
    ],
    callout: {
      labelEn: 'Signed Overflow Rule & Equal-Width Padding',
      labelAr: 'قاعدة الفيض (`Signed Overflow`) وتوحيد عدد البتات',
      textEn:
        '1) Always pad `A` and `B` to equal bit width BEFORE complementing (`10111 − 1001` → pad `1001` to `01001`!). 2) **Signed Overflow** occurs ONLY when adding two **same-sign** numbers produces the **opposite sign bit** (e.g., `(+100) + (+50) > +127` in 8-bit). Adding `+` and `−` can NEVER overflow!',
      textAr:
        '1) وحّد عدد البتات دائمًا قبل أخذ المتمم (`10111 − 1001` ← اكتب `01001` أولًا!). 2) يحدث **Signed Overflow** فقط عند جمع رقمين **لهما نفس الإشارة** فينتج رقم **بإشارة معاكسة** (مثل `(+100) + (+50) > +127`). جمع موجب مع سالب لا يسبب Overflow أبدًا!',
      variant: 'trap',
    },
    keyPointsEn: [
      'Special case `A − 0` in 2\'s comp: always equals `+A` (and `0 − 0 = 0`).',
      'Test any subtraction step-by-step in the **Interactive Sim** tab!',
    ],
    keyPointsAr: [
      'حالة خاصة: `A − 0` يساوي دائمًا `+A` (و `0 − 0 = 0`).',
      'جرّب أي مسألة جمع أو طرح أو متممات بالخطوات في **المحاكي التفاعلي**!',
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
      'Nature is **Analog** (continuous waves), while computers are **Digital** (discrete `0`s and `1`s). An **ADC** converts real-world analog signals into binary in 3 steps: **Sample → Quantize → Encode**.',
    summaryAr:
      'الطبيعة حولنا **تناظرية (`Analog`)** بموجات متصلة، بينما الكمبيوتر **رقمي (`Digital`)** يعمل بـ `0` و `1` فقط. محوّل **`ADC`** يربط العالمين في 3 خطوات: **Sample ← Quantize ← Encode**.',
    comparisons: [
      {
        captionEn: 'Analog vs Digital Signals at a Glance (Lec 3 pp. 4–5)',
        captionAr: 'نظرة سريعة: الإشارة التناظرية ضد الرقمية (المحاضرة 3 ص 4–5)',
        left: {
          badge: 'CONTINUOUS',
          accent: 'amber',
          titleEn: 'Analog Signal',
          titleAr: 'إشارة تناظرية (Analog)',
          pointsEn: [
            'Smooth continuous wave with **infinite possible values**.',
            'Examples: human **voice**, **temperature**, **light brightness**, old **TV broadcast**.',
            'Noise distorts the wave permanently; drifts with temperature.',
          ],
          pointsAr: [
            'موجة متصلة ناعمة تأخذ **عددًا لا نهائيًا من القيم**.',
            'أمثلة: **صوت الإنسان، درجة الحرارة، شدة الإضاءة، البث التلفزيوني القديم**.',
            'تتأثر بالتشويش وتغيّر الحرارة ويصعب تخزينها.',
          ],
        },
        right: {
          badge: 'DISCRETE 0/1',
          accent: 'cyan',
          titleEn: 'Digital Signal',
          titleAr: 'إشارة رقمية (Digital)',
          pointsEn: [
            'Limited discrete voltage levels (`0 = OFF`, `1 = ON`).',
            'Examples: **computers**, **smartphones**, **calculators**, **microchips**.',
            'Noise-resistant (can be regenerated), easy to store & process with logic gates.',
          ],
          pointsAr: [
            'مستويات جهد منفصلة ومحددة (`0 = OFF` و `1 = ON`).',
            'أمثلة: **الكمبيوتر، الهاتف الذكي، الآلة الحاسبة، الشرائح الرقمية**.',
            'مقاومة للتشويش (يُعاد توليدها)، وسهلة التخزين والمعالجة.',
          ],
        },
      },
    ],
    flows: [
      {
        titleEn: 'The 3-Step ADC Pipeline: From Voice to Binary Bits (Lec 3 p. 6)',
        titleAr: 'خطوات محوّل ADC الثلاث: من الصوت إلى البتات الثنائية (المحاضرة 3 ص 6)',
        nodes: [
          { badge: '01 · Sample', color: 'cyan', titleEn: 'Sample', titleAr: 'أخذ العينات (Sample)', subEn: 'Measure wave amplitude at fixed time intervals (2× rate = closer sound, 2× bits).', subAr: 'قياس ارتفاع الموجة على فترات منتظمة (مضاعفة المعدل = صوت أدق وحجم مضاعف).' },
          { badge: '02 · Quantize', color: 'indigo', titleEn: 'Quantize', titleAr: 'التكميم (Quantize)', subEn: 'Round each continuous sample to the nearest discrete step level.', subAr: 'تقريب قيمة كل عينة لأقرب مستوى رقمي مسموح.' },
          { badge: '03 · Encode', color: 'emerald', titleEn: 'Encode', titleAr: 'التشفير (Encode)', subEn: 'Write each discrete level as a binary number (`0`s and `1`s).', subAr: 'كتابة كل مستوى في صورة رقم ثنائي (`0` و `1`).' },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Full 7-Aspect Comparison: Analog vs Digital Systems (Lec 3 p. 5 & Binary Arithmetic Live)',
        captionAr: 'المقارنة الكاملة بـ 7 معايير: الأنظمة التناظرية ضد الرقمية',
        headersEn: ['Aspect', 'Analog', 'Digital'],
        headersAr: ['المعيار', 'تناظري (Analog)', 'رقمي (Digital)'],
        rowsEn: [
          ['Nature', 'Continuous wave, infinite values', 'Discrete values (`0`s and `1`s)'],
          ['Accuracy', 'Degrades easily', 'Precise fixed voltage levels'],
          ['Noise', 'Distorts waveform permanently', 'Robust; cleanly regenerated'],
          ['Storage', 'Hard; needs special media', 'Easy on Flash, RAM, SSD, HDD'],
          ['Processing', 'Hard to modify', 'Flexible CPUs & DSP chips'],
          ['Temperature', 'Drifts as conditions change', 'Stable across conditions'],
          ['Portability', 'Hard to move across hardware', 'Ports easily across platforms'],
        ],
        rowsAr: [
          ['الطبيعة', 'موجة متصلة لا نهائية القيم', 'قيم منفصلة (`0` و `1`)'],
          ['الدقة', 'تتدهور بسهولة', 'دقة عالية بجهود ثابتة'],
          ['التشويش', 'يشوّه الموجة بشكل دائم', 'مقاوم ويمكن إعادة توليده'],
          ['التخزين', 'صعب ويحتاج وسائط خاصة', 'سهل على RAM و SSD والفلاشة'],
          ['المعالجة', 'صعب التعديل', 'معالجات مرنة وشرائح DSP'],
          ['الحرارة', 'يتأثر ويتغير بتغير الظروف', 'ثابت ومستقر عبر الظروف'],
          ['قابلية النقل', 'صعب نقله بين الأجهزة', 'ينتقل بسهولة بين كل المنصات'],
        ],
      },
    ],
    keyPointsEn: [
      '3 Foundations of Logic Design (Lec 3 p. 7): **Two-Value Logic (`0/1`) → Logic Gates → Integrated Circuits (`ICs`)**.',
      'Exact ADC order: **1. Sample → 2. Quantize → 3. Encode**.',
    ],
    keyPointsAr: [
      'ركائز التصميم المنطقي الثلاث (محاضرة 3 ص 7): **المنطق ثنائي القيمة ← البوابات المنطقية ← الدوائر المتكاملة (`ICs`)**.',
      'الترتيب الرسمي لـ ADC: **1. Sample ← 2. Quantize ← 3. Encode**.',
    ],
  },
  {
    number: '13.2',
    titleEn: 'The 7 Logic Gates, Truth Tables, 74xx ICs, De Morgan & Circuit Design',
    titleAr: 'البوابات المنطقية الـ 7، شرائح `74xx`، قوانين دي مورجان وتصميم الدوائر',
    sourceRef: 'Lec 3 (pp. 50–52) · Lab 04',
    summaryEn:
      'Logic gates perform Boolean functions on binary inputs to produce a single binary output. Master all 7 gates, their `74xx` DIP-14 chips, De Morgan\'s Laws, and Lab 04\'s bidirectional circuit method.',
    summaryAr:
      'البوابات المنطقية هي لبنات بناء الدوائر الرقمية. أتقن البوابات الـ 7 وأرقام شرائحها `74xx`، وقوانين دي مورجان، وطريقة Lab 04 لتحويل التعبير البولياني إلى دائرة والعكس.',
    cardGrids: [
      {
        titleEn: '3 Real-World Applications of Logic Gates (Lab 04, p. 4)',
        titleAr: 'التطبيقات الثلاثة الرئيسية للبوابات المنطقية (Lab 04 — ص 4)',
        columns: 3,
        cards: [
          { badge: '01', color: 'cyan', titleEn: 'Digital Computers', titleAr: 'الحواسيب الرقمية', bodyEn: 'Build ALUs, Control Units, Registers, Memory circuits & CPUs.', bodyAr: 'بناء `ALU` و `CU` والمسجلات ودوائر الذاكرة والمعالجات.' },
          { badge: '02', color: 'indigo', titleEn: 'Memory Systems', titleAr: 'أنظمة الذاكرة', bodyEn: 'Construct Latches, Flip-flops, Registers, SRAM cells & Counters.', bodyAr: 'بناء `Latches` و `Flip-flops` وخلايا `SRAM` والعدادات.' },
          { badge: '03', color: 'emerald', titleEn: 'Control Systems', titleAr: 'أنظمة التحكم', bodyEn: 'Automatic doors, elevators, washing machines, robotics & industry.', bodyAr: 'الأبواب الأوتوماتيكية، المصاعد، الغسالات، الروبوتات، والمصانع.' },
        ],
      },
      {
        titleEn: 'De Morgan\'s Laws & Lab Door Circuit Puzzle',
        titleAr: 'قوانين دي مورجان ولغز باب المعمل',
        columns: 2,
        cards: [
          {
            badge: 'DE MORGAN',
            color: 'amber',
            titleEn: 'Break the Bar, Change the Sign!',
            titleAr: 'اقسم الشرطة واعكس العلامة!',
            bulletsEn: [
              '**`(A · B)\' = A\' + B\'`** (`NAND` = `OR` of inverted inputs).',
              '**`(A + B)\' = A\' · B\'`** (`NOR` = `AND` of inverted inputs).',
            ],
            bulletsAr: [
              '**`(A · B)\' = A\' + B\'`** (بوابة `NAND` تكافئ `OR` للمدخلات المنفية).',
              '**`(A + B)\' = A\' · B\'`** (بوابة `NOR` تكافئ `AND` للمدخلات المنفية).',
            ],
          },
          {
            badge: 'PUZZLE',
            color: 'violet',
            titleEn: 'Lab Door Circuit (`Binary Arithmetic Live`)',
            titleAr: 'دائرة باب المعمل (من المحاضرة)',
            bodyEn: 'Opens with **Card (`A`) AND PIN (`B`), OR Guard (`C`)** → **`Door = (A · B) + C`**. When `A=0, B=0, C=1`, `Door = 1`!',
            bodyAr: 'يفتح الباب بـ **الكارت (`A`) و الرقم السري (`B`)، أو الحارس (`C`)** ← **`Door = (A · B) + C`**. فلو `C=1` يفتح الباب فورًا!',
            footerEn: 'DIP-14 74xx IC Power Pins: Pin 14 = VCC (+5V) · Pin 7 = GND',
            footerAr: 'أطراف الطاقة في شرائح 74xx: رجل 14 = VCC (+5V) · رجل 7 = GND',
          },
        ],
      },
    ],
    tables: [
      {
        captionEn: 'Master Reference: All 7 Logic Gates, Expressions, Rules & 74xx ICs (Lab 04)',
        captionAr: 'المرجع الشامل للبوابات الـ 7 ومعادلاتها وشرائح `74xx` (Lab 04)',
        headersEn: ['Gate', 'Expr', '74xx IC', 'Output = 1 When...'],
        headersAr: ['البوابة', 'التعبير', 'شريحة 74xx', 'يكون الخرج = 1 عندما...'],
        monoCols: [0, 1, 2],
        rowsEn: [
          ['NOT', 'Y = A\'', '7404 (Hex)', 'Inverts input (`0 → 1`, `1 → 0`).'],
          ['AND', 'Y = A · B', '7408 (Quad)', '**ALL** inputs are `1`.'],
          ['OR', 'Y = A + B', '7432 (Quad)', '**At least one** input is `1`.'],
          ['NAND', 'Y = (A · B)\'', '7400 / 7401', 'Inverse of AND (`0` only when all `1` — Universal).'],
          ['NOR', 'Y = (A + B)\'', '7402 (Quad)', '**ALL** inputs are `0` (Inverse of OR — Universal).'],
          ['XOR', 'Y = A ⊕ B', '7486 (Quad)', 'Inputs are **different** (`0,1` or `1,0`).'],
          ['XNOR', 'Y = (A ⊕ B)\'', '74266 (Quad)', 'Inputs are **equal** (`0,0` or `1,1`).'],
        ],
        rowsAr: [
          ['NOT', 'Y = A\'', '7404 (Hex)', 'تعكس المدخل (`0 → 1` و `1 → 0`).'],
          ['AND', 'Y = A · B', '7408 (Quad)', 'تكون **كل** المدخلات `1`.'],
          ['OR', 'Y = A + B', '7432 (Quad)', 'يكون **واحد على الأقل** من المدخلات `1`.'],
          ['NAND', 'Y = (A · B)\'', '7400 / 7401', 'عكس AND (`0` فقط عند `1,1` — بوابة شاملة).'],
          ['NOR', 'Y = (A + B)\'', '7402 (Quad)', 'تكون **كل** المدخلات `0` (عكس OR — بوابة شاملة).'],
          ['XOR', 'Y = A ⊕ B', '7486 (Quad)', 'يكون المدخلان **مختلفين** (`0,1` أو `1,0`).'],
          ['XNOR', 'Y = (A ⊕ B)\'', '74266 (Quad)', 'يكون المدخلان **متشابهين** (`0,0` أو `1,1`).'],
        ],
      },
      {
        captionEn: 'Combined Truth Table for All 2-Input Gates (Lab 04, p. 13)',
        captionAr: 'جدول الحقيقة المجمّع للبوابات ثنائية المدخلات (Lab 04 — ص 13)',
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
    comparisons: [
      {
        captionEn: 'Lab 04 Dual 4-Step Method: Expression ↔ Logic Circuit (p. 14)',
        captionAr: 'طريقة Lab 04 الثنائية ذات الـ 4 خطوات: التعبير البولياني ↔ الدائرة المنطقية',
        left: {
          badge: 'EXPR → CIRCUIT',
          accent: 'cyan',
          titleEn: 'Expression → Circuit',
          titleAr: 'من التعبير إلى الدائرة',
          pointsEn: [
            '1) Split expression into terms and operations.',
            '2) Draw one gate per operation starting from **innermost brackets**.',
            '3) Wire each gate output into the next until final output `Y`.',
            '4) Verify with a `2^n`-row truth table.',
          ],
          pointsAr: [
            '1) قسّم التعبير إلى حدود وعمليات.',
            '2) ارسم بوابة لكل عملية بدءًا من **الأقواس الداخلية أولًا**.',
            '3) وصّل خرج كل بوابة بالتالية حتى الخرج النهائي `Y`.',
            '4) تحقّق بجدول حقيقة (`2^n` صفًا).',
          ],
        },
        right: {
          badge: 'CIRCUIT → EXPR',
          accent: 'emerald',
          titleEn: 'Circuit → Expression',
          titleAr: 'من الدائرة إلى التعبير',
          pointsEn: [
            '1) Label every intermediate gate output (`X1, X2, ...`).',
            '2) Write each gate\'s formula from its inputs.',
            '3) Substitute step-by-step until you reach `Y`.',
            '4) Verify with a truth table.',
          ],
          pointsAr: [
            '1) سمِّ خرج كل بوابة وسيطة (`X1, X2, ...`).',
            '2) اكتب تعبير كل بوابة من مدخلاتها.',
            '3) عوّض تدريجيًا حتى تصل لتعبير `Y` الكامل.',
            '4) تحقّق بجدول الحقيقة.',
          ],
        },
      },
    ],
    keyPointsEn: [
      'A **bubble (circle)** on a gate output ALWAYS means **NOT** (`AND↔NAND`, `OR↔NOR`, `XOR↔XNOR`).',
      'Truth table rows = **`2^n`**; **NAND** and **NOR** are **Universal Gates**.',
    ],
    keyPointsAr: [
      'الدائرة الصغيرة (**Bubble**) عند مخرج البوابة تعني **NOT** (`AND↔NAND`، `OR↔NOR`، `XOR↔XNOR`).',
      'عدد صفوف جدول الحقيقة = **`2^n`**؛ وبوابتي **NAND** و **NOR** هما **البوابات الشاملة**.',
    ],
  },
  {
    number: '13.3',
    titleEn: 'Bitwise Operations (&, |, ^, ~) & Bit Shifting (<<, >>, Circular)',
    titleAr: 'عمليات البتات (`Bitwise`) وإزاحة البتات (`Shift & Circular`)',
    sourceRef: 'Lec 3 (pp. 53–61) · Binary Arithmetic Live',
    summaryEn:
      'Bitwise operators process multi-bit words column-by-column (**`&` clears, `|` sets, `~` flips, `^` toggles**), while bit shifts multiply/divide by powers of `2` or rotate bits without loss.',
    summaryAr:
      'عمليات البتات تطبّق المنطق عمودًا بعمود (**`&` يصفر، `|` يشغل، `~` يقلب، `^` يبدل ويشفّر**)، بينما إزاحة البتات تضرب/تقسم على قوى `2` أو تدور البتات بدون فقد أي بت.',
    cardGrids: [
      {
        titleEn: 'The 4 Bitwise Operations + Real Use Cases (Lec 3 pp. 50–55)',
        titleAr: 'عمليات البتات الأربع مع أمثلة المحاضرة الواقعية',
        columns: 2,
        cards: [
          {
            badge: 'AND (&)',
            color: 'cyan',
            titleEn: 'Masking / Clearing Bits',
            titleAr: 'القناع وتصفير البتات (`&`)',
            bulletsEn: [
              'Mask `0` **clears**; mask `1` **keeps**.',
              '`1100 & 1001 = 1000` · Isolate low nibble: `10110110 & 00001111 = 00000110`.',
            ],
            bulletsAr: [
              'في القناع: `0` **يصفر** و `1` **يبقي القيمة**.',
              '`1100 & 1001 = 1000` · عزل النصف الأيمن: `10110110 & 00001111 = 00000110`.',
            ],
          },
          {
            badge: 'OR (|)',
            color: 'emerald',
            titleEn: 'Setting Specific Bits ON',
            titleAr: 'تشغيل بتات محددة (`|`)',
            bulletsEn: [
              'Mask `1` **sets to 1**; mask `0` **leaves unchanged**.',
              '`1100 | 1001 = 1101` · Smart lights: `10100000 | 00000101 = 10100101`.',
            ],
            bulletsAr: [
              'في القناع: `1` **يشغّل البت** و `0` **يتركه كما هو**.',
              '`1100 | 1001 = 1101` · إضاءة غرف: `10100000 | 00000101 = 10100101`.',
            ],
          },
          {
            badge: 'NOT (~)',
            color: 'amber',
            titleEn: 'Unary Flip (1\'s Complement)',
            titleAr: 'قلب كل البتات (`~`)',
            bulletsEn: [
              'Single operand; flips every `0 ↔ 1` (Step 1 of 2\'s comp!).',
              '`~1011 = 0100` · `~10110010 = 01001101`.',
            ],
            bulletsAr: [
              'عملية أحادية تقلب كل بت (وهي بالضبط المتمم الأول!).',
              '`~1011 = 0100` · `~10110010 = 01001101`.',
            ],
          },
          {
            badge: 'XOR (^)',
            color: 'violet',
            titleEn: 'Toggling, Parity & Secret Encryption',
            titleAr: 'التبديل وفحص التكافؤ والتشفير (`^`)',
            bulletsEn: [
              'Magic property: **`(msg ^ key) ^ key = msg`**!',
              'Lock: `11001010 ^ 01100110 = 10101100` → Unlock with same key → `11001010`!',
            ],
            bulletsAr: [
              'سحر الـ XOR: تطبيق نفس المفتاح مرتين يعيد الرسالة الأصلية **`(msg ^ key) ^ key = msg`**!',
              'تشفير: `11001010 ^ 01100110 = 10101100` ← فك بنفس المفتاح ← `11001010`!',
            ],
          },
        ],
      },
      {
        titleEn: 'The 3 Bit Shifting Operations (Official Lec 3, pp. 56–57)',
        titleAr: 'أنواع إزاحة البتات الثلاثة (المحاضرة 3 — ص 56–57)',
        columns: 3,
        cards: [
          {
            badge: '<< N (× 2^N)',
            color: 'cyan',
            titleEn: 'Logical Left Shift',
            titleAr: 'إزاحة منطقية لليسار (`<<`)',
            bodyEn: 'Shifts bits left by `N`, fills `0`s on right (`00101101 << 2 = 10110100`). Equals **`× 2^N`** (unsigned).',
            bodyAr: 'تحرك البتات يسارًا وتدخل أصفارًا يمينًا (`00101101 << 2 = 10110100`). تكافئ **`× 2^N`**.',
          },
          {
            badge: '>> N (÷ 2^N)',
            color: 'indigo',
            titleEn: 'Logical Right Shift',
            titleAr: 'إزاحة منطقية لليمين (`>>`)',
            bodyEn: 'Shifts bits right by `N`, fills `0`s on left (`00101101 >> 2 = 00001011`). Equals **`÷ 2^N`** (unsigned).',
            bodyAr: 'تحرك البتات يمينًا وتدخل أصفارًا يسارًا (`00101101 >> 2 = 00001011`). تكافئ **`÷ 2^N`**.',
          },
          {
            badge: 'NO LOSS',
            color: 'emerald',
            titleEn: 'Left Circular Shift',
            titleAr: 'إزاحة دائرية لليسار (`Circular`)',
            bodyEn: 'Bit pushed out of **MSB** wraps around into **LSB** — **zero bits lost** (`1011001 → 0110011`)!',
            bodyAr: 'البت الخارج من **MSB** يدور ويدخل في **LSB** — **بدون فقد أي بت** (`1011001 → 0110011`)!',
          },
        ],
      },
    ],
    keyPointsEn: [
      'Memory hook: **`&` clears, `|` sets, `~` flips, `^` toggles**!',
      '`<< 3` multiplies unsigned by `2³ = 8`; `>> 2` integer-divides unsigned by `2² = 4`.',
    ],
    keyPointsAr: [
      'قاعدة الحفظ السريعة: **`&` يصفر، `|` يشغل، `~` يقلب، `^` يبدل**!',
      '`<< 3` تضرب في `2³ = 8`، و `>> 2` تقسم صحيحًا على `2² = 4`.',
    ],
  },
  {
    number: '13.4',
    titleEn: 'Problem Solving, Algorithms, Flowcharts & Variable Trace Tables',
    titleAr: 'حل المشكلات، الخوارزميات، خرائط التدفق (`Flowcharts`)، وجداول التتبع',
    sourceRef: 'Lec 5 (pp. 8–23)',
    summaryEn:
      'Plan before coding: follow the **3-step problem-solving flow**, draw a **Flowchart** with the 5 standard symbols (Sequence & Decision structures), and verify variables using a **Trace Table**.',
    summaryAr:
      'خطّط قبل الكود: اتبع **خطوات حل المشكلة الثلاث**، وارسم **خريطة التدفق** بالرموز الـ 5 القياسية (التسلسل والقرار)، وتحقق من المتغيرات بـ **جدول التتبع (`Trace Table`)**.',
    flows: [
      {
        titleEn: '3-Step Problem-Solving Technique (Lec 5, p. 8)',
        titleAr: 'منهجية حل المشكلات في 3 خطوات (المحاضرة 5 — ص 8)',
        nodes: [
          { badge: '01', color: 'cyan', titleEn: 'Analyze Problem', titleAr: 'تحليل المشكلة', subEn: 'Understand what is given & what is asked.', subAr: 'فهم المعطيات والمطلوب بدقة.' },
          { badge: '02', color: 'indigo', titleEn: 'Outline Requirements', titleAr: 'تحديد المتطلبات', subEn: 'List inputs, outputs, formulas & rules.', subAr: 'تحديد المدخلات والمخرجات والقوانين.' },
          { badge: '03', color: 'emerald', titleEn: 'Design Algorithm', titleAr: 'تصميم الخوارزمية', subEn: 'Step-by-step finite solution before coding.', subAr: 'خطوات مرتبة ومنتهية قبل كتابة الكود.' },
        ],
      },
    ],
    analogy: {
      titleEn: 'Official Lec 5 Analogy: An Algorithm Is a Cooking Recipe',
      titleAr: 'تشبيه المحاضرة الرسمي: الخوارزمية مثل وصفة الطبخ',
      textEn:
        'A clear recipe lists exact ingredients (Inputs), unambiguous steps in strict order (Processing), and always finishes with a dish in **finite time** (Output)!',
      textAr:
        'وصفة الطبخ الواضحة تحدد المقادير (مدخلات)، ثم خطوات مرتبة بلا غموض (معالجة)، وتنتهي دائمًا بطبق جاهز في **وقت محدود** (مخرجات)!',
    },
    tables: [
      {
        captionEn: 'The 5 Standard Flowchart Symbols (Official Lec 5, pp. 11 & 17)',
        captionAr: 'الرموز القياسية الخمسة لخرائط التدفق (المحاضرة 5 — ص 11 و 17)',
        headersEn: ['Shape', 'Symbol Name', 'Role / Usage'],
        headersAr: ['الشكل الهندسي', 'اسم الرمز', 'الوظيفة والاستخدام'],
        rowsEn: [
          ['Oval / Rounded Rect', 'Terminal (Start / End)', 'Entry (`Start`) and exit (`End` / `Stop`).'],
          ['Parallelogram', 'Input / Output (I/O)', 'Reads input (`Read`) or displays output (`Print`).'],
          ['Rectangle', 'Process', 'Calculations & assignments (`Sum = A + B`).'],
          ['Diamond', 'Decision (Branch)', 'Tests a Yes/No condition; splits into 2 paths.'],
          ['Small Circle (`A, B`)', 'Connector', 'Continues long flowcharts across columns or pages.'],
        ],
        rowsAr: [
          ['بيضاوي / مستدير', 'البداية والنهاية (Terminal)', 'بداية (`Start`) ونهاية (`End`) الخريطة.'],
          ['متوازي أضلاع', 'إدخال / إخراج (I/O)', 'قراءة مدخلات (`Read`) أو طباعة مخرجات (`Print`).'],
          ['مستطيل', 'عملية (Process)', 'الحسابات وتعيين المتغيرات (`Sum = A + B`).'],
          ['معيّن (Diamond)', 'قرار (Decision)', 'فحص شرط (`Yes / No`) للتفرع إلى مسارين.'],
          ['دائرة صغيرة (`A, B`)', 'موصل (Connector)', 'ربط الخرائط الطويلة عبر الأعمدة أو الصفحات بنفس الحرف.'],
        ],
      },
      {
        captionEn: 'Official 6-Step Trace Table: Gross Pay (`Hours = 40, Rate = 20` — Lec 5 pp. 12–15)',
        captionAr: 'جدول التتبع الرسمي من 6 خطوات لحساب الأجر (`Hours = 40, Rate = 20`)',
        headersEn: ['Step', 'Symbol', 'Action', 'Hours', 'Rate', 'Gross Pay'],
        headersAr: ['الخطوة', 'الرمز', 'العملية', 'Hours', 'Rate', 'Gross Pay'],
        monoCols: [0, 3, 4, 5],
        rowsEn: [
          ['1', 'Output', 'Display `"How many hours?"`', '?', '?', '?'],
          ['2', 'Input', 'Read `Hours` (`40`)', '40', '?', '?'],
          ['3', 'Output', 'Display `"Hourly pay rate?"`', '40', '?', '?'],
          ['4', 'Input', 'Read `Pay Rate` (`20`)', '40', '20', '?'],
          ['5', 'Process', '`Gross Pay = 40 × 20`', '40', '20', '800'],
          ['6', 'Output', 'Display `800`', '40', '20', '800'],
        ],
        rowsAr: [
          ['1', 'إخراج', 'طباعة `"How many hours?"`', '?', '?', '?'],
          ['2', 'إدخال', 'قراءة `Hours` (`40`)', '40', '?', '?'],
          ['3', 'إخراج', 'طباعة `"Hourly pay rate?"`', '40', '?', '?'],
          ['4', 'إدخال', 'قراءة `Pay Rate` (`20`)', '40', '20', '?'],
          ['5', 'معالجة', '`Gross Pay = 40 × 20`', '40', '20', '800'],
          ['6', 'إخراج', 'طباعة `800`', '40', '20', '800'],
        ],
      },
      {
        captionEn: 'All 5 Official Lec 5 Worked Flowcharts Summary (pp. 19–23)',
        captionAr: 'ملخص أمثلة خرائط التدفق الـ 5 الرسمية (المحاضرة 5 — ص 19–23)',
        headersEn: ['Example', 'Core Flowchart Logic'],
        headersAr: ['المثال', 'منطق الخريطة'],
        rowsEn: [
          ['1. Pass / Fail', 'Read `M1..M4` → `GRADE = (M1+M2+M3+M4)/4` → `GRADE < 50?` → Yes: `"FAIL"`, No: `"PASS"`.'],
          ['2. Feet → cm', 'Read `Lft` → `Lcm = Lft × 30` (slide simplified factor; exact in Lec 6 is `30.48`) → Print `Lcm`.'],
          ['3. Rectangle', 'Read `length, width` → `area = length * width`, `perimeter = 2 * (length + width)` → Print.'],
          ['4. Add 2 Numbers', 'Declare `num1, num2, sum` → Read `num1, num2` → `sum = num1 + num2` → Display `sum`.'],
          ['5. Largest of 3', 'Nested Decisions: `A > B?` → Yes: `A > C?` (`A` vs `C`); No: `B > C?` (`B` vs `C`).'],
        ],
        rowsAr: [
          ['1. ناجح / راسب', 'اقرأ `M1..M4` ← `GRADE = (M1+M2+M3+M4)/4` ← `GRADE < 50?` ← نعم `"FAIL"`، لا `"PASS"`.'],
          ['2. قدم ← سم', 'اقرأ `Lft` ← `Lcm = Lft × 30` (مبسط؛ والدقيق في محاضرة 6 هو `30.48`) ← اطبع `Lcm`.'],
          ['3. المستطيل', 'اقرأ `length, width` ← `area = length * width` و `perimeter = 2 * (length + width)`.'],
          ['4. جمع رقمين', 'عرّف `num1, num2, sum` ← اقرأ `num1, num2` ← `sum = num1 + num2` ← اطبع `sum`.'],
          ['5. أكبر 3 أرقام', 'قراران متداخلان: هل `A > B`؟ لو نعم افحص `A > C`، وإلا افحص `B > C`.'],
        ],
      },
    ],
    keyPointsEn: [
      'Two core flowchart structures (p. 16): **Sequence** (top-to-bottom) and **Decision** (Yes/No diamond).',
      'Lec 5 Assignment Practice (p. 38): Circle Area (`πr²`), Quadratic Roots (`D = b² − 4ac`: `D>0`, `D=0`, `D<0`), Smallest of 3.',
    ],
    keyPointsAr: [
      'هيكلا التحكم الأساسيان (ص 16): **التسلسل (`Sequence`)** و**اتخاذ القرار (`Decision`)**.',
      'تدريبات واجب محاضرة 5 (ص 38): مساحة الدائرة (`πr²`)، جذور المعادلة التربيعية (`D = b² − 4ac`)، وأصغر 3 أرقام.',
    ],
  },
];
