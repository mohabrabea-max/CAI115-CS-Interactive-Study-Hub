export type TrackId = 'cpp' | 'cs';
export type LangMode = 'bilingual' | 'en';
export type ThemeMode = 'dark' | 'light';
export type ChapterTabId = 'notes' | 'practice' | 'debug' | 'output' | 'examples' | 'pitfalls' | 'quiz';

export type QuestionSourceTag =
  | 'pdf'
  | 'lab'
  | 'sheet'
  | 'assignment'
  | 'quiz'
  | 'revision'
  | 'midterm-exam'
  | 'dynamic';

export interface RuleSymbol {
  symbol: string;
  meaningEn: string;
  meaningAr: string;
  example?: string;
}

export interface RuleCard {
  id: string;
  syntax: string;
  titleEn: string;
  titleAr: string;
  sectionRef: string;
  summaryEn: string;
  summaryAr: string;
  symbols: RuleSymbol[];
}

export interface CalloutBox {
  labelEn: string;
  labelAr: string;
  textEn: string;
  textAr: string;
  variant: 'tip' | 'warning' | 'trap' | 'code';
}

export type NoteColor = 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet';

export interface SectionCard {
  badge?: string;
  titleEn: string;
  titleAr: string;
  bodyEn?: string;
  bodyAr?: string;
  bulletsEn?: string[];
  bulletsAr?: string[];
  code?: string;
  footerEn?: string;
  footerAr?: string;
  color?: NoteColor;
}

export interface SectionCardGrid {
  titleEn?: string;
  titleAr?: string;
  columns?: 2 | 3;
  cards: SectionCard[];
}

export interface SectionComparisonSide {
  badge?: string;
  titleEn: string;
  titleAr: string;
  subtitleEn?: string;
  subtitleAr?: string;
  accent?: NoteColor;
  pointsEn: string[];
  pointsAr: string[];
  code?: string;
}

export interface SectionComparison {
  captionEn?: string;
  captionAr?: string;
  left: SectionComparisonSide;
  right: SectionComparisonSide;
  verdictEn?: string;
  verdictAr?: string;
}

export interface SectionFlowNode {
  badge?: string;
  titleEn: string;
  titleAr: string;
  subEn?: string;
  subAr?: string;
  edgeLabelEn?: string;
  edgeLabelAr?: string;
  color?: NoteColor;
}

export interface SectionFlow {
  titleEn?: string;
  titleAr?: string;
  nodes: SectionFlowNode[];
  footerNoteEn?: string;
  footerNoteAr?: string;
}

export interface SectionHierarchyLevel {
  badge: string;
  titleEn: string;
  titleAr: string;
  tagEn?: string;
  tagAr?: string;
  detailEn: string;
  detailAr: string;
  color?: NoteColor;
}

export interface SectionHierarchy {
  variant: 'pyramid' | 'ladder';
  titleEn?: string;
  titleAr?: string;
  levels: SectionHierarchyLevel[];
  captionEn?: string;
  captionAr?: string;
}

export interface SectionSyntaxBox {
  labelEn: string;
  labelAr: string;
  syntax?: string;
  chips?: string[];
  noteEn?: string;
  noteAr?: string;
  color?: NoteColor;
}

export interface SectionTable {
  captionEn?: string;
  captionAr?: string;
  headersEn: string[];
  headersAr: string[];
  rowsEn: string[][];
  rowsAr: string[][];
  /** 0-based column indices rendered in monospace LTR (e.g. Binary, Hex, Code, Syntax) */
  monoCols?: number[];
}

export interface SectionStep {
  badge?: string;
  titleEn: string;
  titleAr: string;
  detailEn: string;
  detailAr: string;
}

export interface SectionAnalogy {
  titleEn: string;
  titleAr: string;
  textEn: string;
  textAr: string;
}

export interface SectionCodeExample {
  titleEn: string;
  titleAr: string;
  code: string;
  stdin?: string;
  sampleOutput?: string;
  noteEn?: string;
  noteAr?: string;
  /** Set false for intentionally invalid/non-runnable syntax fragments */
  runnable?: boolean;
}

export interface ModuleSection {
  number: string;
  titleEn: string;
  titleAr: string;
  sourceRef?: string;
  summaryEn: string;
  summaryAr: string;
  paragraphsEn?: string[];
  paragraphsAr?: string[];
  syntaxBoxes?: SectionSyntaxBox[];
  flows?: SectionFlow[];
  hierarchy?: SectionHierarchy;
  cardGrids?: SectionCardGrid[];
  comparisons?: SectionComparison[];
  analogy?: SectionAnalogy;
  steps?: SectionStep[];
  tables?: SectionTable[];
  codeSnippet?: string;
  codeExamples?: SectionCodeExample[];
  keyPointsEn: string[];
  keyPointsAr: string[];
  callout?: CalloutBox;
  rules?: RuleCard[];
}

export interface WorkedExampleStep {
  labelEn: string;
  labelAr: string;
  content: string;
}

export interface WorkedExample {
  id: string;
  titleEn: string;
  titleAr: string;
  sectionRef: string;
  givenEn: string;
  givenAr: string;
  requiredEn: string;
  requiredAr: string;
  formulaOrCode: string;
  isCode?: boolean;
  defaultStdin?: string;
  steps: WorkedExampleStep[];
  answerEn: string;
  answerAr: string;
}

export interface MisconceptionItem {
  mythEn: string;
  mythAr: string;
  factEn: string;
  factAr: string;
  example?: string;
}

export interface ChecklistItem {
  id: string;
  textEn: string;
  textAr: string;
}

export interface CppStarterProgram {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  code: string;
  defaultStdin: string;
  sourceLabel?: string;
}

export interface CppTestCase {
  stdin: string;
  expectedOutput: string;
  labelEn?: string;
  labelAr?: string;
}

export interface CppDebugChallenge {
  id: string;
  titleEn: string;
  titleAr: string;
  promptEn: string;
  promptAr: string;
  buggyCode: string;
  solutionCode: string;
  hintEn: string;
  hintAr: string;
  testCases: CppTestCase[];
  requireSubstrings?: string[];
  sourceLabel?: string;
}

export interface CppOutputChallenge {
  id: string;
  titleEn: string;
  titleAr: string;
  code: string;
  stdin: string;
  expectedOutput: string;
  explanationEn: string;
  explanationAr: string;
  sourceLabel?: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: number;
  track: TrackId;
  type?: 'mcq' | 'tf';
  questionEn: string;
  questionAr: string;
  codeSnippet?: string;
  optionsEn: string[];
  optionsAr: string[];
  correctIndex: number;
  explanationEn: string;
  explanationAr: string;
  sourceTag?: QuestionSourceTag;
  sourceLabel?: string;
  excludeFromMidtermMock?: boolean;
}

export type EssayCategory =
  | 'theory'
  | 'comparison'
  | 'conversion'
  | 'arithmetic'
  | 'logic'
  | 'flowchart'
  | 'cpp-program';

export interface EssayQuestion {
  id: string;
  chapterId: number;
  track: TrackId;
  category: EssayCategory;
  titleEn: string;
  titleAr: string;
  promptEn: string;
  promptAr: string;
  codeSnippet?: string;
  modelAnswerEn: string;
  modelAnswerAr: string;
  modelCode?: string;
  flowchartSteps?: string[];
  rubricPointsEn: string[];
  rubricPointsAr: string[];
  sourceTag: Exclude<QuestionSourceTag, 'dynamic'>;
  sourceLabel: string;
}

export interface StudyModule {
  id: number;
  track: TrackId;
  moduleCode: string;
  accent: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  overviewEn: string;
  overviewAr: string;
  sourceNote: { en: string; ar: string };
  sections: ModuleSection[];
  rules: RuleCard[];
  workedExamples: WorkedExample[];
  misconceptions: MisconceptionItem[];
  checklist: ChecklistItem[];
  quiz: QuizQuestion[];
  starters?: CppStarterProgram[];
  debugChallenges?: CppDebugChallenge[];
  outputChallenges?: CppOutputChallenge[];
  labTitleEn: string;
  labTitleAr: string;
  labDescEn: string;
  labDescAr: string;
}

export interface TrackMeta {
  id: TrackId;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  badgeClass: string;
  accentBorder: string;
}

export interface MockExamRecord {
  date: string;
  mode: string;
  score: number;
  total: number;
}

export interface CppScratchTestCase {
  labelEn: string;
  labelAr: string;
  stdin: string;
  expectedDisplay: string;
  matchMode: 'exact' | 'tokens' | 'regex';
  expectedTokens?: string[];
  orderedTokens?: boolean;
  forbiddenTokens?: string[];
  regex?: string;
}

export interface CppScratchChallenge {
  id: string;
  moduleId: number;
  difficulty: 'easy' | 'medium' | 'hard';
  titleEn: string;
  titleAr: string;
  promptEn: string;
  promptAr: string;
  inputFormatEn: string;
  inputFormatAr: string;
  outputFormatEn: string;
  outputFormatAr: string;
  sampleStdin: string;
  sampleStdout: string;
  testCases: CppScratchTestCase[];
  requirePatterns?: { pattern: string; labelEn: string; labelAr: string }[];
  hintEn: string;
  hintAr: string;
  solutionCode: string;
  sourceLabel: string;
}

export interface RevisionExamState {
  activeSectionId: string;
  textAnswers: Record<string, string>;
  choiceAnswers: Record<string, number>;
  gateAnswers: Record<string, { name?: string; expr?: string }>;
  circuitAnswers: Record<
    string,
    { x1?: string; x2?: string; y?: string; table?: Record<string, 0 | 1> }
  >;
  flowchartAnswers: Record<
    string,
    { symbols?: Record<number, string>; formulaIdx?: number }
  >;
  codeAnswers: Record<string, string>;
  submittedSections: string[];
  finalSubmitted: boolean;
  finalSubmittedAt?: string;
  lastSavedAt?: string;
}

export interface StudyProgress {
  completedChapters: number[];
  checkedItems: Record<string, boolean>;
  quizScores: Record<number, { best: number; total: number }>;
  solvedDebugIds: string[];
  solvedOutputIds: string[];
  solvedScratchIds: string[];
  scratchDrafts: Record<string, string>;
  essaySelfGrades: Record<string, 'full' | 'partial' | 'review'>;
  bookmarks: number[];
  notes: Record<number, string>;
  mockExamHistory: MockExamRecord[];
  revisionExam: RevisionExamState;
}
