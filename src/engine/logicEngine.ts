// Logic Gates, Boolean Expression Parser & Bitwise Engine (100% Offline)
// Grounded in CAI115 Lab 04 HTML, Tinkercad Assignment, Binary_Arithmetic_Operations.html, Revision Sheet Section E & Midterm 2.B

export type GateType = 'NOT' | 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export interface GateMeta {
  type: GateType;
  ic: string;
  expression: string;
  inputs: 1 | 2;
  ruleEn: string;
  ruleAr: string;
  truthTable: { a: number; b?: number; y: number }[];
}

export const LOGIC_GATES: GateMeta[] = [
  {
    type: 'NOT',
    ic: '7404',
    expression: "Y = A'",
    inputs: 1,
    ruleEn: 'Inverter: outputs the exact opposite of input A (0 → 1, 1 → 0).',
    ruleAr: 'بوابة العكس (Inverter): تعكس قيمة المدخل A (0 تصبح 1، و1 تصبح 0).',
    truthTable: [
      { a: 0, y: 1 },
      { a: 1, y: 0 },
    ],
  },
  {
    type: 'AND',
    ic: '7408',
    expression: 'Y = A · B',
    inputs: 2,
    ruleEn: 'Outputs 1 ONLY when ALL inputs are 1.',
    ruleAr: 'تُخرج 1 فقط عندما تكون كل المداخل 1.',
    truthTable: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 1 },
    ],
  },
  {
    type: 'OR',
    ic: '7432',
    expression: 'Y = A + B',
    inputs: 2,
    ruleEn: 'Outputs 1 when AT LEAST ONE input is 1.',
    ruleAr: 'تُخرج 1 عندما يكون مدخل واحد على الأقل 1.',
    truthTable: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 1 },
    ],
  },
  {
    type: 'NAND',
    ic: '7400 / 7401',
    expression: "Y = (A · B)'",
    inputs: 2,
    ruleEn: 'Opposite of AND: outputs 0 ONLY when ALL inputs are 1. (Lab 04 uses 7401, Tinkercad uses 74HC00.)',
    ruleAr: 'عكس بوابة AND: تُخرج 0 فقط عندما تكون كل المداخل 1. (في Tinkercad رقمها 74HC00 وفي Lab 04 رقمها 7401).',
    truthTable: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    type: 'NOR',
    ic: '7402',
    expression: "Y = (A + B)'",
    inputs: 2,
    ruleEn: 'Opposite of OR: outputs 1 ONLY when ALL inputs are 0.',
    ruleAr: 'عكس بوابة OR: تُخرج 1 فقط عندما تكون كل المداخل 0.',
    truthTable: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    type: 'XOR',
    ic: '7486',
    expression: 'Y = A ⊕ B',
    inputs: 2,
    ruleEn: 'Exclusive OR: outputs 1 when inputs are DIFFERENT (0≠1 or 1≠0).',
    ruleAr: 'أو الحصرية (XOR): تُخرج 1 عندما يكون المدخلان مختلفين فقط.',
    truthTable: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    type: 'XNOR',
    ic: '74266',
    expression: "Y = (A ⊕ B)'",
    inputs: 2,
    ruleEn: 'Equivalence gate: outputs 1 when inputs are EQUAL (0=0 or 1=1).',
    ruleAr: 'بوابة التساوي (XNOR): تُخرج 1 عندما يكون المدخلان متساويين فقط.',
    truthTable: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 1 },
    ],
  },
];

// ---------- Boolean Expression Parser ----------
// Supports: A..D, 0/1, postfix ' (prime), prefix ! / ~, AND (., ·, *, &, or implicit juxtaposition),
// XOR (^, ⊕), OR (+, |), parentheses ()
// Precedence: () > NOT (prefix & postfix) > AND > XOR > OR

type BoolToken =
  | { type: 'VAR'; value: string }
  | { type: 'CONST'; value: 0 | 1 }
  | { type: 'OP'; value: 'NOT_POST' | 'NOT_PRE' | 'AND' | 'OR' | 'XOR' }
  | { type: 'LP' }
  | { type: 'RP' };

function tokenizeBool(expr: string): { tokens: BoolToken[]; vars: string[]; error?: string } {
  const raw: BoolToken[] = [];
  const varSet = new Set<string>();
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '(') {
      raw.push({ type: 'LP' });
      i++;
    } else if (ch === ')') {
      raw.push({ type: 'RP' });
      i++;
    } else if (ch === "'" || ch === '′') {
      raw.push({ type: 'OP', value: 'NOT_POST' });
      i++;
    } else if (ch === '!' || ch === '~') {
      raw.push({ type: 'OP', value: 'NOT_PRE' });
      i++;
    } else if (ch === '.' || ch === '·' || ch === '*' || ch === '&') {
      raw.push({ type: 'OP', value: 'AND' });
      i++;
    } else if (ch === '+' || ch === '|') {
      raw.push({ type: 'OP', value: 'OR' });
      i++;
    } else if (ch === '^' || ch === '⊕') {
      raw.push({ type: 'OP', value: 'XOR' });
      i++;
    } else if (ch === '0' || ch === '1') {
      raw.push({ type: 'CONST', value: ch === '1' ? 1 : 0 });
      i++;
    } else if (/[A-Za-z]/.test(ch)) {
      const up = ch.toUpperCase();
      if (!'ABCD'.includes(up)) {
        return { tokens: [], vars: [], error: `Unsupported variable '${ch}'. Use A, B, C, or D.` };
      }
      varSet.add(up);
      raw.push({ type: 'VAR', value: up });
      i++;
    } else {
      return { tokens: [], vars: [], error: `Unexpected character '${ch}' in Boolean expression.` };
    }
  }

  // Insert implicit AND where appropriate: VAR/CONST/RP/NOT_POST followed by VAR/CONST/LP/NOT_PRE
  const tokens: BoolToken[] = [];
  for (let k = 0; k < raw.length; k++) {
    const cur = raw[k];
    if (k > 0) {
      const prev = raw[k - 1];
      const prevEndsAtom =
        prev.type === 'VAR' ||
        prev.type === 'CONST' ||
        prev.type === 'RP' ||
        (prev.type === 'OP' && prev.value === 'NOT_POST');
      const curStartsAtom =
        cur.type === 'VAR' ||
        cur.type === 'CONST' ||
        cur.type === 'LP' ||
        (cur.type === 'OP' && cur.value === 'NOT_PRE');
      if (prevEndsAtom && curStartsAtom) {
        tokens.push({ type: 'OP', value: 'AND' });
      }
    }
    tokens.push(cur);
  }
  const vars = Array.from(varSet).sort();
  return { tokens, vars };
}

type BoolNode =
  | { kind: 'var'; name: string }
  | { kind: 'const'; value: 0 | 1 }
  | { kind: 'not'; inner: BoolNode }
  | { kind: 'bin'; op: 'AND' | 'OR' | 'XOR'; left: BoolNode; right: BoolNode };

function parseBoolAST(tokens: BoolToken[]): { ast?: BoolNode; error?: string } {
  if (tokens.length === 0) return { error: 'Expression is empty.' };
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const parseOr = (): BoolNode => {
    let left = parseXor();
    while (peek()?.type === 'OP' && (peek() as { value: string }).value === 'OR') {
      consume();
      const right = parseXor();
      left = { kind: 'bin', op: 'OR', left, right };
    }
    return left;
  };

  const parseXor = (): BoolNode => {
    let left = parseAnd();
    while (peek()?.type === 'OP' && (peek() as { value: string }).value === 'XOR') {
      consume();
      const right = parseAnd();
      left = { kind: 'bin', op: 'XOR', left, right };
    }
    return left;
  };

  const parseAnd = (): BoolNode => {
    let left = parsePrefixNot();
    while (peek()?.type === 'OP' && (peek() as { value: string }).value === 'AND') {
      consume();
      const right = parsePrefixNot();
      left = { kind: 'bin', op: 'AND', left, right };
    }
    return left;
  };

  const parsePrefixNot = (): BoolNode => {
    if (peek()?.type === 'OP' && (peek() as { value: string }).value === 'NOT_PRE') {
      consume();
      return { kind: 'not', inner: parsePrefixNot() };
    }
    return parsePostfix();
  };

  const parsePostfix = (): BoolNode => {
    let node = parseAtom();
    while (peek()?.type === 'OP' && (peek() as { value: string }).value === 'NOT_POST') {
      consume();
      node = { kind: 'not', inner: node };
    }
    return node;
  };

  const parseAtom = (): BoolNode => {
    const t = peek();
    if (!t) throw new Error('Unexpected end of expression.');
    if (t.type === 'VAR') {
      consume();
      return { kind: 'var', name: t.value };
    }
    if (t.type === 'CONST') {
      consume();
      return { kind: 'const', value: t.value };
    }
    if (t.type === 'LP') {
      consume();
      const inner = parseOr();
      if (peek()?.type !== 'RP') throw new Error("Missing closing parenthesis ')'.");
      consume();
      return inner;
    }
    throw new Error('Invalid syntax near operator.');
  };

  try {
    const ast = parseOr();
    if (pos < tokens.length) {
      return { error: 'Unexpected extra tokens in expression.' };
    }
    return { ast };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

function evalNode(node: BoolNode, inputs: Record<string, number>): 0 | 1 {
  switch (node.kind) {
    case 'var':
      return inputs[node.name] ? 1 : 0;
    case 'const':
      return node.value;
    case 'not':
      return evalNode(node.inner, inputs) ? 0 : 1;
    case 'bin': {
      const l = evalNode(node.left, inputs);
      const r = evalNode(node.right, inputs);
      if (node.op === 'AND') return l && r ? 1 : 0;
      if (node.op === 'OR') return l || r ? 1 : 0;
      return l ^ r ? 1 : 0;
    }
  }
}

export function evaluateBooleanExpression(
  expr: string,
  inputs: Record<string, number>
): { valid: boolean; value: 0 | 1; variables: string[]; error?: string } {
  const tok = tokenizeBool(expr);
  if (tok.error) return { valid: false, value: 0, variables: [], error: tok.error };
  const parsed = parseBoolAST(tok.tokens);
  if (parsed.error || !parsed.ast) return { valid: false, value: 0, variables: tok.vars, error: parsed.error };
  return { valid: true, value: evalNode(parsed.ast, inputs), variables: tok.vars };
}

export interface TruthTableRow {
  inputs: Record<string, 0 | 1>;
  output: 0 | 1;
}

export function buildTruthTable(expr: string): {
  valid: boolean;
  variables: string[];
  rows: TruthTableRow[];
  error?: string;
} {
  const tok = tokenizeBool(expr);
  if (tok.error) return { valid: false, variables: [], rows: [], error: tok.error };
  const parsed = parseBoolAST(tok.tokens);
  if (parsed.error || !parsed.ast) return { valid: false, variables: tok.vars, rows: [], error: parsed.error };
  const vars = tok.vars.length > 0 ? tok.vars : ['A'];
  const count = 1 << vars.length;
  const rows: TruthTableRow[] = [];
  for (let mask = 0; mask < count; mask++) {
    const inputs: Record<string, 0 | 1> = {};
    for (let v = 0; v < vars.length; v++) {
      inputs[vars[v]] = ((mask >> (vars.length - 1 - v)) & 1) as 0 | 1;
    }
    rows.push({ inputs, output: evalNode(parsed.ast, inputs) });
  }
  return { valid: true, variables: vars, rows };
}

export interface CircuitPreset {
  id: string;
  labelEn: string;
  labelAr: string;
  expr: string;
  source: string;
}

export const OFFICIAL_CIRCUIT_PRESETS: CircuitPreset[] = [
  {
    id: 'tinkercad',
    labelEn: 'Tinkercad Assignment',
    labelAr: 'واجب Tinkercad',
    expr: "(A · B)' · (B + C)",
    source: 'Logic Circuit Simulation Assignment',
  },
  {
    id: 'rev-e2a',
    labelEn: 'Revision Sheet E.2(a)',
    labelAr: 'شيت المراجعة E.2(a)',
    expr: "(A + B) · (B · C)'",
    source: 'CAI115_Revision_Sheet.docx',
  },
  {
    id: 'rev-e2b',
    labelEn: 'Revision Sheet E.2(b)',
    labelAr: 'شيت المراجعة E.2(b)',
    expr: "(A ⊕ B) + C'",
    source: 'CAI115_Revision_Sheet.docx',
  },
  {
    id: 'rev-e2c',
    labelEn: 'Revision Sheet E.2(c)',
    labelAr: 'شيت المراجعة E.2(c)',
    expr: "((A · B) ⊕ C)'",
    source: 'CAI115_Revision_Sheet.docx',
  },
  {
    id: 'midterm-2b',
    labelEn: 'Midterm 2.B (Official)',
    labelAr: 'ميدتيرم سؤال 2.B',
    expr: "(A'B + B')' · (A + B)",
    source: 'Midterm Exam Fall 2026–2027',
  },
  {
    id: 'door-puzzle',
    labelEn: 'Door Lock Puzzle (Lec 3)',
    labelAr: 'لغز القفل (محاضرة 3)',
    expr: '(A · B) + C',
    source: 'Binary_Arithmetic_Operations.html',
  },
  {
    id: 'quiz2-a',
    labelEn: 'Quiz 2 Model A / Lab 04 Ex 3',
    labelAr: 'كويز 2 نموذج A / لاب 04',
    expr: "(A + B) · C'",
    source: 'Quiz 2 Model A',
  },
  {
    id: 'quiz2-b',
    labelEn: 'Quiz 2 Model B / Lab 04 Ex 6',
    labelAr: 'كويز 2 نموذج B / لاب 04',
    expr: "((A ⊕ B) + C)'",
    source: 'Quiz 2 Model B',
  },
  {
    id: 'quiz2-d',
    labelEn: 'Quiz 2 Model D · De Morgan',
    labelAr: 'كويز 2 نموذج D · دي مورجان',
    expr: "(A + B)' · C",
    source: 'Quiz 2 Model D',
  },
  {
    id: 'lab4-xor',
    labelEn: 'Lab 04 Ex 2 · XOR Equivalent',
    labelAr: 'لاب 04: مكافئ XOR',
    expr: "A · B' + A' · B",
    source: 'Lab 04 Slide',
  },
];

// ---------- 8-Bit Bitwise Engine ----------

export type BitwiseOp = '&' | '|' | '^' | '~';

export interface BitwiseResult {
  op: BitwiseOp;
  aDec: number;
  bDec: number;
  resDec: number;
  aBin: string;
  bBin: string;
  resBin: string;
  resHex: string;
}

export function evaluateBitwise8(a: number, b: number, op: BitwiseOp): BitwiseResult {
  const va = a & 0xff;
  const vb = b & 0xff;
  let r = 0;
  if (op === '&') r = va & vb;
  else if (op === '|') r = va | vb;
  else if (op === '^') r = va ^ vb;
  else r = (~va) & 0xff;
  return {
    op,
    aDec: va,
    bDec: vb,
    resDec: r,
    aBin: va.toString(2).padStart(8, '0'),
    bBin: vb.toString(2).padStart(8, '0'),
    resBin: r.toString(2).padStart(8, '0'),
    resHex: r.toString(16).toUpperCase().padStart(2, '0'),
  };
}
