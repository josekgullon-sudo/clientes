import type { Metadata } from "next";
import Link from "next/link";
import { Bell, CalendarDays, ClipboardList, FileSearch, Landmark } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { HubConvocatorias } from "@/components/seo/hub-convocatorias";
import {
  FAQ_HUB_CONVOCATORIAS,
  FICHAS_CONVOCATORIA,
  INDICE_CONVOCATORIAS,
  REVISION_CONVOCATORIAS,
} from "@/lib/seo/convocatorias";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { SITIO, urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_CONVOCATORIAS.titulo,
  descripcion: INDICE_CONVOCATORIAS.descripcion,
  ruta: INDICE_CONVOCATORIAS.ruta,
  keywords: [
    "convocatorias oposiciones 2026",
    "fecha examen oposiciones",
    "nota de corte oposiciones",
    "cuántas plazas oposiciones 2026",
  ],
});

export default function PaginaConvocatorias() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: INDICE_CONVOCATORIAS.titulo,
        url: urlAbsoluta(INDICE_CONVOCATORIAS.ruta),
        inLanguage: "es",
        description: INDICE_CONVOCATORIAS.descripcion,
        dateModified: "2026-12-26",
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Convocatorias", item: urlAbsoluta(INDICE_CONVOCATORIAS.ruta) },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_HUB_CONVOCATORIAS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ItemList",
        name: "Convocatorias por oposición",
        itemListElement: FICHAS_CONVOCATORIA.map((f, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: f.nombreMiga,
          url: urlAbsoluta(f.ruta),
        })),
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
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight text-tinta md:text-[2.75rem]">
                  {INDICE_CONVOCATORIAS.h1} <span className="subrayado">{INDICE_CONVOCATORIAS.h1Acento}</span>
                </h1>
              </div>
              <Clara pose="piensa" className="size-20 shrink-0" titulo="Clara revisa las convocatorias" />
            </div>
            <p className="mt-4 text-lg text-tinta">{INDICE_CONVOCATORIAS.entradilla}</p>
            <p className="mt-3 text-sm font-semibold text-tinta">Última revisión: {REVISION_CONVOCATORIAS}.</p>
          </div>
        </section>

        <section aria-labelledby="comparativa" className="px-4 pb-10">
          <div className="mx-auto max-w-5xl">
            <h2 id="comparativa" className="font-display text-2xl font-extrabold text-tinta">
              Compara las 8 oposiciones
            </h2>
            <p className="mt-2 text-tinta">Filtra por grupo o por ámbito. Cada ficha enlaza al test, al plan y a la calculadora.</p>
            <div className="mt-6">
              <HubConvocatorias fichas={FICHAS_CONVOCATORIA} />
            </div>
          </div>
        </section>

        <section aria-labelledby="seguir" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="seguir" className="font-display text-3xl font-extrabold text-tinta">
              Cómo seguir tu convocatoria sin perder plazos
            </h2>
            <ol className="mt-6 grid gap-3">
              {[
                {
                  i: Landmark,
                  t: "1. Guarda la sede oficial",
                  d: "El BOE, el BOJA, el INAP, la AEAT, Justicia, Interior o tu ayuntamiento. Ahí salen los plazos de verdad.",
                },
                {
                  i: ClipboardList,
                  t: "2. Marca el último día de instancias",
                  d: "El plazo suele ser de 15 o 20 días hábiles. El último día, entra pronto. Si hay un fallo, aún puedes corregirlo.",
                },
                {
                  i: FileSearch,
                  t: "3. Mira las listas provisionales",
                  d: "Comprueba que estás. Si te excluyen, tienes unos días para subsanar. No esperes a la lista definitiva.",
                },
                {
                  i: CalendarDays,
                  t: "4. Espera la fecha de examen en la fuente oficial",
                  d: "Casi nunca viene en la convocatoria. Suele salir con las listas. Si aquí pone pendiente, es que aún no está publicada.",
                },
                {
                  i: Bell,
                  t: "5. Revisa el corte cuando lo publique el tribunal",
                  d: "El mínimo de las bases no siempre es la nota de plaza. El corte de cada año sale después del examen.",
                },
              ].map((p) => (
                <li key={p.t} className="tarjeta flex gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                    <p.i aria-hidden size={22} />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-black text-tinta">{p.t}</span>
                    <span className="mt-1 block text-tinta">{p.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-tinta">
              El ciclo habitual es oferta de empleo, bases, instancias, listas y examen. Si una fase aún no ha salido, te lo marcamos como pendiente.
            </p>
            <p className="mt-4">
              <Link href="/calculadora-nota" className="enlace">
                Calcular mi nota con la penalización de mi oposición
              </Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold text-tinta">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={FAQ_HUB_CONVOCATORIAS} />
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
