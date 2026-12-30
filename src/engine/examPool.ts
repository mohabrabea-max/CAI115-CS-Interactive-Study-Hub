import type { QuestionSourceTag, QuizQuestion } from '../types/course';

export type ExamMode = 'midterm' | 'cpp' | 'cs' | 'final' | 'completed';

/**
 * Filters the static question bank for a given mock exam mode.
 * CRITICAL RULE: Official Midterm Exam questions (Midtearm Exam.pdf / Model Answer.pdf)
 * MUST ALWAYS be strictly excluded from 'midterm' mock exam mode, while remaining available
 * in Module Quizzes, C++ Mastery, Core CS, Full Final, and Completed Modules Final.
 */
export function filterMockExamPool(
  allQuestions: QuizQuestion[],
  mode: ExamMode,
  chapterIds: number[]
): QuizQuestion[] {
  const allowed = new Set(chapterIds);
  return allQuestions.filter((q) => {
    if (!allowed.has(q.chapterId)) return false;
    if (mode === 'midterm' && (q.excludeFromMidtermMock === true || q.sourceTag === 'midterm-exam')) {
      return false;
    }
    return true;
  });
}

function normalizePromptText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*(?:base\s*\d+|grouping|bridge|4\s*bits|hint:)[^)]*\)/gi, '')
    .replace(/[:?.,;'"`!]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Produces a canonical fingerprint for a quiz question so that two identical
 * or equivalent questions (e.g., static q11-1 and dynamic dec2bin(45), or two
 * dynamic traces with identical code) can never appear in the same exam.
 */
export function getQuestionFingerprint(q: QuizQuestion): string {
  const qPart = normalizePromptText(q.questionEn);
  const codePart = q.codeSnippet
    ? q.codeSnippet.toLowerCase().replace(/\s+/g, ' ').trim()
    : '';
  return `${qPart}||${codePart}`;
}

function shuffleLocal<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface BuildMockExamParams {
  allQuestions: QuizQuestion[];
  mode: ExamMode;
  chapterIds: number[];
  examLen: number;
  mixDynamic: boolean;
  seenIds: string[];
  generateDynamic: (
    chapterIds: number[],
    count: number,
    excludeFingerprints: Set<string>
  ) => QuizQuestion[];
}

export function buildMockExam({
  allQuestions,
  mode,
  chapterIds,
  examLen,
  mixDynamic,
  seenIds,
  generateDynamic,
}: BuildMockExamParams): QuizQuestion[] {
  const seenSet = new Set(seenIds);
  const poolAll = filterMockExamPool(allQuestions, mode, chapterIds);
  const unseen = shuffleLocal(poolAll.filter((q) => !seenSet.has(q.id)));
  const seen = shuffleLocal(poolAll.filter((q) => seenSet.has(q.id)));
  const ordered = [...unseen, ...seen];

  const usedIds = new Set<string>();
  const usedFingerprints = new Set<string>();
  const dedupedStatic: QuizQuestion[] = [];

  for (const q of ordered) {
    const fp = getQuestionFingerprint(q);
    if (usedIds.has(q.id) || usedFingerprints.has(fp)) continue;
    usedIds.add(q.id);
    usedFingerprints.add(fp);
    dedupedStatic.push(q);
  }

  let statPicked: QuizQuestion[];
  let picked: QuizQuestion[];

  if (mixDynamic) {
    const dynTarget = Math.max(3, Math.floor(examLen * 0.3));
    const statCount = Math.min(Math.max(0, examLen - dynTarget), dedupedStatic.length);
    statPicked = dedupedStatic.slice(0, statCount);
    const statUsedIds = new Set(statPicked.map((q) => q.id));
    const statUsedFps = new Set(statPicked.map(getQuestionFingerprint));
    const remaining = Math.max(0, examLen - statPicked.length);
    const dynRaw = remaining > 0 ? generateDynamic(chapterIds, remaining, new Set(statUsedFps)) : [];

    const dynAccepted: QuizQuestion[] = [];
    for (const dq of dynRaw) {
      const fp = getQuestionFingerprint(dq);
      if (statUsedIds.has(dq.id) || statUsedFps.has(fp)) continue;
      statUsedIds.add(dq.id);
      statUsedFps.add(fp);
      dynAccepted.push(dq);
    }
    picked = shuffleLocal([...statPicked, ...dynAccepted]);
  } else {
    statPicked = dedupedStatic.slice(0, Math.min(examLen, dedupedStatic.length));
    picked = shuffleLocal(statPicked);
  }

  return picked;
}

export interface SourceBadgeMeta {
  label: string;
  className: string;
}

const SOURCE_STYLES: Record<QuestionSourceTag, string> = {
  pdf: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25',
  lab: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/25',
  sheet: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25',
  assignment: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/25',
  quiz: 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border border-fuchsia-500/30',
  revision: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30',
  'midterm-exam': 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30',
  dynamic: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25',
};

export function getSourceMeta(q: QuizQuestion, isBi: boolean): SourceBadgeMeta {
  const tag: QuestionSourceTag = q.sourceTag ?? 'pdf';
  if (tag === 'dynamic') {
    return { label: isBi ? 'مولّد ديناميكي · Fresh' : 'Fresh Generated', className: SOURCE_STYLES.dynamic };
  }
  if (tag === 'midterm-exam') {
    return { label: q.sourceLabel ?? (isBi ? 'امتحان الميدتيرم الرسمي' : 'Official Midterm'), className: SOURCE_STYLES['midterm-exam'] };
  }
  if (tag === 'revision') {
    return { label: q.sourceLabel ?? (isBi ? 'شيت المراجعة' : 'Revision Sheet'), className: SOURCE_STYLES.revision };
  }
  if (tag === 'assignment') {
    return { label: q.sourceLabel ?? (isBi ? 'واجب / أسينمنت' : 'Assignment'), className: SOURCE_STYLES.assignment };
  }
  if (tag === 'quiz') {
    return { label: q.sourceLabel ?? (isBi ? 'كويز رسمي' : 'Official Quiz'), className: SOURCE_STYLES.quiz };
  }
  if (tag === 'sheet') {
    return { label: q.sourceLabel ?? (isBi ? 'شيت تدريب' : 'Practice Sheet'), className: SOURCE_STYLES.sheet };
  }
  if (tag === 'lab') {
    return { label: q.sourceLabel ?? (isBi ? 'لاب عملي' : 'Practical Lab'), className: SOURCE_STYLES.lab };
  }
  return { label: q.sourceLabel ?? (isBi ? 'محاضرة رسمية' : 'Lecture PDF'), className: SOURCE_STYLES.pdf };
}
