import React from 'react';
import type { LangMode, RuleCard as RuleCardType } from '../types/course';
import { FormattedText } from './FormattedText';

interface Props {
  rule: RuleCardType;
  lang: LangMode;
}

export const RuleCard: React.FC<Props> = ({ rule, lang }) => {
  const isBi = lang === 'bilingual';
  return (
    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 card-hover">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {rule.titleEn}
          {isBi && (
            <span className="text-slate-500 dark:text-slate-400 font-normal inline-block ms-1" dir="rtl">
              · <FormattedText text={rule.titleAr} />
            </span>
          )}
        </span>
        <span className="ltr-math text-slate-500 shrink-0">§ {rule.sectionRef}</span>
      </div>

      <pre className="ltr-code text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 overflow-x-auto">
        {rule.syntax}
      </pre>

      <p className="text-xs text-slate-600 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
        <FormattedText text={isBi ? rule.summaryAr : rule.summaryEn} />
      </p>

      {rule.symbols.length > 0 && (
        <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400" dir={isBi ? 'rtl' : 'ltr'}>
            {isBi ? 'دلالة كل رمز في القاعدة (Symbol Legend):' : 'Symbol Legend:'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {rule.symbols.map((sym, i) => (
              <div
                key={`${rule.id}-s-${i}`}
                className="flex flex-wrap items-center gap-1.5 px-2 py-1 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-[11px]"
              >
                <span className="ltr-code font-extrabold text-cyan-700 dark:text-cyan-300 px-1.5 py-0.5 rounded bg-cyan-500/10">
                  {sym.symbol}
                </span>
                <span className="text-slate-700 dark:text-slate-300" dir={isBi ? 'rtl' : 'ltr'}>
                  {isBi ? sym.meaningAr : sym.meaningEn}
                </span>
                {sym.example && (
                  <span className="ltr-code text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    ({sym.example})
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
