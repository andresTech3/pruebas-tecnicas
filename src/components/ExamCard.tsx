import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileQuestion } from "lucide-react";
import { ExamSpec } from "@/lib/types";
import { getCategoryInfo } from "@/lib/exam-factory";

export function ExamCard({ exam }: { exam: ExamSpec }) {
  const cat = getCategoryInfo(exam.category);
  return (
    <Link
      href={`/simulacros/${exam.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-400 hover:shadow-md transition-all"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
              cat?.badgeColor || "bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {cat?.shortName}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            {exam.countryFlag} {exam.countryName}
          </span>
        </div>

        <h3 className="text-base font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
          {exam.shortTitle}
        </h3>
        <p className="mt-1.5 text-xs text-slate-500 font-medium">
          {exam.authority}
        </p>
        <p className="mt-2.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {exam.summary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-semibold">
            <FileQuestion className="h-3.5 w-3.5 text-slate-400" />
            {exam.questions.length} preg.
          </span>
          <span className="inline-flex items-center gap-1 font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            {exam.passingScorePercent}%
          </span>
          <span className="inline-flex items-center gap-1 font-semibold">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {exam.officialDurationMinutes}m
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
          Practicar <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
