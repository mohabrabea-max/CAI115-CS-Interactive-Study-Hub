// 100% Offline C++ Subset Compiler, Interpreter & Step-Tracer Engine
// Supports ALL CAI115 constructs: #include checks, using namespace std, int/double/float/char/bool/string,
// const, cout/cin/endl, escape sequences, integer division truncation, operator precedence,
// ++/-- (pre & post), compound assignments, if/else if/else, switch/case/default/break (with fall-through!),
// for/while/do-while, break/continue, functions (prototypes + definitions),
// Call by Value & Call by Reference (int&, double&, char&, bool&, string&),
// syntax/typo diagnostics, and step-by-step memory frame tracing.

export interface CppDiagnostic {
  line: number;
  severity: 'error' | 'warning';
  messageEn: string;
  messageAr: string;
}

export interface TraceVarSnapshot {
  name: string;
  type: CppType;
  value: string;
  isConst: boolean;
  isRef: boolean;
  refTarget?: string;
}

export interface TraceFrameSnapshot {
  funcName: string;
  vars: TraceVarSnapshot[];
}

export interface TraceStep {
  step: number;
  line: number;
  noteEn: string;
  noteAr: string;
  stdout: string;
  frames: TraceFrameSnapshot[];
}

export interface CppRunResult {
  ok: boolean;
  stdout: string;
  diagnostics: CppDiagnostic[];
  trace: TraceStep[];
  stepsExecuted: number;
  needsMoreInput?: boolean;
  exitCode?: number;
}

export type CppType = 'int' | 'long long' | 'double' | 'float' | 'char' | 'bool' | 'string' | 'void';

const MAX_STEPS = 5000;
const MAX_TRACE = 350;

export function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '');
}

// ---------- Tokens ----------
type TokType =
  | 'IDENT'
  | 'INT'
  | 'FLOAT'
  | 'STR'
  | 'CHAR'
  | 'OP'
  | 'PUNC'
  | 'EOF';

interface Token {
  type: TokType;
  val: string;
  line: number;
}

const KEYWORDS = new Set([
  'int', 'long', 'short', 'unsigned', 'signed', 'double', 'float', 'char', 'bool', 'string', 'void', 'const',
  'if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'return',
  'while', 'do', 'for', 'true', 'false', 'using', 'namespace', 'std',
]);

const TYPO_HINTS: Record<string, { en: string; ar: string }> = {
  Cout: { en: "C++ is case-sensitive! Did you mean 'cout' (lowercase)?", ar: "لغة C++ حساسة لحالة الأحرف! هل تقصد 'cout' بحروف صغيرة؟" },
  Cin: { en: "C++ is case-sensitive! Did you mean 'cin' (lowercase)?", ar: "لغة C++ حساسة لحالة الأحرف! هل تقصد 'cin' بحروف صغيرة؟" },
  Endl: { en: "C++ is case-sensitive! Did you mean 'endl' (lowercase)?", ar: "لغة C++ حساسة لحالة الأحرف! هل تقصد 'endl' بحروف صغيرة؟" },
  retrun: { en: "Typo: did you mean 'return'?", ar: "خطأ إملائي: هل تقصد 'return'؟" },
  retun: { en: "Typo: did you mean 'return'?", ar: "خطأ إملائي: هل تقصد 'return'؟" },
  mian: { en: "Typo: entry function must be named 'main'.", ar: "خطأ إملائي: دالة البداية يجب أن تُسمى 'main'." },
  swich: { en: "Typo: did you mean 'switch'?", ar: "خطأ إملائي: هل تقصد 'switch'؟" },
  elze: { en: "Typo: did you mean 'else'?", ar: "خطأ إملائي: هل تقصد 'else'؟" },
  stirng: { en: "Typo: did you mean 'string'?", ar: "خطأ إملائي: هل تقصد 'string'؟" },
  doubel: { en: "Typo: did you mean 'double'?", ar: "خطأ إملائي: هل تقصد 'double'؟" },
};

function isIntType(t: CppType): boolean {
  return t === 'int' || t === 'long long';
}

function isTypeName(s: string): s is CppType {
  return s === 'int' || s === 'double' || s === 'float' || s === 'char' || s === 'bool' || s === 'string' || s === 'void';
}

function isTypeModifierOrName(s: string): boolean {
  return isTypeName(s) || s === 'long' || s === 'short' || s === 'unsigned' || s === 'signed';
}

function unescapeChar(ch: string): string {
  switch (ch) {
    case 'n': return '\n';
    case 't': return '\t';
    case 'r': return '\r';
    case '\\': return '\\';
    case '"': return '"';
    case "'": return "'";
    case '0': return '\0';
    default: return ch;
  }
}

interface PreprocessResult {
  cleanedCode: string;
  headers: Set<string>;
  diagnostics: CppDiagnostic[];
}

function preprocessCode(source: string): PreprocessResult {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const headers = new Set<string>();
  const diagnostics: CppDiagnostic[] = [];
  const outLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const raw = lines[i];
    const trimmed = raw.trim();
    if (trimmed.startsWith('#')) {
      const incMatch = trimmed.match(/^#\s*include\s*<([^>]+)>/);
      const badInclude = trimmed.match(/^#\s*include\s*<([^>\n]*)<?$/);
      if (incMatch) {
        const hdr = incMatch[1].trim();
        if (hdr.includes('<')) {
          diagnostics.push({
            line: lineNum,
            severity: 'error',
            messageEn: `Malformed header '<${hdr}>'. Did you write '<' instead of '>'?`,
            messageAr: `خطأ في كتابة الهيدر '<${hdr}>'. هل كتبت '<' بدل '>'؟`,
          });
        } else {
          headers.add(hdr);
        }
      } else if (/^#\s*include\s*"([^"]+)"/.test(trimmed)) {
        const m = trimmed.match(/^#\s*include\s*"([^"]+)"/);
        if (m) headers.add(m[1]);
      } else if (/^#\s*incl/i.test(trimmed) && !/^#\s*include\b/.test(trimmed)) {
        diagnostics.push({
          line: lineNum,
          severity: 'error',
          messageEn: "Typo in preprocessor directive. Did you mean '#include <iostream>'?",
          messageAr: "خطأ إملائي في التوجيه. هل تقصد '#include <iostream>'؟",
        });
      } else if (badInclude || /^#\s*include\b/.test(trimmed)) {
        diagnostics.push({
          line: lineNum,
          severity: 'error',
          messageEn: "Malformed '#include' directive. Use '#include <iostream>'.",
          messageAr: "صيغة '#include' غير صحيحة. اكتبها هكذا: '#include <iostream>'.",
        });
      }
      outLines.push(''); // keep line numbering intact
    } else {
      outLines.push(raw);
    }
  }
  return { cleanedCode: outLines.join('\n'), headers, diagnostics };
}

function tokenize(code: string, diagnostics: CppDiagnostic[]): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  const n = code.length;

  const twoCharOps = new Set(['++', '--', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||', '<<', '>>', '::']);

  while (i < n) {
    const ch = code[i];
    if (ch === '\n') {
      line++;
      i++;
      continue;
    }
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      while (i < n && code[i] !== '\n') i++;
      continue;
    }
    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      const startLine = line;
      i += 2;
      let closed = false;
      while (i < n) {
        if (code[i] === '\n') line++;
        if (code[i] === '*' && code[i + 1] === '/') {
          i += 2;
          closed = true;
          break;
        }
        i++;
      }
      if (!closed) {
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: "Unterminated block comment '/*'. Add '*/' to close it.",
          messageAr: "تعليق متعدد الأسطر '/*' غير مغلق. أضف '*/' لإغلاقه.",
        });
      }
      continue;
    }
    // String literal
    if (ch === '"') {
      const startLine = line;
      i++;
      let s = '';
      let closed = false;
      while (i < n) {
        const c = code[i];
        if (c === '\n') {
          break;
        }
        if (c === '\\' && i + 1 < n) {
          s += unescapeChar(code[i + 1]);
          i += 2;
          continue;
        }
        if (c === '"') {
          i++;
          closed = true;
          break;
        }
        s += c;
        i++;
      }
      if (!closed) {
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: 'Unterminated string literal. Missing closing double quote (").',
          messageAr: 'نص غير مغلق. نسيت علامة التنصيص المزدوجة (").',
        });
      }
      tokens.push({ type: 'STR', val: s, line: startLine });
      continue;
    }
    // Char literal
    if (ch === "'") {
      const startLine = line;
      i++;
      let cVal = '';
      let closed = false;
      while (i < n && code[i] !== '\n') {
        if (code[i] === '\\' && i + 1 < n) {
          cVal += unescapeChar(code[i + 1]);
          i += 2;
          continue;
        }
        if (code[i] === "'") {
          i++;
          closed = true;
          break;
        }
        cVal += code[i++];
      }
      if (!closed) {
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: "Unterminated character literal. Missing closing single quote (').",
          messageAr: "حرف غير مغلق. نسيت علامة التنصيص المفردة (').",
        });
      } else if (cVal.length !== 1) {
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: `Invalid char literal '${cVal}'. A char holds exactly 1 character; use double quotes for strings.`,
          messageAr: `قيمة char غير صالحة '${cVal}'. النوع char يأخذ حرفًا واحدًا فقط؛ استخدم "" للنصوص.`,
        });
      }
      tokens.push({ type: 'CHAR', val: cVal[0] ?? '\0', line: startLine });
      continue;
    }
    // Numbers (including scientific notation 7.8E3)
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(code[i + 1] ?? ''))) {
      const startLine = line;
      let numStr = '';
      let isFloat = false;
      while (i < n && /[0-9]/.test(code[i])) numStr += code[i++];
      if (code[i] === '.' && /[0-9]/.test(code[i + 1] ?? '')) {
        isFloat = true;
        numStr += code[i++];
        while (i < n && /[0-9]/.test(code[i])) numStr += code[i++];
      }
      if ((code[i] === 'e' || code[i] === 'E') && /[0-9+-]/.test(code[i + 1] ?? '')) {
        isFloat = true;
        numStr += code[i++];
        if (code[i] === '+' || code[i] === '-') numStr += code[i++];
        while (i < n && /[0-9]/.test(code[i])) numStr += code[i++];
      }
      // Support C++ float literal suffix (e.g. 2.5f / 2.5F) when not part of a longer identifier
      let floatSuffix = '';
      if ((code[i] === 'f' || code[i] === 'F') && !/[A-Za-z0-9_]/.test(code[i + 1] ?? '')) {
        isFloat = true;
        floatSuffix = 'f';
        i++;
      } else if (!isFloat && (code[i] === 'l' || code[i] === 'L' || code[i] === 'u' || code[i] === 'U')) {
        // Support C++ integer literal suffixes (L, LL, U, UL, ULL) when standalone
        let j = i;
        while (j < n && /[lLuU]/.test(code[j])) j++;
        const suf = code.slice(i, j);
        if (/^(u|U|l|L|ll|LL|ul|UL|lu|LU|ull|ULL|llu|LLU)$/.test(suf) && !/[A-Za-z0-9_]/.test(code[j] ?? '')) {
          i = j;
        }
      }
      if (/[A-Za-z_]/.test(code[i] ?? '')) {
        let bad = numStr;
        while (i < n && /[A-Za-z0-9_]/.test(code[i])) bad += code[i++];
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: `Illegal identifier '${bad}': variable names cannot start with a digit.`,
          messageAr: `اسم متغير غير صالح '${bad}': لا يمكن أن يبدأ اسم المتغير برقم.`,
        });
        tokens.push({ type: 'IDENT', val: bad, line: startLine });
        continue;
      }
      tokens.push({ type: isFloat ? 'FLOAT' : 'INT', val: numStr + floatSuffix, line: startLine });
      continue;
    }
    // Identifiers & keywords
    if (/[A-Za-z_]/.test(ch)) {
      const startLine = line;
      let id = '';
      while (i < n && /[A-Za-z0-9_]/.test(code[i])) id += code[i++];
      if (TYPO_HINTS[id]) {
        diagnostics.push({
          line: startLine,
          severity: 'error',
          messageEn: TYPO_HINTS[id].en,
          messageAr: TYPO_HINTS[id].ar,
        });
      }
      tokens.push({ type: 'IDENT', val: id, line: startLine });
      continue;
    }
    // Two-char operators
    const pair = code.slice(i, i + 2);
    if (twoCharOps.has(pair)) {
      tokens.push({ type: 'OP', val: pair, line });
      i += 2;
      continue;
    }
    // Single-char ops & punctuation
    if ('+-*/%=<>!&|^~?:'.includes(ch)) {
      tokens.push({ type: 'OP', val: ch, line });
      i++;
      continue;
    }
    if ('(){}[];,.'.includes(ch)) {
      tokens.push({ type: 'PUNC', val: ch, line });
      i++;
      continue;
    }
    diagnostics.push({
      line,
      severity: 'error',
      messageEn: `Unexpected character '${ch}'.`,
      messageAr: `رمز غير متوقع '${ch}'.`,
    });
    i++;
  }

  tokens.push({ type: 'EOF', val: '', line });
  return tokens;
}

// ---------- AST Types ----------
type Expr =
  | { kind: 'lit'; vtype: CppType; value: number | string | boolean; line: number }
  | { kind: 'var'; name: string; line: number }
  | { kind: 'unary'; op: string; arg: Expr; line: number }
  | { kind: 'postfix'; op: '++' | '--'; arg: Expr; line: number }
  | { kind: 'bin'; op: string; left: Expr; right: Expr; line: number }
  | { kind: 'assign'; op: string; target: Expr; value: Expr; line: number }
  | { kind: 'ternary'; cond: Expr; thenE: Expr; elseE: Expr; line: number }
  | { kind: 'call'; name: string; args: Expr[]; line: number }
  | { kind: 'cast'; toType: CppType; arg: Expr; line: number }
  | { kind: 'seq'; exprs: Expr[]; line: number };

interface DeclItem {
  name: string;
  init?: Expr;
}

type Stmt =
  | { kind: 'block'; stmts: Stmt[]; line: number }
  | { kind: 'decl'; vtype: CppType; isConst: boolean; items: DeclItem[]; line: number }
  | { kind: 'expr'; expr: Expr; line: number }
  | { kind: 'cout'; items: (Expr | { endl: true })[]; line: number }
  | { kind: 'cin'; targets: Expr[]; line: number }
  | { kind: 'if'; cond: Expr; thenS: Stmt; elseS?: Stmt; line: number }
  | { kind: 'while'; cond: Expr; body: Stmt; line: number }
  | { kind: 'doWhile'; body: Stmt; cond: Expr; line: number }
  | { kind: 'for'; init?: Stmt; cond?: Expr; update?: Expr; body: Stmt; line: number }
  | { kind: 'switch'; expr: Expr; cases: { value: Expr | null; stmts: Stmt[]; line: number }[]; line: number }
  | { kind: 'break'; line: number }
  | { kind: 'continue'; line: number }
  | { kind: 'return'; expr?: Expr; line: number }
  | { kind: 'empty'; line: number };

interface ParamDecl {
  name: string;
  vtype: CppType;
  isRef: boolean;
  isConst: boolean;
  defaultVal?: Expr;
}

interface FuncDef {
  name: string;
  retType: CppType;
  params: ParamDecl[];
  body: Stmt;
  line: number;
}

interface FuncProto {
  name: string;
  retType: CppType;
  params: ParamDecl[];
  line: number;
}

interface ProgramAST {
  usesStdNamespace: boolean;
  usesCoutOrCin: boolean;
  usesStringType: boolean;
  hasCmathHeader: boolean;
  functions: Map<string, FuncDef[]>;
  globals: Stmt[];
}

// ---------- Parser ----------
class ParseError extends Error {
  line: number;
  messageAr: string;
  constructor(line: number, messageEn: string, messageAr: string) {
    super(messageEn);
    this.line = line;
    this.messageAr = messageAr;
  }
}

class Parser {
  private tokens: Token[];
  private pos = 0;
  public diagnostics: CppDiagnostic[];
  public usesStdNamespace = false;
  public usesCoutOrCin = false;
  public usesStringType = false;
  private loopDepth = 0;
  private switchDepth = 0;
  private inCoutStream = false;
  private hasCmathHeader = false;

  constructor(tokens: Token[], diagnostics: CppDiagnostic[], headers?: Set<string>) {
    this.tokens = tokens;
    this.diagnostics = diagnostics;
    this.hasCmathHeader = Boolean(headers && (headers.has('cmath') || headers.has('math.h')));
  }

  private isTypeStart(offset = 0): boolean {
    const t = this.peek(offset);
    if (t.type !== 'IDENT') return false;
    if (isTypeModifierOrName(t.val)) return true;
    if (t.val === 'std' && this.peek(offset + 1).val === '::' && isTypeName(this.peek(offset + 2).val)) {
      return true;
    }
    return false;
  }

  private parseType(): CppType {
    const first = this.peek();
    if (first.type === 'IDENT' && (first.val === 'unsigned' || first.val === 'signed')) {
      this.eat();
      const next = this.peek();
      if (next.type === 'IDENT' && next.val === 'long') {
        this.eat();
        if (this.peek().type === 'IDENT' && this.peek().val === 'long') {
          this.eat();
          if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
          return 'long long';
        }
        if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
        return 'int';
      }
      if (next.type === 'IDENT' && next.val === 'short') {
        this.eat();
        if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
        return 'int';
      }
      if (next.type === 'IDENT' && next.val === 'int') {
        this.eat();
        return 'int';
      }
      if (next.type === 'IDENT' && next.val === 'char') {
        this.eat();
        return 'char';
      }
      return 'int';
    }
    if (first.type === 'IDENT' && first.val === 'long') {
      this.eat();
      if (this.peek().type === 'IDENT' && this.peek().val === 'long') {
        this.eat();
        if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
        return 'long long';
      }
      if (this.peek().type === 'IDENT' && this.peek().val === 'double') {
        this.eat();
        return 'double';
      }
      if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
      return 'int';
    }
    if (first.type === 'IDENT' && first.val === 'short') {
      this.eat();
      if (this.peek().type === 'IDENT' && this.peek().val === 'int') this.eat();
      return 'int';
    }
    const vtype = this.eat().val as CppType;
    if (vtype === 'string') this.usesStringType = true;
    return vtype;
  }

  private paramsMatchSignature(a: ParamDecl[], b: ParamDecl[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i].vtype !== b[i].vtype || a[i].isRef !== b[i].isRef) return false;
    }
    return true;
  }

  private peek(offset = 0): Token {
    return this.tokens[this.pos + offset] ?? this.tokens[this.tokens.length - 1];
  }

  private prevLine(): number {
    return this.tokens[Math.max(0, this.pos - 1)]?.line ?? 1;
  }

  private eat(): Token {
    return this.tokens[this.pos++];
  }

  private match(type: TokType, val?: string): boolean {
    const t = this.peek();
    if (t.type === type && (val === undefined || t.val === val)) {
      this.pos++;
      return true;
    }
    return false;
  }

  private expect(type: TokType, val: string, enMsg?: string, arMsg?: string): Token {
    const t = this.peek();
    if (t.type === type && t.val === val) return this.eat();
    const errLine = val === ';' ? this.prevLine() : t.line;
    throw new ParseError(
      errLine,
      enMsg ?? `Expected '${val}' near '${t.val || 'end of file'}'.`,
      arMsg ?? `متوقع '${val}' بالقرب من '${t.val || 'نهاية الكود'}'.`
    );
  }

  // Consumes optional 'std::' prefix
  private eatStdPrefix(): boolean {
    if (this.peek().type === 'IDENT' && this.peek().val === 'std' && this.peek(1).type === 'OP' && this.peek(1).val === '::') {
      this.pos += 2;
      return true;
    }
    return false;
  }

  public parseProgram(): ProgramAST {
    const functions = new Map<string, FuncDef[]>();
    const prototypes = new Map<string, FuncProto[]>();
    const globals: Stmt[] = [];

    while (this.peek().type !== 'EOF') {
      const t = this.peek();
      if (t.type === 'IDENT' && t.val === 'using') {
        this.eat();
        this.expect('IDENT', 'namespace', "Expected 'namespace' after 'using'.", "متوقع 'namespace' بعد 'using'.");
        this.expect('IDENT', 'std', "Expected 'std' after 'using namespace'.", "متوقع 'std' بعد 'using namespace'.");
        this.expect('PUNC', ';', "Missing semicolon ';' after 'using namespace std'.", "نسيت الفاصلة المنقوطة ';' بعد 'using namespace std'.");
        this.usesStdNamespace = true;
        continue;
      }
      if (t.type === 'PUNC' && t.val === ';') {
        this.eat();
        continue;
      }

      // Check for const / type
      let isConst = false;
      if (t.type === 'IDENT' && t.val === 'const') {
        isConst = true;
        this.eat();
      }
      const typeTok = this.peek();
      const hadStd = this.eatStdPrefix();
      const afterStd = this.peek();
      if (afterStd.type === 'IDENT' && isTypeModifierOrName(afterStd.val)) {
        const vtype = this.parseType();
        const nameTok = this.peek();
        if (nameTok.type !== 'IDENT') {
          throw new ParseError(nameTok.line, `Expected identifier after type '${vtype}'.`, `متوقع اسم متغير أو دالة بعد النوع '${vtype}'.`);
        }
        const name = this.eat().val;
        if (this.peek().type === 'PUNC' && this.peek().val === '(') {
          // Function prototype or definition
          const params = this.parseParamList();
          if (this.match('PUNC', ';')) {
            const pList = prototypes.get(name) ?? [];
            pList.push({ name, retType: vtype, params, line: typeTok.line });
            prototypes.set(name, pList);
            continue;
          }
          if (this.peek().type === 'PUNC' && this.peek().val === '{') {
            // Merge / check matching prototype defaults (Lec 8 Slide 10)
            const pList = prototypes.get(name) ?? [];
            const matchingProto = pList.find((pr) => this.paramsMatchSignature(pr.params, params));
            if (matchingProto) {
              for (let i = 0; i < params.length; i++) {
                if (matchingProto.params[i].defaultVal && params[i].defaultVal) {
                  throw new ParseError(
                    typeTok.line,
                    `Default argument for parameter '${params[i].name}' in '${name}()' cannot be specified in both prototype and definition.`,
                    `لا يمكن تحديد القيمة الافتراضية للمعامل '${params[i].name}' في الـ prototype والتعريف معًا.`
                  );
                }
                if (matchingProto.params[i].defaultVal && !params[i].defaultVal) {
                  params[i].defaultVal = matchingProto.params[i].defaultVal;
                }
              }
            }
            const body = this.parseBlock();
            const overloads = functions.get(name) ?? [];
            const dup = overloads.find((fn) => this.paramsMatchSignature(fn.params, params));
            if (dup) {
              throw new ParseError(
                typeTok.line,
                `Duplicate function overload for '${name}()' — return type alone cannot distinguish overloads.`,
                `تكرار تعريف الدالة '${name}()' — نوع الإرجاع وحده لا يكفي للـ Overloading.`
              );
            }
            overloads.push({ name, retType: vtype, params, body, line: typeTok.line });
            functions.set(name, overloads);
            continue;
          }
          throw new ParseError(
            this.peek().line,
            `Expected '{' or ';' after function header '${name}(...)'. Did you misplace '(' or ')'?`,
            `متوقع '{' أو ';' بعد تعريف الدالة '${name}(...)'. راجع الأقواس!`
          );
        } else {
          // Global variable declaration
          const items: DeclItem[] = [];
          const init = this.match('OP', '=') ? this.parseExpr() : undefined;
          items.push({ name, init });
          while (this.match('PUNC', ',')) {
            const idTok = this.peek();
            if (idTok.type !== 'IDENT') throw new ParseError(idTok.line, 'Expected variable name after comma.', 'متوقع اسم متغير بعد الفاصلة.');
            const nm = this.eat().val;
            const iv = this.match('OP', '=') ? this.parseExpr() : undefined;
            items.push({ name: nm, init: iv });
          }
          this.expect('PUNC', ';', "Missing semicolon ';' at end of declaration.", "نسيت الفاصلة المنقوطة ';' في نهاية التعريف.");
          globals.push({ kind: 'decl', vtype, isConst, items, line: typeTok.line });
          continue;
        }
      }

      if (hadStd) {
        throw new ParseError(typeTok.line, "Unexpected 'std::' at top level.", "استخدام غير متوقع لـ 'std::'.");
      }
      throw new ParseError(
        t.line,
        `Unexpected token '${t.val}' at top level. Expected function or variable declaration.`,
        `رمز غير متوقع '${t.val}' خارج main().`
      );
    }

    return {
      usesStdNamespace: this.usesStdNamespace,
      usesCoutOrCin: this.usesCoutOrCin,
      usesStringType: this.usesStringType,
      hasCmathHeader: this.hasCmathHeader,
      functions,
      globals,
    };
  }

  private parseParamList(): ParamDecl[] {
    this.expect('PUNC', '(');
    const params: ParamDecl[] = [];
    let sawDefault = false;
    if (this.match('PUNC', ')')) return params;
    while (true) {
      let isConst = false;
      if (this.peek().type === 'IDENT' && this.peek().val === 'const') {
        isConst = true;
        this.eat();
      }
      this.eatStdPrefix();
      const tTok = this.peek();
      if (tTok.type !== 'IDENT' || !isTypeModifierOrName(tTok.val)) {
        throw new ParseError(tTok.line, `Expected parameter type, got '${tTok.val}'.`, `متوقع نوع للمعامل (Parameter) بدل '${tTok.val}'.`);
      }
      const vtype = this.parseType();
      const isRef = this.match('OP', '&');
      if (vtype === 'void' && !isRef && this.peek().type === 'PUNC' && this.peek().val === ')') {
        this.eat();
        return params;
      }
      const nTok = this.peek();
      const name = nTok.type === 'IDENT' ? this.eat().val : `_p${params.length}`;
      // Allow trailing & style (rare)
      const trailingRef = this.match('OP', '&');
      let defaultVal: Expr | undefined;
      if (this.match('OP', '=')) {
        defaultVal = this.parseExpr();
        sawDefault = true;
      } else if (sawDefault) {
        throw new ParseError(
          nTok.line,
          `Default arguments must be placed at the rightmost end of the parameter list (missing default for '${name}').`,
          `المعاملات الافتراضية يجب أن تكون في أقصى اليمين من قائمة المعاملات (ينقص قيمة افتراضية لـ '${name}').`
        );
      }
      params.push({ name, vtype, isRef: isRef || trailingRef, isConst, defaultVal });
      if (this.match('PUNC', ',')) continue;
      this.expect('PUNC', ')', "Expected ')' to close parameter list.", "متوقع ')' لإغلاق قائمة المعاملات.");
      break;
    }
    return params;
  }

  private parseBlock(): Stmt {
    const startTok = this.expect('PUNC', '{', "Expected '{' to open block.", "متوقع '{' لفتح البلوك.");
    const stmts: Stmt[] = [];
    while (this.peek().type !== 'EOF' && !(this.peek().type === 'PUNC' && this.peek().val === '}')) {
      stmts.push(this.parseStmt());
    }
    if (!this.match('PUNC', '}')) {
      throw new ParseError(startTok.line, "Unmatched '{' — missing closing brace '}'.", "قوس '{' غير مغلق — نسيت '}'.");
    }
    return { kind: 'block', stmts, line: startTok.line };
  }

  private parseStmt(): Stmt {
    const t = this.peek();
    if (t.type === 'PUNC' && t.val === '{') return this.parseBlock();
    if (t.type === 'PUNC' && t.val === ';') {
      this.eat();
      return { kind: 'empty', line: t.line };
    }

    // Declaration
    if (t.type === 'IDENT' && t.val === 'const') {
      return this.parseDeclStmt(true);
    }
    if (this.isTypeStart(0)) {
      return this.parseDeclStmt(false);
    }

    // cout / std::cout
    if (
      (t.type === 'IDENT' && t.val === 'cout') ||
      (t.type === 'IDENT' && t.val === 'std' && this.peek(1).val === '::' && this.peek(2).val === 'cout')
    ) {
      const hadStd = this.eatStdPrefix();
      if (!hadStd && !this.usesStdNamespace) {
        this.diagnostics.push({
          line: t.line,
          severity: 'error',
          messageEn: "Use 'using namespace std;' or 'std::cout'.",
          messageAr: "يجب كتابة 'using namespace std;' أو استخدام 'std::cout'.",
        });
      }
      this.usesCoutOrCin = true;
      const line = this.eat().line;
      const items: (Expr | { endl: true })[] = [];
      if (this.peek().type === 'OP' && this.peek().val === '>>') {
        throw new ParseError(
          this.peek().line,
          "Wrong operator with 'cout'! Use '<<' (insertion) for cout, not '>>'.",
          "علامة خاطئة مع 'cout'! استخدم '<<' للطباعة وليس '>>'."
        );
      }
      this.expect('OP', '<<', "Expected '<<' after 'cout'.", "متوقع '<<' بعد 'cout'.");
      while (true) {
        if (this.peek().type === 'OP' && this.peek().val === '>>') {
          throw new ParseError(
            this.peek().line,
            "Wrong operator with 'cout'! Use '<<', not '>>'.",
            "علامة خاطئة مع 'cout'! استخدم '<<' وليس '>>'."
          );
        }
        const saved = this.pos;
        const hs = this.eatStdPrefix();
        if (this.peek().type === 'IDENT' && this.peek().val === 'endl') {
          if (!hs && !this.usesStdNamespace) {
            this.diagnostics.push({
              line: this.peek().line,
              severity: 'error',
              messageEn: "Use 'using namespace std;' or 'std::endl'.",
              messageAr: "يجب كتابة 'using namespace std;' أو 'std::endl'.",
            });
          }
          this.eat();
          items.push({ endl: true });
        } else {
          this.pos = saved;
          const prevFlag = this.inCoutStream;
          this.inCoutStream = true;
          try {
            items.push(this.parseExpr());
          } finally {
            this.inCoutStream = prevFlag;
          }
        }
        if (this.match('OP', '<<')) continue;
        break;
      }
      this.expect('PUNC', ';', "Missing semicolon ';' at end of cout statement.", "نسيت الفاصلة المنقوطة ';' في نهاية جملة cout.");
      return { kind: 'cout', items, line };
    }

    // cin / std::cin
    if (
      (t.type === 'IDENT' && t.val === 'cin') ||
      (t.type === 'IDENT' && t.val === 'std' && this.peek(1).val === '::' && this.peek(2).val === 'cin')
    ) {
      const hadStd = this.eatStdPrefix();
      if (!hadStd && !this.usesStdNamespace) {
        this.diagnostics.push({
          line: t.line,
          severity: 'error',
          messageEn: "Use 'using namespace std;' or 'std::cin'.",
          messageAr: "يجب كتابة 'using namespace std;' أو استخدام 'std::cin'.",
        });
      }
      this.usesCoutOrCin = true;
      const line = this.eat().line;
      const targets: Expr[] = [];
      if (this.peek().type === 'OP' && this.peek().val === '<<') {
        throw new ParseError(
          this.peek().line,
          "Wrong operator with 'cin'! Use '>>' (extraction) for cin, not '<<'.",
          "علامة خاطئة مع 'cin'! استخدم '>>' للإدخال وليس '<<'."
        );
      }
      this.expect('OP', '>>', "Expected '>>' after 'cin'.", "متوقع '>>' بعد 'cin'.");
      while (true) {
        if (this.peek().type === 'OP' && this.peek().val === '<<') {
          throw new ParseError(
            this.peek().line,
            "Wrong operator with 'cin'! Use '>>', not '<<'.",
            "علامة خاطئة مع 'cin'! استخدم '>>' وليس '<<'."
          );
        }
        const idTok = this.peek();
        if (idTok.type !== 'IDENT') {
          throw new ParseError(idTok.line, "Expected a variable name after 'cin >>'.", "متوقع اسم متغير بعد 'cin >>'.");
        }
        targets.push({ kind: 'var', name: this.eat().val, line: idTok.line });
        if (this.match('OP', '>>')) continue;
        break;
      }
      this.expect('PUNC', ';', "Missing semicolon ';' at end of cin statement.", "نسيت الفاصلة المنقوطة ';' في نهاية جملة cin.");
      return { kind: 'cin', targets, line };
    }

    // if
    if (t.type === 'IDENT' && t.val === 'if') {
      const line = this.eat().line;
      this.expect('PUNC', '(', "Expected '(' after 'if'.", "متوقع '(' بعد 'if'.");
      const cond = this.parseExpr();
      if (cond.kind === 'assign' && cond.op === '=') {
        this.diagnostics.push({
          line: cond.line,
          severity: 'warning',
          messageEn: "Warning: assignment '=' inside if condition! Did you mean comparison '=='?",
          messageAr: "تحذير: استخدمت '=' (تعيين قيمة) داخل if! هل تقصد '==' (مقارنة)؟",
        });
      }
      this.expect('PUNC', ')', "Expected ')' after if condition.", "متوقع ')' بعد شرط if.");
      const thenS = this.parseStmt();
      if (thenS.kind === 'empty') {
        this.diagnostics.push({
          line: thenS.line,
          severity: 'warning',
          messageEn: "Warning: stray semicolon ';' right after if (...) creates an empty body! The next statement will ALWAYS run.",
          messageAr: "تحذير: وجود فاصلة منقوطة ';' مباشرة بعد شرط if يجعل جسم الشرط فارغًا، وسينفّذ السطر التالي دائمًا!",
        });
      }
      let elseS: Stmt | undefined;
      if (this.match('IDENT', 'else')) {
        elseS = this.parseStmt();
      }
      return { kind: 'if', cond, thenS, elseS, line };
    }

    // switch
    if (t.type === 'IDENT' && t.val === 'switch') {
      const line = this.eat().line;
      this.expect('PUNC', '(', "Expected '(' after 'switch'.", "متوقع '(' بعد 'switch'.");
      const expr = this.parseExpr();
      this.expect('PUNC', ')', "Expected ')' after switch expression.", "متوقع ')' بعد متغير switch.");
      this.expect('PUNC', '{', "Expected '{' to open switch body.", "متوقع '{' لفتح switch.");
      const cases: { value: Expr | null; stmts: Stmt[]; line: number }[] = [];
      this.switchDepth++;
      while (this.peek().type !== 'EOF' && !(this.peek().type === 'PUNC' && this.peek().val === '}')) {
        if (this.match('IDENT', 'case')) {
          const cLine = this.prevLine();
          const cVal = this.parseExpr();
          this.expect('OP', ':', "Expected ':' after case label.", "متوقع ':' بعد قيمة case.");
          const cStmts: Stmt[] = [];
          while (
            this.peek().type !== 'EOF' &&
            !(this.peek().type === 'PUNC' && this.peek().val === '}') &&
            !(this.peek().type === 'IDENT' && (this.peek().val === 'case' || this.peek().val === 'default'))
          ) {
            cStmts.push(this.parseStmt());
          }
          cases.push({ value: cVal, stmts: cStmts, line: cLine });
        } else if (this.match('IDENT', 'default')) {
          const dLine = this.prevLine();
          this.expect('OP', ':', "Expected ':' after 'default'.", "متوقع ':' بعد 'default'.");
          const dStmts: Stmt[] = [];
          while (
            this.peek().type !== 'EOF' &&
            !(this.peek().type === 'PUNC' && this.peek().val === '}') &&
            !(this.peek().type === 'IDENT' && (this.peek().val === 'case' || this.peek().val === 'default'))
          ) {
            dStmts.push(this.parseStmt());
          }
          cases.push({ value: null, stmts: dStmts, line: dLine });
        } else {
          throw new ParseError(this.peek().line, "Expected 'case' or 'default' inside switch block.", "متوقع 'case' أو 'default' داخل switch.");
        }
      }
      this.switchDepth--;
      this.expect('PUNC', '}', "Missing closing '}' for switch statement.", "نسيت '}' لإغلاق switch.");
      return { kind: 'switch', expr, cases, line };
    }

    // while
    if (t.type === 'IDENT' && t.val === 'while') {
      const line = this.eat().line;
      this.expect('PUNC', '(', "Expected '(' after 'while'.", "متوقع '(' بعد 'while'.");
      const cond = this.parseExpr();
      this.expect('PUNC', ')', "Expected ')' after while condition.", "متوقع ')' بعد شرط while.");
      this.loopDepth++;
      const body = this.parseStmt();
      this.loopDepth--;
      if (body.kind === 'empty') {
        this.diagnostics.push({
          line: body.line,
          severity: 'warning',
          messageEn: "Warning: stray semicolon ';' after while (...) creates an empty loop (often infinite!).",
          messageAr: "تحذير: وجود فاصلة منقوطة ';' بعد while ينشئ حلقة فارغة (غالبًا لا نهائية!).",
        });
      }
      return { kind: 'while', cond, body, line };
    }

    // do-while
    if (t.type === 'IDENT' && t.val === 'do') {
      const line = this.eat().line;
      this.loopDepth++;
      const body = this.parseStmt();
      this.loopDepth--;
      this.expect('IDENT', 'while', "Expected 'while' after 'do' block.", "متوقع 'while' بعد بلوك do.");
      this.expect('PUNC', '(', "Expected '(' after 'while'.", "متوقع '(' بعد 'while'.");
      const cond = this.parseExpr();
      this.expect('PUNC', ')', "Expected ')' after do-while condition.", "متوقع ')' بعد شرط do-while.");
      this.expect('PUNC', ';', "Missing semicolon ';' after do { ... } while (...).", "نسيت الفاصلة المنقوطة ';' بعد do { ... } while (...).");
      return { kind: 'doWhile', body, cond, line };
    }

    // for
    if (t.type === 'IDENT' && t.val === 'for') {
      const line = this.eat().line;
      this.expect('PUNC', '(', "Expected '(' after 'for'.", "متوقع '(' بعد 'for'.");
      let init: Stmt | undefined;
      if (this.match('PUNC', ';')) {
        init = undefined;
      } else if (
        this.isTypeStart(0) ||
        (this.peek().type === 'IDENT' && this.peek().val === 'const')
      ) {
        init = this.parseDeclStmt(this.peek().val === 'const');
      } else {
        const e = this.parseCommaExpr();
        this.expect('PUNC', ';', "Expected ';' after for-loop initializer.", "متوقع ';' بعد الجزء الأول في for.");
        init = { kind: 'expr', expr: e, line: e.line };
      }
      let cond: Expr | undefined;
      if (!this.match('PUNC', ';')) {
        cond = this.parseExpr();
        this.expect('PUNC', ';', "Expected ';' after for-loop condition.", "متوقع ';' بعد شرط for.");
      }
      let update: Expr | undefined;
      if (!this.match('PUNC', ')')) {
        update = this.parseCommaExpr();
        this.expect('PUNC', ')', "Expected ')' after for-loop header.", "متوقع ')' لإغلاق رأس حلقة for.");
      }
      this.loopDepth++;
      const body = this.parseStmt();
      this.loopDepth--;
      return { kind: 'for', init, cond, update, body, line };
    }

    // break
    if (t.type === 'IDENT' && t.val === 'break') {
      const line = this.eat().line;
      if (this.loopDepth === 0 && this.switchDepth === 0) {
        throw new ParseError(line, "'break' statement used outside a loop or switch.", "تم استخدام 'break' خارج حلقة تكرار أو switch.");
      }
      this.expect('PUNC', ';', "Missing semicolon ';' after 'break'.", "نسيت الفاصلة المنقوطة ';' بعد 'break'.");
      return { kind: 'break', line };
    }

    // continue
    if (t.type === 'IDENT' && t.val === 'continue') {
      const line = this.eat().line;
      if (this.loopDepth === 0) {
        throw new ParseError(line, "'continue' statement used outside a loop.", "تم استخدام 'continue' خارج حلقة تكرار.");
      }
      this.expect('PUNC', ';', "Missing semicolon ';' after 'continue'.", "نسيت الفاصلة المنقوطة ';' بعد 'continue'.");
      return { kind: 'continue', line };
    }

    // return
    if (t.type === 'IDENT' && t.val === 'return') {
      const line = this.eat().line;
      if (this.match('PUNC', ';')) return { kind: 'return', line };
      const expr = this.parseExpr();
      this.expect('PUNC', ';', "Missing semicolon ';' after return statement.", "نسيت الفاصلة المنقوطة ';' بعد return.");
      return { kind: 'return', expr, line };
    }

    // Expression statement
    const expr = this.parseExpr();
    this.expect('PUNC', ';', "Missing semicolon ';' at end of statement.", "نسيت الفاصلة المنقوطة ';' في نهاية الجملة.");
    return { kind: 'expr', expr, line: expr.line };
  }

  private parseDeclStmt(isConst: boolean): Stmt {
    const startLine = this.peek().line;
    if (isConst) this.eat();
    this.eatStdPrefix();
    const typeTok = this.peek();
    const vtype = this.parseType();
    if (vtype === 'void') {
      throw new ParseError(typeTok.line, "Cannot declare a variable of type 'void'.", "لا يمكن تعريف متغير من النوع 'void'.");
    }
    const items: DeclItem[] = [];
    while (true) {
      const nameTok = this.peek();
      if (nameTok.type !== 'IDENT' || (KEYWORDS.has(nameTok.val) && !TYPO_HINTS[nameTok.val])) {
        throw new ParseError(
          nameTok.line,
          `Invalid variable name '${nameTok.val}' (cannot be a C++ keyword or symbol).`,
          `اسم متغير غير صالح '${nameTok.val}' (لا يمكن استخدام كلمة محجوزة).`
        );
      }
      const name = this.eat().val;
      const init = this.match('OP', '=') ? this.parseExpr() : undefined;
      if (isConst && !init) {
        throw new ParseError(nameTok.line, `Constant '${name}' must be initialized when declared.`, `الثابت '${name}' يجب إعطاؤه قيمة ابتدائية عند تعريفه.`);
      }
      items.push({ name, init });
      if (this.match('PUNC', ',')) continue;
      break;
    }
    this.expect('PUNC', ';', "Missing semicolon ';' at end of variable declaration.", "نسيت الفاصلة المنقوطة ';' في نهاية تعريف المتغير.");
    return { kind: 'decl', vtype, isConst, items, line: startLine };
  }

  private parseCommaExpr(): Expr {
    const first = this.parseExpr();
    if (!this.match('PUNC', ',')) return first;
    const exprs: Expr[] = [first];
    do {
      exprs.push(this.parseExpr());
    } while (this.match('PUNC', ','));
    return { kind: 'seq', exprs, line: first.line };
  }

  private parseExpr(): Expr {
    return this.parseAssign();
  }

  private parseAssign(): Expr {
    const left = this.parseTernary();
    const t = this.peek();
    if (t.type === 'OP' && ['=', '+=', '-=', '*=', '/=', '%='].includes(t.val)) {
      const op = this.eat().val;
      const value = this.parseAssign();
      return { kind: 'assign', op, target: left, value, line: t.line };
    }
    return left;
  }

  private parseTernary(): Expr {
    let cond = this.parseLogOr();
    if (this.match('OP', '?')) {
      const line = this.prevLine();
      const thenE = this.parseExpr();
      this.expect('OP', ':', "Expected ':' in ternary operator 'cond ? a : b'.", "متوقع ':' في العامل الثلاثي.");
      const elseE = this.parseTernary();
      cond = { kind: 'ternary', cond, thenE, elseE, line };
    }
    return cond;
  }

  private parseLogOr(): Expr {
    let left = this.parseLogAnd();
    while (this.match('OP', '||')) {
      const line = this.prevLine();
      left = { kind: 'bin', op: '||', left, right: this.parseLogAnd(), line };
    }
    return left;
  }

  private parseLogAnd(): Expr {
    let left = this.parseBitOr();
    while (this.match('OP', '&&')) {
      const line = this.prevLine();
      left = { kind: 'bin', op: '&&', left, right: this.parseBitOr(), line };
    }
    return left;
  }

  private parseBitOr(): Expr {
    let left = this.parseBitXor();
    while (this.match('OP', '|')) {
      const line = this.prevLine();
      left = { kind: 'bin', op: '|', left, right: this.parseBitXor(), line };
    }
    return left;
  }

  private parseBitXor(): Expr {
    let left = this.parseBitAnd();
    while (this.match('OP', '^')) {
      const line = this.prevLine();
      left = { kind: 'bin', op: '^', left, right: this.parseBitAnd(), line };
    }
    return left;
  }

  private parseBitAnd(): Expr {
    let left = this.parseEquality();
    while (this.match('OP', '&')) {
      const line = this.prevLine();
      left = { kind: 'bin', op: '&', left, right: this.parseEquality(), line };
    }
    return left;
  }

  private parseEquality(): Expr {
    let left = this.parseRelational();
    while (this.peek().type === 'OP' && (this.peek().val === '==' || this.peek().val === '!=')) {
      const opTok = this.eat();
      left = { kind: 'bin', op: opTok.val, left, right: this.parseRelational(), line: opTok.line };
    }
    return left;
  }

  private parseRelational(): Expr {
    let left = this.parseShift();
    while (this.peek().type === 'OP' && ['<', '>', '<=', '>='].includes(this.peek().val)) {
      const opTok = this.eat();
      left = { kind: 'bin', op: opTok.val, left, right: this.parseShift(), line: opTok.line };
    }
    return left;
  }

  private parseShift(): Expr {
    let left = this.parseAdditive();
    while (
      !this.inCoutStream &&
      this.peek().type === 'OP' &&
      (this.peek().val === '<<' || this.peek().val === '>>')
    ) {
      const opTok = this.eat();
      left = { kind: 'bin', op: opTok.val, left, right: this.parseAdditive(), line: opTok.line };
    }
    return left;
  }

  private parseAdditive(): Expr {
    let left = this.parseMultiplicative();
    while (this.peek().type === 'OP' && (this.peek().val === '+' || this.peek().val === '-')) {
      const opTok = this.eat();
      left = { kind: 'bin', op: opTok.val, left, right: this.parseMultiplicative(), line: opTok.line };
    }
    return left;
  }

  private parseMultiplicative(): Expr {
    let left = this.parseUnary();
    while (this.peek().type === 'OP' && (this.peek().val === '*' || this.peek().val === '/' || this.peek().val === '%')) {
      const opTok = this.eat();
      left = { kind: 'bin', op: opTok.val, left, right: this.parseUnary(), line: opTok.line };
    }
    return left;
  }

  private parseUnary(): Expr {
    const t = this.peek();
    // C-style cast (int)x, (double)x, (long long)x
    if (t.type === 'PUNC' && t.val === '(' && this.isTypeStart(1)) {
      const saved = this.pos;
      this.eat();
      const toType = this.parseType();
      if (this.match('PUNC', ')')) {
        return { kind: 'cast', toType, arg: this.parseUnary(), line: t.line };
      }
      this.pos = saved;
    }
    if (t.type === 'OP' && ['+', '-', '!', '~', '++', '--'].includes(t.val)) {
      this.eat();
      return { kind: 'unary', op: t.val, arg: this.parseUnary(), line: t.line };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    while (this.peek().type === 'OP' && (this.peek().val === '++' || this.peek().val === '--')) {
      const opTok = this.eat();
      expr = { kind: 'postfix', op: opTok.val as '++' | '--', arg: expr, line: opTok.line };
    }
    return expr;
  }

  private parsePrimary(): Expr {
    const t = this.peek();
    if (t.type === 'INT') {
      this.eat();
      return { kind: 'lit', vtype: 'int', value: parseInt(t.val, 10), line: t.line };
    }
    if (t.type === 'FLOAT') {
      this.eat();
      const isSingle = t.val.endsWith('f') || t.val.endsWith('F');
      return { kind: 'lit', vtype: isSingle ? 'float' : 'double', value: parseFloat(t.val), line: t.line };
    }
    if (t.type === 'STR') {
      this.eat();
      return { kind: 'lit', vtype: 'string', value: t.val, line: t.line };
    }
    if (t.type === 'CHAR') {
      this.eat();
      return { kind: 'lit', vtype: 'char', value: t.val, line: t.line };
    }
    if (t.type === 'IDENT' && (t.val === 'true' || t.val === 'false')) {
      this.eat();
      return { kind: 'lit', vtype: 'bool', value: t.val === 'true', line: t.line };
    }
    if (t.type === 'PUNC' && t.val === '(') {
      this.eat();
      const prevFlag = this.inCoutStream;
      this.inCoutStream = false;
      let inner: Expr;
      try {
        inner = this.parseExpr();
      } finally {
        this.inCoutStream = prevFlag;
      }
      this.expect('PUNC', ')', "Unmatched '(' — missing closing ')'.", "قوس '(' غير مغلق — نسيت ')'.");
      return inner;
    }
    if (t.type === 'IDENT') {
      // Static_cast-like functional cast: double(x) / int(x)
      if (isTypeName(t.val) && this.peek(1).type === 'PUNC' && this.peek(1).val === '(') {
        const toType = this.eat().val as CppType;
        this.eat();
        const arg = this.parseExpr();
        this.expect('PUNC', ')');
        return { kind: 'cast', toType, arg, line: t.line };
      }
      const name = this.eat().val;
      if (this.match('PUNC', '(')) {
        const args: Expr[] = [];
        if (!this.match('PUNC', ')')) {
          while (true) {
            args.push(this.parseExpr());
            if (this.match('PUNC', ',')) continue;
            this.expect('PUNC', ')', "Expected ')' after function arguments.", "متوقع ')' لإغلاق معاملات الدالة.");
            break;
          }
        }
        return { kind: 'call', name, args, line: t.line };
      }
      return { kind: 'var', name, line: t.line };
    }
    throw new ParseError(
      t.line,
      `Unexpected '${t.val || 'end of file'}' in expression.`,
      `رمز غير متوقع '${t.val || 'نهاية الكود'}' في العملية الحسابية.`
    );
  }
}

// ---------- Runtime & Evaluator ----------
interface RuntimeValue {
  type: CppType;
  val: number | string | boolean;
}

interface VarCell {
  name: string;
  type: CppType;
  val: number | string | boolean;
  isConst: boolean;
  initialized: boolean;
  isRef: boolean;
  refTarget?: string;
}

interface Scope {
  vars: Map<string, VarCell>;
  parent?: Scope;
}

interface CallFrame {
  funcName: string;
  rootScope: Scope;
  currentScope: Scope;
}

class RuntimeErr extends Error {
  line: number;
  messageAr: string;
  needsMoreInput?: boolean;
  constructor(line: number, messageEn: string, messageAr: string, needsMoreInput = false) {
    super(messageEn);
    this.line = line;
    this.messageAr = messageAr;
    this.needsMoreInput = needsMoreInput;
  }
}

class ControlSignal {
  kind: 'break' | 'continue' | 'return';
  val?: RuntimeValue;
  constructor(kind: 'break' | 'continue' | 'return', val?: RuntimeValue) {
    this.kind = kind;
    this.val = val;
  }
}

function isFloatType(t: CppType): boolean {
  return t === 'double' || t === 'float';
}

function toNumeric(v: RuntimeValue): number {
  if (typeof v.val === 'number') return v.val;
  if (typeof v.val === 'boolean') return v.val ? 1 : 0;
  if (v.type === 'char' && typeof v.val === 'string') return v.val.charCodeAt(0) || 0;
  return Number(v.val) || 0;
}

function toBool(v: RuntimeValue): boolean {
  if (typeof v.val === 'boolean') return v.val;
  if (typeof v.val === 'number') return v.val !== 0;
  if (v.type === 'char' && typeof v.val === 'string') return (v.val.charCodeAt(0) || 0) !== 0;
  return v.val !== '';
}

function coerceValue(v: RuntimeValue, target: CppType): RuntimeValue {
  if (target === 'string') return { type: 'string', val: String(v.val) };
  if (target === 'bool') return { type: 'bool', val: toBool(v) };
  if (target === 'char') {
    if (v.type === 'char' && typeof v.val === 'string') return { type: 'char', val: v.val[0] ?? '\0' };
    const code = Math.trunc(toNumeric(v));
    return { type: 'char', val: String.fromCharCode(((code % 256) + 256) % 256) };
  }
  if (isIntType(target)) return { type: target, val: Math.trunc(toNumeric(v)) };
  if (isFloatType(target)) return { type: target, val: toNumeric(v) };
  return v;
}

function formatCppFloat(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Object.is(n, -0)) return '0';
  if (Number.isInteger(n) && Math.abs(n) < 1e6) return String(n);
  // Match C++ default cout precision (6 significant digits, strip trailing zeros)
  const prec = Number(n.toPrecision(6));
  return Object.is(prec, -0) ? '0' : String(prec);
}

function formatForCout(v: RuntimeValue): string {
  if (v.type === 'bool') return v.val ? '1' : '0';
  if (v.type === 'char') return String(v.val);
  if (v.type === 'string') return String(v.val);
  if (isIntType(v.type)) return String(Math.trunc(Number(v.val)));
  return formatCppFloat(Number(v.val));
}

function formatForWatch(c: VarCell): string {
  if (!c.initialized) return '<garbage>';
  if (c.type === 'char') return `'${String(c.val)}'`;
  if (c.type === 'string') return `"${String(c.val)}"`;
  if (c.type === 'bool') return c.val ? 'true' : 'false';
  if (isIntType(c.type)) return String(Math.trunc(Number(c.val)));
  return formatCppFloat(Number(c.val));
}

class Interpreter {
  private ast: ProgramAST;
  private tokens: string[];
  private tokIdx = 0;
  private stdout = '';
  private steps = 0;
  private trace: TraceStep[] = [];
  private globalScope: Scope = { vars: new Map() };
  private frames: CallFrame[] = [];
  public diagnostics: CppDiagnostic[];

  constructor(ast: ProgramAST, stdin: string, diagnostics: CppDiagnostic[]) {
    this.ast = ast;
    this.diagnostics = diagnostics;
    this.tokens = stdin.trim() === '' ? [] : stdin.trim().split(/\s+/);
  }

  private tick(line: number, noteEn: string, noteAr: string) {
    this.steps++;
    if (this.steps > MAX_STEPS) {
      throw new RuntimeErr(
        line,
        `Execution stopped after ${MAX_STEPS} steps (possible infinite loop).`,
        `توقف التنفيذ بعد ${MAX_STEPS} خطوة (احتمال وجود حلقة لا نهائية).`
      );
    }
    if (this.trace.length < MAX_TRACE) {
      const frameSnaps: TraceFrameSnapshot[] = this.frames.map((f) => {
        const collected: TraceVarSnapshot[] = [];
        const seen = new Set<string>();
        let sc: Scope | undefined = f.currentScope;
        while (sc && sc !== this.globalScope) {
          for (const [k, cell] of sc.vars.entries()) {
            if (!seen.has(k)) {
              seen.add(k);
              collected.push({
                name: k,
                type: cell.type,
                value: formatForWatch(cell),
                isConst: cell.isConst,
                isRef: cell.isRef,
                refTarget: cell.refTarget,
              });
            }
          }
          sc = sc.parent;
        }
        collected.reverse();
        return { funcName: f.funcName, vars: collected };
      });
      this.trace.push({
        step: this.trace.length + 1,
        line,
        noteEn,
        noteAr,
        stdout: this.stdout,
        frames: frameSnaps,
      });
    }
  }

  private currentScope(): Scope {
    return this.frames.length > 0 ? this.frames[this.frames.length - 1].currentScope : this.globalScope;
  }

  private setCurrentScope(sc: Scope) {
    if (this.frames.length > 0) this.frames[this.frames.length - 1].currentScope = sc;
  }

  private lookup(name: string, line: number): VarCell {
    let sc: Scope | undefined = this.currentScope();
    while (sc) {
      const found = sc.vars.get(name);
      if (found) return found;
      sc = sc.parent;
    }
    throw new RuntimeErr(
      line,
      `Undeclared variable '${name}'. Did you forget to declare it?`,
      `المتغير '${name}' غير معرّف. هل نسيت تعريفه (مثل int ${name};)؟`
    );
  }

  public run(): CppRunResult {
    // Execute global declarations
    for (const g of this.ast.globals) {
      this.execStmt(g);
    }
    const mainOverloads = this.ast.functions.get('main');
    const mainFn = mainOverloads?.[0];
    if (!mainFn) {
      this.diagnostics.push({
        line: 1,
        severity: 'error',
        messageEn: "Missing entry point 'int main()'.",
        messageAr: "دالة البداية 'int main()' غير موجودة.",
      });
      return { ok: false, stdout: '', diagnostics: this.diagnostics, trace: [], stepsExecuted: 0 };
    }
    const res = this.callFunction(mainFn, [], mainFn.line);
    return {
      ok: true,
      stdout: this.stdout,
      diagnostics: this.diagnostics,
      trace: this.trace,
      stepsExecuted: this.steps,
      exitCode: res ? Math.trunc(toNumeric(res)) : 0,
    };
  }

  private scoreArgConversion(argType: CppType, param: ParamDecl, isLvalue: boolean, argIsConst: boolean): number | null {
    if (param.isRef) {
      if (!isLvalue) return null;
      if (argIsConst && !param.isConst) return null;
      if (argType === param.vtype) return 0;
      if (isIntType(argType) && isIntType(param.vtype)) return 1;
      return null;
    }
    if (argType === param.vtype) return 0;
    if (argType === 'string' || param.vtype === 'string') return null;
    if (argType === 'void' || param.vtype === 'void') return null;
    if (isIntType(argType) && isIntType(param.vtype)) return 1;
    if ((argType === 'char' || argType === 'bool') && isIntType(param.vtype)) return 1;
    if (argType === 'float' && param.vtype === 'double') return 1; // float → double promotion
    if (argType === 'double' && param.vtype === 'float') return 2; // double → float narrowing conversion (same rank as int!)
    if ((isIntType(argType) || argType === 'char' || argType === 'bool') && isFloatType(param.vtype)) return 2;
    if (isFloatType(argType) && (isIntType(param.vtype) || param.vtype === 'char' || param.vtype === 'bool')) return 2;
    if (argType === 'char' && param.vtype === 'bool') return 2;
    if (isIntType(argType) && (param.vtype === 'char' || param.vtype === 'bool')) return 2;
    return null;
  }

  private resolveOverload(name: string, argExprs: Expr[], callLine: number): { fn: FuncDef; preEvaluatedArgs: (RuntimeValue | undefined)[] } {
    const overloads = this.ast.functions.get(name);
    if (!overloads || overloads.length === 0) {
      throw new RuntimeErr(callLine, `Unknown function '${name}()'.`, `الدالة '${name}()' غير معرّفة.`);
    }

    const argInfo = argExprs.map((ae) => {
      if (ae.kind === 'var') {
        const cell = this.lookup(ae.name, ae.line);
        if (!cell.initialized) {
          this.diagnostics.push({
            line: ae.line,
            severity: 'warning',
            messageEn: `Warning: variable '${ae.name}' is used before initialization (garbage value in real C++!).`,
            messageAr: `تحذير: المتغير '${ae.name}' استُخدم قبل إعطائه قيمة (في C++ الحقيقي يحتوي على garbage value!).`,
          });
        }
        return { isLvalue: true, isConst: cell.isConst, rv: { type: cell.type, val: cell.val } as RuntimeValue };
      }
      return { isLvalue: false, isConst: false, rv: this.evalExpr(ae) };
    });

    if (overloads.length === 1) {
      const fn = overloads[0];
      const minRequired = fn.params.filter((p) => !p.defaultVal).length;
      if (argExprs.length < minRequired || argExprs.length > fn.params.length) {
        throw new RuntimeErr(
          callLine,
          `Function '${fn.name}' expects ${minRequired === fn.params.length ? fn.params.length : `${minRequired}–${fn.params.length}`} argument(s), got ${argExprs.length}.`,
          `الدالة '${fn.name}' تتوقع ${minRequired === fn.params.length ? fn.params.length : `${minRequired}–${fn.params.length}`} معامل، لكنك أرسلت ${argExprs.length}.`
        );
      }
      return { fn, preEvaluatedArgs: argInfo.map((a) => a.rv) };
    }

    const scored: { fn: FuncDef; score: number }[] = [];
    for (const fn of overloads) {
      const minRequired = fn.params.filter((p) => !p.defaultVal).length;
      if (argExprs.length < minRequired || argExprs.length > fn.params.length) continue;
      let total = 0;
      let ok = true;
      for (let i = 0; i < argExprs.length; i++) {
        const s = this.scoreArgConversion(argInfo[i].rv.type, fn.params[i], argInfo[i].isLvalue, argInfo[i].isConst);
        if (s === null) {
          ok = false;
          break;
        }
        total += s;
      }
      if (ok) scored.push({ fn, score: total });
    }

    if (scored.length === 0) {
      throw new RuntimeErr(
        callLine,
        `No matching overloaded function '${name}()' for the given argument types/count.`,
        `لا توجد نسخة مطابقة من الدالة '${name}()' لعدد أو نوع المعاملات المُرسلة.`
      );
    }
    scored.sort((a, b) => a.score - b.score);
    if (scored.length > 1 && scored[0].score === scored[1].score) {
      throw new RuntimeErr(
        callLine,
        `Ambiguous call to overloaded function '${name}()' — multiple overloads match equally well.`,
        `استدعاء غامض للدالة '${name}()' — أكثر من نسخة تطابق المعاملات بنفس الدرجة.`
      );
    }
    return { fn: scored[0].fn, preEvaluatedArgs: argInfo.map((a) => a.rv) };
  }

  private evalExprInGlobal(e: Expr): RuntimeValue {
    const savedFrames = this.frames;
    this.frames = [];
    try {
      return this.evalExpr(e);
    } finally {
      this.frames = savedFrames;
    }
  }

  private callFunction(
    fn: FuncDef,
    argExprs: Expr[],
    callLine: number,
    preEvaluatedArgs?: (RuntimeValue | undefined)[]
  ): RuntimeValue | undefined {
    const minRequired = fn.params.filter((p) => !p.defaultVal).length;
    if (argExprs.length < minRequired || argExprs.length > fn.params.length) {
      throw new RuntimeErr(
        callLine,
        `Function '${fn.name}' expects ${minRequired === fn.params.length ? fn.params.length : `${minRequired}–${fn.params.length}`} argument(s), got ${argExprs.length}.`,
        `الدالة '${fn.name}' تتوقع ${minRequired === fn.params.length ? fn.params.length : `${minRequired}–${fn.params.length}`} معامل، لكنك أرسلت ${argExprs.length}.`
      );
    }
    const newScope: Scope = { vars: new Map(), parent: this.globalScope };
    const callerLabel = this.frames.length > 0 ? this.frames[this.frames.length - 1].funcName : 'global';

    for (let i = 0; i < fn.params.length; i++) {
      const p = fn.params[i];
      if (i >= argExprs.length) {
        const rv = coerceValue(this.evalExprInGlobal(p.defaultVal!), p.vtype);
        newScope.vars.set(p.name, {
          name: p.name,
          type: p.vtype,
          val: rv.val,
          isConst: p.isConst,
          initialized: true,
          isRef: false,
        });
        continue;
      }
      const ae = argExprs[i];
      if (p.isRef) {
        if (ae.kind !== 'var') {
          throw new RuntimeErr(
            callLine,
            `Reference parameter '${p.name}&' requires a variable (lvalue), not a literal or expression.`,
            `المعامل المرجعي '${p.name}&' يجب أن يأخذ متغيرًا حقيقيًا وليس رقمًا ثابتًا.`
          );
        }
        const originCell = this.lookup(ae.name, ae.line);
        if (originCell.isConst && !p.isConst) {
          throw new RuntimeErr(
            callLine,
            `Cannot bind non-const reference '${p.name}&' to const variable '${ae.name}'.`,
            `لا يمكن ربط مرجع غير ثابت بالمتغير الثابت '${ae.name}'.`
          );
        }
        // Share the EXACT VarCell object so writes mutate the caller!
        newScope.vars.set(p.name, {
          get name() { return p.name; },
          get type() { return originCell.type; },
          get val() { return originCell.val; },
          set val(v) { originCell.val = v; },
          get isConst() { return p.isConst; },
          get initialized() { return originCell.initialized; },
          set initialized(v) { originCell.initialized = v; },
          isRef: true,
          refTarget: `${callerLabel}.${ae.name}`,
        });
      } else {
        const rawRv = preEvaluatedArgs?.[i] ?? this.evalExpr(ae);
        const rv = coerceValue(rawRv, p.vtype);
        newScope.vars.set(p.name, {
          name: p.name,
          type: p.vtype,
          val: rv.val,
          isConst: p.isConst,
          initialized: true,
          isRef: false,
        });
      }
    }

    this.frames.push({ funcName: fn.name, rootScope: newScope, currentScope: newScope });
    this.tick(fn.line, `Enter ${fn.name}()`, `دخول الدالة ${fn.name}()`);
    let ret: RuntimeValue | undefined;
    try {
      this.execStmt(fn.body);
    } catch (sig) {
      if (sig instanceof ControlSignal && sig.kind === 'return') {
        ret = sig.val ? coerceValue(sig.val, fn.retType) : undefined;
      } else {
        this.frames.pop();
        throw sig;
      }
    }
    this.tick(fn.line, `Exit ${fn.name}()`, `خروج من الدالة ${fn.name}()`);
    this.frames.pop();
    return ret;
  }

  private execStmt(s: Stmt): void {
    switch (s.kind) {
      case 'empty':
        return;
      case 'block': {
        const prev = this.currentScope();
        const blockScope: Scope = { vars: new Map(), parent: prev };
        this.setCurrentScope(blockScope);
        try {
          for (const st of s.stmts) this.execStmt(st);
        } finally {
          this.setCurrentScope(prev);
        }
        return;
      }
      case 'decl': {
        const sc = this.currentScope();
        for (const item of s.items) {
          if (sc.vars.has(item.name)) {
            throw new RuntimeErr(
              s.line,
              `Variable '${item.name}' is already declared in this scope.`,
              `المتغير '${item.name}' معرّف مسبقًا في نفس النطاق.`
            );
          }
          if (item.init) {
            const rv = coerceValue(this.evalExpr(item.init), s.vtype);
            sc.vars.set(item.name, { name: item.name, type: s.vtype, val: rv.val, isConst: s.isConst, initialized: true, isRef: false });
            this.tick(s.line, `${item.name} = ${formatForCout(rv)}`, `تعيين ${item.name} = ${formatForCout(rv)}`);
          } else {
            const defVal = s.vtype === 'string' ? '' : s.vtype === 'char' ? '\0' : s.vtype === 'bool' ? false : 0;
            sc.vars.set(item.name, { name: item.name, type: s.vtype, val: defVal, isConst: s.isConst, initialized: false, isRef: false });
            this.tick(s.line, `Declare ${s.vtype} ${item.name}`, `تعريف المتغير ${s.vtype} ${item.name}`);
          }
        }
        return;
      }
      case 'expr': {
        this.evalExpr(s.expr);
        this.tick(s.line, `Execute line ${s.line}`, `تنفيذ السطر ${s.line}`);
        return;
      }
      case 'cout': {
        let chunk = '';
        for (const item of s.items) {
          if ('endl' in item) {
            chunk += '\n';
          } else {
            const rv = this.evalExpr(item);
            chunk += formatForCout(rv);
          }
        }
        this.stdout += chunk;
        this.tick(s.line, `cout printed: ${JSON.stringify(chunk)}`, `طباعة: ${JSON.stringify(chunk)}`);
        return;
      }
      case 'cin': {
        for (const tgt of s.targets) {
          if (tgt.kind !== 'var') continue;
          const cell = this.lookup(tgt.name, tgt.line);
          if (cell.isConst) {
            throw new RuntimeErr(tgt.line, `Cannot read into const variable '${tgt.name}'.`, `لا يمكن الإدخال داخل المتغير الثابت '${tgt.name}'.`);
          }
          if (this.tokIdx >= this.tokens.length) {
            throw new RuntimeErr(
              tgt.line,
              `Waiting for input for '${tgt.name}'. Please enter a value in the Input (cin) box.`,
              `البرنامج ينتظر قيمة للمتغير '${tgt.name}'. اكتب القيمة في خانة المدخلات (cin).`,
              true
            );
          }
          const raw = this.tokens[this.tokIdx++];
          if (isIntType(cell.type)) {
            const num = parseInt(raw, 10);
            if (Number.isNaN(num)) throw new RuntimeErr(tgt.line, `Invalid integer input '${raw}' for '${tgt.name}'.`, `قيمة غير صالحة '${raw}' للمتغير الصحيح '${tgt.name}'.`);
            cell.val = num;
          } else if (isFloatType(cell.type)) {
            const num = parseFloat(raw);
            if (Number.isNaN(num)) throw new RuntimeErr(tgt.line, `Invalid number input '${raw}' for '${tgt.name}'.`, `قيمة غير صالحة '${raw}' للمتغير العشري '${tgt.name}'.`);
            cell.val = num;
          } else if (cell.type === 'char') {
            cell.val = raw[0] ?? '\0';
          } else if (cell.type === 'bool') {
            cell.val = raw !== '0' && raw.toLowerCase() !== 'false';
          } else {
            cell.val = raw;
          }
          cell.initialized = true;
          this.tick(tgt.line, `cin >> ${tgt.name} (${formatForWatch(cell)})`, `قراءة ${tgt.name} = ${formatForWatch(cell)}`);
        }
        return;
      }
      case 'if': {
        const cond = toBool(this.evalExpr(s.cond));
        this.tick(s.line, `if condition → ${cond ? 'true' : 'false'}`, `فحص الشرط ← ${cond ? 'صحيح' : 'خطأ'}`);
        if (cond) this.execStmt(s.thenS);
        else if (s.elseS) this.execStmt(s.elseS);
        return;
      }
      case 'switch': {
        const swVal = this.evalExpr(s.expr);
        this.tick(s.line, `switch(${formatForCout(swVal)})`, `فحص switch(${formatForCout(swVal)})`);
        let startIdx = -1;
        let defaultIdx = -1;
        for (let i = 0; i < s.cases.length; i++) {
          const c = s.cases[i];
          if (c.value === null) {
            defaultIdx = i;
          } else {
            const cv = this.evalExpr(c.value);
            if (this.valuesEqual(swVal, cv)) {
              startIdx = i;
              break;
            }
          }
        }
        if (startIdx === -1) startIdx = defaultIdx;
        if (startIdx === -1) return;
        try {
          for (let i = startIdx; i < s.cases.length; i++) {
            for (const st of s.cases[i].stmts) this.execStmt(st);
          }
        } catch (sig) {
          if (sig instanceof ControlSignal && sig.kind === 'break') return;
          throw sig;
        }
        return;
      }
      case 'while': {
        while (true) {
          const c = toBool(this.evalExpr(s.cond));
          this.tick(s.line, `while condition → ${c ? 'true' : 'false'}`, `شرط while ← ${c ? 'صحيح' : 'خطأ'}`);
          if (!c) break;
          try {
            this.execStmt(s.body);
          } catch (sig) {
            if (sig instanceof ControlSignal && sig.kind === 'break') break;
            if (sig instanceof ControlSignal && sig.kind === 'continue') continue;
            throw sig;
          }
        }
        return;
      }
      case 'doWhile': {
        do {
          try {
            this.execStmt(s.body);
          } catch (sig) {
            if (sig instanceof ControlSignal && sig.kind === 'break') break;
            if (sig instanceof ControlSignal && sig.kind === 'continue') {
              // fall through to condition check
            } else {
              throw sig;
            }
          }
          const c = toBool(this.evalExpr(s.cond));
          this.tick(s.line, `do-while condition → ${c ? 'true' : 'false'}`, `شرط do-while ← ${c ? 'صحيح' : 'خطأ'}`);
          if (!c) break;
        } while (true);
        return;
      }
      case 'for': {
        const prev = this.currentScope();
        const forScope: Scope = { vars: new Map(), parent: prev };
        this.setCurrentScope(forScope);
        try {
          if (s.init) this.execStmt(s.init);
          while (true) {
            if (s.cond) {
              const c = toBool(this.evalExpr(s.cond));
              this.tick(s.line, `for condition → ${c ? 'true' : 'false'}`, `شرط for ← ${c ? 'صحيح' : 'خطأ'}`);
              if (!c) break;
            }
            try {
              this.execStmt(s.body);
            } catch (sig) {
              if (sig instanceof ControlSignal && sig.kind === 'break') break;
              if (sig instanceof ControlSignal && sig.kind === 'continue') {
                // run update below
              } else {
                throw sig;
              }
            }
            if (s.update) this.evalExpr(s.update);
          }
        } finally {
          this.setCurrentScope(prev);
        }
        return;
      }
      case 'break':
        throw new ControlSignal('break');
      case 'continue':
        throw new ControlSignal('continue');
      case 'return': {
        const val = s.expr ? this.evalExpr(s.expr) : undefined;
        this.tick(s.line, val ? `return ${formatForCout(val)}` : 'return', val ? `إرجاع ${formatForCout(val)}` : 'عودة return');
        throw new ControlSignal('return', val);
      }
    }
  }

  private valuesEqual(a: RuntimeValue, b: RuntimeValue): boolean {
    if (a.type === 'string' && b.type === 'string') return a.val === b.val;
    return toNumeric(a) === toNumeric(b);
  }

  private evalExpr(e: Expr): RuntimeValue {
    switch (e.kind) {
      case 'lit':
        return { type: e.vtype, val: e.value };
      case 'var': {
        const cell = this.lookup(e.name, e.line);
        if (!cell.initialized) {
          this.diagnostics.push({
            line: e.line,
            severity: 'warning',
            messageEn: `Warning: variable '${e.name}' is used before initialization (garbage value in real C++!).`,
            messageAr: `تحذير: المتغير '${e.name}' استُخدم قبل إعطائه قيمة (في C++ الحقيقي يحتوي على garbage value!).`,
          });
        }
        return { type: cell.type, val: cell.val };
      }
      case 'cast': {
        const v = this.evalExpr(e.arg);
        return coerceValue(v, e.toType);
      }
      case 'seq': {
        let last: RuntimeValue = { type: 'int', val: 0 };
        for (const sub of e.exprs) {
          last = this.evalExpr(sub);
        }
        return last;
      }
      case 'unary': {
        if (e.op === '++' || e.op === '--') {
          if (e.arg.kind !== 'var') throw new RuntimeErr(e.line, `Cannot apply '${e.op}' to a non-variable.`, `لا يمكن تطبيق '${e.op}' إلا على متغير.`);
          const cell = this.lookup(e.arg.name, e.arg.line);
          if (cell.isConst) throw new RuntimeErr(e.line, `Cannot modify const variable '${cell.name}'.`, `لا يمكن تعديل الثابت '${cell.name}'.`);
          const delta = e.op === '++' ? 1 : -1;
          const next = toNumeric({ type: cell.type, val: cell.val }) + delta;
          cell.val = isIntType(cell.type) ? Math.trunc(next) : cell.type === 'char' ? String.fromCharCode(((next % 256) + 256) % 256) : next;
          cell.initialized = true;
          return { type: cell.type, val: cell.val };
        }
        const v = this.evalExpr(e.arg);
        if (e.op === '-') {
          return { type: isFloatType(v.type) || v.type === 'long long' ? v.type : 'int', val: -toNumeric(v) };
        }
        if (e.op === '+') {
          return { type: isFloatType(v.type) || v.type === 'long long' ? v.type : 'int', val: +toNumeric(v) };
        }
        if (e.op === '!') {
          return { type: 'bool', val: !toBool(v) };
        }
        if (e.op === '~') {
          return { type: 'int', val: ~Math.trunc(toNumeric(v)) };
        }
        return v;
      }
      case 'postfix': {
        if (e.arg.kind !== 'var') throw new RuntimeErr(e.line, `Cannot apply '${e.op}' to a non-variable.`, `لا يمكن تطبيق '${e.op}' إلا على متغير.`);
        const cell = this.lookup(e.arg.name, e.arg.line);
        if (cell.isConst) throw new RuntimeErr(e.line, `Cannot modify const variable '${cell.name}'.`, `لا يمكن تعديل الثابت '${cell.name}'.`);
        const oldVal: RuntimeValue = { type: cell.type, val: cell.val };
        const delta = e.op === '++' ? 1 : -1;
        const next = toNumeric(oldVal) + delta;
        cell.val = isIntType(cell.type) ? Math.trunc(next) : cell.type === 'char' ? String.fromCharCode(((next % 256) + 256) % 256) : next;
        cell.initialized = true;
        return oldVal; // Postfix returns OLD value!
      }
      case 'assign': {
        if (e.target.kind !== 'var') throw new RuntimeErr(e.line, 'Left-hand side of assignment must be a variable.', 'الطرف الأيسر لعلامة التعيين يجب أن يكون متغيرًا.');
        const cell = this.lookup(e.target.name, e.target.line);
        if (cell.isConst) throw new RuntimeErr(e.line, `Cannot reassign const variable '${cell.name}'.`, `لا يمكن تغيير قيمة الثابت '${cell.name}'.`);
        const rhs = this.evalExpr(e.value);
        if (e.op === '=') {
          const coerced = coerceValue(rhs, cell.type);
          cell.val = coerced.val;
          cell.initialized = true;
          return { type: cell.type, val: cell.val };
        }
        const cur: RuntimeValue = { type: cell.type, val: cell.val };
        const binOp = e.op[0]; // + - * / %
        const res = this.evalBinary(binOp, cur, rhs, e.line);
        const coerced = coerceValue(res, cell.type);
        cell.val = coerced.val;
        cell.initialized = true;
        return { type: cell.type, val: cell.val };
      }
      case 'ternary':
        return toBool(this.evalExpr(e.cond)) ? this.evalExpr(e.thenE) : this.evalExpr(e.elseE);
      case 'bin': {
        if (e.op === '&&') {
          const l = this.evalExpr(e.left);
          if (!toBool(l)) return { type: 'bool', val: false };
          return { type: 'bool', val: toBool(this.evalExpr(e.right)) };
        }
        if (e.op === '||') {
          const l = this.evalExpr(e.left);
          if (toBool(l)) return { type: 'bool', val: true };
          return { type: 'bool', val: toBool(this.evalExpr(e.right)) };
        }
        const l = this.evalExpr(e.left);
        const r = this.evalExpr(e.right);
        return this.evalBinary(e.op, l, r, e.line);
      }
      case 'call': {
        if (!this.ast.functions.has(e.name)) {
          const cmath1 = new Set(['sqrt', 'fabs', 'floor', 'ceil', 'round']);
          if (e.name === 'abs' && e.args.length === 1) {
            const a0 = this.evalExpr(e.args[0]);
            return { type: isFloatType(a0.type) ? 'double' : isIntType(a0.type) ? a0.type : 'int', val: Math.abs(toNumeric(a0)) };
          }
          if (cmath1.has(e.name) && e.args.length === 1) {
            if (!this.ast.hasCmathHeader) {
              this.diagnostics.push({
                line: e.line,
                severity: 'warning',
                messageEn: `Tip: include #include <cmath> when using math functions like ${e.name}().`,
                messageAr: `تنبيه: يُفضّل إضافة #include <cmath> عند استخدام دوال الرياضيات مثل ${e.name}().`,
              });
            }
            const x = toNumeric(this.evalExpr(e.args[0]));
            const val =
              e.name === 'sqrt' ? Math.sqrt(x) :
              e.name === 'fabs' ? Math.abs(x) :
              e.name === 'floor' ? Math.floor(x) :
              e.name === 'ceil' ? Math.ceil(x) :
              Math.round(x);
            return { type: 'double', val };
          }
          if (e.name === 'pow' && e.args.length === 2) {
            if (!this.ast.hasCmathHeader) {
              this.diagnostics.push({
                line: e.line,
                severity: 'warning',
                messageEn: 'Tip: include #include <cmath> when using math functions like pow().',
                messageAr: 'تنبيه: يُفضّل إضافة #include <cmath> عند استخدام دوال الرياضيات مثل pow().',
              });
            }
            const a0 = toNumeric(this.evalExpr(e.args[0]));
            const a1 = toNumeric(this.evalExpr(e.args[1]));
            return { type: 'double', val: Math.pow(a0, a1) };
          }
          if ((e.name === 'min' || e.name === 'max') && e.args.length === 2) {
            const v0 = this.evalExpr(e.args[0]);
            const v1 = this.evalExpr(e.args[1]);
            const n0 = toNumeric(v0);
            const n1 = toNumeric(v1);
            const resType: CppType = isFloatType(v0.type) || isFloatType(v1.type)
              ? 'double'
              : v0.type === 'long long' || v1.type === 'long long'
                ? 'long long'
                : 'int';
            return { type: resType, val: e.name === 'min' ? Math.min(n0, n1) : Math.max(n0, n1) };
          }
        }
        const resolved = this.resolveOverload(e.name, e.args, e.line);
        const rv = this.callFunction(resolved.fn, e.args, e.line, resolved.preEvaluatedArgs);
        return rv ?? { type: 'void', val: 0 };
      }
    }
  }

  private evalBinary(op: string, l: RuntimeValue, r: RuntimeValue, line: number): RuntimeValue {
    if (op === '+' && (l.type === 'string' || r.type === 'string')) {
      return { type: 'string', val: String(l.val) + String(r.val) };
    }
    if (op === '==' || op === '!=') {
      const eq = l.type === 'string' && r.type === 'string' ? l.val === r.val : toNumeric(l) === toNumeric(r);
      return { type: 'bool', val: op === '==' ? eq : !eq };
    }
    if (['<', '>', '<=', '>='].includes(op)) {
      const a = toNumeric(l);
      const b = toNumeric(r);
      if (op === '<') return { type: 'bool', val: a < b };
      if (op === '>') return { type: 'bool', val: a > b };
      if (op === '<=') return { type: 'bool', val: a <= b };
      return { type: 'bool', val: a >= b };
    }

    const a = toNumeric(l);
    const b = toNumeric(r);
    const bothInt = !isFloatType(l.type) && !isFloatType(r.type);
    const intOutType: CppType = l.type === 'long long' || r.type === 'long long' ? 'long long' : 'int';

    switch (op) {
      case '+':
        return { type: bothInt ? intOutType : 'double', val: bothInt ? Math.trunc(a + b) : a + b };
      case '-':
        return { type: bothInt ? intOutType : 'double', val: bothInt ? Math.trunc(a - b) : a - b };
      case '*':
        return { type: bothInt ? intOutType : 'double', val: bothInt ? Math.trunc(a * b) : a * b };
      case '/':
        if (b === 0) {
          throw new RuntimeErr(line, 'Runtime error: division by zero!', 'خطأ تشغيل: لا يمكن القسمة على صفر!');
        }
        return bothInt ? { type: intOutType, val: Math.trunc(a / b) } : { type: 'double', val: a / b };
      case '%':
        if (!bothInt) {
          throw new RuntimeErr(
            line,
            "Operator '%' (modulo) can only be used with integers, not double/float.",
            "العامل '%' (باقي القسمة) يُستخدم مع الأعداد الصحيحة int فقط وليس double/float."
          );
        }
        if (Math.trunc(b) === 0) {
          throw new RuntimeErr(line, 'Runtime error: modulo by zero!', 'خطأ تشغيل: لا يمكن أخذ باقي القسمة على صفر!');
        }
        return { type: intOutType, val: Math.trunc(a) % Math.trunc(b) };
      case '&':
        return { type: 'int', val: Math.trunc(a) & Math.trunc(b) };
      case '|':
        return { type: 'int', val: Math.trunc(a) | Math.trunc(b) };
      case '^':
        return { type: 'int', val: Math.trunc(a) ^ Math.trunc(b) };
      case '<<':
        return { type: 'int', val: Math.trunc(a) << Math.trunc(b) };
      case '>>':
        return { type: 'int', val: Math.trunc(a) >> Math.trunc(b) };
      default:
        throw new RuntimeErr(line, `Unsupported operator '${op}'.`, `عامل غير مدعوم '${op}'.`);
    }
  }
}

export function runCppCode(source: string, stdin = ''): CppRunResult {
  const prep = preprocessCode(source);
  const diagnostics = [...prep.diagnostics];
  const tokens = tokenize(prep.cleanedCode, diagnostics);

  if (diagnostics.some((d) => d.severity === 'error')) {
    return { ok: false, stdout: '', diagnostics, trace: [], stepsExecuted: 0 };
  }

  let ast: ProgramAST;
  try {
    const parser = new Parser(tokens, diagnostics, prep.headers);
    ast = parser.parseProgram();
  } catch (err) {
    if (err instanceof ParseError) {
      diagnostics.push({ line: err.line, severity: 'error', messageEn: err.message, messageAr: err.messageAr });
    } else {
      diagnostics.push({ line: 1, severity: 'error', messageEn: String(err), messageAr: String(err) });
    }
    return { ok: false, stdout: '', diagnostics, trace: [], stepsExecuted: 0 };
  }

  if (ast.usesCoutOrCin && !prep.headers.has('iostream')) {
    diagnostics.push({
      line: 1,
      severity: 'error',
      messageEn: "Missing '#include <iostream>' required for cout/cin/endl.",
      messageAr: "نسيت كتابة '#include <iostream>' في أعلى الكود لاستخدام cout/cin/endl.",
    });
  }

  if (diagnostics.some((d) => d.severity === 'error')) {
    return { ok: false, stdout: '', diagnostics, trace: [], stepsExecuted: 0 };
  }

  const interp = new Interpreter(ast, stdin, diagnostics);
  try {
    return interp.run();
  } catch (err) {
    if (err instanceof RuntimeErr) {
      diagnostics.push({ line: err.line, severity: 'error', messageEn: err.message, messageAr: err.messageAr });
      return {
        ok: false,
        stdout: '',
        diagnostics,
        trace: [],
        stepsExecuted: 0,
        needsMoreInput: err.needsMoreInput,
      };
    }
    diagnostics.push({ line: 1, severity: 'error', messageEn: String(err), messageAr: String(err) });
    return { ok: false, stdout: '', diagnostics, trace: [], stepsExecuted: 0 };
  }
}
