import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://apruebaya.com"),
  title: {
    default: "ApruebaYa — Simulacros de Exámenes Oficiales Gratis (2026)",
    template: "%s | ApruebaYa",
  },
  description:
    "Practica gratis con simulacros cronometrados de exámenes oficiales: licencia de conducir (DGT, DMV, MTC, CONASET, RUNT), admisión universitaria (ICFES, EXANI-II, PAES, EBAU) y ciudadanía (CCSE, USCIS).",
  keywords: [
    "simulacro examen de conducir",
    "test dgt gratis",
    "examen dmv en español",
    "simulacro icfes gratis",
    "simulacro exani ii",
    "test nacionalidad española ccse",
    "examen reglas mtc peru",
    "examen teorico conaset chile",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "ApruebaYa",
    title: "ApruebaYa — Simulacros de Exámenes Oficiales Gratis",
    description:
      "Aprueba a la primera con simulacros reales por país, explicación de cada fallo y repaso inteligente de errores.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={plusJakarta.variable}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
