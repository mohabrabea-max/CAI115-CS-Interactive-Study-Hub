import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, CheckCircle2, Lightbulb, RefreshCw, Sparkles } from 'lucide-react';
import {
  BASE_LABELS,
  convertNumberDetailed,
  type ConversionStage,
  type Radix,
} from '../../engine/numberSystems';
import { NUMBER_SYSTEM_TRAPS } from '../../data/csModules11to13';
import type { LangMode } from '../../types/course';

interface Props {
  lang: LangMode;
}

const BASES: Radix[] = [2, 8, 10, 16];
const GROUP_COLORS = [
  'bg-cyan-500/20 border-cyan-500/50 text-cyan-800 dark:text-cyan-200',
  'bg-emerald-500/20 border-emerald-500/50 text-emerald-800 dark:text-emerald-200',
  'bg-violet-500/20 border-violet-500/50 text-violet-800 dark:text-violet-200',
  'bg-amber-500/20 border-amber-500/50 text-amber-800 dark:text-amber-200',
];

const QUICK_PRESETS: { label: string; value: string; from: Radix; to: Radix }[] = [
  { label: '(19.5)₁₀ → BIN', value: '19.5', from: 10, to: 2 },
  { label: '(35.45)₁₀ → OCT', value: '35.45', from: 10, to: 8 },
  { label: '(214)₁₀ → HEX', value: '214', from: 10, to: 16 },
  { label: '(10110)₂ → OCT', value: '10110', from: 2, to: 8 },
  { label: '(101101)₂ → HEX', value: '101101', from: 2, to: 16 },
  { label: '(2C)₁₆ → OCT', value: '2C', from: 16, to: 8 },
  { label: '(187)₈ Trap!', value: '187', from: 8, to: 10 },
];

export const NumberSystemsLab: React.FC<Props> = ({ lang }) => {
  const isBi = lang === 'bilingual';
  const [subTab, setSubTab] = useState<'converter' | 'bits' | 'traps'>('converter');

  // Converter state
  const [inputVal, setInputVal] = useState('19.5');
  const [fromBase, setFromBase] = useState<Radix>(10);
  const [toBase, setToBase] = useState<Radix>(2);

  // Bit-Toggle Intuition state (8 bits MSB -> LSB)
  const [bits, setBits] = useState<number[]>([0, 0, 1, 0, 1, 1, 0, 1]); // 45
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const bitStr = bits.join('');
  const bitDec = bits.reduce((acc, b, i) => acc + b * weights[i], 0);
  const bitHex = bitDec.toString(16).toUpperCase().padStart(2, '0');
  const bitOct = bitDec.toString(8).padStart(3, '0');

  // Mini-drill inside Traps tab
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillInput, setDrillInput] = useState('');
  const [drillRes, setDrillRes] = useState<'none' | 'ok' | 'bad'>('none');
  const drills = useMemo(
    () => [
      { prompt: '(45)₁₀ → Binary', answer: '101101', tip: '32 + 8 + 4 + 1 = 45' },
      { prompt: '(0.625)₁₀ → Binary', answer: '0.101', tip: '0.5 + 0.125 = 0.625 (read top-down!)' },
      { prompt: '(10110)₂ → Octal', answer: '26', tip: '[010]=2 [110]=6 (pad LEFT!)' },
      { prompt: '(101101)₂ → Hex', answer: '2D', tip: '[0010]=2 [1101]=D(13)' },
      { prompt: '(2C)₁₆ → Octal (via Binary)', answer: '54', tip: '2C→00101100₂→[000][101][100]→54₈' },
    ],
    []
  );

  const conv = useMemo(() => convertNumberDetailed(inputVal, fromBase, toBase, 6), [inputVal, fromBase, toBase]);

  const toggleBit = (i: number) => {
    setBits((prev) => prev.map((b, idx) => (idx === i ? (b ? 0 : 1) : b)));
  };

  const renderStage = (stage: ConversionStage, sIdx: number) => (
    <div key={sIdx} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold text-xs sm:text-sm text-cyan-700 dark:text-cyan-300" dir={isBi ? 'rtl' : 'ltr'}>
          {sIdx + 1}. {isBi ? stage.titleAr : stage.titleEn}
        </h4>
        <span className="ltr-code text-xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-bold">
          ({stage.inputStr}){stage.fromBase} → ({stage.outputStr}){stage.toBase}
        </span>
      </div>

      {/* Division Table (Int) */}
      {stage.divisionRows && stage.divisionRows.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ArrowUp className="w-4 h-4" />
            <span>{isBi ? 'الجزء الصحيح: اقرأ البواقي من أسفل لأعلى (Bottom-to-Top ↑)' : 'Integer Part: Read remainders BOTTOM-to-TOP ↑'}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs ltr-code border-collapse">
              <thead>
                <tr className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Dividend ÷ {stage.toBase}</th>
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Quotient</th>
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Remainder</th>
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Digit ↑</th>
                </tr>
              </thead>
              <tbody>
                {stage.divisionRows.map((r, i) => (
                  <tr key={i} className="bg-white dark:bg-slate-900">
                    <td className="p-2 border border-slate-200 dark:border-slate-800">{r.dividend} ÷ {r.divisor}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-800">{r.quotient}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-800">{r.remainder}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-800 font-bold text-cyan-600 dark:text-cyan-400">
                      {r.digit} {i === 0 ? '(LSB)' : i === stage.divisionRows!.length - 1 ? '(MSB)' : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fraction Table */}
      {stage.fractionRows && stage.fractionRows.length > 0 && (
        <div className="space-y-1.5 pt-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
            <ArrowDown className="w-4 h-4" />
            <span>{isBi ? 'الجزء الكسري: اقرأ الجزء الصحيح من أعلى لأسفل (Top-to-Bottom ↓)' : 'Fraction Part: Read integer parts TOP-to-BOTTOM ↓'}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs ltr-code border-collapse">
              <thead>
                <tr className="bg-slate-200 dark:bg-slate-800">
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Fraction × {stage.toBase}</th>
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Product</th>
                  <th className="p-2 text-left border border-slate-300 dark:border-slate-700">Digit ↓</th>
                </tr>
              </thead>
              <tbody>
                {stage.fractionRows.map((r, i) => (
                  <tr key={i} className="bg-white dark:bg-slate-900">
                    <td className="p-2 border border-slate-200 dark:border-slate-800">{r.inputFrac} × {r.multiplier}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-800">{r.product}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-800 font-bold text-amber-600 dark:text-amber-400">{r.digit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {stage.fractionTruncated && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300" dir={isBi ? 'rtl' : 'ltr'}>
              {isBi ? '⚠ كسر غير منتهٍ — تم التقريب لأول 6 خانات (تمامًا مثل مثال 35.45₁₀ في ملف Recap).' : '⚠ Non-terminating fraction — showing first 6 digits.'}
            </p>
          )}
        </div>
      )}

      {/* Positional Power Expansion */}
      {stage.powerTerms && stage.powerTerms.length > 0 && (
        <div className="flex flex-wrap gap-2 ltr-code text-xs">
          {stage.powerTerms.map((t, i) => (
            <div key={i} className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center">
              <div className="font-bold text-cyan-600 dark:text-cyan-400">
                {t.digit} ({t.digitVal}) × {stage.fromBase}<sup>{t.exponent}</sup>
              </div>
              <div className="text-[11px] text-slate-500">= {Number(t.contribution.toFixed(6))}</div>
            </div>
          ))}
        </div>
      )}

      {/* Color-Coded Bit Grouping */}
      {stage.groups && stage.groups.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] text-slate-600 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
            {stage.kind === 'bin-to-group'
              ? isBi
                ? `التجميع من العلامة العشرية للخارج! الصحيح ← أصفار التكميل على اليسار (موضّحة بالأصفر)، الكسر → أصفار التكميل على اليمين.`
                : `Grouped outward from radix point: highlighted 0s show padding (left for integer, right for fraction).`
              : isBi
              ? `كل خانة تُفك إلى ${stage.groupSize} بتات كاملة بدون حذف الأصفار الداخلية!`
              : `Each digit expands to FULL ${stage.groupSize} bits — never drop inner zeros!`}
          </p>
          <div className="flex flex-wrap items-center gap-2 ltr-code">
            {stage.groups.map((g, i) => {
              const color = GROUP_COLORS[i % GROUP_COLORS.length];
              const leftPad = g.paddedBits.slice(0, g.padCountLeft);
              const midBits = g.paddedBits.slice(g.padCountLeft, g.paddedBits.length - g.padCountRight);
              const rightPad = g.paddedBits.slice(g.paddedBits.length - g.padCountRight);
              const showDot = i > 0 && !stage.groups![i - 1].isFraction && g.isFraction;
              return (
                <React.Fragment key={i}>
                  {showDot && <span className="text-xl font-black text-slate-400">.</span>}
                  <div className={`px-3 py-1.5 rounded-xl border text-center ${color}`}>
                    <div className="text-sm font-bold tracking-widest">
                      {leftPad && <span className="text-amber-500 underline decoration-dotted">{leftPad}</span>}
                      <span>{midBits}</span>
                      {rightPad && <span className="text-amber-500 underline decoration-dotted">{rightPad}</span>}
                    </div>
                    <div className="text-xs font-black mt-0.5">{g.digit}</div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'converter' as const, en: 'Step-by-Step Converter', ar: 'المحوّل بالخطوات' },
          { id: 'bits' as const, en: '8-Bit Weight Intuition', ar: 'مختبر أوزان البتات (8-4-2-1)' },
          { id: 'traps' as const, en: '10 Confusing Traps & Drill', ar: 'أشهر 10 حاجات بتلخبط + تدريب' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
              subTab === t.id
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isBi ? t.ar : t.en}
          </button>
        ))}
      </div>

      {/* Sub-tab A: Converter */}
      {subTab === 'converter' && (
        <div key="converter" className="space-y-4 animate-view-enter">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setInputVal(p.value);
                  setFromBase(p.from);
                  setToBase(p.to);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-semibold ltr-code hover:border-cyan-500 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="block text-xs font-bold mb-1" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? 'أدخل الرقم (يدعم الكسور مثل 19.5 أو A.F):' : 'Enter Number (integers or fractions):'}
              </label>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-full ltr-code px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold mb-1">{isBi ? 'من نظام' : 'From Base'}</label>
              <select
                value={fromBase}
                onChange={(e) => setFromBase(Number(e.target.value) as Radix)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
              >
                {BASES.map((b) => (
                  <option key={b} value={b}>{b} — {isBi ? BASE_LABELS[b].nameAr : BASE_LABELS[b].nameEn}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-1 flex justify-center">
              <button
                type="button"
                aria-label="Swap bases"
                onClick={() => {
                  const prevFrom = fromBase;
                  setFromBase(toBase);
                  setToBase(prevFrom);
                  if (conv.valid && conv.output) setInputVal(conv.output);
                }}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold mb-1">{isBi ? 'إلى نظام' : 'To Base'}</label>
              <select
                value={toBase}
                onChange={(e) => setToBase(Number(e.target.value) as Radix)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-bold"
              >
                {BASES.map((b) => (
                  <option key={b} value={b}>{b} — {isBi ? BASE_LABELS[b].nameAr : BASE_LABELS[b].nameEn}</option>
                ))}
              </select>
            </div>
          </div>

          {!conv.valid ? (
            <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-800 dark:text-rose-200 flex items-start gap-2.5 text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0 text-rose-500 mt-0.5" />
              <div dir={isBi ? 'rtl' : 'ltr'}>
                <strong>{isBi ? 'خطأ إدخال (فخ شائع!): ' : 'Invalid Input: '}</strong>
                {isBi ? conv.errorAr : conv.errorEn}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Big Result Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950 text-white border border-cyan-500/40 flex flex-wrap items-center justify-between gap-3">
                <div className="ltr-code">
                  <div className="text-xs text-cyan-300 font-semibold">Final Converted Result</div>
                  <div className="text-2xl sm:text-3xl font-black tracking-wide">
                    ({conv.input})<sub>{fromBase}</sub> = <span className="text-emerald-300">({conv.output})<sub>{toBase}</sub></span>
                  </div>
                </div>
                {conv.decimalValue !== undefined && (
                  <div className="text-xs bg-white/10 px-3 py-2 rounded-xl ltr-code">
                    Sanity check (Base 10): <strong>{Number(conv.decimalValue.toFixed(6))}</strong>
                  </div>
                )}
              </div>

              {/* Worked stages */}
              <div className="space-y-3">{conv.stages.map((s, i) => renderStage(s, i))}</div>
            </div>
          )}
        </div>
      )}

      {/* Sub-tab B: Interactive 8-Bit Weight Intuition */}
      {subTab === 'bits' && (
        <div key="bits" className="space-y-4 animate-view-enter">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm flex items-start gap-2" dir={isBi ? 'rtl' : 'ltr'}>
            <Lightbulb className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              {isBi
                ? 'اضغط على أي بت بالأسفل لتغييره بين 0 و 1! شوف إزاي الأرقام الثنائية ما هي إلا "مفاتيح" بتجمع الأوزان (128-64-32-16-8-4-2-1)، وإزاي تتجمع تلقائيًا في 3 بتات للـ Octal و 4 بتات للـ Hex!'
                : 'Click any bit below to toggle ON (1) / OFF (0). Watch how Decimal is simply the sum of active powers of 2, while Octal groups in 3s (4-2-1) and Hex groups in 4s (8-4-2-1)!'}
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 ltr-code">
            {bits.map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleBit(i)}
                className={`p-2.5 rounded-xl border-2 text-center transition-all duration-200 active:scale-95 ${
                  b
                    ? 'bg-cyan-600 text-white border-cyan-400 shadow-md scale-[1.02]'
                    : 'bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-500 hover:border-cyan-500/40'
                }`}
              >
                <div className="text-[11px] font-semibold opacity-80">{weights[i]}</div>
                <div className="text-2xl font-black mt-0.5">{b}</div>
                <div className="text-[10px] opacity-70">2<sup>{7 - i}</sup></div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 ltr-code">
            <div className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
              <div className="text-[11px] text-slate-500">Binary (2)</div>
              <div className="text-lg font-black text-cyan-500">{bitStr}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
              <div className="text-[11px] text-slate-500">Decimal (10)</div>
              <div className="text-lg font-black text-emerald-500">{bitDec}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
              <div className="text-[11px] text-slate-500">Octal (3-bit: {bitStr.slice(0,2)} | {bitStr.slice(2,5)} | {bitStr.slice(5)})</div>
              <div className="text-lg font-black text-amber-500">{bitOct}</div>
            </div>
            <div className="p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
              <div className="text-[11px] text-slate-500">Hex (4-bit: {bitStr.slice(0,4)} | {bitStr.slice(4)})</div>
              <div className="text-lg font-black text-violet-500">{bitHex}</div>
            </div>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 ltr-code bg-slate-100 dark:bg-slate-800/70 p-3 rounded-xl">
            Sum of ON weights: {bits.map((b, i) => (b ? weights[i] : null)).filter(Boolean).join(' + ') || '0'} = <strong>{bitDec}</strong>
          </div>
        </div>
      )}

      {/* Sub-tab C: 10 Confusing Traps & Quick Drill */}
      {subTab === 'traps' && (
        <div key="traps" className="space-y-4 animate-view-enter">
          <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-sm inline-flex items-center gap-1.5 text-violet-800 dark:text-violet-200">
                <Sparkles className="w-4 h-4" />
                {isBi ? `اختبر نفسك فورًا (${drillIdx + 1}/${drills.length})` : `Quick Conversion Drill (${drillIdx + 1}/${drills.length})`}
              </span>
              <button
                type="button"
                onClick={() => {
                  setDrillIdx((i) => (i + 1) % drills.length);
                  setDrillInput('');
                  setDrillRes('none');
                }}
                className="text-xs font-bold underline text-violet-700 dark:text-violet-300"
              >
                {isBi ? 'سؤال تالي ←' : 'Next Drill →'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="ltr-code font-black text-base">{drills[drillIdx].prompt} =</span>
              <input
                type="text"
                value={drillInput}
                onChange={(e) => {
                  setDrillInput(e.target.value);
                  setDrillRes('none');
                }}
                placeholder="Type answer..."
                className="ltr-code px-3 py-1.5 rounded-lg border border-violet-400/50 bg-white dark:bg-slate-950 text-sm font-bold w-40"
              />
              <button
                type="button"
                onClick={() => {
                  const ok = drillInput.trim().toUpperCase() === drills[drillIdx].answer.toUpperCase();
                  setDrillRes(ok ? 'ok' : 'bad');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-bold"
              >
                {isBi ? 'تحقق' : 'Check'}
              </button>
            </div>
            {drillRes !== 'none' && (
              <div className={`text-xs font-bold flex items-center gap-1.5 ${drillRes === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {drillRes === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                {drillRes === 'ok'
                  ? `Correct! (${drills[drillIdx].tip})`
                  : `Answer: ${drills[drillIdx].answer} — ${drills[drillIdx].tip}`}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {NUMBER_SYSTEM_TRAPS.map((t) => (
              <div key={t.id} className="rounded-xl border border-amber-500/30 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-2">
                <h4 className="font-bold text-xs sm:text-sm text-amber-700 dark:text-amber-300" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? t.titleAr : t.titleEn}
                </h4>
                <div className={`text-[11px] p-2 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 ${isBi ? '' : 'ltr-code'}`} dir={isBi ? 'rtl' : 'ltr'}>
                  ✗ {isBi ? t.wrongExampleAr : t.wrongExample}
                </div>
                <div className={`text-[11px] p-2 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 ${isBi ? '' : 'ltr-code'}`} dir={isBi ? 'rtl' : 'ltr'}>
                  ✓ {isBi ? t.rightExampleAr : t.rightExample}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? t.whyAr : t.whyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
