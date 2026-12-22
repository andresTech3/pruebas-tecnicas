import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  CATEGORIES,
  getCategoryInfo,
  getExamsByCategory,
} from "@/lib/exam-factory";
import { ExamCard } from "@/components/ExamCard";
import { ExamCategoryId } from "@/lib/types";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) return {};

  return {
    title: `Simulacros de ${info.name} Gratis 2026`,
    description: info.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) notFound();

  const exams = getExamsByCategory(info.id as ExamCategoryId);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-4">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">{info.name}</span>
      </nav>

      <div className="mb-8 max-w-3xl">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${info.badgeColor}`}
        >
          {exams.length} simulacros disponibles
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
          Simulacros de {info.name} (2026)
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          {info.description}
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
