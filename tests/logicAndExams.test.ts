import { describe, expect, it } from 'vitest';
import { buildTruthTable, evaluateBitwise8, evaluateBooleanExpression } from '../src/engine/logicEngine';
import { buildMockExam, filterMockExamPool, getQuestionFingerprint } from '../src/engine/examPool';
import { ALL_ESSAY_QUESTIONS, ALL_MODULES, ALL_QUIZ_QUESTIONS, QUESTION_BANK_STATS } from '../src/data/courseIndex';
import { NUMBER_SYSTEM_TRAPS } from '../src/data/csModules11to13';
import { generateDynamicQuestions } from '../src/engine/questionGenerator';
import { normalizeOutput, runCppCode } from '../src/engine/cppEngine';

describe('Logic Gates, Bitwise Ops & Exam Pool Integrity', () => {
  it('evaluates official Tinkercad Assignment circuit Y = (A·B)\'·(B+C) on all 8 rows', () => {
    const tt = buildTruthTable("(A · B)' · (B + C)");
    expect(tt.valid).toBe(true);
    expect(tt.rows.map((r) => r.output)).toEqual([0, 1, 1, 1, 0, 1, 0, 0]);
  });

  it('evaluates official Midterm 2.B circuit Y = (A\'B + B\')\' · (A + B) at A=1, B=1 → 1', () => {
    const r = evaluateBooleanExpression("(A'B + B')' · (A + B)", { A: 1, B: 1 });
    expect(r.valid).toBe(true);
    expect(r.value).toBe(1);
  });

  it("verifies Quiz 2 Model D De Morgan equivalence (A + B)' · C === A' · B' · C on all 8 rows", () => {
    const t1 = buildTruthTable("(A + B)' · C");
    const t2 = buildTruthTable("A' · B' · C");
    expect(t1.valid && t2.valid).toBe(true);
    expect(t1.rows.map((r) => r.output)).toEqual(t2.rows.map((r) => r.output));
    expect(t1.rows.map((r) => r.output)).toEqual([0, 1, 0, 0, 0, 0, 0, 0]);
  });

  it('evaluates bitwise &, |, ^, ~ correctly', () => {
    expect(evaluateBitwise8(0b11001010, 0b00001111, '&').resBin).toBe('00001010');
    expect(evaluateBitwise8(0b10101000, 0b00000001, '|').resBin).toBe('10101001');
    expect(evaluateBitwise8(0b10110011, 0b11110000, '^').resBin).toBe('01000011');
    expect(evaluateBitwise8(0b10100101, 0, '~').resBin).toBe('01011010');
  });

  it('STRICTLY excludes all official Midterm Exam questions from Midterm Review mock exam mode', () => {
    const allIds = ALL_MODULES.map((m) => m.id);
    const midtermPool = filterMockExamPool(ALL_QUIZ_QUESTIONS, 'midterm', allIds);
    const finalPool = filterMockExamPool(ALL_QUIZ_QUESTIONS, 'final', allIds);

    expect(QUESTION_BANK_STATS.midtermExcludedCount).toBeGreaterThan(0);
    expect(midtermPool.some((q) => q.sourceTag === 'midterm-exam' || q.excludeFromMidtermMock)).toBe(false);
    expect(finalPool.some((q) => q.sourceTag === 'midterm-exam')).toBe(true);
    expect(finalPool.length - midtermPool.length).toBe(QUESTION_BANK_STATS.midtermExcludedCount);
  });

  it('validates unique question IDs and valid option indices across static bank', () => {
    const seen = new Set<string>();
    for (const q of ALL_QUIZ_QUESTIONS) {
      expect(seen.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      seen.add(q.id);
      expect(q.optionsEn.length).toBe(q.optionsAr.length);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.optionsEn.length);
    }
  });

  it('generates valid randomized dynamic questions across tracks', () => {
    const qs = generateDynamicQuestions([4, 5, 6, 7, 11, 12, 13], 12);
    expect(qs.length).toBe(12);
    for (const q of qs) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.optionsEn.length);
      expect(q.sourceTag).toBe('dynamic');
    }
  });

  it('stress-tests 4-bit bitwise generator: ALL options are 4 unique valid 4-bit binary strings', () => {
    let bitwiseCount = 0;
    for (let trial = 0; trial < 25; trial++) {
      const qs = generateDynamicQuestions([13], 20);
      for (const q of qs) {
        if (/4-bit bitwise/i.test(q.questionEn)) {
          bitwiseCount++;
          expect(q.optionsEn.length).toBe(4);
          expect(new Set(q.optionsEn).size).toBe(4);
          for (const opt of q.optionsEn) {
            expect(opt, `Invalid 4-bit binary option '${opt}' in ${q.questionEn}`).toMatch(/^[01]{4}$/);
          }
        }
      }
    }
    expect(bitwiseCount).toBeGreaterThanOrEqual(100);
  });

  it('AUDIT: zero draft/thinking text or unresolved references anywhere in questions, essays, or traps', () => {
    const draftPatterns = [/\bwait:/i, /\bTODO\b/i, /\bFIXME\b/i, /1101\? NO!/];
    const unresolvedPatterns = [/سؤال الأسبوع/, /Official Midterm/i, /سؤال الميدتيرم الرسمي/];

    for (const q of ALL_QUIZ_QUESTIONS) {
      const allText = [q.questionEn, q.questionAr, q.explanationEn, q.explanationAr].join('\n');
      for (const re of draftPatterns) {
        expect(re.test(allText), `Draft text matched ${re} in quiz ${q.id}`).toBe(false);
      }
      const promptText = [q.questionEn, q.questionAr].join('\n');
      for (const re of unresolvedPatterns) {
        expect(re.test(promptText), `Unresolved reference matched ${re} in quiz ${q.id}`).toBe(false);
      }
    }

    for (const es of ALL_ESSAY_QUESTIONS) {
      const allText = [es.promptEn, es.promptAr, es.modelAnswerEn, es.modelAnswerAr].join('\n');
      for (const re of draftPatterns) {
        expect(re.test(allText), `Draft text matched ${re} in essay ${es.id}`).toBe(false);
      }
    }

    for (const t of NUMBER_SYSTEM_TRAPS) {
      const allText = [t.titleEn, t.titleAr, t.wrongExample, t.rightExample, t.whyEn, t.whyAr].join('\n');
      for (const re of draftPatterns) {
        expect(re.test(allText), `Draft text matched ${re} in trap ${t.id}`).toBe(false);
      }
    }
  });

  it('AUDIT: every code-dependent quiz question is self-contained with matching EN/AR or codeSnippet', () => {
    const codeTokens = [/update\(/, /cout\s*<</, /\bint\s+\w+\s*=/, /\bdouble\s+\w+\s*=/];
    for (const q of ALL_QUIZ_QUESTIONS) {
      const enHasCode = codeTokens.some((re) => re.test(q.questionEn));
      const arHasCode = codeTokens.some((re) => re.test(q.questionAr));
      if (!q.codeSnippet && (enHasCode || arHasCode)) {
        expect(enHasCode && arHasCode, `Non-self-contained question ${q.id}: EN=${enHasCode}, AR=${arHasCode}`).toBe(true);
      }
    }
  });

  it('AUDIT: every runnable static quiz codeSnippet compiles and matches its correct option', () => {
    const runnable = ALL_QUIZ_QUESTIONS.filter((q) => q.codeSnippet && q.codeSnippet.includes('int main('));
    expect(runnable.length).toBeGreaterThanOrEqual(10);
    for (const q of runnable) {
      const res = runCppCode(q.codeSnippet!);
      expect(res.ok, `Quiz ${q.id} failed to run: ${JSON.stringify(res.diagnostics)}`).toBe(true);
      expect(
        normalizeOutput(res.stdout),
        `Quiz ${q.id} stdout mismatch`
      ).toBe(normalizeOutput(q.optionsEn[q.correctIndex]));
    }
  });

  it('AUDIT: zero duplicate fingerprints across static ALL_QUIZ_QUESTIONS', () => {
    const seenFp = new Set<string>();
    for (const q of ALL_QUIZ_QUESTIONS) {
      const fp = getQuestionFingerprint(q);
      expect(seenFp.has(fp), `Duplicate static fingerprint for ${q.id}: ${fp}`).toBe(false);
      seenFp.add(fp);
    }
  });

  it('AUDIT: zero duplicate starter, debug, output, or essay IDs across ALL modules', () => {
    const checkUnique = (items: { id: string }[], label: string) => {
      const seen = new Set<string>();
      for (const it of items) {
        expect(seen.has(it.id), `Duplicate ${label} ID: ${it.id}`).toBe(false);
        seen.add(it.id);
      }
    };
    checkUnique(ALL_MODULES.flatMap((m) => m.starters ?? []), 'starter');
    checkUnique(ALL_MODULES.flatMap((m) => m.debugChallenges ?? []), 'debug');
    checkUnique(ALL_MODULES.flatMap((m) => m.outputChallenges ?? []), 'output');
    checkUnique(ALL_ESSAY_QUESTIONS, 'essay');
  });

  it('AUDIT: every essay modelCode compiles and runs cleanly in cppEngine', () => {
    const codeEssays = ALL_ESSAY_QUESTIONS.filter((e) => e.modelCode);
    expect(codeEssays.length).toBeGreaterThanOrEqual(8);
    const sampleInputs: Record<string, string> = {
      'es-13': '25',
      'es-14': '10 25 18',
      'es-15': '120',
      'es-16': '',
      'es-17': '50 10 5',
      'es-18': '3',
      'es-19': '5',
      'es-20': '121',
      'es-21': '',
      'es-24': '5 8',
      'es-27': '10 + 5 n',
    };
    for (const es of codeEssays) {
      const res = runCppCode(es.modelCode!, sampleInputs[es.id] ?? '');
      expect(res.ok, `Essay ${es.id} modelCode failed: ${JSON.stringify(res.diagnostics)}`).toBe(true);
    }
  });

  it('AUDIT: buildMockExam produces ZERO duplicates across all modes x 40 Qs x 5 trials', () => {
    const modeChapters: Record<'midterm' | 'cpp' | 'cs' | 'final', number[]> = {
      midterm: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13],
      cpp: [1, 2, 3, 4, 5, 6, 7],
      cs: [8, 9, 10, 11, 12, 13],
      final: ALL_MODULES.map((m) => m.id),
    };

    for (const mode of ['midterm', 'cpp', 'cs', 'final'] as const) {
      const chapterIds = modeChapters[mode];
      for (let trial = 0; trial < 5; trial++) {
        const exam = buildMockExam({
          allQuestions: ALL_QUIZ_QUESTIONS,
          mode,
          chapterIds,
          examLen: 40,
          mixDynamic: true,
          seenIds: [],
          generateDynamic: generateDynamicQuestions,
        });

        expect(exam.length, `${mode} trial ${trial} length`).toBe(40);

        const ids = new Set<string>();
        const fps = new Set<string>();
        for (const q of exam) {
          expect(ids.has(q.id), `${mode} trial ${trial} duplicate id: ${q.id}`).toBe(false);
          ids.add(q.id);
          const fp = getQuestionFingerprint(q);
          expect(fps.has(fp), `${mode} trial ${trial} duplicate fingerprint: ${fp}`).toBe(false);
          fps.add(fp);

          if (mode === 'midterm') {
            expect(q.sourceTag).not.toBe('midterm-exam');
            expect(q.excludeFromMidtermMock).not.toBe(true);
            expect([6, 7]).not.toContain(q.chapterId);
          }

          if (q.sourceTag === 'dynamic' && q.codeSnippet) {
            const res = runCppCode(q.codeSnippet);
            expect(res.ok, `Dynamic ${q.id} failed to run`).toBe(true);
            expect(normalizeOutput(res.stdout)).toBe(normalizeOutput(q.optionsEn[q.correctIndex]));
          }

          if (q.sourceTag === 'dynamic' && /Complement/i.test(q.questionEn)) {
            const expectedLen = /8-bit/i.test(q.questionEn) ? 8 : 5;
            for (const opt of q.optionsEn) {
              expect(opt.length, `Complement option length mismatch in ${q.id}: ${opt}`).toBe(expectedLen);
              expect(/^[01]+$/.test(opt), `Non-binary complement option in ${q.id}: ${opt}`).toBe(true);
            }
          }
        }
      }
    }
  });
});
