import type { QuizQuestion, StudyModule, TrackMeta } from '../types/course';
import { CPP_MODULES_1_TO_4 } from './cppModules1to4';
import { CPP_MODULES_5_TO_7 } from './cppModules5to7';
import { CS_MODULES_8_TO_10 } from './csModules8to10';
import { CS_MODULES_11_TO_13 } from './csModules11to13';
import { ESSAY_BANK } from './essayBank';

export const TRACKS: TrackMeta[] = [
  {
    id: 'cpp',
    titleEn: 'Track 1 · C++ Mastery Hub',
    titleAr: 'القسم الأول · إتقان الـ C++ (نظري + كومبايلر + أخطاء + Output)',
    descEn: 'Every C++ concept from scratch with mini-compiler, Fix-the-Bug challenges & Predict-the-Output tracing.',
    descAr: 'كل كونسبت C++ في المنهج من الصفر مع كومبايلر تفاعلي، تحديات تصليح الأخطاء، وكتابة الـ Output.',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30',
    accentBorder: 'border-cyan-500/40',
  },
  {
    id: 'cs',
    titleEn: 'Track 2 · Core CS Foundations',
    titleAr: 'القسم الثاني · أساسيات علوم الحاسب (التحويلات، الحساب الثنائي، البوابات، الهاردوير)',
    descEn: 'History, CPU/Memory/GPU, ASCII/Unicode, Deep Number Systems Converter & Traps, Binary Arithmetic, Logic Gates & Flowcharts.',
    descAr: 'المقدمة، الهاردوير، تمثيل البيانات، المحوّل الشامل للتحويلات والفخاخ، الحساب الثنائي، البوابات المنطقية و Flowcharts.',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30',
    accentBorder: 'border-emerald-500/40',
  },
];

export const CPP_MODULES: StudyModule[] = [...CPP_MODULES_1_TO_4, ...CPP_MODULES_5_TO_7];
export const CS_MODULES: StudyModule[] = [...CS_MODULES_8_TO_10, ...CS_MODULES_11_TO_13];
export const ALL_MODULES: StudyModule[] = [...CPP_MODULES, ...CS_MODULES];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = ALL_MODULES.flatMap((m) => m.quiz);
export const ALL_ESSAY_QUESTIONS = ESSAY_BANK;

export function getModuleById(id: number): StudyModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

export const QUESTION_BANK_STATS = (() => {
  const bySource = {
    pdf: 0,
    lab: 0,
    sheet: 0,
    assignment: 0,
    quiz: 0,
    revision: 0,
    'midterm-exam': 0,
  };
  let midtermExcludedCount = 0;
  for (const q of ALL_QUIZ_QUESTIONS) {
    const tag = q.sourceTag && q.sourceTag !== 'dynamic' ? q.sourceTag : 'pdf';
    bySource[tag] += 1;
    if (q.excludeFromMidtermMock || q.sourceTag === 'midterm-exam') {
      midtermExcludedCount += 1;
    }
  }
  return {
    total: ALL_QUIZ_QUESTIONS.length,
    totalEssay: ALL_ESSAY_QUESTIONS.length,
    totalDebug: ALL_MODULES.reduce((acc, m) => acc + (m.debugChallenges?.length ?? 0), 0),
    totalOutput: ALL_MODULES.reduce((acc, m) => acc + (m.outputChallenges?.length ?? 0), 0),
    totalStarters: ALL_MODULES.reduce((acc, m) => acc + (m.starters?.length ?? 0), 0),
    bySource,
    midtermExcludedCount,
  };
})();
