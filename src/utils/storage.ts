import type { LangMode, RevisionExamState, StudyProgress, ThemeMode } from '../types/course';

const STORAGE_KEY = 'cai115_study_hub_v1';
const THEME_KEY = 'cai115_theme_v1';
const LANG_KEY = 'cai115_lang_v1';

export const DEFAULT_REVISION_EXAM: RevisionExamState = {
  activeSectionId: 'sec_a',
  textAnswers: {},
  choiceAnswers: {},
  gateAnswers: {},
  circuitAnswers: {},
  flowchartAnswers: {},
  codeAnswers: {},
  submittedSections: [],
  finalSubmitted: false,
};

function hydrateRevisionExam(raw: unknown): RevisionExamState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_REVISION_EXAM };
  const r = raw as Partial<RevisionExamState>;
  return {
    activeSectionId: typeof r.activeSectionId === 'string' && r.activeSectionId ? r.activeSectionId : 'sec_a',
    textAnswers: r.textAnswers && typeof r.textAnswers === 'object' ? r.textAnswers : {},
    choiceAnswers: r.choiceAnswers && typeof r.choiceAnswers === 'object' ? r.choiceAnswers : {},
    gateAnswers: r.gateAnswers && typeof r.gateAnswers === 'object' ? r.gateAnswers : {},
    circuitAnswers: r.circuitAnswers && typeof r.circuitAnswers === 'object' ? r.circuitAnswers : {},
    flowchartAnswers: r.flowchartAnswers && typeof r.flowchartAnswers === 'object' ? r.flowchartAnswers : {},
    codeAnswers: r.codeAnswers && typeof r.codeAnswers === 'object' ? r.codeAnswers : {},
    submittedSections: Array.isArray(r.submittedSections) ? r.submittedSections : [],
    finalSubmitted: Boolean(r.finalSubmitted),
    finalSubmittedAt: typeof r.finalSubmittedAt === 'string' ? r.finalSubmittedAt : undefined,
    lastSavedAt: typeof r.lastSavedAt === 'string' ? r.lastSavedAt : undefined,
  };
}

export function loadTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // ignore
  }
  return 'dark';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function loadLang(): LangMode {
  try {
    const raw = window.localStorage.getItem(LANG_KEY);
    if (raw === 'bilingual' || raw === 'en') return raw;
  } catch {
    // ignore
  }
  return 'bilingual';
}

export function saveLang(lang: LangMode): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export const DEFAULT_PROGRESS: StudyProgress = {
  completedChapters: [],
  checkedItems: {},
  quizScores: {},
  solvedDebugIds: [],
  solvedOutputIds: [],
  solvedScratchIds: [],
  scratchDrafts: {},
  essaySelfGrades: {},
  bookmarks: [],
  notes: {},
  mockExamHistory: [],
  revisionExam: { ...DEFAULT_REVISION_EXAM },
};

export function loadProgress(): StudyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, revisionExam: { ...DEFAULT_REVISION_EXAM } };
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      checkedItems: parsed.checkedItems && typeof parsed.checkedItems === 'object' ? parsed.checkedItems : {},
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      solvedDebugIds: Array.isArray(parsed.solvedDebugIds) ? parsed.solvedDebugIds : [],
      solvedOutputIds: Array.isArray(parsed.solvedOutputIds) ? parsed.solvedOutputIds : [],
      solvedScratchIds: Array.isArray(parsed.solvedScratchIds) ? parsed.solvedScratchIds : [],
      scratchDrafts: parsed.scratchDrafts && typeof parsed.scratchDrafts === 'object' ? parsed.scratchDrafts : {},
      essaySelfGrades:
        parsed.essaySelfGrades && typeof parsed.essaySelfGrades === 'object' ? parsed.essaySelfGrades : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      mockExamHistory: Array.isArray(parsed.mockExamHistory) ? parsed.mockExamHistory : [],
      revisionExam: hydrateRevisionExam(parsed.revisionExam),
    };
  } catch {
    return { ...DEFAULT_PROGRESS, revisionExam: { ...DEFAULT_REVISION_EXAM } };
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors safely on file://
  }
}

export function exportProgressJson(progress: StudyProgress): void {
  const payload = {
    app: 'CAI115-CS-Interactive-Study-Hub',
    author: 'Mohab Rabea — Group GD1, FCAI, May University in Cairo',
    exportedAt: new Date().toISOString(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cai115-study-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseImportedProgress(text: string): StudyProgress | null {
  try {
    const parsed = JSON.parse(text) as { progress?: Partial<StudyProgress> } & Partial<StudyProgress>;
    const src = parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : parsed;
    if (
      !Array.isArray(src.completedChapters) &&
      typeof src.checkedItems !== 'object' &&
      typeof src.quizScores !== 'object'
    ) {
      return null;
    }
    return {
      completedChapters: Array.isArray(src.completedChapters) ? src.completedChapters : [],
      checkedItems: src.checkedItems && typeof src.checkedItems === 'object' ? src.checkedItems : {},
      quizScores: src.quizScores && typeof src.quizScores === 'object' ? src.quizScores : {},
      solvedDebugIds: Array.isArray(src.solvedDebugIds) ? src.solvedDebugIds : [],
      solvedOutputIds: Array.isArray(src.solvedOutputIds) ? src.solvedOutputIds : [],
      solvedScratchIds: Array.isArray(src.solvedScratchIds) ? src.solvedScratchIds : [],
      scratchDrafts: src.scratchDrafts && typeof src.scratchDrafts === 'object' ? src.scratchDrafts : {},
      essaySelfGrades:
        src.essaySelfGrades && typeof src.essaySelfGrades === 'object' ? src.essaySelfGrades : {},
      bookmarks: Array.isArray(src.bookmarks) ? src.bookmarks : [],
      notes: src.notes && typeof src.notes === 'object' ? src.notes : {},
      mockExamHistory: Array.isArray(src.mockExamHistory) ? src.mockExamHistory : [],
      revisionExam: hydrateRevisionExam(src.revisionExam),
    };
  } catch {
    return null;
  }
}
