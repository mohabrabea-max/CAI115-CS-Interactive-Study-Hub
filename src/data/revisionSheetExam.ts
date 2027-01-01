import type { CppScratchTestCase } from '../types/course';
import type { CppRequirePattern } from '../engine/cppGrader';

export type RevisionItemKind =
  | 'conversion'
  | 'complement'
  | 'binary-math'
  | 'mcq'
  | 'tf'
  | 'fill'
  | 'gate-id'
  | 'circuit'
  | 'output-trace'
  | 'flowchart'
  | 'cpp-code';

export type LogicGateKey = 'XOR' | 'NAND' | 'OR' | 'NOT' | 'XNOR' | 'AND' | 'NOR';
export type FlowchartSymbolKey = 'oval' | 'parallelogram' | 'rectangle' | 'diamond';

interface BaseRevisionItem {
  id: string;
  label: string;
  subGroupEn?: string;
  subGroupAr?: string;
  points: number;
  explanationEn: string;
  explanationAr: string;
}

export interface ConversionRevisionItem extends BaseRevisionItem {
  kind: 'conversion';
  promptExpr: string;
  targetBase: 2 | 8 | 10 | 16;
  expected: string;
}

export interface ComplementRevisionItem extends BaseRevisionItem {
  kind: 'complement';
  mode: '1s' | '2s';
  promptExpr: string;
  expected: string;
}

export interface BinaryMathRevisionItem extends BaseRevisionItem {
  kind: 'binary-math';
  promptExpr: string;
  expected: string;
}

export interface McqRevisionItem extends BaseRevisionItem {
  kind: 'mcq';
  questionEn: string;
  questionAr: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIndex: number;
}

export interface TfRevisionItem extends BaseRevisionItem {
  kind: 'tf';
  statementEn: string;
  statementAr: string;
  correctIndex: 0 | 1; // 0 = True, 1 = False
}

export interface FillRevisionItem extends BaseRevisionItem {
  kind: 'fill';
  promptEn: string;
  promptAr: string;
  acceptedAnswers: string[];
  modelAnswer: string;
}

export interface GateIdRevisionItem extends BaseRevisionItem {
  kind: 'gate-id';
  gateKey: LogicGateKey;
  expectedName: LogicGateKey;
  expectedExpr: string;
}

export interface CircuitTruthRow {
  a: 0 | 1;
  b: 0 | 1;
  c: 0 | 1;
  x1: 0 | 1;
  x2: 0 | 1;
  y: 0 | 1;
}

export interface CircuitRevisionItem extends BaseRevisionItem {
  kind: 'circuit';
  circuitId: 'a' | 'b' | 'c';
  x1Options: string[];
  x2Options: string[];
  yOptions: string[];
  expectedX1: string;
  expectedX2: string;
  expectedY: string;
  truthTable: CircuitTruthRow[];
}

export interface OutputTraceRevisionItem extends BaseRevisionItem {
  kind: 'output-trace';
  questionEn: string;
  questionAr: string;
  code: string;
  expected: string;
}

export interface FlowchartStagePrompt {
  stepEn: string;
  stepAr: string;
  expectedSymbol: FlowchartSymbolKey;
}

export interface FlowchartRevisionItem extends BaseRevisionItem {
  kind: 'flowchart';
  diagramId: 'rect' | 'max2' | 'evenodd';
  titleEn: string;
  titleAr: string;
  promptEn: string;
  promptAr: string;
  stages: FlowchartStagePrompt[];
  formulaPromptEn: string;
  formulaPromptAr: string;
  formulaOptionsEn: string[];
  formulaOptionsAr: string[];
  correctFormulaIdx: number;
  algorithmStepsEn: string[];
  algorithmStepsAr: string[];
}

export interface CppCodeRevisionItem extends BaseRevisionItem {
  kind: 'cpp-code';
  titleEn: string;
  titleAr: string;
  promptEn: string;
  promptAr: string;
  inputFormatEn: string;
  inputFormatAr: string;
  sampleStdin: string;
  sampleStdout: string;
  testCases: CppScratchTestCase[];
  requirePatterns?: CppRequirePattern[];
  solutionCode: string;
}

export type RevisionItem =
  | ConversionRevisionItem
  | ComplementRevisionItem
  | BinaryMathRevisionItem
  | McqRevisionItem
  | TfRevisionItem
  | FillRevisionItem
  | GateIdRevisionItem
  | CircuitRevisionItem
  | OutputTraceRevisionItem
  | FlowchartRevisionItem
  | CppCodeRevisionItem;

export interface RevisionSection {
  id: string;
  code: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  instructionsEn: string;
  instructionsAr: string;
  items: RevisionItem[];
}

export const GATE_NAME_OPTIONS: LogicGateKey[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'];

export const GATE_EXPR_OPTIONS: string[] = [
  'A·B',
  'A + B',
  "A′",
  "(A·B)′",
  "(A + B)′",
  'A ⊕ B',
  "(A ⊕ B)′",
];

export const FLOWCHART_SYMBOL_OPTIONS: { key: FlowchartSymbolKey; en: string; ar: string }[] = [
  { key: 'oval', en: 'Oval (Start / End)', ar: 'بيضاوي — Oval (بداية/نهاية)' },
  { key: 'parallelogram', en: 'Parallelogram (Input / Output)', ar: 'متوازي أضلاع — Parallelogram (إدخال/إخراج)' },
  { key: 'rectangle', en: 'Rectangle (Process / Calc)', ar: 'مستطيل — Rectangle (عملية/حساب)' },
  { key: 'diamond', en: 'Diamond (Decision / Condition)', ar: 'معيّن — Diamond (قرار/شرط)' },
];

export const REVISION_SHEET_SECTIONS: RevisionSection[] = [
  // =========================================================================
  // SECTION A: CONVERSION (48 items × 0.5 pt = 24 pts)
  // =========================================================================
  {
    id: 'sec_a',
    code: 'Section A',
    titleEn: 'Section A: Number Systems Conversion',
    titleAr: 'القسم A: التحويل بين الأنظمة العددية',
    subtitleEn: 'Decimal, Binary, Octal & Hexadecimal (48 items)',
    subtitleAr: 'عشري، ثنائي، ثماني، وست عشري (48 مسألة)',
    instructionsEn:
      'Enter the converted value for each number (leading zeros and base notation like (101101)2 are accepted automatically).',
    instructionsAr:
      'اكتب الناتج المحوّل لكل رقم (يتم قبول الأصفار اليسارية أو كتابة الأساس مثل (101101)2 تلقائيًا).',
    items: [
      // 1- Decimal to Binary
      ...[
        ['a1a', '1(a)', '(45)₁₀ → Binary', '101101', '45 = 32 + 8 + 4 + 1 = (101101)₂'],
        ['a1b', '1(b)', '(100)₁₀ → Binary', '1100100', '100 = 64 + 32 + 4 = (1100100)₂'],
        ['a1c', '1(c)', '(128)₁₀ → Binary', '10000000', '128 = 2⁷ = (10000000)₂'],
        ['a1d', '1(d)', '(19.5)₁₀ → Binary', '10011.1', '19 = 10011 and 0.5 × 2 = 1.0 → 10011.1'],
        ['a1e', '1(e)', '(64.25)₁₀ → Binary', '1000000.01', '64 = 1000000 and 0.25 = 0.01₂ → 1000000.01'],
        ['a1f', '1(f)', '(0.625)₁₀ → Binary', '0.101', '0.625 = 0.5 + 0.125 = (0.101)₂'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '1. Decimal-to-Binary Conversion',
          subGroupAr: '1. التحويل من العشري إلى الثنائي (Decimal → Binary)',
          promptExpr,
          targetBase: 2,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 2- Decimal to Octal
      ...[
        ['a2a', '2(a)', '(25)₁₀ → Octal', '31', '25 ÷ 8 = 3 rem 1 → (31)₈'],
        ['a2b', '2(b)', '(73)₁₀ → Octal', '111', '73 = 64 + 8 + 1 = (111)₈'],
        ['a2c', '2(c)', '(200)₁₀ → Octal', '310', '200 = 3×64 + 1×8 + 0 = (310)₈'],
        ['a2d', '2(d)', '(64)₁₀ → Octal', '100', '64 = 8² = (100)₈'],
        ['a2e', '2(e)', '(300)₁₀ → Octal', '454', '300 = 4×64 + 5×8 + 4 = (454)₈'],
        ['a2f', '2(f)', '(90)₁₀ → Octal', '132', '90 = 1×64 + 3×8 + 2 = (132)₈'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '2. Decimal-to-Octal Conversion',
          subGroupAr: '2. التحويل من العشري إلى الثماني (Decimal → Octal)',
          promptExpr,
          targetBase: 8,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 4- Binary to Decimal
      ...[
        ['a4a', '4(a)', '(110)₂ → Decimal', '6', '4 + 2 = 6'],
        ['a4b', '4(b)', '(1110)₂ → Decimal', '14', '8 + 4 + 2 = 14'],
        ['a4c', '4(c)', '(101010)₂ → Decimal', '42', '32 + 8 + 2 = 42'],
        ['a4d', '4(d)', '(110.11)₂ → Decimal', '6.75', '6 + 0.5 + 0.25 = 6.75'],
        ['a4e', '4(e)', '(1001.01)₂ → Decimal', '9.25', '8 + 1 + 0.25 = 9.25'],
        ['a4f', '4(f)', '(10.101)₂ → Decimal', '2.625', '2 + 0.5 + 0.125 = 2.625'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '4. Binary-to-Decimal Conversion',
          subGroupAr: '4. التحويل من الثنائي إلى العشري (Binary → Decimal)',
          promptExpr,
          targetBase: 10,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 5- Binary to Octal
      ...[
        ['a5a', '5(a)', '(101110)₂ → Octal', '56', '101 | 110 → 5 6 = 56'],
        ['a5b', '5(b)', '(1001)₂ → Octal', '11', '001 | 001 → 1 1 = 11'],
        ['a5c', '5(c)', '(11111)₂ → Octal', '37', '011 | 111 → 3 7 = 37'],
        ['a5d', '5(d)', '(1010101)₂ → Octal', '125', '001 | 010 | 101 → 1 2 5 = 125'],
        ['a5e', '5(e)', '(110)₂ → Octal', '6', '110 → 6'],
        ['a5f', '5(f)', '(100111)₂ → Octal', '47', '100 | 111 → 4 7 = 47'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '5. Binary-to-Octal Conversion (Group in 3s)',
          subGroupAr: '5. التحويل من الثنائي إلى الثماني (مجموعات من 3 بت)',
          promptExpr,
          targetBase: 8,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 6- Binary to Hexadecimal
      ...[
        ['a6a', '6(a)', '(10110)₂ → Hex', '16', '0001 | 0110 → 1 6 = 16'],
        ['a6b', '6(b)', '(1010)₂ → Hex', 'A', '1010₂ = 10₁₀ = A₁₆'],
        ['a6c', '6(c)', '(110110)₂ → Hex', '36', '0011 | 0110 → 3 6 = 36'],
        ['a6d', '6(d)', '(11111111)₂ → Hex', 'FF', '1111 | 1111 → F F = FF'],
        ['a6e', '6(e)', '(10011)₂ → Hex', '13', '0001 | 0011 → 1 3 = 13'],
        ['a6f', '6(f)', '(111000)₂ → Hex', '38', '0011 | 1000 → 3 8 = 38'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '6. Binary-to-Hexadecimal Conversion (Group in 4s)',
          subGroupAr: '6. التحويل من الثنائي إلى الست عشري (مجموعات من 4 بت)',
          promptExpr,
          targetBase: 16,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 7- Octal to Decimal
      ...[
        ['a7a', '7(a)', '(17)₈ → Decimal', '15', '1×8 + 7 = 15'],
        ['a7b', '7(b)', '(74)₈ → Decimal', '60', '7×8 + 4 = 60'],
        ['a7c', '7(c)', '(123)₈ → Decimal', '83', '1×64 + 2×8 + 3 = 83'],
        ['a7d', '7(d)', '(300)₈ → Decimal', '192', '3×64 = 192'],
        ['a7e', '7(e)', '(55)₈ → Decimal', '45', '5×8 + 5 = 45'],
        ['a7f', '7(f)', '(7)₈ → Decimal', '7', '7×1 = 7'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '7. Octal-to-Decimal Conversion',
          subGroupAr: '7. التحويل من الثماني إلى العشري (Octal → Decimal)',
          promptExpr,
          targetBase: 10,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 8- Octal to Binary
      ...[
        ['a8a', '8(a)', '(25)₈ → Binary', '010101', '2=010, 5=101 → 010101'],
        ['a8b', '8(b)', '(37)₈ → Binary', '011111', '3=011, 7=111 → 011111'],
        ['a8c', '8(c)', '(60)₈ → Binary', '110000', '6=110, 0=000 → 110000'],
        ['a8d', '8(d)', '(14)₈ → Binary', '001100', '1=001, 4=100 → 001100'],
        ['a8e', '8(e)', '(71)₈ → Binary', '111001', '7=111, 1=001 → 111001'],
        ['a8f', '8(f)', '(6)₈ → Binary', '110', '6=110'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '8. Octal-to-Binary Conversion (3 bits per digit)',
          subGroupAr: '8. التحويل من الثماني إلى الثنائي (كل رقم = 3 بت)',
          promptExpr,
          targetBase: 2,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // 10- Hexadecimal to Binary
      ...[
        ['a10a', '10(a)', '(7)₁₆ → Binary', '0111', '7 = 0111'],
        ['a10b', '10(b)', '(2C)₁₆ → Binary', '00101100', '2=0010, C=1100 → 00101100'],
        ['a10c', '10(c)', '(F0)₁₆ → Binary', '11110000', 'F=1111, 0=0000 → 11110000'],
        ['a10d', '10(d)', '(B5)₁₆ → Binary', '10110101', 'B=1011, 5=0101 → 10110101'],
        ['a10e', '10(e)', '(3E)₁₆ → Binary', '00111110', '3=0011, E=1110 → 00111110'],
        ['a10f', '10(f)', '(1D)₁₆ → Binary', '00011101', '1=0001, D=1101 → 00011101'],
      ].map(
        ([id, label, promptExpr, expected, exp]): ConversionRevisionItem => ({
          id,
          kind: 'conversion',
          label,
          subGroupEn: '10. Hexadecimal-to-Binary Conversion (4 bits per digit)',
          subGroupAr: '10. التحويل من الست عشري إلى الثنائي (كل رقم = 4 بت)',
          promptExpr,
          targetBase: 2,
          expected,
          points: 0.5,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),
    ],
  },

  // =========================================================================
  // SECTION B: COMPLEMENTS (6 items × 1 pt = 6 pts)
  // =========================================================================
  {
    id: 'sec_b',
    code: 'Section B',
    titleEn: "Section B: 1's and 2's Complements",
    titleAr: 'القسم B: المتمم الأول والمتمم الثاني',
    subtitleEn: "Bit-exact 1's & 2's Complement (6 items)",
    subtitleAr: 'المتمم الأول والثاني بنفس عرض البتات (6 مسائل)',
    instructionsEn:
      'Keep the exact bit-width including leading zeros (e.g., 5-bit 01010, NOT 1010).',
    instructionsAr:
      'حافظ على نفس عدد البتات شاملًا الأصفار على اليسار (مثلًا: 01010 لـ 5 بت وليس 1010).',
    items: [
      {
        id: 'b1a',
        kind: 'complement',
        mode: '1s',
        label: '1(a)',
        subGroupEn: "1. Find the 1's Complement (flip every bit)",
        subGroupAr: "1. أوجد المتمم الأول (1's Complement — اقلب كل بت)",
        promptExpr: '0110',
        expected: '1001',
        points: 1,
        explanationEn: 'Flip every bit of 0110 → 1001.',
        explanationAr: 'اقلب كل بت في 0110 ← 1001.',
      },
      {
        id: 'b1b',
        kind: 'complement',
        mode: '1s',
        label: '1(b)',
        subGroupEn: "1. Find the 1's Complement (flip every bit)",
        subGroupAr: "1. أوجد المتمم الأول (1's Complement — اقلب كل بت)",
        promptExpr: '10101',
        expected: '01010',
        points: 1,
        explanationEn: 'Flip every bit of 10101 → 01010 (keep the leading 0!).',
        explanationAr: 'اقلب كل بت في 10101 ← 01010 (حافظ على الصفر اليساري!).',
      },
      {
        id: 'b1c',
        kind: 'complement',
        mode: '1s',
        label: '1(c)',
        subGroupEn: "1. Find the 1's Complement (flip every bit)",
        subGroupAr: "1. أوجد المتمم الأول (1's Complement — اقلب كل بت)",
        promptExpr: '11001100',
        expected: '00110011',
        points: 1,
        explanationEn: 'Flip all 8 bits of 11001100 → 00110011.',
        explanationAr: 'اقلب جميع الـ 8 بت في 11001100 ← 00110011.',
      },
      {
        id: 'b3a',
        kind: 'complement',
        mode: '2s',
        label: '3(a)',
        subGroupEn: "3. Find the 2's Complement (flip, then add 1)",
        subGroupAr: "3. أوجد المتمم الثاني (2's Complement — اقلب ثم أضف 1)",
        promptExpr: '1010',
        expected: '0110',
        points: 1,
        explanationEn: "1's comp of 1010 = 0101; add 1 → 0110.",
        explanationAr: 'المتمم الأول لـ 1010 هو 0101؛ نضيف 1 ← 0110.',
      },
      {
        id: 'b3b',
        kind: 'complement',
        mode: '2s',
        label: '3(b)',
        subGroupEn: "3. Find the 2's Complement (flip, then add 1)",
        subGroupAr: "3. أوجد المتمم الثاني (2's Complement — اقلب ثم أضف 1)",
        promptExpr: '0011',
        expected: '1101',
        points: 1,
        explanationEn: "1's comp of 0011 = 1100; add 1 → 1101.",
        explanationAr: 'المتمم الأول لـ 0011 هو 1100؛ نضيف 1 ← 1101.',
      },
      {
        id: 'b3c',
        kind: 'complement',
        mode: '2s',
        label: '3(c)',
        subGroupEn: "3. Find the 2's Complement (flip, then add 1)",
        subGroupAr: "3. أوجد المتمم الثاني (2's Complement — اقلب ثم أضف 1)",
        promptExpr: '10110',
        expected: '01010',
        points: 1,
        explanationEn: "1's comp of 10110 = 01001; add 1 → 01010.",
        explanationAr: 'المتمم الأول لـ 10110 هو 01001؛ نضيف 1 ← 01010.',
      },
    ],
  },

  // =========================================================================
  // SECTION C: BINARY ADDITION AND SUBTRACTION (16 items × 1 pt = 16 pts)
  // =========================================================================
  {
    id: 'sec_c',
    code: 'Section C',
    titleEn: 'Section C: Binary Addition & Subtraction',
    titleAr: 'القسم C: الجمع والطرح الثنائي',
    subtitleEn: "Integers, Fractions, Borrowing & 1's Complement (16 items)",
    subtitleAr: 'جمع وطرح الأعداد الصحيحة والكسور والاستلاف والمتمم الأول (16 مسألة)',
    instructionsEn:
      "Write the binary result for each operation. For negative 1's-complement results, include the minus sign (e.g., -0110).",
    instructionsAr:
      'اكتب الناتج بالنظام الثنائي. في حالة الناتج السالب بالطرح بالمتمم الأول، اكتب علامة السالب (مثلًا: -0110).',
    items: [
      // 1- Binary Addition
      {
        id: 'c1a',
        kind: 'binary-math',
        label: '1(a)',
        subGroupEn: '1. Binary Addition (Integers)',
        subGroupAr: '1. الجمع الثنائي للأعداد الصحيحة',
        promptExpr: '1001 + 1110',
        expected: '10111',
        points: 1,
        explanationEn: '9 + 14 = 23 = (10111)₂.',
        explanationAr: '9 + 14 = 23 = (10111)₂.',
      },
      {
        id: 'c1b',
        kind: 'binary-math',
        label: '1(b)',
        subGroupEn: '1. Binary Addition (Integers)',
        subGroupAr: '1. الجمع الثنائي للأعداد الصحيحة',
        promptExpr: '10101 + 01011',
        expected: '100000',
        points: 1,
        explanationEn: '21 + 11 = 32 = (100000)₂.',
        explanationAr: '21 + 11 = 32 = (100000)₂.',
      },
      {
        id: 'c1c',
        kind: 'binary-math',
        label: '1(c)',
        subGroupEn: '1. Binary Addition (Integers)',
        subGroupAr: '1. الجمع الثنائي للأعداد الصحيحة',
        promptExpr: '101101 + 010111',
        expected: '1000100',
        points: 1,
        explanationEn: '45 + 23 = 68 = (1000100)₂.',
        explanationAr: '45 + 23 = 68 = (1000100)₂.',
      },
      // 2- Addition with Fractions
      {
        id: 'c2a',
        kind: 'binary-math',
        label: '2(a)',
        subGroupEn: '2. Binary Addition with Fractions',
        subGroupAr: '2. الجمع الثنائي مع الكسور',
        promptExpr: '1101.1 + 1011.1',
        expected: '11001',
        points: 1,
        explanationEn: '13.5 + 11.5 = 25 = (11001)₂.',
        explanationAr: '13.5 + 11.5 = 25 = (11001)₂.',
      },
      {
        id: 'c2b',
        kind: 'binary-math',
        label: '2(b)',
        subGroupEn: '2. Binary Addition with Fractions',
        subGroupAr: '2. الجمع الثنائي مع الكسور',
        promptExpr: '11.11 + 10.101',
        expected: '110.011',
        points: 1,
        explanationEn: '3.75 + 2.625 = 6.375 = (110.011)₂.',
        explanationAr: '3.75 + 2.625 = 6.375 = (110.011)₂.',
      },
      {
        id: 'c2c',
        kind: 'binary-math',
        label: '2(c)',
        subGroupEn: '2. Binary Addition with Fractions',
        subGroupAr: '2. الجمع الثنائي مع الكسور',
        promptExpr: '101.1 + 11.11',
        expected: '1001.01',
        points: 1,
        explanationEn: '5.5 + 3.75 = 9.25 = (1001.01)₂.',
        explanationAr: '5.5 + 3.75 = 9.25 = (1001.01)₂.',
      },
      // 3- Subtraction (Borrowing)
      {
        id: 'c3a',
        kind: 'binary-math',
        label: '3(a)',
        subGroupEn: '3. Binary Subtraction using Borrowing',
        subGroupAr: '3. الطرح الثنائي باستخدام الاستلاف (Borrowing)',
        promptExpr: '1100 - 0101',
        expected: '0111',
        points: 1,
        explanationEn: '12 - 5 = 7 = (0111)₂.',
        explanationAr: '12 - 5 = 7 = (0111)₂.',
      },
      {
        id: 'c3b',
        kind: 'binary-math',
        label: '3(b)',
        subGroupEn: '3. Binary Subtraction using Borrowing',
        subGroupAr: '3. الطرح الثنائي باستخدام الاستلاف (Borrowing)',
        promptExpr: '1110 - 1001',
        expected: '0101',
        points: 1,
        explanationEn: '14 - 9 = 5 = (0101)₂.',
        explanationAr: '14 - 9 = 5 = (0101)₂.',
      },
      {
        id: 'c3c',
        kind: 'binary-math',
        label: '3(c)',
        subGroupEn: '3. Binary Subtraction using Borrowing',
        subGroupAr: '3. الطرح الثنائي باستخدام الاستلاف (Borrowing)',
        promptExpr: '10100 - 00111',
        expected: '01101',
        points: 1,
        explanationEn: '20 - 7 = 13 = (01101)₂.',
        explanationAr: '20 - 7 = 13 = (01101)₂.',
      },
      {
        id: 'c3d',
        kind: 'binary-math',
        label: '3(d)',
        subGroupEn: '3. Binary Subtraction using Borrowing',
        subGroupAr: '3. الطرح الثنائي باستخدام الاستلاف (Borrowing)',
        promptExpr: '10000 - 00011',
        expected: '01101',
        points: 1,
        explanationEn: '16 - 3 = 13 = (01101)₂.',
        explanationAr: '16 - 3 = 13 = (01101)₂.',
      },
      // 4- Borrow with Fractions
      {
        id: 'c4a',
        kind: 'binary-math',
        label: '4(a)',
        subGroupEn: '4. Subtraction with Fractions (Borrowing)',
        subGroupAr: '4. الطرح الثنائي للكسور بالاستلاف',
        promptExpr: '1110.01 - 1010.1',
        expected: '11.11',
        points: 1,
        explanationEn: '14.25 - 10.5 = 3.75 = (11.11)₂.',
        explanationAr: '14.25 - 10.5 = 3.75 = (11.11)₂.',
      },
      {
        id: 'c4b',
        kind: 'binary-math',
        label: '4(b)',
        subGroupEn: '4. Subtraction with Fractions (Borrowing)',
        subGroupAr: '4. الطرح الثنائي للكسور بالاستلاف',
        promptExpr: '101.1 - 10.11',
        expected: '10.11',
        points: 1,
        explanationEn: '5.5 - 2.75 = 2.75 = (10.11)₂.',
        explanationAr: '5.5 - 2.75 = 2.75 = (10.11)₂.',
      },
      // 5- 1's Complement Subtraction
      {
        id: 'c5a',
        kind: 'binary-math',
        label: '5(a)',
        subGroupEn: "5. Subtraction using 1's Complement",
        subGroupAr: "5. الطرح باستخدام المتمم الأول (1's Complement)",
        promptExpr: '1110 - 1001',
        expected: '0101',
        points: 1,
        explanationEn: '1110 + 0110 = 1 0100. Carry-out → add 1 back: 0100 + 1 = 0101 (+5).',
        explanationAr: '1110 + 0110 = 1 0100. يوجد Carry ← نضيفه للناتج: 0100 + 1 = 0101 (+5).',
      },
      {
        id: 'c5b',
        kind: 'binary-math',
        label: '5(b)',
        subGroupEn: "5. Subtraction using 1's Complement",
        subGroupAr: "5. الطرح باستخدام المتمم الأول (1's Complement)",
        promptExpr: '0100 - 1010',
        expected: '-0110',
        points: 1,
        explanationEn: "0100 + 0101 = 1001. No carry → negative: take 1's comp → -0110 (-6).",
        explanationAr: '0100 + 0101 = 1001. لا يوجد Carry ← الناتج سالب ونأخذ المتمم الأول: -0110 (-6).',
      },
      {
        id: 'c5c',
        kind: 'binary-math',
        label: '5(c)',
        subGroupEn: "5. Subtraction using 1's Complement",
        subGroupAr: "5. الطرح باستخدام المتمم الأول (1's Complement)",
        promptExpr: '0110 - 1110',
        expected: '-1000',
        points: 1,
        explanationEn: "0110 + 0001 = 0111. No carry → negative: take 1's comp → -1000 (-8).",
        explanationAr: '0110 + 0001 = 0111. لا يوجد Carry ← الناتج سالب ونأخذ المتمم الأول: -1000 (-8).',
      },
      {
        id: 'c5d',
        kind: 'binary-math',
        label: '5(d)',
        subGroupEn: "5. Subtraction using 1's Complement",
        subGroupAr: "5. الطرح باستخدام المتمم الأول (1's Complement)",
        promptExpr: '0011.01 - 0101.10',
        expected: '-0010.01',
        points: 1,
        explanationEn: "0011.01 + 1010.01 = 1101.10. No carry → negative: 1's comp → -0010.01 (-2.25).",
        explanationAr: '0011.01 + 1010.01 = 1101.10. لا يوجد Carry ← الناتج سالب ونأخذ المتمم الأول: -0010.01 (-2.25).',
      },
    ],
  },

  // =========================================================================
  // SECTION D: COMPUTER ARCHITECTURE AND BASICS (20 items × 1 pt = 20 pts)
  // =========================================================================
  {
    id: 'sec_d',
    code: 'Section D',
    titleEn: 'Section D: Computer Architecture & Basics',
    titleAr: 'القسم D: معمارية الحاسب والأساسيات',
    subtitleEn: '8 MCQ · 7 True/False · 5 Complete the Following (20 items)',
    subtitleAr: '8 اختياري · 7 صح وخطأ · 5 أكمل (20 سؤالًا)',
    instructionsEn: 'Answer the multiple choice, True/False, and fill-in-the-blank questions from Section D.',
    instructionsAr: 'أجب عن أسئلة الاختيار من متعدد، وصح/خطأ، وأكمل الفراغ في القسم D.',
    items: [
      // MCQ (8 items)
      {
        id: 'd_mcq_1',
        kind: 'mcq',
        label: 'MCQ 1',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'The part that runs instructions is the:',
        questionAr: 'الجزء الذي ينفّذ التعليمات في الحاسب هو:',
        optionsEn: ['RAM', 'Processor (CPU)', 'SSD', 'Driver'],
        optionsAr: ['RAM (الذاكرة العشوائية)', 'Processor (CPU) — المعالج', 'SSD', 'Driver'],
        correctIndex: 1,
        points: 1,
        explanationEn: 'The CPU (Central Processing Unit) fetches, decodes, and executes instructions.',
        explanationAr: 'المعالج (CPU) هو الوحدة المسؤولة عن جلب وفك وتنفيذ التعليمات.',
      },
      {
        id: 'd_mcq_2',
        kind: 'mcq',
        label: 'MCQ 2',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: '2.0 GHz means about:',
        questionAr: 'تردد 2.0 GHz يعني تقريبًا:',
        optionsEn: [
          '2 thousand cycles per second',
          '2 million cycles per second',
          '2 billion cycles per second',
          '2 trillion cycles per second',
        ],
        optionsAr: [
          '2 ألف دورة في الثانية',
          '2 مليون دورة في الثانية',
          '2 مليار دورة في الثانية (2 billion cycles/sec)',
          '2 تريليون دورة في الثانية',
        ],
        correctIndex: 2,
        points: 1,
        explanationEn: '1 GHz = 10⁹ Hz = 1 billion cycles per second, so 2.0 GHz = 2 billion cycles/second.',
        explanationAr: 'الجيجا هرتز الواحد يساوي مليار دورة في الثانية، إذن 2.0 GHz = 2 مليار دورة/ثانية.',
      },
      {
        id: 'd_mcq_3',
        kind: 'mcq',
        label: 'MCQ 3',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'A CPU with many cores can:',
        questionAr: 'المعالج متعدد الأنوية (Many Cores) يستطيع:',
        optionsEn: ['Save more files', 'Do many tasks at the same time', 'Draw 3D only', 'Charge faster'],
        optionsAr: [
          'حفظ ملفات أكثر',
          'تنفيذ عدة مهام في نفس الوقت (Parallel tasks)',
          'رسم 3D فقط',
          'الشحن بشكل أسرع',
        ],
        correctIndex: 1,
        points: 1,
        explanationEn: 'Multiple CPU cores allow true parallel execution of many tasks simultaneously.',
        explanationAr: 'تعدد الأنوية يمكّن المعالج من تنفيذ عدة مهام معًا بالتوازي في نفس الوقت.',
      },
      {
        id: 'd_mcq_4',
        kind: 'mcq',
        label: 'MCQ 4',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'ARM is a type of CPU:',
        questionAr: 'ARM هو نوع من معمارية الـ CPU:',
        optionsEn: ['Architecture', 'Memory', 'Screen', 'Language'],
        optionsAr: ['معمارية معالج (Architecture)', 'ذاكرة (Memory)', 'شاشة (Screen)', 'لغة برمجة (Language)'],
        correctIndex: 0,
        points: 1,
        explanationEn: 'ARM (like x86-64) is a CPU instruction-set architecture.',
        explanationAr: 'ARM (مثل x86-64) هو معمارية معالج (CPU Architecture).',
      },
      {
        id: 'd_mcq_5',
        kind: 'mcq',
        label: 'MCQ 5',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'Temporary memory that is lost when the power is off:',
        questionAr: 'الذاكرة المؤقتة التي تفقد بياناتها عند انقطاع الكهرباء:',
        optionsEn: ['SSD', 'RAM', 'HDD', 'Printer'],
        optionsAr: ['SSD', 'RAM', 'HDD', 'Printer'],
        correctIndex: 1,
        points: 1,
        explanationEn: 'RAM is volatile temporary memory — its contents vanish when power is turned off.',
        explanationAr: 'الـ RAM ذاكرة متطايرة مؤقتة تفقد محتوياتها فور إيقاف الطاقة.',
      },
      {
        id: 'd_mcq_6',
        kind: 'mcq',
        label: 'MCQ 6',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'The best RAM size for programming in C++ is:',
        questionAr: 'أفضل حجم RAM للبرمجة بلغة C++ (بحسب الشيت):',
        optionsEn: ['1 GB', '4 GB', '16 GB', '2 GB'],
        optionsAr: ['1 GB', '4 GB', '16 GB', '2 GB'],
        correctIndex: 2,
        points: 1,
        explanationEn: '16 GB RAM is recommended for smooth C++ IDEs, compilers, and multitasking.',
        explanationAr: '16 GB هو الحجم الأنسب والموصى به للبرمجة وتشغيل بيئات التطوير بسلاسة.',
      },
      {
        id: 'd_mcq_7',
        kind: 'mcq',
        label: 'MCQ 7',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'A GPU with its own VRAM is a:',
        questionAr: 'كارت الشاشة الذي يمتلك ذاكرة VRAM خاصة به يُسمى:',
        optionsEn: ['Integrated GPU', 'Discrete GPU', 'CPU', 'Driver'],
        optionsAr: ['كارت مدمج (Integrated GPU)', 'كارت منفصل (Discrete GPU)', 'CPU', 'Driver'],
        correctIndex: 1,
        points: 1,
        explanationEn: 'A Discrete (dedicated) GPU has its own dedicated VRAM, unlike an Integrated GPU which shares system RAM.',
        explanationAr: 'الـ Discrete GPU (المنفصل) يمتلك ذاكرة VRAM مخصصة له بخلاف المدمج الذي يشارك الـ RAM.',
      },
      {
        id: 'd_mcq_10',
        kind: 'mcq',
        label: 'MCQ 10',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'The computer saves all data as:',
        questionAr: 'يحفظ الحاسب جميع البيانات على هيئة:',
        optionsEn: ['Letters', 'Pictures', 'Binary (0s and 1s)', 'Roman numerals'],
        optionsAr: ['حروف (Letters)', 'صور (Pictures)', 'نظام ثنائي Binary (أصفار وآحاد)', 'أرقام رومانية'],
        correctIndex: 2,
        points: 1,
        explanationEn: 'All text, numbers, images, and audio are represented internally in Binary (0s and 1s).',
        explanationAr: 'جميع البيانات داخل الحاسب تُخزّن وتُعالج بالنظام الثنائي (0 و 1).',
      },

      // True or False (7 items)
      {
        id: 'd_tf_1',
        kind: 'tf',
        label: 'T/F 1',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'The SSD loses its data when the computer is turned off.',
        statementAr: 'قرص الـ SSD يفقد بياناته عند إغلاق الكمبيوتر.',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — the SSD is non-volatile permanent storage and keeps data when power is off.',
        explanationAr: 'خطأ (False) — الـ SSD تخزين دائم يحتفظ بالبيانات حتى عند انقطاع الكهرباء.',
      },
      {
        id: 'd_tf_2',
        kind: 'tf',
        label: 'T/F 2',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'Linux is an open-source operating system.',
        statementAr: 'نظام Linux هو نظام تشغيل مفتوح المصدر (Open-source).',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — Linux is an open-source OS.',
        explanationAr: 'صح (True) — Linux نظام تشغيل مفتوح المصدر.',
      },
      {
        id: 'd_tf_3',
        kind: 'tf',
        label: 'T/F 3',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'An integrated GPU is enough for basic C++.',
        statementAr: 'كارت الشاشة المدمج (Integrated GPU) كافٍ للبرمجة الأساسية بلغة C++.',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — basic C++ compilation and console programs do not require a discrete GPU.',
        explanationAr: 'صح (True) — البرمجة الأساسية بـ C++ لا تحتاج كارت شاشة منفصلًا.',
      },
      {
        id: 'd_tf_4',
        kind: 'tf',
        label: 'T/F 4',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'VS Code is a hardware part.',
        statementAr: 'برنامج VS Code يُعتبر جزءًا من الهاردوير (Hardware).',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — VS Code is a code editor (IDE), which is software.',
        explanationAr: 'خطأ (False) — VS Code هو محرر أكواد (IDE) أي أنه Software وليس Hardware.',
      },
      {
        id: 'd_tf_5',
        kind: 'tf',
        label: 'T/F 5',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'An algorithm must be finite (it must end).',
        statementAr: 'يجب أن تكون الخوارزمية منتهية (Finite — لا بد أن تنتهي).',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — every valid algorithm must terminate after a finite number of steps.',
        explanationAr: 'صح (True) — الخوارزمية الصحيحة لا بد أن تتوقف بعد عدد محدد من الخطوات.',
      },
      {
        id: 'd_tf_6',
        kind: 'tf',
        label: 'T/F 6',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'RAM is permanent storage.',
        statementAr: 'الـ RAM هي وحدة تخزين دائمة.',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — RAM is temporary (volatile) memory.',
        explanationAr: 'خطأ (False) — الـ RAM ذاكرة مؤقتة متطايرة وليست تخزينًا دائمًا.',
      },
      {
        id: 'd_tf_7',
        kind: 'tf',
        label: 'T/F 7',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'A flowchart can be used to draw an algorithm.',
        statementAr: 'يمكن استخدام خريطة التدفق (Flowchart) لرسم الخوارزمية.',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — flowcharts graphically represent algorithm steps and decisions.',
        explanationAr: 'صح (True) — خريطة التدفق هي تمثيل رسومي لخطوات وقرارات الخوارزمية.',
      },

      // Complete the Following (5 items)
      {
        id: 'd_fill_1',
        kind: 'fill',
        label: 'Fill 1',
        subGroupEn: 'Complete the Following',
        subGroupAr: 'أكمل الفراغ (Complete the Following)',
        promptEn: 'CPU speed is measured in _______________ .',
        promptAr: 'تُقاس سرعة المعالج (CPU speed) بوحدة _______________ .',
        acceptedAnswers: ['ghz', 'hz', 'gigahertz', 'hertz', 'جيجا هرتز', 'جيجاهرتز', 'هرتز'],
        modelAnswer: 'GHz',
        points: 1,
        explanationEn: 'CPU clock speed is measured in GHz (Gigahertz).',
        explanationAr: 'سرعة المعالج تُقاس بالـ GHz (الجيجا هرتز).',
      },
      {
        id: 'd_fill_2',
        kind: 'fill',
        label: 'Fill 2',
        subGroupEn: 'Complete the Following',
        subGroupAr: 'أكمل الفراغ (Complete the Following)',
        promptEn: 'The _______________ stores files permanently.',
        promptAr: 'يقوم الـ _______________ بتخزين الملفات بشكل دائم.',
        acceptedAnswers: ['ssd', 'hdd', 'hard drive', 'hard disk', 'storage', 'secondary storage', 'القرص الصلب'],
        modelAnswer: 'SSD',
        points: 1,
        explanationEn: 'The SSD (or HDD / secondary storage) stores files permanently.',
        explanationAr: 'الـ SSD (أو HDD) يخزّن الملفات بشكل دائم.',
      },
      {
        id: 'd_fill_3',
        kind: 'fill',
        label: 'Fill 3',
        subGroupEn: 'Complete the Following',
        subGroupAr: 'أكمل الفراغ (Complete the Following)',
        promptEn: 'An algorithm is a list of _______________ to solve a problem.',
        promptAr: 'الخوارزمية (Algorithm) هي قائمة من _______________ لحل مشكلة ما.',
        acceptedAnswers: ['steps', 'instructions', 'finite steps', 'step', 'خطوات', 'تعليمات'],
        modelAnswer: 'steps',
        points: 1,
        explanationEn: 'An algorithm is a finite list of steps (or instructions) to solve a problem.',
        explanationAr: 'الخوارزمية هي مجموعة خطوات (steps) محددة لحل مشكلة.',
      },
      {
        id: 'd_fill_4',
        kind: 'fill',
        label: 'Fill 4',
        subGroupEn: 'Complete the Following',
        subGroupAr: 'أكمل الفراغ (Complete the Following)',
        promptEn: 'VS Code is a code _______________ (IDE).',
        promptAr: 'برنامج VS Code هو _______________ أكواد (IDE).',
        acceptedAnswers: ['editor', 'code editor', 'محرر', 'محرر اكواد', 'محرر أكواد'],
        modelAnswer: 'editor',
        points: 1,
        explanationEn: 'VS Code is a code editor (IDE).',
        explanationAr: 'VS Code هو محرر أكواد (code editor).',
      },
      {
        id: 'd_fill_5',
        kind: 'fill',
        label: 'Fill 5',
        subGroupEn: 'Complete the Following',
        subGroupAr: 'أكمل الفراغ (Complete the Following)',
        promptEn: 'Numbers are stored in the computer as _______________ .',
        promptAr: 'تُخزّن الأرقام داخل الحاسب على هيئة _______________ .',
        acceptedAnswers: [
          'binary',
          'binary (0s and 1s)',
          '0s and 1s',
          '0 and 1',
          '0s & 1s',
          'bits',
          'ثنائي',
          'النظام الثنائي',
          'أصفار وآحاد',
        ],
        modelAnswer: 'binary (0s and 1s)',
        points: 1,
        explanationEn: 'Numbers are stored in binary (0s and 1s).',
        explanationAr: 'الأرقام تُخزّن بالنظام الثنائي: binary (0s and 1s).',
      },
    ],
  },

  // =========================================================================
  // SECTION E: LOGIC GATES & CIRCUITS (7 gates × 1pt + 3 circuits × 4pt = 19 pts)
  // =========================================================================
  {
    id: 'sec_e',
    code: 'Section E',
    titleEn: 'Section E: Logic Gates & Circuits',
    titleAr: 'القسم E: البوابات والدوائر المنطقية',
    subtitleEn: '7 Gate Symbols + 3 Circuits with Full Truth Tables (19 pts)',
    subtitleAr: '7 رموز بوابات + 3 دوائر منطقية مع جداول الحقيقة كاملة (19 درجة)',
    instructionsEn:
      'Notation: A·B = AND, A + B = OR, A′ = NOT, A ⊕ B = XOR. Identify each gate symbol, then derive X1, X2, Y and fill all 8 rows of each Truth Table.',
    instructionsAr:
      'الرموز: A·B = AND، و A + B = OR، و A′ = NOT، و A ⊕ B = XOR. حدّد اسم ومعادلة كل بوابة، ثم استنتج X1 و X2 و Y وأكمل جدول الحقيقة لكل دائرة.',
    items: [
      ...[
        ['e1a', '1(a)', 'XOR', 'A ⊕ B', 'XOR gate outputs 1 when inputs differ: Y = A ⊕ B.'],
        ['e1b', '1(b)', 'NAND', "(A·B)′", 'NAND is AND followed by a bubble (NOT): Y = (A·B)′.'],
        ['e1c', '1(c)', 'OR', 'A + B', 'OR gate has a curved input side: Y = A + B.'],
        ['e1d', '1(d)', 'NOT', "A′", 'NOT gate (inverter) is a triangle with an output bubble: Y = A′.'],
        ['e1e', '1(e)', 'XNOR', "(A ⊕ B)′", 'XNOR is XOR with an output bubble: Y = (A ⊕ B)′.'],
        ['e1f', '1(f)', 'AND', 'A·B', 'AND gate has a flat input side and D-shaped body: Y = A·B.'],
        ['e1g', '1(g)', 'NOR', "(A + B)′", 'NOR is OR with an output bubble: Y = (A + B)′.'],
      ].map(
        ([id, label, gateKey, expectedExpr, exp]): GateIdRevisionItem => ({
          id,
          kind: 'gate-id',
          label,
          subGroupEn: '1. Gate Symbols, Names & Boolean Expressions',
          subGroupAr: '1. تحديد اسم ومعادلة كل بوابة منطقية',
          gateKey: gateKey as LogicGateKey,
          expectedName: gateKey as LogicGateKey,
          expectedExpr,
          points: 1,
          explanationEn: exp,
          explanationAr: exp,
        })
      ),

      // Circuit 2(a)
      {
        id: 'e2a',
        kind: 'circuit',
        label: '2(a)',
        subGroupEn: '2. Circuit to Boolean Expression & Truth Table',
        subGroupAr: '2. استنتاج المعادلة وإكمال جدول الحقيقة لكل دائرة',
        circuitId: 'a',
        x1Options: ['A + B', 'A·B', 'A ⊕ B', "(A + B)′"],
        x2Options: ["(B·C)′", 'B·C', '(B + C)′', "C′"],
        yOptions: [
          "(A + B)·(B·C)′",
          "(A + B) + (B·C)′",
          '(A·B)·(B + C)',
          "((A + B)·(B·C))′",
        ],
        expectedX1: 'A + B',
        expectedX2: "(B·C)′",
        expectedY: "(A + B)·(B·C)′",
        truthTable: [
          { a: 0, b: 0, c: 0, x1: 0, x2: 1, y: 0 },
          { a: 0, b: 0, c: 1, x1: 0, x2: 1, y: 0 },
          { a: 0, b: 1, c: 0, x1: 1, x2: 1, y: 1 },
          { a: 0, b: 1, c: 1, x1: 1, x2: 0, y: 0 },
          { a: 1, b: 0, c: 0, x1: 1, x2: 1, y: 1 },
          { a: 1, b: 0, c: 1, x1: 1, x2: 1, y: 1 },
          { a: 1, b: 1, c: 0, x1: 1, x2: 1, y: 1 },
          { a: 1, b: 1, c: 1, x1: 1, x2: 0, y: 0 },
        ],
        points: 4,
        explanationEn: 'X1 = A + B (OR), X2 = (B·C)′ (NAND), and AND combines them: Y = X1·X2 = (A + B)·(B·C)′.',
        explanationAr: 'X1 = A + B (بوابة OR)، و X2 = (B·C)′ (بوابة NAND)، وبوابة AND تدمجهما: Y = (A + B)·(B·C)′.',
      },

      // Circuit 2(b)
      {
        id: 'e2b',
        kind: 'circuit',
        label: '2(b)',
        subGroupEn: '2. Circuit to Boolean Expression & Truth Table',
        subGroupAr: '2. استنتاج المعادلة وإكمال جدول الحقيقة لكل دائرة',
        circuitId: 'b',
        x1Options: ['A ⊕ B', 'A + B', 'A·B', "(A ⊕ B)′"],
        x2Options: ["C′", 'B + C', '(B·C)′', 'C'],
        yOptions: [
          "(A ⊕ B) + C′",
          "(A ⊕ B)·C′",
          "(A + B) + C′",
          "((A ⊕ B) + C)′",
        ],
        expectedX1: 'A ⊕ B',
        expectedX2: "C′",
        expectedY: "(A ⊕ B) + C′",
        truthTable: [
          { a: 0, b: 0, c: 0, x1: 0, x2: 1, y: 1 },
          { a: 0, b: 0, c: 1, x1: 0, x2: 0, y: 0 },
          { a: 0, b: 1, c: 0, x1: 1, x2: 1, y: 1 },
          { a: 0, b: 1, c: 1, x1: 1, x2: 0, y: 1 },
          { a: 1, b: 0, c: 0, x1: 1, x2: 1, y: 1 },
          { a: 1, b: 0, c: 1, x1: 1, x2: 0, y: 1 },
          { a: 1, b: 1, c: 0, x1: 0, x2: 1, y: 1 },
          { a: 1, b: 1, c: 1, x1: 0, x2: 0, y: 0 },
        ],
        points: 4,
        explanationEn: "X1 = A ⊕ B (XOR), X2 = C′ (NOT), and OR combines them: Y = X1 + X2 = (A ⊕ B) + C′.",
        explanationAr: 'X1 = A ⊕ B (بوابة XOR)، و X2 = C′ (بوابة NOT)، وبوابة OR تجمعهما: Y = (A ⊕ B) + C′.',
      },

      // Circuit 2(c)
      {
        id: 'e2c',
        kind: 'circuit',
        label: '2(c)',
        subGroupEn: '2. Circuit to Boolean Expression & Truth Table',
        subGroupAr: '2. استنتاج المعادلة وإكمال جدول الحقيقة لكل دائرة',
        circuitId: 'c',
        x1Options: ['A·B', 'A + B', 'A ⊕ B', "(A·B)′"],
        x2Options: ['X1 ⊕ C', 'X1 + C', 'X1·C', "(X1 ⊕ C)′"],
        yOptions: [
          "((A·B) ⊕ C)′",
          '(A·B) ⊕ C',
          "((A + B) ⊕ C)′",
          "(A·B)·C′",
        ],
        expectedX1: 'A·B',
        expectedX2: 'X1 ⊕ C',
        expectedY: "((A·B) ⊕ C)′",
        truthTable: [
          { a: 0, b: 0, c: 0, x1: 0, x2: 0, y: 1 },
          { a: 0, b: 0, c: 1, x1: 0, x2: 1, y: 0 },
          { a: 0, b: 1, c: 0, x1: 0, x2: 0, y: 1 },
          { a: 0, b: 1, c: 1, x1: 0, x2: 1, y: 0 },
          { a: 1, b: 0, c: 0, x1: 0, x2: 0, y: 1 },
          { a: 1, b: 0, c: 1, x1: 0, x2: 1, y: 0 },
          { a: 1, b: 1, c: 0, x1: 1, x2: 1, y: 0 },
          { a: 1, b: 1, c: 1, x1: 1, x2: 0, y: 1 },
        ],
        points: 4,
        explanationEn: "X1 = A·B (AND), X2 = X1 ⊕ C (XOR), and NOT inverts X2: Y = X2′ = ((A·B) ⊕ C)′.",
        explanationAr: 'X1 = A·B (بوابة AND)، و X2 = X1 ⊕ C (بوابة XOR)، وبوابة NOT تعكسها: Y = ((A·B) ⊕ C)′.',
      },
    ],
  },

  // =========================================================================
  // SECTION F: PROGRAMMING LANGUAGES & PROBLEM SOLVING (13 items × 1 pt = 13 pts)
  // =========================================================================
  {
    id: 'sec_f',
    code: 'Section F',
    titleEn: 'Section F: Programming Languages & Problem Solving',
    titleAr: 'القسم F: لغات البرمجة وحل المشكلات',
    subtitleEn: '7 MCQ · 6 True/False (13 items)',
    subtitleAr: '7 اختياري · 6 صح وخطأ (13 سؤالًا)',
    instructionsEn: 'Answer the multiple choice and True/False questions on C++ compilation phases and languages.',
    instructionsAr: 'أجب عن أسئلة الاختياري وصح/خطأ حول لغات البرمجة ومراحل ترجمة C++.',
    items: [
      {
        id: 'f_mcq_1',
        kind: 'mcq',
        label: 'MCQ 1',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'The language made only of 0s and 1s is:',
        questionAr: 'اللغة المكوّنة من أصفار وآحاد (0s and 1s) فقط هي:',
        optionsEn: ['Assembly', 'Machine language', 'C++'],
        optionsAr: ['Assembly (التجميع)', 'Machine language (لغة الآلة)', 'C++'],
        correctIndex: 1,
        points: 1,
        explanationEn: 'Machine language consists exclusively of binary 0s and 1s understood directly by the CPU.',
        explanationAr: 'لغة الآلة (Machine language) تتكوّن فقط من 0 و 1 ويفهمها المعالج مباشرة.',
      },
      {
        id: 'f_mcq_2',
        kind: 'mcq',
        label: 'MCQ 2',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'Which language uses mnemonics such as MOV and ADD?',
        questionAr: 'أي لغة تستخدم اختصارات رمزية (Mnemonics) مثل `MOV` و `ADD`؟',
        optionsEn: ['Machine language', 'Assembly', 'A high-level language'],
        optionsAr: ['لغة الآلة (Machine language)', 'لغة التجميع (Assembly)', 'لغة عالية المستوى (High-level)'],
        correctIndex: 1,
        points: 1,
        explanationEn: 'Assembly language replaces raw binary opcodes with readable mnemonics like MOV and ADD.',
        explanationAr: 'لغة التجميع (Assembly) تستخدم اختصارات مقروءة مثل `MOV` و `ADD`.',
      },
      {
        id: 'f_mcq_3',
        kind: 'mcq',
        label: 'MCQ 3',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'A compiler translates:',
        questionAr: 'المترجم (Compiler) يقوم بترجمة:',
        optionsEn: [
          'machine code into C++',
          'a high-level program into machine language',
          'a file into a picture',
        ],
        optionsAr: [
          'كود الآلة إلى C++',
          'برنامج بلغة عالية المستوى إلى لغة الآلة (High-level → Machine language)',
          'ملف إلى صورة',
        ],
        correctIndex: 1,
        points: 1,
        explanationEn: 'A compiler translates high-level source code (like C++) into machine language/object code.',
        explanationAr: 'المترجم يحوّل الكود عالي المستوى (مثل C++) إلى لغة الآلة.',
      },
      {
        id: 'f_mcq_4',
        kind: 'mcq',
        label: 'MCQ 4',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'Lines that start with `#include` are handled by the:',
        questionAr: 'الأسطر التي تبدأ بـ `#include` يتعامل معها:',
        optionsEn: ['preprocessor', 'loader', 'CPU'],
        optionsAr: ['المعالج المسبق (preprocessor)', 'المحمّل (loader)', 'المعالج (CPU)'],
        correctIndex: 0,
        points: 1,
        explanationEn: 'The C++ preprocessor processes all `#` directives (such as `#include`) before compilation.',
        explanationAr: 'المعالج المسبق (Preprocessor) يعالج جميع التوجيهات التي تبدأ بـ `#` قبل الترجمة.',
      },
      {
        id: 'f_mcq_6',
        kind: 'mcq',
        label: 'MCQ 6',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'The linker:',
        questionAr: 'الرابط (Linker) يقوم بـ:',
        optionsEn: [
          'checks the spelling',
          'combines object code with library code',
          'draws the flowchart',
        ],
        optionsAr: [
          'مراجعة الإملاء',
          'دمج كود الكائن (Object code) مع كود المكتبات (Library code)',
          'رسم خريطة التدفق',
        ],
        correctIndex: 1,
        points: 1,
        explanationEn: 'The linker links compiled object files with standard/external library code to create an executable.',
        explanationAr: 'الـ Linker يدمج ملفات الـ Object Code مع المكتبات لإنتاج الملف التنفيذي.',
      },
      {
        id: 'f_mcq_7',
        kind: 'mcq',
        label: 'MCQ 7',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'Which is the correct order of the steps?',
        questionAr: 'ما هو الترتيب الصحيح لمراحل بناء وتشغيل برنامج C++؟',
        optionsEn: [
          'Compile, Edit, Run',
          'Edit, Compile, Link, Load, Run',
          'Run, Edit, Compile',
        ],
        optionsAr: [
          'Compile, Edit, Run',
          'Edit, Compile, Link, Load, Run',
          'Run, Edit, Compile',
        ],
        correctIndex: 1,
        points: 1,
        explanationEn: 'Standard C++ pipeline: Edit → Preprocess → Compile → Link → Load → Execute (Run).',
        explanationAr: 'الترتيب الصحيح: كتابة (Edit) ← ترجمة (Compile) ← ربط (Link) ← تحميل (Load) ← تشغيل (Run).',
      },
      {
        id: 'f_mcq_8',
        kind: 'mcq',
        label: 'MCQ 8',
        subGroupEn: 'Multiple Choice',
        subGroupAr: 'الاختيار من متعدد (Multiple Choice)',
        questionEn: 'Which header provides `cin` and `cout`?',
        questionAr: 'أي مكتبة (Header) توفّر `cin` و `cout`؟',
        optionsEn: ['<iostream>', '<math>', '<string>'],
        optionsAr: ['`<iostream>`', '`<math>`', '`<string>`'],
        correctIndex: 0,
        points: 1,
        explanationEn: '`<iostream>` defines standard input/output streams `cin`, `cout`, and `endl`.',
        explanationAr: 'مكتبة `<iostream>` هي المسؤولة عن `cin` و `cout` و `endl`.',
      },

      // True or False (6 items)
      {
        id: 'f_tf_1',
        kind: 'tf',
        label: 'T/F 1',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'C++ is case sensitive.',
        statementAr: 'لغة C++ حساسة لحالة الأحرف (Case sensitive).',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — `cout` and `Cout` are treated as different identifiers in C++.',
        explanationAr: 'صح (True) — فمثلًا `cout` تختلف تمامًا عن `Cout`.',
      },
      {
        id: 'f_tf_2',
        kind: 'tf',
        label: 'T/F 2',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'Every C++ statement such as `cout` ends with a semicolon.',
        statementAr: 'كل جملة في C++ مثل `cout` تنتهي بفاصلة منقوطة `;`.',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — C++ statements are terminated with a semicolon `;`.',
        explanationAr: 'صح (True) — جمل الـ C++ تنتهي بالفاصلة المنقوطة `;`.',
      },
      {
        id: 'f_tf_3',
        kind: 'tf',
        label: 'T/F 3',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'The start and end symbols of a flowchart are ovals.',
        statementAr: 'رمزا البداية والنهاية في خريطة التدفق (Flowchart) يكونان على شكل بيضاوي (Oval).',
        correctIndex: 0,
        points: 1,
        explanationEn: 'True — Ovals (terminators) represent Start and End.',
        explanationAr: 'صح (True) — الشكل البيضاوي يُستخدم للبداية والنهاية.',
      },
      {
        id: 'f_tf_4',
        kind: 'tf',
        label: 'T/F 4',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'A decision diamond can have only one outgoing arrow.',
        statementAr: 'يمكن لشكل القرار (Diamond) أن يخرج منه سهم واحد فقط.',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — a decision diamond has two outgoing arrows (Yes / True and No / False).',
        explanationAr: 'خطأ (False) — يخرج منه سهمان (Yes و No).',
      },
      {
        id: 'f_tf_5',
        kind: 'tf',
        label: 'T/F 5',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'A program with no compile errors always gives correct results.',
        statementAr: 'البرنامج الخالي من أخطاء الترجمة (Compile errors) يعطي دائمًا نتائج صحيحة.',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — a program can compile cleanly and still have logic errors or runtime errors.',
        explanationAr: 'خطأ (False) — قد يحتوي البرنامج على أخطاء منطقية (Logic errors) رغم خلوه من أخطاء الترجمة.',
      },
      {
        id: 'f_tf_6',
        kind: 'tf',
        label: 'T/F 6',
        subGroupEn: 'True or False',
        subGroupAr: 'صح أم خطأ (True or False)',
        statementEn: 'Assembly is a high-level language.',
        statementAr: 'لغة الـ Assembly هي لغة برمجة عالية المستوى (High-level).',
        correctIndex: 1,
        points: 1,
        explanationEn: 'False — Assembly is a low-level language close to machine hardware.',
        explanationAr: 'خطأ (False) — Assembly هي لغة منخفضة المستوى (Low-level language).',
      },
    ],
  },

  // =========================================================================
  // SECTION G: READ THE CODE AND WRITE WHAT IT PRINTS (2 items × 2 pts = 4 pts)
  // =========================================================================
  {
    id: 'sec_g',
    code: 'Section G',
    titleEn: 'Section G: Read the Code & Predict Output',
    titleAr: 'القسم G: اقرأ الكود وتوقّع المخرجات',
    subtitleEn: 'Code Output Tracing (2 items · 4 pts)',
    subtitleAr: 'تتبّع الكود وكتابة الـ Output (مسألتان · 4 درجات)',
    instructionsEn: 'Trace each C++ snippet carefully and type its exact printed output.',
    instructionsAr: 'تتبّع كل كود C++ بعناية واكتب ما سيطبعه البرنامج بالضبط.',
    items: [
      {
        id: 'g1',
        kind: 'output-trace',
        label: 'G.1',
        questionEn: 'What does this program print?',
        questionAr: 'ماذا يطبع هذا الكود؟',
        code: `int a = 3, b = 4;\ncout << a + b * 2;`,
        expected: '11',
        points: 2,
        explanationEn: 'Multiplication `*` has higher precedence than `+`: `b * 2 = 8`, then `3 + 8 = 11`.',
        explanationAr: 'الضرب `*` له أولوية أعلى من الجمع `+`: أولًا `4 * 2 = 8` ثم `3 + 8 = 11`.',
      },
      {
        id: 'g2',
        kind: 'output-trace',
        label: 'G.2',
        questionEn: 'What does this program print?',
        questionAr: 'ماذا يطبع هذا الكود؟',
        code: `int x = 10;\nif (x % 2 == 0) cout << "even";\nelse cout << "odd";`,
        expected: 'even',
        points: 2,
        explanationEn: '`10 % 2 == 0` is true, so it prints `even`.',
        explanationAr: 'باقي قسمة `10 % 2` يساوي `0` فالشرط صحيح، إذن يطبع `even`.',
      },
    ],
  },

  // =========================================================================
  // SECTION H (PART 1): FLOWCHARTS (3 items × 3 pts = 9 pts)
  // =========================================================================
  {
    id: 'sec_h1',
    code: 'Section H1',
    titleEn: 'Section H (Part 1): Algorithms & Flowcharts',
    titleAr: 'القسم H (الجزء 1): الخوارزميات وخرائط التدفق',
    subtitleEn: 'Symbol Mapping & Logic Design (3 items · 9 pts)',
    subtitleAr: 'اختيار رموز الـ Flowchart والمنطق الصحيح (3 مسائل · 9 درجات)',
    instructionsEn:
      'For each problem, select the correct standard Flowchart Symbol for each stage and pick the exact formula/decision condition. You may also draft the full algorithm steps.',
    instructionsAr:
      'لكل مسألة، اختر رمز الـ Flowchart القياسي المناسب لكل خطوة وحدّد المعادلة أو الشرط الصحيح (ويمكنك كتابة خطوات الخوارزمية في خانة المسودة).',
    items: [
      {
        id: 'h1_rect',
        kind: 'flowchart',
        label: 'H1.1',
        diagramId: 'rect',
        titleEn: '1. Rectangle (Perimeter & Area)',
        titleAr: '1. المستطيل (المحيط والمساحة)',
        promptEn: 'Read the length and width of a rectangle. Calculate and print its perimeter and its area.',
        promptAr: 'اقرأ طول وعرض المستطيل، ثم احسب واطبع محيطه ومساحته.',
        stages: [
          { stepEn: 'Start / End', stepAr: 'البداية والنهاية (Start / End)', expectedSymbol: 'oval' },
          { stepEn: 'Read length, width', stepAr: 'قراءة الطول والعرض (Read length, width)', expectedSymbol: 'parallelogram' },
          { stepEn: 'Compute perimeter & area', stepAr: 'حساب المحيط والمساحة (Process)', expectedSymbol: 'rectangle' },
          { stepEn: 'Print perimeter and area', stepAr: 'طباعة المحيط والمساحة (Print)', expectedSymbol: 'parallelogram' },
        ],
        formulaPromptEn: 'Which process formulas are correct?',
        formulaPromptAr: 'أي معادلتين صحيحتان للمحيط والمساحة؟',
        formulaOptionsEn: [
          'perimeter = 2 × (length + width), area = length × width',
          'perimeter = length × width, area = 2 × (length + width)',
          'perimeter = length + width, area = 2 × length × width',
        ],
        formulaOptionsAr: [
          'perimeter = 2 × (length + width) ، و area = length × width',
          'perimeter = length × width ، و area = 2 × (length + width)',
          'perimeter = length + width ، و area = 2 × length × width',
        ],
        correctFormulaIdx: 0,
        algorithmStepsEn: [
          '1. Start',
          '2. Read length, width',
          '3. perimeter = 2 × (length + width)',
          '4. area = length × width',
          '5. Print perimeter and area',
          '6. End',
        ],
        algorithmStepsAr: [
          '1. Start (البداية)',
          '2. Read length, width (قراءة الطول والعرض)',
          '3. perimeter = 2 × (length + width)',
          '4. area = length × width',
          '5. Print perimeter and area (طباعة المحيط والمساحة)',
          '6. End (النهاية)',
        ],
        points: 3,
        explanationEn: 'Oval (Start) → Parallelogram (Read) → Rectangle (perimeter & area) → Parallelogram (Print) → Oval (End).',
        explanationAr: 'بيضاوي (بداية) ← متوازي أضلاع (قراءة) ← مستطيل (حساب) ← متوازي أضلاع (طباعة) ← بيضاوي (نهاية).',
      },
      {
        id: 'h1_max2',
        kind: 'flowchart',
        label: 'H1.2',
        diagramId: 'max2',
        titleEn: '2. Larger of Two Numbers',
        titleAr: '2. إيجاد الأكبر بين عددين',
        promptEn: 'Read two numbers `x` and `y`, and print the larger one.',
        promptAr: 'اقرأ عددين `x` و `y` واطبع العدد الأكبر منهما.',
        stages: [
          { stepEn: 'Start / End', stepAr: 'البداية والنهاية (Start / End)', expectedSymbol: 'oval' },
          { stepEn: 'Read x, y', stepAr: 'قراءة x, y (Input)', expectedSymbol: 'parallelogram' },
          { stepEn: 'Check: Is x > y?', stepAr: 'فحص الشرط: هل x > y؟ (Decision)', expectedSymbol: 'diamond' },
          { stepEn: 'Print x (Yes) / Print y (No)', stepAr: 'طباعة x أو طباعة y (Output)', expectedSymbol: 'parallelogram' },
        ],
        formulaPromptEn: 'Which decision condition and branches are correct?',
        formulaPromptAr: 'ما الشرط الصحيح داخل المعين والتفرعان؟',
        formulaOptionsEn: [
          'Is x > y? → Yes: print x | No: print y',
          'Is x > y? → Yes: print y | No: print x',
          'Is x + y > 0? → Yes: print x | No: print y',
        ],
        formulaOptionsAr: [
          'هل `x > y`؟ ← نعم: اطبع `x` | لا: اطبع `y`',
          'هل `x > y`؟ ← نعم: اطبع `y` | لا: اطبع `x`',
          'هل `x + y > 0`؟ ← نعم: اطبع `x` | لا: اطبع `y`',
        ],
        correctFormulaIdx: 0,
        algorithmStepsEn: [
          '1. Start',
          '2. Read x, y',
          '3. Is x > y?',
          '4. Yes: print x',
          '5. No: print y',
          '6. End',
        ],
        algorithmStepsAr: [
          '1. Start (البداية)',
          '2. Read x, y (قراءة العددين)',
          '3. Is x > y? (هل x > y؟)',
          '4. Yes: print x (نعم: اطبع x)',
          '5. No: print y (لا: اطبع y)',
          '6. End (النهاية)',
        ],
        points: 3,
        explanationEn: 'Oval Start → Parallelogram (Read x, y) → Diamond (x > y?) → Yes: Print x / No: Print y → Oval End.',
        explanationAr: 'بيضاوي (بداية) ← متوازي أضلاع (قراءة) ← معيّن (x > y?) ← فرعان (طباعة x / طباعة y) ← بيضاوي (نهاية).',
      },
      {
        id: 'h1_evenodd',
        kind: 'flowchart',
        label: 'H1.3',
        diagramId: 'evenodd',
        titleEn: '3. Even or Odd',
        titleAr: '3. زوجي أم فردي (Even or Odd)',
        promptEn: 'Read an integer `n` and print `EVEN` or `ODD`.',
        promptAr: 'اقرأ عددًا صحيحًا `n` واطبع `EVEN` أو `ODD`.',
        stages: [
          { stepEn: 'Start / End', stepAr: 'البداية والنهاية (Start / End)', expectedSymbol: 'oval' },
          { stepEn: 'Read n', stepAr: 'قراءة العدد n (Input)', expectedSymbol: 'parallelogram' },
          { stepEn: 'Check: Is n % 2 == 0?', stepAr: 'فحص الشرط: هل n % 2 == 0؟ (Decision)', expectedSymbol: 'diamond' },
          { stepEn: 'Print EVEN / Print ODD', stepAr: 'طباعة EVEN أو ODD (Output)', expectedSymbol: 'parallelogram' },
        ],
        formulaPromptEn: 'Which decision condition correctly tests even vs odd?',
        formulaPromptAr: 'ما هو الشرط الصحيح لاختبار العدد الزوجي؟',
        formulaOptionsEn: [
          'Is n % 2 == 0? → Yes: print EVEN | No: print ODD',
          'Is n / 2 == 0? → Yes: print EVEN | No: print ODD',
          'Is n % 2 == 1? → Yes: print EVEN | No: print ODD',
        ],
        formulaOptionsAr: [
          'هل `n % 2 == 0`؟ ← نعم: اطبع `EVEN` | لا: اطبع `ODD`',
          'هل `n / 2 == 0`؟ ← نعم: اطبع `EVEN` | لا: اطبع `ODD`',
          'هل `n % 2 == 1`؟ ← نعم: اطبع `EVEN` | لا: اطبع `ODD`',
        ],
        correctFormulaIdx: 0,
        algorithmStepsEn: [
          '1. Start',
          '2. Read n',
          '3. Is n % 2 == 0?',
          '4. Yes: print EVEN',
          '5. No: print ODD',
          '6. End',
        ],
        algorithmStepsAr: [
          '1. Start (البداية)',
          '2. Read n (قراءة n)',
          '3. Is n % 2 == 0? (هل باقي القسمة على 2 يساوي 0؟)',
          '4. Yes: print EVEN (نعم: اطبع EVEN)',
          '5. No: print ODD (لا: اطبع ODD)',
          '6. End (النهاية)',
        ],
        points: 3,
        explanationEn: 'Oval Start → Parallelogram (Read n) → Diamond (n % 2 == 0?) → Yes: Print EVEN / No: Print ODD → Oval End.',
        explanationAr: 'بيضاوي (بداية) ← متوازي أضلاع (قراءة) ← معيّن (n % 2 == 0?) ← فرعان (EVEN / ODD) ← بيضاوي (نهاية).',
      },
    ],
  },

  // =========================================================================
  // SECTION H (PART 2): C++ PROGRAMS (6 items × 4 pts = 24 pts)
  // =========================================================================
  {
    id: 'sec_h2',
    code: 'Section H2',
    titleEn: 'Section H (Part 2): C++ Programs (Blank IDE)',
    titleAr: 'القسم H (الجزء 2): برامج C++ (تصحيح تلقائي بالكومبايلر)',
    subtitleEn: '6 Complete C++ Programs — Auto-Compiled & Graded (24 pts)',
    subtitleAr: '6 برامج C++ كاملة من الصفر — تُصحّح تلقائيًا بالكومبايلر (24 درجة)',
    instructionsEn:
      'Write each complete C++ program from scratch in its blank editor. You can test-run your code anytime to inspect output and syntax errors before submitting Section H2.',
    instructionsAr:
      'اكتب كل برنامج C++ كاملًا من الصفر في المحرر الفاضي الخاص به. يمكنك تشغيل الكود تجريبيًا في أي وقت لرؤية المخرجات وأخطاء الـ Syntax قبل تسليم السيكشن.',
    items: [
      {
        id: 'h2_1',
        kind: 'cpp-code',
        label: 'H.1',
        titleEn: '1. Sum of Two Numbers with a Function',
        titleAr: '1. مجموع عددين باستخدام دالة sum(a, b)',
        promptEn:
          'Write a complete C++ program that reads two integers and prints their sum. Use a function `sum(a, b)`.',
        promptAr:
          'اكتب برنامج C++ كامل يقرأ عددين صحيحين ويطبع مجموعهما باستخدام دالة `sum(a, b)`.',
        inputFormatEn: 'Two integers separated by space: `x y` (e.g. `7 8`).',
        inputFormatAr: 'عددان صحيحان مفصولان بمسافة: `x y` (مثال: `7 8`).',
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
          { pattern: '\\bsum\\s*\\(', labelEn: 'Define and call function `sum(a, b)`', labelAr: 'عرّف واستدعِ الدالة `sum(a, b)`' },
        ],
        solutionCode: `#include <iostream>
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
        points: 4,
        explanationEn: 'Define `int sum(int a, int b) { return a + b; }` and call `sum(x, y)` inside `main()`.',
        explanationAr: 'عرّف الدالة `int sum(int a, int b) { return a + b; }` ثم استدعها في `main()`.',
      },
      {
        id: 'h2_2',
        kind: 'cpp-code',
        label: 'H.2',
        titleEn: '2. Calculator (4 Functions + Division by Zero)',
        titleAr: '2. آلة حاسبة بـ 4 دوال وفحص القسمة على صفر',
        promptEn:
          'Write a calculator that reads two numbers and an operator (`num1 op num2`, with `+`, `-`, `*`, `/`) and prints the result. Use one function for each operation and print an error for division by zero.',
        promptAr:
          'اكتب آلة حاسبة تقرأ رقمين وعملية (`num1 op num2` حيث العملية `+`, `-`, `*`, `/`) وتطبع الناتج. استخدم دالة مستقلة لكل عملية واطبع رسالة خطأ عند القسمة على صفر.',
        inputFormatEn: 'Input order: `num1 op num2` (e.g. `10 + 5`). Optional `do-while (again == \'y\')` is also supported!',
        inputFormatAr: 'ترتيب المدخلات: `num1 op num2` (مثال: `10 + 5`). حلقة `do-while` اختيارية ومدعومة!',
        sampleStdin: '10 + 5 n',
        sampleStdout: '10 + 5 = 15',
        testCases: [
          { labelEn: '10 + 5 = 15', labelAr: '10 + 5 = 15', stdin: '10 + 5 n', expectedDisplay: '15', matchMode: 'tokens', expectedTokens: ['15'] },
          { labelEn: '10 - 3 = 7', labelAr: '10 - 3 = 7', stdin: '10 - 3 n', expectedDisplay: '7', matchMode: 'tokens', expectedTokens: ['7'] },
          { labelEn: '6 * 4 = 24', labelAr: '6 * 4 = 24', stdin: '6 * 4 n', expectedDisplay: '24', matchMode: 'tokens', expectedTokens: ['24'] },
          { labelEn: '10 / 2 = 5', labelAr: '10 / 2 = 5', stdin: '10 / 2 n', expectedDisplay: '5', matchMode: 'tokens', expectedTokens: ['5'] },
          { labelEn: '10 / 0 → Error', labelAr: '10 / 0 ← خطأ قسمة على صفر', stdin: '10 / 0 n', expectedDisplay: 'Error: cannot divide by zero', matchMode: 'regex', regex: 'zero|error|cannot|invalid' },
        ],
        requirePatterns: [
          { pattern: '\\badd\\s*\\(', labelEn: 'Use an `add` function', labelAr: 'استخدم دالة `add`' },
          { pattern: '\\bdivide\\s*\\(', labelEn: 'Use a `divide` function', labelAr: 'استخدم دالة `divide`' },
        ],
        solutionCode: `#include <iostream>
using namespace std;

double add(double a, double b)      { return a + b; }
double subtract(double a, double b) { return a - b; }
double multiply(double a, double b) { return a * b; }
double divide(double a, double b)   { return a / b; }

int main() {
    double num1, num2;
    char op;
    char again;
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
    return 0;
}`,
        points: 4,
        explanationEn: 'Define `add`, `subtract`, `multiply`, `divide` and dispatch with `switch (op)` checking `num2 == 0` before dividing.',
        explanationAr: 'عرّف الدوال الأربعة واستخدم `switch (op)` مع فحص `num2 == 0` قبل القسمة.',
      },
      {
        id: 'h2_3',
        kind: 'cpp-code',
        label: 'H.3',
        titleEn: '3. Rectangle (Perimeter & Area)',
        titleAr: '3. محيط ومساحة المستطيل',
        promptEn:
          'Write a program that reads the `length` and `width` of a rectangle and prints its perimeter and area.',
        promptAr:
          'اكتب برنامجًا يقرأ طول وعرض المستطيل ويطبع محيطه ومساحته.',
        inputFormatEn: 'Two numbers: `length width` (e.g. `5 3`).',
        inputFormatAr: 'رقمان: `length width` (مثال: `5 3`).',
        sampleStdin: '5 3',
        sampleStdout: 'Perimeter = 16\nArea = 15',
        testCases: [
          { labelEn: '5 × 3 → P=16, A=15', labelAr: '5 × 3 ← المحيط 16، المساحة 15', stdin: '5 3', expectedDisplay: 'Perimeter = 16, Area = 15', matchMode: 'tokens', expectedTokens: ['16', '15'] },
          { labelEn: '4.5 × 2 → P=13, A=9', labelAr: '4.5 × 2 ← المحيط 13، المساحة 9', stdin: '4.5 2', expectedDisplay: 'Perimeter = 13, Area = 9', matchMode: 'tokens', expectedTokens: ['13', '9'] },
        ],
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    double length, width;
    cin >> length >> width;
    cout << "Perimeter = " << 2 * (length + width) << endl;
    cout << "Area = " << length * width << endl;
    return 0;
}`,
        points: 4,
        explanationEn: 'Perimeter = `2 * (length + width)` and Area = `length * width`.',
        explanationAr: 'المحيط يساوي `2 * (length + width)` والمساحة تساوي `length * width`.',
      },
      {
        id: 'h2_5',
        kind: 'cpp-code',
        label: 'H.5',
        titleEn: '5. Largest of Three Numbers',
        titleAr: '5. الأكبر بين ثلاثة أعداد',
        promptEn: 'Write a program that reads three numbers and prints the largest.',
        promptAr: 'اكتب برنامجًا يقرأ ثلاثة أعداد ويطبع أكبرها.',
        inputFormatEn: 'Three integers: `a b c` (e.g. `12 45 27`).',
        inputFormatAr: 'ثلاثة أعداد: `a b c` (مثال: `12 45 27`).',
        sampleStdin: '12 45 27',
        sampleStdout: 'Largest = 45',
        testCases: [
          { labelEn: '12 45 27 → 45', labelAr: '12 45 27 ← 45', stdin: '12 45 27', expectedDisplay: '45', matchMode: 'tokens', expectedTokens: ['45'] },
          { labelEn: '-5 -2 -9 → -2', labelAr: '-5 -2 -9 ← -2', stdin: '-5 -2 -9', expectedDisplay: '-2', matchMode: 'tokens', expectedTokens: ['-2'] },
          { labelEn: '8 8 3 → 8', labelAr: '8 8 3 ← 8', stdin: '8 8 3', expectedDisplay: '8', matchMode: 'tokens', expectedTokens: ['8'] },
        ],
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c, largest;
    cin >> a >> b >> c;
    largest = a;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
    cout << "Largest = " << largest << endl;
    return 0;
}`,
        points: 4,
        explanationEn: 'Start with `largest = a`, then update it if `b > largest` or `c > largest`.',
        explanationAr: 'اجعل `largest = a` ثم قارن مع `b` ومع `c` وحدّث القيمة عند الحاجة.',
      },
      {
        id: 'h2_6',
        kind: 'cpp-code',
        label: 'H.6',
        titleEn: '6. Electricity Bill',
        titleAr: '6. فاتورة الكهرباء',
        promptEn:
          'Read the number of `units` used. If it is more than `100`, the price per unit is `0.5`; otherwise it is `0.3`. Print the bill.',
        promptAr:
          'اقرأ عدد الوحدات `units`. إذا كانت أكثر من `100` يكون سعر الوحدة `0.5`، وإلا يكون `0.3`. اطبع قيمة الفاتورة.',
        inputFormatEn: 'One number: `units` (e.g. `150`).',
        inputFormatAr: 'رقم واحد: `units` (مثال: `150`).',
        sampleStdin: '150',
        sampleStdout: 'Bill = 75',
        testCases: [
          { labelEn: '150 units → 75', labelAr: '150 وحدة ← 75', stdin: '150', expectedDisplay: '75', matchMode: 'tokens', expectedTokens: ['75'] },
          { labelEn: '80 units → 24', labelAr: '80 وحدة ← 24', stdin: '80', expectedDisplay: '24', matchMode: 'tokens', expectedTokens: ['24'] },
          { labelEn: '100 units → 30', labelAr: '100 وحدة ← 30', stdin: '100', expectedDisplay: '30', matchMode: 'tokens', expectedTokens: ['30'] },
        ],
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    double units, price, bill;
    cin >> units;
    if (units > 100)
        price = 0.5;
    else
        price = 0.3;
    bill = units * price;
    cout << "Bill = " << bill << endl;
    return 0;
}`,
        points: 4,
        explanationEn: 'Use `if (units > 100) price = 0.5; else price = 0.3; bill = units * price;`.',
        explanationAr: 'استخدم `if (units > 100) price = 0.5; else price = 0.3;` ثم `bill = units * price`.',
      },
      {
        id: 'h2_7',
        kind: 'cpp-code',
        label: 'H.7',
        titleEn: '7. Ticket Price (if / else if)',
        titleAr: '7. سعر التذكرة (if / else if)',
        promptEn:
          'Read a person\'s `age` and print the ticket price: under `5` is `Free`, `5` to `17` is `30 EGP`, `18` to `59` is `50 EGP`, `60` or more is `20 EGP`. If the age is negative, print `Invalid age`.',
        promptAr:
          'اقرأ عمر الشخص `age` واطبع سعر التذكرة: أقل من `5` يكون `Free`، من `5` إلى `17` يكون `30 EGP`، من `18` إلى `59` يكون `50 EGP`، و `60` فأكثر يكون `20 EGP`. وإذا كان العمر سالبًا اطبع `Invalid age`.',
        inputFormatEn: 'One integer: `age` (e.g. `12`).',
        inputFormatAr: 'عدد صحيح واحد: `age` (مثال: `12`).',
        sampleStdin: '12',
        sampleStdout: 'Ticket: 30 EGP',
        testCases: [
          { labelEn: 'age = -3 → Invalid age', labelAr: 'العمر -3 ← Invalid age', stdin: '-3', expectedDisplay: 'Invalid age', matchMode: 'regex', regex: 'invalid' },
          { labelEn: 'age = 3 → Free', labelAr: 'العمر 3 ← Free', stdin: '3', expectedDisplay: 'Free', matchMode: 'regex', regex: 'free' },
          { labelEn: 'age = 12 → 30 EGP', labelAr: 'العمر 12 ← 30 EGP', stdin: '12', expectedDisplay: '30 EGP', matchMode: 'tokens', expectedTokens: ['30'], forbiddenTokens: ['50', '20', 'Free', 'Invalid'] },
          { labelEn: 'age = 35 → 50 EGP', labelAr: 'العمر 35 ← 50 EGP', stdin: '35', expectedDisplay: '50 EGP', matchMode: 'tokens', expectedTokens: ['50'], forbiddenTokens: ['30', '20', 'Free', 'Invalid'] },
          { labelEn: 'age = 65 → 20 EGP', labelAr: 'العمر 65 ← 20 EGP', stdin: '65', expectedDisplay: '20 EGP', matchMode: 'tokens', expectedTokens: ['20'], forbiddenTokens: ['30', '50', 'Free', 'Invalid'] },
        ],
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
        points: 4,
        explanationEn: 'Always check `if (age < 0)` first, followed by `else if (age < 5)`, `<= 17`, `<= 59`, and `else`.',
        explanationAr: 'افحص `age < 0` أولًا ثم `age < 5` ثم `<= 17` ثم `<= 59` وأخيرًا `else`.',
      },
    ],
  },
];

export const REVISION_EXAM_STATS = {
  sectionCount: REVISION_SHEET_SECTIONS.length,
  totalQuestions: REVISION_SHEET_SECTIONS.reduce((acc, s) => acc + s.items.length, 0),
  totalPoints: REVISION_SHEET_SECTIONS.reduce(
    (acc, s) => acc + s.items.reduce((a, it) => a + it.points, 0),
    0
  ),
};
