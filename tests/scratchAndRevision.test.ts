import { describe, expect, it } from 'vitest';
import { CPP_SCRATCH_CHALLENGES } from '../src/data/cppScratchChallenges';
import { REVISION_EXAM_STATS, REVISION_SHEET_SECTIONS } from '../src/data/revisionSheetExam';
import { gradeCppChallenge } from '../src/engine/cppGrader';
import {
  calculateGpaAndGrade,
  gradeFullRevisionExam,
  gradeRevisionSection,
  normalizeBinaryMathAnswer,
  normalizeConversionAnswer,
} from '../src/engine/revisionExamGrader';
import type { RevisionExamState } from '../src/types/course';
import { DEFAULT_REVISION_EXAM, parseImportedProgress } from '../src/utils/storage';

describe('Blank-IDE C++ Scratch Challenges & Smart Grader', () => {
  it('has 16 unique challenges and EVERY model solution compiles and passes 100% of its test cases & patterns', () => {
    expect(CPP_SCRATCH_CHALLENGES.length).toBe(16);
    const ids = new Set<string>();
    for (const ch of CPP_SCRATCH_CHALLENGES) {
      expect(ids.has(ch.id), `Duplicate scratch ID: ${ch.id}`).toBe(false);
      ids.add(ch.id);
      expect(ch.testCases.length).toBeGreaterThan(0);

      const report = gradeCppChallenge(ch.solutionCode, ch.testCases, ch.requirePatterns);
      expect(report.compiledOk, `${ch.id} failed to compile: ${JSON.stringify(report.diagnostics)}`).toBe(true);
      expect(report.missingPatterns, `${ch.id} missing required patterns`).toEqual([]);
      expect(report.passedCount, `${ch.id} failed test cases: ${JSON.stringify(report.cases.filter((c) => !c.passed))}`).toBe(
        ch.testCases.length
      );
      expect(report.passedAll, `${ch.id} did not pass all checks`).toBe(true);
    }
  });

  it('rejects empty code, syntax errors, wrong output, missing required constructs, and wrong swap order', () => {
    const swapChallenge = CPP_SCRATCH_CHALLENGES.find((c) => c.id === 'scr_swap_ref')!;

    // 1. Empty code
    const empty = gradeCppChallenge('   ', swapChallenge.testCases, swapChallenge.requirePatterns);
    expect(empty.emptyCode).toBe(true);
    expect(empty.passedAll).toBe(false);
    expect(empty.diagnostics.length).toBeGreaterThan(0);

    // 2. Syntax error (missing semicolon)
    const syntaxErr = gradeCppChallenge(
      `#include <iostream>\nusing namespace std;\nint main() { int x = 5\n cout << x; return 0; }`,
      swapChallenge.testCases,
      swapChallenge.requirePatterns
    );
    expect(syntaxErr.compiledOk).toBe(false);
    expect(syntaxErr.passedAll).toBe(false);
    expect(syntaxErr.diagnostics.some((d) => d.severity === 'error')).toBe(true);

    // 3. Unordered output (prints 3 9 instead of swapped 9 3)
    const wrongOrder = gradeCppChallenge(
      `#include <iostream>\nusing namespace std;\nvoid swapNums(int &a, int &b) {}\nint main() { int x, y; cin >> x >> y; swapNums(x, y); cout << x << " " << y; return 0; }`,
      swapChallenge.testCases,
      swapChallenge.requirePatterns
    );
    expect(wrongOrder.compiledOk).toBe(true);
    expect(wrongOrder.passedAll).toBe(false);

    // 4. Correct output WITHOUT Call by Reference (&) fails structural check (even if commented!)
    const noRef = gradeCppChallenge(
      `#include <iostream>\nusing namespace std;\n// int& fake comment\nint main() { int x, y; cin >> x >> y; cout << y << " " << x; return 0; }`,
      swapChallenge.testCases,
      swapChallenge.requirePatterns
    );
    expect(noRef.compiledOk).toBe(true);
    expect(noRef.missingPatterns.length).toBeGreaterThan(0);
    expect(noRef.passedAll).toBe(false);
  });
});

describe('Standalone CAI115 Revision Sheet Exam & 4.00 GPA Grader', () => {
  it('contains all 9 official sections with 124 items totaling 135 points and unique IDs', () => {
    expect(REVISION_SHEET_SECTIONS.length).toBe(9);
    expect(REVISION_EXAM_STATS.totalQuestions).toBe(124);
    expect(REVISION_EXAM_STATS.totalPoints).toBe(135);

    const seen = new Set<string>();
    for (const sec of REVISION_SHEET_SECTIONS) {
      for (const it of sec.items) {
        expect(seen.has(it.id), `Duplicate revision item ID: ${it.id}`).toBe(false);
        seen.add(it.id);
      }
    }
  });

  it('grades every single model answer across all 9 sections (including all 6 C++ programs) at 100% (A+ · GPA 4.00)', () => {
    const perfectState: RevisionExamState = {
      ...DEFAULT_REVISION_EXAM,
      textAnswers: {},
      choiceAnswers: {},
      gateAnswers: {},
      circuitAnswers: {},
      flowchartAnswers: {},
      codeAnswers: {},
      submittedSections: REVISION_SHEET_SECTIONS.map((s) => s.id),
      finalSubmitted: true,
    };

    for (const sec of REVISION_SHEET_SECTIONS) {
      for (const item of sec.items) {
        switch (item.kind) {
          case 'conversion':
          case 'complement':
          case 'binary-math':
          case 'output-trace':
            perfectState.textAnswers[item.id] = item.expected;
            break;
          case 'fill':
            perfectState.textAnswers[item.id] = item.modelAnswer;
            break;
          case 'mcq':
          case 'tf':
            perfectState.choiceAnswers[item.id] = item.correctIndex;
            break;
          case 'gate-id':
            perfectState.gateAnswers[item.id] = { name: item.expectedName, expr: item.expectedExpr };
            break;
          case 'circuit': {
            const table: Record<string, 0 | 1> = {};
            item.truthTable.forEach((row, rIdx) => {
              table[`${rIdx}_x1`] = row.x1;
              table[`${rIdx}_x2`] = row.x2;
              table[`${rIdx}_y`] = row.y;
            });
            perfectState.circuitAnswers[item.id] = {
              x1: item.expectedX1,
              x2: item.expectedX2,
              y: item.expectedY,
              table,
            };
            break;
          }
          case 'flowchart': {
            const symbols: Record<number, string> = {};
            item.stages.forEach((st, idx) => {
              symbols[idx] = st.expectedSymbol;
            });
            perfectState.flowchartAnswers[item.id] = {
              symbols,
              formulaIdx: item.correctFormulaIdx,
            };
            break;
          }
          case 'cpp-code':
            perfectState.codeAnswers[item.id] = item.solutionCode;
            break;
        }
      }
    }

    // Verify per-section grading first
    for (const sec of REVISION_SHEET_SECTIONS) {
      const sg = gradeRevisionSection(sec, perfectState);
      expect(sg.earned, `${sec.code} did not score full marks`).toBe(sg.max);
      expect(sg.percentage).toBe(100);
    }

    // Verify full exam report & GPA
    const full = gradeFullRevisionExam(REVISION_SHEET_SECTIONS, perfectState);
    expect(full.earned).toBe(135);
    expect(full.max).toBe(135);
    expect(full.percentage).toBe(100);
    expect(full.gpaResult.letter).toBe('A+');
    expect(full.gpaResult.gpa).toBe(4.0);
  });

  it('normalizes conversion & binary-math formats accurately while keeping complements bit-width strict', () => {
    expect(normalizeConversionAnswer('(101101)2', 2)).toBe('101101');
    expect(normalizeConversionAnswer('0b010101', 2)).toBe('10101');
    expect(normalizeConversionAnswer('0x00ff', 16)).toBe('FF');
    expect(normalizeConversionAnswer('.101', 2)).toBe('0.101');
    expect(normalizeConversionAnswer('6.750', 10)).toBe('6.75');

    expect(normalizeBinaryMathAnswer('11001.0')).toBe('11001');
    expect(normalizeBinaryMathAnswer('-0110')).toBe('-110');
    expect(normalizeBinaryMathAnswer('+0101')).toBe('101');

    // Complement strictness: b1b expects '01010' (5 bits); '1010' MUST fail!
    const secB = REVISION_SHEET_SECTIONS.find((s) => s.id === 'sec_b')!;
    const badState: RevisionExamState = {
      ...DEFAULT_REVISION_EXAM,
      textAnswers: { b1b: '1010' },
    };
    const goodState: RevisionExamState = {
      ...DEFAULT_REVISION_EXAM,
      textAnswers: { b1b: '01010' },
    };
    expect(gradeRevisionSection(secB, badState).items['b1b'].isCorrect).toBe(false);
    expect(gradeRevisionSection(secB, goodState).items['b1b'].isCorrect).toBe(true);
  });

  it('computes accurate Letter Grades and 4.00 GPA across all boundaries', () => {
    const cases: [number, string, number][] = [
      [100, 'A+', 4.0],
      [97, 'A+', 4.0],
      [93, 'A', 4.0],
      [89, 'A-', 3.7],
      [84, 'B+', 3.3],
      [80, 'B', 3.0],
      [76, 'B-', 2.7],
      [73, 'C+', 2.3],
      [70, 'C', 2.0],
      [67, 'C-', 1.7],
      [64, 'D+', 1.3],
      [60, 'D', 1.0],
      [59.9, 'F', 0.0],
      [0, 'F', 0.0],
    ];
    for (const [pct, letter, gpa] of cases) {
      const r = calculateGpaAndGrade(pct);
      expect(r.letter, `pct=${pct}`).toBe(letter);
      expect(r.gpa, `pct=${pct}`).toBe(gpa);
    }
  });

  it('hydrates legacy progress JSON backups cleanly without losing data', () => {
    const legacy = JSON.stringify({
      completedChapters: [1, 2],
      checkedItems: { a: true },
      quizScores: { 1: { best: 9, total: 10 } },
    });
    const parsed = parseImportedProgress(legacy);
    expect(parsed).not.toBeNull();
    expect(parsed!.completedChapters).toEqual([1, 2]);
    expect(parsed!.solvedScratchIds).toEqual([]);
    expect(parsed!.scratchDrafts).toEqual({});
    expect(parsed!.revisionExam.activeSectionId).toBe('sec_a');
    expect(parsed!.revisionExam.finalSubmitted).toBe(false);
  });
});
