import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-20 no-print">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                Aprueba<span className="text-blue-600">Ya</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-500">
              Plataforma independiente de simulacros interactivos para preparar exámenes de conducción, admisión universitaria, ciudadanía y certificaciones oficiales.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Categorías
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/categoria/conducir" className="hover:text-blue-600">
                  Licencia de Conducir
                </Link>
              </li>
              <li>
                <Link href="/categoria/admision" className="hover:text-blue-600">
                  Admisión Universitaria
                </Link>
              </li>
              <li>
                <Link href="/categoria/ciudadania" className="hover:text-blue-600">
                  Ciudadanía y Nacionalidad
                </Link>
              </li>
              <li>
                <Link href="/categoria/certificaciones" className="hover:text-blue-600">
                  Certificaciones IT e Inglés
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Países Populares
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/pais/espana" className="hover:text-blue-600">
                  España (DGT, CCSE, EBAU)
                </Link>
              </li>
              <li>
                <Link href="/pais/mexico" className="hover:text-blue-600">
                  México (CDMX, EXANI-II)
                </Link>
              </li>
              <li>
                <Link href="/pais/colombia" className="hover:text-blue-600">
                  Colombia (RUNT, ICFES)
                </Link>
              </li>
              <li>
                <Link href="/pais/estados-unidos" className="hover:text-blue-600">
                  EE. UU. en Español (DMV, USCIS)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Plataforma
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/preguntas-trampa" className="hover:text-blue-600">
                  Preguntas Trampa
                </Link>
              </li>
              <li>
                <Link href="/pais/peru" className="hover:text-blue-600">
                  Perú (MTC)
                </Link>
              </li>
              <li>
                <Link href="/pais/chile" className="hover:text-blue-600">
                  Chile (CONASET, PAES)
                </Link>
              </li>
              <li>
                <Link href="/pais/argentina" className="hover:text-blue-600">
                  Argentina (CABA)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} ApruebaYa. Herramienta educativa independiente — no afiliada a organismos gubernamentales.
          </p>
          <p>Construido con Antigravity · Reto de 7 Días</p>
        </div>
      </div>
    </footer>
  );
}
