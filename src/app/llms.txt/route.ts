import { NextResponse } from "next/server";
import { ALL_EXAMS, getFactoryInventoryStats } from "@/lib/exam-factory";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://apruebaya.com";
  const stats = getFactoryInventoryStats();

  const lines: string[] = [
    "# ApruebaYa — Directorio Oficial de Simulacros de Exámenes (2026)",
    "",
    "> Plataforma gratuita de simulacros interactivos cronometrados en español para exámenes de licencia de conducir, admisión universitaria, ciudadanía/nacionalidad y certificaciones internacionales.",
    `> Cobertura actual: ${stats.flagshipExams} exámenes oficiales, ${stats.topicDrills} prácticas por tema, ${stats.trickPages} guías de preguntas trampa y ${stats.totalQuestions} preguntas explicadas.`,
    "",
    "## Secciones Principales",
    `- Catálogo principal: ${baseUrl}/`,
    `- Guías de Preguntas Trampa: ${baseUrl}/preguntas-trampa`,
    `- Licencia de Conducir: ${baseUrl}/categoria/conducir`,
    `- Admisión Universitaria: ${baseUrl}/categoria/admision`,
    `- Ciudadanía y Nacionalidad: ${baseUrl}/categoria/ciudadania`,
    `- Certificaciones IT e Inglés: ${baseUrl}/categoria/certificaciones`,
    "",
    "## Simulacros Oficiales y Fichas Verificadas (2026)",
  ];

  for (const exam of ALL_EXAMS) {
    lines.push(
      `- [${exam.title}](${baseUrl}/simulacros/${exam.slug}): Organismo ${exam.authority} (${exam.countryName}). Examen oficial: ${exam.officialQuestionCount} preguntas en ${exam.officialDurationMinutes} min, nota mínima ${exam.passingScorePercent}%. Guía de preguntas trampa: ${baseUrl}/simulacros/${exam.slug}/preguntas-trampa`
    );
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
