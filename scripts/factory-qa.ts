import { EXAMS_CONDUCIR } from "../src/data/exams-conducir.ts";
import { EXAMS_LATAM_USA } from "../src/data/exams-latam-usa.ts";
import { EXAMS_OTROS } from "../src/data/exams-otros.ts";
import { EXAMS_ADMISION_PRO } from "../src/data/exams-admision-pro.ts";

const ALL_EXAMS = [
  ...EXAMS_CONDUCIR,
  ...EXAMS_LATAM_USA,
  ...EXAMS_OTROS,
  ...EXAMS_ADMISION_PRO,
];

let errors = 0;
const slugs = new Set<string>();
const questionIds = new Set<string>();
let totalTopics = 0;
let trickQuestions = 0;

function fail(msg: string) {
  console.error(`❌ QA FAIL: ${msg}`);
  errors += 1;
}

for (const exam of ALL_EXAMS) {
  if (slugs.has(exam.slug)) fail(`Duplicate exam slug: ${exam.slug}`);
  slugs.add(exam.slug);

  if (!exam.seoTitle || exam.seoTitle.length < 25) {
    fail(`SEO title too short for ${exam.slug}: "${exam.seoTitle}"`);
  }
  if (!exam.seoDescription || exam.seoDescription.length < 60) {
    fail(`SEO description too short for ${exam.slug}`);
  }
  if (exam.passingScorePercent < 40 || exam.passingScorePercent > 100) {
    fail(`Invalid passingScorePercent in ${exam.slug}: ${exam.passingScorePercent}`);
  }
  if (exam.questions.length < 6) {
    fail(`Too few questions in ${exam.slug}: ${exam.questions.length}`);
  }
  if (exam.faqs.length < 2) {
    fail(`Need at least 2 FAQs in ${exam.slug}`);
  }

  const examTopics = new Set<string>();
  for (const q of exam.questions) {
    if (questionIds.has(q.id)) fail(`Duplicate question ID: ${q.id}`);
    questionIds.add(q.id);
    if (q.difficulty === "trampa") trickQuestions += 1;
    examTopics.add(q.topic);

    if (q.options.length !== 4) {
      fail(`Question ${q.id} must have 4 options, found ${q.options.length}`);
    }
    if (q.correctIndex < 0 || q.correctIndex > 3) {
      fail(`Invalid correctIndex in ${q.id}: ${q.correctIndex}`);
    }
    if (!q.explanation || q.explanation.trim().length < 20) {
      fail(`Explanation too short in ${q.id}`);
    }
    if (!q.topic || q.topic.trim().length < 3) {
      fail(`Missing topic in ${q.id}`);
    }
  }
  totalTopics += examTopics.size;
}

if (errors > 0) {
  console.error(`\n🚨 Factory QA failed with ${errors} error(s).`);
  process.exit(1);
}

const totalUrls = 2 + ALL_EXAMS.length + totalTopics + ALL_EXAMS.length + 4 + 14;

console.log("✅ ApruebaYa Factory QA PASSED!");
console.log(
  `   • Exámenes oficiales: ${ALL_EXAMS.length}\n` +
    `   • Prácticas por tema: ${totalTopics}\n` +
    `   • Guías de Preguntas Trampa (GEO/SEO): ${ALL_EXAMS.length}\n` +
    `   • URLs indexables totales (+ /llms.txt): ${totalUrls}\n` +
    `   • Preguntas verificadas: ${questionIds.size} (${trickQuestions} preguntas trampa)`
);
