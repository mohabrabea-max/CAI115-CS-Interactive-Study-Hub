import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, Sparkles, TerminalSquare, XCircle } from 'lucide-react';
import { normalizeOutput, runCppCode } from '../../engine/cppEngine';
import { generateFreshCppTrace } from '../../engine/questionGenerator';
import type { CppOutputChallenge, LangMode } from '../../types/course';
import { FormattedText } from '../FormattedText';

interface Props {
  lang: LangMode;
  moduleId: number;
  challenges: CppOutputChallenge[];
  solvedIds: string[];
  onMarkSolved: (challengeId: string) => void;
}

export const CppOutputLab: React.FC<Props> = ({
  lang,
  moduleId,
  challenges,
  solvedIds,
  onMarkSolved,
}) => {
  const isBi = lang === 'bilingual';
  const [list, setList] = useState<CppOutputChallenge[]>(challenges);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState<'none' | 'correct' | 'wrong'>('none');
  const [showTrace, setShowTrace] = useState(false);
  const [dynSolvedIds, setDynSolvedIds] = useState<string[]>([]);

  useEffect(() => {
    setList(challenges);
    setIdx(0);
    setAnswer('');
    setChecked('none');
    setShowTrace(false);
  }, [moduleId, challenges]);

  const current = list[idx] ?? list[0];
  if (!current) return null;

  const handleSelect = (i: number) => {
    setIdx(i);
    setAnswer('');
    setChecked('none');
    setShowTrace(false);
  };

  const handleAddFresh = () => {
    const fresh = generateFreshCppTrace(moduleId);
    setList((prev) => [...prev, fresh]);
    setIdx(list.length);
    setAnswer('');
    setChecked('none');
    setShowTrace(false);
  };

  const handleCheck = () => {
    const userNorm = normalizeOutput(answer);
    const expNorm = normalizeOutput(current.expectedOutput);
    if (userNorm === expNorm) {
      setChecked('correct');
      if (current.id.startsWith('dyn_trace_')) {
        setDynSolvedIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
      } else {
        onMarkSolved(current.id);
      }
    } else {
      setChecked('wrong');
    }
  };

  const traceRun = showTrace ? runCppCode(current.code, current.stdin) : null;

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TerminalSquare className="w-5 h-5 text-violet-500" />
          <div>
            <h3 className="font-bold text-base" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'مختبر توقّع المخرجات (Predict & Type the Output)' : 'Predict-the-Output Lab'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'اقرأ الكود بعينك واكتب الـ Output المتوقع بدقة قبل ما تشوف الحل!' : 'Trace the C++ code mentally and type the exact console output below.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddFresh}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {isBi ? 'سؤال تتبع جديد' : 'Random Fresh Trace'}
        </button>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-2">
        {list.map((c, i) => {
          const done = solvedIds.includes(c.id) || dynSolvedIds.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelect(i)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                idx === i
                  ? 'bg-violet-600 text-white border-violet-500'
                  : done
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
              <span className="ltr-math">#{i + 1}</span>
              <span dir={isBi ? 'rtl' : 'ltr'}><FormattedText text={isBi ? c.titleAr : c.titleEn} /></span>
            </button>
          );
        })}
      </div>

      {/* Code Display */}
      <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
          <span className="ltr-code text-violet-300 font-semibold">trace.cpp</span>
          {current.sourceLabel && <span className="ltr-math">{current.sourceLabel}</span>}
        </div>
        <pre className="ltr-code p-3.5 text-xs sm:text-sm text-slate-100 overflow-x-auto leading-6">
          {current.code}
        </pre>
      </div>

      {current.stdin && (
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-center gap-2 ltr-code">
          <strong className="text-amber-600 dark:text-amber-300">Given cin input:</strong>
          <span>{current.stdin}</span>
        </div>
      )}

      {/* Student Output Input */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200" dir={isBi ? 'rtl' : 'ltr'}>
          {isBi ? 'اكتب الـ Output اللي هيظهر على الشاشة بالضبط (اضغط Enter لسطر جديد):' : 'Type the EXACT expected console output:'}
        </label>
        <textarea
          aria-label="Predicted Output"
          rows={3}
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            if (checked !== 'none') setChecked('none');
          }}
          placeholder="Type exact output here..."
          className="w-full ltr-code p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCheck}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-bold"
        >
          {isBi ? 'تحقق من إجابتي' : 'Check Answer'}
        </button>
        <button
          type="button"
          onClick={() => setShowTrace((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Eye className="w-4 h-4" />
          {isBi ? (showTrace ? 'إخفاء التتبع' : 'اعرض خطوات التنفيذ') : (showTrace ? 'Hide Trace' : 'Show Execution Trace')}
        </button>
      </div>

      {checked !== 'none' && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm space-y-2 ${
            checked === 'correct'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-100'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-900 dark:text-rose-100'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {checked === 'correct' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-500" />
            )}
            <span>
              {checked === 'correct'
                ? isBi ? 'إجابة صحيحة! تتبعك ممتاز!' : 'Correct! Exact match!'
                : isBi ? 'الإجابة غير مطابقة — راجع الشرح بالأسفل:' : 'Not quite right — see expected output:'}
            </span>
          </div>
          {checked === 'wrong' && (
            <pre className="ltr-code p-2 rounded-lg bg-slate-950 text-emerald-300 text-xs whitespace-pre-wrap">
              Expected: {current.expectedOutput}
            </pre>
          )}
          <p dir={isBi ? 'rtl' : 'ltr'}>
            <FormattedText text={isBi ? current.explanationAr : current.explanationEn} />
          </p>
        </div>
      )}

      {showTrace && traceRun && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3 space-y-1.5 text-xs">
          <div className="font-bold text-cyan-600 dark:text-cyan-400">
            {isBi ? 'خطوات التنفيذ الفعلية:' : 'Actual Step-by-Step Trace:'}
          </div>
          <div className="max-h-56 overflow-auto space-y-1">
            {traceRun.trace.map((st) => (
              <div key={st.step} className="flex items-start justify-between gap-2 p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="ltr-math text-amber-600 dark:text-amber-300 shrink-0 font-bold">L{st.line}</span>
                <span className="flex-1" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? st.noteAr : st.noteEn}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
