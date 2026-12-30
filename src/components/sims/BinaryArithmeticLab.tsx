import React, { useMemo, useState } from 'react';
import {
  binaryAddDetailed,
  binarySubtractBorrowDetailed,
  binarySubtractOnesCompDetailed,
  binarySubtractTwosCompDetailed,
  encode8BitSigned,
} from '../../engine/numberSystems';
import type { LangMode } from '../../types/course';

interface Props {
  lang: LangMode;
}

export const BinaryArithmeticLab: React.FC<Props> = ({ lang }) => {
  const isBi = lang === 'bilingual';
  const [mode, setMode] = useState<'add' | 'borrow' | 'ones' | 'twos' | 'signed'>('twos');
  const [a, setA] = useState('1110');
  const [b, setB] = useState('1001');
  const [signedDec, setSignedDec] = useState(-45);

  const addRes = useMemo(() => (mode === 'add' ? binaryAddDetailed(a, b) : null), [mode, a, b]);
  const subRes = useMemo(() => {
    if (mode === 'borrow') return binarySubtractBorrowDetailed(a, b);
    if (mode === 'ones') return binarySubtractOnesCompDetailed(a, b);
    if (mode === 'twos') return binarySubtractTwosCompDetailed(a, b);
    return null;
  }, [mode, a, b]);
  const signedRes = useMemo(() => encode8BitSigned(signedDec), [signedDec]);

  const presets = [
    { label: '1110 − 1001 (A>B)', a: '1110', b: '1001' },
    { label: '0100 − 1010 (A<B)', a: '0100', b: '1010' },
    { label: '1111.01 − 1011.1 (Frac)', a: '1111.01', b: '1011.1' },
    { label: '10000 − 00011 (Domino)', a: '10000', b: '00011' },
  ];

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'add' as const, label: isBi ? 'الجمع الثنائي (+)' : 'Addition (+)' },
          { id: 'borrow' as const, label: isBi ? 'طرح بالاستلاف' : 'Borrow Sub' },
          { id: 'ones' as const, label: isBi ? "طرح بالمتمم الأول (1's)" : "1's Comp Sub" },
          { id: 'twos' as const, label: isBi ? "طرح بالمتمم الثاني (2's)" : "2's Comp Sub" },
          { id: 'signed' as const, label: isBi ? 'تمثيل 8-Bit سالب' : '8-Bit Signed' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMode(t.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              mode === t.id
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode !== 'signed' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setA(p.a);
                  setB(p.b);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-semibold ltr-code hover:border-indigo-500"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">Binary A</label>
              <input
                type="text"
                value={a}
                onChange={(e) => setA(e.target.value)}
                className="w-full ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Binary B</label>
              <input
                type="text"
                value={b}
                onChange={(e) => setB(e.target.value)}
                className="w-full ltr-code px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
              />
            </div>
          </div>

          {mode === 'add' && addRes && (
            addRes.valid ? (
              <div className="rounded-xl bg-slate-950 text-slate-100 p-4 ltr-code space-y-1 text-sm overflow-x-auto">
                <div className="text-amber-400">Carry:  {addRes.carries}</div>
                <div>  A:    {addRes.alignedA.padStart(addRes.sum.length, ' ')}  ({addRes.decA})</div>
                <div>+ B:    {addRes.alignedB.padStart(addRes.sum.length, ' ')}  ({addRes.decB})</div>
                <div className="border-t border-slate-700 pt-1 text-emerald-400 font-black">
                  Sum:    {addRes.sum}  ({addRes.decSum})
                </div>
              </div>
            ) : (
              <div className="text-xs text-rose-500 font-bold">{isBi ? addRes.errorAr : addRes.errorEn}</div>
            )
          )}

          {subRes && (
            subRes.valid ? (
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-950 text-slate-100 ltr-code space-y-1.5 text-sm overflow-x-auto">
                  <div>A = {subRes.alignedA} ({subRes.decA})</div>
                  <div>B = {subRes.alignedB} ({subRes.decB})</div>
                  {subRes.complementB && (
                    <div className="text-cyan-300">
                      {mode === 'ones' ? "1's(B)" : "2's(B)"} = {subRes.complementB}
                    </div>
                  )}
                  {subRes.rawAddResult && (
                    <div className="text-amber-300">
                      A + comp(B) = {subRes.carryOut ? '[Carry 1] ' : '[No Carry] '}{subRes.rawAddResult}
                    </div>
                  )}
                  <div className="border-t border-slate-700 pt-1.5 text-emerald-400 font-black text-base">
                    Result = {subRes.resultBits} (normalized: {subRes.resultNormalized} · decimal: {subRes.decDiff})
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm" dir={isBi ? 'rtl' : 'ltr'}>
                  {(isBi ? subRes.stepsAr : subRes.stepsEn).map((st, i) => (
                    <li key={i} className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/70">
                      {st}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="text-xs text-rose-500 font-bold">{isBi ? subRes.errorAr : subRes.errorEn}</div>
            )
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-bold">{isBi ? 'أدخل عددًا صحيحًا (-128 إلى +127):' : 'Enter integer (-128 to +127):'}</label>
            <input
              type="number"
              min={-128}
              max={127}
              value={signedDec}
              onChange={(e) => setSignedDec(Number(e.target.value))}
              className="ltr-code w-28 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-bold"
            />
            {[-45, -20, -12, -5, -128, 45].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSignedDec(v)}
                className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs ltr-code font-semibold"
              >
                {v}
              </button>
            ))}
          </div>

          {!signedRes.valid ? (
            <div className="text-xs text-rose-500 font-bold">{isBi ? signedRes.errorAr : signedRes.errorEn}</div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 ltr-code">
                <div className="p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <div className="text-[11px] text-slate-500 font-semibold">Sign-Magnitude</div>
                  <div className="text-base font-black text-amber-500 mt-1">{signedRes.signMagnitude}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                  <div className="text-[11px] text-slate-500 font-semibold">1&apos;s Complement</div>
                  <div className="text-base font-black text-cyan-500 mt-1">{signedRes.onesComplement}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10">
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-300 font-semibold">2&apos;s Complement (Modern CPUs!)</div>
                  <div className="text-base font-black text-emerald-600 dark:text-emerald-300 mt-1">{signedRes.twosComplement}</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/70 p-3 rounded-xl" dir={isBi ? 'rtl' : 'ltr'}>
                {isBi ? signedRes.noteAr : signedRes.noteEn}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
