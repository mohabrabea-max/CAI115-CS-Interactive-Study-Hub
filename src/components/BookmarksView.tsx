import React from 'react';
import {
  ArrowLeft,
  Binary,
  Bookmark,
  BookmarkX,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  StickyNote,
  Terminal,
} from 'lucide-react';
import { ALL_MODULES } from '../data/courseIndex';
import type { ChapterTabId, LangMode, StudyProgress } from '../types/course';

interface Props {
  lang: LangMode;
  progress: StudyProgress;
  onOpenModule: (moduleId: number, tab: ChapterTabId) => void;
  onToggleBookmark: (moduleId: number) => void;
  onGoDashboard: () => void;
}

export const BookmarksView: React.FC<Props> = ({
  lang,
  progress,
  onOpenModule,
  onToggleBookmark,
  onGoDashboard,
}) => {
  const isBi = lang === 'bilingual';

  const savedModules = [...progress.bookmarks]
    .sort((a, b) => a - b)
    .map((id) => ALL_MODULES.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const modulesWithNotes = ALL_MODULES.filter(
    (m) => typeof progress.notes[m.id] === 'string' && progress.notes[m.id].trim().length > 0
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Header (BSC111 Parity) */}
      <header className="rounded-2xl border border-amber-500/30 bg-white dark:bg-slate-900/90 p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-bold">
            <Bookmark className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{isBi ? 'الوصول السريع لمحفوظاتك أوفلاين' : 'Quick Offline Access'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi ? 'المحفوظات والملاحظات الشخصية (Bookmarks)' : 'Saved Modules & Study Notes'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi
              ? 'كل الدروس التي قمت بحفظها والملاحظات التي كتبتها للرجوع إليها بسرعة قبل الامتحان.'
              : 'All modules you bookmarked and personal notes you wrote for rapid exam revision.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onGoDashboard}
          className="btn-press flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {isBi ? 'الرجوع للرئيسية' : 'Back to Dashboard'}
        </button>
      </header>

      {/* Bookmarked Modules */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bookmark className="w-4 h-4 fill-amber-400 text-amber-400" />
          {isBi ? 'الدروس المحفوظة' : 'Bookmarked Modules'}
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 ltr-math">
            {savedModules.length}
          </span>
        </h2>

        {savedModules.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-8 text-center space-y-3">
            <Bookmark className="w-10 h-10 mx-auto text-slate-400 dark:text-slate-500" />
            <div className="font-bold text-base" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? 'لا توجد دروس محفوظة حتى الآن' : 'No bookmarked modules yet'}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi
                ? 'اضغط على أيقونة الحفظ (Bookmark) في أي كارت درس على الصفحة الرئيسية أو داخل الدرس ليظهر هنا تلقائيًا أوفلاين.'
                : 'Click the Bookmark icon on any module card or inside a module to pin it here automatically offline.'}
            </p>
            <button
              type="button"
              onClick={onGoDashboard}
              className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              {isBi ? `تصفح الدروس الـ ${ALL_MODULES.length}` : `Browse All ${ALL_MODULES.length} Modules`}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedModules.map((m) => {
              const isDone = progress.completedChapters.includes(m.id);
              const qScore = progress.quizScores[m.id];
              const note = progress.notes[m.id]?.trim();
              return (
                <div
                  key={m.id}
                  className="card-hover rounded-2xl border border-amber-500/35 bg-white dark:bg-slate-900/90 p-4 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 ltr-math">
                        {m.moduleCode}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {qScore && (
                          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 ltr-math">
                            {qScore.best}/{qScore.total}
                          </span>
                        )}
                        {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(m.id)}
                          className="flex items-center gap-1 px-2 py-1 rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-[11px] font-semibold transition-colors"
                        >
                          <BookmarkX className="w-3.5 h-3.5" />
                          {isBi ? 'إزالة' : 'Remove'}
                        </button>
                      </div>
                    </div>

                    <h3 className="font-bold text-base leading-snug">{m.titleEn}</h3>
                    {isBi && (
                      <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300" dir="rtl">
                        {m.titleAr}
                      </p>
                    )}

                    {note && (
                      <div
                        className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-700 dark:text-slate-300 line-clamp-2"
                        dir="auto"
                      >
                        <strong className="text-amber-700 dark:text-amber-300 me-1">
                          {isBi ? 'ملاحظتك:' : 'Note:'}
                        </strong>
                        {note}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenModule(m.id, 'notes')}
                      className="btn-press flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-900 dark:bg-cyan-600 text-white text-xs font-semibold hover:opacity-90"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {isBi ? 'ابدأ المذاكرة' : 'Study Notes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModule(m.id, 'practice')}
                      className="btn-press flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 text-xs font-semibold hover:bg-cyan-500/10"
                    >
                      {m.track === 'cpp' ? <Terminal className="w-3.5 h-3.5" /> : <Binary className="w-3.5 h-3.5" />}
                      {m.track === 'cpp' ? (isBi ? 'الكومبايلر' : 'Compiler') : (isBi ? 'المحاكي' : 'Sim')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModule(m.id, 'quiz')}
                      className="btn-press flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-semibold hover:bg-amber-500/10"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {isBi ? 'الاختبار' : 'Quiz'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Personal Notes */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <StickyNote className="w-4 h-4 text-cyan-500" />
          {isBi ? 'ملاحظاتك المحفوظة' : 'Saved Personal Notes'}
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 ltr-math">
            {modulesWithNotes.length}
          </span>
        </h2>

        {modulesWithNotes.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi
              ? 'لا توجد ملاحظات مكتوبة بعد. افتح أي درس واكتب ملخصك في خانة «ملاحظاتك الشخصية» ليظهر هنا تلقائيًا.'
              : 'No personal notes saved yet. Open any module and write in "Personal Study Notes" to see them here.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {modulesWithNotes.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300 min-w-0 truncate">
                    <span className="ltr-math me-1.5">{m.moduleCode}</span>
                    {isBi ? m.titleAr : m.titleEn}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModule(m.id, 'notes')}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[11px] font-semibold transition-colors"
                  >
                    {isBi ? 'فتح وتعديل' : 'Open & Edit'}
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed" dir="auto">
                  {progress.notes[m.id]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
