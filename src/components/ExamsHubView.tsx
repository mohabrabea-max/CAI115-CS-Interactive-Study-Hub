import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  FileText,
  Info,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  ALL_ESSAY_QUESTIONS,
  ALL_MODULES,
  ALL_QUIZ_QUESTIONS,
  QUESTION_BANK_STATS,
} from '../data/courseIndex';
import { buildMockExam, getSourceMeta, type ExamMode } from '../engine/examPool';
import { generateDynamicQuestions } from '../engine/questionGenerator';
import { gradeFullRevisionExam } from '../engine/revisionExamGrader';
import { REVISION_SHEET_SECTIONS } from '../data/revisionSheetExam';
import type { EssayCategory, LangMode, QuizQuestion, RevisionExamState, StudyProgress } from '../types/course';
import { FormattedText } from './FormattedText';
import { RevisionSheetExamView } from './RevisionSheetExamView';

interface Props {
  lang: LangMode;
  progress: StudyProgress;
  onRecordExam: (mode: string, score: number, total: number) => void;
  onSetEssayGrade: (id: string, grade: 'full' | 'partial' | 'review') => void;
  onUpdateRevisionExam: (next: RevisionExamState) => void;
  onGoDashboard: () => void;
}

export const ExamsHubView: React.FC<Props> = ({
  lang,
  progress,
  onRecordExam,
  onSetEssayGrade,
  onUpdateRevisionExam,
  onGoDashboard,
}) => {
  const isBi = lang === 'bilingual';
  const [hubTab, setHubTab] = useState<'revision' | 'mock' | 'essay' | 'generator'>('revision');

  // Mock Exam state
  const [mode, setMode] = useState<ExamMode>('midterm');
  const [useTimer, setUseTimer] = useState(true);
  const [minsPerQ, setMinsPerQ] = useState(1);
  const [mixDynamic, setMixDynamic] = useState(true);
  const [examLen, setExamLen] = useState(20);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secsLeft, setSecsLeft] = useState(0);

  // Essay state
  const [essayCat, setEssayCat] = useState<'all' | EssayCategory>('all');
  const [essayReveal, setEssayReveal] = useState<Record<string, boolean>>({});
  const [essayDraft, setEssayDraft] = useState<Record<string, string>>({});

  // Infinite Generator state
  const [genTopic, setGenTopic] = useState<number[]>([11, 12, 13, 4, 5, 6, 7]);
  const [genQs, setGenQs] = useState<QuizQuestion[]>(() => generateDynamicQuestions([11, 12, 13, 4, 5, 6, 7], 6));
  const [genAns, setGenAns] = useState<Record<string, number>>({});

  const completedSorted = [...progress.completedChapters].sort((a, b) => a - b);
  const finishExamRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!questions || submitted || !useTimer) return;
    const id = window.setInterval(() => {
      setSecsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [questions, submitted, useTimer]);

  useEffect(() => {
    if (questions && !submitted && useTimer && secsLeft <= 0) {
      finishExamRef.current();
    }
  }, [secsLeft, questions, submitted, useTimer]);

  const startExam = (chosen: ExamMode) => {
    let ids: number[] = [];
    if (chosen === 'midterm') ids = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13];
    else if (chosen === 'cpp') ids = [1, 2, 3, 4, 5, 6, 7];
    else if (chosen === 'cs') ids = [8, 9, 10, 11, 12, 13];
    else if (chosen === 'final') ids = ALL_MODULES.map((m) => m.id);
    else {
      ids = completedSorted;
      if (ids.length === 0) return;
    }

    setMode(chosen);
    // STRICT RULE: Midterm-Exam-sourced questions excluded from 'midterm' mode,
    // AND zero duplicate IDs or fingerprints within the same exam!
    const picked = buildMockExam({
      allQuestions: ALL_QUIZ_QUESTIONS,
      mode: chosen,
      chapterIds: ids,
      examLen,
      mixDynamic,
      seenIds,
      generateDynamic: generateDynamicQuestions,
    });
    setSeenIds((prev) => Array.from(new Set([...prev, ...picked.filter((q) => q.sourceTag !== 'dynamic').map((q) => q.id)])));
    setQuestions(picked);
    setAnswers({});
    setSubmitted(false);
    setSecsLeft(picked.length * minsPerQ * 60);
  };

  const finishExam = () => {
    if (!questions || submitted) return;
    const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
    setSubmitted(true);
    const labels: Record<ExamMode, string> = {
      midterm: 'Midterm Review (Excl. Official Bank)',
      cpp: 'C++ Mastery Exam',
      cs: 'Core CS Exam',
      final: 'Full Final Exam',
      completed: `Completed Final (${completedSorted.length} Mods)`,
    };
    onRecordExam(labels[mode], score, questions.length);
  };
  finishExamRef.current = finishExam;

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // Active Mock Exam view
  if (hubTab === 'mock' && questions) {
    const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
    return (
      <div className="space-y-4 pb-10">
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 backdrop-blur">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuestions(null)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {isBi ? 'إنهاء / امتحان جديد' : 'Exit / New'}
            </button>
            <strong className="text-xs sm:text-sm">
              {submitted ? `Score: ${score}/${questions.length} (${Math.round((score / questions.length) * 100)}%)` : `Answered: ${Object.keys(answers).length}/${questions.length}`}
            </strong>
          </div>
          {useTimer && !submitted && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold ltr-math">
              <Clock className="w-3.5 h-3.5" /> {formatTime(secsLeft)}
            </span>
          )}
        </div>

        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const opts = isBi ? q.optionsAr : q.optionsEn;
          const badge = getSourceMeta(q, isBi);
          return (
            <div key={q.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500">Question {idx + 1}</span>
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
                  const sel = picked === oIdx;
                  const right = oIdx === q.correctIndex;
                  let cls = 'border-slate-300 dark:border-slate-700';
                  if (submitted) {
                    if (right) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                    else if (sel) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                  } else if (sel) {
                    cls = 'bg-cyan-600 text-white border-cyan-500';
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                      dir={isBi ? 'rtl' : 'ltr'}
                      className={`flex items-start gap-2 text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium ${cls}`}
                    >
                      <span className="ltr-math font-bold shrink-0">{String.fromCharCode(65 + oIdx)})</span>
                      <span className="flex-1 min-w-0" dir="auto"><FormattedText text={opt} /></span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                  <FormattedText text={isBi ? q.explanationAr : q.explanationEn} />
                </div>
              )}
            </div>
          );
        })}
        {!submitted && (
          <button
            type="button"
            onClick={finishExam}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
          >
            {isBi ? 'تسليم الامتحان وعرض النتيجة' : 'Submit Exam & Grade'}
          </button>
        )}
      </div>
    );
  }

  const filteredEssays = essayCat === 'all' ? ALL_ESSAY_QUESTIONS : ALL_ESSAY_QUESTIONS.filter((e) => e.category === essayCat);

  return (
    <div className="space-y-5 pb-10">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-emerald-500 shrink-0" />
            <h1 className="text-xl sm:text-2xl font-extrabold" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'مركز الامتحانات (اختياري · مقالي · مولّد مسائل)' : 'Exams, Essays & Problem Generator Hub'}
            </h1>
          </div>
          <button
            type="button"
            onClick={onGoDashboard}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            {isBi ? 'الرجوع للرئيسية' : 'Back to Dashboard'}
          </button>
        </div>

        {/* 4 Hub Tabs */}
        <div className="flex flex-wrap gap-2">
          {(() => {
            const rev = progress.revisionExam;
            const revBadge = rev.finalSubmitted
              ? (() => {
                  const r = gradeFullRevisionExam(REVISION_SHEET_SECTIONS, rev);
                  return `${r.gpaResult.letter} · ${r.gpaResult.gpa.toFixed(2)}`;
                })()
              : rev.submittedSections.length > 0
              ? `${rev.submittedSections.length}/${REVISION_SHEET_SECTIONS.length}`
              : null;

            return [
              {
                id: 'revision' as const,
                en: 'CAI115 Revision Sheet Exam',
                ar: 'امتحان شيت المراجعة الشامل (Revision Sheet)',
                badge: revBadge,
              },
              { id: 'mock' as const, en: 'Timed Mock Exams (MCQ/TF)', ar: 'امتحانات اختياري وصح/خطأ', badge: null },
              {
                id: 'essay' as const,
                en: `Essay & Written (${ALL_ESSAY_QUESTIONS.length})`,
                ar: `أسئلة مقالي وبرامج (${ALL_ESSAY_QUESTIONS.length})`,
                badge: null,
              },
              { id: 'generator' as const, en: 'Infinite Practice Generator', ar: 'مولّد أسئلة لا نهائي', badge: null },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                dir={isBi ? 'rtl' : 'ltr'}
                onClick={() => setHubTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                  hubTab === t.id
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                    : t.id === 'revision'
                    ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200 hover:bg-cyan-500/20'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{isBi ? t.ar : t.en}</span>
                {t.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ltr-math ${
                      hubTab === t.id ? 'bg-white/25 text-white' : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            ));
          })()}
        </div>
      </div>

      {/* Tab 0: Standalone CAI115 Revision Sheet Exam */}
      {hubTab === 'revision' && (
        <RevisionSheetExamView
          lang={lang}
          examState={progress.revisionExam}
          onUpdateState={onUpdateRevisionExam}
          onRecordExam={onRecordExam}
        />
      )}

      {/* Tab 1: Timed Mock Exams */}
      {hubTab === 'mock' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={useTimer} onChange={(e) => setUseTimer(e.target.checked)} className="w-4 h-4 accent-cyan-500" />
                <span>{isBi ? 'مؤقت:' : 'Timer:'}</span>
              </label>
              <div className={`inline-flex gap-1 ${useTimer ? '' : 'opacity-40 pointer-events-none'}`}>
                {[1, 2, 3, 4, 5].map((m) => (
                  <button key={m} type="button" onClick={() => setMinsPerQ(m)} className={`px-2 py-1 rounded-lg border text-xs font-bold ltr-math ${minsPerQ === m ? 'bg-amber-500 text-slate-950 border-amber-400' : 'border-slate-300 dark:border-slate-700'}`}>
                    {m}m
                  </button>
                ))}
              </div>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={mixDynamic} onChange={(e) => setMixDynamic(e.target.checked)} className="w-4 h-4 accent-emerald-500" />
                <span>{isBi ? 'دمج مسائل مولّدة بأرقام جديدة' : 'Mix fresh generated Qs'}</span>
              </label>
              <div className="inline-flex items-center gap-1">
                <span className="text-slate-500">{isBi ? 'العدد:' : 'Length:'}</span>
                {[15, 20, 30, 40].map((n) => (
                  <button key={n} type="button" onClick={() => setExamLen(n)} className={`px-2.5 py-1 rounded-lg border text-xs font-bold ltr-math ${examLen === n ? 'bg-cyan-600 text-white border-cyan-500' : 'border-slate-300 dark:border-slate-700'}`}>
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
              {[
                { id: 'midterm' as const, en: 'Midterm Review', ar: 'مراجعة الميدتيرم', desc: 'No Official Midterm Bank!', cls: 'border-cyan-500/40 bg-cyan-500/10' },
                { id: 'cpp' as const, en: 'C++ Mastery', ar: 'امتحان C++ شامل', desc: 'Modules 1–7 + Traces', cls: 'border-violet-500/40 bg-violet-500/10' },
                { id: 'cs' as const, en: 'Core CS Exam', ar: 'امتحان CS الأساسي', desc: 'Conversions, Arith, Gates', cls: 'border-emerald-500/40 bg-emerald-500/10' },
                { id: 'final' as const, en: 'Full Final Exam', ar: 'فاينل شامل (الكل)', desc: 'All 13 Modules + Midterm Bank', cls: 'border-rose-500/40 bg-rose-500/10' },
                { id: 'completed' as const, en: `Completed (${completedSorted.length})`, ar: `المكتملة فقط (${completedSorted.length})`, desc: 'Custom Final', cls: 'border-amber-500/40 bg-amber-500/10' },
              ].map((card) => (
                <div key={card.id} className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${card.cls}`}>
                  <div>
                    <h3 className="font-bold text-sm">{card.en}</h3>
                    {isBi && <p className="text-xs font-semibold opacity-90">{card.ar}</p>}
                    <p className="text-[11px] opacity-75 mt-1">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    disabled={card.id === 'completed' && completedSorted.length === 0}
                    onClick={() => startExam(card.id)}
                    className="flex items-center justify-center gap-1 py-2 rounded-xl bg-slate-900 dark:bg-cyan-600 text-white text-xs font-bold disabled:opacity-40"
                  >
                    <Play className="w-3.5 h-3.5" /> {isBi ? 'ابدأ' : 'Start'}
                  </button>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-start gap-2 text-xs" dir={isBi ? 'rtl' : 'ltr'}>
              <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
              <p>
                {isBi
                  ? `قاعدة الاستبعاد الرسمية مفعّلة: تم استبعاد جميع أسئلة امتحان الميدتيرم الرسمي (${QUESTION_BANK_STATS.midtermExcludedCount} أسئلة) من وضع "مراجعة الميدتيرم"، وهي متاحة بالكامل في اختبارات الدروس والفاينل الشامل و C++/CS!`
                  : `Strict Exclusion Rule active: all ${QUESTION_BANK_STATS.midtermExcludedCount} official Midterm Exam questions are strictly excluded from "Midterm Review" and kept inside Module Quizzes, C++/CS, and Full Final.`}
              </p>
            </div>
          </div>

          {progress.mockExamHistory.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-2 text-xs">
              <h3 className="font-bold text-sm">{isBi ? 'سجل المحاولات السابقة' : 'Recent History'}</h3>
              {progress.mockExamHistory.slice(-5).reverse().map((r, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 ltr-math">
                  <span>{r.mode} · {r.date}</span>
                  <strong className="text-emerald-500">{r.score}/{r.total} ({Math.round((r.score / r.total) * 100)}%)</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Essay & Written Bank */}
      {hubTab === 'essay' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {([
              ['all', 'All'],
              ['theory', 'Theory'],
              ['comparison', 'Comparisons'],
              ['conversion', 'Conversions'],
              ['arithmetic', 'Binary Math'],
              ['logic', 'Logic Circuits'],
              ['flowchart', 'Flowcharts'],
              ['cpp-program', 'C++ Programs'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setEssayCat(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  essayCat === id ? 'bg-cyan-600 text-white border-cyan-500' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredEssays.map((es, idx) => {
            const open = !!essayReveal[es.id];
            const grade = progress.essaySelfGrades[es.id];
            return (
              <div key={es.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-cyan-600 dark:text-cyan-400">
                    <FileText className="w-4 h-4" /> Essay #{idx + 1} · {es.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold ltr-math">{es.sourceLabel}</span>
                </div>
                <h3 className="font-bold text-base">{es.titleEn}</h3>
                {isBi && <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300" dir="rtl">{es.titleAr}</p>}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                  <FormattedText text={isBi ? es.promptAr : es.promptEn} />
                </p>

                <textarea
                  rows={3}
                  value={essayDraft[es.id] ?? ''}
                  onChange={(e) => setEssayDraft((p) => ({ ...p, [es.id]: e.target.value }))}
                  placeholder={isBi ? 'اكتب إجابتك هنا للتدريب قبل كشف نموذج الإجابة...' : 'Draft your answer here before checking the model answer...'}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setEssayReveal((p) => ({ ...p, [es.id]: !p[es.id] }))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold"
                  >
                    <Eye className="w-4 h-4" />
                    {open ? (isBi ? 'إخفاء نموذج الإجابة' : 'Hide Model Answer') : (isBi ? 'عرض نموذج الإجابة والتقييم' : 'Show Model Answer & Rubric')}
                  </button>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    {(['full', 'partial', 'review'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => onSetEssayGrade(es.id, g)}
                        className={`px-2.5 py-1 rounded-lg border font-bold ${
                          grade === g
                            ? g === 'full'
                              ? 'bg-emerald-600 text-white border-emerald-500'
                              : g === 'partial'
                              ? 'bg-amber-500 text-slate-950 border-amber-400'
                              : 'bg-rose-600 text-white border-rose-500'
                            : 'border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {g === 'full' ? (isBi ? 'أتقنته ✓' : 'Mastered') : g === 'partial' ? (isBi ? 'جزئي' : 'Partial') : (isBi ? 'مراجعة' : 'Needs Review')}
                      </button>
                    ))}
                  </div>
                </div>

                {open && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3 text-xs sm:text-sm">
                    <p className="whitespace-pre-line font-medium" dir={isBi ? 'rtl' : 'ltr'}>
                      <FormattedText text={isBi ? es.modelAnswerAr : es.modelAnswerEn} />
                    </p>
                    {es.flowchartSteps && (
                      <div className="flex flex-wrap items-center gap-1.5 ltr-code text-[11px]">
                        {es.flowchartSteps.map((st, sIdx) => (
                          <React.Fragment key={sIdx}>
                            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-300 font-bold">{st}</span>
                            {sIdx < es.flowchartSteps!.length - 1 && <span className="text-slate-400">→</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                    {es.modelCode && (
                      <pre className="ltr-code p-3 rounded-xl bg-slate-950 text-cyan-200 text-xs overflow-x-auto">{es.modelCode}</pre>
                    )}
                    <div className="space-y-1 pt-1 border-t border-emerald-500/20">
                      <div className="font-bold text-emerald-700 dark:text-emerald-300">{isBi ? 'معايير الدرجة الكاملة:' : 'Grading Rubric:'}</div>
                      {(isBi ? es.rubricPointsAr : es.rubricPointsEn).map((rp, rIdx) => (
                        <div key={rIdx} className="flex items-center gap-1.5 text-xs" dir={isBi ? 'rtl' : 'ltr'}>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> <FormattedText text={rp} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Infinite Generator */}
      {hubTab === 'generator' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-500/30 bg-white dark:bg-slate-900/90 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                { id: 11, label: 'Conversions' },
                { id: 12, label: 'Binary Math' },
                { id: 13, label: 'Logic/Bitwise' },
                { id: 4, label: 'C++ Div/Inc' },
                { id: 5, label: 'switch Trace' },
                { id: 6, label: 'Loops' },
                { id: 7, label: 'Call by Ref' },
              ].map((t) => {
                const on = genTopic.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setGenTopic((p) => (on ? (p.length > 1 ? p.filter((x) => x !== t.id) : p) : [...p, t.id]))
                    }
                    className={`px-3 py-1.5 rounded-xl font-bold border ${on ? 'bg-emerald-600 text-white border-emerald-500' : 'border-slate-300 dark:border-slate-700'}`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setGenQs(generateDynamicQuestions(genTopic, 6));
                setGenAns({});
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" />
              {isBi ? 'ولّد 6 أسئلة جديدة' : 'Generate 6 Fresh Qs'}
            </button>
          </div>

          {genQs.map((q, i) => {
            const picked = genAns[q.id];
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-3">
                <div className="font-bold text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                  #{i + 1}: <FormattedText text={isBi ? q.questionAr : q.questionEn} />
                </div>
                {q.codeSnippet && (
                  <pre className="ltr-code p-3 rounded-xl bg-slate-950 text-cyan-200 text-xs overflow-x-auto">{q.codeSnippet}</pre>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(isBi ? q.optionsAr : q.optionsEn).map((opt, oIdx) => {
                    const show = picked !== undefined;
                    const right = oIdx === q.correctIndex;
                    const sel = picked === oIdx;
                    let cls = 'border-slate-300 dark:border-slate-700';
                    if (show && right) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-200';
                    else if (show && sel) cls = 'bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-200';
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={picked !== undefined}
                        onClick={() => setGenAns((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`px-3 py-2 rounded-xl border text-xs font-bold ltr-code disabled:cursor-default ${cls}`}
                      >
                        <FormattedText text={opt} />
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <div className="text-xs p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800" dir={isBi ? 'rtl' : 'ltr'}>
                    <FormattedText text={isBi ? q.explanationAr : q.explanationEn} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
