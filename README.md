# ApruebaYa — Reto de 7 Días con Antigravity

Plataforma de **Simulacros de Exámenes Oficiales** (licencia de conducir, admisión universitaria, ciudadanía y certificaciones) construida con arquitectura de **Fábrica SEO Programático + Base de Fábrica de Reels**.

## Estado del Reto (Día 1 Completado)
- **16 exámenes oficiales** en 7 países + Global (DGT España, DMV California/Florida en español, CDMX, Colombia RUNT, MTC Perú, CONASET Chile, CABA Argentina, CCSE, USCIS, ICFES, EXANI-II, PAES, EBAU, AWS CLF-C02, Inglés B2).
- **48 prácticas programáticas por tema** (`/simulacros/[slug]/tema/[topicSlug]`).
- **77 URLs estáticas indexables** con `sitemap.xml`, `robots.txt` y Schema JSON-LD (`Quiz` + `FAQPage`).
- **Simulador interactivo** con Modo Práctica Guiada, Modo Examen Real cronometrado, repaso inteligente de errores, atajos de teclado y reporte imprimible en PDF.
- **Dashboard `/fabrica` ("Mi Fábrica")**: telemetría real en vivo (`/api/analytics`), tablero Kanban de producción, simulador de proyección de ingresos y generador automático de guiones virales para Reels/TikTok.

## Comandos

```bash
npm run dev           # Servidor local en http://localhost:3000
npm run factory:qa    # Valida integridad matemática y SEO de todos los exámenes
npm run factory:stats # Inventario completo de la fábrica
npm run build         # Build estático/SSG de producción para Vercel/Cloudflare
```
