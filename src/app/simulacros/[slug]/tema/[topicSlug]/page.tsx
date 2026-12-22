import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, ArrowRight } from "lucide-react";
import {
  getAllTopicDrills,
  getTopicDrill,
  getTopicsForExam,
} from "@/lib/exam-factory";
import { ExamSimulator } from "@/components/ExamSimulator";

export function generateStaticParams() {
  return getAllTopicDrills().map((d) => ({
    slug: d.examSlug,
    topicSlug: d.topicSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; topicSlug: string }>;
}): Promise<Metadata> {
  const { slug, topicSlug } = await params;
  const drill = getTopicDrill(slug, topicSlug);
  if (!drill) return {};

  return {
    title: `Práctica de ${drill.topicName} — ${drill.exam.shortTitle} (${drill.exam.year})`,
    description: `Practica preguntas reales del bloque "${drill.topicName}" para aprobar ${drill.exam.title} en ${drill.exam.countryName}. Simulacro gratis con explicación oficial.`,
  };
}

export default async function TopicDrillPage({
  params,
}: {
  params: Promise<{ slug: string; topicSlug: string }>;
}) {
  const { slug, topicSlug } = await params;
  const drill = getTopicDrill(slug, topicSlug);
  if (!drill) notFound();

  const siblingTopics = getTopicsForExam(drill.exam).filter(
    (t) => t.topicSlug !== drill.topicSlug
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-5 no-print">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link href={`/simulacros/${drill.exam.slug}`} className="hover:text-blue-600">
          {drill.exam.shortTitle}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">{drill.topicName}</span>
      </nav>

      <div className="mb-7">
        <Link
          href={`/simulacros/${drill.exam.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Volver al simulacro completo de {drill.exam.shortTitle}</span>
        </Link>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          {drill.exam.countryFlag} {drill.topicName}: {drill.exam.shortTitle}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          Entrenamiento intensivo enfocado exclusivamente en el bloque temático{" "}
          <strong>{drill.topicName}</strong> ({drill.exam.authority} · {drill.exam.countryName}).
        </p>
      </div>

      <ExamSimulator
        examSlug={drill.exam.slug}
        examTitle={`${drill.exam.shortTitle} — ${drill.topicName}`}
        countryName={drill.exam.countryName}
        passingScorePercent={drill.exam.passingScorePercent}
        questions={drill.questions}
        durationMinutes={5}
        drillLabel={drill.topicName}
      />

      {siblingTopics.length > 0 && (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 no-print">
          <h2 className="text-base font-extrabold text-slate-900 mb-4">
            Otros bloques temáticos de {drill.exam.shortTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {siblingTopics.map((sib) => (
              <Link
                key={sib.topicSlug}
                href={`/simulacros/${drill.exam.slug}/tema/${sib.topicSlug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 hover:border-blue-400 hover:text-blue-700"
              >
                <span>{sib.topicName}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
