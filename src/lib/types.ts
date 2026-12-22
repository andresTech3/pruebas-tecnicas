export type ExamCategoryId =
  | "conducir"
  | "admision"
  | "ciudadania"
  | "certificaciones";

export interface ExamCategoryInfo {
  id: ExamCategoryId;
  name: string;
  shortName: string;
  description: string;
  badgeColor: string;
}

export interface CountryInfo {
  slug: string;
  name: string;
  code: string;
  flag: string;
}

export interface ExamQuestion {
  id: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: "basica" | "media" | "trampa";
}

export interface ExamFAQ {
  question: string;
  answer: string;
}

export interface ContextualOffer {
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  categoryTag: string;
}

export interface ExamSpec {
  slug: string;
  title: string;
  shortTitle: string;
  countrySlug: string;
  countryName: string;
  countryFlag: string;
  category: ExamCategoryId;
  authority: string;
  passingScorePercent: number;
  officialQuestionCount: number;
  officialDurationMinutes: number;
  year: number;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  officialTips: string[];
  faqs: ExamFAQ[];
  contextualOffer: ContextualOffer;
  questions: ExamQuestion[];
}

export interface TopicDrillSpec {
  examSlug: string;
  topicSlug: string;
  topicName: string;
  exam: ExamSpec;
  questions: ExamQuestion[];
}

export interface ReelScriptItem {
  id: string;
  examSlug: string;
  examShortTitle: string;
  countryFlag: string;
  category: ExamCategoryId;
  topic: string;
  hook: string;
  questionText: string;
  options: [string, string, string, string];
  correctLetter: "A" | "B" | "C" | "D";
  correctAnswerText: string;
  explanation: string;
  ctaKeyword: string;
}
