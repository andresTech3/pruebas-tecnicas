import Link from "next/link";
import { CheckCircle2, Factory, GraduationCap } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 transition-transform group-hover:scale-105">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              Aprueba<span className="text-blue-600">Ya</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight">
              Simulacros Oficiales 2026
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <Link href="/categoria/conducir" className="hover:text-blue-600 transition-colors">
            Conducir
          </Link>
          <Link href="/categoria/admision" className="hover:text-blue-600 transition-colors">
            Admisión
          </Link>
          <Link href="/categoria/ciudadania" className="hover:text-blue-600 transition-colors">
            Ciudadanía
          </Link>
          <Link href="/categoria/certificaciones" className="hover:text-blue-600 transition-colors">
            Certificaciones
          </Link>
          <Link href="/preguntas-trampa" className="hover:text-amber-600 transition-colors">
            Preguntas Trampa
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/fabrica"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-colors"
            title="Panel interno de la Fábrica Antigravity"
          >
            <Factory className="h-3.5 w-3.5" />
            <span>Mi Fábrica</span>
          </Link>
          <Link
            href="/#simulacros"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Empezar gratis</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
