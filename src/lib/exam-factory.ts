import { EXAMS_CONDUCIR } from "../data/exams-conducir";
import { EXAMS_OTROS } from "../data/exams-otros";
import { EXAMS_LATAM_USA } from "../data/exams-latam-usa";
import { EXAMS_ADMISION_PRO } from "../data/exams-admision-pro";
import type {
  CountryInfo,
  ExamCategoryId,
  ExamCategoryInfo,
  ExamQuestion,
  ExamSpec,
  ReelScriptItem,
  TopicDrillSpec,
} from "./types";

export const CATEGORIES: ExamCategoryInfo[] = [
  {
    id: "conducir",
    name: "Licencia de Conducir",
    shortName: "Conducir",
    description:
      "Simulacros oficiales de manejo y reglas de tránsito por país: DGT España, DMV EE. UU. en español, México, Colombia, Perú, Chile, Argentina, Ecuador, Costa Rica, Uruguay, Panamá, RD y Guatemala.",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "admision",
    name: "Admisión Universitaria",
    shortName: "Admisión",
    description:
      "Entrena para el ingreso a la universidad con simulacros por competencias: ICFES Saber 11, Saber Pro, EXANI-II, UNAM, IPN, PAES Chile, UNMSM San Marcos y Selectividad PAU / EBAU.",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "ciudadania",
    name: "Ciudadanía y Nacionalidad",
    shortName: "Ciudadanía",
    description:
      "Prepara tus pruebas oficiales de naturalización y residencia: Nacionalidad Española CCSE y DELE A2, Ciudadanía Americana USCIS en español y Naturalización Mexicana SRE.",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    id: "certificaciones",
    name: "Certificaciones IT, Agilidad e Inglés",
    shortName: "Certificaciones",
    description:
      "Impulsa tu perfil profesional con simulacros de certificaciones internacionales: AWS Cloud Practitioner (CLF-C02), Scrum Master PSM I, Google Analytics 4 (GA4) e Inglés B2.",
    badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
  },
];

export const COUNTRIES: CountryInfo[] = [
  { slug: "espana", name: "España", code: "ES", flag: "🇪🇸" },
  { slug: "estados-unidos", name: "Estados Unidos", code: "US", flag: "🇺🇸" },
  { slug: "mexico", name: "México", code: "MX", flag: "🇲🇽" },
  { slug: "colombia", name: "Colombia", code: "CO", flag: "🇨🇴" },
  { slug: "peru", name: "Perú", code: "PE", flag: "🇵🇪" },
  { slug: "chile", name: "Chile", code: "CL", flag: "🇨🇱" },
  { slug: "argentina", name: "Argentina", code: "AR", flag: "🇦🇷" },
  { slug: "ecuador", name: "Ecuador", code: "EC", flag: "🇪🇨" },
  { slug: "costa-rica", name: "Costa Rica", code: "CR", flag: "🇨🇷" },
  { slug: "uruguay", name: "Uruguay", code: "UY", flag: "🇺🇾" },
  { slug: "panama", name: "Panamá", code: "PA", flag: "🇵🇦" },
  { slug: "republica-dominicana", name: "República Dominicana", code: "DO", flag: "🇩🇴" },
  { slug: "guatemala", name: "Guatemala", code: "GT", flag: "🇬🇹" },
  { slug: "global", name: "Global / Remoto", code: "GL", flag: "🌐" },
];

export const ALL_EXAMS: ExamSpec[] = [
  ...EXAMS_CONDUCIR,
  ...EXAMS_LATAM_USA,
  ...EXAMS_OTROS,
  ...EXAMS_ADMISION_PRO,
];

export function slugifyTopic(topic: string): string {
  return topic
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoryInfo(id: string): ExamCategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getCountryInfo(slug: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function getExamBySlug(slug: string): ExamSpec | undefined {
  return ALL_EXAMS.find((exam) => exam.slug === slug);
}

export function getExamsByCategory(category: ExamCategoryId): ExamSpec[] {
  return ALL_EXAMS.filter((exam) => exam.category === category);
}

export function getExamsByCountry(countrySlug: string): ExamSpec[] {
  return ALL_EXAMS.filter((exam) => exam.countrySlug === countrySlug);
}

export function getTopicsForExam(exam: ExamSpec): TopicDrillSpec[] {
  const map = new Map<string, TopicDrillSpec>();
  for (const q of exam.questions) {
    const topicSlug = slugifyTopic(q.topic);
    const existing = map.get(topicSlug);
    if (existing) {
      existing.questions.push(q);
    } else {
      map.set(topicSlug, {
        examSlug: exam.slug,
        topicSlug,
        topicName: q.topic,
        exam,
        questions: [q],
      });
    }
  }
  return Array.from(map.values());
}

export function getAllTopicDrills(): TopicDrillSpec[] {
  return ALL_EXAMS.flatMap((exam) => getTopicsForExam(exam));
}

export function getTopicDrill(
  examSlug: string,
  topicSlug: string
): TopicDrillSpec | undefined {
  const exam = getExamBySlug(examSlug);
  if (!exam) return undefined;
  return getTopicsForExam(exam).find((t) => t.topicSlug === topicSlug);
}

export function getTrickQuestionsForExam(exam: ExamSpec): ExamQuestion[] {
  const tricks = exam.questions.filter((q) => q.difficulty === "trampa");
  if (tricks.length >= 2) return tricks;
  const media = exam.questions.filter((q) => q.difficulty === "media");
  return [...tricks, ...media].slice(0, Math.max(3, tricks.length));
}

export function getRelatedExams(exam: ExamSpec, limit = 4): ExamSpec[] {
  const sameCountry = ALL_EXAMS.filter(
    (e) => e.slug !== exam.slug && e.countrySlug === exam.countrySlug
  );
  const sameCategory = ALL_EXAMS.filter(
    (e) =>
      e.slug !== exam.slug &&
      e.countrySlug !== exam.countrySlug &&
      e.category === exam.category
  );
  return [...sameCountry, ...sameCategory].slice(0, limit);
}

export function generateReelScripts(limit = 30): ReelScriptItem[] {
  const letters: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
  const scripts: ReelScriptItem[] = [];

  for (const exam of ALL_EXAMS) {
    const trickQuestions = exam.questions.filter((q) => q.difficulty === "trampa");
    const source = trickQuestions.length > 0 ? trickQuestions : exam.questions.slice(0, 1);

    for (const q of source) {
      scripts.push({
        id: `reel-${q.id}`,
        examSlug: exam.slug,
        examShortTitle: exam.shortTitle,
        countryFlag: exam.countryFlag,
        category: exam.category,
        topic: q.topic,
        hook: `El 74% falla esta pregunta del ${exam.shortTitle} ${exam.countryFlag} — tienes 5 segundos 👇`,
        questionText: q.question,
        options: q.options,
        correctLetter: letters[q.correctIndex],
        correctAnswerText: q.options[q.correctIndex],
        explanation: q.explanation,
        ctaKeyword: "TEST",
      });
    }
  }

  return scripts.slice(0, limit);
}

export function getFactoryInventoryStats() {
  const topicDrills = getAllTopicDrills();
  const totalQuestions = ALL_EXAMS.reduce((acc, e) => acc + e.questions.length, 0);
  const trickQuestions = ALL_EXAMS.reduce(
    (acc, e) => acc + e.questions.filter((q) => q.difficulty === "trampa").length,
    0
  );
  const reelScripts = generateReelScripts(80);
  const trickPages = ALL_EXAMS.length;

  return {
    flagshipExams: ALL_EXAMS.length,
    topicDrills: topicDrills.length,
    trickPages,
    categoryHubs: CATEGORIES.length,
    countryHubs: COUNTRIES.length,
    totalIndexableUrls:
      2 + // home + /preguntas-trampa hub
      ALL_EXAMS.length +
      topicDrills.length +
      trickPages +
      CATEGORIES.length +
      COUNTRIES.length,
    totalQuestions,
    trickQuestions,
    reelScriptsReady: reelScripts.length,
  };
}
