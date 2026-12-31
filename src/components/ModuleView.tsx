import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Binary,
  Bookmark,
  BookOpen,
  Bug,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Terminal,
  TerminalSquare,
} from 'lucide-react';
import { ALL_MODULES } from '../data/courseIndex';
import { getSourceMeta } from '../engine/examPool';
import type { ChapterTabId, LangMode, QuestionSourceTag, StudyModule, StudyProgress } from '../types/course';
import { RuleCard } from './RuleCard';
import { CppCompilerWidget } from './cpp/CppCompilerWidget';
import { CppDebugLab } from './cpp/CppDebugLab';
import { CppOutputLab } from './cpp/CppOutputLab';
import { NumberSystemsLab } from './sims/NumberSystemsLab';
import { BinaryArithmeticLab } from './sims/BinaryArithmeticLab';
import { LogicAndFlowchartLab } from './sims/LogicAndFlowchartLab';
import { CsFoundationsSims } from './sims/CsFoundationsSims';
import { FormattedText } from './FormattedText';

type QuizFilter = 'all' | Exclude<QuestionSourceTag, 'dynamic'>;

interface Props {
  module: StudyModule;
  lang: LangMode;
  initialTab: ChapterTabId;
  progress: StudyProgress;
  onGoDashboard: () => void;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onToggleCheck: (itemId: string) => void;
  onSaveNote: (id: number, note: string) => void;
  onSaveQuizScore: (id: number, score: number, total: number) => void;
  onMarkDebugSolved: (challengeId: string) => void;
  onMarkOutputSolved: (challengeId: string) => void;
  onNavigateModule: (id: number) => void;
}

export const ModuleView: React.FC<Props> = ({
  module: mod,
  lang,
  initialTab,
  progress,
  onGoDashboard,
  onToggleComplete,
  onToggleBookmark,
  onToggleCheck,
  onSaveNote,
  onSaveQuizScore,
  onMarkDebugSolved,
  onMarkOutputSolved,
  onNavigateModule,
}) => {
  const isBi = lang === 'bilingual';
  const [tab, setTab] = useState<ChapterTabId>(initialTab);
  const [selectedOpts, setSelectedOpts] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizFilter, setQuizFilter] = useState<QuizFilter>('all');
  const [hideAnswers, setHideAnswers] = useState(false);
  const [revealedEx, setRevealedEx] = useState<Record<string, boolean>>({});
  const [compilerOverride, setCompilerOverride] = useState<{ code: string; stdin: string } | null>(null);

  useEffect(() => {
    setTab(initialTab);
    setSelectedOpts({});
    setQuizSubmitted(false);
    setQuizFilter('all');
    setRevealedEx({});
    setCompilerOverride(null);
  }, [mod.id, initialTab]);

  const isDone = progress.completedChapters.includes(mod.id);
  const isBm = progress.bookmarks.includes(mod.id);
  const note = progress.notes[mod.id] || '';

  const sourceCounts = useMemo(() => {
    const counts: Record<Exclude<QuestionSourceTag, 'dynamic'>, number> = {
      pdf: 0,
      lab: 0,
      sheet: 0,
      assignment: 0,
      quiz: 0,
      revision: 0,
      'midterm-exam': 0,
    };
    for (const q of mod.quiz) {
      const k = (q.sourceTag && q.sourceTag !== 'dynamic' ? q.sourceTag : 'pdf') as Exclude<QuestionSourceTag, 'dynamic'>;
      counts[k] += 1;
    }
    return counts;
  }, [mod.quiz]);

  const filteredQuiz = useMemo(() => {
    if (quizFilter === 'all') return mod.quiz;
    return mod.quiz.filter((q) => (q.sourceTag ?? 'pdf') === quizFilter);
  }, [mod.quiz, quizFilter]);

  const tabs: { id: ChapterTabId; en: string; ar: string; icon: React.ReactNode }[] = useMemo(() => {
    if (mod.track === 'cpp') {
      return [
        { id: 'notes', en: 'Study Notes', ar: 'الشرح النظري', icon: <BookOpen className="w-4 h-4" /> },
        { id: 'practice', en: 'Mini-Compiler', ar: 'الكومبايلر العملي', icon: <Terminal className="w-4 h-4" /> },
        { id: 'debug', en: `Fix Bugs (${mod.debugChallenges?.length ?? 0})`, ar: `صلّح الأخطاء (${mod.debugChallenges?.length ?? 0})`, icon: <Bug className="w-4 h-4" /> },
        { id: 'output', en: `Output (${mod.outputChallenges?.length ?? 0})`, ar: `اكتب Output (${mod.outputChallenges?.length ?? 0})`, icon: <TerminalSquare className="w-4 h-4" /> },
        { id: 'examples', en: 'Worked Examples', ar: 'أمثلة محلولة', icon: <Lightbulb className="w-4 h-4" /> },
        { id: 'pitfalls', en: 'Pitfalls & Checklist', ar: 'فخاخ ومراجعة', icon: <AlertTriangle className="w-4 h-4" /> },
        { id: 'quiz', en: `Quiz (${mod.quiz.length})`, ar: `اختبار (${mod.quiz.length})`, icon: <HelpCircle className="w-4 h-4" /> },
      ];
    }
    return [
      { id: 'notes', en: 'Study Notes', ar: 'الشرح الأكاديمي', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'practice', en: 'Interactive Sim', ar: 'المحاكي التفاعلي', icon: <Binary className="w-4 h-4" /> },
      { id: 'examples', en: 'Worked Examples', ar: 'أمثلة محلولة', icon: <Lightbulb className="w-4 h-4" /> },
      { id: 'pitfalls', en: mod.id === 11 ? '10 Traps & Checklist' : 'Pitfalls & Checklist', ar: mod.id === 11 ? '10 فخاخ ومراجعة' : 'فخاخ ومراجعة', icon: <AlertTriangle className="w-4 h-4" /> },
      { id: 'quiz', en: `Quiz (${mod.quiz.length})`, ar: `اختبار (${mod.quiz.length})`, icon: <HelpCircle className="w-4 h-4" /> },
    ];
  }, [mod]);

  const handleSubmitQuiz = () => {
    const score = filteredQuiz.reduce((acc, q) => acc + (selectedOpts[q.id] === q.correctIndex ? 1 : 0), 0);
    setQuizSubmitted(true);
    if (quizFilter === 'all') {
      onSaveQuizScore(mod.id, score, filteredQuiz.length);
    }
  };

  const prevMod = ALL_MODULES.find((m) => m.id === mod.id - 1);
  const nextMod = ALL_MODULES.find((m) => m.id === mod.id + 1);

  return (
    <div className="space-y-5 pb-10">
      {/* Module Header (BSC111 ChapterView Parity) */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onGoDashboard}
              className="btn-press flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isBi ? 'الرجوع للرئيسية' : 'Back to Dashboard'}
            </button>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 ltr-math">
              {mod.moduleCode} · {mod.track === 'cpp' ? 'Track 1' : 'Track 2'}
            </span>
            {progress.quizScores[mod.id] && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 ltr-math">
                Best Quiz: {progress.quizScores[mod.id].best}/{progress.quizScores[mod.id].total}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(mod.id)}
              className={`btn-press flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                isBm
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-amber-400' : ''}`} />
              {isBm ? (isBi ? 'محفوظ' : 'Saved') : isBi ? 'حفظ' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(mod.id)}
              className={`btn-press flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                isDone
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isDone ? (isBi ? 'مكتمل ✓' : 'Studied ✓') : isBi ? 'تحديد كمكتمل' : 'Mark Studied'}
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold leading-tight">{mod.titleEn}</h1>
          {isBi && (
            <p className="text-base font-bold text-cyan-700 dark:text-cyan-300 mt-1" dir="rtl">
              {mod.titleAr}
            </p>
          )}
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 italic">
            {mod.subtitleEn}
          </p>
        </div>

        <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs text-indigo-800 dark:text-indigo-200" dir={isBi ? 'rtl' : 'ltr'}>
          {isBi ? mod.sourceNote.ar : mod.sourceNote.en}
        </div>
      </header>

      {/* Sub-navigation Tabs (wraps cleanly on desktop; scrollable with clear indicator on mobile) */}
      <nav
        aria-label={isBi ? 'أقسام الدرس' : 'Module sections'}
        className="flex md:flex-wrap gap-2 overflow-x-auto pb-1.5"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            dir={isBi ? 'rtl' : 'ltr'}
            className={`btn-press flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-colors shrink-0 ${
              tab === t.id
                ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
            }`}
          >
            {t.icon}
            <span>{isBi ? t.ar : t.en}</span>
          </button>
        ))}
      </nav>

      {/* Animated Tab Content Wrapper */}
      <div key={tab} className="animate-view-enter">
        {/* TAB 1: NOTES */}
        {tab === 'notes' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-2">
              <h2 className="font-bold text-base" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'ملخص الدرس (Overview)' : 'Module Overview'}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
                <FormattedText text={isBi ? mod.overviewAr : mod.overviewEn} />
              </p>
            </div>

            {/* Section Quick-Jump Table of Contents */}
            {mod.sections.length > 1 && (
              <nav
                aria-label={isBi ? 'فهرس عناصر الدرس' : 'Lesson table of contents'}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-4 space-y-2.5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? 'فهرس الشرح — انتقل مباشرة لأي جزئية:' : 'Jump to Section:'}
                </div>
                <div className="flex flex-wrap gap-2" dir={isBi ? 'rtl' : 'ltr'}>
                  {mod.sections.map((sec, idx) => (
                    <button
                      key={sec.number}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`sec-${mod.id}-${idx}`);
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span className="font-mono text-[11px] font-bold text-cyan-600 dark:text-cyan-400 ltr-math">
                        §{sec.number}
                      </span>
                      <span className="truncate max-w-[240px]">
                        <FormattedText text={isBi ? sec.titleAr : sec.titleEn} />
                      </span>
                    </button>
                  ))}
                </div>
              </nav>
            )}

            <div className="space-y-4">
              {mod.sections.map((sec, secIdx) => {
                const paragraphs = isBi ? sec.paragraphsAr : sec.paragraphsEn;
                const keyPoints = isBi ? sec.keyPointsAr : sec.keyPointsEn;
                return (
                  <article
                    id={`sec-${mod.id}-${secIdx}`}
                    key={sec.number}
                    className="scroll-mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 sm:p-6 space-y-4"
                  >
                    {/* Section Title & Optional Source Reference */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-xs font-bold text-cyan-700 dark:text-cyan-300 ltr-math">
                          § {sec.number}
                        </span>
                        <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-100">{sec.titleEn}</h3>
                        {isBi && (
                          <span className="text-sm sm:text-base font-bold text-cyan-700 dark:text-cyan-300 inline-block" dir="rtl">
                            · <FormattedText text={sec.titleAr} />
                          </span>
                        )}
                      </div>
                      {sec.sourceRef && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 ltr-math">
                          {sec.sourceRef}
                        </span>
                      )}
                    </div>

                    {/* Lead Summary Box */}
                    <div
                      className={`p-3.5 rounded-xl bg-cyan-500/5 dark:bg-cyan-500/10 border-cyan-500 text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed ${
                        isBi ? 'border-r-4' : 'border-l-4'
                      }`}
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <FormattedText text={isBi ? sec.summaryAr : sec.summaryEn} />
                    </div>

                    {/* Deep Multi-Paragraph Explanation */}
                    {paragraphs && paragraphs.length > 0 && (
                      <div className="space-y-2.5 text-sm leading-7 text-slate-700 dark:text-slate-200" dir={isBi ? 'rtl' : 'ltr'}>
                        {paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>
                            <FormattedText text={para} />
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Analogy / Intuition Box */}
                    {sec.analogy && (
                      <div
                        className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-1 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                          <Lightbulb className="w-4 h-4 shrink-0" />
                          <span>
                            <FormattedText text={isBi ? sec.analogy.titleAr : sec.analogy.titleEn} />
                          </span>
                        </div>
                        <p className="leading-relaxed">
                          <FormattedText text={isBi ? sec.analogy.textAr : sec.analogy.textEn} />
                        </p>
                      </div>
                    )}

                    {/* Visual Step-by-Step Pipeline / Trace */}
                    {sec.steps && sec.steps.length > 0 && (
                      <ol className="space-y-2">
                        {sec.steps.map((st, sIdx) => (
                          <li
                            key={sIdx}
                            dir={isBi ? 'rtl' : 'ltr'}
                            className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70"
                          >
                            <span className="shrink-0 px-2 py-0.5 rounded-lg bg-cyan-600 text-white text-[11px] font-bold font-mono ltr-math mt-0.5">
                              {st.badge ?? String(sIdx + 1).padStart(2, '0')}
                            </span>
                            <div className="space-y-0.5 text-xs sm:text-sm min-w-0">
                              <div className="font-bold text-slate-900 dark:text-slate-100">
                                <FormattedText text={isBi ? st.titleAr : st.titleEn} />
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                <FormattedText text={isBi ? st.detailAr : st.detailEn} />
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Structured Comparison / Reference Tables */}
                    {sec.tables && sec.tables.length > 0 && (
                      <div className="space-y-3">
                        {sec.tables.map((tbl, tIdx) => {
                          const headers = isBi ? tbl.headersAr : tbl.headersEn;
                          const rows = isBi ? tbl.rowsAr : tbl.rowsEn;
                          const caption = isBi ? tbl.captionAr : tbl.captionEn;
                          const monoSet = new Set(tbl.monoCols ?? []);
                          return (
                            <div key={tIdx} className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                              {caption && (
                                <div
                                  className="px-3.5 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                                  dir={isBi ? 'rtl' : 'ltr'}
                                >
                                  <FormattedText text={caption} />
                                </div>
                              )}
                              <table className="w-full text-xs sm:text-sm border-collapse" dir={isBi ? 'rtl' : 'ltr'}>
                                <thead>
                                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700">
                                    {headers.map((h, hIdx) => (
                                      <th
                                        key={hIdx}
                                        className={`px-3 py-2 font-bold text-slate-800 dark:text-slate-100 ${
                                          isBi ? 'text-right' : 'text-left'
                                        }`}
                                      >
                                        <FormattedText text={h} />
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                                  {rows.map((row, rIdx) => (
                                    <tr
                                      key={rIdx}
                                      className={
                                        rIdx % 2 === 1
                                          ? 'bg-slate-50/70 dark:bg-slate-900/60'
                                          : 'bg-white dark:bg-slate-950/30'
                                      }
                                    >
                                      {row.map((cell, cIdx) => {
                                        const isMono = monoSet.has(cIdx);
                                        return (
                                          <td
                                            key={cIdx}
                                            dir={isMono ? 'ltr' : undefined}
                                            className={`px-3 py-2 align-top leading-relaxed ${
                                              isMono
                                                ? 'font-mono text-cyan-700 dark:text-cyan-300 font-semibold whitespace-nowrap text-left'
                                                : 'text-slate-700 dark:text-slate-300'
                                            }`}
                                          >
                                            <FormattedText text={cell} />
                                          </td>
                                        );
                                      })}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Legacy Single Code Snippet */}
                    {sec.codeSnippet && (
                      <pre className="ltr-code overflow-x-auto rounded-xl bg-slate-950 text-cyan-200 border border-slate-700 p-3.5 text-xs sm:text-sm leading-6">
                        {sec.codeSnippet}
                      </pre>
                    )}

                    {/* Annotated Code Examples with Optional Run-in-Compiler & Sample Output */}
                    {sec.codeExamples && sec.codeExamples.length > 0 && (
                      <div className="space-y-3">
                        {sec.codeExamples.map((ex, eIdx) => {
                          const canRun = mod.track === 'cpp' && ex.runnable !== false && ex.code.includes('int main');
                          return (
                            <div
                              key={eIdx}
                              className="rounded-xl border border-slate-700/80 overflow-hidden bg-slate-950"
                            >
                              <div
                                className="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2"
                                dir={isBi ? 'rtl' : 'ltr'}
                              >
                                <span className="text-xs font-bold text-slate-200">
                                  <FormattedText text={isBi ? ex.titleAr : ex.titleEn} />
                                </span>
                                {canRun && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCompilerOverride({ code: ex.code, stdin: ex.stdin ?? '' });
                                      setTab('practice');
                                    }}
                                    className="btn-press inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors"
                                  >
                                    <Terminal className="w-3 h-3" />
                                    <span>{isBi ? 'جرّب في الكومبايلر' : 'Run in Compiler'}</span>
                                  </button>
                                )}
                              </div>
                              <pre className="ltr-code overflow-x-auto bg-slate-950 text-cyan-200 p-3.5 text-xs sm:text-sm leading-6">
                                {ex.code}
                              </pre>
                              {(ex.stdin || ex.sampleOutput) && (
                                <div className="px-3.5 py-2.5 bg-emerald-950/50 border-t border-emerald-500/30 space-y-1.5">
                                  {ex.stdin && (
                                    <div className="text-[11px] font-mono text-amber-300 ltr-code">
                                      <span className="font-bold text-slate-400">Input (cin): </span>
                                      {ex.stdin}
                                    </div>
                                  )}
                                  {ex.sampleOutput && (
                                    <div>
                                      <div className="text-[11px] font-bold text-emerald-400 mb-0.5" dir={isBi ? 'rtl' : 'ltr'}>
                                        {isBi ? 'ناتج التنفيذ (Sample Output):' : 'Sample Output:'}
                                      </div>
                                      <pre className="ltr-code text-xs text-emerald-200 whitespace-pre-wrap leading-5">
                                        {ex.sampleOutput}
                                      </pre>
                                    </div>
                                  )}
                                </div>
                              )}
                              {(ex.noteEn || ex.noteAr) && (
                                <div
                                  className="px-3.5 py-2 bg-slate-900/80 border-t border-slate-800 text-xs text-slate-300 leading-relaxed"
                                  dir={isBi ? 'rtl' : 'ltr'}
                                >
                                  <FormattedText text={(isBi ? ex.noteAr : ex.noteEn) ?? ''} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Key Takeaways Box */}
                    {keyPoints.length > 0 && (
                      <div
                        className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-1.5"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <div className="text-xs font-bold uppercase tracking-wide text-cyan-700 dark:text-cyan-400">
                          {isBi ? 'النقاط الأساسية للامتحان:' : 'Key Takeaways:'}
                        </div>
                        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          {keyPoints.map((pt, i) => (
                            <li key={i}><FormattedText text={pt} /></li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Optional Callout */}
                    {sec.callout && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                          sec.callout.variant === 'warning' || sec.callout.variant === 'trap'
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
                            : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-800 dark:text-indigo-200'
                        }`}
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <strong>{isBi ? sec.callout.labelAr : sec.callout.labelEn}: </strong>
                        <FormattedText text={isBi ? sec.callout.textAr : sec.callout.textEn} />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Rules / Symbol Legends Card */}
            {mod.rules.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-3">
                <h2 className="font-bold text-base">
                  {isBi ? 'مرجع القواعد والرموز (مع دلالة كل رمز)' : 'Key Rules Reference (with Symbol Legends)'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {mod.rules.map((r) => (
                    <RuleCard key={r.id} rule={r} lang={lang} />
                  ))}
                </div>
              </div>
            )}

            {/* Personal Notes */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-2">
              <label className="block text-sm font-bold" htmlFor={`note-${mod.id}`}>
                {isBi ? 'ملاحظاتك الشخصية (تُحفظ تلقائيًا أوفلاين)' : 'Personal Study Notes (auto-saved offline)'}
              </label>
              <textarea
                id={`note-${mod.id}`}
                rows={3}
                value={note}
                onChange={(e) => onSaveNote(mod.id, e.target.value)}
                placeholder={isBi ? 'اكتب ملخصك أو الأسئلة الصعبة هنا...' : 'Write key reminders or tough questions here...'}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                dir="auto"
              />
            </div>
          </div>
        )}

        {/* TAB 2: PRACTICE (Compiler or Interactive Sim) */}
        {tab === 'practice' && (
          mod.track === 'cpp' ? (
            <CppCompilerWidget
              lang={lang}
              starters={mod.starters ?? []}
              initialCode={compilerOverride?.code}
              initialStdin={compilerOverride?.stdin}
              titleEn={mod.labTitleEn}
              titleAr={mod.labTitleAr}
            />
          ) : (
            <section className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-3">
              <div>
                <h2 className="text-lg font-bold text-cyan-700 dark:text-cyan-300">
                  {isBi ? mod.labTitleAr : mod.labTitleEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? mod.labDescAr : mod.labDescEn}
                </p>
              </div>
              {mod.id === 11 ? (
                <NumberSystemsLab lang={lang} />
              ) : mod.id === 12 ? (
                <BinaryArithmeticLab lang={lang} />
              ) : mod.id === 13 ? (
                <LogicAndFlowchartLab lang={lang} />
              ) : (
                <CsFoundationsSims moduleId={mod.id} lang={lang} />
              )}
            </section>
          )
        )}

        {/* TAB: DEBUG (C++ only) */}
        {tab === 'debug' && mod.track === 'cpp' && (
          <CppDebugLab
            lang={lang}
            challenges={mod.debugChallenges ?? []}
            solvedIds={progress.solvedDebugIds}
            onMarkSolved={onMarkDebugSolved}
          />
        )}

        {/* TAB: OUTPUT (C++ only) */}
        {tab === 'output' && mod.track === 'cpp' && (
          <CppOutputLab
            lang={lang}
            moduleId={mod.id}
            challenges={mod.outputChallenges ?? []}
            solvedIds={progress.solvedOutputIds}
            onMarkSolved={onMarkOutputSolved}
          />
        )}

        {/* TAB: WORKED EXAMPLES (BSC111 Format) */}
        {tab === 'examples' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {isBi ? 'أمثلة محلولة بالخطوات الكاملة من ملفات المادة الرسمية:' : 'Worked examples step by step: Given → Required → Formula/Code → Steps → Answer'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setHideAnswers((h) => !h);
                  setRevealedEx({});
                }}
                className="btn-press flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {hideAnswers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {hideAnswers ? (isBi ? 'إظهار جميع الحلول' : 'Show All Solutions') : isBi ? 'إخفاء الحلول للاختبار' : 'Hide Solutions (Self-Test)'}
              </button>
            </div>

            {mod.workedExamples.map((ex, idx) => {
              const isHidden = hideAnswers && !revealedEx[ex.id];
              return (
                <div key={ex.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 overflow-hidden card-hover">
                  <div className="px-5 py-3 bg-slate-100/80 dark:bg-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-sm flex flex-wrap items-baseline gap-x-1.5">
                      <span className="text-cyan-600 dark:text-cyan-400 ltr-math">#{idx + 1}</span>
                      <span>{ex.titleEn}</span>
                      {isBi && (
                        <span className="text-xs text-slate-500 font-medium inline-block" dir="rtl">
                          · <FormattedText text={ex.titleAr} />
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {ex.isCode && mod.track === 'cpp' && (
                        <button
                          type="button"
                          onClick={() => {
                            setCompilerOverride({
                              code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    ${ex.formulaOrCode}\n    return 0;\n}`,
                              stdin: ex.defaultStdin ?? '',
                            });
                            setTab('practice');
                          }}
                          className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                        >
                          {isBi ? 'افتح في الكومبايلر' : 'Run in Compiler'}
                        </button>
                      )}
                      <span className="text-[11px] font-mono text-slate-500">§ {ex.sectionRef}</span>
                    </div>
                  </div>
                  <div className="p-4 text-xs sm:text-sm space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="font-bold text-slate-500 block text-[11px]">{isBi ? 'المعطيات (Given)' : 'Given'}</span>
                        <span dir={isBi ? 'rtl' : 'ltr'}>
                          <FormattedText text={isBi ? ex.givenAr : ex.givenEn} />
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="font-bold text-slate-500 block text-[11px]">{isBi ? 'المطلوب (Required)' : 'Required'}</span>
                        <span dir={isBi ? 'rtl' : 'ltr'}>
                          <FormattedText text={isBi ? ex.requiredAr : ex.requiredEn} />
                        </span>
                      </div>
                    </div>
                    {isHidden ? (
                      <button
                        type="button"
                        onClick={() => setRevealedEx((prev) => ({ ...prev, [ex.id]: true }))}
                        className="w-full py-2.5 rounded-xl bg-cyan-600/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 font-semibold text-xs"
                      >
                        {isBi ? 'اكشف خطوات الحل والإجابة' : 'Reveal Steps & Answer'}
                      </button>
                    ) : (
                      <>
                        <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                          <span className="font-bold text-cyan-700 dark:text-cyan-300 text-[11px] block">
                            {ex.isCode ? (isBi ? 'الكود' : 'Code') : (isBi ? 'القاعدة / الخطوة' : 'Method')}
                          </span>
                          <pre className="ltr-code font-bold overflow-x-auto">{ex.formulaOrCode}</pre>
                        </div>
                        {ex.steps.map((st, sIdx) => (
                          <div key={sIdx} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                            <span className="font-bold text-slate-500 text-[11px] block" dir={isBi ? 'rtl' : 'ltr'}>
                              <FormattedText text={isBi ? st.labelAr : st.labelEn} />
                            </span>
                            <span className="ltr-code">{st.content}</span>
                          </div>
                        ))}
                        <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 font-bold" dir={isBi ? 'rtl' : 'ltr'}>
                          {isBi ? 'الإجابة: ' : 'Answer: '}
                          {isBi ? (
                            <FormattedText text={ex.answerAr} />
                          ) : (
                            <FormattedText text={ex.answerEn} className="ltr-code" />
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB: PITFALLS & CHECKLIST (BSC111 2-Column Grid!) */}
        {tab === 'pitfalls' && (
          <div className="space-y-5">
            <div className="space-y-3">
              <h2 className="font-bold text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                {isBi ? 'الأخطاء الشائعة والحاجات اللي بتلخبط (Mistakes to Avoid)' : 'Common Mistakes & Traps to Avoid'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mod.misconceptions.map((m, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-2 text-xs sm:text-sm card-hover">
                    <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300" dir={isBi ? 'rtl' : 'ltr'}>
                      <strong className="block text-[11px] opacity-80">{isBi ? 'خطأ / فخ شائع:' : 'Common Trap:'}</strong>
                      <FormattedText text={isBi ? m.mythAr : m.mythEn} />
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-200" dir={isBi ? 'rtl' : 'ltr'}>
                      <strong className="block text-[11px] opacity-80">{isBi ? 'الصواب:' : 'Correct Fact:'}</strong>
                      <FormattedText text={isBi ? m.factAr : m.factEn} />
                    </div>
                    {m.example && <pre className="ltr-code p-2 rounded-lg bg-slate-950 text-cyan-300 text-xs overflow-x-auto">{m.example}</pre>}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-3">
              <h2 className="font-bold text-base flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-emerald-500" />
                {isBi ? 'راجع نفسك قبل الامتحان (Check Yourself)' : 'Check Yourself Before the Exam'}
              </h2>
              <div className="space-y-2">
                {mod.checklist.map((item) => {
                  const checked = Boolean(progress.checkedItems[item.id]);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-cyan-500/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCheck(item.id)}
                        className="mt-1 w-4 h-4 accent-emerald-500"
                      />
                      <span className={`text-sm flex-1 ${checked ? 'line-through text-slate-500' : ''}`} dir={isBi ? 'rtl' : 'ltr'}>
                        <FormattedText text={isBi ? item.textAr : item.textEn} />
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB: QUIZ (with BSC111 source filters & score pill!) */}
        {tab === 'quiz' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 flex flex-wrap items-center gap-1.5 text-xs">
              {(
                [
                  { id: 'all' as const, label: isBi ? `الكل (${mod.quiz.length})` : `All (${mod.quiz.length})`, count: mod.quiz.length },
                  { id: 'sheet' as const, label: isBi ? `الشيتات (${sourceCounts.sheet})` : `Sheets (${sourceCounts.sheet})`, count: sourceCounts.sheet },
                  { id: 'assignment' as const, label: isBi ? `الواجبات (${sourceCounts.assignment})` : `Assignments (${sourceCounts.assignment})`, count: sourceCounts.assignment },
                  { id: 'quiz' as const, label: isBi ? `الكويزات (${sourceCounts.quiz})` : `Quizzes (${sourceCounts.quiz})`, count: sourceCounts.quiz },
                  { id: 'revision' as const, label: isBi ? `المراجعة (${sourceCounts.revision})` : `Revision (${sourceCounts.revision})`, count: sourceCounts.revision },
                  { id: 'midterm-exam' as const, label: isBi ? `بنك الميدتيرم (${sourceCounts['midterm-exam']})` : `Midterm (${sourceCounts['midterm-exam']})`, count: sourceCounts['midterm-exam'] },
                  { id: 'lab' as const, label: isBi ? `اللاب (${sourceCounts.lab})` : `Labs (${sourceCounts.lab})`, count: sourceCounts.lab },
                  { id: 'pdf' as const, label: isBi ? `المحاضرات (${sourceCounts.pdf})` : `Lectures (${sourceCounts.pdf})`, count: sourceCounts.pdf },
                ]
              )
                .filter((f) => f.id === 'all' || f.count > 0)
                .map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    dir={isBi ? 'rtl' : 'ltr'}
                    onClick={() => {
                      setQuizFilter(f.id);
                      setSelectedOpts({});
                      setQuizSubmitted(false);
                    }}
                    className={`btn-press px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                      quizFilter === f.id
                        ? 'bg-cyan-600 text-white border-cyan-500'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
            </div>

            {filteredQuiz.map((q, qIdx) => {
              const picked = selectedOpts[q.id];
              const opts = isBi ? q.optionsAr : q.optionsEn;
              const badge = getSourceMeta(q, isBi);
              return (
                <div key={q.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">Q{qIdx + 1} / {filteredQuiz.length}</span>
                    <span className={`px-2 py-0.5 rounded font-semibold ${badge.className}`}>{badge.label}</span>
                  </div>
                  <div className="font-bold text-sm sm:text-base" dir={isBi ? 'rtl' : 'ltr'}>
                    <FormattedText text={isBi ? q.questionAr : q.questionEn} />
                  </div>
                  {q.codeSnippet && (
                    <pre className="ltr-code p-3 rounded-xl bg-slate-950 text-cyan-200 text-xs overflow-x-auto">{q.codeSnippet}</pre>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {opts.map((opt, oIdx) => {
                      const isSelected = picked === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      let cls = 'border-slate-300 dark:border-slate-700 hover:border-cyan-500/60';
                      if (quizSubmitted) {
                        if (isRight) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                        else if (isSelected && !isRight) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                      } else if (isSelected) {
                        cls = 'bg-cyan-600 text-white border-cyan-500';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setSelectedOpts((prev) => ({ ...prev, [q.id]: oIdx }))}
                          dir={isBi ? 'rtl' : 'ltr'}
                          className={`btn-press flex items-start gap-2 text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${cls}`}
                        >
                          <span className="ltr-math font-bold shrink-0">{String.fromCharCode(65 + oIdx)})</span>
                          <span className="flex-1 min-w-0" dir="auto"><FormattedText text={opt} /></span>
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs sm:text-sm text-slate-700 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                      <strong className="text-cyan-700 dark:text-cyan-300">{isBi ? 'التفسير: ' : 'Explanation: '}</strong>
                      <FormattedText text={isBi ? q.explanationAr : q.explanationEn} />
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="btn-press px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm"
                >
                  {isBi ? 'تصحيح الاختبار' : 'Submit Quiz'}
                </button>
              ) : (
                <>
                  <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-bold text-sm ltr-math">
                    Score: {filteredQuiz.reduce((a, q) => a + (selectedOpts[q.id] === q.correctIndex ? 1 : 0), 0)} / {filteredQuiz.length}
                  </div>
                  {quizFilter !== 'all' && (
                    <span className="text-xs text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                      {isBi
                        ? '(الفلتر الجزئي للتدريب فقط — الكويز الكامل هو الذي يُحفظ كأعلى درجة)'
                        : '(Filtered practice only — full quiz saves to Best Quiz)'}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => { setSelectedOpts({}); setQuizSubmitted(false); }}
                    className="btn-press flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold"
                  >
                    <RotateCcw className="w-4 h-4" /> {isBi ? 'إعادة المحاولة' : 'Retry Quiz'}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Prev / Next Navigation Footer (BSC111 Parity) */}
      <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          disabled={!prevMod}
          onClick={() => prevMod && onNavigateModule(prevMod.id)}
          className="btn-press flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold disabled:opacity-40"
        >
          <ArrowLeft className="w-4 h-4" /> {isBi ? 'الدرس السابق' : 'Previous'}
        </button>
        <button
          type="button"
          disabled={!nextMod}
          onClick={() => nextMod && onNavigateModule(nextMod.id)}
          className="btn-press flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-cyan-600 text-white text-xs sm:text-sm font-semibold disabled:opacity-40"
        >
          {isBi ? 'الدرس التالي' : 'Next'} <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
