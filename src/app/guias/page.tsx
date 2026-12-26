import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CalendarDays, ClipboardList } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { GRUPOS_GUIAS, INDICE_GUIAS, TODAS_LAS_GUIAS } from "@/lib/seo/guias";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { ENLACES_OPOSICIONES, urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_GUIAS.titulo,
  descripcion: INDICE_GUIAS.descripcion,
  ruta: INDICE_GUIAS.ruta,
});

export default function IndiceGuias() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Guías", item: urlAbsoluta("/guias") },
        ],
      },
      {
        "@type": "ItemList",
        name: "Guías para opositar",
        itemListElement: TODAS_LAS_GUIAS.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.h1,
          url: urlAbsoluta(g.ruta),
        })),
      },
    ],
  };

  return (
    <>
      <Cabecera />
      <main className="mx-auto w-full max-w-3xl flex-1 overflow-x-clip px-4 pt-8 pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <p className="antetitulo">Para estudiar con mapa</p>
        <h1 className="mt-3 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
          Guías para opositar
        </h1>
        <p className="mt-4 text-lg text-pizarra">
          Cómo es el examen, qué te piden, cómo se arma el sueldo y cómo hacer test cuando cada error resta.
        </p>

        <Link href="/calculadora-nota" className="tarjeta mt-8 flex min-h-20 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
            <Calculator aria-hidden size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-black">Calculadora de nota</span>
            <span className="mt-1 block text-sm text-pizarra">Aciertos, fallos y penalización. Nota sobre 10 al momento.</span>
          </span>
          <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
        </Link>

        <Link href="/convocatorias" className="tarjeta mt-3 flex min-h-20 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
            <ClipboardList aria-hidden size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-black">Convocatorias y notas de corte</span>
            <span className="mt-1 block text-sm text-pizarra">Estado oficial, plazos y cómo se calcula el corte de cada oposición.</span>
          </span>
          <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
        </Link>

        <Link href="/plan-estudio" className="tarjeta mt-3 flex min-h-20 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
            <CalendarDays aria-hidden size={22} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-black">Plan de estudio</span>
            <span className="mt-1 block text-sm text-pizarra">Tres vueltas, calendario semanal y el temario real de tu oposición.</span>
          </span>
          <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
        </Link>

        <div className="mt-10 flex flex-col gap-10">
          {GRUPOS_GUIAS.map((grupo) => {
            const guias = TODAS_LAS_GUIAS.filter((g) => g.grupo === grupo);
            if (guias.length === 0) return null;
            return (
              <section key={grupo} aria-labelledby={`grupo-${grupo}`}>
                <h2 id={`grupo-${grupo}`} className="font-display text-2xl font-extrabold">
                  {grupo}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {guias.map((g) => (
                    <li key={g.slug}>
                      <Link href={g.ruta} className="tarjeta flex min-h-20 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
                        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                          <BookOpen aria-hidden size={22} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-lg font-black">{g.h1}</span>
                          <span className="mt-1 line-clamp-2 block text-sm text-pizarra">{g.entradilla}</span>
                        </span>
                        <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <section aria-labelledby="landings" className="mt-12">
          <h2 id="landings" className="font-display text-2xl font-extrabold">
            Elige tu oposición
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {ENLACES_OPOSICIONES.map((o) => (
              <li key={o.href}>
                <Link href={o.href} className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-filete bg-superficie px-4 font-semibold hover:border-pino/50">
                  {o.nombre}
                  <ArrowRight aria-hidden size={16} className="text-pino" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Pie />
    </>
  );
}
