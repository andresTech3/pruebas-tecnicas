import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FileQuestion,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import {
  ALL_EXAMS,
  getCategoryInfo,
  getExamBySlug,
  getRelatedExams,
  getTopicsForExam,
} from "@/lib/exam-factory";
import { ExamSimulator } from "@/components/ExamSimulator";
import { ExamCard } from "@/components/ExamCard";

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
    title: exam.seoTitle,
    description: exam.seoDescription,
    openGraph: {
      title: exam.seoTitle,
      description: exam.seoDescription,
      type: "article",
    },
  };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) notFound();

  const category = getCategoryInfo(exam.category);
  const topics = getTopicsForExam(exam);
  const related = getRelatedExams(exam, 3);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: exam.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const quizJsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: exam.title,
    description: exam.seoDescription,
    educationalLevel: "Official Exam Preparation",
    inLanguage: "es",
    about: {
      "@type": "Thing",
      name: `${exam.authority} - ${exam.countryName}`,
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(quizJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-5 no-print">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link href={`/categoria/${exam.category}`} className="hover:text-blue-600">
          {category?.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link href={`/pais/${exam.countrySlug}`} className="hover:text-blue-600">
          {exam.countryFlag} {exam.countryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">{exam.shortTitle}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${
              category?.badgeColor || "bg-slate-100 text-slate-700"
            }`}
          >
            {category?.shortName}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-700">
            {exam.countryFlag} {exam.countryName}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Actualizado {exam.year}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {exam.title}
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-3xl">
          {exam.summary}
        </p>

        {/* Official Meta Strip */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Organismo
            </div>
            <div className="mt-0.5 text-xs font-bold text-slate-800 line-clamp-1">
              {exam.authority}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1">
              <FileQuestion className="h-3 w-3" /> Examen oficial
            </div>
            <div className="mt-0.5 text-sm font-extrabold text-slate-900 tabular-nums">
              {exam.officialQuestionCount} preguntas
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Nota mínima
            </div>
            <div className="mt-0.5 text-sm font-extrabold text-emerald-700 tabular-nums">
              {exam.passingScorePercent}% aciertos
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1">
              <Clock className="h-3 w-3" /> Tiempo oficial
            </div>
            <div className="mt-0.5 text-sm font-extrabold text-slate-900 tabular-nums">
              {exam.officialDurationMinutes} minutos
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Simulator */}
      <ExamSimulator
        examSlug={exam.slug}
        examTitle={exam.shortTitle}
        countryName={exam.countryName}
        passingScorePercent={exam.passingScorePercent}
        questions={exam.questions}
        durationMinutes={Math.min(15, exam.officialDurationMinutes)}
      />

      {/* Programmatic Topic Drills */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 no-print">
        <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
          <BookOpen className="h-4 w-4" />
          <span>Práctica enfocada por tema</span>
        </div>
        <h2 className="text-xl font-extrabold text-slate-900">
          Refuerza los bloques clave de {exam.shortTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-600 mb-5">
          Elige un bloque temático específico para entrenar tus puntos débiles antes del simulacro completo.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {topics.map((drill) => (
            <Link
              key={drill.topicSlug}
              href={`/simulacros/${exam.slug}/tema/${drill.topicSlug}`}
              className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-blue-400 hover:bg-blue-50/40 transition-all"
            >
              <div className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700">
                {drill.topicName}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {drill.questions.length} preguntas con explicación
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                <span>Practicar este tema</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            ¿Quieres ir directo a las preguntas donde más aspirantes suspenden?
          </p>
          <Link
            href={`/simulacros/${exam.slug}/preguntas-trampa`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-extrabold text-amber-900 hover:bg-amber-100 transition-colors"
          >
            <span>Ver Preguntas Trampa de {exam.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Official Tips + Contextual Offer */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Lightbulb className="h-4 w-4" />
            <span>Claves para aprobar a la primera</span>
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 mb-4">
            Consejos oficiales para {exam.shortTitle} ({exam.year})
          </h2>
          <ul className="space-y-3">
            {exam.officialTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Contextual Monetization Slot (clean & non-intrusive) */}
        <aside
          id="recursos-pro"
          className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white flex flex-col justify-between"
        >
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider">
              {exam.contextualOffer.badge}
            </span>
            <h3 className="mt-3 text-lg font-extrabold leading-snug">
              {exam.contextualOffer.title}
            </h3>
            <p className="mt-2 text-sm text-blue-100 leading-relaxed">
              {exam.contextualOffer.description}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={`/simulacros/${exam.slug}/preguntas-trampa`}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-blue-700 hover:bg-blue-50 transition-colors"
            >
              <span>{exam.contextualOffer.ctaLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-2 text-[11px] text-blue-200 text-center">
              Guía gratuita actualizada {exam.year}
            </p>
          </div>
        </aside>
      </div>

      {/* FAQs */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 no-print">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
          <HelpCircle className="h-4 w-4" />
          <span>Preguntas frecuentes</span>
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-5">
          Dudas comunes sobre {exam.shortTitle}
        </h2>
        <div className="divide-y divide-slate-100">
          {exam.faqs.map((faq, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Exams */}
      {related.length > 0 && (
        <section className="mt-10 no-print">
          <h2 className="text-xl font-extrabold text-slate-900 mb-4">
            Otros simulacros que te pueden interesar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <ExamCard key={rel.slug} exam={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
