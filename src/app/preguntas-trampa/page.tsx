import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ChevronRight } from "lucide-react";
import { ALL_EXAMS, getTrickQuestionsForExam } from "@/lib/exam-factory";

export const metadata: Metadata = {
  title: "Preguntas Trampa de Exámenes Oficiales 2026 — Guías por País",
  description:
    "Colección verificada de las preguntas trampa más falladas en exámenes de conducir (DGT, DMV, MTC, CONASET, RUNT), admisión universitaria (ICFES, UNAM, EXANI-II, PAES) y ciudadanía.",
};

export default function PreguntasTrampaHubPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-4">
        <Link href="/" className="hover:text-blue-600">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="text-slate-900">Preguntas Trampa</span>
      </nav>

      <div className="mb-8 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>{ALL_EXAMS.length} guías verificadas 2026</span>
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
          Preguntas Trampa de Exámenes Oficiales
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Las preguntas con mayor índice de error en cada examen oficial, explicadas paso a paso y
          listas para practicar antes de tu cita.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ALL_EXAMS.map((exam) => {
          const tricks = getTrickQuestionsForExam(exam);
          return (
            <Link
              key={exam.slug}
              href={`/simulacros/${exam.slug}/preguntas-trampa`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-amber-400 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
                  <span>
                    {exam.countryFlag} {exam.countryName}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                    {tricks.length} trampas clave
                  </span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900 group-hover:text-blue-600">
                  {exam.shortTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{exam.authority}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                <span>Estudiar preguntas trampa</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
