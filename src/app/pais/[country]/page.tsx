import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  COUNTRIES,
  getCountryInfo,
  getExamsByCountry,
} from "@/lib/exam-factory";
import { ExamCard } from "@/components/ExamCard";

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const info = getCountryInfo(country);
  if (!info) return {};

  return {
    title: `Simulacros Oficiales en ${info.name} 2026 — Gratis`,
    description: `Practica gratis exámenes oficiales de conducción, admisión universitaria y ciudadanía en ${info.name} con preguntas explicadas.`,
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const info = getCountryInfo(country);
  if (!info) notFound();

  const exams = getExamsByCountry(info.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-4">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">
          {info.flag} {info.name}
        </span>
      </nav>

      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {info.flag} Simulacros Oficiales en {info.name} (2026)
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Elige tu prueba oficial en {info.name} y entrena con el porcentaje mínimo de aprobación y
          explicación paso a paso.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <ExamCard key={exam.slug} exam={exam} />
        ))}
      </div>
    </div>
  );
}
