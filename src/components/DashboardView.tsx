import React from 'react';
import {
  Binary,
  BookOpen,
  Bookmark,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  ExternalLink,
  PlayCircle,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  ALL_MODULES,
  QUESTION_BANK_STATS,
  TRACKS,
} from '../data/courseIndex';
import type { ChapterTabId, LangMode, StudyProgress, TrackId } from '../types/course';

interface Props {
  lang: LangMode;
  progress: StudyProgress;
  searchQuery: string;
  trackFilter: 'all' | TrackId;
  onTrackFilterChange: (t: 'all' | TrackId) => void;
  onSearchChange: (q: string) => void;
  onOpenModule: (moduleId: number, initialTab?: ChapterTabId) => void;
  onToggleBookmark: (moduleId: number) => void;
  onOpenBookmarks: () => void;
  onOpenExams: () => void;
  onOpenQuickRef: () => void;
  onOpenPlayground: () => void;
}

const STATIC_DEBUG_IDS = new Set(
  ALL_MODULES.flatMap((m) => (m.debugChallenges ?? []).map((c) => c.id))
);
const STATIC_OUTPUT_IDS = new Set(
  ALL_MODULES.flatMap((m) => (m.outputChallenges ?? []).map((c) => c.id))
);

export const DashboardView: React.FC<Props> = ({
  lang,
  progress,
  searchQuery,
  trackFilter,
  onTrackFilterChange,
  onSearchChange,
  onOpenModule,
  onToggleBookmark,
  onOpenBookmarks,
  onOpenExams,
  onOpenQuickRef,
  onOpenPlayground,
}) => {
  const isBi = lang === 'bilingual';
  const completionPct = Math.round((progress.completedChapters.length / ALL_MODULES.length) * 100);
  const solvedStaticDebugCount = progress.solvedDebugIds.filter((id) => STATIC_DEBUG_IDS.has(id)).length;
  const solvedStaticOutputCount = progress.solvedOutputIds.filter((id) => STATIC_OUTPUT_IDS.has(id)).length;
  const q = searchQuery.trim().toLowerCase();

  const visibleTracks = trackFilter === 'all' ? TRACKS : TRACKS.filter((t) => t.id === trackFilter);

  const filterModules = (trackId: TrackId) => {
    const base = ALL_MODULES.filter((m) => m.track === trackId);
    if (!q) return base;
    return base.filter(
      (m) =>
        m.titleEn.toLowerCase().includes(q) ||
        m.titleAr.toLowerCase().includes(q) ||
        m.overviewEn.toLowerCase().includes(q) ||
        m.overviewAr.toLowerCase().includes(q) ||
        m.sections.some(
          (s) =>
            s.titleEn.toLowerCase().includes(q) ||
            s.titleAr.toLowerCase().includes(q) ||
            s.summaryEn.toLowerCase().includes(q) ||
            s.summaryAr.toLowerCase().includes(q) ||
            (s.paragraphsEn ?? []).some((p) => p.toLowerCase().includes(q)) ||
            (s.paragraphsAr ?? []).some((p) => p.toLowerCase().includes(q)) ||
            (s.cardGrids ?? []).some((g) =>
              g.cards.some(
                (c) =>
                  c.titleEn.toLowerCase().includes(q) ||
                  c.titleAr.toLowerCase().includes(q) ||
                  (c.bodyEn ?? '').toLowerCase().includes(q) ||
                  (c.bodyAr ?? '').toLowerCase().includes(q)
              )
            ) ||
            (s.comparisons ?? []).some(
              (cmp) =>
                cmp.left.titleEn.toLowerCase().includes(q) ||
                cmp.left.titleAr.toLowerCase().includes(q) ||
                cmp.right.titleEn.toLowerCase().includes(q) ||
                cmp.right.titleAr.toLowerCase().includes(q)
            ) ||
            (s.flows ?? []).some((fl) =>
              fl.nodes.some((n) => n.titleEn.toLowerCase().includes(q) || n.titleAr.toLowerCase().includes(q))
            ) ||
            (s.hierarchy?.levels ?? []).some(
              (lvl) => lvl.titleEn.toLowerCase().includes(q) || lvl.titleAr.toLowerCase().includes(q)
            ) ||
            (s.syntaxBoxes ?? []).some(
              (sb) =>
                sb.labelEn.toLowerCase().includes(q) ||
                sb.labelAr.toLowerCase().includes(q) ||
                (sb.syntax ?? '').toLowerCase().includes(q)
            ) ||
            s.keyPointsEn.some((k) => k.toLowerCase().includes(q)) ||
            s.keyPointsAr.some((k) => k.toLowerCase().includes(q))
        ) ||
        m.rules.some((r) => r.syntax.toLowerCase().includes(q) || r.titleEn.toLowerCase().includes(q))
    );
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner (BSC111 Parity) */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/70 text-slate-100 p-5 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 animate-soft-pulse" />
              MUC · FCAI · CAI115 Intro to CS &amp; C++ · 100% Offline Study Hub
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi
                ? 'منصة مقدمة علوم الحاسب والـ C++ التفاعلية (CAI115)'
                : 'CAI115 CS & C++ Interactive Study Hub'}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi
                ? `شرح أكاديمي كامل مستخرج من جميع ملفات المنهج في قسمين واضحين: قسم الـ C++ (نظري + كومبايلر تفاعلي + ${QUESTION_BANK_STATS.totalDebug} تحديات تصليح أخطاء + ${QUESTION_BANK_STATS.totalOutput} تحديات توقّع Output)، وقسم أساسيات علوم الحاسب (مع محوّل شامل للتحويلات و10 فخاخ بتلخبط + الحساب الثنائي + البوابات المنطقية + Flowcharts)، مع بنك امتحانات اختياري ومقالي!`
                : `Complete academic coverage of all CAI115 course materials in two dedicated tracks: Track 1 C++ Mastery (with offline compiler, step tracer, ${QUESTION_BANK_STATS.totalDebug} Fix-the-Bug & ${QUESTION_BANK_STATS.totalOutput} Predict-Output labs) and Track 2 Core CS Foundations (Number Systems Converter + 10 Traps, Binary Arithmetic, Logic Gates & Flowcharts), plus Exams & Essay Bank.`}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-cyan-200/90">
              <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 font-medium" dir="ltr">
                By: <strong>Mohab Rabea</strong> · Group <strong>GD1</strong> ·{' '}
                {isBi ? (
                  <span dir="rtl" className="inline-block">كلية الحاسبات والذكاء الاصطناعي (FCAI)</span>
                ) : (
                  <span>Faculty of Computers &amp; AI (FCAI)</span>
                )}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenPlayground}
              dir={isBi ? 'rtl' : 'ltr'}
              className="btn-press flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 transition-colors"
            >
              <Terminal className="w-4 h-4 shrink-0" />
              <span>{isBi ? 'كومبايلر C++' : 'C++ Compiler'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModule(11, 'practice')}
              dir={isBi ? 'rtl' : 'ltr'}
              className="btn-press flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-colors"
            >
              <Binary className="w-4 h-4 shrink-0" />
              <span>{isBi ? 'مختبر التحويلات' : 'Base Converter'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenExams}
              dir={isBi ? 'rtl' : 'ltr'}
              className="btn-press flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-slate-100 font-semibold text-sm hover:bg-slate-700 transition-colors"
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{isBi ? 'امتحانات ومقالي' : 'Exams & Essays'}</span>
            </button>
          </div>
        </div>

        {/* Progress KPI Strip (BSC111 Parity) */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'الدروس المكتملة' : 'Modules Studied'}</div>
            <div className="text-lg sm:text-xl font-bold text-cyan-300 mt-0.5 ltr-math">
              {progress.completedChapters.length}/{ALL_MODULES.length} ({completionPct}%)
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'أخطاء C++ مُصلَحة' : 'Bugs Fixed'}</div>
            <div className="text-lg sm:text-xl font-bold text-rose-300 mt-0.5 ltr-math">
              {solvedStaticDebugCount}/{QUESTION_BANK_STATS.totalDebug}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'تحديات Output' : 'Traces Solved'}</div>
            <div className="text-lg sm:text-xl font-bold text-violet-300 mt-0.5 ltr-math">
              {solvedStaticOutputCount}/{QUESTION_BANK_STATS.totalOutput}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? 'بنك الأسئلة' : 'Question Bank'}</div>
            <div className="text-lg sm:text-xl font-bold text-emerald-300 mt-0.5 ltr-math">
              {QUESTION_BANK_STATS.total} + {QUESTION_BANK_STATS.totalEssay}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenBookmarks}
            className="btn-press col-span-2 sm:col-span-1 text-start p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-amber-500/15 hover:border-amber-400/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-1 text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
              <span className="truncate">{isBi ? 'المحفوظات' : 'Bookmarks'}</span>
              <span className="text-[10px] text-amber-300/90 font-semibold whitespace-nowrap shrink-0">{isBi ? 'عرض ←' : 'Open →'}</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-amber-300 mt-0.5 ltr-math">
              {progress.bookmarks.length}
            </div>
          </button>
        </div>
      </section>

      {/* Mobile Search Bar */}
      <div className="sm:hidden relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          id="mobile-global-search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          dir={isBi ? 'rtl' : 'ltr'}
          placeholder={isBi ? 'ابحث في دروس C++ و CS...' : 'Search C++, CS, gates...'}
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Track Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, en: 'All Tracks (13)', ar: 'القسمين معًا (13 درس)' },
            { id: 'cpp' as const, en: 'Track 1: C++ (7)', ar: 'قسم الـ C++ فقط (7)' },
            { id: 'cs' as const, en: 'Track 2: Core CS (6)', ar: 'قسم باقي المنهج CS (6)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTrackFilterChange(tab.id)}
              dir={isBi ? 'rtl' : 'ltr'}
              className={`btn-press px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                trackFilter === tab.id
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              {isBi ? tab.ar : tab.en}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onOpenQuickRef}
          dir={isBi ? 'rtl' : 'ltr'}
          className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-500/20"
        >
          <Zap className="w-4 h-4 shrink-0" />
          <span>{isBi ? 'المرجع السريع (Cheat Sheet)' : 'Quick Reference'}</span>
        </button>
      </div>

      {/* Search Indicator */}
      {q && (
        <div className="text-xs text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
          {isBi
            ? `نتائج البحث عن "${searchQuery}": ${visibleTracks.reduce((acc, t) => acc + filterModules(t.id).length, 0)} درس`
            : `Search results for "${searchQuery}": ${visibleTracks.reduce((acc, t) => acc + filterModules(t.id).length, 0)} module(s)`}
        </div>
      )}

      {/* Tracks & Module Cards (BSC111 Unit/Card Parity) */}
      {visibleTracks.map((track) => {
        const mods = filterModules(track.id);
        if (q && mods.length === 0) return null;
        return (
          <section key={track.id} className="space-y-3 animate-view-enter">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${track.badgeClass}`}>
                  {track.id === 'cpp' ? <Code2 className="w-3.5 h-3.5" /> : <Cpu className="w-3.5 h-3.5" />}
                  {track.id === 'cpp' ? 'Modules 01–07' : 'Modules 08–13'}
                </span>
                <h2 className="text-lg font-bold flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span>{track.titleEn}</span>
                  {isBi && (
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 inline-block" dir="rtl">
                      · {track.titleAr}
                    </span>
                  )}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {mods.map((m) => {
                const isDone = progress.completedChapters.includes(m.id);
                const isBookmarked = progress.bookmarks.includes(m.id);
                const qScore = progress.quizScores[m.id];
                const dbgDone = (m.debugChallenges ?? []).filter((c) => progress.solvedDebugIds.includes(c.id)).length;
                const outDone = (m.outputChallenges ?? []).filter((c) => progress.solvedOutputIds.includes(c.id)).length;
                return (
                  <div
                    key={m.id}
                    className={`group card-hover rounded-2xl border p-4 flex flex-col justify-between bg-white dark:bg-slate-900/90 hover:shadow-lg ${
                      isDone
                        ? 'border-emerald-500/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-cyan-500/50'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 ltr-math">
                            {m.moduleCode}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 ltr-math">
                            {m.quiz.length} Qs
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {qScore && (
                            <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 ltr-math">
                              {qScore.best}/{qScore.total}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(m.id)}
                            aria-label={`Toggle bookmark for ${m.moduleCode}`}
                            title={isBookmarked ? (isBi ? 'إزالة من المحفوظات' : 'Remove bookmark') : isBi ? 'حفظ في المحفوظات' : 'Bookmark module'}
                            className={`p-1 rounded-lg transition-colors ${
                              isBookmarked
                                ? 'text-amber-400 hover:bg-amber-500/15'
                                : 'text-slate-400 hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
                          </button>
                          {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                        </div>
                      </div>

                      <h3 className="font-bold text-base leading-snug">{m.titleEn}</h3>
                      {isBi && (
                        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300" dir="rtl">
                          {m.titleAr}
                        </p>
                      )}
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2" dir={isBi ? 'rtl' : 'ltr'}>
                        {isBi ? m.overviewAr : m.overviewEn}
                      </p>

                      {m.track === 'cpp' && (
                        <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold ltr-math">
                          <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-300">
                            <Bug className="w-3 h-3 inline me-0.5" /> {dbgDone}/{m.debugChallenges?.length ?? 0} Bugs
                          </span>
                          <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-600 dark:text-violet-300">
                            {outDone}/{m.outputChallenges?.length ?? 0} Traces
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenModule(m.id, 'notes')}
                        className="btn-press flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 dark:bg-cyan-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {isBi ? 'ابدأ المذاكرة' : 'Study Notes'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModule(m.id, 'practice')}
                        className="btn-press flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 text-xs font-semibold hover:bg-cyan-500/10 transition-colors"
                      >
                        {m.track === 'cpp' ? <Terminal className="w-3.5 h-3.5" /> : <Binary className="w-3.5 h-3.5" />}
                        {m.track === 'cpp' ? (isBi ? 'الكومبايلر' : 'Compiler') : (isBi ? 'المحاكي' : 'Sim')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Official Course Videos (Grounded in CAI115/Videos/Videos.docx) */}
      <section className="rounded-2xl border border-indigo-500/30 bg-white dark:bg-slate-900/90 p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-indigo-500 shrink-0" />
            <h2 className="text-base sm:text-lg font-bold" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'فيديوهات الشرح الرسمية للمادة (Course Videos)' : 'Official CAI115 Course Video Folders'}
            </h2>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
            CAI115 · Videos.docx
          </span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
          {isBi
            ? 'الروابط الرسمية لفيديوهات الشرح والمراجعة العملية للمادة (تفتح على Google Drive عند توفر الإنترنت، بينما المنصة نفسها تعمل 100% أوفلاين):'
            : 'Official Google Drive video lecture & lab review playlists from Videos.docx (opens externally when online; the Study Hub itself remains 100% offline):'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              titleEn: 'Lab 01 · CS Foundations & Architecture Videos',
              titleAr: 'فيديوهات لاب 01 (الأجزاء 1–4)',
              descEn: '4-part walkthrough of Lab 01 foundations, hardware & sheet review.',
              descAr: 'شرح ومراجعة شاملة لمفاهيم لاب 01 (4 أجزاء).',
              url: 'https://drive.google.com/drive/folders/12P4Yw0rAuiVMuTyJt7CSlsxMulMP8uEc?usp=sharing',
              badge: 'CS 1–2',
            },
            {
              titleEn: 'Lab 02 · Number Systems & Sheet Review Videos',
              titleAr: 'فيديوهات لاب 02 (أنظمة العد وحل الشيت)',
              descEn: 'Review Parts 1–2 + Sheet Walkthrough Parts 1–2 for all base conversions.',
              descAr: 'مراجعة أنظمة العد والتحويلات + حل شيت لاب 02 كاملًا.',
              url: 'https://drive.google.com/drive/folders/1uNhicJ-uevBsxU-yali8P9_1GhVW3utV?usp=sharing',
              badge: 'CS 4 ⭐',
            },
            {
              titleEn: 'C++ IF / Switch / Loops Video Playlist',
              titleAr: 'فيديوهات شرح C++ (IF / Switch / Loops)',
              descEn: 'Official Intro to CS (C++) video explanations covering selection & loops.',
              descAr: 'فيديوهات الشرح الرسمية لجمل الشرط (if / switch) وحلقات التكرار.',
              url: 'https://drive.google.com/drive/folders/1o5QD9zxey7Vir9Rln8Qh93-SkFCAo31M?usp=drive_link',
              badge: 'C++ 5–6',
            },
          ].map((v) => (
            <a
              key={v.url}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group card-hover rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 p-3.5 bg-slate-50 dark:bg-slate-950/60 flex flex-col justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 ltr-math">
                    {v.badge}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <div className="font-bold text-xs sm:text-sm leading-snug">{v.titleEn}</div>
                {isBi && (
                  <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300" dir="rtl">
                    {v.titleAr}
                  </div>
                )}
                <p className="text-[11px] text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? v.descAr : v.descEn}
                </p>
              </div>
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? 'فتح مجلد الفيديوهات ↗' : 'Open Drive Folder ↗'}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
