import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Shield, Stamp } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { GUIAS, INDICE_GUIAS } from "@/lib/seo/guias";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { ENLACES_OPOSICIONES, urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_GUIAS.titulo,
  descripcion: INDICE_GUIAS.descripcion,
  ruta: INDICE_GUIAS.ruta,
});

const ICONOS = [Shield, Stamp, BookOpen];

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
        itemListElement: GUIAS.map((g, i) => ({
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
          Cómo es el examen, cómo repartir el temario y cómo hacer test cuando cada error resta. Sin rodeos.
        </p>

        <ul className="mt-8 flex flex-col gap-3">
          {GUIAS.map((g, i) => {
            const Icono = ICONOS[i] ?? BookOpen;
            return (
              <li key={g.slug}>
                <Link href={g.ruta} className="tarjeta flex min-h-20 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                    <Icono aria-hidden size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-black">{g.h1}</span>
                    <span className="mt-1 line-clamp-2 block text-sm text-pizarra">{g.entradilla}</span>
                  </span>
                  <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                </Link>
              </li>
            );
          })}
        </ul>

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
