import React, { useEffect, useState } from 'react';
import { Bug, CheckCircle2, Eye, Lightbulb, Play, RotateCcw, XCircle } from 'lucide-react';
import { normalizeOutput, runCppCode } from '../../engine/cppEngine';
import type { CppDebugChallenge, LangMode } from '../../types/course';
import { FormattedText } from '../FormattedText';

interface Props {
  lang: LangMode;
  challenges: CppDebugChallenge[];
  solvedIds: string[];
  onMarkSolved: (challengeId: string) => void;
}

interface CaseReport {
  stdin: string;
  expected: string;
  actual: string;
  passed: boolean;
  errorMsg?: string;
}

export const CppDebugLab: React.FC<Props> = ({ lang, challenges, solvedIds, onMarkSolved }) => {
  const isBi = lang === 'bilingual';
  const [idx, setIdx] = useState(0);
  const current = challenges[idx] ?? challenges[0];
  const [code, setCode] = useState(current?.buggyCode ?? '');
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const [reports, setReports] = useState<CaseReport[] | null>(null);
  const [allPassed, setAllPassed] = useState(false);

  useEffect(() => {
    setIdx(0);
  }, [challenges]);

  useEffect(() => {
    if (!current) return;
    setCode(current.buggyCode);
    setShowHint(false);
    setShowSol(false);
    setReports(null);
    setAllPassed(false);
  }, [current?.id]);

  if (!current) return null;

  const handleCheck = () => {
    const out: CaseReport[] = current.testCases.map((tc) => {
      const r = runCppCode(code, tc.stdin);
      if (!r.ok) {
        const err = r.diagnostics.find((d) => d.severity === 'error');
        return {
          stdin: tc.stdin,
          expected: normalizeOutput(tc.expectedOutput),
          actual: '',
          passed: false,
          errorMsg: err ? `Line ${err.line}: ${isBi ? err.messageAr : err.messageEn}` : 'Compile/Runtime Error',
        };
      }
      const normActual = normalizeOutput(r.stdout);
      const normExp = normalizeOutput(tc.expectedOutput);
      const subOk = current.requireSubstrings
        ? current.requireSubstrings.every((sub) => code.includes(sub))
        : true;
      return {
        stdin: tc.stdin,
        expected: normExp,
        actual: normActual,
        passed: normActual === normExp && subOk,
        errorMsg: !subOk ? (isBi ? 'الكود لم يستخدم المطلوب البرمجي المحدد.' : 'Missing required construct.') : undefined,
      };
    });
    setReports(out);
    const ok = out.every((c) => c.passed);
    setAllPassed(ok);
    if (ok) onMarkSolved(current.id);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-rose-500/30 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bug className="w-5 h-5 text-rose-500" />
            <div>
              <h3 className="font-bold text-base" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'مختبر اكتشاف وتصليح الأخطاء (Fix the Bug)' : 'Fix-the-Bug Compiler Lab'}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? 'الكود فيه خطأ أو أكتر — عدّله واضغط "فحص الحل" عشان يتختبر تلقائيًا!' : 'Each snippet has syntax or logic bugs. Edit and click Check Fix to run automated tests!'}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 ltr-math">
            {challenges.filter((c) => solvedIds.includes(c.id)).length} / {challenges.length} Fixed
          </span>
        </div>

        {/* Challenge pills */}
        <div className="flex flex-wrap gap-2">
          {challenges.map((c, i) => {
            const done = solvedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  idx === i
                    ? 'bg-rose-600 text-white border-rose-500'
                    : done
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-rose-400/50'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                <span className="ltr-math">#{i + 1}</span>
                <span dir={isBi ? 'rtl' : 'ltr'}><FormattedText text={isBi ? c.titleAr : c.titleEn} /></span>
              </button>
            );
          })}
        </div>

        {/* Prompt */}
        <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm" dir={isBi ? 'rtl' : 'ltr'}>
          <div className="font-bold text-slate-900 dark:text-slate-100">
            <FormattedText text={isBi ? current.promptAr : current.promptEn} />
          </div>
          {current.sourceLabel && (
            <div className="mt-1 text-[11px] text-slate-500 ltr-math">Source: {current.sourceLabel}</div>
          )}
        </div>

        {/* Editable buggy code */}
        <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
            <span className="ltr-code text-rose-400 font-semibold">buggy.cpp</span>
            <button
              type="button"
              onClick={() => {
                setCode(current.buggyCode);
                setReports(null);
                setAllPassed(false);
              }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <RotateCcw className="w-3 h-3" /> Reset Bug
            </button>
          </div>
          <textarea
            aria-label="Debug C++ Code Editor"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={Math.max(8, code.split('\n').length + 1)}
            className="w-full p-3.5 bg-slate-950 text-slate-100 ltr-code text-xs sm:text-sm leading-6 focus:outline-none resize-y"
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold"
          >
            <Play className="w-4 h-4" />
            {isBi ? 'ترجمة وفحص الحل (Check Fix)' : 'Compile & Check Fix'}
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold"
          >
            <Lightbulb className="w-4 h-4" />
            {isBi ? (showHint ? 'إخفاء التلميح' : 'تلميح') : (showHint ? 'Hide Hint' : 'Hint')}
          </button>
          <button
            type="button"
            onClick={() => setShowSol((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold"
          >
            <Eye className="w-4 h-4" />
            {isBi ? (showSol ? 'إخفاء الحل' : 'عرض الحل النموذجي') : (showSol ? 'Hide Solution' : 'Reveal Solution')}
          </button>
        </div>

        {showHint && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-800 dark:text-amber-200" dir={isBi ? 'rtl' : 'ltr'}>
            💡 <FormattedText text={isBi ? current.hintAr : current.hintEn} />
          </div>
        )}

        {showSol && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>{isBi ? 'الحل النموذجي:' : 'Model Solution:'}</span>
              <button
                type="button"
                onClick={() => setCode(current.solutionCode)}
                className="underline"
              >
                {isBi ? 'نسخ إلى المحرر' : 'Load into Editor'}
              </button>
            </div>
            <pre className="ltr-code p-3 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300 text-xs overflow-x-auto">
              {current.solutionCode}
            </pre>
          </div>
        )}

        {/* Test case results */}
        {reports && (
          <div className="space-y-2">
            {allPassed && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                {isBi ? 'ممتاز! كل الاختبارات نجحت والكود سليم 100%!' : 'Awesome! All test cases passed!'}
              </div>
            )}
            {reports.map((rep, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl border text-xs space-y-1 ${
                  rep.passed
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-rose-500/10 border-rose-500/30'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    {rep.passed ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-rose-500" />}
                    Test Case {i + 1} {rep.stdin ? `(cin: "${rep.stdin}")` : '(no input)'}
                  </span>
                  <span>{rep.passed ? 'PASS' : 'FAIL'}</span>
                </div>
                {rep.errorMsg ? (
                  <div className="text-rose-700 dark:text-rose-300 font-medium" dir={isBi ? 'rtl' : 'ltr'}>{rep.errorMsg}</div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 ltr-code">
                    <div className="p-2 rounded bg-slate-950 text-emerald-300">
                      <span className="text-slate-400 block text-[10px]">Expected:</span>
                      <pre className="whitespace-pre-wrap">{rep.expected}</pre>
                    </div>
                    <div className={`p-2 rounded bg-slate-950 ${rep.passed ? 'text-emerald-300' : 'text-rose-300'}`}>
                      <span className="text-slate-400 block text-[10px]">Your Output:</span>
                      <pre className="whitespace-pre-wrap">{rep.actual || '(empty)'}</pre>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
