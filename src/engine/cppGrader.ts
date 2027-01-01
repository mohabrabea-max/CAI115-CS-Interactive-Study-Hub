import { normalizeOutput, runCppCode, type CppDiagnostic, type CppRunResult } from './cppEngine';
import type { CppScratchTestCase } from '../types/course';

export interface CppRequirePattern {
  pattern: string;
  labelEn: string;
  labelAr: string;
}

export interface CppTestCaseReport {
  testCase: CppScratchTestCase;
  passed: boolean;
  runResult: CppRunResult;
  reasonEn?: string;
  reasonAr?: string;
}

export interface CppGradeReport {
  passedAll: boolean;
  passedCount: number;
  totalCount: number;
  compiledOk: boolean;
  emptyCode: boolean;
  diagnostics: CppDiagnostic[];
  missingPatterns: { labelEn: string; labelAr: string }[];
  cases: CppTestCaseReport[];
}

export function stripCppComments(source: string): string {
  let out = '';
  let i = 0;
  let inStr = false;
  let inChar = false;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];
    if (inStr) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === '"') inStr = false;
      i++;
      continue;
    }
    if (inChar) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === "'") inChar = false;
      i++;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === "'") {
      inChar = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < source.length && source[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isNumericToken(tok: string): boolean {
  return /^-?\d+(?:\.\d+)?$/.test(tok.trim());
}

function matchTestCaseOutput(
  stdout: string,
  tc: CppScratchTestCase
): { passed: boolean; reasonEn?: string; reasonAr?: string } {
  const normActual = normalizeOutput(stdout);

  if (tc.matchMode === 'exact') {
    const normExp = normalizeOutput(tc.expectedDisplay);
    if (normActual === normExp) return { passed: true };
    return {
      passed: false,
      reasonEn: `Expected exact output "${normExp}" but got "${normActual || '(empty)'}".`,
      reasonAr: `المتوقع بالضبط "${normExp}" لكن الناتج الفعلي "${normActual || '(فارغ)'}".`,
    };
  }

  if (tc.matchMode === 'regex') {
    if (!tc.regex) return { passed: true };
    const re = new RegExp(tc.regex, 'i');
    if (re.test(normActual)) return { passed: true };
    return {
      passed: false,
      reasonEn: `Output did not match expected result (${tc.expectedDisplay}).`,
      reasonAr: `الناتج لم يطابق القيمة المتوقعة (${tc.expectedDisplay}).`,
    };
  }

  // matchMode === 'tokens'
  if (tc.forbiddenTokens && tc.forbiddenTokens.length > 0) {
    for (const bad of tc.forbiddenTokens) {
      const badRe = new RegExp(`(?<![A-Za-z0-9_])${escapeRegExp(bad)}(?![A-Za-z0-9_])`, 'i');
      if (badRe.test(normActual)) {
        return {
          passed: false,
          reasonEn: `Output unexpectedly contained "${bad}".`,
          reasonAr: `الناتج احتوى على كلمة غير متوقعة "${bad}".`,
        };
      }
    }
  }

  const expected = tc.expectedTokens ?? [];
  const lower = normActual.toLowerCase();
  const numMatches: { val: number; start: number; end: number }[] = [];
  const numRe = /-?\d+(?:\.\d+)?/g;
  let m: RegExpExecArray | null;
  while ((m = numRe.exec(normActual)) !== null) {
    numMatches.push({
      val: parseFloat(m[0]),
      start: m.index,
      end: m.index + m[0].length,
    });
  }

  let cursor = 0;
  for (const tok of expected) {
    if (isNumericToken(tok)) {
      const targetVal = parseFloat(tok);
      const found = numMatches.find(
        (nm) =>
          (!tc.orderedTokens || nm.start >= cursor) &&
          Math.abs(nm.val - targetVal) < 1e-4
      );
      if (!found) {
        return {
          passed: false,
          reasonEn: tc.orderedTokens
            ? `Expected value ${tok} in the required order, but output was "${normActual || '(empty)'}".`
            : `Expected numeric value ${tok} in output, but got "${normActual || '(empty)'}".`,
          reasonAr: tc.orderedTokens
            ? `المتوقع ظهور القيمة ${tok} بالترتيب الصحيح، لكن الناتج كان "${normActual || '(فارغ)'}".`
            : `المتوقع ظهور الرقم ${tok} في الناتج، لكن الناتج كان "${normActual || '(فارغ)'}".`,
        };
      }
      if (tc.orderedTokens) cursor = found.end;
    } else {
      const needle = tok.toLowerCase();
      const idx = lower.indexOf(needle, tc.orderedTokens ? cursor : 0);
      if (idx === -1) {
        return {
          passed: false,
          reasonEn: `Expected "${tok}" in output, but got "${normActual || '(empty)'}".`,
          reasonAr: `المتوقع ظهور "${tok}" في الناتج، لكن الناتج كان "${normActual || '(فارغ)'}".`,
        };
      }
      if (tc.orderedTokens) cursor = idx + needle.length;
    }
  }

  return { passed: true };
}

export function gradeCppChallenge(
  code: string,
  testCases: CppScratchTestCase[],
  requirePatterns?: CppRequirePattern[]
): CppGradeReport {
  if (!code.trim()) {
    const emptyDiag: CppDiagnostic = {
      line: 1,
      severity: 'error',
      messageEn: 'Editor is empty! Write your C++ program first, then click Run or Submit.',
      messageAr: 'المحرر فاضي! اكتب برنامج الـ C++ أولًا ثم اضغط تشغيل أو تصحيح.',
    };
    return {
      passedAll: false,
      passedCount: 0,
      totalCount: testCases.length,
      compiledOk: false,
      emptyCode: true,
      diagnostics: [emptyDiag],
      missingPatterns: [],
      cases: [],
    };
  }

  const stripped = stripCppComments(code);
  const missingPatterns: { labelEn: string; labelAr: string }[] = [];
  if (requirePatterns) {
    for (const rp of requirePatterns) {
      if (!new RegExp(rp.pattern, 'i').test(stripped)) {
        missingPatterns.push({ labelEn: rp.labelEn, labelAr: rp.labelAr });
      }
    }
  }

  const cases: CppTestCaseReport[] = [];
  let compiledOk = true;
  let diagnostics: CppDiagnostic[] = [];
  let passedCount = 0;

  for (const tc of testCases) {
    const res = runCppCode(code, tc.stdin);
    if (!res.ok) {
      compiledOk = false;
      if (diagnostics.length === 0) diagnostics = res.diagnostics;
      const firstErr = res.diagnostics.find((d) => d.severity === 'error');
      cases.push({
        testCase: tc,
        passed: false,
        runResult: res,
        reasonEn: firstErr ? `Line ${firstErr.line}: ${firstErr.messageEn}` : 'Compilation or runtime error.',
        reasonAr: firstErr ? `سطر ${firstErr.line}: ${firstErr.messageAr}` : 'حدث خطأ في الترجمة أو التشغيل.',
      });
    } else {
      if (diagnostics.length === 0 && res.diagnostics.length > 0) {
        diagnostics = res.diagnostics;
      }
      const match = matchTestCaseOutput(res.stdout, tc);
      if (match.passed) passedCount += 1;
      cases.push({
        testCase: tc,
        passed: match.passed,
        runResult: res,
        reasonEn: match.reasonEn,
        reasonAr: match.reasonAr,
      });
    }
  }

  const passedAll = compiledOk && passedCount === testCases.length && missingPatterns.length === 0;
  return {
    passedAll,
    passedCount,
    totalCount: testCases.length,
    compiledOk,
    emptyCode: false,
    diagnostics,
    missingPatterns,
    cases,
  };
}
