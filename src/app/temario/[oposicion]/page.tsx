import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { Clara } from "@/components/mascota/clara";
import { BotonImprimir } from "@/components/seo/boton-imprimir";
import { FICHAS_TEMARIO, fichaTemario } from "@/lib/seo/temario";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { enlaceRegistro } from "@/lib/seo/conversion";
import { urlAbsoluta } from "@/lib/sitio";
import { trajeDe } from "@/lib/traje";

export const dynamicParams = false;

export function generateStaticParams() {
  return FICHAS_TEMARIO.map((f) => ({ oposicion: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/temario/[oposicion]">): Promise<Metadata> {
  const ficha = fichaTemario((await params).oposicion);
  if (!ficha) return {};
  return metadatosPublicos({
    titulo: ficha.titulo,
    descripcion: ficha.descripcion,
    ruta: ficha.ruta,
  });
}

export default async function PaginaTemario({ params }: PageProps<"/temario/[oposicion]">) {
  const ficha = fichaTemario((await params).oposicion);
  if (!ficha) notFound();

  const bloques = [...new Set(ficha.temas.map((t) => t.bloque))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: ficha.titulo,
    url: urlAbsoluta(ficha.ruta),
    numberOfItems: ficha.temas.length,
    itemListElement: ficha.temas.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Tema ${t.numero}. ${t.titulo}`,
    })),
  };

  return (
    <>
      <Cabecera />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <nav aria-label="Migas" className="flex flex-wrap items-center gap-1.5 text-sm text-pizarra">
          <Link href="/" className="hover:text-pino hover:underline">
            Inicio
          </Link>
          <ChevronRight aria-hidden size={14} />
          <Link href="/temario" className="hover:text-pino hover:underline">
            Temario
          </Link>
        </nav>
        <div className="mt-6 flex items-start gap-4">
          <Clara pose="senala" traje={trajeDe(ficha.oposicion)} className="size-20 shrink-0" />
          <div>
            <p className="antetitulo">{ficha.corto}</p>
            <h1 className="mt-2 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.6rem]">
              Temario de {ficha.corto}
            </h1>
            <p className="mt-3 text-pizarra">{ficha.fuente}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <BotonImprimir />
          <Link href={ficha.landing} className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-pino-boton px-5 font-extrabold text-sobre-pino">
            Test de {ficha.corto}
          </Link>
        </div>
        {bloques.map((bloque) => (
          <section key={bloque} className="mt-10" aria-labelledby={`bloque-${bloque}`}>
            <h2 id={`bloque-${bloque}`} className="font-display text-xl font-extrabold">
              Bloque {bloque}
            </h2>
            <ol className="mt-3 flex flex-col gap-2">
              {ficha.temas
                .filter((t) => t.bloque === bloque)
                .map((t) => (
                  <li key={t.numero} className="rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
                    <p className="font-semibold">
                      <span className="cifras mr-2 text-pizarra">{t.numero}.</span>
                      {t.titulo}
                    </p>
                    {t.hrefTest && (
                      <Link href={t.hrefTest} className="enlace mt-1 inline-flex min-h-11 items-center text-sm">
                        Hacer el test del tema {t.numero}
                      </Link>
                    )}
                  </li>
                ))}
            </ol>
          </section>
        ))}
        <section className="mt-12 rounded-[1.75rem] bg-pino-suave px-5 py-6">
          <h2 className="font-display text-2xl font-extrabold">Guarda el temario y tus fallos</h2>
          <p className="mt-2 text-pizarra">Crea una cuenta gratis. Eliges {ficha.corto} y sigues tema a tema.</p>
          <p className="mt-4">
            <Link href={enlaceRegistro(ficha.oposicion)} className="inline-flex min-h-12 items-center rounded-2xl bg-pino-boton px-5 font-extrabold text-sobre-pino">
              Crear cuenta gratis
            </Link>
          </p>
        </section>
      </main>
      <Pie />
    </>
  );
}
