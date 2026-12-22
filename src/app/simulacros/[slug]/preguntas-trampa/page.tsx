import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import {
  ALL_EXAMS,
  getExamBySlug,
  getTrickQuestionsForExam,
} from "@/lib/exam-factory";
import { ExamSimulator } from "@/components/ExamSimulator";

export function generateStaticParams() {
  return ALL_EXAMS.map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) return {};

  return {
    title: `Preguntas Trampa y Más Falladas — ${exam.shortTitle} (${exam.year})`,
    description: `Domina las preguntas trampa más falladas del ${exam.title} (${exam.authority}, ${exam.countryName}). Respuestas oficiales explicadas y mini-simulacro gratis.`,
  };
}

export default async function TrickQuestionsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) notFound();

  const trickQuestions = getTrickQuestionsForExam(exam);

  const qaJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: trickQuestions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: `Respuesta correcta: ${q.options[q.correctIndex]}. ${q.explanation}`,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qaJsonLd) }}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-5 no-print">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link href="/preguntas-trampa" className="hover:text-blue-600">
          Preguntas Trampa
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link href={`/simulacros/${exam.slug}`} className="hover:text-blue-600">
          {exam.shortTitle}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">Más falladas</span>
      </nav>

      <div className="mb-7">
        <Link
          href={`/simulacros/${exam.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Ir al simulacro completo de {exam.shortTitle}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5" />
            Guía de Preguntas Trampa {exam.year}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700">
            {exam.countryFlag} {exam.countryName}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Preguntas Trampa del {exam.shortTitle} ({exam.year})
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Selección de las preguntas donde más aspirantes suspenden el examen oficial de{" "}
          <strong>{exam.authority}</strong> ({exam.countryName}). Practícalas primero en el
          simulador y revisa abajo la explicación oficial verificada.
        </p>
      </div>

      {/* Interactive Mini-Simulator of Trick Questions */}
      <ExamSimulator
        examSlug={exam.slug}
        examTitle={`Preguntas Trampa — ${exam.shortTitle}`}
        countryName={exam.countryName}
        passingScorePercent={exam.passingScorePercent}
        questions={trickQuestions}
        durationMinutes={5}
        drillLabel="Preguntas Trampa"
      />

      {/* GEO Answer-First Verified Study Guide (Citable by Google & AI Search) */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="h-4 w-4" />
          <span>Respuestas Oficiales Explicadas (GEO / Estudio Rápido)</span>
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-5">
          Resumen rápido de las {trickQuestions.length} preguntas clave de {exam.shortTitle}
        </h2>

        <div className="space-y-4">
          {trickQuestions.map((q, idx) => (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
            >
              <div className="text-xs font-bold text-amber-700 uppercase mb-1">
                Trampa #{idx + 1} · {q.topic}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                {q.question}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Respuesta correcta: {q.options[q.correctIndex]}</span>
              </p>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {q.explanation}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
