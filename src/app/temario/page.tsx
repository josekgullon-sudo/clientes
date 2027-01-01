import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { Clara } from "@/components/mascota/clara";
import { FICHAS_TEMARIO, INDICE_TEMARIO } from "@/lib/seo/temario";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { temaDeLanding } from "@/lib/seo/tema-landing";
import { urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_TEMARIO.titulo,
  descripcion: INDICE_TEMARIO.descripcion,
  ruta: INDICE_TEMARIO.ruta,
  keywords: ["temario oposiciones", "temario auxiliar administrativo", "temario policía nacional", "temario correos"],
});

export default function IndiceTemario() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: INDICE_TEMARIO.titulo,
    itemListElement: FICHAS_TEMARIO.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.titulo,
      url: urlAbsoluta(f.ruta),
    })),
  };

  return (
    <>
      <Cabecera />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <div className="flex items-start gap-4">
          <Clara pose="senala" className="size-20 shrink-0" />
          <div>
            <p className="antetitulo">Programa oficial</p>
            <h1 className="mt-2 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
              {INDICE_TEMARIO.h1} <span className="subrayado">{INDICE_TEMARIO.h1Acento}</span>
            </h1>
            <p className="mt-3 text-lg text-pizarra">{INDICE_TEMARIO.entradilla}</p>
            <p className="mt-3 text-pizarra">
              Aquí tienes el temario oficial de cada oposición, con el enlace al test de cada tema. Empieza por tu
              oposición y sigue el orden de los bloques.
            </p>
          </div>
        </div>
        <ul className="mt-8 grid gap-3">
          {FICHAS_TEMARIO.map((f) => (
            <li key={f.ruta}>
              <Link href={f.ruta} className="tarjeta flex min-h-16 items-center gap-3 px-4 py-4 transition hover:border-pino/50">
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ backgroundColor: temaDeLanding(f.oposicion).fondo }}
                >
                  <BookOpen aria-hidden size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">Temario de {f.corto}</span>
                  <span className="cifras text-sm text-pizarra">{f.temas.length} temas del programa</span>
                </span>
                <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Pie />
    </>
  );
}
