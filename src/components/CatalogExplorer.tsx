"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ExamCategoryId, ExamSpec } from "@/lib/types";
import { CATEGORIES, COUNTRIES } from "@/lib/exam-factory";
import { ExamCard } from "./ExamCard";

export function CatalogExplorer({ exams }: { exams: ExamSpec[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExamCategoryId | "todos">("todos");
  const [country, setCountry] = useState<string>("todos");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exams.filter((exam) => {
      if (category !== "todos" && exam.category !== category) return false;
      if (country !== "todos" && exam.countrySlug !== country) return false;
      if (!q) return true;
      return (
        exam.title.toLowerCase().includes(q) ||
        exam.shortTitle.toLowerCase().includes(q) ||
        exam.authority.toLowerCase().includes(q) ||
        exam.countryName.toLowerCase().includes(q) ||
        exam.summary.toLowerCase().includes(q)
      );
    });
  }, [exams, query, category, country]);

  const hasFilters = query.trim() !== "" || category !== "todos" || country !== "todos";

  return (
    <div id="simulacros" className="scroll-mt-20">
      {/* Search and Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca tu examen: DGT, DMV, ICFES, EXANI-II, MTC, CONASET, CCSE, AWS..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 hidden sm:block shrink-0" />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Filtrar por país"
              className="w-full md:w-48 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-blue-500 focus:bg-white focus:outline-none"
            >
              <option value="todos">Todos los países</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategory("todos")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              category === "todos"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Todos ({exams.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = exams.filter((e) => e.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("todos");
                setCountry("todos");
              }}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-bold text-slate-800">
            No encontramos simulacros con ese filtro.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Prueba buscando por país (España, México, Colombia, EE. UU.) o limpia los filtros.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exam) => (
            <ExamCard key={exam.slug} exam={exam} />
          ))}
        </div>
      )}
    </div>
  );
}
