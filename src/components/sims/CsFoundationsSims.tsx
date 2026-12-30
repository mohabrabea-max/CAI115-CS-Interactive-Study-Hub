import React, { useEffect, useState } from 'react';
import { ChevronRight, Cpu, HardDrive, Layers, Palette, Pause, Play } from 'lucide-react';
import type { LangMode } from '../../types/course';

interface Props {
  moduleId: number;
  lang: LangMode;
}

export const CsFoundationsSims: React.FC<Props> = ({ moduleId, lang }) => {
  const isBi = lang === 'bilingual';

  // Ch 8: Software Layers
  const [selectedLayer, setSelectedLayer] = useState(0);
  // Ch 9: CPU Instruction Cycle (paused by default to save CPU/battery; advances via low-frequency timer + CSS wire flow)
  const [cycleStep, setCycleStep] = useState(0);
  const [cpuPlaying, setCpuPlaying] = useState(false);

  // Ch 10: Text -> ASCII + RGB
  const [text, setText] = useState('FCAI');
  const [rgb, setRgb] = useState({ r: 34, g: 211, b: 238 });
  const [storageVal, setStorageVal] = useState(2);
  const [storageUnit, setStorageUnit] = useState<'GB' | 'MB' | 'KB'>('GB');

  useEffect(() => {
    if (moduleId !== 9 || !cpuPlaying) return;
    const id = window.setInterval(() => {
      setCycleStep((s) => (s + 1) % 4);
    }, 1400);
    return () => window.clearInterval(id);
  }, [moduleId, cpuPlaying]);

  if (moduleId === 8) {
    const layers = [
      { name: '4. Apps & Libraries', ar: 'التطبيقات والمكتبات', descEn: 'Standard C++ Library (STL), headers, Git, browsers, Word.', descAr: 'مكتبة C++ القياسية، ملفات الهيدر، Git، المتصفح وبرامج المستخدم.' },
      { name: '3. IDE & Toolchain', ar: 'بيئة التطوير والكومبايلر', descEn: 'VS Code / CLion with GCC / Clang / MSVC compilers & GDB debugger.', descAr: 'VS Code أو CLion مع مترجمات GCC/Clang/MSVC وأداة GDB.' },
      { name: '2. Operating System (OS)', ar: 'نظام التشغيل', descEn: 'Windows, macOS, or Linux — hardware abstraction & memory scheduling.', descAr: 'Windows / macOS / Linux — إدارة الذاكرة وجدولة المهام والتخاطب مع الهاردوير.' },
      { name: '1. Device Drivers', ar: 'التعريفات (Drivers)', descEn: 'Translates software requests into physical electrical signals.', descAr: 'تترجم طلبات السوفتوير إلى إشارات كهربائية فعلية للهاردوير.' },
      { name: '0. Physical Hardware', ar: 'المكونات المادية', descEn: 'CPU, RAM, NVMe SSD, GPU, Keyboard, Display.', descAr: 'المعالج CPU، الرام، SSD، كارت الشاشة، الكيبورد.' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
          <Layers className="w-5 h-5 text-teal-500" />
          <span>{isBi ? 'طبقات السوفتوير التفاعلية (Lab 01)' : 'Interactive Software Layers Stack (Lab 01)'}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 space-y-2">
            {layers.map((l, i) => (
              <button
                key={l.name}
                type="button"
                onClick={() => setSelectedLayer(i)}
                className={`btn-press w-full text-start px-4 py-3 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-between transition-all ${
                  selectedLayer === i
                    ? 'bg-teal-600 text-white border-teal-400 scale-[1.01] shadow-md'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 hover:border-teal-500/40'
                }`}
              >
                <span>{l.name}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ))}
          </div>
          <div key={selectedLayer} className="animate-view-enter md:col-span-6 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-center space-y-2" dir={isBi ? 'rtl' : 'ltr'}>
            <h4 className="font-black text-teal-600 dark:text-teal-300">{isBi ? layers[selectedLayer].ar : layers[selectedLayer].name}</h4>
            <p className="text-sm text-slate-700 dark:text-slate-200">{isBi ? layers[selectedLayer].descAr : layers[selectedLayer].descEn}</p>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 9) {
    const steps = [
      { name: '1. FETCH', pc: '0x1004', color: '#22d3ee', descEn: 'CU fetches instruction from RAM using Program Counter (PC).', descAr: 'وحدة التحكم CU تجلب التعليمة من RAM باستخدام عنوان عداد البرنامج PC.' },
      { name: '2. DECODE', pc: '0x1004', color: '#a78bfa', descEn: 'CU decodes opcode (e.g., ADD x, y) into electrical control signals.', descAr: 'وحدة CU تفك تشفير التعليمة وتحدد العملية المطلوبة.' },
      { name: '3. EXECUTE', pc: '0x1004', color: '#f59e0b', descEn: 'ALU performs the math or logic operation using CPU Registers.', descAr: 'وحدة ALU تنفّذ العملية الحسابية أو المنطقية داخل المسجلات.' },
      { name: '4. WRITEBACK', pc: '0x1008', color: '#10b981', descEn: 'Result is saved back to register/RAM and PC advances to next instruction!', descAr: 'تُحفظ النتيجة وينتقل عداد PC لعنوان التعليمة التالية!' },
    ];
    const active = steps[cycleStep];

    // Indicator position per stage (CSS-transitioned without 60fps React re-renders)
    const packetCoords = (() => {
      if (cycleStep === 0) return { x: 155, y: 100 }; // RAM -> CU
      if (cycleStep === 1) return { x: 245, y: 92 };  // CU decode inside
      if (cycleStep === 2) return { x: 335, y: 100 }; // CU -> ALU
      return { x: 252, y: 158 };                      // ALU -> RAM writeback bus
    })();

    const pyramid = [
      { name: 'Registers', size: 'Bytes', speed: 'Fastest (~0.3 ns)', width: 'w-2/5', color: 'bg-rose-500/80' },
      { name: 'Cache (L1/L2/L3)', size: 'KB – MB', speed: 'Ultra-fast (1–10 ns)', width: 'w-3/5', color: 'bg-amber-500/80' },
      { name: 'RAM / ROM', size: '8 – 64 GB', speed: 'Fast (~60 ns)', width: 'w-4/5', color: 'bg-cyan-500/80' },
      { name: 'NVMe/SATA SSD · HDD', size: '512 GB – 10 TB', speed: 'Permanent (550–14000 MB/s)', width: 'w-full', color: 'bg-emerald-600/80' },
    ];

    return (
      <div className="space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
              <Cpu className="w-5 h-5 text-cyan-500" />
              <span>{isBi ? 'دورة تنفيذ التعليمة (Instruction Cycle)' : 'Animated CPU Instruction Cycle'}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCpuPlaying((p) => !p)}
                className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
              >
                {cpuPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {cpuPlaying ? (isBi ? 'إيقاف مؤقت' : 'Pause') : (isBi ? 'تشغيل' : 'Play')}
              </button>
              <button
                type="button"
                onClick={() => setCycleStep((s) => (s + 1) % 4)}
                className="btn-press px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isBi ? 'الخطوة التالية →' : 'Step →'}
              </button>
            </div>
          </div>

          {/* Live Animated SVG CPU Bus Diagram (BSC111 style) */}
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-950 p-3 overflow-hidden">
            <svg viewBox="0 0 540 190" className="w-full h-auto max-h-56">
              <defs>
                <filter id="cpuGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Bus Wires (CSS GPU-animated dash flow when active) */}
              <line x1="115" y1="100" x2="195" y2="100" stroke={cycleStep === 0 ? '#22d3ee' : '#334155'} strokeWidth={cycleStep === 0 ? '4' : '2.5'} strokeDasharray={cycleStep === 0 ? '8 4' : undefined} className={cycleStep === 0 ? 'animate-wire-flow' : undefined} />
              <line x1="295" y1="100" x2="375" y2="100" stroke={cycleStep === 2 ? '#f59e0b' : '#334155'} strokeWidth={cycleStep === 2 ? '4' : '2.5'} strokeDasharray={cycleStep === 2 ? '8 4' : undefined} className={cycleStep === 2 ? 'animate-wire-flow' : undefined} />
              <path d="M 430 130 L 430 158 L 75 158 L 75 130" fill="none" stroke={cycleStep === 3 ? '#10b981' : '#334155'} strokeWidth={cycleStep === 3 ? '4' : '2.5'} strokeDasharray={cycleStep === 3 ? '8 4' : undefined} className={cycleStep === 3 ? 'animate-wire-flow' : undefined} />

              {/* RAM Box */}
              <rect x="25" y="65" width="90" height="65" rx="10" fill={cycleStep === 0 || cycleStep === 3 ? '#083344' : '#0f172a'} stroke={cycleStep === 0 ? '#22d3ee' : cycleStep === 3 ? '#10b981' : '#475569'} strokeWidth="2.5" />
              <text x="70" y="94" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">RAM</text>
              <text x="70" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">PC: {active.pc}</text>

              {/* CPU Container */}
              <rect x="175" y="20" width="340" height="122" rx="14" fill="#0b1120" stroke="#334155" strokeDasharray="5 4" strokeWidth="2" />
              <text x="345" y="38" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="bold">CENTRAL PROCESSING UNIT (CPU)</text>

              {/* CU Box */}
              <rect x="195" y="55" width="100" height="75" rx="10" fill={cycleStep === 1 ? '#2e1065' : '#0f172a'} stroke={cycleStep === 1 ? '#a78bfa' : '#475569'} strokeWidth="2.5" />
              <text x="245" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">CU</text>
              <text x="245" y="108" textAnchor="middle" fill="#a78bfa" fontSize="9.5">{cycleStep === 1 ? 'DECODING...' : 'Control Unit'}</text>

              {/* ALU Box */}
              <rect x="375" y="55" width="115" height="75" rx="10" fill={cycleStep === 2 ? '#451a03' : '#0f172a'} stroke={cycleStep === 2 ? '#f59e0b' : '#475569'} strokeWidth="2.5" />
              <text x="432" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">ALU</text>
              <text x="432" y="108" textAnchor="middle" fill="#fbbf24" fontSize="9.5">{cycleStep === 2 ? 'ADD / LOGIC' : 'Registers & Math'}</text>

              {/* Active Bus Signal Node */}
              <circle cx={packetCoords.x} cy={packetCoords.y} r="7" fill={active.color} filter="url(#cpuGlow)" className="transition-all duration-500" />
              <circle cx={packetCoords.x} cy={packetCoords.y} r="3" fill="#ffffff" className="transition-all duration-500" />

              {/* Bottom Stage Label */}
              <text x="270" y="180" textAnchor="middle" fill={active.color} fontSize="12" fontWeight="bold">
                {active.name} · Bus Active
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 ltr-code">
            {steps.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setCycleStep(i)}
                className={`btn-press p-2.5 rounded-xl border text-center font-black text-xs transition-all ${
                  cycleStep === i
                    ? 'bg-cyan-600 text-white border-cyan-400 scale-[1.02] shadow-md'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-700'
                }`}
              >
                <div>{s.name}</div>
                <div className="text-[10px] opacity-80 mt-0.5">PC: {s.pc}</div>
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs sm:text-sm" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi ? active.descAr : active.descEn}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 font-bold text-sm">
            <HardDrive className="w-4 h-4 text-emerald-500" />
            <span>{isBi ? 'هرم الذاكرة (من الأسرع والأغلى للأكبر والأبطأ)' : 'Memory Hierarchy Pyramid (Fastest → Largest)'}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 pt-1">
            {pyramid.map((p) => (
              <div key={p.name} className={`card-hover ${p.width} ${p.color} text-white rounded-lg px-3 py-2 text-center text-xs font-bold flex flex-wrap items-center justify-between gap-1`}>
                <span>{p.name}</span>
                <span className="ltr-code opacity-90">{p.size} · {p.speed}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Module 10: ASCII + RGB + Storage Converter
  const hexColor = `#${rgb.r.toString(16).padStart(2, '0')}${rgb.g.toString(16).padStart(2, '0')}${rgb.b.toString(16).padStart(2, '0')}`.toUpperCase();
  const bytesCount =
    storageUnit === 'GB' ? storageVal * 1024 ** 3 : storageUnit === 'MB' ? storageVal * 1024 ** 2 : storageVal * 1024;
  const chars = Array.from(text);
  const hasNonAscii = chars.some((ch) => (ch.codePointAt(0) ?? 0) > 127);

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <label className="block font-bold text-sm" dir={isBi ? 'rtl' : 'ltr'}>
          {isBi ? 'اكتب أي كلمة وشاهد كود ASCII (أو Unicode) والثنائي والهيكسا لكل حرف:' : 'Live Text ↔ ASCII / Unicode / Binary / Hex Inspector:'}
        </label>
        <input
          type="text"
          maxLength={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full sm:w-64 ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        {hasNonAscii && (
          <div
            className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 text-xs leading-relaxed"
            dir={isBi ? 'rtl' : 'ltr'}
          >
            {isBi
              ? 'ملاحظة مهمة: بعض الأحرف المكتوبة خارج نطاق ASCII القياسي (0 إلى 127 فقط)، لذا تُعرَض بقيمتها في نظام Unicode (UTF-16 / UTF-8).'
              : 'Important note: Standard 7-bit ASCII only covers codes 0–127. Characters above 127 are shown as Unicode (UTF-16 / UTF-8) code points.'}
          </div>
        )}
        <div className="flex flex-wrap gap-2 ltr-code">
          {chars.map((ch, i) => {
            const code = ch.codePointAt(0) ?? 0;
            const isUnicode = code > 127;
            const binWidth = code <= 0xff ? 8 : code <= 0xffff ? 16 : 21;
            return (
              <div
                key={i}
                className={`card-hover p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-950 text-center min-w-[96px] ${
                  isUnicode ? 'border-amber-500/50' : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                <div className="text-xl font-black text-pink-500">{ch === ' ' ? '␣' : ch}</div>
                <div className="mt-0.5 mb-1">
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      isUnicode
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {isUnicode ? 'Unicode' : 'ASCII (0–127)'}
                  </span>
                </div>
                <div className="text-[11px]">Dec: <strong>{code}</strong></div>
                <div className="text-[11px]">Hex: <strong>{isUnicode ? `U+${code.toString(16).toUpperCase().padStart(4, '0')}` : `0x${code.toString(16).toUpperCase()}`}</strong></div>
                <div className="text-[10px] text-cyan-500 font-bold break-all">{code.toString(2).padStart(binWidth, '0')}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
        <div className="space-y-2">
          <div className="font-bold text-sm">{isBi ? 'محول وحدات التخزين (×1024)' : 'Storage Unit Converter (×1024)'}</div>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              value={storageVal}
              onChange={(e) => setStorageVal(Math.max(0, Number(e.target.value)))}
              className="w-24 ltr-code px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
            />
            <select
              value={storageUnit}
              onChange={(e) => setStorageUnit(e.target.value as 'GB' | 'MB' | 'KB')}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold text-xs"
            >
              <option value="GB">GB</option>
              <option value="MB">MB</option>
              <option value="KB">KB</option>
            </select>
          </div>
          <div className="text-xs ltr-code p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 space-y-0.5">
            <div>= {(bytesCount / 1024 ** 2).toLocaleString()} MB</div>
            <div>= {(bytesCount / 1024).toLocaleString()} KB</div>
            <div>= {bytesCount.toLocaleString()} Bytes</div>
            <div>= {(bytesCount * 8).toLocaleString()} Bits</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Palette className="w-4 h-4 text-cyan-500" />
            <span>{isBi ? 'مازج ألوان Hex RGB' : 'Hex RGB Color Mixer'}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-xl border-2 border-slate-400 shrink-0 transition-colors duration-150" style={{ backgroundColor: hexColor }} />
            <div className="flex-1 space-y-1 text-xs ltr-code">
              <div className="font-black text-base">{hexColor}</div>
              {(['r', 'g', 'b'] as const).map((k) => (
                <div key={k} className="flex items-center gap-2">
                  <span className="w-4 uppercase font-bold">{k}</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={rgb[k]}
                    onChange={(e) => setRgb((p) => ({ ...p, [k]: Number(e.target.value) }))}
                    className="flex-1"
                  />
                  <span className="w-8 text-right">{rgb[k]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
