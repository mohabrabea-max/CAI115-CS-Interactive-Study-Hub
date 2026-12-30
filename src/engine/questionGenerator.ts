import type { CppOutputChallenge, QuizQuestion } from '../types/course';
import {
  computeOnesComplement,
  computeTwosComplement,
  convertNumberDetailed,
  encode8BitSigned,
} from './numberSystems';
import { evaluateBooleanExpression } from './logicEngine';
import { runCppCode } from './cppEngine';
import { getQuestionFingerprint } from './examPool';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function uniqueOptions(correct: string, candidates: string[]): { options: string[]; correctIndex: number } {
  const set = new Set<string>([correct]);
  const pool = candidates.filter((c) => c !== correct);
  for (const c of pool) {
    if (set.size >= 4) break;
    set.add(c);
  }
  if (set.size < 4) {
    if (/^[01]+$/.test(correct)) {
      const width = correct.length;
      const mask = (1 << Math.min(width, 30)) - 1;
      const baseVal = parseInt(correct, 2);
      for (let flip = 1; set.size < 4 && flip <= Math.max(mask, 15); flip++) {
        const alt = ((baseVal ^ flip) & mask).toString(2).padStart(width, '0');
        set.add(alt);
      }
    } else if (/^-?\d+$/.test(correct)) {
      const baseNum = parseInt(correct, 10);
      for (let delta = 1; set.size < 4 && delta <= 20; delta++) {
        set.add(String(baseNum + delta));
        if (set.size < 4) set.add(String(baseNum - delta));
      }
    } else if (/^[0-9A-F]+$/.test(correct)) {
      const baseHex = parseInt(correct, 16);
      for (let delta = 1; set.size < 4 && delta <= 20; delta++) {
        set.add((baseHex + delta).toString(16).toUpperCase());
      }
    }
  }
  let suffix = 1;
  while (set.size < 4) {
    set.add(`${correct} (${suffix++})`);
  }
  const arr = Array.from(set);
  // Shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return { options: arr, correctIndex: arr.indexOf(correct) };
}

let dynCounter = 0;

function genConversionQuestion(): QuizQuestion {
  const id = `dyn_conv_${Date.now()}_${++dynCounter}`;
  const kind = pick(['dec2bin', 'bin2dec', 'dec2hex', 'hex2bin', 'bin2oct', 'oct2hex', 'fracBin2Dec']);

  if (kind === 'dec2bin') {
    const n = randInt(13, 95);
    const ans = n.toString(2);
    const d = uniqueOptions(ans, [
      (n + 1).toString(2),
      (n - 2).toString(2),
      ans.split('').reverse().join(''),
      (n ^ 4).toString(2),
    ]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Convert (${n})₁₀ to Binary (Base 2):`,
      questionAr: `حوّل العدد العشري (${n})₁₀ إلى النظام الثنائي (Base 2):`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Divide ${n} repeatedly by 2 and read remainders bottom-to-top → (${ans})₂. Check: ${convertNumberDetailed(ans, 2, 10).stages[0]?.powerTerms?.filter((t) => t.digit === '1').map((t) => t.placeValue).join(' + ')} = ${n}.`,
      explanationAr: `اقسم ${n} متكررًا على 2 واقرأ البواقي من أسفل لأعلى ← (${ans})₂.`,
    };
  }

  if (kind === 'bin2dec') {
    const n = randInt(10, 63);
    const b = n.toString(2);
    const ans = String(n);
    const d = uniqueOptions(ans, [String(n + 2), String(n - 1), String(n + 4), String(Math.max(1, n - 4))]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Convert (${b})₂ to Decimal (Base 10):`,
      questionAr: `حوّل العدد الثنائي (${b})₂ إلى عشري (Base 10):`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Sum powers of 2 where bit = 1 → ${n}.`,
      explanationAr: `اجمع قوى العدد 2 في الخانات التي قيمتها 1 ← ${n}.`,
    };
  }

  if (kind === 'dec2hex') {
    const n = randInt(30, 255);
    const ans = n.toString(16).toUpperCase();
    const d = uniqueOptions(ans, [
      (n + 16).toString(16).toUpperCase(),
      (n - 1).toString(16).toUpperCase(),
      (n + 10).toString(16).toUpperCase(),
      ans.split('').reverse().join(''),
    ]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Convert (${n})₁₀ to Hexadecimal (Base 16):`,
      questionAr: `حوّل العدد (${n})₁₀ إلى النظام السادس عشري (Hex):`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `${n} ÷ 16 = ${Math.floor(n / 16)} remainder ${n % 16}. Reading bottom-up (10=A..15=F) → (${ans})₁₆.`,
      explanationAr: `${n} ÷ 16 = ${Math.floor(n / 16)} والباقي ${n % 16}. القراءة من أسفل لأعلى (10=A..15=F) ← (${ans})₁₆.`,
    };
  }

  if (kind === 'hex2bin') {
    const n = randInt(0x1a, 0xef);
    const hx = n.toString(16).toUpperCase();
    const ans = n.toString(2).padStart(hx.length * 4, '0');
    const wrongNoPad = n.toString(2);
    const d = uniqueOptions(ans, [
      ((n ^ 0x0f)).toString(2).padStart(hx.length * 4, '0'),
      ((n ^ 0x10)).toString(2).padStart(hx.length * 4, '0'),
      wrongNoPad === ans ? ans.slice(1) : wrongNoPad,
      ((n + 1) & 0xff).toString(2).padStart(hx.length * 4, '0'),
    ]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Expand (${hx})₁₆ to Binary (4 bits per hex digit):`,
      questionAr: `حوّل (${hx})₁₆ إلى ثنائي (كل خانة هيكسا = 4 بتات):`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Replace each hex digit with its FULL 4-bit binary value: ${hx.split('').map((c) => `${c}→${parseInt(c, 16).toString(2).padStart(4, '0')}`).join(', ')} → ${ans}.`,
      explanationAr: `استبدل كل رقم هيكسا بـ 4 بتات كاملة (لا تنسَ الأصفار على اليسار!): ${ans}.`,
    };
  }

  if (kind === 'bin2oct') {
    const n = randInt(17, 127);
    const b = n.toString(2);
    const ans = n.toString(8);
    const d = uniqueOptions(ans, [
      (n + 8).toString(8),
      (n - 1).toString(8),
      n.toString(16).toUpperCase(),
      (n + 2).toString(8),
    ]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Convert (${b})₂ to Octal (Base 8) using 3-bit grouping:`,
      questionAr: `حوّل (${b})₂ إلى ثماني (Base 8) بتجميع 3 بتات:`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Group right-to-left in 3s (pad left with 0s) → (${ans})₈.`,
      explanationAr: `جمّع كل 3 بتات من اليمين لليسار (وأضف أصفارًا على اليسار إذا لزم) ← (${ans})₈.`,
    };
  }

  if (kind === 'oct2hex') {
    const n = randInt(16, 120);
    const oct = n.toString(8);
    const ans = n.toString(16).toUpperCase();
    const d = uniqueOptions(ans, [
      (n + 1).toString(16).toUpperCase(),
      (n + 16).toString(16).toUpperCase(),
      (n - 2).toString(16).toUpperCase(),
      oct,
    ]);
    return {
      id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Convert (${oct})₈ to Hexadecimal (using the Binary bridge):`,
      questionAr: `حوّل (${oct})₈ إلى سادس عشري (عن طريق جسر الثنائي Binary):`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `(${oct})₈ → 3-bit Binary (${n.toString(2)})₂ → regroup in 4s → (${ans})₁₆.`,
      explanationAr: `(${oct})₈ ← فك كل خانة لـ 3 بتات ← (${n.toString(2)})₂ ← جمّع كل 4 بتات ← (${ans})₁₆.`,
    };
  }

  // fracBin2Dec
  const intPart = randInt(3, 14);
  const fracs = [
    { b: '1', v: 0.5 },
    { b: '01', v: 0.25 },
    { b: '11', v: 0.75 },
    { b: '101', v: 0.625 },
    { b: '011', v: 0.375 },
  ];
  const f = pick(fracs);
  const ans = String(intPart + f.v);
  const d = uniqueOptions(ans, [
    String(intPart + f.v + 0.25),
    String(intPart + 0.5),
    String(intPart + f.v - 0.125),
    String(intPart + 1 + f.v),
  ]);
  return {
    id, chapterId: 11, track: 'cs', sourceTag: 'dynamic',
    questionEn: `Convert (${intPart.toString(2)}.${f.b})₂ to Decimal:`,
    questionAr: `حوّل العدد الكسري (${intPart.toString(2)}.${f.b})₂ إلى عشري:`,
    optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
    explanationEn: `Integer part (${intPart.toString(2)})₂ = ${intPart}, fraction (.${f.b})₂ = ${f.v} (using 0.5, 0.25, 0.125 weights) → ${ans}.`,
    explanationAr: `الجزء الصحيح = ${intPart}، والجزء الكسري = ${f.v} (بأوزان 0.5، 0.25، 0.125) ← ${ans}.`,
  };
}

function genArithmeticQuestion(): QuizQuestion {
  const id = `dyn_arith_${Date.now()}_${++dynCounter}`;
  const kind = pick(['add', 'ones', 'twos', 'signed8']);

  if (kind === 'add') {
    const a = randInt(5, 29);
    const b = randInt(4, 23);
    const ab = a.toString(2);
    const bb = b.toString(2);
    const ans = (a + b).toString(2);
    const d = uniqueOptions(ans, [(a + b + 1).toString(2), (a + b - 1).toString(2), (a + b + 2).toString(2), (a ^ b).toString(2)]);
    return {
      id, chapterId: 12, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Calculate the binary sum: ${ab} + ${bb}`,
      questionAr: `احسب ناتج الجمع الثنائي: ${ab} + ${bb}`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `${ab} (${a}) + ${bb} (${b}) = ${ans} (${a + b}).`,
      explanationAr: `${ab} (${a}) + ${bb} (${b}) = ${ans} (${a + b}).`,
    };
  }
  if (kind === 'ones') {
    const bits = randInt(1, 30).toString(2).padStart(5, '0');
    const ans = computeOnesComplement(bits);
    const ansInt = parseInt(ans, 2);
    const d = uniqueOptions(ans, [
      computeTwosComplement(bits),
      bits,
      (ansInt ^ 1).toString(2).padStart(5, '0'),
      (ansInt ^ 2).toString(2).padStart(5, '0'),
      (ansInt ^ 4).toString(2).padStart(5, '0'),
      (ansInt ^ 8).toString(2).padStart(5, '0'),
    ]);
    return {
      id, chapterId: 12, track: 'cs', sourceTag: 'dynamic',
      questionEn: `What is the 1's Complement of (${bits})₂?`,
      questionAr: `ما هو المتمم الأول (1's Complement) للعدد (${bits})₂؟`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Flip every bit (0→1, 1→0): ${bits} → ${ans}.`,
      explanationAr: `اعكس كل بت (0 تصبح 1، و1 تصبح 0): ${bits} ← ${ans}.`,
    };
  }
  if (kind === 'twos') {
    const bits = randInt(2, 28).toString(2).padStart(5, '0');
    const ans = computeTwosComplement(bits);
    const ones = computeOnesComplement(bits);
    const ansInt = parseInt(ans, 2);
    const d = uniqueOptions(ans, [
      ones,
      bits,
      (ansInt ^ 1).toString(2).padStart(5, '0'),
      (ansInt ^ 2).toString(2).padStart(5, '0'),
      (ansInt ^ 4).toString(2).padStart(5, '0'),
      (ansInt ^ 8).toString(2).padStart(5, '0'),
    ]);
    return {
      id, chapterId: 12, track: 'cs', sourceTag: 'dynamic',
      questionEn: `What is the 2's Complement of (${bits})₂?`,
      questionAr: `ما هو المتمم الثاني (2's Complement) للعدد (${bits})₂؟`,
      optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
      explanationEn: `Step 1: 1's complement = ${ones}. Step 2: Add 1 → ${ans}.`,
      explanationAr: `الخطوة 1: المتمم الأول = ${ones}. الخطوة 2: أضف 1 ← ${ans}.`,
    };
  }
  const neg = -randInt(5, 65);
  const enc = encode8BitSigned(neg);
  const ans = enc.twosComplement!;
  const ansInt = parseInt(ans, 2);
  const d = uniqueOptions(ans, [
    enc.onesComplement!,
    enc.signMagnitude!,
    Math.abs(neg).toString(2).padStart(8, '0'),
    ((ansInt ^ 1) & 0xff).toString(2).padStart(8, '0'),
    ((ansInt ^ 2) & 0xff).toString(2).padStart(8, '0'),
  ]);
  return {
    id, chapterId: 12, track: 'cs', sourceTag: 'dynamic',
    questionEn: `Write (${neg})₁₀ in 8-bit 2's Complement:`,
    questionAr: `اكتب العدد (${neg})₁₀ بصيغة المتمم الثاني في 8 بتات:`,
    optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
    explanationEn: `+${Math.abs(neg)} = ${Math.abs(neg).toString(2).padStart(8, '0')}. Flip → ${enc.onesComplement}. Add 1 → ${ans}.`,
    explanationAr: `+${Math.abs(neg)} = ${Math.abs(neg).toString(2).padStart(8, '0')}. اعكس ← ${enc.onesComplement}. أضف 1 ← ${ans}.`,
  };
}

function genLogicQuestion(): QuizQuestion {
  const id = `dyn_logic_${Date.now()}_${++dynCounter}`;
  const kind = pick(['expr', 'bitwise']);
  if (kind === 'expr') {
    const expr = pick(["(A · B)' + C", "(A ⊕ B) · C'", "(A + B)' · C", "A · (B + C')", "(A · B)' · (B + C)"]);
    const A = randInt(0, 1);
    const B = randInt(0, 1);
    const C = randInt(0, 1);
    const res = evaluateBooleanExpression(expr, { A, B, C });
    return {
      id, chapterId: 13, track: 'cs', sourceTag: 'dynamic',
      questionEn: `Evaluate Y = ${expr} when A=${A}, B=${B}, C=${C}:`,
      questionAr: `احسب قيمة Y = ${expr} عندما A=${A}, B=${B}, C=${C}:`,
      optionsEn: ['0', '1'], optionsAr: ['0', '1'], correctIndex: res.value,
      explanationEn: `Substitute A=${A}, B=${B}, C=${C} into ${expr} → Y = ${res.value}.`,
      explanationAr: `بالتعويض بالقيم A=${A}, B=${B}, C=${C} في التعبير ${expr} ← الناتج Y = ${res.value}.`,
    };
  }
  const a = randInt(3, 14);
  const b = randInt(2, 13);
  const op = pick(['&', '|', '^'] as const);
  const val = op === '&' ? a & b : op === '|' ? a | b : a ^ b;
  const ans = val.toString(2).padStart(4, '0');
  const d = uniqueOptions(ans, [
    (a & b).toString(2).padStart(4, '0'),
    (a | b).toString(2).padStart(4, '0'),
    (a ^ b).toString(2).padStart(4, '0'),
    ((~val) & 15).toString(2).padStart(4, '0'),
    (val ^ 1).toString(2).padStart(4, '0'),
    (val ^ 2).toString(2).padStart(4, '0'),
    (val ^ 4).toString(2).padStart(4, '0'),
    (val ^ 8).toString(2).padStart(4, '0'),
    (val ^ 3).toString(2).padStart(4, '0'),
    (val ^ 5).toString(2).padStart(4, '0'),
  ]);
  return {
    id, chapterId: 13, track: 'cs', sourceTag: 'dynamic',
    questionEn: `Compute the 4-bit bitwise result: ${a.toString(2).padStart(4, '0')} ${op} ${b.toString(2).padStart(4, '0')}`,
    questionAr: `احسب ناتج العملية المنطقية على البتات (Bitwise): ${a.toString(2).padStart(4, '0')} ${op} ${b.toString(2).padStart(4, '0')}`,
    optionsEn: d.options, optionsAr: d.options, correctIndex: d.correctIndex,
    explanationEn: `Apply '${op}' bit by bit: ${a.toString(2).padStart(4, '0')} ${op} ${b.toString(2).padStart(4, '0')} = ${ans} (decimal ${val}).`,
    explanationAr: `طبّق '${op}' على كل بت مقابل للآخر ← ${ans} (عشري ${val}).`,
  };
}

function generateCppTraceWithChapter(allowedModules?: number | number[]): { trace: CppOutputChallenge; chapterId: number } {
  const id = `dyn_trace_${Date.now()}_${++dynCounter}`;
  let choices: number[];
  if (typeof allowedModules === 'number') {
    choices = [allowedModules];
  } else if (Array.isArray(allowedModules) && allowedModules.length > 0) {
    const filtered = allowedModules.filter((m) => m >= 1 && m <= 7);
    choices = filtered.length > 0 ? filtered : [4, 5, 6, 7];
  } else {
    choices = [4, 4, 5, 6, 7];
  }
  const pickMod = pick(choices);

  if (pickMod <= 3) {
    const mode = pick(['swap', 'reassign'] as const);
    if (mode === 'swap') {
      const a = randInt(3, 25);
      let b = randInt(3, 25);
      if (b === a) b += 2;
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = ${a}, b = ${b};\n    a = a + b;\n    b = a - b;\n    a = a - b;\n    cout << a << " " << b;\n    return 0;\n}`;
      const r = runCppCode(code);
      return {
        chapterId: pickMod,
        trace: {
          id,
          titleEn: 'Fresh Trace: Arithmetic Swap',
          titleAr: 'تتبع جديد: تبديل قيمتين حسابيًا',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `a becomes ${a + b} → b = ${a + b} - ${b} = ${a} → a = ${a + b} - ${a} = ${b}. Output: "${r.stdout}".`,
          explanationAr: `تصبح a = ${a + b} ← ثم b = ${a} ← ثم a = ${b}. الناتج: "${r.stdout}".`,
        },
      };
    }
    const a0 = randInt(2, 18);
    const d0 = randInt(1, 9);
    const a1 = randInt(10, 35);
    const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = ${a0};\n    int b = a + ${d0};\n    a = ${a1};\n    cout << a << " " << b;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: pickMod,
      trace: {
        id,
        titleEn: 'Fresh Trace: Variable Reassignment',
        titleAr: 'تتبع جديد: إعادة إسناد المتغيرات',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `b copies ${a0} + ${d0} = ${a0 + d0} before a is overwritten with ${a1}. Output: "${r.stdout}".`,
        explanationAr: `ينسخ المتغير b القيمة ${a0 + d0} قبل تغيير a إلى ${a1}. الناتج: "${r.stdout}".`,
      },
    };
  }

  if (pickMod === 4) {
    const mode = pick(['div', 'inc', 'compound'] as const);
    if (mode === 'div') {
      const a = randInt(5, 29);
      const b = randInt(2, 6);
      const c = randInt(2, 7);
      const d = randInt(2, 4);
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = ${a}, b = ${b}, c = ${c};\n    cout << a / b + c * ${d} << " " << a % b;\n    return 0;\n}`;
      const r = runCppCode(code);
      return {
        chapterId: 4,
        trace: {
          id,
          titleEn: 'Fresh Trace: Integer Division & Modulo',
          titleAr: 'تتبع جديد: القسمة الصحيحة وباقي القسمة',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `${a} / ${b} truncates to ${Math.trunc(a / b)}. ${c} * ${d} = ${c * d}. Sum = ${Math.trunc(a / b) + c * d}. Modulo ${a} % ${b} = ${a % b}.`,
          explanationAr: `قسمة int تحذف الكسر: ${a} / ${b} = ${Math.trunc(a / b)}. ثم ${c} * ${d} = ${c * d}. المجموع = ${Math.trunc(a / b) + c * d}. وباقي القسمة ${a} % ${b} = ${a % b}.`,
        },
      };
    }
    if (mode === 'compound') {
      const x0 = randInt(6, 20);
      const y0 = randInt(3, 12);
      const dv = randInt(2, 5);
      const sub = randInt(1, 6);
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = ${x0}, y = ${y0};\n    x += y;\n    y = x / ${dv};\n    x -= ${sub};\n    cout << x << " " << y;\n    return 0;\n}`;
      const r = runCppCode(code);
      const x1 = x0 + y0;
      const y1 = Math.trunc(x1 / dv);
      const x2 = x1 - sub;
      return {
        chapterId: 4,
        trace: {
          id,
          titleEn: 'Fresh Trace: Compound Assignment & Division',
          titleAr: 'تتبع جديد: العوامل المركبة والقسمة الصحيحة',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `x += y → ${x1}, then y = ${x1} / ${dv} = ${y1} (truncated), then x -= ${sub} → ${x2}.`,
          explanationAr: `x += y تصبح ${x1}، ثم y = ${x1} / ${dv} = ${y1} (قسمة صحيحة)، ثم x -= ${sub} تصبح ${x2}.`,
        },
      };
    }
    const x0 = randInt(2, 18);
    const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = ${x0};\n    int a = x++;\n    int b = ++x;\n    cout << a << " " << b << " " << x;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 4,
      trace: {
        id,
        titleEn: 'Fresh Trace: Postfix vs Prefix ++',
        titleAr: 'تتبع جديد: الفرق بين x++ و ++x',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `x starts at ${x0}. a = x++ saves ${x0}, then x becomes ${x0 + 1}. b = ++x increments x to ${x0 + 2}, then assigns ${x0 + 2} to b.`,
        explanationAr: `x تبدأ بـ ${x0}. a = x++ تأخذ ${x0} أولًا ثم تزيد x إلى ${x0 + 1}. بعدها b = ++x تزيد x إلى ${x0 + 2} وتخزنها في b.`,
      },
    };
  }

  if (pickMod === 5) {
    const mode = pick(['switch', 'ifelse'] as const);
    if (mode === 'switch') {
      const start = randInt(1, 4);
      const breakAfter = pick([2, 3] as const);
      const letters = pick([
        ['A', 'B', 'C', 'D'],
        ['P', 'Q', 'R', 'S'],
        ['X', 'Y', 'Z', 'W'],
        ['1', '2', '3', '4'],
      ]);
      const b2 = breakAfter === 2 ? ' break;' : '';
      const b3 = breakAfter === 3 ? ' break;' : '';
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int k = ${start};\n    switch (k) {\n        case 1: cout << "${letters[0]}";\n        case 2: cout << "${letters[1]}";${b2}\n        case 3: cout << "${letters[2]}";${b3}\n        default: cout << "${letters[3]}";\n    }\n    return 0;\n}`;
      const r = runCppCode(code);
      return {
        chapterId: 5,
        trace: {
          id,
          titleEn: 'Fresh Trace: switch Fall-Through',
          titleAr: 'تتبع جديد: غياب break داخل switch',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `With k=${start}, execution enters case ${start} and falls through until a break or the end of switch → "${r.stdout}".`,
          explanationAr: `عند k=${start} يدخل التنفيذ عند case ${start} ويكمل تلقائيًا (Fall-through) حتى يجد break أو نهاية switch → "${r.stdout}".`,
        },
      };
    }
    const n = randInt(3, 35);
    const mod = pick([2, 3, 4, 5] as const);
    const thr = randInt(10, 26);
    const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = ${n};\n    if (n % ${mod} == 0) cout << n + 1;\n    else if (n >= ${thr}) cout << n - 2;\n    else cout << n * 2;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 5,
      trace: {
        id,
        titleEn: 'Fresh Trace: if / else if Branching',
        titleAr: 'تتبع جديد: مسار if / else if',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `Check n % ${mod} == 0 (${n % mod === 0}), then n >= ${thr} (${n >= thr}) → prints "${r.stdout}".`,
        explanationAr: `نفحص الشرط n % ${mod} == 0 (${n % mod === 0}) ثم n >= ${thr} (${n >= thr}) ← يطبع "${r.stdout}".`,
      },
    };
  }

  if (pickMod === 6) {
    const mode = pick(['continue', 'break', 'while'] as const);
    if (mode === 'continue') {
      const lim = randInt(4, 9);
      const skip = randInt(2, lim - 1);
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= ${lim}; i++) {\n        if (i == ${skip}) continue;\n        sum += i;\n    }\n    cout << sum;\n    return 0;\n}`;
      const r = runCppCode(code);
      return {
        chapterId: 6,
        trace: {
          id,
          titleEn: 'Fresh Trace: for-loop with continue',
          titleAr: 'تتبع جديد: حلقة for مع continue',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `Adds integers 1..${lim} skipping ${skip} → sum = ${r.stdout}.`,
          explanationAr: `يجمع الأعداد من 1 إلى ${lim} مع تخطي الرقم ${skip} ← الناتج = ${r.stdout}.`,
        },
      };
    }
    if (mode === 'break') {
      const lim = randInt(6, 12);
      const stop = randInt(3, lim - 1);
      const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= ${lim}; i++) {\n        if (i == ${stop}) break;\n        sum += i;\n    }\n    cout << sum;\n    return 0;\n}`;
      const r = runCppCode(code);
      return {
        chapterId: 6,
        trace: {
          id,
          titleEn: 'Fresh Trace: for-loop with break',
          titleAr: 'تتبع جديد: حلقة for مع break',
          code,
          stdin: '',
          expectedOutput: r.stdout,
          explanationEn: `Adds integers 1..${stop - 1} and exits the loop immediately when i == ${stop} → sum = ${r.stdout}.`,
          explanationAr: `يجمع الأعداد من 1 إلى ${stop - 1} ويخرج من الحلقة فورًا عند i == ${stop} ← الناتج = ${r.stdout}.`,
        },
      };
    }
    const start = randInt(1, 3);
    const lim = randInt(start + 4, start + 10);
    const code = `#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = ${start}, sum = 0;\n    while (i <= ${lim}) {\n        sum += i;\n        i += 2;\n    }\n    cout << sum;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 6,
      trace: {
        id,
        titleEn: 'Fresh Trace: while Accumulator (step 2)',
        titleAr: 'تتبع جديد: حلقة while بزيادة 2',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `Starts at i=${start}, adds i to sum, and increments i by 2 while i <= ${lim} → sum = ${r.stdout}.`,
        explanationAr: `تبدأ من i=${start} وتجمع القيمة على sum وتزيد i بمقدار 2 طالما i <= ${lim} ← الناتج = ${r.stdout}.`,
      },
    };
  }

  // Module 7: Functions, Defaults, <cmath>, Call by Value & Call by Reference
  const mode = pick(['refB', 'refA', 'returnFn', 'defaultParam', 'cmathCall'] as const);
  const x = randInt(2, 12);
  const y = randInt(2, 12);
  const p = randInt(2, 10);
  const q = randInt(2, 10);
  if (mode === 'defaultParam') {
    const def = randInt(2, 6);
    const code = `#include <iostream>\nusing namespace std;\n\nint calc(int a, int b = ${def}) {\n    return a + b * 2;\n}\n\nint main() {\n    cout << calc(${x}) << " " << calc(${x}, ${y});\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 7,
      trace: {
        id,
        titleEn: 'Fresh Trace: Default Function Argument',
        titleAr: 'تتبع جديد: المعامل الافتراضي للدالة',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `calc(${x}) uses default b=${def} → ${x + def * 2}. calc(${x}, ${y}) overrides b=${y} → ${x + y * 2}.`,
        explanationAr: `calc(${x}) يستخدم القيمة الافتراضية b=${def} ← ${x + def * 2}. و calc(${x}, ${y}) يمرر b=${y} ← ${x + y * 2}.`,
      },
    };
  }
  if (mode === 'cmathCall') {
    const exp = randInt(2, 5);
    const root = randInt(2, 9);
    const code = `#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    cout << pow(2, ${exp}) + sqrt(${root * root});\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 7,
      trace: {
        id,
        titleEn: 'Fresh Trace: <cmath> pow & sqrt',
        titleAr: 'تتبع جديد: دوال <cmath> (pow و sqrt)',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `pow(2, ${exp}) = ${Math.pow(2, exp)}, sqrt(${root * root}) = ${root} → sum = ${r.stdout}.`,
        explanationAr: `pow(2, ${exp}) = ${Math.pow(2, exp)} و sqrt(${root * root}) = ${root} ← المجموع = ${r.stdout}.`,
      },
    };
  }
  if (mode === 'refB') {
    const code = `#include <iostream>\nusing namespace std;\n\nvoid modify(int a, int& b) {\n    a += ${p};\n    b += ${q};\n}\n\nint main() {\n    int x = ${x}, y = ${y};\n    modify(x, y);\n    cout << x << " " << y;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 7,
      trace: {
        id,
        titleEn: 'Fresh Trace: Call by Value vs Reference',
        titleAr: 'تتبع جديد: الاستدعاء بالقيمة والمرجع',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `'a' is a copy (value), so x stays ${x}. 'b' is a reference (&), so y changes from ${y} to ${y + q}.`,
        explanationAr: `المعامل 'a' نسخة مستقلة (Value) فتبقى x = ${x}. بينما 'b' مرجع (&) للأصل فتتغير y من ${y} إلى ${y + q}.`,
      },
    };
  }
  if (mode === 'refA') {
    const code = `#include <iostream>\nusing namespace std;\n\nvoid modify(int& a, int b) {\n    a += ${p};\n    b += ${q};\n}\n\nint main() {\n    int x = ${x}, y = ${y};\n    modify(x, y);\n    cout << x << " " << y;\n    return 0;\n}`;
    const r = runCppCode(code);
    return {
      chapterId: 7,
      trace: {
        id,
        titleEn: 'Fresh Trace: Reference vs Value Parameters',
        titleAr: 'تتبع جديد: المرجع أولًا ثم القيمة',
        code,
        stdin: '',
        expectedOutput: r.stdout,
        explanationEn: `'a' is a reference (&), so x changes from ${x} to ${x + p}. 'b' is a copy (value), so y stays ${y}.`,
        explanationAr: `المعامل 'a' مرجع (&) فتتغير x من ${x} إلى ${x + p}. بينما 'b' نسخة مستقلة (Value) فتبقى y = ${y}.`,
      },
    };
  }
  const code = `#include <iostream>\nusing namespace std;\n\nint calc(int a, int b) {\n    return a * 2 + b;\n}\n\nint main() {\n    int r = calc(${x}, ${y});\n    cout << r;\n    return 0;\n}`;
  const r = runCppCode(code);
  return {
    chapterId: 7,
    trace: {
      id,
      titleEn: 'Fresh Trace: Function Return Value',
      titleAr: 'تتبع جديد: القيمة المرجعة من دالة',
      code,
      stdin: '',
      expectedOutput: r.stdout,
      explanationEn: `calc(${x}, ${y}) returns ${x} * 2 + ${y} = ${r.stdout}.`,
      explanationAr: `الدالة calc(${x}, ${y}) تعيد ${x} × 2 + ${y} = ${r.stdout}.`,
    },
  };
}

export function generateFreshCppTrace(allowedModules?: number | number[]): CppOutputChallenge {
  return generateCppTraceWithChapter(allowedModules).trace;
}

function genCppQuizQuestion(allowedCppIds?: number[]): QuizQuestion {
  const { trace: tr, chapterId } = generateCppTraceWithChapter(allowedCppIds);
  const out = tr.expectedOutput.trim();
  const num = Number(out);
  let candidates: string[];
  if (!Number.isNaN(num) && !out.includes(' ')) {
    candidates = [String(num + 1), String(num - 1), String(num + 2), String(num + 3), String(num * 2)];
  } else if (out.includes(' ')) {
    const parts = out.split(' ').map(Number);
    if (parts.every((p) => !Number.isNaN(p))) {
      candidates = [
        parts.map((p, i) => (i === 0 ? p + 3 : p)).join(' '),
        parts.map((p, i) => (i === parts.length - 1 ? p - 2 : p)).join(' '),
        parts.map((p, i) => (i === 0 ? p + 1 : p)).join(' '),
        parts.map((p, i) => (i === parts.length - 1 ? p + 2 : p)).join(' '),
        parts.map((p) => p + 2).join(' '),
        parts.slice().reverse().join(' '),
      ];
    } else {
      candidates = [out + '1', '0', 'Error', 'None'];
    }
  } else {
    const pool = ['AB', 'BC', 'CD', 'ABC', 'BCD', 'PQ', 'QR', 'XY', 'YZ', '12', '23', '34'];
    candidates = [out + 'D', out[0] ?? 'A', ...pool].filter((x) => x !== out);
  }
  const d = uniqueOptions(out, candidates);
  return {
    id: tr.id,
    chapterId,
    track: 'cpp',
    sourceTag: 'dynamic',
    questionEn: `What is the exact output of this C++ program?`,
    questionAr: `ما هو الناتج (Output) الصحيح لهذا البرنامج؟`,
    codeSnippet: tr.code,
    optionsEn: d.options,
    optionsAr: d.options,
    correctIndex: d.correctIndex,
    explanationEn: tr.explanationEn,
    explanationAr: tr.explanationAr,
  };
}

export function generateDynamicQuestions(
  chapterIds: number[],
  count: number,
  excludeFingerprints?: Set<string>
): QuizQuestion[] {
  const allow = new Set(chapterIds);
  const cppIds = chapterIds.filter((id) => id >= 1 && id <= 7);
  const gens: (() => QuizQuestion)[] = [];
  if (allow.has(11)) gens.push(genConversionQuestion, genConversionQuestion);
  if (allow.has(12)) gens.push(genArithmeticQuestion);
  if (allow.has(13)) gens.push(genLogicQuestion);
  if (cppIds.length > 0) {
    gens.push(
      () => genCppQuizQuestion(cppIds),
      () => genCppQuizQuestion(cppIds)
    );
  }
  if (gens.length === 0) {
    gens.push(genConversionQuestion, () => genCppQuizQuestion([4, 5, 6, 7]));
  }

  const used = new Set<string>(excludeFingerprints ?? []);
  const out: QuizQuestion[] = [];
  const maxAttempts = Math.max(count * 30, 120);
  let attempt = 0;

  while (out.length < count && attempt < maxAttempts) {
    const q = gens[attempt % gens.length]();
    attempt += 1;
    const fp = getQuestionFingerprint(q);
    if (used.has(fp)) continue;
    used.add(fp);
    out.push(q);
  }

  return out;
}
