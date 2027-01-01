import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Eraser,
  Eye,
  Lightbulb,
  Pause,
  Play,
  Send,
  XCircle,
} from 'lucide-react';
import { CPP_SCRATCH_CHALLENGES } from '../../data/cppScratchChallenges';
import { runCppCode, type CppRunResult } from '../../engine/cppEngine';
import { gradeCppChallenge, type CppGradeReport } from '../../engine/cppGrader';
import type { LangMode } from '../../types/course';
import { FormattedText } from '../FormattedText';

interface Props {
  lang: LangMode;
  solvedIds: string[];
  drafts: Record<string, string>;
  onSaveDraft: (challengeId: string, code: string) => void;
  onMarkSolved: (challengeId: string) => void;
}

export const CppScratchLab: React.FC<Props> = ({
  lang,
  solvedIds,
  drafts,
  onSaveDraft,
  onMarkSolved,
}) => {
  const isBi = lang === 'bilingual';
  const [diffFilter, setDiffFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const filteredChallenges = useMemo(
    () =>
      diffFilter === 'all'
        ? CPP_SCRATCH_CHALLENGES
        : CPP_SCRATCH_CHALLENGES.filter((c) => c.difficulty === diffFilter),
    [diffFilter]
  );

  const [activeId, setActiveId] = useState<string>(CPP_SCRATCH_CHALLENGES[0].id);
  const active = useMemo(
    () => filteredChallenges.find((c) => c.id === activeId) ?? filteredChallenges[0] ?? CPP_SCRATCH_CHALLENGES[0],
    [filteredChallenges, activeId]
  );

  // Code starts 100% BLANK ("") unless the student has a saved draft for this challenge
  const code = drafts[active.id] ?? '';
  const [customStdin, setCustomStdin] = useState<string>(active.sampleStdin);
  const [runResult, setRunResult] = useState<CppRunResult | null>(null);
  const [gradeReport, setGradeReport] = useState<CppGradeReport | null>(null);
  const [stepIdx, setStepIdx] = useState<number | null>(null);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedSol, setCopiedSol] = useState(false);
  const gutterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCustomStdin(active.sampleStdin);
    setRunResult(null);
    setGradeReport(null);
    setStepIdx(null);
    setAutoPlaying(false);
    setShowHint(false);
    setShowSolution(false);
  }, [active.id, active.sampleStdin]);

  useEffect(() => {
    if (!autoPlaying || stepIdx === null || !runResult || runResult.trace.length === 0) return;
    if (stepIdx >= runResult.trace.length - 1) {
      setAutoPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((prev) => (prev === null ? null : Math.min(runResult.trace.length - 1, prev + 1)));
    }, 750);
    return () => window.clearTimeout(id);
  }, [autoPlaying, stepIdx, runResult]);

  const lines = useMemo(() => (code ? code.split('\n') : ['']), [code]);
  const activeTrace =
    runResult && stepIdx !== null
      ? runResult.trace[stepIdx]
      : runResult?.trace[runResult.trace.length - 1] ?? null;
  const activeLine = stepIdx !== null && activeTrace ? activeTrace.line : null;

  const solvedCount = useMemo(
    () => CPP_SCRATCH_CHALLENGES.filter((c) => solvedIds.includes(c.id)).length,
    [solvedIds]
  );

  const handleCodeChange = (nextCode: string) => {
    onSaveDraft(active.id, nextCode);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      handleCodeChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const handleTestRun = () => {
    const r = runCppCode(code, customStdin);
    setRunResult(r);
    setStepIdx(null);
    setAutoPlaying(false);
  };

  const handleStartStep = () => {
    const r = runCppCode(code, customStdin);
    setRunResult(r);
    setAutoPlaying(false);
    if (r.trace.length > 0) setStepIdx(0);
    else setStepIdx(null);
  };

  const handleGrade = () => {
    const report = gradeCppChallenge(code, active.testCases, active.requirePatterns);
    setGradeReport(report);
    if (report.cases.length > 0) {
      setRunResult(report.cases[0].runResult);
    } else if (report.emptyCode) {
      setRunResult({
        ok: false,
        stdout: '',
        diagnostics: report.diagnostics,
        trace: [],
        stepsExecuted: 0,
      });
    }
    setStepIdx(null);
    setAutoPlaying(false);
    if (report.passedAll) {
      onMarkSolved(active.id);
    }
  };

  const handleClear = () => {
    handleCodeChange('');
    setRunResult(null);
    setGradeReport(null);
    setStepIdx(null);
    setAutoPlaying(false);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const handleCopySol = () => {
    navigator.clipboard?.writeText(active.solutionCode).catch(() => {});
    setCopiedSol(true);
    setTimeout(() => setCopiedSol(false), 1200);
  };

  const diffBadge = (d: 'easy' | 'medium' | 'hard') => {
    if (d === 'easy')
      return {
        en: 'Easy',
        ar: 'سهل',
        cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      };
    if (d === 'medium')
      return {
        en: 'Medium',
        ar: 'متوسط',
        cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      };
    return {
      en: 'Hard',
      ar: 'صعب',
      cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    };
  };

  const curBadge = diffBadge(active.difficulty);
  const isSolved = solvedIds.includes(active.id);

  return (
    <div className="space-y-4">
      {/* Top Progress & Difficulty Filter Bar */}
      <div className="rounded-2xl border border-violet-500/30 bg-white dark:bg-slate-900/95 p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2" dir={isBi ? 'rtl' : 'ltr'}>
            <Code2 className="w-5 h-5 text-violet-500 shrink-0" />
            <div>
              <h2 className="font-extrabold text-sm sm:text-base">
                {isBi
                  ? 'تحديات اكتب الكود من الصفر (IDE فاضي + تصحيح تلقائي)'
                  : 'Write C++ From Scratch (Blank IDE + Auto-Grader)'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                {isBi
                  ? 'اختر سؤالًا، اكتب الكود بالكامل في محرر فاضي، واختبره أو صحّحه بالكومبايلر (يعرض الأخطاء والسطور ونتيجة كل Test Case).'
                  : 'Pick any challenge, write a complete C++ program in a completely blank editor, test with custom input, and auto-grade.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 ltr-math">
              {solvedCount} / {CPP_SCRATCH_CHALLENGES.length} {isBi ? 'محلول' : 'Solved'}
            </span>
          </div>
        </div>

        {/* Difficulty filter */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              ['all', isBi ? `الكل (${CPP_SCRATCH_CHALLENGES.length})` : `All (${CPP_SCRATCH_CHALLENGES.length})`],
              ['easy', isBi ? 'سهل (Easy)' : 'Easy'],
              ['medium', isBi ? 'متوسط (Medium)' : 'Medium'],
              ['hard', isBi ? 'صعب (Hard)' : 'Hard'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              dir={isBi ? 'rtl' : 'ltr'}
              onClick={() => setDiffFilter(id)}
              className={`px-3 py-1 rounded-xl font-bold border transition-colors ${
                diffFilter === id
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-violet-500/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Challenge selector pills */}
        <div className="flex flex-wrap gap-1.5">
          {filteredChallenges.map((c, idx) => {
            const done = solvedIds.includes(c.id);
            const selected = c.id === active.id;
            const hasDraft = Boolean((drafts[c.id] ?? '').trim());
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                dir={isBi ? 'rtl' : 'ltr'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  selected
                    ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                    : done
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200 hover:border-emerald-400'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
                }`}
              >
                <span className="ltr-math text-[10px] opacity-80">#{idx + 1}</span>
                <span>{isBi ? c.titleAr : c.titleEn}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />}
                {!done && hasDraft && (
                  <span
                    className="w-2 h-2 rounded-full bg-amber-400 shrink-0"
                    title={isBi ? 'يوجد كود محفوظ' : 'Draft saved'}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Challenge Prompt Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 ltr-math">
              C++ Mod {active.moduleId}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${curBadge.cls}`}>
              {isBi ? `${curBadge.ar} · ${curBadge.en}` : curBadge.en}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ltr-math">
              {active.sourceLabel}
            </span>
            {isSolved && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> {isBi ? 'تم الحل بنجاح' : 'Solved'}
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 ltr-math">
            {active.testCases.length} Test {active.testCases.length === 1 ? 'Case' : 'Cases'}
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-extrabold">{active.titleEn}</h3>
          {isBi && (
            <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300" dir="rtl">
              {active.titleAr}
            </p>
          )}
        </div>

        <p
          className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed"
          dir={isBi ? 'rtl' : 'ltr'}
        >
          <FormattedText text={isBi ? active.promptAr : active.promptEn} />
        </p>

        {/* Input/Output & Sample Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-cyan-600 dark:text-cyan-400" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'صيغة المدخلات (Input):' : 'Input Format:'}
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
              <FormattedText text={isBi ? active.inputFormatAr : active.inputFormatEn} />
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-emerald-600 dark:text-emerald-400" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'صيغة المخرجات (Output):' : 'Output Format:'}
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
              <FormattedText text={isBi ? active.outputFormatAr : active.outputFormatEn} />
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 space-y-1 ltr-code">
            <div className="text-[11px] font-bold text-amber-300">Sample Input → Output</div>
            <div className="text-[11px] text-slate-400">
              cin: <span className="text-cyan-300">{active.sampleStdin || '(none)'}</span>
            </div>
            <pre className="text-[11px] text-emerald-300 whitespace-pre-wrap">{active.sampleStdout}</pre>
          </div>
        </div>
      </div>

      {/* Main Blank IDE + Right Console & Grading Results */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: 100% Blank Code Editor */}
        <div className="xl:col-span-7 space-y-2.5 min-w-0">
          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <span className="ltr-code font-semibold text-cyan-300">main.cpp</span>
                <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-semibold">
                  {isBi ? 'IDE فاضي — اكتب من الصفر' : 'Blank IDE'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200"
                >
                  <Eraser className="w-3 h-3" /> {isBi ? 'مسح الكل' : 'Clear'}
                </button>
              </div>
            </div>

            <div className="flex ltr-code text-xs sm:text-[13px] leading-6 max-h-[520px] overflow-hidden">
              <div
                ref={gutterRef}
                className="select-none py-3 px-2.5 bg-slate-900/70 text-slate-500 text-right border-r border-slate-800 shrink-0 overflow-hidden"
              >
                {lines.map((_, i) => (
                  <div
                    key={i}
                    className={
                      activeLine === i + 1
                        ? 'text-amber-300 font-bold bg-amber-500/20 -mx-2.5 px-2.5'
                        : ''
                    }
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                aria-label="Blank C++ Source Code Editor"
                spellCheck={false}
                wrap="off"
                value={code}
                onChange={(e) => handleCodeChange(e.target.value)}
                onKeyDown={handleKeyDown}
                onScroll={(e) => {
                  if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                }}
                placeholder={
                  isBi
                    ? '// المحرر فاضي تمامًا — اكتب برنامج C++ كامل هنا من الصفر (#include <iostream> ...)'
                    : '// Completely blank IDE — write your complete C++ program from scratch here...'
                }
                rows={Math.max(14, Math.min(22, lines.length + 2))}
                className="w-full min-w-[260px] p-3 bg-slate-950 text-slate-100 placeholder:text-slate-600 focus:outline-none resize-y leading-6 font-mono overflow-auto whitespace-pre"
              />
            </div>
          </div>

          {/* Custom cin Input + Run / Step / Submit & Grade Controls */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-3 space-y-2.5">
            <div>
              <label
                className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1"
                dir={isBi ? 'rtl' : 'ltr'}
              >
                {isBi
                  ? 'مدخلات التجربة السريعة (Custom cin Input — افصل بمسافة أو Enter):'
                  : 'Custom Test Input (cin — space/newline separated):'}
              </label>
              <input
                type="text"
                value={customStdin}
                onChange={(e) => setCustomStdin(e.target.value)}
                placeholder="e.g. 5 3"
                className="w-full ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleGrade}
                className="btn-press inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
              >
                <Send className="w-4 h-4" />
                {isBi ? 'صحّح الكود (Submit & Grade)' : 'Submit & Grade'}
              </button>
              <button
                type="button"
                onClick={handleTestRun}
                className="btn-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Play className="w-4 h-4" />
                {isBi ? 'تشغيل تجريبي (Run)' : 'Test Run'}
              </button>
              <button
                type="button"
                onClick={handleStartStep}
                className="btn-press inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Cpu className="w-4 h-4" />
                {isBi ? 'خطوة بخطوة' : 'Step'}
              </button>
            </div>

            {/* Optional Hint & Model Solution Toggles (Hidden by Default) */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-200 dark:border-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold hover:bg-amber-500/20"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? (isBi ? 'إخفاء التلميح' : 'Hide Hint') : isBi ? 'تلميح (Hint)' : 'Show Hint'}
              </button>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Eye className="w-3.5 h-3.5" />
                {showSolution
                  ? isBi
                    ? 'إخفاء الحل النموذجي'
                    : 'Hide Model Solution'
                  : isBi
                  ? 'كشف الحل النموذجي'
                  : 'Reveal Model Solution'}
              </button>
            </div>

            {showHint && (
              <div
                className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200"
                dir={isBi ? 'rtl' : 'ltr'}
              >
                <FormattedText text={isBi ? active.hintAr : active.hintEn} />
              </div>
            )}

            {showSolution && (
              <div className="rounded-xl border border-emerald-500/30 bg-slate-950 overflow-hidden">
                <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px]">
                  <span className="font-bold text-emerald-400">
                    {isBi ? 'الحل النموذجي (Model Solution)' : 'Model Solution'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopySol}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      {copiedSol ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedSol ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCodeChange(active.solutionCode)}
                      className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                    >
                      {isBi ? 'ضعها في المحرر' : 'Load in Editor'}
                    </button>
                  </div>
                </div>
                <pre className="ltr-code p-3 text-xs text-cyan-200 overflow-x-auto">{active.solutionCode}</pre>
              </div>
            )}
          </div>
        </div>

        {/* Right: Grading Report + Console Output + Diagnostics + Memory Watch */}
        <div className="xl:col-span-5 space-y-3 min-w-0">
          {/* Auto-Grader Verdict Card */}
          {gradeReport && (
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                gradeReport.passedAll
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : 'bg-rose-500/10 border-rose-500/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2" dir={isBi ? 'rtl' : 'ltr'}>
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  {gradeReport.passedAll ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                  <span className={gradeReport.passedAll ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}>
                    {gradeReport.passedAll
                      ? isBi
                        ? 'إجابة صحيحة 100%! كل الاختبارات نجحت'
                        : 'Accepted! All Test Cases Passed'
                      : gradeReport.emptyCode
                      ? isBi
                        ? 'المحرر فاضي! اكتب كود C++ أولًا'
                        : 'Editor is empty!'
                      : !gradeReport.compiledOk
                      ? isBi
                        ? 'خطأ في الكود (Syntax / Runtime Error)'
                        : 'Compilation / Runtime Error'
                      : isBi
                      ? `نتيجة غير مكتملة (${gradeReport.passedCount}/${gradeReport.totalCount} اختبارات ناجحة)`
                      : `Failed (${gradeReport.passedCount}/${gradeReport.totalCount} test cases passed)`}
                  </span>
                </div>
                {!gradeReport.emptyCode && (
                  <span className="ltr-math text-xs font-extrabold px-2 py-0.5 rounded-lg bg-white/70 dark:bg-slate-900/80">
                    {gradeReport.passedCount}/{gradeReport.totalCount}
                  </span>
                )}
              </div>

              {/* Structural requirement warnings */}
              {gradeReport.missingPatterns.length > 0 && (
                <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-1 text-xs text-amber-900 dark:text-amber-200">
                  <div className="font-bold flex items-center gap-1.5" dir={isBi ? 'rtl' : 'ltr'}>
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{isBi ? 'متطلبات ناقصة في الكود:' : 'Missing Required Code Constructs:'}</span>
                  </div>
                  {gradeReport.missingPatterns.map((mp, idx) => (
                    <div key={idx} className="ps-5" dir={isBi ? 'rtl' : 'ltr'}>
                      • <FormattedText text={isBi ? mp.labelAr : mp.labelEn} />
                    </div>
                  ))}
                </div>
              )}

              {/* Per-Test-Case breakdown */}
              {gradeReport.cases.length > 0 && (
                <div className="space-y-2 max-h-[260px] overflow-auto">
                  {gradeReport.cases.map((cr, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                        cr.passed
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : 'bg-white/80 dark:bg-slate-950/70 border-rose-500/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold" dir={isBi ? 'rtl' : 'ltr'}>
                          {isBi ? cr.testCase.labelAr : cr.testCase.labelEn}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                            cr.passed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                          }`}
                        >
                          {cr.passed ? 'PASS ✓' : 'FAIL ✗'}
                        </span>
                      </div>
                      <div className="ltr-code text-[11px] text-slate-600 dark:text-slate-300 space-y-0.5">
                        <div>
                          <span className="text-slate-400">Input:</span> {cr.testCase.stdin || '(none)'}
                        </div>
                        <div>
                          <span className="text-slate-400">Expected:</span>{' '}
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {cr.testCase.expectedDisplay}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400">Your Output:</span>{' '}
                          <span className={cr.passed ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-500'}>
                            {cr.runResult.ok ? cr.runResult.stdout.trim() || '(empty)' : '(error)'}
                          </span>
                        </div>
                      </div>
                      {!cr.passed && (cr.reasonAr || cr.reasonEn) && (
                        <p className="text-[11px] text-rose-700 dark:text-rose-300" dir={isBi ? 'rtl' : 'ltr'}>
                          {isBi ? cr.reasonAr : cr.reasonEn}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Output Console */}
          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px]">
              <span className="font-semibold text-emerald-400">Console Output (stdout)</span>
              {runResult && (
                <span className="text-slate-400 ltr-math">
                  {runResult.ok ? `exit 0 · ${runResult.stepsExecuted} steps` : 'error'}
                </span>
              )}
            </div>
            <pre className="ltr-code p-3 text-xs sm:text-sm min-h-[84px] max-h-[200px] overflow-auto text-emerald-300 whitespace-pre-wrap">
              {!runResult
                ? isBi
                  ? '(اكتب كودك ثم اضغط "تشغيل تجريبي" أو "صحّح الكود")'
                  : '(Write your code then click "Test Run" or "Submit & Grade")'
                : stepIdx !== null && activeTrace
                ? activeTrace.stdout || '(no output yet at this step)'
                : runResult.ok
                ? runResult.stdout || '(program finished with empty output)'
                : '(fix diagnostics below to see output)'}
            </pre>
          </div>

          {/* Diagnostics (Syntax & Runtime Errors — identical to CppCompilerWidget!) */}
          {runResult && runResult.diagnostics.length > 0 && (
            <div className="space-y-1.5">
              {runResult.diagnostics.map((d, i) => (
                <div
                  key={i}
                  className={`rounded-xl border p-2.5 text-xs flex items-start gap-2 ${
                    d.severity === 'error'
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-200'
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-200'
                  }`}
                >
                  {d.severity === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  )}
                  <div className="min-w-0 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
                    <span className="font-bold ltr-math inline-block">Line {d.line}:</span>{' '}
                    <span>{isBi ? d.messageAr : d.messageEn}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step Controls */}
          {stepIdx !== null && runResult && runResult.trace.length > 0 && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-700 dark:text-amber-300 ltr-math">
                  Step {stepIdx + 1} / {runResult.trace.length} (Line {activeTrace?.line})
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (!autoPlaying && stepIdx >= runResult.trace.length - 1) setStepIdx(0);
                      setAutoPlaying((p) => !p);
                    }}
                    className="btn-press inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px]"
                  >
                    {autoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {autoPlaying ? (isBi ? 'إيقاف' : 'Pause') : isBi ? 'تلقائي' : 'Auto'}
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx <= 0}
                    onClick={() => {
                      setAutoPlaying(false);
                      setStepIdx((i) => Math.max(0, (i ?? 0) - 1));
                    }}
                    className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx >= runResult.trace.length - 1}
                    onClick={() => {
                      setAutoPlaying(false);
                      setStepIdx((i) => Math.min(runResult.trace.length - 1, (i ?? 0) + 1));
                    }}
                    className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-slate-800 dark:text-slate-200" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? activeTrace?.noteAr : activeTrace?.noteEn}
              </p>
            </div>
          )}

          {/* Live Memory Watch */}
          {activeTrace && activeTrace.frames.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3 space-y-2">
              <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                {isBi ? 'الذاكرة والمتغيرات (Memory Watch)' : 'Memory Watch (Variables & Stack)'}
              </div>
              <div className="space-y-2 max-h-[160px] overflow-auto">
                {activeTrace.frames.map((frame, fIdx) => (
                  <div key={fIdx} className="space-y-1">
                    <div className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 ltr-code">
                      {frame.funcName}()
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {frame.vars.length === 0 ? (
                        <span className="text-[11px] text-slate-400 italic">(no local vars)</span>
                      ) : (
                        frame.vars.map((v) => (
                          <div
                            key={v.name}
                            className={`px-2 py-1 rounded-lg border text-[11px] ltr-code ${
                              v.isRef
                                ? 'bg-violet-500/15 border-violet-500/50 text-violet-800 dark:text-violet-200'
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <span className="text-slate-500">
                              {v.isConst ? 'const ' : ''}
                              {v.type}
                              {v.isRef ? '&' : ''}
                            </span>{' '}
                            <strong>{v.name}</strong> ={' '}
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">{v.value}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
