import React, { useRef, useState } from 'react';
import { Download, Trash2, Upload, X } from 'lucide-react';
import type { LangMode, StudyProgress } from '../types/course';
import { exportProgressJson, parseImportedProgress } from '../utils/storage';

interface Props {
  open: boolean;
  lang: LangMode;
  progress: StudyProgress;
  onClose: () => void;
  onImportProgress: (next: StudyProgress) => void;
  onResetProgress: () => void;
}

export const AboutModal: React.FC<Props> = ({
  open,
  lang,
  progress,
  onClose,
  onImportProgress,
  onResetProgress,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState('');
  if (!open) return null;
  const isBi = lang === 'bilingual';

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedProgress(String(reader.result || ''));
      if (parsed) {
        onImportProgress(parsed);
        setStatusMsg(isBi ? 'تم استيراد التقدم بنجاح ✓' : 'Progress imported successfully ✓');
      } else {
        setStatusMsg(isBi ? 'ملف غير صالح!' : 'Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 p-5 sm:p-6 space-y-4 shadow-2xl max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-cyan-300">CAI115 CS &amp; C++ Interactive Study Hub</h2>
            <p className="text-xs text-slate-400">May University in Cairo · Faculty of Computers &amp; Artificial Intelligence</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1 text-sm">
          <div className="text-xs text-cyan-300 font-semibold uppercase tracking-wide">
            {isBi ? 'تم التطوير والتصميم بواسطة' : 'Created & Developed By'}
          </div>
          <div className="text-lg font-extrabold">Mohab Rabea</div>
          <div className="text-xs text-slate-300">
            Group <strong>GD1</strong> · طالب في كلية الحاسبات والذكاء الاصطناعي (FCAI)
          </div>
        </div>

        <div className="text-xs text-slate-300 space-y-1.5 leading-relaxed" dir={isBi ? 'rtl' : 'ltr'}>
          <p>
            {isBi
              ? 'هذا الملف يعمل 100% أوفلاين على الكمبيوتر والموبايل داخل متصفح Chrome دون الحاجة لإنترنت أو سيرفر، ويجمع محتوى المنهج كاملًا في قسمين: قسم الـ C++ (كومبايلر أوفلاين + تتبع + تصليح أخطاء + Output) وقسم أساسيات علوم الحاسب (التحويلات والفخاخ + الحساب الثنائي + البوابات المنطقية + Flowcharts).'
              : 'Runs 100% offline in Chrome on Desktop and Mobile via file:// with zero external dependencies, unifying Track 1 C++ Mastery (offline compiler, step tracer, bug-fix & output labs) and Track 2 Core CS Foundations (conversions, binary math, logic gates & flowcharts).'}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-800 space-y-2">
          <div className="text-xs font-bold text-slate-400">
            {isBi ? 'نسخ احتياطي لتقدمك الدراسي' : 'Study Progress Backup (Offline)'}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportProgressJson(progress)}
              className="btn-press flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-press flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 text-xs font-semibold"
            >
              <Upload className="w-3.5 h-3.5" /> Import JSON
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setStatusMsg(isBi ? 'تمت إعادة ضبط التقدم.' : 'Progress reset.');
              }}
              className="btn-press flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 text-xs font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" /> Reset
            </button>
            <input ref={fileRef} type="file" accept=".json,application/json" onChange={handleFile} className="hidden" />
          </div>
          {statusMsg && <div className="text-xs text-emerald-400">{statusMsg}</div>}
        </div>
      </div>
    </div>
  );
};
