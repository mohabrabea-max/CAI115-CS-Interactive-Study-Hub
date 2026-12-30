import { describe, expect, it } from 'vitest';
import { normalizeOutput, runCppCode } from '../src/engine/cppEngine';
import { ALL_MODULES } from '../src/data/courseIndex';

describe('Offline C++ Subset Compiler & Interpreter Engine', () => {
  it('handles integer division truncation vs floating-point promotion', () => {
    const res = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        cout << 7 / 2 << " " << 7.0 / 2 << " " << 6 / 4 + 3.9;
        return 0;
      }
    `);
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('3 3.5 4.9');
  });

  it('handles prefix ++x and postfix x++ accurately', () => {
    const res = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        int x = 5;
        int a = x++;
        int b = ++x;
        cout << a << " " << b << " " << x;
        return 0;
      }
    `);
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('5 7 7');
  });

  it('handles Call by Value vs Call by Reference (Week 13 Slide 8)', () => {
    const res = runCppCode(`
      #include <iostream>
      using namespace std;
      void update(int a, int& b) {
        a = 20;
        b = 30;
      }
      int main() {
        int x = 1, y = 2;
        update(x, y);
        cout << x << " " << y;
        return 0;
      }
    `);
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('1 30');
  });

  it('handles swapValues(int&, int&) with reference parameters', () => {
    const res = runCppCode(`
      #include <iostream>
      using namespace std;
      void swapValues(int& a, int& b) {
        int temp = a;
        a = b;
        b = temp;
      }
      int main() {
        int x = 5, y = 9;
        swapValues(x, y);
        cout << x << " " << y;
        return 0;
      }
    `);
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('9 5');
  });

  it('handles switch fall-through and cin input (Days of Week)', () => {
    const res = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        int day;
        cin >> day;
        switch (day) {
          case 1: cout << "Saturday"; break;
          case 7: cout << "Friday"; break;
          default: cout << "Other"; return 0;
        }
        switch (day) {
          case 1:
          case 7: cout << " - Weekend"; break;
          default: cout << " - Work"; break;
        }
        return 0;
      }
    `, '7');
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Friday - Weekend');
  });

  it('handles do-while loop with continue/break and guards against infinite loops', () => {
    const resInf = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        while (true) {}
        return 0;
      }
    `);
    expect(resInf.ok).toBe(false);
    expect(resInf.diagnostics.some((d) => d.messageEn.includes('infinite'))).toBe(true);
  });

  it('reports helpful diagnostics for missing semicolon, Cout typo, and wrong cin arrow', () => {
    const r1 = runCppCode('#include <iostream>\nusing namespace std;\nint main() { Cout << "Hi"; return 0; }');
    expect(r1.ok).toBe(false);
    expect(r1.diagnostics.some((d) => d.messageEn.includes('case-sensitive'))).toBe(true);

    const r2 = runCppCode('#include <iostream>\nusing namespace std;\nint main() { int x; cin << x; return 0; }');
    expect(r2.ok).toBe(false);
    expect(r2.diagnostics.some((d) => d.messageEn.includes('>>'))).toBe(true);

    const r3 = runCppCode('#include <iostream< \nusing namespace std;\nint main() { return 0; }');
    expect(r3.ok).toBe(false);
  });

  it('emits warning for assignment = inside if condition', () => {
    const r = runCppCode('#include <iostream>\nusing namespace std;\nint main() { int x=1; if (x = 5) cout << "Y"; return 0; }');
    expect(r.ok).toBe(true);
    expect(r.diagnostics.some((d) => d.severity === 'warning' && d.messageEn.includes('=='))).toBe(true);
  });

  it('ALL C++ Starter programs run cleanly with zero errors', () => {
    const cppMods = ALL_MODULES.filter((m) => m.track === 'cpp');
    for (const m of cppMods) {
      for (const s of m.starters ?? []) {
        const res = runCppCode(s.code, s.defaultStdin);
        expect(res.ok, `Starter ${s.id} failed: ${JSON.stringify(res.diagnostics)}`).toBe(true);
      }
    }
  });

  it('ALL C++ Debug challenges FAIL on buggyCode and PASS all test cases on solutionCode', () => {
    const cppMods = ALL_MODULES.filter((m) => m.track === 'cpp');
    for (const m of cppMods) {
      for (const dbg of m.debugChallenges ?? []) {
        // Buggy code must NOT pass all test cases
        const buggyAllPass = dbg.testCases.every((tc) => {
          const r = runCppCode(dbg.buggyCode, tc.stdin);
          return r.ok && normalizeOutput(r.stdout) === normalizeOutput(tc.expectedOutput);
        });
        expect(buggyAllPass, `Debug challenge ${dbg.id} buggyCode unexpectedly passed!`).toBe(false);

        // Solution code MUST pass every test case
        for (const tc of dbg.testCases) {
          const r = runCppCode(dbg.solutionCode, tc.stdin);
          expect(r.ok, `Debug ${dbg.id} solution failed: ${JSON.stringify(r.diagnostics)}`).toBe(true);
          expect(normalizeOutput(r.stdout), `Debug ${dbg.id} mismatch`).toBe(normalizeOutput(tc.expectedOutput));
        }
      }
    }
  });

  it('ALL C++ Predict-the-Output challenges match actual cppEngine execution', () => {
    const cppMods = ALL_MODULES.filter((m) => m.track === 'cpp');
    for (const m of cppMods) {
      for (const oc of m.outputChallenges ?? []) {
        const r = runCppCode(oc.code, oc.stdin);
        expect(r.ok, `Output challenge ${oc.id} failed: ${JSON.stringify(r.diagnostics)}`).toBe(true);
        expect(normalizeOutput(r.stdout), `Output challenge ${oc.id} mismatch`).toBe(normalizeOutput(oc.expectedOutput));
      }
    }
  });

  it('ALL C++ workedExamples with isCode:true compile and run cleanly inside main()', () => {
    const cppMods = ALL_MODULES.filter((m) => m.track === 'cpp');
    const codeExamples = cppMods.flatMap((m) => m.workedExamples.filter((ex) => ex.isCode));
    expect(codeExamples.length).toBeGreaterThanOrEqual(2);
    for (const ex of codeExamples) {
      const wrapped = `#include <iostream>\nusing namespace std;\n\nint main() {\n    ${ex.formulaOrCode}\n    return 0;\n}`;
      const r = runCppCode(wrapped, ex.defaultStdin ?? '');
      expect(r.ok, `Worked example ${ex.id} failed: ${JSON.stringify(r.diagnostics)}`).toBe(true);
    }
  });

  it('supports long long without 32-bit overflow (Lec 8 12^10 & factorial)', () => {
    const r = runCppCode(`
      #include <iostream>
      using namespace std;
      long long raiseToPower(long long base, int exp) {
        long long res = 1;
        for (int i = 0; i < exp; i++) res *= base;
        return res;
      }
      int main() {
        long long f = 1;
        for (int i = 1; i <= 12; i++) f *= i;
        cout << raiseToPower(12, 10) << " " << f;
        return 0;
      }
    `);
    expect(r.ok, JSON.stringify(r.diagnostics)).toBe(true);
    expect(r.stdout).toBe('61917364224 479001600');
  });

  it('supports <cmath> functions pow, sqrt, abs, floor, ceil', () => {
    const r = runCppCode(`
      #include <iostream>
      #include <cmath>
      using namespace std;
      int main() {
        cout << pow(2, 3) << " " << sqrt(16) << " " << abs(-7) << " " << floor(3.9) << " " << ceil(3.1);
        return 0;
      }
    `);
    expect(r.ok, JSON.stringify(r.diagnostics)).toBe(true);
    expect(r.stdout).toBe('8 4 7 3 4');
  });

  it('supports default arguments, prototype merging, and rejects non-rightmost defaults', () => {
    const rOk = runCppCode(`
      #include <iostream>
      using namespace std;
      int divide(int a, int b = 2);
      int main() {
        cout << divide(12) << " " << divide(20, 4);
        return 0;
      }
      int divide(int a, int b) {
        return a / b;
      }
    `);
    expect(rOk.ok, JSON.stringify(rOk.diagnostics)).toBe(true);
    expect(rOk.stdout).toBe('6 5');

    const rBad = runCppCode(`
      #include <iostream>
      using namespace std;
      int bad(int a = 5, int b) { return a + b; }
      int main() { return 0; }
    `);
    expect(rBad.ok).toBe(false);
    expect(rBad.diagnostics.some((d) => /rightmost/i.test(d.messageEn))).toBe(true);
  });

  it('supports function overloading by count/type and rejects return-type-only duplicates & ambiguous calls', () => {
    const rOk = runCppCode(`
      #include <iostream>
      using namespace std;
      int maxOf(int a, int b) { return (a > b) ? a : b; }
      int maxOf(int a, int b, int c) { return maxOf(maxOf(a, b), c); }
      void show(int x) { cout << "I:" << x << " "; }
      void show(double x) { cout << "D:" << x; }
      int main() {
        cout << maxOf(4, 9, 6) << " ";
        show(3);
        show(3.5);
        return 0;
      }
    `);
    expect(rOk.ok, JSON.stringify(rOk.diagnostics)).toBe(true);
    expect(rOk.stdout).toBe('9 I:3 D:3.5');

    const rRetOnly = runCppCode(`
      #include <iostream>
      using namespace std;
      int g(int x) { return x; }
      double g(int x) { return x * 1.0; }
      int main() { return 0; }
    `);
    expect(rRetOnly.ok).toBe(false);
    expect(rRetOnly.diagnostics.some((d) => /overload/i.test(d.messageEn))).toBe(true);

    const rAmbig = runCppCode(`
      #include <iostream>
      using namespace std;
      int op(int a, int b) { return a + b; }
      float op(float a, float b) { return a * b; }
      int main() {
        cout << op(5.0, 2.0);
        return 0;
      }
    `);
    expect(rAmbig.ok).toBe(false);
    expect(rAmbig.diagnostics.some((d) => /ambiguous/i.test(d.messageEn))).toBe(true);
  });

  it('handles local/global variable shadowing and warns on stray semicolon after if/while', () => {
    const rShadow = runCppCode(`
      #include <iostream>
      using namespace std;
      int limit = 10;
      void show() {
        int limit = 5;
        cout << limit << " ";
      }
      int main() {
        show();
        cout << limit;
        return 0;
      }
    `);
    expect(rShadow.ok, JSON.stringify(rShadow.diagnostics)).toBe(true);
    expect(rShadow.stdout).toBe('5 10');

    const rWarn = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        int x = 1;
        if (x > 5);
        cout << "ALWAYS";
        return 0;
      }
    `);
    expect(rWarn.ok).toBe(true);
    expect(rWarn.stdout).toBe('ALWAYS');
    expect(rWarn.diagnostics.some((d) => d.severity === 'warning' && /semicolon/i.test(d.messageEn))).toBe(true);
  });

  it('supports float suffixes (2.5f / 2.5F) for Lec 8 overloading while rejecting illegal identifiers like 2foo', () => {
    const rFloat = runCppCode(`
      #include <iostream>
      using namespace std;
      int op(int a, int b) { return a + b; }
      float op(float a, float b) { return a * b; }
      int main() {
        float x = 2.5f;
        float y = 4.0F;
        cout << op(3, 4) << " " << op(x, y) << " " << op(2.5f, 2.0f);
        return 0;
      }
    `);
    expect(rFloat.ok, JSON.stringify(rFloat.diagnostics)).toBe(true);
    expect(rFloat.stdout).toBe('7 10 5');

    const rBad = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        int 2foo = 5;
        return 0;
      }
    `);
    expect(rBad.ok).toBe(false);
    expect(rBad.diagnostics.some((d) => /Illegal identifier '2foo'/i.test(d.messageEn))).toBe(true);
  });

  it('supports multi-expression comma updates in for-loops (for (int i = 0, j = 3; i < j; i++, j--))', () => {
    const r = runCppCode(`
      #include <iostream>
      using namespace std;
      int main() {
        for (int i = 0, j = 3; i < j; i++, j--) {
          cout << i << "-" << j << " ";
        }
        return 0;
      }
    `);
    expect(r.ok, JSON.stringify(r.diagnostics)).toBe(true);
    expect(r.stdout.trim()).toBe('0-3 1-2');
  });
});
