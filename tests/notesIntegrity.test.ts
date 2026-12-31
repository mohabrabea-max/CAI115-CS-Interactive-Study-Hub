import { describe, expect, it } from 'vitest';
import { ALL_MODULES, CPP_MODULES } from '../src/data/courseIndex';
import { normalizeOutput, runCppCode } from '../src/engine/cppEngine';

function stripBackticks(text: string): string {
  return text.replace(/`[^`]*`/g, '');
}

const BARE_CPP_BIDI_RE = /\b(cout\s*<<|cin\s*>>|cin\s*<<|cout\s*>>|break;|return\s+0;|case\s+\d+:|int\s*&)/;

describe('Comprehensive Bilingual Study Notes Integrity', () => {
  it('verifies all 13 modules have rich, balanced bilingual sections and tables', () => {
    expect(ALL_MODULES).toHaveLength(13);

    for (const mod of ALL_MODULES) {
      expect(mod.sections.length, `Module ${mod.id} should have >= 3 sections`).toBeGreaterThanOrEqual(3);

      for (const sec of mod.sections) {
        expect(sec.paragraphsEn?.length ?? 0, `§${sec.number} missing paragraphsEn`).toBeGreaterThanOrEqual(1);
        expect(sec.paragraphsAr?.length ?? 0, `§${sec.number} paragraphsAr/En mismatch`).toBe(sec.paragraphsEn?.length);
        expect(sec.keyPointsAr.length, `§${sec.number} keyPointsAr/En mismatch`).toBe(sec.keyPointsEn.length);

        for (const tbl of sec.tables ?? []) {
          expect(tbl.headersAr.length, `§${sec.number} table header count mismatch`).toBe(tbl.headersEn.length);
          expect(tbl.rowsAr.length, `§${sec.number} table row count mismatch`).toBe(tbl.rowsEn.length);
          for (const row of tbl.rowsEn) {
            expect(row.length, `§${sec.number} rowsEn column count mismatch`).toBe(tbl.headersEn.length);
          }
          for (const row of tbl.rowsAr) {
            expect(row.length, `§${sec.number} rowsAr column count mismatch`).toBe(tbl.headersAr.length);
          }
        }
      }
    }
  });

  it('verifies zero un-backticked C++ operators or statements in Arabic study notes (RTL/Bidi safety)', () => {
    const violations: string[] = [];

    for (const mod of ALL_MODULES) {
      for (const sec of mod.sections) {
        const arabicTexts: [string, string][] = [
          [`M${mod.id} §${sec.number} titleAr`, sec.titleAr],
          [`M${mod.id} §${sec.number} summaryAr`, sec.summaryAr],
          ...(sec.paragraphsAr ?? []).map((p, i): [string, string] => [`M${mod.id} §${sec.number} paraAr[${i}]`, p]),
          ...sec.keyPointsAr.map((k, i): [string, string] => [`M${mod.id} §${sec.number} keyAr[${i}]`, k]),
        ];

        if (sec.analogy) {
          arabicTexts.push([`M${mod.id} §${sec.number} analogy.titleAr`, sec.analogy.titleAr]);
          arabicTexts.push([`M${mod.id} §${sec.number} analogy.textAr`, sec.analogy.textAr]);
        }
        for (const [sIdx, st] of (sec.steps ?? []).entries()) {
          arabicTexts.push([`M${mod.id} §${sec.number} step[${sIdx}].titleAr`, st.titleAr]);
          arabicTexts.push([`M${mod.id} §${sec.number} step[${sIdx}].detailAr`, st.detailAr]);
        }
        for (const [tIdx, tbl] of (sec.tables ?? []).entries()) {
          if (tbl.captionAr) arabicTexts.push([`M${mod.id} §${sec.number} tbl[${tIdx}].captionAr`, tbl.captionAr]);
          tbl.headersAr.forEach((h, hIdx) => arabicTexts.push([`M${mod.id} §${sec.number} tbl[${tIdx}].h[${hIdx}]`, h]));
          const monoSet = new Set(tbl.monoCols ?? []);
          tbl.rowsAr.forEach((row, rIdx) => {
            row.forEach((cell, cIdx) => {
              if (!monoSet.has(cIdx)) {
                arabicTexts.push([`M${mod.id} §${sec.number} tbl[${tIdx}].r[${rIdx}][${cIdx}]`, cell]);
              }
            });
          });
        }
        for (const [eIdx, ex] of (sec.codeExamples ?? []).entries()) {
          arabicTexts.push([`M${mod.id} §${sec.number} ex[${eIdx}].titleAr`, ex.titleAr]);
          if (ex.noteAr) arabicTexts.push([`M${mod.id} §${sec.number} ex[${eIdx}].noteAr`, ex.noteAr]);
        }
        if (sec.callout) {
          arabicTexts.push([`M${mod.id} §${sec.number} callout.labelAr`, sec.callout.labelAr]);
          arabicTexts.push([`M${mod.id} §${sec.number} callout.textAr`, sec.callout.textAr]);
        }

        for (const [label, text] of arabicTexts) {
          const stripped = stripBackticks(text);
          const match = stripped.match(BARE_CPP_BIDI_RE);
          if (match) {
            violations.push(`${label}: bare "${match[0]}" outside backticks`);
          }
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it('compiles and runs every runnable C++ Study Notes codeExample and matches sampleOutput', () => {
    let runnableCount = 0;

    for (const mod of CPP_MODULES) {
      for (const sec of mod.sections) {
        for (const ex of sec.codeExamples ?? []) {
          if (ex.runnable === false || !ex.code.includes('int main')) continue;
          runnableCount += 1;
          const res = runCppCode(ex.code, ex.stdin ?? '');
          expect(
            res.ok,
            `M${mod.id} §${sec.number} "${ex.titleEn}" failed: ${res.diagnostics.map((d) => d.messageEn).join('; ')}`
          ).toBe(true);
          if (ex.sampleOutput !== undefined) {
            expect(
              normalizeOutput(res.stdout),
              `M${mod.id} §${sec.number} "${ex.titleEn}" output mismatch`
            ).toBe(normalizeOutput(ex.sampleOutput));
          }
        }
      }
    }

    expect(runnableCount).toBeGreaterThanOrEqual(12);
  });
});
