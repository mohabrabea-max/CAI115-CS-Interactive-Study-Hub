import React, { useState } from 'react';
import { ArrowLeft, Zap } from 'lucide-react';
import { LOGIC_GATES } from '../engine/logicEngine';
import type { LangMode } from '../types/course';

interface Props {
  lang: LangMode;
  onGoDashboard: () => void;
}

export const QuickRefView: React.FC<Props> = ({ lang, onGoDashboard }) => {
  const isBi = lang === 'bilingual';
  const [tab, setTab] = useState<'bases' | 'cpp' | 'logic'>('bases');

  return (
    <div className="space-y-5 pb-10">
      <div className="rounded-2xl border border-amber-500/30 bg-white dark:bg-slate-900/90 p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-amber-500 shrink-0" />
          <h1 className="text-xl sm:text-2xl font-extrabold" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi ? 'المرجع السريع ليلة الامتحان (Cheat Sheet)' : 'CAI115 Quick Reference Cheat Sheet'}
          </h1>
        </div>
        <button
          type="button"
          onClick={onGoDashboard}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          {isBi ? 'الرجوع للرئيسية' : 'Back to Dashboard'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'bases' as const, en: 'Number Systems & ASCII', ar: 'التحويلات و ASCII' },
          { id: 'cpp' as const, en: 'C++ Syntax & Precedence', ar: 'قواعد C++ والأولويات' },
          { id: 'logic' as const, en: 'Logic ICs & Flowcharts', ar: 'البوابات و Flowcharts' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            dir={isBi ? 'rtl' : 'ltr'}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border ${
              tab === t.id ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
            }`}
          >
            {isBi ? t.ar : t.en}
          </button>
        ))}
      </div>

      {tab === 'bases' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
            <h2 className="font-bold text-sm mb-3">0–15 Binary / Octal / Decimal / Hex Master Table</h2>
            <table className="w-full text-xs ltr-code border-collapse">
              <thead>
                <tr className="bg-slate-200 dark:bg-slate-800">
                  <th className="p-1.5 border border-slate-300 dark:border-slate-700">Dec</th>
                  <th className="p-1.5 border border-slate-300 dark:border-slate-700">Bin (4-bit)</th>
                  <th className="p-1.5 border border-slate-300 dark:border-slate-700">Oct</th>
                  <th className="p-1.5 border border-slate-300 dark:border-slate-700">Hex</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 16 }, (_, n) => (
                  <tr key={n} className="text-center odd:bg-slate-50 dark:odd:bg-slate-950/60">
                    <td className="p-1 border border-slate-200 dark:border-slate-800 font-bold">{n}</td>
                    <td className="p-1 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 font-bold">{n.toString(2).padStart(4, '0')}</td>
                    <td className="p-1 border border-slate-200 dark:border-slate-800">{n.toString(8)}</td>
                    <td className="p-1 border border-slate-200 dark:border-slate-800 text-violet-600 dark:text-violet-400 font-bold">{n.toString(16).toUpperCase()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-xs sm:text-sm space-y-1.5 ltr-code">
            <div><strong>Powers of 2:</strong> 2⁰=1 · 2¹=2 · 2²=4 · 2³=8 · 2⁴=16 · 2⁵=32 · 2⁶=64 · 2⁷=128 · 2⁸=256 · 2¹⁰=1024</div>
            <div><strong>ASCII Anchors:</strong> &apos;#&apos;=35 · &apos;&amp;&apos;=38 · &apos;0&apos;=48 · &apos;A&apos;=65 · &apos;a&apos;=97 (+32)</div>
            <div><strong>Carry Rule:</strong> 1&apos;s Comp Carry → ADD +1 back (to rightmost bit) · 2&apos;s Comp Carry → DISCARD!</div>
            <div><strong>BCD &amp; Float:</strong> BCD = 4 bits per decimal digit (0–9); if nibble &gt; 9 or carry, add 0110 (+6) · Float = m × 2^E (normalized 1.xxx × 2^exp)</div>
          </div>
        </div>
      )}

      {tab === 'cpp' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <h3 className="font-bold text-cyan-600 dark:text-cyan-400">Data Types &amp; Escapes</h3>
            <div className="ltr-code space-y-1">
              <div>int (4B) · long long (8B) · float (4B) · double (8B)</div>
              <div>char (1B, &apos;A&apos;) · bool (1B, 1/0) · string (&quot;hi&quot;)</div>
              <div>\n newline · \t tab · \&quot; quote · \\ backslash</div>
              <div>&lt;cmath&gt;: sqrt(x), pow(x, y), abs(x), floor(x), ceil(x)</div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
            <h3 className="font-bold text-violet-600 dark:text-violet-400">Operator Precedence (High → Low)</h3>
            <ol className="list-decimal list-inside ltr-code space-y-0.5">
              <li>( ) parentheses</li>
              <li>x++  x--  (postfix)</li>
              <li>++x  --x  !  unary -  (prefix / unary)</li>
              <li>*  /  %  (left-to-right)</li>
              <li>+  -  (left-to-right)</li>
              <li>&lt;  &lt;=  &gt;  &gt;=  (relational)</li>
              <li>==  !=  (equality)</li>
              <li>&amp;&amp;  (logical AND)</li>
              <li>||  (logical OR)</li>
              <li>?: (ternary) &amp; =  +=  -=  *=  /=  %=  (right-to-left)</li>
            </ol>
          </div>
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-1.5 md:col-span-2 ltr-code">
            <div><strong>6 Steps:</strong> Editor (.cpp) → Preprocessor (#) → Compiler (.obj) → Linker (.exe) → Loader (RAM) → Execution (CPU)</div>
            <div><strong>Call by Value:</strong> void f(int x) — COPY (original unchanged)</div>
            <div><strong>Call by Reference:</strong> void f(int&amp; x) — ALIAS (original updated!)</div>
            <div><strong>Defaults:</strong> rightmost only, once! (in prototype if present) · <strong>Overloading:</strong> diff param count/types (NOT return type alone!)</div>
            <div><strong>Safe C++:</strong> odd check num % 2 != 0 (handles -3) · avoid if (cond); &amp; i = i++;</div>
          </div>
        </div>
      )}

      {tab === 'logic' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LOGIC_GATES.map((g) => (
              <div key={g.type} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <strong className="text-emerald-600 dark:text-emerald-400">{g.type}</strong>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 ltr-code">IC {g.ic}</span>
                </div>
                <div className="ltr-code text-xs font-bold">{g.expression}</div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>{isBi ? g.ruleAr : g.ruleEn}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-xs sm:text-sm space-y-1.5">
            <h3 className="font-bold">Flowchart 5 Standard Symbols</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <li><strong>Oval:</strong> Start / End (Terminal)</li>
              <li><strong>Parallelogram:</strong> Input / Output (Read / Print)</li>
              <li><strong>Rectangle:</strong> Process (Calculation)</li>
              <li><strong>Diamond:</strong> Decision (ALWAYS 2 arrows: Yes / No)</li>
              <li><strong>Circle:</strong> Connector</li>
            </ul>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 ltr-code text-xs text-cyan-700 dark:text-cyan-300 space-y-1">
              <div><strong>De Morgan&apos;s Laws:</strong> (A + B)&apos; = A&apos; · B&apos; &nbsp;|&nbsp; (A · B)&apos; = A&apos; + B&apos;</div>
              <div><strong>Bitwise &amp; Shifts:</strong> &amp; (AND) · | (OR) · ^ (XOR) · ~ (NOT) · &lt;&lt; N (×2^N, fill 0 right) · &gt;&gt; N (÷2^N, fill 0 left) · Circular Shift (MSB wraps to LSB)</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
