import type { RevisionExamState } from '../types/course';
import type { RevisionItem, RevisionSection } from '../data/revisionSheetExam';
import { gradeCppChallenge, type CppGradeReport } from './cppGrader';
import { normalizeOutput } from './cppEngine';

export interface RevisionItemGrade {
  itemId: string;
  earned: number;
  max: number;
  isCorrect: boolean;
  isAnswered: boolean;
  cppReport?: CppGradeReport;
}

export interface RevisionSectionGrade {
  sectionId: string;
  code: string;
  earned: number;
  max: number;
  percentage: number;
  answeredCount: number;
  totalItems: number;
  items: Record<string, RevisionItemGrade>;
}

export interface GpaScaleRow {
  minPct: number;
  letter: string;
  gpa: number;
  labelEn: string;
  labelAr: string;
  colorClass: string;
}

export const GPA_SCALE_TABLE: GpaScaleRow[] = [
  { minPct: 97, letter: 'A+', gpa: 4.0, labelEn: 'High Distinction', labelAr: 'امتياز مرتفع', colorClass: 'text-emerald-400' },
  { minPct: 93, letter: 'A', gpa: 4.0, labelEn: 'Excellent', labelAr: 'امتياز', colorClass: 'text-emerald-400' },
  { minPct: 89, letter: 'A-', gpa: 3.7, labelEn: 'Excellent-', labelAr: 'امتياز منخفض', colorClass: 'text-emerald-300' },
  { minPct: 84, letter: 'B+', gpa: 3.3, labelEn: 'Very Good+', labelAr: 'جيد جدًا مرتفع', colorClass: 'text-cyan-400' },
  { minPct: 80, letter: 'B', gpa: 3.0, labelEn: 'Very Good', labelAr: 'جيد جدًا', colorClass: 'text-cyan-400' },
  { minPct: 76, letter: 'B-', gpa: 2.7, labelEn: 'Very Good-', labelAr: 'جيد جدًا منخفض', colorClass: 'text-sky-400' },
  { minPct: 73, letter: 'C+', gpa: 2.3, labelEn: 'Good+', labelAr: 'جيد مرتفع', colorClass: 'text-amber-300' },
  { minPct: 70, letter: 'C', gpa: 2.0, labelEn: 'Good', labelAr: 'جيد', colorClass: 'text-amber-400' },
  { minPct: 67, letter: 'C-', gpa: 1.7, labelEn: 'Good-', labelAr: 'جيد منخفض', colorClass: 'text-amber-400' },
  { minPct: 64, letter: 'D+', gpa: 1.3, labelEn: 'Pass+', labelAr: 'مقبول مرتفع', colorClass: 'text-orange-400' },
  { minPct: 60, letter: 'D', gpa: 1.0, labelEn: 'Pass', labelAr: 'مقبول', colorClass: 'text-orange-400' },
  { minPct: 0, letter: 'F', gpa: 0.0, labelEn: 'Fail', labelAr: 'راسب', colorClass: 'text-rose-400' },
];

export interface GpaResult {
  percentage: number;
  letter: string;
  gpa: number;
  labelEn: string;
  labelAr: string;
  colorClass: string;
}

export function calculateGpaAndGrade(percentage: number): GpaResult {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(percentage) ? percentage : 0));
  const rounded = Math.round(clamped * 100) / 100;
  for (const row of GPA_SCALE_TABLE) {
    if (rounded >= row.minPct) {
      return {
        percentage: rounded,
        letter: row.letter,
        gpa: row.gpa,
        labelEn: row.labelEn,
        labelAr: row.labelAr,
        colorClass: row.colorClass,
      };
    }
  }
  const last = GPA_SCALE_TABLE[GPA_SCALE_TABLE.length - 1];
  return {
    percentage: rounded,
    letter: last.letter,
    gpa: last.gpa,
    labelEn: last.labelEn,
    labelAr: last.labelAr,
    colorClass: last.colorClass,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function normalizeConversionAnswer(raw: string, base: 2 | 8 | 10 | 16): string {
  let s = raw.trim().replace(/\s+/g, '');
  if (!s) return '';

  // Strip surrounding (value)2 / (value)₈ / (value)16 / (value)_2
  const parenMatch = s.match(/^\(([^()]+)\)(?:_?(?:2|8|10|16|[₂₈₁₀₆]+))?$/i);
  if (parenMatch) s = parenMatch[1];

  // Strip trailing subscript digits (e.g., 101101₂)
  s = s.replace(/[₂₈₁₀₆]+$/g, '');

  // Strip common prefixes
  if (base === 2) s = s.replace(/^0b/i, '');
  if (base === 8) s = s.replace(/^0o/i, '');
  if (base === 16) s = s.replace(/^0x/i, '');

  s = s.toUpperCase();

  // Split integer & fraction parts
  const parts = s.split('.');
  if (parts.length > 2) return s;

  let intPart = parts[0].replace(/^0+(?=[0-9A-F])/, '');
  if (intPart === '') intPart = '0';

  if (parts.length === 1) return intPart;
  const fracPart = parts[1].replace(/0+$/, '');
  return fracPart ? `${intPart}.${fracPart}` : intPart;
}

export function normalizeBinaryMathAnswer(raw: string): string {
  let s = raw.trim().replace(/\s+/g, '');
  if (!s) return '';

  // Normalize unicode minus
  s = s.replace(/[−–—]/g, '-');
  const parenMatch = s.match(/^([+-]?)\(([^()]+)\)(?:_?(?:2|₂))?$/);
  if (parenMatch) s = parenMatch[1] + parenMatch[2];
  s = s.replace(/₂$/g, '');

  let sign = '';
  if (s.startsWith('-')) {
    sign = '-';
    s = s.slice(1);
  } else if (s.startsWith('+')) {
    s = s.slice(1);
  }
  s = s.replace(/^0b/i, '');

  const parts = s.split('.');
  if (parts.length > 2) return sign + s;

  let intPart = parts[0].replace(/^0+(?=[01])/, '');
  if (intPart === '') intPart = '0';
  const fracPart = parts[1] ? parts[1].replace(/0+$/, '') : '';
  const body = fracPart ? `${intPart}.${fracPart}` : intPart;
  return body === '0' ? '0' : sign + body;
}

export function isRevisionItemAnswered(item: RevisionItem, state: RevisionExamState): boolean {
  switch (item.kind) {
    case 'conversion':
    case 'complement':
    case 'binary-math':
    case 'fill':
    case 'output-trace':
      return Boolean((state.textAnswers[item.id] ?? '').trim());
    case 'mcq':
    case 'tf':
      return state.choiceAnswers[item.id] !== undefined;
    case 'gate-id': {
      const g = state.gateAnswers[item.id];
      return Boolean(g?.name || g?.expr);
    }
    case 'circuit': {
      const c = state.circuitAnswers[item.id];
      return Boolean(
        c?.x1 || c?.x2 || c?.y || (c?.table && Object.keys(c.table).length > 0)
      );
    }
    case 'flowchart': {
      const f = state.flowchartAnswers[item.id];
      return Boolean(
        f?.formulaIdx !== undefined || (f?.symbols && Object.keys(f.symbols).length > 0)
      );
    }
    case 'cpp-code':
      return Boolean((state.codeAnswers[item.id] ?? '').trim());
  }
}

export function gradeRevisionItem(item: RevisionItem, state: RevisionExamState): RevisionItemGrade {
  const isAnswered = isRevisionItemAnswered(item, state);

  switch (item.kind) {
    case 'conversion': {
      const user = normalizeConversionAnswer(state.textAnswers[item.id] ?? '', item.targetBase);
      const exp = normalizeConversionAnswer(item.expected, item.targetBase);
      const ok = user !== '' && user === exp;
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'complement': {
      // Bit-width & leading zeros MUST match exactly!
      const user = (state.textAnswers[item.id] ?? '').trim().replace(/\s+/g, '');
      const ok = user === item.expected;
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'binary-math': {
      const user = normalizeBinaryMathAnswer(state.textAnswers[item.id] ?? '');
      const exp = normalizeBinaryMathAnswer(item.expected);
      const ok = user !== '' && user === exp;
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'mcq':
    case 'tf': {
      const ok = state.choiceAnswers[item.id] === item.correctIndex;
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'fill': {
      const user = (state.textAnswers[item.id] ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
      const ok =
        user !== '' &&
        item.acceptedAnswers.some((acc) => acc.toLowerCase() === user);
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'gate-id': {
      const g = state.gateAnswers[item.id] ?? {};
      const nameOk = g.name === item.expectedName;
      const exprOk = g.expr === item.expectedExpr;
      const earned = (nameOk ? 0.5 : 0) + (exprOk ? 0.5 : 0);
      return {
        itemId: item.id,
        earned: round2(earned * item.points),
        max: item.points,
        isCorrect: nameOk && exprOk,
        isAnswered,
      };
    }
    case 'circuit': {
      const c = state.circuitAnswers[item.id] ?? {};
      let earned = 0;
      if (c.x1 === item.expectedX1) earned += 0.5;
      if (c.x2 === item.expectedX2) earned += 0.5;
      if (c.y === item.expectedY) earned += 0.5;

      let rightCells = 0;
      const totalCells = item.truthTable.length * 3; // 24 cells
      const tbl = c.table ?? {};
      item.truthTable.forEach((row, rIdx) => {
        if (tbl[`${rIdx}_x1`] === row.x1) rightCells++;
        if (tbl[`${rIdx}_x2`] === row.x2) rightCells++;
        if (tbl[`${rIdx}_y`] === row.y) rightCells++;
      });
      earned += (rightCells / totalCells) * 2.5;
      const roundedEarned = round2(earned);
      const isCorrect =
        c.x1 === item.expectedX1 &&
        c.x2 === item.expectedX2 &&
        c.y === item.expectedY &&
        rightCells === totalCells;
      return {
        itemId: item.id,
        earned: roundedEarned,
        max: item.points,
        isCorrect,
        isAnswered,
      };
    }
    case 'output-trace': {
      const user = normalizeOutput(state.textAnswers[item.id] ?? '').trim().toLowerCase();
      const exp = normalizeOutput(item.expected).trim().toLowerCase();
      const ok = user !== '' && user === exp;
      return { itemId: item.id, earned: ok ? item.points : 0, max: item.points, isCorrect: ok, isAnswered };
    }
    case 'flowchart': {
      const f = state.flowchartAnswers[item.id] ?? {};
      const syms = f.symbols ?? {};
      let rightParts = 0;
      const totalParts = item.stages.length + 1;
      item.stages.forEach((st, idx) => {
        if (syms[idx] === st.expectedSymbol) rightParts++;
      });
      if (f.formulaIdx === item.correctFormulaIdx) rightParts++;
      const earned = round2((rightParts / totalParts) * item.points);
      return {
        itemId: item.id,
        earned,
        max: item.points,
        isCorrect: rightParts === totalParts,
        isAnswered,
      };
    }
    case 'cpp-code': {
      const code = state.codeAnswers[item.id] ?? '';
      const report = gradeCppChallenge(code, item.testCases, item.requirePatterns);
      let earned = 0;
      if (report.passedAll) {
        earned = item.points;
      } else if (!report.emptyCode && report.compiledOk && report.totalCount > 0) {
        const baseRatio = report.passedCount / report.totalCount;
        const patternPenalty = report.missingPatterns.length > 0 ? 0.2 : 0;
        earned = round2(Math.max(0, baseRatio - patternPenalty) * item.points);
      }
      return {
        itemId: item.id,
        earned,
        max: item.points,
        isCorrect: report.passedAll,
        isAnswered,
        cppReport: report,
      };
    }
  }
}

export function gradeRevisionSection(
  section: RevisionSection,
  state: RevisionExamState
): RevisionSectionGrade {
  const items: Record<string, RevisionItemGrade> = {};
  let earned = 0;
  let max = 0;
  let answeredCount = 0;

  for (const item of section.items) {
    const res = gradeRevisionItem(item, state);
    items[item.id] = res;
    earned += res.earned;
    max += res.max;
    if (res.isAnswered) answeredCount++;
  }

  const roundedEarned = round2(earned);
  const roundedMax = round2(max);
  const percentage = roundedMax > 0 ? round2((roundedEarned / roundedMax) * 100) : 0;

  return {
    sectionId: section.id,
    code: section.code,
    earned: roundedEarned,
    max: roundedMax,
    percentage,
    answeredCount,
    totalItems: section.items.length,
    items,
  };
}

export interface FullRevisionExamGrade {
  earned: number;
  max: number;
  percentage: number;
  gpaResult: GpaResult;
  answeredCount: number;
  totalItems: number;
  sections: RevisionSectionGrade[];
}

export function gradeFullRevisionExam(
  sections: RevisionSection[],
  state: RevisionExamState
): FullRevisionExamGrade {
  const gradedSections = sections.map((sec) => gradeRevisionSection(sec, state));
  const earned = round2(gradedSections.reduce((a, s) => a + s.earned, 0));
  const max = round2(gradedSections.reduce((a, s) => a + s.max, 0));
  const answeredCount = gradedSections.reduce((a, s) => a + s.answeredCount, 0);
  const totalItems = gradedSections.reduce((a, s) => a + s.totalItems, 0);
  const percentage = max > 0 ? round2((earned / max) * 100) : 0;
  const gpaResult = calculateGpaAndGrade(percentage);

  return {
    earned,
    max,
    percentage,
    gpaResult,
    answeredCount,
    totalItems,
    sections: gradedSections,
  };
}
