import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ALL_EXAMS,
  CATEGORIES,
  COUNTRIES,
  getFactoryInventoryStats,
} from "@/lib/exam-factory";
import { CatalogExplorer } from "@/components/CatalogExplorer";

export default function HomePage() {
  const stats = getFactoryInventoryStats();

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white via-blue-50/30 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Actualizado 2026 · {stats.totalIndexableUrls} páginas interactivas activas</span>
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Aprueba tu examen oficial{" "}
              <span className="text-blue-600">a la primera</span> con simulacros reales
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Entrena gratis con pruebas cronometradas de <strong>licencia de conducir</strong>,{" "}
              <strong>admisión universitaria</strong>, <strong>ciudadanía</strong> y{" "}
              <strong>certificaciones</strong>. Cada pregunta incluye explicación oficial y modo de
              repaso inteligente de tus errores.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#simulacros"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 transition-colors"
              >
                <span>Elegir mi simulacro gratis</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/simulacros/examen-conducir-espana-dgt"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                <span>Probar Test DGT ahora</span>
              </Link>
            </div>
          </div>

          {/* Key Stats Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                {stats.flagshipExams}
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">
                Exámenes Oficiales
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="text-2xl font-extrabold text-blue-600 tabular-nums">
                {stats.topicDrills}
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">
                Prácticas por Tema
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="text-2xl font-extrabold text-emerald-600 tabular-nums">
                {stats.totalQuestions}
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">
                Preguntas Explicadas
              </div>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                13 países
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">
                LATAM, España y EE. UU.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Catalog */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Catálogo de Simulacros Oficiales
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Filtra por país o categoría y empieza a practicar sin registro obligatorio.
            </p>
          </div>
        </div>

        <CatalogExplorer exams={ALL_EXAMS} />
      </section>

      {/* Browse by Country */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Globe2 className="h-4 w-4" />
            <span>Navegar por país</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">
            Simulacros adaptados a la normativa oficial de tu país
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                href={`/pais/${country.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-bold text-slate-800 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700 transition-colors"
              >
                <span>
                  {country.flag} {country.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-4">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Modo Práctica y Modo Examen Real
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Aprende paso a paso con explicaciones inmediatas o ponte a prueba con cronómetro y el
              porcentaje mínimo oficial de aprobación.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 mb-4">
              <RotateCcw className="h-5 w-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Repaso Inteligente de Errores
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Al terminar, identifica en qué temas fallaste y vuelve a practicar únicamente tus
              preguntas falladas hasta dominar el 100%.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Reporte Imprimible en PDF
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Guarda o imprime el desglose completo de tu simulacro con las explicaciones oficiales
              para repasar sin conexión antes de tu cita.
            </p>
          </div>
        </div>
      </section>

      {/* Categories SEO Summary */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/categoria/${cat.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <Award className="h-5 w-5 text-blue-600" />
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">{cat.name}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
