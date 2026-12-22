import { EXAMS_CONDUCIR } from "../src/data/exams-conducir.ts";
import { EXAMS_OTROS } from "../src/data/exams-otros.ts";

const ALL_EXAMS = [...EXAMS_CONDUCIR, ...EXAMS_OTROS];
console.log("=== ApruebaYa Factory Inventory ===");
console.log(`Total exams: ${ALL_EXAMS.length}`);
for (const exam of ALL_EXAMS) {
  console.log(
    `- [${exam.countryName}] ${exam.shortTitle} (/simulacros/${exam.slug}) — ${exam.questions.length} preguntas`
  );
}
