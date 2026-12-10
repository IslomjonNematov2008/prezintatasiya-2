export type Lang = 'uz' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark';

export type AppMode = 'website' | 'presentation';

export type TopicCategory = 'partial' | 'trig' | 'irrational';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface FormulaCard {
  id: string;
  label: LocalizedText;
  latex: string;
  note: LocalizedText;
}

export interface TheoryModule {
  id: TopicCategory;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  keyRuleTitle: LocalizedText;
  keyRuleText: LocalizedText;
  formulas: FormulaCard[];
  algorithmSteps: LocalizedText[];
}

export interface SolutionStep {
  title: LocalizedText;
  latex: string;
  explanation: LocalizedText;
}

export interface WorkedExample {
  id: string;
  category: TopicCategory;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  title: LocalizedText;
  problemLatex: string;
  finalAnswerLatex: string;
  hint: LocalizedText;
  steps: SolutionStep[];
}

export interface VideoChapter {
  timeSec: number;
  title: LocalizedText;
  caption: LocalizedText;
  formulaLatex: string;
  visualType: 'partial_split' | 'partial_quadratic' | 'trig_universal' | 'irrational_triangle';
}

export interface VideoLesson {
  id: string;
  category: TopicCategory;
  durationSec: number;
  title: LocalizedText;
  description: LocalizedText;
  instructor: string;
  chapters: VideoChapter[];
}

export interface QuizQuestion {
  id: string;
  category: TopicCategory;
  question: LocalizedText;
  questionLatex?: string;
  options: {
    text?: LocalizedText;
    latex?: string;
  }[];
  correctIndex: number;
  explanation: LocalizedText;
  explanationLatex: string;
}

export interface PresentationSlide {
  id: string;
  slideNumber: string;
  kind: 'cover' | 'outline' | 'theory' | 'formulas' | 'example' | 'application' | 'summary';
  title: LocalizedText;
  subtitle?: LocalizedText;
  bullets?: LocalizedText[];
  formulas?: {
    label: LocalizedText;
    latex: string;
  }[];
  callout?: LocalizedText;
  visualKind?: 'hero_curves' | 'partial_types' | 'trig_circle' | 'euler_triangle' | 'hydro_turbine';
}
