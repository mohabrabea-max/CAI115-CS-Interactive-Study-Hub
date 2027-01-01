import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  Home,
  Info,
  Languages,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { ALL_MODULES, CPP_MODULES, CS_MODULES, getModuleById } from './data/courseIndex';
import { CPP_SCRATCH_CHALLENGES } from './data/cppScratchChallenges';
import type { ChapterTabId, LangMode, RevisionExamState, StudyProgress, ThemeMode, TrackId } from './types/course';
import { DEFAULT_PROGRESS, DEFAULT_REVISION_EXAM, loadLang, loadProgress, loadTheme, saveLang, saveProgress, saveTheme } from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { ModuleView } from './components/ModuleView';
import { ExamsHubView } from './components/ExamsHubView';
import { QuickRefView } from './components/QuickRefView';
import { BookmarksView } from './components/BookmarksView';
import { AboutModal } from './components/AboutModal';
import { CppCompilerWidget } from './components/cpp/CppCompilerWidget';
import { CppScratchLab } from './components/cpp/CppScratchLab';

type RouteState =
  | { view: 'dashboard' }
  | { view: 'bookmarks' }
  | { view: 'quickref' }
  | { view: 'exams' }
  | { view: 'playground' }
  | { view: 'module'; moduleId: number; initialTab: ChapterTabId };

const PLAYGROUND_STARTERS = CPP_MODULES
  .map((m) => m.starters?.[0])
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

export default function App() {
  const [route, setRoute] = useState<RouteState>({ view: 'dashboard' });
  const [lang, setLang] = useState<LangMode>(() => loadLang());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | TrackId>('all');
  const [playgroundTab, setPlaygroundTab] = useState<'free' | 'scratch'>('free');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());
  const mainRef = useRef<HTMLElement>(null);

  const isBi = lang === 'bilingual';

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') html.classList.add('dark');
    else html.classList.remove('dark');
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'bilingual' ? 'ar' : 'en';
    saveLang(lang);
  }, [lang]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const scrollMainTop = () => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateRoute = (next: RouteState) => {
    setRoute(next);
    setSidebarOpen(false);
    scrollMainTop();
  };

  const openModule = (moduleId: number, initialTab: ChapterTabId = 'notes') => {
    navigateRoute({ view: 'module', moduleId, initialTab });
  };

  const toggleComplete = (id: number) =>
    setProgress((p) => ({
      ...p,
      completedChapters: p.completedChapters.includes(id)
        ? p.completedChapters.filter((x) => x !== id)
        : [...p.completedChapters, id],
    }));

  const toggleBookmark = (id: number) =>
    setProgress((p) => ({
      ...p,
      bookmarks: p.bookmarks.includes(id) ? p.bookmarks.filter((x) => x !== id) : [...p.bookmarks, id],
    }));

  const toggleCheck = (itemId: string) =>
    setProgress((p) => ({ ...p, checkedItems: { ...p.checkedItems, [itemId]: !p.checkedItems[itemId] } }));

  const saveNote = (id: number, note: string) =>
    setProgress((p) => ({ ...p, notes: { ...p.notes, [id]: note } }));

  const saveQuizScore = (id: number, score: number, total: number) => {
    if (total <= 0) return;
    setProgress((p) => {
      const existing = p.quizScores[id];
      if (existing && total < existing.total) return p;
      const newRatio = score / total;
      const oldRatio = existing && existing.total > 0 ? existing.best / existing.total : -1;
      const shouldUpdate =
        !existing ||
        total > existing.total ||
        newRatio > oldRatio ||
        (Math.abs(newRatio - oldRatio) < 1e-9 && total >= existing.total);
      if (!shouldUpdate) return p;
      return { ...p, quizScores: { ...p.quizScores, [id]: { best: score, total } } };
    });
  };

  const markDebugSolved = (challengeId: string) =>
    setProgress((p) => ({
      ...p,
      solvedDebugIds: p.solvedDebugIds.includes(challengeId) ? p.solvedDebugIds : [...p.solvedDebugIds, challengeId],
    }));

  const markOutputSolved = (challengeId: string) => {
    if (challengeId.startsWith('dyn_trace_')) return;
    setProgress((p) => ({
      ...p,
      solvedOutputIds: p.solvedOutputIds.includes(challengeId) ? p.solvedOutputIds : [...p.solvedOutputIds, challengeId],
    }));
  };

  const setEssayGrade = (id: string, grade: 'full' | 'partial' | 'review') =>
    setProgress((p) => ({ ...p, essaySelfGrades: { ...p.essaySelfGrades, [id]: grade } }));

  const recordExam = (mode: string, score: number, total: number) =>
    setProgress((p) => ({
      ...p,
      mockExamHistory: [...p.mockExamHistory, { date: new Date().toLocaleDateString(), mode, score, total }],
    }));

  const markScratchSolved = (challengeId: string) =>
    setProgress((p) => ({
      ...p,
      solvedScratchIds: p.solvedScratchIds.includes(challengeId)
        ? p.solvedScratchIds
        : [...p.solvedScratchIds, challengeId],
    }));

  const saveScratchDraft = (challengeId: string, code: string) =>
    setProgress((p) => ({
      ...p,
      scratchDrafts: { ...p.scratchDrafts, [challengeId]: code },
    }));

  const updateRevisionExam = (next: RevisionExamState) =>
    setProgress((p) => ({
      ...p,
      revisionExam: next,
    }));

  const activeModule = route.view === 'module' ? getModuleById(route.moduleId) : undefined;
  const routeKey = route.view === 'module' ? `module-${route.moduleId}` : route.view;

  return (
    <div dir="ltr" className="h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Top Navbar (BSC111 Parity) */}
      <header className="h-14 shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-3 z-30">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((s) => !s)}
            aria-label="Toggle navigation menu"
            className="btn-press flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold"
          >
            {sidebarOpen ? <X className="w-4 h-4 text-cyan-500" /> : <Menu className="w-4 h-4 text-cyan-500" />}
            <span className="hidden sm:inline">{isBi ? 'القائمة' : 'Menu'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateRoute({ view: 'dashboard' })}
            className="flex items-center gap-2 font-extrabold text-sm sm:text-base shrink-0 hover:opacity-90 transition-opacity"
          >
            <Code2 className="w-6 h-6 text-cyan-500" />
            <span className="hidden sm:inline">CAI115 CS &amp; C++ Hub</span>
            <span className="sm:hidden">CAI115</span>
          </button>
        </div>

        {/* Global Search (wider on desktop; mobile icon jumps straight to search input) */}
        <div className="hidden sm:block relative flex-1 max-w-lg mx-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (route.view !== 'dashboard') setRoute({ view: 'dashboard' });
            }}
            dir={isBi ? 'rtl' : 'ltr'}
            placeholder={isBi ? 'ابحث في دروس C++ و CS...' : 'Search C++, CS, gates...'}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (route.view !== 'dashboard') setRoute({ view: 'dashboard' });
              setSidebarOpen(false);
              window.setTimeout(() => {
                const el = document.getElementById('mobile-global-search');
                el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el?.focus();
              }, 80);
            }}
            aria-label="Search modules"
            className="sm:hidden btn-press p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Search className="w-4 h-4 text-cyan-500" />
          </button>
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'bilingual' ? 'en' : 'bilingual'))}
            className="btn-press flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Toggle AR+EN / English Only"
          >
            <Languages className="w-3.5 h-3.5 text-cyan-500" />
            <span>{lang === 'bilingual' ? 'AR+EN' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            className="btn-press p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            aria-label="About and attribution"
            className="btn-press p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Info className="w-4 h-4 text-cyan-500" />
          </button>
        </div>
      </header>

      {/* Main Split Shell (BSC111 Parity — Single Dedicated Scroll Container) */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Slide-Out Drawer Backdrop (Desktop & Mobile) */}
        <div
          className={`fixed inset-0 top-14 bg-slate-950/55 backdrop-blur-[1px] z-30 transition-opacity duration-300 ${
            sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Collapsible Slide-Out Left Sidebar Drawer (Desktop & Mobile) */}
        <aside
          className={`fixed top-14 bottom-0 left-0 z-40 w-72 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col transform transition-transform duration-300 ease-out ${
            sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
        >
          <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {isBi ? 'التنقل والأقسام' : 'Navigation'}
            </span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar drawer"
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-1">
            {[
              { id: 'dashboard' as const, label: isBi ? 'الرئيسية (Dashboard)' : 'Dashboard', icon: <Home className="w-4 h-4" /> },
              {
                id: 'bookmarks' as const,
                label: isBi ? 'المحفوظات (Bookmarks)' : 'Bookmarks',
                icon: <Bookmark className="w-4 h-4" />,
                badge: progress.bookmarks.length > 0 ? progress.bookmarks.length : null,
              },
              { id: 'playground' as const, label: isBi ? 'كومبايلر C++ الحر' : 'C++ Playground', icon: <Terminal className="w-4 h-4" /> },
              { id: 'quickref' as const, label: isBi ? 'المرجع السريع (Cheat Sheet)' : 'Quick Reference', icon: <Zap className="w-4 h-4" /> },
              { id: 'exams' as const, label: isBi ? 'امتحانات ومقالي (Exams)' : 'Exams & Essays', icon: <ClipboardCheck className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateRoute({ view: item.id })}
                className={`btn-press w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  route.view === item.id
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {item.icon}
                  <span className="truncate" dir={isBi ? 'rtl' : 'ltr'}>{item.label}</span>
                </span>
                {'badge' in item && item.badge !== null && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ltr-math shrink-0 ${
                      route.view === item.id
                        ? 'bg-white/25 text-white'
                        : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" /> Track 1 · C++ Mastery
              </div>
              {CPP_MODULES.map((m) => {
                const isActive = route.view === 'module' && route.moduleId === m.id;
                const isDone = progress.completedChapters.includes(m.id);
                const isFav = progress.bookmarks.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => openModule(m.id, 'notes')}
                    className={`w-full px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="ltr-math font-bold shrink-0 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                        {String(m.id).padStart(2, '0')}
                      </span>
                      <span className={`line-clamp-2 leading-snug flex-1 ${isBi ? 'text-right' : 'text-left'}`} dir={isBi ? 'rtl' : 'ltr'}>
                        {isBi ? m.titleAr : m.titleEn}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      {isFav && <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400" />}
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> Track 2 · Core CS
              </div>
              {CS_MODULES.map((m) => {
                const isActive = route.view === 'module' && route.moduleId === m.id;
                const isDone = progress.completedChapters.includes(m.id);
                const isFav = progress.bookmarks.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => openModule(m.id, 'notes')}
                    className={`w-full px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="ltr-math font-bold shrink-0 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                        {String(m.id).padStart(2, '0')}
                      </span>
                      <span className={`line-clamp-2 leading-snug flex-1 ${isBi ? 'text-right' : 'text-left'}`} dir={isBi ? 'rtl' : 'ltr'}>
                        {isBi ? m.titleAr : m.titleEn}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      {isFav && <Bookmark className="w-3 h-3 fill-amber-400 text-amber-400" />}
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 text-center">
            <div className="font-bold text-slate-700 dark:text-slate-300">Mohab Rabea · Group GD1</div>
            <div>Faculty of Computers &amp; AI (FCAI)</div>
          </div>
        </aside>

        {/* Scrollable Content Stage (Fixes Mouse-Wheel Scrolling Completely!) */}
        <main
          ref={mainRef}
          className="flex-1 overflow-y-auto overflow-x-hidden px-3 sm:px-6 pt-5 flex flex-col justify-between min-w-0"
        >
          <div key={routeKey} className="w-full max-w-6xl mx-auto animate-view-enter">
            {route.view === 'dashboard' && (
              <DashboardView
                lang={lang}
                progress={progress}
                searchQuery={searchQuery}
                trackFilter={trackFilter}
                onTrackFilterChange={setTrackFilter}
                onSearchChange={setSearchQuery}
                onOpenModule={openModule}
                onToggleBookmark={toggleBookmark}
                onOpenBookmarks={() => navigateRoute({ view: 'bookmarks' })}
                onOpenExams={() => navigateRoute({ view: 'exams' })}
                onOpenQuickRef={() => navigateRoute({ view: 'quickref' })}
                onOpenPlayground={() => navigateRoute({ view: 'playground' })}
              />
            )}
            {route.view === 'module' && activeModule && (
              <ModuleView
                module={activeModule}
                lang={lang}
                initialTab={route.initialTab}
                progress={progress}
                onGoDashboard={() => navigateRoute({ view: 'dashboard' })}
                onToggleComplete={toggleComplete}
                onToggleBookmark={toggleBookmark}
                onToggleCheck={toggleCheck}
                onSaveNote={saveNote}
                onSaveQuizScore={saveQuizScore}
                onMarkDebugSolved={markDebugSolved}
                onMarkOutputSolved={markOutputSolved}
                onNavigateModule={(id) => openModule(id, 'notes')}
              />
            )}
            {route.view === 'exams' && (
              <ExamsHubView
                lang={lang}
                progress={progress}
                onRecordExam={recordExam}
                onSetEssayGrade={setEssayGrade}
                onUpdateRevisionExam={updateRevisionExam}
                onGoDashboard={() => navigateRoute({ view: 'dashboard' })}
              />
            )}
            {route.view === 'quickref' && (
              <QuickRefView lang={lang} onGoDashboard={() => navigateRoute({ view: 'dashboard' })} />
            )}
            {route.view === 'bookmarks' && (
              <BookmarksView
                progress={progress}
                lang={lang}
                onOpenModule={openModule}
                onToggleBookmark={toggleBookmark}
                onGoDashboard={() => navigateRoute({ view: 'dashboard' })}
              />
            )}
            {route.view === 'playground' && (
              <div className="space-y-4 pb-10">
                <div className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-slate-900/90 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <h1 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2" dir={isBi ? 'rtl' : 'ltr'}>
                        <Terminal className="w-6 h-6 text-cyan-500 shrink-0" />
                        <span>{isBi ? 'كومبايلر وتحديات C++ (100% أوفلاين)' : 'C++ Offline Compiler & Scratch Coding Lab'}</span>
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
                        {isBi
                          ? 'جرّب الكومبايلر الحر بالأمثلة الجاهزة، أو انتقل لقسم تحديات الـ IDE الفاضي لتكتب الكود من الصفر وتصحّحه تلقائيًا.'
                          : 'Use the Free Playground with starters, or switch to the Blank-IDE Coding Lab to write C++ from scratch with automated grading.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateRoute({ view: 'dashboard' })}
                      className="btn-press px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {isBi ? 'الرجوع للرئيسية' : 'Back to Dashboard'}
                    </button>
                  </div>

                  {/* Playground Mode Switcher */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      dir={isBi ? 'rtl' : 'ltr'}
                      onClick={() => setPlaygroundTab('free')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                        playgroundTab === 'free'
                          ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
                      }`}
                    >
                      <Terminal className="w-4 h-4 shrink-0" />
                      <span>{isBi ? 'الكومبايلر الحر + أمثلة جاهزة' : 'Free Playground + Starters'}</span>
                    </button>
                    <button
                      type="button"
                      dir={isBi ? 'rtl' : 'ltr'}
                      onClick={() => setPlaygroundTab('scratch')}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                        playgroundTab === 'scratch'
                          ? 'bg-violet-600 text-white border-violet-500 shadow-sm'
                          : 'border-violet-500/40 bg-violet-500/10 text-violet-800 dark:text-violet-200 hover:bg-violet-500/20'
                      }`}
                    >
                      <Code2 className="w-4 h-4 shrink-0" />
                      <span>{isBi ? 'تحديات اكتب الكود من الصفر (IDE فاضي)' : 'Write From Scratch (Blank IDE)'}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ltr-math ${
                          playgroundTab === 'scratch'
                            ? 'bg-white/25 text-white'
                            : 'bg-violet-500/20 text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {CPP_SCRATCH_CHALLENGES.filter((c) => progress.solvedScratchIds.includes(c.id)).length}/{CPP_SCRATCH_CHALLENGES.length}
                      </span>
                    </button>
                  </div>
                </div>

                {playgroundTab === 'free' ? (
                  <CppCompilerWidget lang={lang} starters={PLAYGROUND_STARTERS} />
                ) : (
                  <CppScratchLab
                    lang={lang}
                    solvedIds={progress.solvedScratchIds}
                    drafts={progress.scratchDrafts}
                    onSaveDraft={saveScratchDraft}
                    onMarkSolved={markScratchSolved}
                  />
                )}
              </div>
            )}
          </div>

          <footer className="mt-8 py-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
            <strong>Mohab Rabea</strong> · Group <strong>GD1</strong> ·{' '}
            {isBi ? (
              <span dir="rtl" className="inline-block">طالب في كلية الحاسبات والذكاء الاصطناعي (FCAI)</span>
            ) : (
              <span>Student at Faculty of Computers &amp; AI (FCAI)</span>
            )}{' '}
            · May University in Cairo — CAI115 Intro to CS &amp; C++ (Online &amp; Offline PWA)
          </footer>
        </main>
      </div>

      <AboutModal
        open={aboutOpen}
        lang={lang}
        progress={progress}
        onClose={() => setAboutOpen(false)}
        onImportProgress={(next) => setProgress(next)}
        onResetProgress={() =>
          setProgress({ ...DEFAULT_PROGRESS, revisionExam: { ...DEFAULT_REVISION_EXAM } })
        }
      />
    </div>
  );
}
