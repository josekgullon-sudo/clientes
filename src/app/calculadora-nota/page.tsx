import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Pie } from "@/components/pie";
import { CalculadoraNota } from "@/components/seo/calculadora-nota";
import { detalleOposicion } from "@/lib/seo/banco";
import { FAQ_CALCULADORA, INDICE_CALCULADORA, PRESETS_CALCULADORA } from "@/lib/seo/calculadora-nota";
import { oposicionDesdeQueryConvocatoria } from "@/lib/seo/convocatorias";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { SITIO, urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_CALCULADORA.titulo,
  descripcion: INDICE_CALCULADORA.descripcion,
  ruta: INDICE_CALCULADORA.ruta,
  keywords: [
    "calculadora nota oposición",
    "calcular nota test oposición",
    "penalización test oposiciones",
    "nota sobre 10 oposición",
  ],
});

function testsPorOposicion() {
  const tests: Record<string, string> = {};
  for (const p of PRESETS_CALCULADORA) {
    if (!p.oposicion) continue;
    const detalle = detalleOposicion(p.oposicion);
    const tema = detalle.temas[0];
    tests[p.oposicion] = tema ? `/test/${tema.slug}?oposicion=${encodeURIComponent(p.oposicion)}` : (p.landing ?? "/test");
  }
  return tests;
}

export default async function PaginaCalculadoraNota({ searchParams }: PageProps<"/calculadora-nota">) {
  const q = await searchParams;
  const pedido = Array.isArray(q.oposicion) ? q.oposicion[0] : q.oposicion;
  const inicial = oposicionDesdeQueryConvocatoria(pedido) ?? "aux-age";
  const tests = testsPorOposicion();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Calculadora de nota de oposición",
        url: urlAbsoluta(INDICE_CALCULADORA.ruta),
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "es",
        description: INDICE_CALCULADORA.descripcion,
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_CALCULADORA.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Calculadora de nota", item: urlAbsoluta(INDICE_CALCULADORA.ruta) },
        ],
      },
    ],
  };

  return (
    <>
      <Cabecera />
      <main className="flex-1 overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <section className="px-4 pt-8 pb-6">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Migas" className="flex flex-wrap items-center gap-1.5 text-sm text-pizarra">
              <Link href="/" className="hover:text-pino hover:underline">
                Inicio
              </Link>
              <ChevronRight aria-hidden size={14} />
              <span>Calculadora de nota</span>
            </nav>
            <p className="antetitulo mt-6">Herramienta rápida</p>
            <h1 className="mt-2 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
              Calculadora de nota de oposición
            </h1>
            <p className="mt-4 text-lg text-pizarra">
              Pon aciertos y fallos. Ves la nota sobre 10, la puntuación del ejercicio y cuántas respuestas netas te faltan para el 5, el 7
              y el 8.
            </p>
          </div>
        </section>

        <section className="px-4 pb-10">
          <div className="mx-auto max-w-3xl">
            <CalculadoraNota tests={tests} inicial={inicial} />
          </div>
        </section>

        <section aria-labelledby="formula" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-3xl px-4">
            <p className="antetitulo">La cuenta</p>
            <h2 id="formula" className="mt-2 font-display text-3xl font-extrabold">
              Cómo funciona la penalización
            </h2>
            <p className="mt-3 text-pizarra">
              Cada acierto suma 1. Cada error resta una fracción: un tercio, un cuarto o, con tres opciones, un medio. El blanco no suma ni
              resta. La nota sobre 10 es las respuestas netas entre el total, por 10.
            </p>
            <p className="mt-3 text-pizarra">
              Fórmula: (aciertos − fallos × penalización) / preguntas × 10. Si tu convocatoria cambia el número de preguntas o la
              penalización, ajústalos arriba.
            </p>
          </div>
        </section>

        <section aria-labelledby="tabla" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <p className="antetitulo">Por oposición</p>
            <h2 id="tabla" className="mt-2 font-display text-3xl font-extrabold">
              Formato habitual de cada examen
            </h2>
            <div className="tarjeta mt-6 overflow-hidden">
              <ul className="divide-y divide-filete md:hidden">
                {PRESETS_CALCULADORA.filter((p) => p.id !== "personalizada").map((p) => (
                  <li key={p.id} className="px-4 py-3">
                    <p className="font-bold">{p.nombre}</p>
                    <p className="mt-1 text-sm text-pizarra">
                      {p.preguntas} preguntas · resta {p.etiquetaPenalizacion} · {p.etiquetaEscala}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-papel-hundido text-pizarra">
                    <tr>
                      <th className="px-4 py-3 font-bold">Oposición</th>
                      <th className="px-4 py-3 font-bold">Preguntas</th>
                      <th className="px-4 py-3 font-bold">Penalización</th>
                      <th className="px-4 py-3 font-bold">Escala</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRESETS_CALCULADORA.filter((p) => p.id !== "personalizada").map((p) => (
                      <tr key={p.id} className="border-t border-filete">
                        <td className="px-4 py-3 font-semibold">{p.nombre}</td>
                        <td className="cifras px-4 py-3">{p.preguntas}</td>
                        <td className="px-4 py-3">{p.etiquetaPenalizacion}</td>
                        <td className="px-4 py-3">{p.etiquetaEscala}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-filete px-4 py-3 text-sm text-pizarra">
                Fuentes: BOE-A-2025-26262, BOE-A-2025-27056, BOE-A-2025-27053, BOE-A-2026-15055, BOE-A-2026-9982 y Decreto 8/2026. Contrasta siempre la convocatoria vigente.
              </p>
            </div>
            <p className="mt-4">
              <Link href="/convocatorias" className="enlace">
                Ver convocatorias, fechas de examen y notas de corte
              </Link>
            </p>
            <ul className="mt-6 flex flex-col gap-2">
              {[
                { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
                { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
                { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
                { href: "/plan-estudio", texto: "Plan de estudio por oposición" },
              ].map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                    <span className="font-semibold">{g.texto}</span>
                    <ChevronRight aria-hidden size={18} className="text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque border-t border-filete">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={FAQ_CALCULADORA} />
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
