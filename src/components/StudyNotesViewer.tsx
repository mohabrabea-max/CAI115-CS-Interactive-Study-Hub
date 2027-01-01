import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Binary,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  List,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type {
  ChapterTabId,
  LangMode,
  ModuleSection,
  NoteColor,
  StudyModule,
} from '../types/course';
import { FormattedText } from './FormattedText';

interface Props {
  module: StudyModule;
  lang: LangMode;
  onRunCode?: (code: string, stdin: string) => void;
  onJumpToTab?: (tab: ChapterTabId) => void;
}

interface ColorStyle {
  borderTop: string;
  border: string;
  bgSoft: string;
  badge: string;
  title: string;
  bar: string;
  chip: string;
  dot: string;
}

const COLOR_STYLES: Record<NoteColor, ColorStyle> = {
  cyan: {
    borderTop: 'border-t-cyan-500',
    border: 'border-cyan-500/35',
    bgSoft: 'bg-cyan-500/5 dark:bg-cyan-500/10',
    badge: 'bg-cyan-600 text-white',
    title: 'text-cyan-800 dark:text-cyan-300',
    bar: 'bg-gradient-to-r from-cyan-600 to-sky-500 text-white',
    chip: 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border-cyan-500/35',
    dot: 'bg-cyan-500',
  },
  indigo: {
    borderTop: 'border-t-indigo-500',
    border: 'border-indigo-500/35',
    bgSoft: 'bg-indigo-500/5 dark:bg-indigo-500/10',
    badge: 'bg-indigo-600 text-white',
    title: 'text-indigo-800 dark:text-indigo-300',
    bar: 'bg-gradient-to-r from-indigo-600 to-blue-500 text-white',
    chip: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 border-indigo-500/35',
    dot: 'bg-indigo-500',
  },
  emerald: {
    borderTop: 'border-t-emerald-500',
    border: 'border-emerald-500/35',
    bgSoft: 'bg-emerald-500/5 dark:bg-emerald-500/10',
    badge: 'bg-emerald-600 text-white',
    title: 'text-emerald-800 dark:text-emerald-300',
    bar: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white',
    chip: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/35',
    dot: 'bg-emerald-500',
  },
  amber: {
    borderTop: 'border-t-amber-500',
    border: 'border-amber-500/35',
    bgSoft: 'bg-amber-500/5 dark:bg-amber-500/10',
    badge: 'bg-amber-600 text-white',
    title: 'text-amber-800 dark:text-amber-300',
    bar: 'bg-gradient-to-r from-amber-600 to-orange-500 text-white',
    chip: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/35',
    dot: 'bg-amber-500',
  },
  rose: {
    borderTop: 'border-t-rose-500',
    border: 'border-rose-500/35',
    bgSoft: 'bg-rose-500/5 dark:bg-rose-500/10',
    badge: 'bg-rose-600 text-white',
    title: 'text-rose-800 dark:text-rose-300',
    bar: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white',
    chip: 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border-rose-500/35',
    dot: 'bg-rose-500',
  },
  violet: {
    borderTop: 'border-t-violet-500',
    border: 'border-violet-500/35',
    bgSoft: 'bg-violet-500/5 dark:bg-violet-500/10',
    badge: 'bg-violet-600 text-white',
    title: 'text-violet-800 dark:text-violet-300',
    bar: 'bg-gradient-to-r from-violet-600 to-purple-500 text-white',
    chip: 'bg-violet-500/15 text-violet-800 dark:text-violet-200 border-violet-500/35',
    dot: 'bg-violet-500',
  },
};

const COLOR_CYCLE: NoteColor[] = ['cyan', 'indigo', 'emerald', 'amber', 'violet', 'rose'];
const PYRAMID_WIDTHS = ['w-[48%]', 'w-[61%]', 'w-[74%]', 'w-[87%]', 'w-full'];
const LADDER_TOP_PADDING = ['pt-12', 'pt-10', 'pt-8', 'pt-6', 'pt-3', 'pt-0'];

function getStyle(color?: NoteColor, fallbackIdx = 0): ColorStyle {
  return COLOR_STYLES[color ?? COLOR_CYCLE[fallbackIdx % COLOR_CYCLE.length]];
}

function renderStructuredParagraph(text: string, isBi: boolean, keyPrefix: string) {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return (
      <p
        key={keyPrefix}
        className={`${isBi ? 'text-[15px] leading-8' : 'text-sm sm:text-[15px] leading-7'} text-slate-700 dark:text-slate-200`}
      >
        <FormattedText text={text} />
      </p>
    );
  }

  return (
    <div key={keyPrefix} className="space-y-2">
      {lines.map((line, lIdx) => {
        if (line.startsWith('• ') || line.startsWith('- ')) {
          return (
            <div key={lIdx} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0 mt-2.5" />
              <div className="min-w-0">
                <FormattedText text={line.slice(2)} />
              </div>
            </div>
          );
        }
        return (
          <p
            key={lIdx}
            className={`${isBi ? 'text-[15px] leading-8' : 'text-sm sm:text-[15px] leading-7'} text-slate-700 dark:text-slate-200`}
          >
            <FormattedText text={line} />
          </p>
        );
      })}
    </div>
  );
}

export const StudyNotesViewer: React.FC<Props> = ({ module: mod, lang, onRunCode, onJumpToTab }) => {
  const isBi = lang === 'bilingual';
  const [viewMode, setViewMode] = useState<'slides' | 'all'>('slides');
  const [slideIdx, setSlideIdx] = useState(0);

  const totalSlides = mod.sections.length;
  const safeSlideIdx = Math.min(slideIdx, Math.max(0, totalSlides - 1));

  useEffect(() => {
    setSlideIdx(0);
  }, [mod.id]);

  useEffect(() => {
    if (viewMode !== 'slides' || totalSlides <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setSlideIdx((prev) => (isBi ? Math.max(0, prev - 1) : Math.min(totalSlides - 1, prev + 1)));
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((prev) => (isBi ? Math.min(totalSlides - 1, prev + 1) : Math.max(0, prev - 1)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, totalSlides, isBi]);

  const goToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
    setSlideIdx(clamped);
    const el = document.getElementById('notes-slide-top');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSlide = (sec: ModuleSection, secIdx: number) => {
    const paragraphs = isBi ? sec.paragraphsAr : sec.paragraphsEn;
    const keyPoints = isBi ? sec.keyPointsAr : sec.keyPointsEn;

    return (
      <article
        id={`sec-${mod.id}-${secIdx}`}
        key={sec.number}
        className="scroll-mt-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 shadow-sm overflow-hidden"
      >
        {/* FCAI-PDF Signature Slide Header Band */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 text-white px-5 sm:px-6 py-4 border-b-2 border-cyan-500">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-xs font-extrabold text-cyan-300 ltr-math">
                § {sec.number}
              </span>
              {sec.sourceRef && (
                <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-[11px] font-mono text-slate-200 ltr-math">
                  {sec.sourceRef}
                </span>
              )}
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-slate-300 ltr-math">
              {secIdx + 1} / {totalSlides}
            </span>
          </div>

          {isBi ? (
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-white" dir="rtl">
                <FormattedText text={sec.titleAr} />
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-cyan-300/90" dir="ltr">
                {sec.titleEn}
              </p>
            </div>
          ) : (
            <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-white" dir="ltr">
              {sec.titleEn}
            </h3>
          )}
        </div>

        {/* Slide Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Core Idea Banner */}
          <div
            className={`rounded-xl border border-cyan-500/30 bg-cyan-500/5 dark:bg-cyan-500/10 px-4 py-3.5 ${
              isBi ? 'border-r-4 border-r-cyan-500' : 'border-l-4 border-l-cyan-500'
            }`}
            dir={isBi ? 'rtl' : 'ltr'}
          >
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{isBi ? 'الفكرة الأساسية' : 'Core Idea'}</span>
            </div>
            <p className={`${isBi ? 'text-[15px] leading-8' : 'text-sm sm:text-[15px] leading-7'} font-medium text-slate-800 dark:text-slate-100`}>
              <FormattedText text={isBi ? sec.summaryAr : sec.summaryEn} />
            </p>
          </div>

          {/* Crisp Intro / Concept Paragraphs */}
          {paragraphs && paragraphs.length > 0 && (
            <div className="space-y-3" dir={isBi ? 'rtl' : 'ltr'}>
              {paragraphs.map((para, pIdx) => renderStructuredParagraph(para, isBi, `${sec.number}-p-${pIdx}`))}
            </div>
          )}

          {/* 1. Framed Syntax Boxes & Token Chips (like Lec 6 pp. 2, 6, 9) */}
          {sec.syntaxBoxes && sec.syntaxBoxes.length > 0 && (
            <div className={`grid grid-cols-1 ${sec.syntaxBoxes.length > 1 ? 'md:grid-cols-2' : ''} gap-3.5`}>
              {sec.syntaxBoxes.map((box, bIdx) => {
                const st = getStyle(box.color, bIdx);
                return (
                  <div
                    key={bIdx}
                    className={`rounded-2xl border ${st.border} ${st.bgSoft} p-4 space-y-2.5`}
                  >
                    <div className="flex items-center justify-between gap-2" dir={isBi ? 'rtl' : 'ltr'}>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${st.badge}`}>
                        <FormattedText text={isBi ? box.labelAr : box.labelEn} />
                      </span>
                    </div>
                    {box.syntax && (
                      <pre className="ltr-code overflow-x-auto rounded-xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-cyan-200 leading-6">
                        {box.syntax}
                      </pre>
                    )}
                    {box.chips && box.chips.length > 0 && (
                      <div className="flex flex-wrap gap-1.5" dir="ltr">
                        {box.chips.map((chip, cIdx) => (
                          <code
                            key={cIdx}
                            className={`ltr-code px-2.5 py-1 rounded-lg border text-xs sm:text-sm font-bold ${st.chip}`}
                          >
                            {chip}
                          </code>
                        ))}
                      </div>
                    )}
                    {(box.noteEn || box.noteAr) && (
                      <p
                        className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <FormattedText text={(isBi ? box.noteAr : box.noteEn) ?? ''} />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. Horizontal Visual Arrow Flows (like Lec 2 p. 15, Lec 6 p. 10, Lec 5 p. 28) */}
          {sec.flows && sec.flows.length > 0 && (
            <div className="space-y-4">
              {sec.flows.map((flow, fIdx) => (
                <div
                  key={fIdx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-4 space-y-3"
                >
                  {(flow.titleEn || flow.titleAr) && (
                    <div
                      className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100"
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <FormattedText text={(isBi ? flow.titleAr : flow.titleEn) ?? ''} />
                    </div>
                  )}
                  <div
                    className="flex flex-col md:flex-row md:flex-wrap items-stretch justify-center gap-2"
                    dir={isBi ? 'rtl' : 'ltr'}
                  >
                    {flow.nodes.map((node, nIdx) => {
                      const st = getStyle(node.color, nIdx);
                      const isLast = nIdx === flow.nodes.length - 1;
                      const edgeLabel = isBi ? node.edgeLabelAr : node.edgeLabelEn;
                      return (
                        <React.Fragment key={nIdx}>
                          <div
                            className={`flex-1 min-w-[140px] md:max-w-[230px] rounded-xl border ${st.border} bg-white dark:bg-slate-900 border-t-4 ${st.borderTop} p-3 shadow-sm flex flex-col justify-between gap-1`}
                          >
                            {node.badge && (
                              <span className={`self-start px-2 py-0.5 rounded-md text-[10px] font-extrabold font-mono ltr-math ${st.badge}`}>
                                {node.badge}
                              </span>
                            )}
                            <div className={`font-extrabold text-xs sm:text-sm ${st.title}`}>
                              <FormattedText text={isBi ? node.titleAr : node.titleEn} />
                            </div>
                            {(node.subEn || node.subAr) && (
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                <FormattedText text={(isBi ? node.subAr : node.subEn) ?? ''} />
                              </p>
                            )}
                          </div>
                          {!isLast && (
                            <div className="flex flex-col items-center justify-center shrink-0 px-1 py-0.5 text-cyan-600 dark:text-cyan-400">
                              {edgeLabel && (
                                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-0.5 text-center max-w-[90px] leading-tight">
                                  {edgeLabel}
                                </span>
                              )}
                              <ArrowDown className="w-4 h-4 md:hidden" />
                              {isBi ? (
                                <ArrowLeft className="w-4 h-4 hidden md:block" />
                              ) : (
                                <ArrowRight className="w-4 h-4 hidden md:block" />
                              )}
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  {(flow.footerNoteEn || flow.footerNoteAr) && (
                    <div
                      className="text-xs text-center font-semibold text-slate-600 dark:text-slate-300 pt-1"
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <FormattedText text={(isBi ? flow.footerNoteAr : flow.footerNoteEn) ?? ''} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 3. Visual Pyramid / Ascending Storage Ladder (like Lec 2 pp. 16–17) */}
          {sec.hierarchy && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 sm:p-5 space-y-4">
              {(sec.hierarchy.titleEn || sec.hierarchy.titleAr) && (
                <div
                  className="text-sm font-extrabold text-slate-800 dark:text-slate-100"
                  dir={isBi ? 'rtl' : 'ltr'}
                >
                  <FormattedText text={(isBi ? sec.hierarchy.titleAr : sec.hierarchy.titleEn) ?? ''} />
                </div>
              )}

              {sec.hierarchy.variant === 'pyramid' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {/* Stepped Pyramid Visual */}
                  <div className="lg:col-span-5 flex flex-col items-center gap-2 py-2">
                    {sec.hierarchy.levels.map((lvl, lIdx) => {
                      const st = getStyle(lvl.color, lIdx);
                      const widthCls = PYRAMID_WIDTHS[Math.min(lIdx, PYRAMID_WIDTHS.length - 1)];
                      return (
                        <div
                          key={lIdx}
                          className={`${widthCls} ${st.bar} rounded-xl px-3 py-2.5 text-center shadow-sm font-extrabold text-xs sm:text-sm`}
                          dir={isBi ? 'rtl' : 'ltr'}
                        >
                          <span className="opacity-85 font-mono ltr-math mx-1">{lvl.badge}</span>
                          <span>{isBi ? lvl.titleAr : lvl.titleEn}</span>
                        </div>
                      );
                    })}
                    {(sec.hierarchy.captionEn || sec.hierarchy.captionAr) && (
                      <div
                        className="mt-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-extrabold text-rose-700 dark:text-rose-300 text-center"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <FormattedText text={(isBi ? sec.hierarchy.captionAr : sec.hierarchy.captionEn) ?? ''} />
                      </div>
                    )}
                  </div>
                  {/* Numbered Level Descriptions */}
                  <div className="lg:col-span-7 space-y-2.5" dir={isBi ? 'rtl' : 'ltr'}>
                    {sec.hierarchy.levels.map((lvl, lIdx) => {
                      const st = getStyle(lvl.color, lIdx);
                      return (
                        <div
                          key={lIdx}
                          className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                        >
                          <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold font-mono ltr-math ${st.badge}`}>
                            {lvl.badge}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                                <FormattedText text={isBi ? lvl.titleAr : lvl.titleEn} />
                              </span>
                              {(lvl.tagEn || lvl.tagAr) && (
                                <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${st.chip}`}>
                                  {isBi ? lvl.tagAr : lvl.tagEn}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              <FormattedText text={isBi ? lvl.detailAr : lvl.detailEn} />
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Ascending Ladder (Bit -> Byte -> KB -> MB -> GB -> TB) */
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-end" dir="ltr">
                    {sec.hierarchy.levels.map((lvl, lIdx) => {
                      const st = getStyle(lvl.color, lIdx);
                      const padCls = LADDER_TOP_PADDING[Math.min(lIdx, LADDER_TOP_PADDING.length - 1)];
                      return (
                        <div key={lIdx} className={`hidden lg:block ${padCls}`}>
                          <div className={`rounded-2xl border ${st.border} bg-white dark:bg-slate-900 overflow-hidden shadow-sm`}>
                            <div className={`${st.bar} px-3 py-2 text-center`}>
                              <div className="text-base font-extrabold">{lvl.badge}</div>
                              {(lvl.tagEn || lvl.tagAr) && (
                                <div className="text-[11px] font-mono opacity-95 ltr-math">
                                  {isBi ? lvl.tagAr : lvl.tagEn}
                                </div>
                              )}
                            </div>
                            <div className="p-2.5 space-y-1 text-center" dir={isBi ? 'rtl' : 'ltr'}>
                              <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                                {isBi ? lvl.titleAr : lvl.titleEn}
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                                <FormattedText text={isBi ? lvl.detailAr : lvl.detailEn} />
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {/* Mobile/Tablet compact uniform cards */}
                    {sec.hierarchy.levels.map((lvl, lIdx) => {
                      const st = getStyle(lvl.color, lIdx);
                      return (
                        <div
                          key={`m-${lIdx}`}
                          className={`lg:hidden rounded-2xl border ${st.border} bg-white dark:bg-slate-900 overflow-hidden shadow-sm`}
                        >
                          <div className={`${st.bar} px-3 py-2 text-center`}>
                            <div className="text-sm font-extrabold">{lvl.badge}</div>
                            {(lvl.tagEn || lvl.tagAr) && (
                              <div className="text-[11px] font-mono opacity-95 ltr-math">
                                {isBi ? lvl.tagAr : lvl.tagEn}
                              </div>
                            )}
                          </div>
                          <div className="p-2.5 space-y-1 text-center" dir={isBi ? 'rtl' : 'ltr'}>
                            <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                              {isBi ? lvl.titleAr : lvl.titleEn}
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                              <FormattedText text={isBi ? lvl.detailAr : lvl.detailEn} />
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {(sec.hierarchy.captionEn || sec.hierarchy.captionAr) && (
                    <div
                      className="text-xs sm:text-sm font-bold text-center text-cyan-800 dark:text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 rounded-xl px-3.5 py-2"
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <FormattedText text={(isBi ? sec.hierarchy.captionAr : sec.hierarchy.captionEn) ?? ''} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 4. Color-Coded Concept Card Grids (like Lec 2 pp. 5, 9, 11 & Lec 6 p. 6) */}
          {sec.cardGrids && sec.cardGrids.length > 0 && (
            <div className="space-y-4">
              {sec.cardGrids.map((grid, gIdx) => (
                <div key={gIdx} className="space-y-2.5">
                  {(grid.titleEn || grid.titleAr) && (
                    <h4
                      className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100"
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <FormattedText text={(isBi ? grid.titleAr : grid.titleEn) ?? ''} />
                    </h4>
                  )}
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 ${
                      grid.columns === 3 ? 'lg:grid-cols-3' : ''
                    } gap-3.5`}
                    dir={isBi ? 'rtl' : 'ltr'}
                  >
                    {grid.cards.map((card, cIdx) => {
                      const st = getStyle(card.color, cIdx);
                      const bullets = isBi ? card.bulletsAr : card.bulletsEn;
                      return (
                        <div
                          key={cIdx}
                          className={`rounded-2xl border ${st.border} border-t-4 ${st.borderTop} bg-slate-50/70 dark:bg-slate-800/45 p-4 flex flex-col justify-between gap-2.5 hover:shadow-md transition-shadow`}
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h5 className={`font-extrabold text-sm sm:text-[15px] ${st.title}`}>
                                <FormattedText text={isBi ? card.titleAr : card.titleEn} />
                              </h5>
                              {card.badge && (
                                <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold font-mono ltr-math ${st.badge}`}>
                                  {card.badge}
                                </span>
                              )}
                            </div>
                            {(card.bodyEn || card.bodyAr) && (
                              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                                <FormattedText text={(isBi ? card.bodyAr : card.bodyEn) ?? ''} />
                              </p>
                            )}
                            {bullets && bullets.length > 0 && (
                              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                                {bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${st.dot}`} />
                                    <span className="min-w-0">
                                      <FormattedText text={b} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {card.code && (
                              <pre className="ltr-code overflow-x-auto rounded-xl bg-slate-950 text-cyan-200 border border-slate-700/80 px-3 py-2 text-xs leading-5">
                                {card.code}
                              </pre>
                            )}
                          </div>
                          {(card.footerEn || card.footerAr) && (
                            <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                              <FormattedText text={(isBi ? card.footerAr : card.footerEn) ?? ''} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. Side-by-Side VS Comparisons (like Lec 2 pp. 14, 15, 21 & Lec 9 Slide 6) */}
          {sec.comparisons && sec.comparisons.length > 0 && (
            <div className="space-y-4">
              {sec.comparisons.map((cmp, cmpIdx) => {
                const leftStyle = getStyle(cmp.left.accent ?? 'indigo', 1);
                const rightStyle = getStyle(cmp.right.accent ?? 'emerald', 2);
                const sides = [
                  { data: cmp.left, style: leftStyle },
                  { data: cmp.right, style: rightStyle },
                ];
                return (
                  <div key={cmpIdx} className="space-y-2.5">
                    {(cmp.captionEn || cmp.captionAr) && (
                      <h4
                        className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <FormattedText text={(isBi ? cmp.captionAr : cmp.captionEn) ?? ''} />
                      </h4>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-3" dir={isBi ? 'rtl' : 'ltr'}>
                      {/* Side 1 */}
                      <div className={`rounded-2xl border ${sides[0].style.border} ${sides[0].style.bgSoft} border-t-4 ${sides[0].style.borderTop} p-4 space-y-2.5`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h5 className={`font-extrabold text-sm sm:text-base ${sides[0].style.title}`}>
                              <FormattedText text={isBi ? sides[0].data.titleAr : sides[0].data.titleEn} />
                            </h5>
                            {(sides[0].data.subtitleEn || sides[0].data.subtitleAr) && (
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                <FormattedText text={(isBi ? sides[0].data.subtitleAr : sides[0].data.subtitleEn) ?? ''} />
                              </p>
                            )}
                          </div>
                          {sides[0].data.badge && (
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold font-mono ltr-math ${sides[0].style.badge}`}>
                              {sides[0].data.badge}
                            </span>
                          )}
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          {(isBi ? sides[0].data.pointsAr : sides[0].data.pointsEn).map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${sides[0].style.dot}`} />
                              <span className="min-w-0">
                                <FormattedText text={pt} />
                              </span>
                            </li>
                          ))}
                        </ul>
                        {sides[0].data.code && (
                          <pre className="ltr-code overflow-x-auto rounded-xl bg-slate-950 text-cyan-200 border border-slate-700 px-3 py-2 text-xs leading-5">
                            {sides[0].data.code}
                          </pre>
                        )}
                      </div>

                      {/* Center VS Badge */}
                      <div className="flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-slate-900 dark:bg-slate-800 text-cyan-300 border-2 border-cyan-500/60 font-extrabold text-xs flex items-center justify-center shadow-md ltr-math">
                          VS
                        </span>
                      </div>

                      {/* Side 2 */}
                      <div className={`rounded-2xl border ${sides[1].style.border} ${sides[1].style.bgSoft} border-t-4 ${sides[1].style.borderTop} p-4 space-y-2.5`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h5 className={`font-extrabold text-sm sm:text-base ${sides[1].style.title}`}>
                              <FormattedText text={isBi ? sides[1].data.titleAr : sides[1].data.titleEn} />
                            </h5>
                            {(sides[1].data.subtitleEn || sides[1].data.subtitleAr) && (
                              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                <FormattedText text={(isBi ? sides[1].data.subtitleAr : sides[1].data.subtitleEn) ?? ''} />
                              </p>
                            )}
                          </div>
                          {sides[1].data.badge && (
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold font-mono ltr-math ${sides[1].style.badge}`}>
                              {sides[1].data.badge}
                            </span>
                          )}
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          {(isBi ? sides[1].data.pointsAr : sides[1].data.pointsEn).map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${sides[1].style.dot}`} />
                              <span className="min-w-0">
                                <FormattedText text={pt} />
                              </span>
                            </li>
                          ))}
                        </ul>
                        {sides[1].data.code && (
                          <pre className="ltr-code overflow-x-auto rounded-xl bg-slate-950 text-cyan-200 border border-slate-700 px-3 py-2 text-xs leading-5">
                            {sides[1].data.code}
                          </pre>
                        )}
                      </div>
                    </div>

                    {(cmp.verdictEn || cmp.verdictAr) && (
                      <div
                        className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 px-4 py-2.5 text-xs sm:text-sm font-bold text-indigo-800 dark:text-indigo-200 text-center"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <FormattedText text={(isBi ? cmp.verdictAr : cmp.verdictEn) ?? ''} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 6. Visual Numbered Steps Grid */}
          {sec.steps && sec.steps.length > 0 && (
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3" dir={isBi ? 'rtl' : 'ltr'}>
              {sec.steps.map((st, sIdx) => {
                const style = getStyle(undefined, sIdx);
                return (
                  <li
                    key={sIdx}
                    className={`flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/55 border ${style.border}`}
                  >
                    <span className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold font-mono ltr-math mt-0.5 ${style.badge}`}>
                      {st.badge ?? String(sIdx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1 text-xs sm:text-sm min-w-0">
                      <div className="font-extrabold text-slate-900 dark:text-slate-100">
                        <FormattedText text={isBi ? st.titleAr : st.titleEn} />
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        <FormattedText text={isBi ? st.detailAr : st.detailEn} />
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {/* 7. Clean Spacious Reference / Comparison Tables */}
          {sec.tables && sec.tables.length > 0 && (
            <div className="space-y-3.5">
              {sec.tables.map((tbl, tIdx) => {
                const headers = isBi ? tbl.headersAr : tbl.headersEn;
                const rows = isBi ? tbl.rowsAr : tbl.rowsEn;
                const caption = isBi ? tbl.captionAr : tbl.captionEn;
                const monoSet = new Set(tbl.monoCols ?? []);
                return (
                  <div key={tIdx} className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    {caption && (
                      <div
                        className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100"
                        dir={isBi ? 'rtl' : 'ltr'}
                      >
                        <FormattedText text={caption} />
                      </div>
                    )}
                    <table className="w-full text-xs sm:text-sm border-collapse" dir={isBi ? 'rtl' : 'ltr'}>
                      <thead>
                        <tr className="bg-slate-50/90 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
                          {headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className={`px-3.5 py-2.5 font-extrabold text-slate-800 dark:text-slate-100 ${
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
                                  className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                    isMono
                                      ? 'font-mono text-cyan-700 dark:text-cyan-300 font-bold whitespace-nowrap text-left'
                                      : 'text-slate-700 dark:text-slate-200'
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

          {/* 8. Side-by-Side Code & Sample Run (like Lec 6 p. 9) */}
          {sec.codeExamples && sec.codeExamples.length > 0 && (
            <div className="space-y-3.5">
              {sec.codeExamples.map((ex, eIdx) => {
                const canRun = mod.track === 'cpp' && ex.runnable !== false && ex.code.includes('int main') && Boolean(onRunCode);
                const hasRightPanel = Boolean(ex.stdin || ex.sampleOutput || ex.noteEn || ex.noteAr);
                return (
                  <div
                    key={eIdx}
                    className="rounded-2xl border border-slate-700/80 overflow-hidden bg-slate-950 shadow-sm"
                  >
                    <div
                      className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2"
                      dir={isBi ? 'rtl' : 'ltr'}
                    >
                      <span className="text-xs sm:text-sm font-bold text-slate-100">
                        <FormattedText text={isBi ? ex.titleAr : ex.titleEn} />
                      </span>
                      {canRun && onRunCode && (
                        <button
                          type="button"
                          onClick={() => onRunCode(ex.code, ex.stdin ?? '')}
                          className="btn-press inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors"
                        >
                          <Terminal className="w-3.5 h-3.5" />
                          <span>{isBi ? 'جرّب في الكومبايلر' : 'Run in Compiler'}</span>
                        </button>
                      )}
                    </div>
                    <div className={`grid grid-cols-1 ${hasRightPanel ? 'lg:grid-cols-12' : ''}`}>
                      <pre
                        className={`ltr-code overflow-x-auto bg-slate-950 text-cyan-200 p-4 text-xs sm:text-sm leading-6 ${
                          hasRightPanel ? 'lg:col-span-7 lg:border-r lg:border-slate-800' : ''
                        }`}
                      >
                        {ex.code}
                      </pre>
                      {hasRightPanel && (
                        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/75 border-t lg:border-t-0 border-slate-800">
                          <div className="p-4 space-y-3">
                            {ex.stdin && (
                              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-xs font-mono text-amber-200 ltr-code">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-0.5">
                                  Input (cin)
                                </div>
                                {ex.stdin}
                              </div>
                            )}
                            {ex.sampleOutput && (
                              <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/35 px-3 py-2.5">
                                <div
                                  className="text-[11px] font-extrabold text-emerald-400 mb-1"
                                  dir={isBi ? 'rtl' : 'ltr'}
                                >
                                  {isBi ? 'ناتج التنفيذ (Sample Run):' : 'SAMPLE RUN'}
                                </div>
                                <pre className="ltr-code text-xs sm:text-sm text-emerald-200 whitespace-pre-wrap leading-6">
                                  {ex.sampleOutput}
                                </pre>
                              </div>
                            )}
                          </div>
                          {(ex.noteEn || ex.noteAr) && (
                            <div
                              className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed"
                              dir={isBi ? 'rtl' : 'ltr'}
                            >
                              <FormattedText text={(isBi ? ex.noteAr : ex.noteEn) ?? ''} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 9. Analogy / Intuition Card */}
          {sec.analogy && (
            <div
              className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 space-y-1.5 text-emerald-950 dark:text-emerald-100"
              dir={isBi ? 'rtl' : 'ltr'}
            >
              <div className="flex items-center gap-2 font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>
                  <FormattedText text={isBi ? sec.analogy.titleAr : sec.analogy.titleEn} />
                </span>
              </div>
              <p className={`${isBi ? 'text-[15px] leading-8' : 'text-sm leading-7'}`}>
                <FormattedText text={isBi ? sec.analogy.textAr : sec.analogy.textEn} />
              </p>
            </div>
          )}

          {/* 10. Exam Trap / Important Callout */}
          {sec.callout && (
            <div
              className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed space-y-1 ${
                sec.callout.variant === 'warning' || sec.callout.variant === 'trap'
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-900 dark:text-amber-200'
                  : 'bg-indigo-500/10 border-indigo-500/35 text-indigo-900 dark:text-indigo-200'
              }`}
              dir={isBi ? 'rtl' : 'ltr'}
            >
              <div className="flex items-center gap-1.5 font-extrabold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{isBi ? sec.callout.labelAr : sec.callout.labelEn}</span>
              </div>
              <p className="leading-relaxed">
                <FormattedText text={isBi ? sec.callout.textAr : sec.callout.textEn} />
              </p>
            </div>
          )}

          {/* 11. Compact Exam Takeaways Strip */}
          {keyPoints.length > 0 && (
            <div
              className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 p-4 space-y-2"
              dir={isBi ? 'rtl' : 'ltr'}
            >
              <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                {isBi ? 'خلاصة الامتحان السريعة:' : 'Exam Takeaways:'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {keyPoints.map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-700/60 px-3 py-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="min-w-0">
                      <FormattedText text={pt} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    );
  };

  const prevSlide = safeSlideIdx > 0 ? mod.sections[safeSlideIdx - 1] : null;
  const nextSlide = safeSlideIdx < totalSlides - 1 ? mod.sections[safeSlideIdx + 1] : null;

  return (
    <div id="notes-slide-top" className="space-y-4">
      {/* Compact Overview + Slide Mode / Show All Control Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5" dir={isBi ? 'rtl' : 'ltr'}>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <h2 className="font-extrabold text-sm sm:text-base">
              {isBi ? 'خريطة الدرس (Study Roadmap)' : 'Lesson Study Roadmap'}
            </h2>
          </div>

          {/* Slide Mode vs All Slides Toggle */}
          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-1 gap-1" dir={isBi ? 'rtl' : 'ltr'}>
            <button
              type="button"
              onClick={() => setViewMode('slides')}
              className={`btn-press inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                viewMode === 'slides'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{isBi ? 'شريحة بشريحة' : 'Slide Mode'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`btn-press inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                viewMode === 'all'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{isBi ? `عرض الكل (${totalSlides})` : `All Slides (${totalSlides})`}</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
          <FormattedText text={isBi ? mod.overviewAr : mod.overviewEn} />
        </p>

        {/* Interactive Slide Roadmap Pills */}
        {totalSlides > 1 && (
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap gap-2" dir={isBi ? 'rtl' : 'ltr'}>
              {mod.sections.map((sec, idx) => {
                const isActive = viewMode === 'slides' && idx === safeSlideIdx;
                return (
                  <button
                    key={sec.number}
                    type="button"
                    onClick={() => {
                      if (viewMode === 'slides') {
                        setSlideIdx(idx);
                      } else {
                        const el = document.getElementById(`sec-${mod.id}-${idx}`);
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className={`btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      isActive
                        ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-extrabold ltr-math ${
                        isActive ? 'text-cyan-100' : 'text-cyan-600 dark:text-cyan-400'
                      }`}
                    >
                      §{sec.number}
                    </span>
                    <span className="truncate max-w-[230px]">
                      <FormattedText text={isBi ? sec.titleAr : sec.titleEn} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slim Progress Bar in Slide Mode */}
            {viewMode === 'slides' && (
              <div className="flex items-center gap-3" dir={isBi ? 'rtl' : 'ltr'}>
                <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300"
                    style={{ width: `${Math.round(((safeSlideIdx + 1) / totalSlides) * 100)}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {isBi
                    ? `شريحة ${safeSlideIdx + 1} من ${totalSlides}`
                    : `Slide ${safeSlideIdx + 1} of ${totalSlides}`}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Rendered Slide(s) */}
      {viewMode === 'slides' ? (
        <div key={`${mod.id}-${safeSlideIdx}`} className="animate-view-enter space-y-4">
          {mod.sections[safeSlideIdx] && renderSlide(mod.sections[safeSlideIdx], safeSlideIdx)}

          {/* Comfortable Slide-by-Slide Footer Navigation */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3.5"
            dir={isBi ? 'rtl' : 'ltr'}
          >
            <button
              type="button"
              disabled={!prevSlide}
              onClick={() => goToSlide(safeSlideIdx - 1)}
              className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {isBi ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{isBi ? 'الشريحة السابقة' : 'Previous Slide'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {nextSlide ? (
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIdx + 1)}
                  className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm transition-colors"
                >
                  <span>
                    {isBi ? `التالي: §${nextSlide.number}` : `Next: §${nextSlide.number}`}
                  </span>
                  {isBi ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              ) : (
                <>
                  {onJumpToTab && (
                    <button
                      type="button"
                      onClick={() => onJumpToTab('practice')}
                      className="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
                    >
                      {mod.track === 'cpp' ? <Terminal className="w-4 h-4" /> : <Binary className="w-4 h-4" />}
                      <span>
                        {mod.track === 'cpp'
                          ? isBi
                            ? 'طبّق في الكومبايلر'
                            : 'Practice in Compiler'
                          : isBi
                          ? 'جرّب المحاكي التفاعلي'
                          : 'Open Interactive Sim'}
                      </span>
                    </button>
                  )}
                  {onJumpToTab && (
                    <button
                      type="button"
                      onClick={() => onJumpToTab('quiz')}
                      className="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>{isBi ? 'اختبر فهمك الآن' : 'Take Module Quiz'}</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {mod.sections.map((sec, idx) => renderSlide(sec, idx))}
        </div>
      )}
    </div>
  );
};
