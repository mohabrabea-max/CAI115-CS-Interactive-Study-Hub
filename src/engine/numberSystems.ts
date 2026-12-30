// Pure TypeScript Number Systems & Binary Arithmetic Engine (100% Offline)
// Grounded in CAI115 Lecture 3, Conversion Recap, Lab 02, Lab 03, Revision Sheet & Midterm

export type Radix = 2 | 8 | 10 | 16;

export const BASE_LABELS: Record<Radix, { nameEn: string; nameAr: string; short: string; digits: string }> = {
  2: { nameEn: 'Binary', nameAr: 'الثنائي', short: 'BIN', digits: '0–1' },
  8: { nameEn: 'Octal', nameAr: 'الثماني', short: 'OCT', digits: '0–7' },
  10: { nameEn: 'Decimal', nameAr: 'العشري', short: 'DEC', digits: '0–9' },
  16: { nameEn: 'Hexadecimal', nameAr: 'السادس عشري', short: 'HEX', digits: '0–9, A–F' },
};

const DIGITS = '0123456789ABCDEF';

export function digitValue(ch: string): number {
  const idx = DIGITS.indexOf(ch.toUpperCase());
  return idx;
}

export function valueToDigit(val: number): string {
  return DIGITS[val] ?? '?';
}

export interface ValidationResult {
  valid: boolean;
  normalized: string;
  negative: boolean;
  intPart: string;
  fracPart: string;
  errorEn?: string;
  errorAr?: string;
  invalidChar?: string;
}

export function validateBaseInput(raw: string, base: Radix): ValidationResult {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/_/g, '').toUpperCase();
  if (!cleaned) {
    return {
      valid: false,
      normalized: '',
      negative: false,
      intPart: '',
      fracPart: '',
      errorEn: 'Please enter a number.',
      errorAr: 'من فضلك أدخل رقمًا.',
    };
  }
  let negative = false;
  let body = cleaned;
  if (body.startsWith('-')) {
    negative = true;
    body = body.slice(1);
  } else if (body.startsWith('+')) {
    body = body.slice(1);
  }
  if (!body || body === '.') {
    return {
      valid: false,
      normalized: cleaned,
      negative,
      intPart: '',
      fracPart: '',
      errorEn: 'No digits found.',
      errorAr: 'لا توجد أرقام صالحة.',
    };
  }
  const parts = body.split('.');
  if (parts.length > 2) {
    return {
      valid: false,
      normalized: cleaned,
      negative,
      intPart: '',
      fracPart: '',
      errorEn: 'Only one radix point (.) is allowed.',
      errorAr: 'مسموح بعلامة عشرية واحدة (.) فقط.',
    };
  }
  const intPart = parts[0] || '0';
  const fracPart = parts[1] ?? '';

  const checkStr = intPart + fracPart;
  for (const ch of checkStr) {
    const v = digitValue(ch);
    if (v < 0 || v >= base) {
      return {
        valid: false,
        normalized: cleaned,
        negative,
        intPart,
        fracPart,
        invalidChar: ch,
        errorEn: `Invalid digit '${ch}' for Base ${base} (${BASE_LABELS[base].nameEn}). Allowed digits: ${BASE_LABELS[base].digits}.`,
        errorAr: `الرقم '${ch}' غير مسموح به في النظام ${BASE_LABELS[base].nameAr} (الأساس ${base}). الأرقام المسموحة فقط: ${BASE_LABELS[base].digits}.`,
      };
    }
  }
  return {
    valid: true,
    normalized: (negative ? '-' : '') + intPart + (fracPart ? '.' + fracPart : ''),
    negative,
    intPart,
    fracPart,
  };
}

export interface DivisionRow {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
  digit: string;
}

export interface FractionMulRow {
  inputFrac: number;
  multiplier: number;
  product: number;
  intDigit: number;
  digit: string;
  remainingFrac: number;
}

export interface PowerTerm {
  digit: string;
  digitVal: number;
  exponent: number;
  placeValue: number;
  contribution: number;
}

export interface BitGroup {
  rawBits: string;
  paddedBits: string;
  padCountLeft: number;
  padCountRight: number;
  digit: string;
  isFraction: boolean;
}

export interface ConversionStage {
  kind: 'base-to-dec' | 'dec-to-base' | 'bin-to-group' | 'group-to-bin';
  titleEn: string;
  titleAr: string;
  fromBase: Radix;
  toBase: Radix;
  inputStr: string;
  outputStr: string;
  divisionRows?: DivisionRow[];
  fractionRows?: FractionMulRow[];
  fractionTruncated?: boolean;
  powerTerms?: PowerTerm[];
  groups?: BitGroup[];
  groupSize?: 3 | 4;
}

export interface ConversionResult {
  valid: boolean;
  errorEn?: string;
  errorAr?: string;
  fromBase: Radix;
  toBase: Radix;
  input: string;
  output: string;
  decimalValue?: number;
  stages: ConversionStage[];
}

function formatNumClean(n: number, maxDec = 10): string {
  if (!Number.isFinite(n)) return String(n);
  const rounded = Number(n.toFixed(maxDec));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

function trimLeadingZeros(s: string): string {
  const trimmed = s.replace(/^0+/, '');
  return trimmed === '' ? '0' : trimmed;
}

function trimTrailingZeros(s: string): string {
  return s.replace(/0+$/, '');
}

function buildBaseToDecStage(intPart: string, fracPart: string, fromBase: Radix): { stage: ConversionStage; value: number } {
  const cleanInt = trimLeadingZeros(intPart);
  const powerTerms: PowerTerm[] = [];
  let total = 0;

  for (let i = 0; i < cleanInt.length; i++) {
    const ch = cleanInt[i];
    const dv = digitValue(ch);
    const exp = cleanInt.length - 1 - i;
    const pv = Math.pow(fromBase, exp);
    const contrib = dv * pv;
    total += contrib;
    powerTerms.push({ digit: ch, digitVal: dv, exponent: exp, placeValue: pv, contribution: contrib });
  }
  for (let i = 0; i < fracPart.length; i++) {
    const ch = fracPart[i];
    const dv = digitValue(ch);
    const exp = -(i + 1);
    const pv = Math.pow(fromBase, exp);
    const contrib = dv * pv;
    total += contrib;
    powerTerms.push({ digit: ch, digitVal: dv, exponent: exp, placeValue: pv, contribution: contrib });
  }

  const outStr = formatNumClean(total, 10);
  return {
    value: total,
    stage: {
      kind: 'base-to-dec',
      titleEn: `Positional Expansion (Base ${fromBase} → Base 10)`,
      titleAr: `ضرب كل خانة في وزنها (${fromBase} ← 10)`,
      fromBase,
      toBase: 10,
      inputStr: cleanInt + (fracPart ? '.' + fracPart : ''),
      outputStr: outStr,
      powerTerms,
    },
  };
}

function buildDecToBaseStage(intStr: string, fracStr: string, toBase: Radix, maxFracDigits: number): ConversionStage {
  let nInt = parseInt(trimLeadingZeros(intStr), 10);
  const divisionRows: DivisionRow[] = [];

  if (nInt === 0) {
    divisionRows.push({ dividend: 0, divisor: toBase, quotient: 0, remainder: 0, digit: '0' });
  } else {
    while (nInt > 0) {
      const q = Math.floor(nInt / toBase);
      const r = nInt % toBase;
      divisionRows.push({ dividend: nInt, divisor: toBase, quotient: q, remainder: r, digit: valueToDigit(r) });
      nInt = q;
    }
  }
  const intOut = divisionRows.map((row) => row.digit).reverse().join('');

  let fracOut = '';
  let fractionTruncated = false;
  const fractionRows: FractionMulRow[] = [];
  if (fracStr && trimTrailingZeros(fracStr) !== '') {
    const cleanFracDigits = trimTrailingZeros(fracStr);
    const scale = 10n ** BigInt(cleanFracDigits.length);
    let num = BigInt(cleanFracDigits);
    const baseBig = BigInt(toBase);
    const scaledToCleanNum = (v: bigint): number => {
      const whole = v / scale;
      const frac = (v % scale).toString().padStart(cleanFracDigits.length, '0').replace(/0+$/, '');
      return Number(frac ? `${whole}.${frac}` : `${whole}`);
    };
    let count = 0;
    while (num > 0n && count < maxFracDigits) {
      const inputFrac = scaledToCleanNum(num);
      const prodNum = num * baseBig;
      const safeIntD = Math.min(Number(prodNum / scale), toBase - 1);
      const remNum = prodNum - BigInt(safeIntD) * scale;
      fractionRows.push({
        inputFrac,
        multiplier: toBase,
        product: scaledToCleanNum(prodNum),
        intDigit: safeIntD,
        digit: valueToDigit(safeIntD),
        remainingFrac: scaledToCleanNum(remNum),
      });
      fracOut += valueToDigit(safeIntD);
      num = remNum;
      count++;
    }
    if (num > 0n && count >= maxFracDigits) fractionTruncated = true;
  }

  const outStr = intOut + (fracOut ? '.' + fracOut : '');
  return {
    kind: 'dec-to-base',
    titleEn: `Repeated Division & Multiplication (Base 10 → Base ${toBase})`,
    titleAr: `القسمة المتكررة للصحيح (↑) والضرب للكسر (↓) (10 ← ${toBase})`,
    fromBase: 10,
    toBase,
    inputStr: trimLeadingZeros(intStr) + (fracStr ? '.' + fracStr : ''),
    outputStr: outStr,
    divisionRows,
    fractionRows,
    fractionTruncated,
  };
}

function buildBinToGroupStage(intPart: string, fracPart: string, toBase: 8 | 16): ConversionStage {
  const gSize: 3 | 4 = toBase === 8 ? 3 : 4;
  const groups: BitGroup[] = [];

  // Integer part: group RIGHT-to-LEFT from the radix point, pad on the LEFT
  const cleanInt = trimLeadingZeros(intPart);
  const intPad = (gSize - (cleanInt.length % gSize)) % gSize;
  const paddedInt = '0'.repeat(intPad) + cleanInt;
  const intDigits: string[] = [];
  for (let i = 0; i < paddedInt.length; i += gSize) {
    const chunk = paddedInt.slice(i, i + gSize);
    const val = parseInt(chunk, 2);
    const d = valueToDigit(val);
    intDigits.push(d);
    const padHere = i === 0 ? intPad : 0;
    groups.push({
      rawBits: chunk.slice(padHere),
      paddedBits: chunk,
      padCountLeft: padHere,
      padCountRight: 0,
      digit: d,
      isFraction: false,
    });
  }

  // Fraction part: group LEFT-to-RIGHT from the radix point, pad on the RIGHT
  const fracDigits: string[] = [];
  if (fracPart && fracPart.length > 0) {
    const fracPad = (gSize - (fracPart.length % gSize)) % gSize;
    const paddedFrac = fracPart + '0'.repeat(fracPad);
    for (let i = 0; i < paddedFrac.length; i += gSize) {
      const chunk = paddedFrac.slice(i, i + gSize);
      const val = parseInt(chunk, 2);
      const d = valueToDigit(val);
      fracDigits.push(d);
      const padHere = i + gSize === paddedFrac.length ? fracPad : 0;
      groups.push({
        rawBits: chunk.slice(0, gSize - padHere),
        paddedBits: chunk,
        padCountLeft: 0,
        padCountRight: padHere,
        digit: d,
        isFraction: true,
      });
    }
  }

  const outInt = trimLeadingZeros(intDigits.join(''));
  const outFrac = fracDigits.join('');
  return {
    kind: 'bin-to-group',
    titleEn: `Group Bits by ${gSize}s Outward from Point (Base 2 → Base ${toBase})`,
    titleAr: `تجميع البتات ${gSize} خانات من العلامة العشرية للخارج (2 ← ${toBase})`,
    fromBase: 2,
    toBase,
    inputStr: cleanInt + (fracPart ? '.' + fracPart : ''),
    outputStr: outInt + (outFrac ? '.' + outFrac : ''),
    groups,
    groupSize: gSize,
  };
}

function buildGroupToBinStage(intPart: string, fracPart: string, fromBase: 8 | 16): ConversionStage {
  const gSize: 3 | 4 = fromBase === 8 ? 3 : 4;
  const groups: BitGroup[] = [];
  const cleanInt = trimLeadingZeros(intPart);
  const intBitsArr: string[] = [];

  for (const ch of cleanInt) {
    const b = digitValue(ch).toString(2).padStart(gSize, '0');
    intBitsArr.push(b);
    groups.push({ rawBits: b, paddedBits: b, padCountLeft: 0, padCountRight: 0, digit: ch, isFraction: false });
  }
  const fracBitsArr: string[] = [];
  if (fracPart && fracPart.length > 0) {
    for (const ch of fracPart) {
      const b = digitValue(ch).toString(2).padStart(gSize, '0');
      fracBitsArr.push(b);
      groups.push({ rawBits: b, paddedBits: b, padCountLeft: 0, padCountRight: 0, digit: ch, isFraction: true });
    }
  }
  const outInt = intBitsArr.join('');
  const outFrac = fracBitsArr.join('');
  return {
    kind: 'group-to-bin',
    titleEn: `Expand Each Base-${fromBase} Digit to ${gSize} Bits (Base ${fromBase} → Base 2)`,
    titleAr: `فك كل رقم ${BASE_LABELS[fromBase].nameAr} إلى ${gSize} بتات كاملة (${fromBase} ← 2)`,
    fromBase,
    toBase: 2,
    inputStr: cleanInt + (fracPart ? '.' + fracPart : ''),
    outputStr: outInt + (outFrac ? '.' + outFrac : ''),
    groups,
    groupSize: gSize,
  };
}

export function convertNumberDetailed(
  raw: string,
  fromBase: Radix,
  toBase: Radix,
  maxFracDigits = 6
): ConversionResult {
  const v = validateBaseInput(raw, fromBase);
  if (!v.valid) {
    return { valid: false, errorEn: v.errorEn, errorAr: v.errorAr, fromBase, toBase, input: raw, output: '', stages: [] };
  }
  const sign = v.negative ? '-' : '';
  const cleanInt = trimLeadingZeros(v.intPart);
  const cleanFrac = v.fracPart;

  if (fromBase === toBase) {
    const out = sign + cleanInt + (cleanFrac ? '.' + cleanFrac : '');
    return { valid: true, fromBase, toBase, input: out, output: out, stages: [] };
  }

  // Decimal value for sanity checking
  const decStage = fromBase === 10 ? null : buildBaseToDecStage(cleanInt, cleanFrac, fromBase);
  const decVal = fromBase === 10 ? Number(cleanInt + (cleanFrac ? '.' + cleanFrac : '')) : decStage!.value;

  const stages: ConversionStage[] = [];
  let output = '';

  if (fromBase === 10) {
    const s = buildDecToBaseStage(cleanInt, cleanFrac, toBase, maxFracDigits);
    stages.push(s);
    output = s.outputStr;
  } else if (toBase === 10) {
    stages.push(decStage!.stage);
    output = decStage!.stage.outputStr;
  } else if (fromBase === 2 && (toBase === 8 || toBase === 16)) {
    const s = buildBinToGroupStage(cleanInt, cleanFrac, toBase);
    stages.push(s);
    output = s.outputStr;
  } else if ((fromBase === 8 || fromBase === 16) && toBase === 2) {
    const s = buildGroupToBinStage(cleanInt, cleanFrac, fromBase);
    stages.push(s);
    output = s.outputStr;
  } else {
    // Oct <-> Hex via Binary Bridge (golden rule!)
    const s1 = buildGroupToBinStage(cleanInt, cleanFrac, fromBase as 8 | 16);
    const [bInt, bFrac = ''] = s1.outputStr.split('.');
    const s2 = buildBinToGroupStage(bInt, bFrac, toBase as 8 | 16);
    stages.push(s1, s2);
    output = s2.outputStr;
  }

  return {
    valid: true,
    fromBase,
    toBase,
    input: sign + cleanInt + (cleanFrac ? '.' + cleanFrac : ''),
    output: sign + output,
    decimalValue: v.negative ? -decVal : decVal,
    stages,
  };
}

export function stripLeadingBinaryZeros(bin: string): string {
  const neg = bin.startsWith('-');
  const body = neg ? bin.slice(1) : bin;
  const [i, f] = body.split('.');
  const cleanI = trimLeadingZeros(i || '0');
  const cleanF = f ? trimTrailingZeros(f) : '';
  return (neg ? '-' : '') + cleanI + (cleanF ? '.' + cleanF : '');
}

// ---------- Complements & Signed Representations ----------

export function computeOnesComplement(bits: string): string {
  return bits
    .split('')
    .map((c) => (c === '0' ? '1' : c === '1' ? '0' : c))
    .join('');
}

export function computeTwosComplement(bits: string): string {
  const ones = computeOnesComplement(bits);
  const chars = ones.split('');
  let carry = 1;
  for (let i = chars.length - 1; i >= 0; i--) {
    if (chars[i] === '.') continue;
    const sum = (chars[i] === '1' ? 1 : 0) + carry;
    chars[i] = String(sum % 2);
    carry = sum >= 2 ? 1 : 0;
  }
  return chars.join('');
}

export interface Signed8BitResult {
  valid: boolean;
  value: number;
  errorEn?: string;
  errorAr?: string;
  magnitude7?: string;
  signMagnitude?: string;
  onesComplement?: string;
  twosComplement?: string;
  noteEn?: string;
  noteAr?: string;
}

export function encode8BitSigned(n: number): Signed8BitResult {
  if (!Number.isInteger(n) || n < -128 || n > 127) {
    return {
      valid: false,
      value: n,
      errorEn: 'Enter an integer from -128 to +127 for 8-bit signed representation.',
      errorAr: 'أدخل عددًا صحيحًا بين -128 و +127 للتمثيل ذي 8 بتات.',
    };
  }
  if (n >= 0) {
    const bin = n.toString(2).padStart(8, '0');
    return {
      valid: true,
      value: n,
      magnitude7: bin.slice(1),
      signMagnitude: bin,
      onesComplement: bin,
      twosComplement: bin,
      noteEn: 'Positive numbers are identical in Sign-Magnitude, 1\'s Complement, and 2\'s Complement (MSB = 0).',
      noteAr: 'الأعداد الموجبة متطابقة تمامًا في جميع طرق التمثيل الثلاث (البت الأيسر MSB = 0).',
    };
  }
  const absVal = Math.abs(n);
  const posBin = absVal.toString(2).padStart(8, '0');
  const twos = computeTwosComplement(posBin);
  if (n === -128) {
    return {
      valid: true,
      value: n,
      magnitude7: 'N/A',
      signMagnitude: 'Out of range (-127..+127)',
      onesComplement: 'Out of range (-127..+127)',
      twosComplement: '10000000',
      noteEn: '2\'s Complement uniquely represents -128 because it has only ONE zero (00000000).',
      noteAr: 'المتمم الثاني ينفرد بتمثيل -128 لأنه يمتلك صفرًا واحدًا فقط (00000000).',
    };
  }
  return {
    valid: true,
    value: n,
    magnitude7: absVal.toString(2).padStart(7, '0'),
    signMagnitude: '1' + absVal.toString(2).padStart(7, '0'),
    onesComplement: computeOnesComplement(posBin),
    twosComplement: twos,
    noteEn: `Start with +${absVal} = ${posBin}. Sign-Mag sets MSB=1; 1's flips all bits; 2's flips all bits + 1.`,
    noteAr: `نبدأ بالعدد +${absVal} = ${posBin}. الإشارة والمقدار تضع MSB=1؛ المتمم الأول يعكس كل البتات؛ المتمم الثاني يعكس + 1.`,
  };
}

// ---------- Binary Arithmetic Engine ----------

function alignBinaryPair(aRaw: string, bRaw: string): {
  a: string;
  b: string;
  intLen: number;
  fracLen: number;
} {
  const [ai, af = ''] = aRaw.split('.');
  const [bi, bf = ''] = bRaw.split('.');
  const intLen = Math.max(ai.length, bi.length);
  const fracLen = Math.max(af.length, bf.length);
  const aPadded = ai.padStart(intLen, '0') + (fracLen > 0 ? '.' + af.padEnd(fracLen, '0') : '');
  const bPadded = bi.padStart(intLen, '0') + (fracLen > 0 ? '.' + bf.padEnd(fracLen, '0') : '');
  return { a: aPadded, b: bPadded, intLen, fracLen };
}

function binaryToDecimalPositive(bin: string): number {
  const [i, f = ''] = bin.split('.');
  let v = 0;
  for (let idx = 0; idx < i.length; idx++) {
    if (i[idx] === '1') v += Math.pow(2, i.length - 1 - idx);
  }
  for (let idx = 0; idx < f.length; idx++) {
    if (f[idx] === '1') v += Math.pow(2, -(idx + 1));
  }
  return v;
}

export interface BinaryAddResult {
  valid: boolean;
  errorEn?: string;
  errorAr?: string;
  alignedA: string;
  alignedB: string;
  carries: string;
  sum: string;
  rawCarryOut: number;
  decA: number;
  decB: number;
  decSum: number;
}

export function binaryAddDetailed(aInput: string, bInput: string): BinaryAddResult {
  const va = validateBaseInput(aInput, 2);
  const vb = validateBaseInput(bInput, 2);
  if (!va.valid || va.negative) {
    return { valid: false, errorEn: va.errorEn ?? 'Use non-negative binary numbers.', errorAr: va.errorAr ?? 'أدخل عددًا ثنائيًا موجبًا.', alignedA: '', alignedB: '', carries: '', sum: '', rawCarryOut: 0, decA: 0, decB: 0, decSum: 0 };
  }
  if (!vb.valid || vb.negative) {
    return { valid: false, errorEn: vb.errorEn ?? 'Use non-negative binary numbers.', errorAr: vb.errorAr ?? 'أدخل عددًا ثنائيًا موجبًا.', alignedA: '', alignedB: '', carries: '', sum: '', rawCarryOut: 0, decA: 0, decB: 0, decSum: 0 };
  }

  const { a, b } = alignBinaryPair(va.intPart + (va.fracPart ? '.' + va.fracPart : ''), vb.intPart + (vb.fracPart ? '.' + vb.fracPart : ''));
  const sumChars: string[] = new Array(a.length);
  const carryChars: string[] = new Array(a.length).fill('0');
  let carry = 0;

  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] === '.') {
      sumChars[i] = '.';
      carryChars[i] = '.';
      continue;
    }
    carryChars[i] = String(carry);
    const total = (a[i] === '1' ? 1 : 0) + (b[i] === '1' ? 1 : 0) + carry;
    sumChars[i] = String(total % 2);
    carry = total >= 2 ? 1 : 0;
  }

  const sumStr = (carry ? '1' : '') + sumChars.join('');
  const decA = binaryToDecimalPositive(a);
  const decB = binaryToDecimalPositive(b);
  return {
    valid: true,
    alignedA: a,
    alignedB: b,
    carries: (carry ? '1' : ' ') + carryChars.join(''),
    sum: sumStr,
    rawCarryOut: carry,
    decA,
    decB,
    decSum: Number((decA + decB).toFixed(10)),
  };
}

export interface BinarySubResult {
  valid: boolean;
  errorEn?: string;
  errorAr?: string;
  method: 'borrow' | 'ones' | 'twos';
  alignedA: string;
  alignedB: string;
  complementB?: string;
  rawAddResult?: string;
  carryOut?: 0 | 1;
  swappedForBorrow?: boolean;
  isNegative: boolean;
  resultBits: string; // includes '-' if negative
  resultNormalized: string;
  decA: number;
  decB: number;
  decDiff: number;
  stepsEn: string[];
  stepsAr: string[];
}

export function binarySubtractBorrowDetailed(aInput: string, bInput: string): BinarySubResult {
  const va = validateBaseInput(aInput, 2);
  const vb = validateBaseInput(bInput, 2);
  if (!va.valid || va.negative || !vb.valid || vb.negative) {
    return {
      valid: false, errorEn: 'Enter two non-negative binary numbers.', errorAr: 'أدخل عددين ثنائيين غير سالبين.',
      method: 'borrow', alignedA: '', alignedB: '', isNegative: false, resultBits: '', resultNormalized: '',
      decA: 0, decB: 0, decDiff: 0, stepsEn: [], stepsAr: [],
    };
  }
  const { a, b } = alignBinaryPair(va.intPart + (va.fracPart ? '.' + va.fracPart : ''), vb.intPart + (vb.fracPart ? '.' + vb.fracPart : ''));
  const decA = binaryToDecimalPositive(a);
  const decB = binaryToDecimalPositive(b);
  const isNeg = decA < decB;
  const top = (isNeg ? b : a).split('');
  const bot = (isNeg ? a : b).split('');
  const res: string[] = new Array(top.length);

  for (let i = top.length - 1; i >= 0; i--) {
    if (top[i] === '.') {
      res[i] = '.';
      continue;
    }
    const tv = top[i] === '1' ? 1 : 0;
    const bv = bot[i] === '1' ? 1 : 0;
    if (tv >= bv) {
      res[i] = String(tv - bv);
    } else {
      // Domino borrow to the left
      let j = i - 1;
      while (j >= 0 && (top[j] === '.' || top[j] === '0')) {
        if (top[j] === '0') top[j] = '1';
        j--;
      }
      if (j >= 0) top[j] = '0';
      res[i] = '1'; // (0 + 2) - 1 = 1
    }
  }
  const unsignedBits = res.join('');
  const signedBits = (isNeg ? '-' : '') + unsignedBits;
  const stepsEn = [
    `Align radix points: A = ${a} (${decA}), B = ${b} (${decB}).`,
    isNeg
      ? `Since A < B (${decA} < ${decB}), compute B - A first, then put a negative sign (-).`
      : `Since A ≥ B, subtract column-by-column right-to-left (0 - 1 borrows 2 from left, turning passed 0s into 1s).`,
    `Result = ${signedBits} (normalized: ${stripLeadingBinaryZeros(signedBits)}, decimal: ${Number((decA - decB).toFixed(10))}).`,
  ];
  const stepsAr = [
    `نوحد الفاصلة العشرية وعدد الخانات: A = ${a} (${decA}) و B = ${b} (${decB}).`,
    isNeg
      ? `بما أن A < B (${decA} < ${decB})، نحسب B - A أولًا ثم نضع إشارة سالب (-) للناتج.`
      : `نطرح عمودًا بعمود من اليمين لليسار (0 - 1 يستلف 2 من أول 1 على اليسار ويحوّل الأصفار في طريقه إلى 1).`,
    `الناتج = ${signedBits} (مبسّط: ${stripLeadingBinaryZeros(signedBits)}، عشري: ${Number((decA - decB).toFixed(10))}).`,
  ];
  return {
    valid: true, method: 'borrow', alignedA: a, alignedB: b, swappedForBorrow: isNeg,
    isNegative: isNeg, resultBits: signedBits, resultNormalized: stripLeadingBinaryZeros(signedBits),
    decA, decB, decDiff: Number((decA - decB).toFixed(10)), stepsEn, stepsAr,
  };
}

function addFixedWidth(a: string, b: string): { sum: string; carryOut: 0 | 1 } {
  const res: string[] = new Array(a.length);
  let carry = 0;
  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] === '.') {
      res[i] = '.';
      continue;
    }
    const tot = (a[i] === '1' ? 1 : 0) + (b[i] === '1' ? 1 : 0) + carry;
    res[i] = String(tot % 2);
    carry = tot >= 2 ? 1 : 0;
  }
  return { sum: res.join(''), carryOut: carry as 0 | 1 };
}

function addOneToLSB(bits: string): string {
  const chars = bits.split('');
  let carry = 1;
  for (let i = chars.length - 1; i >= 0; i--) {
    if (chars[i] === '.') continue;
    const tot = (chars[i] === '1' ? 1 : 0) + carry;
    chars[i] = String(tot % 2);
    carry = tot >= 2 ? 1 : 0;
  }
  return chars.join('');
}

export function binarySubtractOnesCompDetailed(aInput: string, bInput: string): BinarySubResult {
  const va = validateBaseInput(aInput, 2);
  const vb = validateBaseInput(bInput, 2);
  if (!va.valid || va.negative || !vb.valid || vb.negative) {
    return {
      valid: false, errorEn: 'Enter two non-negative binary numbers.', errorAr: 'أدخل عددين ثنائيين غير سالبين.',
      method: 'ones', alignedA: '', alignedB: '', isNegative: false, resultBits: '', resultNormalized: '',
      decA: 0, decB: 0, decDiff: 0, stepsEn: [], stepsAr: [],
    };
  }
  const { a, b } = alignBinaryPair(va.intPart + (va.fracPart ? '.' + va.fracPart : ''), vb.intPart + (vb.fracPart ? '.' + vb.fracPart : ''));
  const decA = binaryToDecimalPositive(a);
  const decB = binaryToDecimalPositive(b);
  const onesB = computeOnesComplement(b);
  const { sum, carryOut } = addFixedWidth(a, onesB);

  const stepsEn: string[] = [
    `Equalize widths: A = ${a} (${decA}), B = ${b} (${decB}).`,
    `Step 1 — 1's Complement of B (flip every bit): ~B = ${onesB}.`,
    `Step 2 — Add A + (~B): ${a} + ${onesB} = ${carryOut ? '1 ' : ''}${sum}.`,
  ];
  const stepsAr: string[] = [
    `نوحد عدد الخانات والفاصلة: A = ${a} (${decA}) و B = ${b} (${decB}).`,
    `الخطوة 1 — المتمم الأول للعدد B (اعكس كل بت): ${onesB}.`,
    `الخطوة 2 — اجمع A + متمم B: ${a} + ${onesB} = ${carryOut ? '1 ' : ''}${sum}.`,
  ];

  let isNeg = false;
  let finalBits = '';
  if (carryOut === 1) {
    finalBits = addOneToLSB(sum);
    stepsEn.push(`Step 3 — Carry-Out = 1 (End-Around Carry): Result is POSITIVE. Add 1 to LSB: ${sum} + 1 = ${finalBits}.`);
    stepsAr.push(`الخطوة 3 — يوجد Carry-Out = 1: إذن الناتج موجب! أضف 1 للخانة الأخيرة (LSB): ${sum} + 1 = ${finalBits}.`);
  } else {
    const mag = computeOnesComplement(sum);
    const isZero = binaryToDecimalPositive(mag) === 0;
    isNeg = !isZero;
    finalBits = (isNeg ? '-' : '') + mag;
    if (isZero) {
      stepsEn.push(`Step 3 — No Carry-Out with all-1s sum (${sum} = -0 in 1's comp): Take 1's Complement → ${mag} (Result = 0).`);
      stepsAr.push(`الخطوة 3 — لا يوجد Carry-Out والمجموع كله وحايد (${sum} يمثل -0 في المتمم الأول): نأخذ المتمم الأول ← ${mag} (الناتج = 0).`);
    } else {
      stepsEn.push(`Step 3 — No Carry-Out: Result is NEGATIVE. Take 1's Complement of ${sum} → ${mag}, then add '-' → ${finalBits}.`);
      stepsAr.push(`الخطوة 3 — لا يوجد Carry-Out: إذن الناتج سالب! خذ المتمم الأول للناتج ${sum} ← ${mag} ثم ضع إشارة (-) ← ${finalBits}.`);
    }
  }
  return {
    valid: true, method: 'ones', alignedA: a, alignedB: b, complementB: onesB, rawAddResult: sum,
    carryOut, isNegative: isNeg, resultBits: finalBits, resultNormalized: stripLeadingBinaryZeros(finalBits),
    decA, decB, decDiff: Number((decA - decB).toFixed(10)), stepsEn, stepsAr,
  };
}

export function binarySubtractTwosCompDetailed(aInput: string, bInput: string): BinarySubResult {
  const va = validateBaseInput(aInput, 2);
  const vb = validateBaseInput(bInput, 2);
  if (!va.valid || va.negative || !vb.valid || vb.negative) {
    return {
      valid: false, errorEn: 'Enter two non-negative binary numbers.', errorAr: 'أدخل عددين ثنائيين غير سالبين.',
      method: 'twos', alignedA: '', alignedB: '', isNegative: false, resultBits: '', resultNormalized: '',
      decA: 0, decB: 0, decDiff: 0, stepsEn: [], stepsAr: [],
    };
  }
  const { a, b } = alignBinaryPair(va.intPart + (va.fracPart ? '.' + va.fracPart : ''), vb.intPart + (vb.fracPart ? '.' + vb.fracPart : ''));
  const decA = binaryToDecimalPositive(a);
  const decB = binaryToDecimalPositive(b);
  const twosB = computeTwosComplement(b);
  const { sum, carryOut: rawCarryOut } = addFixedWidth(a, twosB);
  // Mathematically, 2's complement of 0 (all-1s + 1) generates a Carry-Out = 1 leaving 0 bits.
  const isBZero = decB === 0;
  const carryOut: 0 | 1 = isBZero ? 1 : rawCarryOut;

  const stepsEn: string[] = [
    `Equalize widths: A = ${a} (${decA}), B = ${b} (${decB}).`,
    isBZero
      ? `Step 1 — 2's Complement of B = 0 (flip all 0s → all 1s, then +1): produces Carry-Out = 1 and ${twosB}.`
      : `Step 1 — 2's Complement of B (flip every bit, then +1): ${twosB}.`,
    isBZero
      ? `Step 2 — Add A + 2's(0): ${a} + ${twosB} = ${sum} (with Carry-Out = 1 from 2's(0)).`
      : `Step 2 — Add A + 2's(B): ${a} + ${twosB} = ${carryOut ? '1 ' : ''}${sum}.`,
  ];
  const stepsAr: string[] = [
    `نوحد عدد الخانات والفاصلة: A = ${a} (${decA}) و B = ${b} (${decB}).`,
    isBZero
      ? `الخطوة 1 — المتمم الثاني للعدد B = 0 (عكس الأصفار إلى وحايد ثم +1): يولّد Carry-Out = 1 مع ${twosB}.`
      : `الخطوة 1 — المتمم الثاني للعدد B (اعكس كل بت ثم +1): ${twosB}.`,
    isBZero
      ? `الخطوة 2 — اجمع A + المتمم الثاني للصفر: ${a} + ${twosB} = ${sum} (مع Carry-Out = 1 ناتج عن المتمم الثاني للصفر).`
      : `الخطوة 2 — اجمع A + المتمم الثاني لـ B: ${a} + ${twosB} = ${carryOut ? '1 ' : ''}${sum}.`,
  ];

  let isNeg = false;
  let finalBits = '';
  if (isBZero) {
    finalBits = a;
    if (decA === 0) {
      stepsEn.push(`Step 3 — Subtracting 0 from 0: Result is 0 (non-negative). Discard Carry-Out = 1 → Final = ${finalBits}.`);
      stepsAr.push(`الخطوة 3 — طرح 0 من 0: الناتج يساوي 0 (غير سالب). نتجاهل الـ Carry-Out = 1 ← الناتج = ${finalBits}.`);
    } else {
      stepsEn.push(`Step 3 — B = 0 (Carry-Out = 1 from 2's(0)): Result is POSITIVE (${a} - 0 = ${finalBits}). Discard the carry!`);
      stepsAr.push(`الخطوة 3 — بما أن B = 0 (يوجد Carry-Out = 1 من المتمم الثاني للصفر): الناتج موجب ويساوي A كما هو ← الناتج = ${finalBits}.`);
    }
  } else if (carryOut === 1) {
    finalBits = sum;
    stepsEn.push(`Step 3 — Carry-Out = 1: Result is POSITIVE. DISCARD the extra carry! Final = ${finalBits}.`);
    stepsAr.push(`الخطوة 3 — يوجد Carry-Out = 1: إذن الناتج موجب! تجاهل الـ Carry الإضافي (لا تجمعه!) ← الناتج = ${finalBits}.`);
  } else {
    const mag = computeTwosComplement(sum);
    isNeg = binaryToDecimalPositive(mag) !== 0;
    finalBits = (isNeg ? '-' : '') + mag;
    stepsEn.push(`Step 3 — No Carry-Out: Result is NEGATIVE. Take 2's Complement of ${sum} → ${mag}, then add '-' → ${finalBits}.`);
    stepsAr.push(`الخطوة 3 — لا يوجد Carry-Out: إذن الناتج سالب! خذ المتمم الثاني لـ ${sum} ← ${mag} ثم ضع إشارة (-) ← ${finalBits}.`);
  }
  return {
    valid: true, method: 'twos', alignedA: a, alignedB: b, complementB: twosB, rawAddResult: sum,
    carryOut, isNegative: isNeg, resultBits: finalBits, resultNormalized: stripLeadingBinaryZeros(finalBits),
    decA, decB, decDiff: Number((decA - decB).toFixed(10)), stepsEn, stepsAr,
  };
}
