import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, Pause, Play } from 'lucide-react';
import {
  buildTruthTable,
  evaluateBitwise8,
  evaluateBooleanExpression,
  LOGIC_GATES,
  OFFICIAL_CIRCUIT_PRESETS,
  type BitwiseOp,
} from '../../engine/logicEngine';
import type { LangMode } from '../../types/course';

interface Props {
  lang: LangMode;
}

const FLOWCHARTS = [
  {
    id: 'temp',
    titleEn: 'Midterm 2.C: Temperature HOT / COLD',
    titleAr: 'ميدتيرم 2.C: حرارة الجو HOT / COLD',
    defaultInput: 35,
    inputLabel: 'temp (°C)',
    nodes: (t: number) => [
      { shape: 'oval', text: 'Start', active: true },
      { shape: 'para', text: `Read Temp = ${t}`, active: true },
      { shape: 'diamond', text: `Temp >= 30 ?  (${t >= 30 ? 'YES' : 'NO'})`, active: true },
      { shape: 'para', text: t >= 30 ? 'Print "HOT"' : 'Print "COLD"', active: true },
      { shape: 'oval', text: 'End', active: true },
    ],
  },
  {
    id: 'evenodd',
    titleEn: 'Revision Sheet: Even or Odd',
    titleAr: 'شيت المراجعة: زوجي أم فردي',
    defaultInput: 10,
    inputLabel: 'n (integer)',
    nodes: (n: number) => [
      { shape: 'oval', text: 'Start', active: true },
      { shape: 'para', text: `Read n = ${n}`, active: true },
      { shape: 'diamond', text: `n % 2 == 0 ?  (${n % 2 === 0 ? 'YES' : 'NO'})`, active: true },
      { shape: 'para', text: n % 2 === 0 ? 'Print "EVEN"' : 'Print "ODD"', active: true },
      { shape: 'oval', text: 'End', active: true },
    ],
  },
  {
    id: 'rect',
    titleEn: 'Revision Sheet: Rectangle Perimeter & Area',
    titleAr: 'شيت المراجعة: محيط ومساحة المستطيل',
    defaultInput: 6,
    inputLabel: 'length (width=4)',
    nodes: (l: number) => [
      { shape: 'oval', text: 'Start', active: true },
      { shape: 'para', text: `Read length=${l}, width=4`, active: true },
      { shape: 'rect', text: `perimeter = 2*(${l}+4) = ${2 * (l + 4)}`, active: true },
      { shape: 'rect', text: `area = ${l}*4 = ${l * 4}`, active: true },
      { shape: 'para', text: `Print ${2 * (l + 4)}, ${l * 4}`, active: true },
      { shape: 'oval', text: 'End', active: true },
    ],
  },
];

export const LogicAndFlowchartLab: React.FC<Props> = ({ lang }) => {
  const isBi = lang === 'bilingual';
  const [subTab, setSubTab] = useState<'gates' | 'bitwise' | 'flowchart'>('gates');

  // Logic circuit state
  const [expr, setExpr] = useState("(A · B)' · (B + C)");
  const [vars, setVars] = useState<Record<string, 0 | 1>>({ A: 0, B: 1, C: 0, D: 0 });
  const evalRes = useMemo(() => evaluateBooleanExpression(expr, vars), [expr, vars]);
  const tableRes = useMemo(() => buildTruthTable(expr), [expr]);

  // Bitwise state
  const [bwA, setBwA] = useState(0b11001010);
  const [bwB, setBwB] = useState(0b00001111);
  const [bwOp, setBwOp] = useState<BitwiseOp>('&');
  const bwRes = useMemo(() => evaluateBitwise8(bwA, bwB, bwOp), [bwA, bwB, bwOp]);

  // Flowchart state
  const [fcIdx, setFcIdx] = useState(0);
  const [fcInput, setFcInput] = useState(35);
  const [fcStep, setFcStep] = useState(0);
  const [fcPlaying, setFcPlaying] = useState(false);
  const [sigPhase, setSigPhase] = useState(0);
  const activeFc = FLOWCHARTS[fcIdx];
  const fcNodes = activeFc.nodes(fcInput);

  // Smooth rAF signal flow animation on Logic Gates SVG wires
  useEffect(() => {
    if (subTab !== 'gates') return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSigPhase((p) => (p + dt * 28) % 24);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [subTab]);

  // Auto-play Flowchart stepper
  useEffect(() => {
    if (subTab !== 'flowchart' || !fcPlaying) return;
    const id = window.setTimeout(() => {
      setFcStep((s) => (s + 1) % fcNodes.length);
    }, 900);
    return () => window.clearTimeout(id);
  }, [subTab, fcPlaying, fcStep, fcNodes.length]);

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'gates' as const, label: isBi ? 'البوابات المنطقية وجدول الحقيقة' : 'Logic Gates & Truth Table' },
          { id: 'bitwise' as const, label: isBi ? 'مختبر Bitwise (8-bit)' : '8-Bit Bitwise Lab' },
          { id: 'flowchart' as const, label: isBi ? 'متتبع الـ Flowchart' : 'Flowchart Stepper' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold ${
              subTab === t.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Mode 1: Logic Gates */}
      {subTab === 'gates' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {OFFICIAL_CIRCUIT_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setExpr(p.expr)}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-semibold hover:border-emerald-500"
              >
                {isBi ? p.labelAr : p.labelEn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 space-y-2">
              <label className="block text-xs font-bold" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? "اكتب أي تعبير بولياني (يدعم A..D و ' و ! و · و + و ⊕ و ^):" : "Boolean Expression (supports A..D, ', !, ·, *, +, ⊕, ^):"}
              </label>
              <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                className="w-full ltr-code px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base font-bold"
              />
              {!evalRes.valid && <div className="text-xs text-rose-500 font-bold">{evalRes.error}</div>}
              <div className="flex flex-wrap gap-2 pt-1">
                {(tableRes.variables.length ? tableRes.variables : ['A', 'B']).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVars((prev) => ({ ...prev, [v]: prev[v] ? 0 : 1 }))}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-black ltr-code transition-colors ${
                      vars[v]
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {v} = {vars[v]}
                  </button>
                ))}
              </div>
            </div>

            {/* Animated Live Signal & LED SVG Visualizer (BSC111 style) */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-950 p-3">
                <svg viewBox="0 0 380 150" className="w-full h-auto max-h-44">
                  <defs>
                    <filter id="ledGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {(tableRes.variables.length ? tableRes.variables : ['A', 'B']).map((v, i, arr) => {
                    const y = arr.length === 1 ? 75 : 28 + (i * 94) / Math.max(1, arr.length - 1);
                    const high = vars[v] === 1;
                    return (
                      <g key={v}>
                        <rect x="14" y={y - 13} width="44" height="26" rx="7" fill={high ? '#064e3b' : '#0f172a'} stroke={high ? '#10b981' : '#475569'} strokeWidth="2" />
                        <text x="36" y={y + 4} textAnchor="middle" fill={high ? '#6ee7b7' : '#94a3b8'} fontSize="11" fontWeight="bold">
                          {v}={vars[v]}
                        </text>
                        <path
                          d={`M 58 ${y} C 95 ${y}, 100 75, 132 75`}
                          fill="none"
                          stroke={high ? '#22d3ee' : '#334155'}
                          strokeWidth={high ? '3.5' : '2'}
                          strokeDasharray={high ? '8 4' : undefined}
                          strokeDashoffset={high ? -sigPhase : 0}
                        />
                      </g>
                    );
                  })}

                  {/* Logic Circuit Block */}
                  <rect x="132" y="42" width="122" height="66" rx="14" fill="#0f172a" stroke={evalRes.valid && evalRes.value === 1 ? '#10b981' : '#475569'} strokeWidth="2.5" />
                  <text x="193" y="70" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">LOGIC BLOCK</text>
                  <text x="193" y="90" textAnchor="middle" fill="#22d3ee" fontSize="10">{expr.length > 18 ? expr.slice(0, 17) + '…' : expr}</text>

                  {/* Output Wire */}
                  <line
                    x1="254"
                    y1="75"
                    x2="306"
                    y2="75"
                    stroke={evalRes.valid && evalRes.value === 1 ? '#10b981' : '#334155'}
                    strokeWidth={evalRes.valid && evalRes.value === 1 ? '4' : '2.5'}
                    strokeDasharray={evalRes.valid && evalRes.value === 1 ? '8 4' : undefined}
                    strokeDashoffset={evalRes.valid && evalRes.value === 1 ? -sigPhase : 0}
                  />

                  {/* Glowing Output LED */}
                  <circle
                    cx="336"
                    cy="75"
                    r="24"
                    fill={evalRes.valid && evalRes.value === 1 ? '#10b981' : '#1e293b'}
                    stroke={evalRes.valid && evalRes.value === 1 ? '#6ee7b7' : '#475569'}
                    strokeWidth="2.5"
                    filter={evalRes.valid && evalRes.value === 1 ? 'url(#ledGlow)' : undefined}
                  />
                  <text x="336" y="80" textAnchor="middle" fill={evalRes.valid && evalRes.value === 1 ? '#022c22' : '#94a3b8'} fontSize="14" fontWeight="bold">
                    Y={evalRes.valid ? evalRes.value : '?'}
                  </text>
                  <text x="336" y="122" textAnchor="middle" fill={evalRes.valid && evalRes.value === 1 ? '#34d399' : '#64748b'} fontSize="10" fontWeight="bold">
                    {evalRes.valid && evalRes.value === 1 ? 'ON (+5V)' : 'OFF (0V)'}
                  </text>
                </svg>
                <div className="sr-only">
                  <Lightbulb /> Y = {evalRes.valid ? evalRes.value : '?'}
                </div>
              </div>
            </div>
          </div>

          {/* Truth Table */}
          {tableRes.valid && (
            <div className="overflow-x-auto">
              <table className="w-full text-xs ltr-code border-collapse">
                <thead>
                  <tr className="bg-slate-200 dark:bg-slate-800">
                    {tableRes.variables.map((v) => (
                      <th key={v} className="p-2 border border-slate-300 dark:border-slate-700">{v}</th>
                    ))}
                    <th className="p-2 border border-slate-300 dark:border-slate-700 text-emerald-600 dark:text-emerald-400">
                      Y = {expr}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRes.rows.map((row, rIdx) => {
                    const isCurrent = tableRes.variables.every((v) => row.inputs[v] === vars[v]);
                    return (
                      <tr
                        key={rIdx}
                        onClick={() => setVars((prev) => ({ ...prev, ...row.inputs }))}
                        className={`cursor-pointer text-center ${
                          isCurrent
                            ? 'bg-cyan-500/20 font-black'
                            : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        {tableRes.variables.map((v) => (
                          <td key={v} className="p-1.5 border border-slate-200 dark:border-slate-800">{row.inputs[v]}</td>
                        ))}
                        <td className={`p-1.5 border border-slate-200 dark:border-slate-800 font-bold ${row.output ? 'text-emerald-500' : 'text-slate-400'}`}>
                          {row.output}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* 7 Gates IC Reference Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-2">
            {LOGIC_GATES.map((g) => (
              <div key={g.type} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-center space-y-1">
                <div className="font-black text-xs text-cyan-600 dark:text-cyan-400">{g.type}</div>
                <div className="ltr-code text-[11px] font-bold">{g.expression}</div>
                <div className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 ltr-code">IC {g.ic}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode 2: 8-Bit Bitwise Lab */}
      {subTab === 'bitwise' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Mask Lower 4 Bits (&)', a: 0b11001010, b: 0b00001111, op: '&' as BitwiseOp },
              { label: 'Set Bit 0 ON (|)', a: 0b10101000, b: 0b00000001, op: '|' as BitwiseOp },
              { label: 'XOR Toggle / Encrypt (^)', a: 0b10110011, b: 0b11110000, op: '^' as BitwiseOp },
              { label: "1's Comp Flip (~)", a: 0b10100101, b: 0, op: '~' as BitwiseOp },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setBwA(p.a);
                  setBwB(p.b);
                  setBwOp(p.op);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-semibold"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {(['&', '|', '^', '~'] as BitwiseOp[]).map((op) => (
              <button
                key={op}
                type="button"
                onClick={() => setBwOp(op)}
                className={`px-4 py-1.5 rounded-xl font-black ltr-code text-sm ${
                  bwOp === op ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {op}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-950 text-slate-100 p-4 space-y-2 ltr-code text-xs sm:text-sm overflow-x-auto">
            <div className="flex items-center gap-2">
              <span className="w-16 text-slate-400">A ({bwRes.aDec}):</span>
              <div className="flex gap-1">
                {bwRes.aBin.split('').map((bit, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setBwA((v) => v ^ (1 << (7 - i)))}
                    className={`w-7 h-7 rounded font-black ${bit === '1' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
                  >
                    {bit}
                  </button>
                ))}
              </div>
            </div>
            {bwOp !== '~' && (
              <div className="flex items-center gap-2">
                <span className="w-16 text-slate-400">{bwOp} B ({bwRes.bDec}):</span>
                <div className="flex gap-1">
                  {bwRes.bBin.split('').map((bit, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setBwB((v) => v ^ (1 << (7 - i)))}
                      className={`w-7 h-7 rounded font-black ${bit === '1' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
                    >
                      {bit}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="border-t border-slate-700 pt-2 flex items-center gap-2">
              <span className="w-16 text-emerald-400 font-bold">Result:</span>
              <div className="flex gap-1">
                {bwRes.resBin.split('').map((bit, i) => (
                  <span key={i} className={`w-7 h-7 rounded flex items-center justify-center font-black ${bit === '1' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-500'}`}>
                    {bit}
                  </span>
                ))}
              </div>
              <span className="ms-2 text-emerald-300 font-bold">= {bwRes.resDec} (0x{bwRes.resHex})</span>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Interactive Flowchart Stepper */}
      {subTab === 'flowchart' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {FLOWCHARTS.map((fc, i) => (
              <button
                key={fc.id}
                type="button"
                onClick={() => {
                  setFcIdx(i);
                  setFcInput(fc.defaultInput);
                  setFcStep(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  fcIdx === i ? 'bg-emerald-600 text-white border-emerald-500' : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {isBi ? fc.titleAr : fc.titleEn}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="font-bold">{activeFc.inputLabel}:</label>
            <input
              type="number"
              value={fcInput}
              onChange={(e) => {
                setFcInput(Number(e.target.value));
                setFcStep(0);
              }}
              className="ltr-code w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
            />
            <button
              type="button"
              onClick={() => setFcPlaying((p) => !p)}
              className="btn-press inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
            >
              {fcPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {fcPlaying ? (isBi ? 'إيقاف' : 'Pause') : (isBi ? 'تشغيل تلقائي' : 'Auto-Play')}
            </button>
            <button
              type="button"
              disabled={fcStep <= 0}
              onClick={() => { setFcPlaying(false); setFcStep((s) => Math.max(0, s - 1)); }}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="ltr-math font-bold">Step {fcStep + 1} / {fcNodes.length}</span>
            <button
              type="button"
              disabled={fcStep >= fcNodes.length - 1}
              onClick={() => { setFcPlaying(false); setFcStep((s) => Math.min(fcNodes.length - 1, s + 1)); }}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-1 py-2">
            {fcNodes.map((n, i) => {
              const isActive = i === fcStep;
              const baseCls =
                n.shape === 'oval'
                  ? 'rounded-full px-8 py-2.5'
                  : n.shape === 'para'
                  ? 'skew-x-[-14deg] px-6 py-2.5 rounded-md'
                  : n.shape === 'diamond'
                  ? 'rounded-lg px-6 py-3 border-2 border-dashed rotate-0'
                  : 'rounded-md px-6 py-2.5';
              return (
                <React.Fragment key={i}>
                  <div
                    onClick={() => setFcStep(i)}
                    className={`cursor-pointer border-2 text-xs sm:text-sm font-bold ltr-code transition-all ${baseCls} ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 border-amber-300 scale-105 shadow-lg'
                        : i < fcStep
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-200'
                        : 'bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <span className={n.shape === 'para' ? 'inline-block skew-x-[14deg]' : ''}>{n.text}</span>
                  </div>
                  {i < fcNodes.length - 1 && <div className="w-0.5 h-5 bg-slate-400" />}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
