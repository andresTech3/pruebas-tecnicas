"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Clapperboard,
  Copy,
  DollarSign,
  Factory,
  Film,
  Globe2,
  Layers,
  LogOut,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { ReelScriptItem } from "@/lib/types";

interface FactoryStats {
  flagshipExams: number;
  topicDrills: number;
  categoryHubs: number;
  countryHubs: number;
  totalIndexableUrls: number;
  totalQuestions: number;
  trickQuestions: number;
  reelScriptsReady: number;
}

interface LiveAnalytics {
  totalViews: number;
  totalStarts: number;
  totalCompletions: number;
  totalPassed: number;
  bySlug: Record<string, { views: number; starts: number; completions: number }>;
  byCountry: Record<string, number>;
  byReferrer: Record<string, number>;
  recentEvents: Array<{
    timestamp: string;
    type: string;
    slug: string;
    country: string;
    score?: number;
  }>;
}

type TabId = "visitas" | "fabrica" | "ingresos" | "reels";

const QUEUED_BATCHES = [
  "DMV New Jersey, Arizona y Georgia en Español",
  "Examen de Conducir El Salvador y Honduras",
  "Examen de Conducir Paraguay y Bolivia",
  "Simulacro UAM y BUAP México",
  "Simulacro Universidad Nacional (UNAL) Colombia",
  "Certificación CompTIA Security+ y Azure AZ-900",
];

export function FactoryDashboard({
  stats,
  reelScripts,
  publishedSlugs,
}: {
  stats: FactoryStats;
  reelScripts: ReelScriptItem[];
  publishedSlugs: Array<{ slug: string; title: string; countryFlag: string; questions: number }>;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("visitas");
  const [analytics, setAnalytics] = useState<LiveAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleLogout = async () => {
    await fetch("/api/admin-auth", { method: "DELETE" });
    router.refresh();
  };

  // Optional goal calculator (explicitly separated from real $0.00 revenue)
  const [dailyVisits, setDailyVisits] = useState<number>(2500);
  const [adsenseCpm, setAdsenseCpm] = useState<number>(3.5);
  const [proConversionPct, setProConversionPct] = useState<number>(0.4);
  const [proPrice, setProPrice] = useState<number>(9);
  const [affiliateCtrPct, setAffiliateCtrPct] = useState<number>(1.2);
  const [affiliateCpc, setAffiliateCpc] = useState<number>(0.25);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/analytics", { cache: "no-store" });
      if (res.ok) {
        setAnalytics(await res.json());
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const adDaily = (dailyVisits / 1000) * adsenseCpm;
  const affDaily = dailyVisits * (affiliateCtrPct / 100) * affiliateCpc;
  const proDaily = dailyVisits * (proConversionPct / 100) * proPrice;
  const totalDaily = adDaily + affDaily + proDaily;
  const totalMonthly = totalDaily * 30;
  const totalYearly = totalDaily * 365;

  const copyScript = async (item: ReelScriptItem) => {
    const scriptText = [
      `HOOK (0-3s): ${item.hook}`,
      `PREGUNTA (3-8s): ${item.questionText}`,
      `OPCIONES: A) ${item.options[0]} | B) ${item.options[1]} | C) ${item.options[2]} | D) ${item.options[3]}`,
      `CUENTA REGRESIVA (8-12s): 5... 4... 3... 2... 1...`,
      `RESPUESTA (12-15s): ¡La correcta es ${item.correctLetter}! ${item.explanation}`,
      `CTA FINAL: Comenta "${item.ctaKeyword}" y te mando el simulacro gratis de ${item.examShortTitle} por DM.`,
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(scriptText);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const passRate =
    analytics && analytics.totalCompletions > 0
      ? Math.round((analytics.totalPassed / analytics.totalCompletions) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold text-white uppercase tracking-wider">
            <Factory className="h-3.5 w-3.5 text-blue-400" />
            <span>Centro de Control · Reto de 7 Días con Antigravity</span>
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Mi Fábrica — ApruebaYa
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitorea tráfico real, producción SEO programática, proyección de ingresos y guiones de Reels.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={loadAnalytics}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Actualizar datos</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Salir</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-7">
        {[
          { id: "visitas", label: "Visitas y Simulacros", icon: Activity },
          { id: "fabrica", label: "Fábrica SEO (Kanban)", icon: Layers },
          { id: "ingresos", label: "Ingresos & Simulador", icon: DollarSign },
          { id: "reels", label: "Fábrica de Reels", icon: Clapperboard },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as TabId)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: VISITAS REALES */}
      {tab === "visitas" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-semibold text-slate-500">Visitas a simulacros</div>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tabular-nums">
                {analytics?.totalViews ?? 0}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-emerald-600">
                Telemetría real en vivo
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-semibold text-slate-500">Simulacros iniciados</div>
              <div className="mt-1 text-3xl font-extrabold text-blue-600 tabular-nums">
                {analytics?.totalStarts ?? 0}
              </div>
              <div className="mt-1 text-[11px] text-slate-400">Eventos reales</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-semibold text-slate-500">Completados</div>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tabular-nums">
                {analytics?.totalCompletions ?? 0}
              </div>
              <div className="mt-1 text-[11px] text-slate-400">
                Tasa de aprobación: {passRate}%
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-semibold text-slate-500">URLs indexables</div>
              <div className="mt-1 text-3xl font-extrabold text-emerald-600 tabular-nums">
                {stats.totalIndexableUrls}
              </div>
              <div className="mt-1 text-[11px] text-slate-400">
                {stats.flagshipExams} exámenes + {stats.topicDrills} temas
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <BarChart3 className="h-4 w-4 text-blue-600" />
                Top Simulacros por Tráfico Real
              </h2>
              {analytics && Object.keys(analytics.bySlug).length > 0 ? (
                <div className="space-y-2.5">
                  {Object.entries(analytics.bySlug)
                    .sort((a, b) => b[1].views - a[1].views)
                    .slice(0, 8)
                    .map(([slug, s]) => (
                      <div
                        key={slug}
                        className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                      >
                        <Link
                          href={`/simulacros/${slug}`}
                          className="font-bold text-slate-800 hover:text-blue-600 truncate pr-3"
                        >
                          /simulacros/{slug}
                        </Link>
                        <span className="shrink-0 font-extrabold text-slate-700 tabular-nums">
                          {s.views} vistas · {s.completions} fin
                        </span>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Aún no hay visitas registradas. Abre cualquier simulacro y responde algunas
                  preguntas para ver la telemetría real aquí al instante.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <Globe2 className="h-4 w-4 text-emerald-600" />
                Tráfico por País y Fuente
              </h2>
              {analytics && Object.keys(analytics.byCountry).length > 0 ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                      Por país
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(analytics.byCountry).map(([country, count]) => (
                        <span
                          key={country}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700"
                        >
                          {country}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                      Por origen
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(analytics.byReferrer).map(([ref, count]) => (
                        <span
                          key={ref}
                          className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800"
                        >
                          {ref}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Los orígenes (Google Orgánico, Reels, Directo, Buscadores IA) aparecerán aquí en
                  cuanto entren las primeras visitas.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FABRICA KANBAN */}
      {tab === "fabrica" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-extrabold text-blue-950">
                Pipeline de Producción Antigravity (Día 1 Activo)
              </h2>
              <p className="mt-1 text-xs text-blue-800">
                Cada examen oficial añadido al motor genera automáticamente su página principal,
                sus prácticas por tema, JSON-LD, sitemap XML y guiones de Reels. Valida cada lote
                con <code className="rounded bg-white px-1.5 py-0.5 font-mono">npm run factory:qa</code>.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
              <CheckCircle2 className="h-3.5 w-3.5" />
              QA Verde · {stats.totalQuestions} preguntas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* En cola */}
            <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase text-slate-700">En cola (Día 2)</span>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                  {QUEUED_BATCHES.length}
                </span>
              </div>
              <div className="space-y-2">
                {QUEUED_BATCHES.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Construyendo */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase text-blue-800">Construyendo</span>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                  1
                </span>
              </div>
              <div className="rounded-xl border border-blue-200 bg-white p-3 text-xs">
                <div className="font-bold text-slate-900">Motor de expansión a 500+ URLs</div>
                <p className="mt-1 text-slate-500">
                  Generación de lotes regionales y simulacros específicos por estado/provincia.
                </p>
              </div>
            </div>

            {/* QA Automático */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase text-amber-800">QA Automático</span>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  OK
                </span>
              </div>
              <div className="rounded-xl border border-amber-200 bg-white p-3 text-xs space-y-1.5 text-slate-700">
                <div className="font-bold text-slate-900">Validaciones activas:</div>
                <div>• Slugs únicos y sin colisiones</div>
                <div>• 4 opciones exactas por pregunta</div>
                <div>• Índice de respuesta válido (0–3)</div>
                <div>• Explicaciones y FAQs completas</div>
              </div>
            </div>

            {/* Publicadas */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase text-emerald-800">Publicadas</span>
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                  {publishedSlugs.length}
                </span>
              </div>
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                {publishedSlugs.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/simulacros/${item.slug}`}
                    className="block rounded-xl border border-emerald-200/80 bg-white p-2.5 text-xs hover:border-emerald-400"
                  >
                    <div className="font-bold text-slate-900 truncate">
                      {item.countryFlag} {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {item.questions} preguntas · 3 temas
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INGRESOS REALES + CALCULADORA DE METAS */}
      {tab === "ingresos" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ingresos Reales Confirmados (Hoy)
              </div>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tabular-nums">
                $0.00 USD
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Aún no hay pasarela de pagos, AdSense ni afiliados conectados. Aquí solo verás
                dinero real cuando conectes tus cuentas de monetización.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              Monetización pendiente
            </span>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <strong>Calculadora de Metas (solo referencia matemática, NO son ingresos reales):</strong>{" "}
            Úsala únicamente para estimar cuántas visitas reales necesitarías en el futuro.
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Día 12 (2.500 visitas/día)", visits: 2500 },
              { label: "Escala Media (10.000/día)", visits: 10000 },
              { label: "Meta $179+/día (20.000/día)", visits: 20000 },
              { label: "Escala Video (44.750/día)", visits: 44750 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setDailyVisits(preset.visits)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  dailyVisits === preset.visits
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Big Projection Output */}
            <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ingreso Diario Proyectado ({dailyVisits.toLocaleString("es-ES")} visitas/día)
              </div>
              <div className="mt-2 text-4xl sm:text-5xl font-extrabold text-emerald-600 tabular-nums">
                ${totalDaily.toFixed(2)} USD{" "}
                <span className="text-base font-bold text-slate-400">/ día</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-6 text-sm font-bold text-slate-700 tabular-nums">
                <span>${Math.round(totalMonthly).toLocaleString("es-ES")} / mes</span>
                <span>${Math.round(totalYearly).toLocaleString("es-ES")} / año</span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-100">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-[11px] font-bold uppercase text-slate-500">
                    Anuncios AdSense
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums">
                    ${adDaily.toFixed(2)}/día
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    CPM ${adsenseCpm.toFixed(2)}
                  </div>
                </div>

                <div className="rounded-xl bg-blue-50/70 p-4">
                  <div className="text-[11px] font-bold uppercase text-blue-700">
                    Afiliación Contextual
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-blue-900 tabular-nums">
                    ${affDaily.toFixed(2)}/día
                  </div>
                  <div className="text-[11px] text-blue-700 mt-0.5">
                    {affiliateCtrPct}% CTR × ${affiliateCpc.toFixed(2)}
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50/70 p-4">
                  <div className="text-[11px] font-bold uppercase text-emerald-700">
                    Pase Pro (${proPrice})
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-emerald-900 tabular-nums">
                    ${proDaily.toFixed(2)}/día
                  </div>
                  <div className="text-[11px] text-emerald-700 mt-0.5">
                    {proConversionPct}% conv. directa
                  </div>
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900">
                Ajustar variables
              </h3>

              <div>
                <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Visitas diarias</span>
                  <span className="tabular-nums">{dailyVisits.toLocaleString("es-ES")}</span>
                </label>
                <input
                  type="range"
                  min={500}
                  max={60000}
                  step={500}
                  value={dailyVisits}
                  onChange={(e) => setDailyVisits(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>AdSense CPM (USD)</span>
                  <span className="tabular-nums">${adsenseCpm.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={adsenseCpm}
                  onChange={(e) => setAdsenseCpm(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Conversión Pase Pro (%)</span>
                  <span className="tabular-nums">{proConversionPct.toFixed(1)}%</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={0.1}
                  value={proConversionPct}
                  onChange={(e) => setProConversionPct(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Precio Pase Pro (USD)</span>
                  <span className="tabular-nums">${proPrice}</span>
                </label>
                <input
                  type="range"
                  min={5}
                  max={29}
                  step={1}
                  value={proPrice}
                  onChange={(e) => setProPrice(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>Afiliación CTR / CPC</span>
                  <span className="tabular-nums">
                    {affiliateCtrPct}% / ${affiliateCpc.toFixed(2)}
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={affiliateCtrPct}
                    onChange={(e) => setAffiliateCtrPct(Number(e.target.value))}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold"
                  />
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    max="5"
                    value={affiliateCpc}
                    onChange={(e) => setAffiliateCpc(Number(e.target.value))}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FABRICA DE REELS */}
      {tab === "reels" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-violet-800">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Fábrica 2 · Base lista para Día 6–7</span>
              </div>
              <h2 className="mt-1 text-base font-extrabold text-slate-900">
                {reelScripts.length} Guiones de Reels / TikTok generados automáticamente desde preguntas trampa
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Formato viral de 15 segundos: Gancho (3s) → Pregunta + 4 opciones (5s) → Cuenta
                regresiva → Explicación + CTA &quot;Comenta TEST&quot; para enviar el link por DM.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white">
              <Film className="h-4 w-4" />
              Listos para renderizar
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reelScripts.map((script) => (
              <div
                key={script.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {script.countryFlag} {script.examShortTitle}
                    </span>
                    <span className="text-[11px] font-bold text-violet-700">
                      CTA: Comenta &quot;{script.ctaKeyword}&quot;
                    </span>
                  </div>

                  <p className="text-xs font-extrabold text-blue-700 bg-blue-50 rounded-lg px-3 py-2 mb-2.5">
                    HOOK: {script.hook}
                  </p>
                  <p className="text-sm font-bold text-slate-900 leading-snug">
                    {script.questionText}
                  </p>
                  <p className="mt-2 text-xs text-emerald-700 font-semibold">
                    Respuesta {script.correctLetter}: {script.correctAnswerText}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {script.explanation}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/simulacros/${script.examSlug}`}
                    className="text-xs font-bold text-slate-500 hover:text-blue-600"
                  >
                    Ver simulacro →
                  </Link>
                  <button
                    type="button"
                    onClick={() => copyScript(script)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copiedId === script.id ? "¡Guion copiado!" : "Copiar guion"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
