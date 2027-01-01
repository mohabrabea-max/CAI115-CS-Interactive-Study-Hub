import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eraser,
  Eye,
  GraduationCap,
  Play,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  FLOWCHART_SYMBOL_OPTIONS,
  GATE_EXPR_OPTIONS,
  GATE_NAME_OPTIONS,
  REVISION_EXAM_STATS,
  REVISION_SHEET_SECTIONS,
  type CppCodeRevisionItem,
  type RevisionItem,
  type RevisionSection,
} from '../data/revisionSheetExam';
import { runCppCode, type CppRunResult } from '../engine/cppEngine';
import {
  GPA_SCALE_TABLE,
  gradeFullRevisionExam,
  gradeRevisionSection,
  isRevisionItemAnswered,
  type RevisionItemGrade,
} from '../engine/revisionExamGrader';
import type { LangMode, RevisionExamState } from '../types/course';
import { DEFAULT_REVISION_EXAM } from '../utils/storage';
import { FormattedText } from './FormattedText';
import { FlowchartSolutionDiagram, LogicGateSvg, RevisionCircuitSvg } from './RevisionDiagrams';

interface Props {
  lang: LangMode;
  examState: RevisionExamState;
  onUpdateState: (next: RevisionExamState) => void;
  onRecordExam: (mode: string, score: number, total: number) => void;
}

/** Inline Blank C++ IDE card used for each question in Section H2 */
const RevisionCppQuestionCard: React.FC<{
  item: CppCodeRevisionItem;
  lang: LangMode;
  code: string;
  isGraded: boolean;
  grade?: RevisionItemGrade;
  onCodeChange: (next: string) => void;
}> = ({ item, lang, code, isGraded, grade, onCodeChange }) => {
  const isBi = lang === 'bilingual';
  const [testStdin, setTestStdin] = useState(item.sampleStdin);
  const [testRun, setTestRun] = useState<CppRunResult | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  const lines = useMemo(() => (code ? code.split('\n') : ['']), [code]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      onCodeChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const cppRep = grade?.cppReport;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-3 bg-white dark:bg-slate-900/95 ${
        isGraded
          ? grade?.isCorrect
            ? 'border-emerald-500/50'
            : 'border-rose-500/45'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-lg bg-violet-500/15 text-violet-700 dark:text-violet-300 font-bold ltr-math">
            {item.label}
          </span>
          <span className="font-extrabold text-sm">{isBi ? item.titleAr : item.titleEn}</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold ltr-math">
          {isGraded && grade ? `${grade.earned} / ${grade.max} pts` : `${item.points} pts`}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
        <FormattedText text={isBi ? item.promptAr : item.promptEn} />
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800" dir={isBi ? 'rtl' : 'ltr'}>
          <strong className="text-cyan-600 dark:text-cyan-400">{isBi ? 'ترتيب المدخلات: ' : 'Input order: '}</strong>
          <FormattedText text={isBi ? item.inputFormatAr : item.inputFormatEn} />
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 ltr-code text-[11px]">
          <span className="text-slate-400">Sample cin:</span>{' '}
          <span className="text-cyan-300">{item.sampleStdin}</span>{' '}
          <span className="text-slate-400">→</span>{' '}
          <span className="text-emerald-300">{item.sampleStdout.replace(/\n/g, ' | ')}</span>
        </div>
      </div>

      {/* Blank Code Editor */}
      <div className="rounded-xl border border-slate-700 bg-slate-950 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
          <span className="ltr-code font-semibold text-cyan-300">main.cpp ({item.label})</span>
          <button
            type="button"
            disabled={isGraded}
            onClick={() => {
              onCodeChange('');
              setTestRun(null);
            }}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 disabled:opacity-40"
          >
            <Eraser className="w-3 h-3" /> {isBi ? 'مسح' : 'Clear'}
          </button>
        </div>
        <div className="flex ltr-code text-xs leading-6 max-h-[340px] overflow-hidden">
          <div className="select-none py-2.5 px-2 bg-slate-900/70 text-slate-500 text-right border-r border-slate-800 shrink-0 overflow-hidden">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            aria-label={`C++ Editor for ${item.label}`}
            spellCheck={false}
            wrap="off"
            disabled={isGraded}
            value={code}
            onChange={(e) => onCodeChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isBi
                ? '// اكتب كود الـ C++ هنا من الصفر (#include <iostream> ...)'
                : '// Write your complete C++ program from scratch here...'
            }
            rows={Math.max(9, Math.min(16, lines.length + 1))}
            className="w-full p-2.5 bg-slate-950 text-slate-100 placeholder:text-slate-600 focus:outline-none resize-y leading-6 font-mono overflow-auto whitespace-pre disabled:opacity-80"
          />
        </div>
      </div>

      {/* Inline Test-Run Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={testStdin}
          onChange={(e) => setTestStdin(e.target.value)}
          placeholder="Test cin..."
          className="flex-1 min-w-[160px] ltr-code px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
        />
        <button
          type="button"
          onClick={() => setTestRun(runCppCode(code, testStdin))}
          className="btn-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
        >
          <Play className="w-3.5 h-3.5" /> {isBi ? 'تشغيل تجريبي (Run)' : 'Test Run'}
        </button>
      </div>

      {/* Test Run Output / Syntax Diagnostics */}
      {testRun && (
        <div className="space-y-1.5">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 text-xs ltr-code">
            <div className="text-[10px] font-bold text-emerald-400 mb-1">Test Run Output (stdout):</div>
            <pre className="text-emerald-300 whitespace-pre-wrap">
              {testRun.ok ? testRun.stdout || '(empty output)' : '(compilation/runtime error below)'}
            </pre>
          </div>
          {testRun.diagnostics.map((d, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-2 text-xs flex items-start gap-2 ${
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
              <div dir={isBi ? 'rtl' : 'ltr'}>
                <strong className="ltr-math">Line {d.line}:</strong> {isBi ? d.messageAr : d.messageEn}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Graded Automated Test-Case Verdict */}
      {isGraded && cppRep && (
        <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div
            className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${
              cppRep.passedAll
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-200'
            }`}
            dir={isBi ? 'rtl' : 'ltr'}
          >
            <span>
              {cppRep.passedAll
                ? isBi
                  ? 'ممتاز! البرنامج نجح في جميع الاختبارات ✓'
                  : 'Perfect! Program passed all test cases ✓'
                : cppRep.emptyCode
                ? isBi
                  ? 'لم يتم كتابة كود لهذا السؤال (0 درجة).'
                  : 'No code submitted (0 pts).'
                : !cppRep.compiledOk
                ? isBi
                  ? 'يوجد خطأ Syntax/Runtime منع تشغيل الكود:'
                  : 'Syntax/Runtime error prevented execution:'
                : isBi
                ? `نجح ${cppRep.passedCount} من ${cppRep.totalCount} اختبارات:`
                : `Passed ${cppRep.passedCount}/${cppRep.totalCount} test cases:`}
            </span>
            <span className="ltr-math shrink-0">
              {grade?.earned}/{grade?.max} pts
            </span>
          </div>

          {!cppRep.compiledOk &&
            cppRep.diagnostics.map((d, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-800 dark:text-rose-200"
                dir={isBi ? 'rtl' : 'ltr'}
              >
                <strong className="ltr-math">Line {d.line}:</strong> {isBi ? d.messageAr : d.messageEn}
              </div>
            ))}

          {cppRep.missingPatterns.length > 0 && (
            <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200" dir={isBi ? 'rtl' : 'ltr'}>
              <strong>{isBi ? 'متطلبات ناقصة: ' : 'Missing constructs: '}</strong>
              {cppRep.missingPatterns.map((m, i) => (
                <span key={i}>
                  {i > 0 ? ' · ' : ''}
                  <FormattedText text={isBi ? m.labelAr : m.labelEn} />
                </span>
              ))}
            </div>
          )}

          {cppRep.cases.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
              {cppRep.cases.map((c, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg border ${
                    c.passed
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-rose-500/10 border-rose-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span dir={isBi ? 'rtl' : 'ltr'}>{isBi ? c.testCase.labelAr : c.testCase.labelEn}</span>
                    <span className={c.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}>
                      {c.passed ? 'PASS ✓' : 'FAIL ✗'}
                    </span>
                  </div>
                  <div className="ltr-code text-[10px] opacity-80">
                    Exp: {c.testCase.expectedDisplay} · Got:{' '}
                    {c.runResult.ok ? c.runResult.stdout.trim() || '(empty)' : '(error)'}
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
          >
            <Eye className="w-3.5 h-3.5" />
            {showSolution
              ? isBi
                ? 'إخفاء الحل النموذجي'
                : 'Hide Model Solution'
              : isBi
              ? 'عرض الحل النموذجي من شيت المراجعة'
              : 'Show Revision Sheet Model Answer'}
          </button>
          {showSolution && (
            <pre className="ltr-code p-3 rounded-xl bg-slate-950 text-cyan-200 text-xs overflow-x-auto">
              {item.solutionCode}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};

export const RevisionSheetExamView: React.FC<Props> = ({
  lang,
  examState,
  onUpdateState,
  onRecordExam,
}) => {
  const isBi = lang === 'bilingual';
  const [confirmFinal, setConfirmFinal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showScale, setShowScale] = useState(false);

  const activeSectionIdx = useMemo(() => {
    const idx = REVISION_SHEET_SECTIONS.findIndex((s) => s.id === examState.activeSectionId);
    return idx >= 0 ? idx : 0;
  }, [examState.activeSectionId]);
  const activeSection: RevisionSection = REVISION_SHEET_SECTIONS[activeSectionIdx];

  const isSectionSubmitted = (secId: string) =>
    examState.finalSubmitted || examState.submittedSections.includes(secId);

  const activeSubmitted = isSectionSubmitted(activeSection.id);

  // Per-section answered counts & live grades for submitted sections
  const sectionSummaries = useMemo(() => {
    return REVISION_SHEET_SECTIONS.map((sec) => {
      const answered = sec.items.filter((it) => isRevisionItemAnswered(it, examState)).length;
      const submitted = examState.finalSubmitted || examState.submittedSections.includes(sec.id);
      const graded = submitted ? gradeRevisionSection(sec, examState) : null;
      return { sec, answered, total: sec.items.length, submitted, graded };
    });
  }, [examState]);

  const activeGrade = useMemo(() => {
    if (!activeSubmitted) return null;
    return sectionSummaries[activeSectionIdx]?.graded ?? gradeRevisionSection(activeSection, examState);
  }, [activeSubmitted, activeSectionIdx, activeSection, examState, sectionSummaries]);

  const fullReport = useMemo(() => {
    if (!examState.finalSubmitted) return null;
    return gradeFullRevisionExam(REVISION_SHEET_SECTIONS, examState);
  }, [examState]);

  const totalAnswered = useMemo(
    () => sectionSummaries.reduce((a, s) => a + s.answered, 0),
    [sectionSummaries]
  );

  const gradedSectionCount = useMemo(
    () => sectionSummaries.filter((s) => s.submitted).length,
    [sectionSummaries]
  );

  const patchState = (updater: (prev: RevisionExamState) => RevisionExamState) => {
    const next = updater(examState);
    onUpdateState({
      ...next,
      lastSavedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const setActiveSection = (secId: string) => {
    onUpdateState({ ...examState, activeSectionId: secId });
  };

  const handleSubmitSection = (secId: string) => {
    patchState((prev) => ({
      ...prev,
      submittedSections: prev.submittedSections.includes(secId)
        ? prev.submittedSections
        : [...prev.submittedSections, secId],
    }));
  };

  const handleRetrySection = (secId: string) => {
    if (examState.finalSubmitted) return;
    patchState((prev) => ({
      ...prev,
      submittedSections: prev.submittedSections.filter((id) => id !== secId),
    }));
  };

  const handleFinalSubmit = () => {
    const allIds = REVISION_SHEET_SECTIONS.map((s) => s.id);
    const nextState: RevisionExamState = {
      ...examState,
      submittedSections: allIds,
      finalSubmitted: true,
      finalSubmittedAt: new Date().toLocaleString(),
      lastSavedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    const report = gradeFullRevisionExam(REVISION_SHEET_SECTIONS, nextState);
    onUpdateState(nextState);
    onRecordExam(
      `CAI115 Revision Sheet (${report.gpaResult.letter} · GPA ${report.gpaResult.gpa.toFixed(2)})`,
      Math.round(report.earned * 10) / 10,
      report.max
    );
    setConfirmFinal(false);
  };

  const handleResetExam = () => {
    onUpdateState({ ...DEFAULT_REVISION_EXAM });
    setConfirmReset(false);
    setConfirmFinal(false);
  };

  // Group consecutive items by subGroupEn for clean section layout
  const groupedItems = useMemo(() => {
    const groups: { key: string; titleEn?: string; titleAr?: string; items: RevisionItem[] }[] = [];
    for (const item of activeSection.items) {
      const key = item.subGroupEn ?? '_default';
      const last = groups[groups.length - 1];
      if (last && last.key === key) {
        last.items.push(item);
      } else {
        groups.push({ key, titleEn: item.subGroupEn, titleAr: item.subGroupAr, items: [item] });
      }
    }
    return groups;
  }, [activeSection]);

  return (
    <div className="space-y-4">
      {/* Top Sticky Exam Control & Auto-Save Bar */}
      <div className="rounded-2xl border border-cyan-500/35 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1" dir={isBi ? 'rtl' : 'ltr'}>
            <div className="flex flex-wrap items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan-500 shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold">
                {isBi
                  ? 'امتحان شيت المراجعة الشامل (CAI115 Revision Sheet)'
                  : 'Standalone CAI115 Revision Sheet Full Exam'}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <Save className="w-3 h-3" />
                {examState.lastSavedAt
                  ? isBi
                    ? `محفوظ تلقائيًا (${examState.lastSavedAt})`
                    : `Auto-saved (${examState.lastSavedAt})`
                  : isBi
                  ? 'الحفظ التلقائي مفعّل'
                  : 'Auto-save Active'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isBi
                ? `جميع الأقسام الـ 9 من شيت المراجعة الرسمي (${REVISION_EXAM_STATS.totalQuestions} سؤالًا · ${REVISION_EXAM_STATS.totalPoints} درجة). يمكنك الحل على راحتك والخروج والعودة في أي وقت، وتصحيح كل Section لوحده، ثم تسليم الامتحان بالكامل لحساب النسبة والـ Grade والـ GPA من 4.`
                : `All 9 official Revision Sheet sections (${REVISION_EXAM_STATS.totalQuestions} items · ${REVISION_EXAM_STATS.totalPoints} pts). Progress saves automatically so you can leave and resume anytime, grade each section independently, and submit the full exam for Percentage, Letter Grade & 4.00 GPA.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!examState.finalSubmitted && !confirmFinal && (
              <button
                type="button"
                onClick={() => setConfirmFinal(true)}
                className="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white text-xs sm:text-sm font-extrabold shadow-sm"
              >
                <Award className="w-4 h-4" />
                {isBi ? 'تسليم الامتحان بالكامل (GPA)' : 'Submit Full Exam (GPA)'}
              </button>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn-press inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-500/20"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isBi ? 'إعادة من الصفر' : 'Reset Exam'}
              </button>
            ) : (
              <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs">
                <span className="font-bold text-rose-700 dark:text-rose-200 px-1" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? 'مسح كل إجابات الشيت؟' : 'Reset all answers?'}
                </span>
                <button
                  type="button"
                  onClick={handleResetExam}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold"
                >
                  {isBi ? 'نعم' : 'Yes'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg bg-slate-700 text-slate-200 font-semibold"
                >
                  {isBi ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Inline Final Submit Confirmation */}
        {confirmFinal && !examState.finalSubmitted && (
          <div
            className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
            dir={isBi ? 'rtl' : 'ltr'}
          >
            <div className="space-y-0.5">
              <div className="font-extrabold text-cyan-800 dark:text-cyan-200">
                {isBi
                  ? `تأكيد التسليم النهائي للامتحان بالكامل؟ (تمت الإجابة على ${totalAnswered} من ${REVISION_EXAM_STATS.totalQuestions} سؤال)`
                  : `Confirm Final Full-Exam Submission? (${totalAnswered}/${REVISION_EXAM_STATS.totalQuestions} answered)`}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isBi
                  ? 'سيتم تصحيح جميع الأقسام الـ 9 معًا وإصدار شهادة النسبة المئوية والتقدير (Grade) وحساب الـ GPA من 4.00.'
                  : 'All 9 sections will be graded together to calculate your final Percentage, Letter Grade, and 4.00 GPA.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="btn-press px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs"
              >
                {isBi ? 'تأكيد التسليم وحساب الـ GPA ✓' : 'Confirm & Calculate GPA ✓'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmFinal(false)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              >
                {isBi ? 'رجوع للمراجعة' : 'Cancel'}
              </button>
            </div>
          </div>
        )}

        {/* Overall Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi
                ? `التقدّم المحفوظ: ${totalAnswered} / ${REVISION_EXAM_STATS.totalQuestions} سؤال · ${gradedSectionCount} / ${REVISION_EXAM_STATS.sectionCount} أقسام مصحّحة`
                : `Saved Progress: ${totalAnswered}/${REVISION_EXAM_STATS.totalQuestions} answered · ${gradedSectionCount}/${REVISION_EXAM_STATS.sectionCount} sections graded`}
            </span>
            <span className="ltr-math font-bold text-cyan-600 dark:text-cyan-400">
              {Math.round((totalAnswered / REVISION_EXAM_STATS.totalQuestions) * 100)}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${Math.round((totalAnswered / REVISION_EXAM_STATS.totalQuestions) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* FINAL FULL-EXAM REPORT CARD (Percentage + Letter Grade + 4.00 GPA) */}
      {fullReport && (
        <div className="rounded-2xl border-2 border-emerald-500/50 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/70 text-slate-100 p-5 sm:p-6 space-y-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1" dir={isBi ? 'rtl' : 'ltr'}>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                {isBi ? 'نتيجة امتحان شيت المراجعة الشامل' : 'CAI115 Revision Sheet — Final Exam Report'}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {isBi
                  ? `التقدير: ${fullReport.gpaResult.labelAr} (${fullReport.gpaResult.letter})`
                  : `Standing: ${fullReport.gpaResult.labelEn} (${fullReport.gpaResult.letter})`}
              </h3>
              {examState.finalSubmittedAt && (
                <p className="text-xs text-slate-400 ltr-math">Submitted: {examState.finalSubmittedAt}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowScale((s) => !s)}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold"
            >
              {showScale
                ? isBi
                  ? 'إخفاء جدول الـ GPA'
                  : 'Hide GPA Scale'
                : isBi
                ? 'عرض جدول تقديرات GPA (من 4)'
                : 'View 4.00 GPA Scale'}
            </button>
          </div>

          {/* 4 Big KPI Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
              <div className="text-xs text-slate-400">{isBi ? 'مجموع الدرجات' : 'Total Score'}</div>
              <div className="text-2xl sm:text-3xl font-extrabold ltr-math text-white">
                {fullReport.earned} <span className="text-base text-slate-400">/ {fullReport.max}</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
              <div className="text-xs text-slate-400">{isBi ? 'النسبة المئوية' : 'Percentage'}</div>
              <div className={`text-2xl sm:text-3xl font-extrabold ltr-math ${fullReport.gpaResult.colorClass}`}>
                {fullReport.percentage.toFixed(1)}%
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
              <div className="text-xs text-slate-400">{isBi ? 'التقدير (Grade)' : 'Letter Grade'}</div>
              <div className={`text-3xl sm:text-4xl font-black ltr-math ${fullReport.gpaResult.colorClass}`}>
                {fullReport.gpaResult.letter}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-center space-y-1">
              <div className="text-xs text-emerald-200">{isBi ? 'المعدل التراكمي (GPA)' : 'GPA (4.00 Scale)'}</div>
              <div className="text-3xl sm:text-4xl font-black ltr-math text-emerald-300">
                {fullReport.gpaResult.gpa.toFixed(2)}{' '}
                <span className="text-sm font-semibold text-emerald-200/80">/ 4.00</span>
              </div>
            </div>
          </div>

          {/* Collapsible 4.00 GPA Scale Reference */}
          {showScale && (
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-700">
              <div className="text-xs font-bold text-cyan-300 mb-2" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? 'جدول حساب التقدير والمعدل (FCAI 4.00 GPA Scale):' : '4.00 Credit-Hour GPA Grading Scale:'}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 text-[11px] ltr-math">
                {GPA_SCALE_TABLE.map((row) => (
                  <div
                    key={row.letter}
                    className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between ${
                      row.letter === fullReport.gpaResult.letter
                        ? 'bg-emerald-500/20 border-emerald-400 font-bold'
                        : 'bg-slate-900/80 border-slate-800 text-slate-300'
                    }`}
                  >
                    <span className={row.colorClass}>{row.letter}</span>
                    <span>{row.minPct > 0 ? `≥ ${row.minPct}%` : '< 60%'}</span>
                    <span className="font-bold">{row.gpa.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Per-Section Breakdown Table */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'تفاصيل الدرجات لكل Section (اضغط على أي قسم لمراجعة إجاباته):' : 'Per-Section Breakdown (click any section to review):'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {fullReport.sections.map((sg) => {
                const secMeta = REVISION_SHEET_SECTIONS.find((s) => s.id === sg.sectionId)!;
                return (
                  <button
                    key={sg.sectionId}
                    type="button"
                    onClick={() => setActiveSection(sg.sectionId)}
                    className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-cyan-300">{secMeta.code}</span>
                      <span className="ltr-math font-extrabold">
                        {sg.earned}/{sg.max} ({sg.percentage.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300 truncate" dir={isBi ? 'rtl' : 'ltr'}>
                      {isBi ? secMeta.titleAr : secMeta.titleEn}
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full ${
                          sg.percentage >= 80
                            ? 'bg-emerald-400'
                            : sg.percentage >= 60
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                        }`}
                        style={{ width: `${Math.min(100, sg.percentage)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 9-Section Navigation Strip */}
      <div className="flex flex-wrap gap-1.5">
        {sectionSummaries.map(({ sec, answered, total, submitted, graded }) => {
          const isCurrent = sec.id === activeSection.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`btn-press flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                isCurrent
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                  : submitted
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200 hover:border-emerald-400'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              <span className="ltr-math">{sec.code}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ltr-math ${
                  isCurrent
                    ? 'bg-white/20 text-white'
                    : submitted
                    ? 'bg-emerald-600/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {submitted && graded ? `✓ ${graded.earned}/${graded.max}` : `${answered}/${total}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Section Header & Per-Section Score Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1" dir={isBi ? 'rtl' : 'ltr'}>
            <h3 className="text-lg sm:text-xl font-extrabold text-cyan-700 dark:text-cyan-300">
              {isBi ? activeSection.titleAr : activeSection.titleEn}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isBi ? activeSection.instructionsAr : activeSection.instructionsEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!activeSubmitted ? (
              <button
                type="button"
                onClick={() => handleSubmitSection(activeSection.id)}
                className="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold"
              >
                <Send className="w-3.5 h-3.5" />
                {isBi ? `صحّح ${activeSection.code} فقط` : `Submit ${activeSection.code} Only`}
              </button>
            ) : (
              !examState.finalSubmitted && (
                <button
                  type="button"
                  onClick={() => handleRetrySection(activeSection.id)}
                  className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-200 text-xs font-bold hover:bg-amber-500/25"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {isBi ? `إعادة محاولة ${activeSection.code}` : `Retry ${activeSection.code}`}
                </button>
              )
            )}
          </div>
        </div>

        {/* Section Score Result Banner (when submitted) */}
        {activeSubmitted && activeGrade && (
          <div
            className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm ${
              activeGrade.percentage >= 80
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
                : activeGrade.percentage >= 60
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-900 dark:text-amber-200'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-900 dark:text-rose-200'
            }`}
            dir={isBi ? 'rtl' : 'ltr'}
          >
            <div className="flex items-center gap-2 font-extrabold">
              {activeGrade.percentage >= 60 ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
              )}
              <span>
                {isBi
                  ? `نتيجة ${activeSection.code}: ${activeGrade.earned} من ${activeGrade.max} درجة (${activeGrade.percentage.toFixed(1)}%)`
                  : `${activeSection.code} Score: ${activeGrade.earned} / ${activeGrade.max} pts (${activeGrade.percentage.toFixed(1)}%)`}
              </span>
            </div>
            <span className="text-xs opacity-85">
              {isBi
                ? 'يمكنك مراجعة الإجابات النموذجية تحت كل سؤال والانتقال لباقي الأقسام.'
                : 'Review model answers below and continue with other sections.'}
            </span>
          </div>
        )}
      </div>

      {/* Render Active Section Items Grouped by Official Sub-Groups */}
      <div className="space-y-4">
        {groupedItems.map((group) => {
          const isCompactGrid =
            group.items[0]?.kind === 'conversion' ||
            group.items[0]?.kind === 'complement' ||
            group.items[0]?.kind === 'binary-math';
          const isGateGrid = group.items[0]?.kind === 'gate-id';

          return (
            <div key={group.key} className="space-y-2.5">
              {group.titleEn && (
                <h4
                  className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 px-1"
                  dir={isBi ? 'rtl' : 'ltr'}
                >
                  {isBi ? group.titleAr : group.titleEn}
                </h4>
              )}

              {/* Compact Input Grid for Sections A, B, C */}
              {isCompactGrid ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {group.items.map((item) => {
                    if (
                      item.kind !== 'conversion' &&
                      item.kind !== 'complement' &&
                      item.kind !== 'binary-math'
                    )
                      return null;
                    const val = examState.textAnswers[item.id] ?? '';
                    const g = activeGrade?.items[item.id];
                    return (
                      <div
                        key={item.id}
                        className={`rounded-xl border p-3 space-y-2 bg-white dark:bg-slate-900/95 ${
                          activeSubmitted
                            ? g?.isCorrect
                              ? 'border-emerald-500/50 bg-emerald-500/5'
                              : 'border-rose-500/45 bg-rose-500/5'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">{item.label}</span>
                          <span className="text-[10px] font-semibold text-slate-400 ltr-math">
                            {activeSubmitted && g ? `${g.earned}/${g.max}` : `${item.points} pt`}
                          </span>
                        </div>
                        <div className="font-extrabold text-sm ltr-math text-slate-800 dark:text-slate-100">
                          {item.promptExpr}
                        </div>
                        <input
                          type="text"
                          disabled={activeSubmitted}
                          value={val}
                          onChange={(e) =>
                            patchState((prev) => ({
                              ...prev,
                              textAnswers: { ...prev.textAnswers, [item.id]: e.target.value },
                            }))
                          }
                          placeholder={isBi ? 'اكتب الإجابة...' : 'Enter answer...'}
                          className="w-full ltr-code px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-80"
                        />
                        {activeSubmitted && g && (
                          <div className="text-[11px] space-y-0.5 pt-0.5">
                            <div
                              className={`font-bold flex items-center gap-1 ${
                                g.isCorrect
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {g.isCorrect ? (
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 shrink-0" />
                              )}
                              <span className="ltr-code">Ans: {item.expected}</span>
                            </div>
                            <div className="text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                              {isBi ? item.explanationAr : item.explanationEn}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : isGateGrid ? (
                /* Section E Q1: 7 SVG Logic Gate Identification Cards */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {group.items.map((item) => {
                    if (item.kind !== 'gate-id') return null;
                    const ans = examState.gateAnswers[item.id] ?? {};
                    const g = activeGrade?.items[item.id];
                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl border p-4 space-y-3 bg-white dark:bg-slate-900/95 ${
                          activeSubmitted
                            ? g?.isCorrect
                              ? 'border-emerald-500/50'
                              : 'border-rose-500/45'
                            : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">{item.label}</span>
                          <span className="text-[11px] font-bold ltr-math text-slate-400">
                            {activeSubmitted && g ? `${g.earned}/${g.max} pt` : `${item.points} pt`}
                          </span>
                        </div>
                        <div className="flex justify-center py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                          <LogicGateSvg gate={item.gateKey} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                              {isBi ? 'اسم البوابة (Gate):' : 'Gate Name:'}
                            </label>
                            <select
                              disabled={activeSubmitted}
                              value={ans.name ?? ''}
                              onChange={(e) =>
                                patchState((prev) => ({
                                  ...prev,
                                  gateAnswers: {
                                    ...prev.gateAnswers,
                                    [item.id]: { ...prev.gateAnswers[item.id], name: e.target.value },
                                  },
                                }))
                              }
                              className="w-full ltr-code px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold"
                            >
                              <option value="">— Select —</option>
                              {GATE_NAME_OPTIONS.map((gn) => (
                                <option key={gn} value={gn}>
                                  {gn}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                              {isBi ? 'المعادلة (Y =):' : 'Expression (Y =):'}
                            </label>
                            <select
                              disabled={activeSubmitted}
                              value={ans.expr ?? ''}
                              onChange={(e) =>
                                patchState((prev) => ({
                                  ...prev,
                                  gateAnswers: {
                                    ...prev.gateAnswers,
                                    [item.id]: { ...prev.gateAnswers[item.id], expr: e.target.value },
                                  },
                                }))
                              }
                              className="w-full ltr-code px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold"
                            >
                              <option value="">— Select —</option>
                              {GATE_EXPR_OPTIONS.map((ex) => (
                                <option key={ex} value={ex}>
                                  {ex}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        {activeSubmitted && g && (
                          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[11px] space-y-0.5">
                            <div className="font-bold ltr-code text-emerald-600 dark:text-emerald-400">
                              Model: {item.expectedName} · Y = {item.expectedExpr}
                            </div>
                            <div className="text-slate-600 dark:text-slate-300">{item.explanationEn}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Full-Width Question Cards (MCQ, T/F, Fill, Circuit, Trace, Flowchart, C++ Code) */
                <div className="space-y-3">
                  {group.items.map((item) => {
                    const g = activeGrade?.items[item.id];

                    // MCQ & True/False
                    if (item.kind === 'mcq' || item.kind === 'tf') {
                      const picked = examState.choiceAnswers[item.id];
                      const opts =
                        item.kind === 'mcq'
                          ? isBi
                            ? item.optionsAr
                            : item.optionsEn
                          : isBi
                          ? ['صح (True)', 'خطأ (False)']
                          : ['True', 'False'];
                      const promptText =
                        item.kind === 'mcq'
                          ? isBi
                            ? item.questionAr
                            : item.questionEn
                          : isBi
                          ? item.statementAr
                          : item.statementEn;

                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-4 space-y-3 bg-white dark:bg-slate-900/95 ${
                            activeSubmitted
                              ? g?.isCorrect
                                ? 'border-emerald-500/50'
                                : 'border-rose-500/45'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">{item.label}</span>
                            <span className="text-[11px] font-bold ltr-math text-slate-400">
                              {activeSubmitted && g ? `${g.earned}/${g.max} pt` : `${item.points} pt`}
                            </span>
                          </div>
                          <div className="font-bold text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                            <FormattedText text={promptText} />
                          </div>
                          <div className={`grid gap-2 ${item.kind === 'tf' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
                            {opts.map((opt, oIdx) => {
                              const selected = picked === oIdx;
                              const isRight = oIdx === item.correctIndex;
                              let cls =
                                'border-slate-300 dark:border-slate-700 hover:border-cyan-500/60';
                              if (activeSubmitted) {
                                if (isRight) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold';
                                else if (selected) cls = 'bg-rose-500/20 border-rose-500 text-rose-800 dark:text-rose-200';
                              } else if (selected) {
                                cls = 'bg-cyan-600 text-white border-cyan-500 font-bold';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  disabled={activeSubmitted}
                                  onClick={() =>
                                    patchState((prev) => ({
                                      ...prev,
                                      choiceAnswers: { ...prev.choiceAnswers, [item.id]: oIdx },
                                    }))
                                  }
                                  dir={isBi ? 'rtl' : 'ltr'}
                                  className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm text-start transition-colors disabled:cursor-default ${cls}`}
                                >
                                  <FormattedText text={opt} />
                                </button>
                              );
                            })}
                          </div>
                          {activeSubmitted && (
                            <div
                              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs"
                              dir={isBi ? 'rtl' : 'ltr'}
                            >
                              <FormattedText text={isBi ? item.explanationAr : item.explanationEn} />
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Fill-in-the-blank
                    if (item.kind === 'fill') {
                      const val = examState.textAnswers[item.id] ?? '';
                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-4 space-y-2.5 bg-white dark:bg-slate-900/95 ${
                            activeSubmitted
                              ? g?.isCorrect
                                ? 'border-emerald-500/50'
                                : 'border-rose-500/45'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">{item.label}</span>
                            <span className="text-[11px] font-bold ltr-math text-slate-400">
                              {activeSubmitted && g ? `${g.earned}/${g.max} pt` : `${item.points} pt`}
                            </span>
                          </div>
                          <div className="font-bold text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                            {isBi ? item.promptAr : item.promptEn}
                          </div>
                          <input
                            type="text"
                            disabled={activeSubmitted}
                            value={val}
                            onChange={(e) =>
                              patchState((prev) => ({
                                ...prev,
                                textAnswers: { ...prev.textAnswers, [item.id]: e.target.value },
                              }))
                            }
                            placeholder={isBi ? 'اكتب الكلمة الناقصة (عربي أو إنجليزي)...' : 'Type the missing word...'}
                            className="w-full sm:max-w-md px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                          />
                          {activeSubmitted && (
                            <div className="text-xs p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-0.5" dir={isBi ? 'rtl' : 'ltr'}>
                              <div className="font-bold text-emerald-600 dark:text-emerald-400">
                                {isBi ? 'الإجابة النموذجية: ' : 'Model Answer: '}
                                <span className="ltr-code">{item.modelAnswer}</span>
                              </div>
                              <div>{isBi ? item.explanationAr : item.explanationEn}</div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Section E Q2: Circuit + Interactive Truth Table
                    if (item.kind === 'circuit') {
                      const ans = examState.circuitAnswers[item.id] ?? {};
                      const tbl = ans.table ?? {};
                      const toggleCell = (key: string) => {
                        if (activeSubmitted) return;
                        const cur = tbl[key];
                        const nextVal: 0 | 1 = cur === 0 ? 1 : 0;
                        patchState((prev) => {
                          const prevC = prev.circuitAnswers[item.id] ?? {};
                          return {
                            ...prev,
                            circuitAnswers: {
                              ...prev.circuitAnswers,
                              [item.id]: {
                                ...prevC,
                                table: { ...(prevC.table ?? {}), [key]: nextVal },
                              },
                            },
                          };
                        });
                      };

                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-4 sm:p-5 space-y-4 bg-white dark:bg-slate-900/95 ${
                            activeSubmitted
                              ? g?.isCorrect
                                ? 'border-emerald-500/50'
                                : 'border-amber-500/45'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-extrabold text-sm text-cyan-600 dark:text-cyan-400 ltr-math">
                              Circuit {item.label}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold ltr-math">
                              {activeSubmitted && g ? `${g.earned} / ${g.max} pts` : `${item.points} pts`}
                            </span>
                          </div>

                          <div className="flex justify-center p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                            <RevisionCircuitSvg circuitId={item.circuitId} />
                          </div>

                          {/* Expression selectors for X1, X2, Y */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                            {(
                              [
                                ['x1', 'X1 =', item.x1Options, item.expectedX1],
                                ['x2', 'X2 =', item.x2Options, item.expectedX2],
                                ['y', 'Y =', item.yOptions, item.expectedY],
                              ] as const
                            ).map(([field, lbl, opts, exp]) => {
                              const curVal = ans[field] ?? '';
                              const ok = activeSubmitted && curVal === exp;
                              const bad = activeSubmitted && curVal !== exp;
                              return (
                                <div key={field} className="space-y-1">
                                  <label className="block font-bold ltr-math text-slate-600 dark:text-slate-300">
                                    {lbl}
                                  </label>
                                  <select
                                    disabled={activeSubmitted}
                                    value={curVal}
                                    onChange={(e) =>
                                      patchState((prev) => ({
                                        ...prev,
                                        circuitAnswers: {
                                          ...prev.circuitAnswers,
                                          [item.id]: {
                                            ...(prev.circuitAnswers[item.id] ?? {}),
                                            [field]: e.target.value,
                                          },
                                        },
                                      }))
                                    }
                                    className={`w-full ltr-code px-2.5 py-2 rounded-xl border text-xs font-bold ${
                                      ok
                                        ? 'border-emerald-500 bg-emerald-500/15'
                                        : bad
                                        ? 'border-rose-500 bg-rose-500/15'
                                        : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950'
                                    }`}
                                  >
                                    <option value="">— Select {lbl.replace(' =', '')} —</option>
                                    {opts.map((o) => (
                                      <option key={o} value={o}>
                                        {o}
                                      </option>
                                    ))}
                                  </select>
                                  {bad && (
                                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 ltr-code">
                                      ✓ {exp}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Interactive 8-Row Truth Table */}
                          <div className="space-y-1.5">
                            <div className="text-xs font-bold text-slate-600 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                              {isBi
                                ? 'جدول الحقيقة (اضغط على كل خانة في X1 و X2 و Y للتبديل بين 0 و 1):'
                                : 'Truth Table (click each X1, X2, Y cell to toggle 0 / 1):'}
                            </div>
                            <div className="overflow-x-auto">
                              <table className="w-full text-center text-xs ltr-code border-collapse">
                                <thead>
                                  <tr className="bg-slate-100 dark:bg-slate-800/90">
                                    <th className="p-2 border border-slate-300 dark:border-slate-700">A</th>
                                    <th className="p-2 border border-slate-300 dark:border-slate-700">B</th>
                                    <th className="p-2 border border-slate-300 dark:border-slate-700">C</th>
                                    <th className="p-2 border border-slate-300 dark:border-slate-700 text-amber-600 dark:text-amber-300">X1</th>
                                    <th className="p-2 border border-slate-300 dark:border-slate-700 text-amber-600 dark:text-amber-300">X2</th>
                                    <th className="p-2 border border-slate-300 dark:border-slate-700 text-emerald-600 dark:text-emerald-400">Y</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {item.truthTable.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                      <td className="p-1.5 border border-slate-200 dark:border-slate-800">{row.a}</td>
                                      <td className="p-1.5 border border-slate-200 dark:border-slate-800">{row.b}</td>
                                      <td className="p-1.5 border border-slate-200 dark:border-slate-800">{row.c}</td>
                                      {(['x1', 'x2', 'y'] as const).map((col) => {
                                        const cellKey = `${rIdx}_${col}`;
                                        const val = tbl[cellKey];
                                        const exp = row[col];
                                        const ok = activeSubmitted && val === exp;
                                        const bad = activeSubmitted && val !== exp;
                                        return (
                                          <td key={col} className="p-1 border border-slate-200 dark:border-slate-800">
                                            <button
                                              type="button"
                                              disabled={activeSubmitted}
                                              onClick={() => toggleCell(cellKey)}
                                              className={`w-12 py-1 rounded-lg font-extrabold border transition-colors ${
                                                ok
                                                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                                                  : bad
                                                  ? 'bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300'
                                                  : val === 1
                                                  ? 'bg-cyan-600 text-white border-cyan-500'
                                                  : val === 0
                                                  ? 'bg-slate-200 dark:bg-slate-700 border-slate-400 dark:border-slate-600'
                                                  : 'bg-slate-50 dark:bg-slate-950 border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
                                              }`}
                                            >
                                              {val === undefined ? '—' : val}
                                              {bad && <span className="ms-1 text-[10px] text-emerald-400">({exp})</span>}
                                            </button>
                                          </td>
                                        );
                                      })}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>

                          {activeSubmitted && (
                            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs" dir={isBi ? 'rtl' : 'ltr'}>
                              {isBi ? item.explanationAr : item.explanationEn}
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Section G: Output Tracing
                    if (item.kind === 'output-trace') {
                      const val = examState.textAnswers[item.id] ?? '';
                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-4 space-y-3 bg-white dark:bg-slate-900/95 ${
                            activeSubmitted
                              ? g?.isCorrect
                                ? 'border-emerald-500/50'
                                : 'border-rose-500/45'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-cyan-600 dark:text-cyan-400 ltr-math">{item.label}</span>
                            <span className="font-bold ltr-math text-slate-400">
                              {activeSubmitted && g ? `${g.earned}/${g.max} pts` : `${item.points} pts`}
                            </span>
                          </div>
                          <div className="font-bold text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                            {isBi ? item.questionAr : item.questionEn}
                          </div>
                          <pre className="ltr-code p-3 rounded-xl bg-slate-950 text-cyan-200 text-xs sm:text-sm overflow-x-auto">
                            {item.code}
                          </pre>
                          <input
                            type="text"
                            disabled={activeSubmitted}
                            value={val}
                            onChange={(e) =>
                              patchState((prev) => ({
                                ...prev,
                                textAnswers: { ...prev.textAnswers, [item.id]: e.target.value },
                              }))
                            }
                            placeholder={isBi ? 'اكتب الـ Output المتوقع...' : 'Type exact output...'}
                            className="w-full sm:max-w-xs ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
                          />
                          {activeSubmitted && (
                            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs space-y-1" dir={isBi ? 'rtl' : 'ltr'}>
                              <div className="font-bold text-emerald-600 dark:text-emerald-400">
                                {isBi ? 'الناتج الصحيح: ' : 'Expected Output: '}
                                <code className="ltr-code">{item.expected}</code>
                              </div>
                              <div>
                                <FormattedText text={isBi ? item.explanationAr : item.explanationEn} />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Section H1: Interactive Flowchart & Algorithm Design
                    if (item.kind === 'flowchart') {
                      const ans = examState.flowchartAnswers[item.id] ?? {};
                      const syms = ans.symbols ?? {};
                      return (
                        <div
                          key={item.id}
                          className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 bg-white dark:bg-slate-900/95 ${
                            activeSubmitted
                              ? g?.isCorrect
                                ? 'border-emerald-500/50'
                                : 'border-amber-500/45'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-extrabold text-sm text-cyan-700 dark:text-cyan-300" dir={isBi ? 'rtl' : 'ltr'}>
                              {isBi ? item.titleAr : item.titleEn}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold ltr-math">
                              {activeSubmitted && g ? `${g.earned}/${g.max} pts` : `${item.points} pts`}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                            <FormattedText text={isBi ? item.promptAr : item.promptEn} />
                          </p>

                          {/* Symbol selection grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                            {item.stages.map((st, sIdx) => {
                              const picked = syms[sIdx] ?? '';
                              const ok = activeSubmitted && picked === st.expectedSymbol;
                              const bad = activeSubmitted && picked !== st.expectedSymbol;
                              return (
                                <div key={sIdx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                                  <div className="font-bold" dir={isBi ? 'rtl' : 'ltr'}>
                                    {sIdx + 1}. {isBi ? st.stepAr : st.stepEn}
                                  </div>
                                  <select
                                    disabled={activeSubmitted}
                                    value={picked}
                                    onChange={(e) =>
                                      patchState((prev) => {
                                        const prevF = prev.flowchartAnswers[item.id] ?? {};
                                        return {
                                          ...prev,
                                          flowchartAnswers: {
                                            ...prev.flowchartAnswers,
                                            [item.id]: {
                                              ...prevF,
                                              symbols: { ...(prevF.symbols ?? {}), [sIdx]: e.target.value },
                                            },
                                          },
                                        };
                                      })
                                    }
                                    className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                                      ok
                                        ? 'border-emerald-500 bg-emerald-500/15'
                                        : bad
                                        ? 'border-rose-500 bg-rose-500/15'
                                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                                    }`}
                                  >
                                    <option value="">{isBi ? '— اختر رمز الـ Flowchart —' : '— Choose symbol —'}</option>
                                    {FLOWCHART_SYMBOL_OPTIONS.map((opt) => (
                                      <option key={opt.key} value={opt.key}>
                                        {isBi ? opt.ar : opt.en}
                                      </option>
                                    ))}
                                  </select>
                                  {bad && (
                                    <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                                      ✓ {FLOWCHART_SYMBOL_OPTIONS.find((o) => o.key === st.expectedSymbol)?.[isBi ? 'ar' : 'en']}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Core Formula / Decision choice */}
                          <div className="space-y-1.5 text-xs">
                            <div className="font-bold" dir={isBi ? 'rtl' : 'ltr'}>
                              {isBi ? item.formulaPromptAr : item.formulaPromptEn}
                            </div>
                            <div className="space-y-1.5">
                              {(isBi ? item.formulaOptionsAr : item.formulaOptionsEn).map((opt, fIdx) => {
                                const sel = ans.formulaIdx === fIdx;
                                const right = fIdx === item.correctFormulaIdx;
                                let cls = 'border-slate-300 dark:border-slate-700';
                                if (activeSubmitted) {
                                  if (right) cls = 'bg-emerald-500/20 border-emerald-500 font-bold';
                                  else if (sel) cls = 'bg-rose-500/20 border-rose-500';
                                } else if (sel) {
                                  cls = 'bg-cyan-600 text-white border-cyan-500 font-bold';
                                }
                                return (
                                  <button
                                    key={fIdx}
                                    type="button"
                                    disabled={activeSubmitted}
                                    onClick={() =>
                                      patchState((prev) => ({
                                        ...prev,
                                        flowchartAnswers: {
                                          ...prev.flowchartAnswers,
                                          [item.id]: {
                                            ...(prev.flowchartAnswers[item.id] ?? {}),
                                            formulaIdx: fIdx,
                                          },
                                        },
                                      }))
                                    }
                                    dir={isBi ? 'rtl' : 'ltr'}
                                    className={`w-full text-start px-3 py-2 rounded-xl border transition-colors ${cls}`}
                                  >
                                    <FormattedText text={opt} />
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Optional Algorithm Draft Scratchpad */}
                          <textarea
                            rows={2}
                            disabled={activeSubmitted}
                            value={examState.textAnswers[`${item.id}_notes`] ?? ''}
                            onChange={(e) =>
                              patchState((prev) => ({
                                ...prev,
                                textAnswers: { ...prev.textAnswers, [`${item.id}_notes`]: e.target.value },
                              }))
                            }
                            placeholder={
                              isBi
                                ? '(اختياري) اكتب خطوات الخوارزمية هنا للتدريب...'
                                : '(Optional) Draft the algorithm steps here...'
                            }
                            className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                          />

                          {activeSubmitted && (
                            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2.5 text-xs">
                              <div className="font-bold text-emerald-700 dark:text-emerald-300" dir={isBi ? 'rtl' : 'ltr'}>
                                {isBi ? 'الحل النموذجي (Algorithm + Flowchart):' : 'Official Model Algorithm & Flowchart:'}
                              </div>
                              <FlowchartSolutionDiagram id={item.diagramId} />
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]" dir={isBi ? 'rtl' : 'ltr'}>
                                {(isBi ? item.algorithmStepsAr : item.algorithmStepsEn).map((st, idx) => (
                                  <div key={idx} className="font-medium">
                                    {st}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // Section H2: Blank C++ IDE Programs
                    if (item.kind === 'cpp-code') {
                      return (
                        <RevisionCppQuestionCard
                          key={item.id}
                          item={item}
                          lang={lang}
                          code={examState.codeAnswers[item.id] ?? ''}
                          isGraded={activeSubmitted}
                          grade={g}
                          onCodeChange={(nextCode) =>
                            patchState((prev) => ({
                              ...prev,
                              codeAnswers: { ...prev.codeAnswers, [item.id]: nextCode },
                            }))
                          }
                        />
                      );
                    }

                    return null;
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Section Navigation & Per-Section Submit Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={activeSectionIdx <= 0}
          onClick={() => setActiveSection(REVISION_SHEET_SECTIONS[activeSectionIdx - 1].id)}
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="w-4 h-4" />
          {isBi ? 'السيكشن السابق' : 'Prev Section'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {!activeSubmitted ? (
            <button
              type="button"
              onClick={() => handleSubmitSection(activeSection.id)}
              className="btn-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold shadow-sm"
            >
              <Code2 className="w-4 h-4" />
              {isBi ? `تسليم وتصحيح ${activeSection.code} لوحده` : `Submit & Grade ${activeSection.code}`}
            </button>
          ) : (
            !examState.finalSubmitted && (
              <button
                type="button"
                onClick={() => setConfirmFinal(true)}
                className="btn-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 text-white text-xs sm:text-sm font-extrabold"
              >
                <Award className="w-4 h-4" />
                {isBi ? 'تسليم الامتحان بالكامل (GPA)' : 'Submit Full Exam (GPA)'}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          disabled={activeSectionIdx >= REVISION_SHEET_SECTIONS.length - 1}
          onClick={() => setActiveSection(REVISION_SHEET_SECTIONS[activeSectionIdx + 1].id)}
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {isBi ? 'السيكشن التالي' : 'Next Section'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
