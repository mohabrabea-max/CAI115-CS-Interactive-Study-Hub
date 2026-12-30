import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { runCppCode, type CppRunResult } from '../../engine/cppEngine';
import type { CppStarterProgram, LangMode } from '../../types/course';
import { FormattedText } from '../FormattedText';

interface Props {
  lang: LangMode;
  starters: CppStarterProgram[];
  initialCode?: string;
  initialStdin?: string;
  titleEn?: string;
  titleAr?: string;
}

export const CppCompilerWidget: React.FC<Props> = ({
  lang,
  starters,
  initialCode,
  initialStdin,
  titleEn,
  titleAr,
}) => {
  const isBi = lang === 'bilingual';
  const fallback = starters[0] ?? {
    id: 'blank',
    titleEn: 'Playground',
    titleAr: 'ملعب C++',
    descEn: 'Write any C++ code and run it offline.',
    descAr: 'اكتب أي كود C++ وشغّله أوفلاين فورًا.',
    code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello CAI115!" << endl;\n    return 0;\n}`,
    defaultStdin: '',
  };

  const [activeId, setActiveId] = useState(fallback.id);
  const [usingInitial, setUsingInitial] = useState(Boolean(initialCode));
  const [code, setCode] = useState(initialCode ?? fallback.code);
  const [stdin, setStdin] = useState(initialStdin ?? fallback.defaultStdin);
  const [result, setResult] = useState<CppRunResult | null>(() => runCppCode(initialCode ?? fallback.code, initialStdin ?? fallback.defaultStdin));
  const [stepIdx, setStepIdx] = useState<number | null>(null);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const gutterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCode !== undefined) {
      setUsingInitial(true);
      setCode(initialCode);
      setStdin(initialStdin ?? '');
      setResult(runCppCode(initialCode, initialStdin ?? ''));
      setStepIdx(null);
      setAutoPlaying(false);
    }
  }, [initialCode, initialStdin]);

  useEffect(() => {
    if (!autoPlaying || stepIdx === null || !result || result.trace.length === 0) return;
    if (stepIdx >= result.trace.length - 1) {
      setAutoPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((prev) => (prev === null ? null : Math.min(result.trace.length - 1, prev + 1)));
    }, 750);
    return () => window.clearTimeout(id);
  }, [autoPlaying, stepIdx, result]);

  const lines = useMemo(() => code.split('\n'), [code]);

  const handleSelectStarter = (s: CppStarterProgram) => {
    setUsingInitial(false);
    setActiveId(s.id);
    setCode(s.code);
    setStdin(s.defaultStdin);
    const r = runCppCode(s.code, s.defaultStdin);
    setResult(r);
    setStepIdx(null);
    setAutoPlaying(false);
  };

  const handleRun = () => {
    const r = runCppCode(code, stdin);
    setResult(r);
    setStepIdx(null);
    setAutoPlaying(false);
  };

  const handleStartStep = () => {
    const r = runCppCode(code, stdin);
    setResult(r);
    setAutoPlaying(false);
    if (r.trace.length > 0) setStepIdx(0);
    else setStepIdx(null);
  };

  const handleReset = () => {
    const cur = starters.find((s) => s.id === activeId) ?? fallback;
    const targetCode = usingInitial && initialCode !== undefined ? initialCode : cur.code;
    const targetStdin = usingInitial && initialStdin !== undefined ? initialStdin : cur.defaultStdin;
    setCode(targetCode);
    setStdin(targetStdin);
    setResult(runCppCode(targetCode, targetStdin));
    setStepIdx(null);
    setAutoPlaying(false);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const activeTrace = result && stepIdx !== null ? result.trace[stepIdx] : result?.trace[result.trace.length - 1] ?? null;
  const activeLine = stepIdx !== null && activeTrace ? activeTrace.line : null;

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-4 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-500" />
            <h3 className="font-bold text-sm sm:text-base">
              {titleEn ?? (isBi ? 'كومبايلر C++ التفاعلي (Offline)' : 'Offline C++ Mini-Compiler & Tracer')}
            </h3>
          </div>
          {isBi && titleAr && (
            <p className="text-xs text-cyan-700 dark:text-cyan-300 font-semibold" dir="rtl">
              {titleAr}
            </p>
          )}
        </div>
        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 ltr-math">
          100% Offline JS C++ Engine
        </span>
      </div>

      {/* Starter pills */}
      {starters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {starters.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectStarter(s)}
              dir={isBi ? 'rtl' : 'ltr'}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                !usingInitial && activeId === s.id
                  ? 'bg-cyan-600 text-white border-cyan-500'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              <FormattedText text={isBi ? s.titleAr : s.titleEn} />
            </button>
          ))}
        </div>
      )}

      {/* Editor + Output split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: Code Editor */}
        <div className="xl:col-span-7 space-y-2.5 min-w-0">
          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
              <span className="ltr-code font-semibold text-cyan-300">main.cpp</span>
              <div className="flex items-center gap-2">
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
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            </div>
            <div className="flex ltr-code text-xs sm:text-[13px] leading-6 max-h-[504px] overflow-hidden">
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
                aria-label="C++ Source Code Editor"
                spellCheck={false}
                wrap="off"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={(e) => {
                  if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                }}
                rows={Math.max(9, Math.min(20, lines.length + 1))}
                className="w-full min-w-[260px] p-3 bg-slate-950 text-slate-100 focus:outline-none resize-y leading-6 font-mono overflow-auto whitespace-pre"
              />
            </div>
          </div>

          {/* cin Input Box + Action buttons */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1">
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? 'مدخلات البرنامج (cin Input — افصل بمسافة أو Enter):' : 'Standard Input (cin — space/newline separated):'}
              </label>
              <input
                type="text"
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="e.g. 5 8"
                className="w-full ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={handleRun}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Play className="w-4 h-4" />
                {isBi ? 'تشغيل (Run)' : 'Run'}
              </button>
              <button
                type="button"
                onClick={handleStartStep}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Cpu className="w-4 h-4" />
                {isBi ? 'خطوة بخطوة' : 'Step'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Output Terminal + Memory Watch */}
        <div className="xl:col-span-5 space-y-3 min-w-0">
          {/* Output Console */}
          <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px]">
              <span className="font-semibold text-emerald-400">Console Output (stdout)</span>
              {result && (
                <span className="text-slate-400 ltr-math">
                  {result.ok ? `exit 0 · ${result.stepsExecuted} steps` : 'error'}
                </span>
              )}
            </div>
            <pre className="ltr-code p-3 text-xs sm:text-sm min-h-[92px] max-h-[210px] overflow-auto text-emerald-300 whitespace-pre-wrap">
              {stepIdx !== null && activeTrace
                ? activeTrace.stdout || '(no output yet at this step)'
                : result?.ok
                ? result.stdout || '(program finished with empty output)'
                : '(fix diagnostics below to see output)'}
            </pre>
          </div>

          {/* Step Controls */}
          {stepIdx !== null && result && result.trace.length > 0 && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-700 dark:text-amber-300 ltr-math">
                  Step {stepIdx + 1} / {result.trace.length} (Line {activeTrace?.line})
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (!autoPlaying && stepIdx >= result.trace.length - 1) setStepIdx(0);
                      setAutoPlaying((p) => !p);
                    }}
                    className="btn-press inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px]"
                  >
                    {autoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {autoPlaying ? (isBi ? 'إيقاف' : 'Pause') : (isBi ? 'تشغيل تلقائي' : 'Auto')}
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx <= 0}
                    onClick={() => { setAutoPlaying(false); setStepIdx((i) => Math.max(0, (i ?? 0) - 1)); }}
                    className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx >= result.trace.length - 1}
                    onClick={() => { setAutoPlaying(false); setStepIdx((i) => Math.min(result.trace.length - 1, (i ?? 0) + 1)); }}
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

          {/* Diagnostics */}
          {result && result.diagnostics.length > 0 && (
            <div className="space-y-1.5">
              {result.diagnostics.map((d, i) => (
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

          {/* Live Memory & Call Stack Inspector */}
          {activeTrace && activeTrace.frames.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3 space-y-2">
              <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                {isBi ? 'الذاكرة والمتغيرات (Variables & Call Stack)' : 'Memory Watch (Variables & Call Stack)'}
              </div>
              <div className="space-y-2 max-h-[180px] overflow-auto">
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
                            <span className="text-slate-500">{v.isConst ? 'const ' : ''}{v.type}{v.isRef ? '&' : ''}</span>{' '}
                            <strong>{v.name}</strong> = <span className="text-emerald-600 dark:text-emerald-400 font-bold">{v.value}</span>
                            {v.isRef && v.refTarget && (
                              <span className="ms-1 text-violet-500 font-semibold">→ {v.refTarget}</span>
                            )}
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
