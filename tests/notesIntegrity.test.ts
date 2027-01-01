import { describe, expect, it } from 'vitest';
import { ALL_MODULES, CPP_MODULES } from '../src/data/courseIndex';
import { normalizeOutput, runCppCode } from '../src/engine/cppEngine';

function stripBackticks(text: string): string {
  return text.replace(/`[^`]*`/g, '');
}

const BARE_CPP_BIDI_RE = /\b(cout\s*<<|cin\s*>>|cin\s*<<|cout\s*>>|break;|return\s+0;|case\s+\d+:|int\s*&)/;

describe('Visual PDF-Style Study Notes Integrity', () => {
  it('verifies all 13 modules have visual slide blocks, bilingual parity, and zero walls of text', () => {
    expect(ALL_MODULES).toHaveLength(13);

    for (const mod of ALL_MODULES) {
      expect(mod.sections.length, `Module ${mod.id} should have >= 3 sections`).toBeGreaterThanOrEqual(3);

      for (const sec of mod.sections) {
        const visualBlockCount =
          (sec.cardGrids?.length ?? 0) +
          (sec.comparisons?.length ?? 0) +
          (sec.flows?.length ?? 0) +
          (sec.hierarchy ? 1 : 0) +
          (sec.syntaxBoxes?.length ?? 0) +
          (sec.tables?.length ?? 0) +
          (sec.steps?.length ?? 0) +
          (sec.codeExamples?.length ?? 0);

        expect(visualBlockCount, `M${mod.id} §${sec.number} must include visual PDF-style blocks`).toBeGreaterThanOrEqual(1);

        // Paragraph bilingual parity + anti-wall-of-text guard
        expect(sec.paragraphsAr?.length ?? 0, `§${sec.number} paragraphsAr/En mismatch`).toBe(sec.paragraphsEn?.length ?? 0);
        for (const p of [...(sec.paragraphsEn ?? []), ...(sec.paragraphsAr ?? [])]) {
          expect(p.includes('\n•'), `§${sec.number} should not pack raw \\n• walls inside paragraphs`).toBe(false);
          expect(p.length, `§${sec.number} paragraph exceeds concise readability limit`).toBeLessThanOrEqual(340);
        }

        expect(sec.keyPointsAr.length, `§${sec.number} keyPointsAr/En mismatch`).toBe(sec.keyPointsEn.length);

        for (const g of sec.cardGrids ?? []) {
          expect(g.cards.length, `§${sec.number} cardGrid empty`).toBeGreaterThanOrEqual(1);
          for (const c of g.cards) {
            expect(c.bulletsAr?.length ?? 0, `§${sec.number} card bullets parity`).toBe(c.bulletsEn?.length ?? 0);
          }
        }

        for (const cmp of sec.comparisons ?? []) {
          expect(cmp.left.pointsAr.length, `§${sec.number} comparison left parity`).toBe(cmp.left.pointsEn.length);
          expect(cmp.right.pointsAr.length, `§${sec.number} comparison right parity`).toBe(cmp.right.pointsEn.length);
        }

        for (const fl of sec.flows ?? []) {
          expect(fl.nodes.length, `§${sec.number} flow must have >= 2 nodes`).toBeGreaterThanOrEqual(2);
        }

        if (sec.hierarchy) {
          expect(sec.hierarchy.levels.length, `§${sec.number} hierarchy must have >= 3 levels`).toBeGreaterThanOrEqual(3);
        }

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

  it('verifies zero un-backticked C++ operators or statements in Arabic visual study notes (RTL/Bidi safety)', () => {
    const violations: string[] = [];

    for (const mod of ALL_MODULES) {
      for (const sec of mod.sections) {
        const arabicTexts: [string, string][] = [
          [`M${mod.id} §${sec.number} titleAr`, sec.titleAr],
          [`M${mod.id} §${sec.number} summaryAr`, sec.summaryAr],
          ...(sec.paragraphsAr ?? []).map((p, i): [string, string] => [`M${mod.id} §${sec.number} paraAr[${i}]`, p]),
          ...sec.keyPointsAr.map((k, i): [string, string] => [`M${mod.id} §${sec.number} keyAr[${i}]`, k]),
        ];

        for (const [gIdx, g] of (sec.cardGrids ?? []).entries()) {
          if (g.titleAr) arabicTexts.push([`M${mod.id} §${sec.number} grid[${gIdx}].titleAr`, g.titleAr]);
          g.cards.forEach((c, cIdx) => {
            arabicTexts.push([`M${mod.id} §${sec.number} grid[${gIdx}].c[${cIdx}].titleAr`, c.titleAr]);
            if (c.bodyAr) arabicTexts.push([`M${mod.id} §${sec.number} grid[${gIdx}].c[${cIdx}].bodyAr`, c.bodyAr]);
            if (c.footerAr) arabicTexts.push([`M${mod.id} §${sec.number} grid[${gIdx}].c[${cIdx}].footerAr`, c.footerAr]);
            (c.bulletsAr ?? []).forEach((b, bIdx) =>
              arabicTexts.push([`M${mod.id} §${sec.number} grid[${gIdx}].c[${cIdx}].b[${bIdx}]`, b])
            );
          });
        }

        for (const [cmpIdx, cmp] of (sec.comparisons ?? []).entries()) {
          if (cmp.captionAr) arabicTexts.push([`M${mod.id} §${sec.number} cmp[${cmpIdx}].captionAr`, cmp.captionAr]);
          if (cmp.verdictAr) arabicTexts.push([`M${mod.id} §${sec.number} cmp[${cmpIdx}].verdictAr`, cmp.verdictAr]);
          for (const [sideName, side] of [
            ['left', cmp.left],
            ['right', cmp.right],
          ] as const) {
            arabicTexts.push([`M${mod.id} §${sec.number} cmp[${cmpIdx}].${sideName}.titleAr`, side.titleAr]);
            if (side.subtitleAr) arabicTexts.push([`M${mod.id} §${sec.number} cmp[${cmpIdx}].${sideName}.subAr`, side.subtitleAr]);
            side.pointsAr.forEach((pt, pIdx) =>
              arabicTexts.push([`M${mod.id} §${sec.number} cmp[${cmpIdx}].${sideName}.pt[${pIdx}]`, pt])
            );
          }
        }

        for (const [fIdx, fl] of (sec.flows ?? []).entries()) {
          if (fl.titleAr) arabicTexts.push([`M${mod.id} §${sec.number} flow[${fIdx}].titleAr`, fl.titleAr]);
          if (fl.footerNoteAr) arabicTexts.push([`M${mod.id} §${sec.number} flow[${fIdx}].footerAr`, fl.footerNoteAr]);
          fl.nodes.forEach((n, nIdx) => {
            arabicTexts.push([`M${mod.id} §${sec.number} flow[${fIdx}].n[${nIdx}].titleAr`, n.titleAr]);
            if (n.subAr) arabicTexts.push([`M${mod.id} §${sec.number} flow[${fIdx}].n[${nIdx}].subAr`, n.subAr]);
            if (n.edgeLabelAr) arabicTexts.push([`M${mod.id} §${sec.number} flow[${fIdx}].n[${nIdx}].edgeAr`, n.edgeLabelAr]);
          });
        }

        if (sec.hierarchy) {
          if (sec.hierarchy.titleAr) arabicTexts.push([`M${mod.id} §${sec.number} hier.titleAr`, sec.hierarchy.titleAr]);
          if (sec.hierarchy.captionAr) arabicTexts.push([`M${mod.id} §${sec.number} hier.captionAr`, sec.hierarchy.captionAr]);
          sec.hierarchy.levels.forEach((lvl, lIdx) => {
            arabicTexts.push([`M${mod.id} §${sec.number} hier.lvl[${lIdx}].titleAr`, lvl.titleAr]);
            arabicTexts.push([`M${mod.id} §${sec.number} hier.lvl[${lIdx}].detailAr`, lvl.detailAr]);
          });
        }

        for (const [sIdx, sb] of (sec.syntaxBoxes ?? []).entries()) {
          arabicTexts.push([`M${mod.id} §${sec.number} syntax[${sIdx}].labelAr`, sb.labelAr]);
          if (sb.noteAr) arabicTexts.push([`M${mod.id} §${sec.number} syntax[${sIdx}].noteAr`, sb.noteAr]);
        }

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
