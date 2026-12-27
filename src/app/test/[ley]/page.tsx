import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, ChevronRight, ListChecks } from "lucide-react";
import { Faq } from "@/components/faq";
import { notFound } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { PaginaLey } from "@/components/seo/pagina-ley";
import { PaginaMateria } from "@/components/seo/pagina-materia";
import { BandaOposicion } from "@/components/seo/banda-oposicion";
import { CtaBanco } from "@/components/seo/cta-banco";
import { TestConIntro } from "@/components/test/test-con-intro";
import { NavVecinos } from "@/components/seo/nav-vecinos";
import { ExploraSitio } from "@/components/seo/explora-sitio";
import { encuadreDePagina } from "@/lib/seo/conversion";
import { paginaPublica, rutasPublicas } from "@/lib/seo/banco";
import { descripcionDePaginaPublica, metadatosPublicos, tituloDePaginaPublica } from "@/lib/seo/metadatos";
import { landingDePaginaPublica } from "@/lib/seo/navegacion";
import { parrafosTema, parrafosTemaOposicion } from "@/lib/seo/textos";
import { urlAbsoluta } from "@/lib/sitio";
import { tituloCorto } from "@/lib/tema";
import { CabeceraPrueba } from "@/components/seo/cabecera-prueba";
import { ANCHO_ESCRITORIO } from "@/lib/ui/ancho-escritorio";

export const revalidate = 3600;

export function generateStaticParams() {
  return rutasPublicas().map((r) => ({ ley: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/test/[ley]">): Promise<Metadata> {
  const pagina = paginaPublica((await params).ley);
  if (!pagina) return {};
  return {
    ...metadatosPublicos({
      titulo: tituloDePaginaPublica(pagina),
      descripcion: descripcionDePaginaPublica(pagina),
      ruta: `/test/${pagina.slug}`,
    }),
    robots: pagina.enPreparacion ? { index: true, follow: true } : undefined,
  };
}

export default async function TestLey({ params }: PageProps<"/test/[ley]">) {
  const pagina = paginaPublica((await params).ley);
  if (!pagina || pagina.tipo === "demo") notFound();

  if (pagina.tipo === "materia") return <PaginaMateria pagina={pagina} />;

  if (pagina.tipo === "ley") {
    const ambito = pagina.oposiciones.length > 0 ? "otra" : "aux";
    const otras = rutasPublicas()
      .filter((r) => r.tipo === "ley" && r.slug !== pagina.slug && r.ambito === ambito)
      .map((r) => paginaPublica(r.slug))
      .filter((p) => p && p.totalBanco > 0 && p.ley)
      .map((p) => ({ slug: p!.slug, nombre: p!.ley!.nombreCorto, total: p!.totalBanco }));
    return <PaginaLey pagina={pagina} otras={otras} />;
  }

  const opo = pagina.oposicion;
  const parrafos = pagina.tema && opo
    ? parrafosTemaOposicion({
        oposicion: opo,
        numero: pagina.tema.numero,
        titulo: pagina.tema.titulo,
        bloque: pagina.tema.bloque,
        total: pagina.totalBanco,
        enPagina: pagina.preguntas.length,
        leyes: pagina.leyesRelacionadas,
        articulos: pagina.articulos,
      })
    : pagina.tema
    ? parrafosTema({
        numero: pagina.tema.numero,
        titulo: pagina.tema.titulo,
        bloque: pagina.tema.bloque,
        total: pagina.totalBanco,
        enPagina: pagina.preguntas.length,
        leyes: pagina.leyesRelacionadas,
        articulos: pagina.articulos,
      })
    : [];

  const faq = [
    {
      q: "¿Sirve si cambia la convocatoria?",
      a: "Las preguntas citan el artículo del BOE. Si una reforma cambia el texto, manda el consolidado oficial. Actualizamos el banco cuando cambia la norma, no cuando cambia el rumor de la convocatoria.",
    },
    {
      q: "¿Estas preguntas son las del examen?",
      a: "No. Son preguntas de práctica alineadas con el temario. El examen lo pone la Administración. No somos una web oficial.",
    },
    {
      q: "¿Tengo que registrarme?",
      a: "No para estos test. Puedes hacer hasta tres tandas de diez preguntas. Si creas una cuenta gratuita, guardamos los fallos y puedes repasarlos, con treinta preguntas al día.",
    },
  ];

  const landing = landingDePaginaPublica(pagina);
  const encuadre = encuadreDePagina(pagina);
  const jsonLd = [
    pagina.preguntas.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "Quiz",
          name: pagina.h1,
          educationalLevel: "Oposiciones",
          url: urlAbsoluta(`/test/${pagina.slug}`),
          about: pagina.ley ? { "@type": "Legislation", name: pagina.ley.nombre } : pagina.tema?.titulo,
          hasPart: pagina.preguntas.map((p) => ({
            "@type": "Question",
            name: p.enunciado,
            eduQuestionType: "Multiple choice",
            acceptedAnswer: { "@type": "Answer", text: p.opciones[p.correcta] },
          })),
        }
      : null,
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
        ...(landing
          ? [{ "@type": "ListItem", position: 2, name: landing.nombre, item: urlAbsoluta(landing.href) }]
          : [{ "@type": "ListItem", position: 2, name: "Test", item: urlAbsoluta("/test") }]),
        {
          "@type": "ListItem",
          position: 3,
          name: pagina.titulo,
          item: urlAbsoluta(`/test/${pagina.slug}`),
        },
      ],
    },
  ].filter(Boolean);

  // «de la Ley 39/2015», «del TREBEP», «del tema 3».
  const deQue =
    pagina.tipo === "tema"
      ? `del tema ${pagina.tema?.numero}`
      : pagina.ley?.nombreCorto === "TREBEP"
        ? "del TREBEP"
        : `de la ${pagina.ley?.nombreCorto ?? pagina.titulo}`;
  const entradilla =
    pagina.preguntas.length > 0
      ? `Hasta ${pagina.preguntas.length} preguntas ${deQue}, en tandas de diez, con la respuesta explicada y el artículo exacto del BOE.`
      : null;
  const resto = parrafos;

  const intro = (
    <>
      <Cabecera />
      <main className={`mx-auto w-full max-w-lectura flex-1 px-4 pt-6 pb-32 lg:pb-16 ${ANCHO_ESCRITORIO}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <nav aria-label="Migas" className="flex flex-wrap items-center gap-1.5 text-sm text-pizarra">
          <Link href="/" className="hover:text-pino hover:underline">
            Inicio
          </Link>
          <ChevronRight aria-hidden size={14} />
          {landing ? (
            <Link href={landing.href} className="hover:text-pino hover:underline">
              {landing.nombre}
            </Link>
          ) : (
            <Link href="/test" className="hover:text-pino hover:underline">
              Test
            </Link>
          )}
        </nav>
        <BandaOposicion encuadre={encuadre} />
        <CabeceraPrueba
          antetitulo={opo ? opo.nombre : "Auxiliar Administrativo del Estado"}
          titulo={pagina.h1}
          intro={entradilla}
          rasgos={[
            { icono: ListChecks, texto: `Hasta ${pagina.preguntas.length} preguntas` },
            { icono: BookOpen, texto: "3 test gratis" },
            { icono: Check, texto: "Sin registro" },
          ]}
          puedeEmpezar={pagina.preguntas.length > 0}
          claseBloque="mt-6"
          claseAntetitulo="antetitulo"
          claseTitulo="mt-2 font-display text-[2.25rem] leading-[1.1] font-extrabold md:text-[2.75rem]"
          claseIntro="mt-4 text-lg text-pizarra lg:max-w-3xl"
          movil={
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              {[`Hasta ${pagina.preguntas.length} preguntas`, "3 test gratis", "Sin registro"].map((t) => (
                <li key={t} className="cifras flex items-center gap-1.5 rounded-full border border-filete bg-superficie px-3 py-1.5">
                  <Check aria-hidden size={14} className="text-pino" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          }
        />

        {pagina.preguntas.length > 0 && (
          <section aria-labelledby="preguntas" className="mt-10">
            <h2 id="preguntas" className="text-lg font-bold">
              Qué te vas a encontrar
            </h2>
            <ol className="mt-3 grid gap-3 lg:grid-cols-2">
              {pagina.preguntas.slice(0, 10).map((p, i) => (
                <li key={p.id} className="tarjeta flex gap-3 px-4 py-3.5">
                  <span className="cifras w-6 shrink-0 font-bold text-pizarra">{i + 1}</span>
                  <span className="leading-snug">
                    {p.enunciado}
                    <span className="mt-1 block text-sm font-semibold text-pizarra">
                      Art. {p.articulo}
                      {p.ley ? ` · ${p.ley}` : ""}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {pagina.enPreparacion && (
          <p className="mt-8 rounded-2xl bg-oro-suave p-4 text-oro-texto" role="status">
            Este tema está en preparación. Mientras tanto, practica con los temas que ya tienen preguntas.
          </p>
        )}

        {resto.length > 0 && (
          <section aria-labelledby="sobre" className="mt-12">
            <h2 id="sobre" className="font-display text-2xl font-extrabold">
              Sobre este tema
            </h2>
            {resto.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 max-w-3xl font-serif text-[1.0625rem] leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        )}

        {pagina.temasRelacionados.length > 0 && (
          <section aria-labelledby="temas" className="mt-12">
            <h2 id="temas" className="text-lg font-bold">
              Temas del examen donde entra
            </h2>
            <ul className="mt-3 grid gap-2 lg:grid-cols-2">
              {pagina.temasRelacionados.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/test/${t.slug}`}
                    className="tarjeta flex min-h-14 items-center gap-3 px-4 py-3 transition hover:border-pino/50"
                  >
                    <span className="cifras grid size-9 shrink-0 place-items-center rounded-full bg-pino-suave text-sm font-extrabold text-pino">
                      {t.numero}
                    </span>
                    <span className="line-clamp-2 flex-1 leading-snug font-semibold">{tituloCorto(t.titulo)}</span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pagina.leyesRelacionadas.length > 0 && (
          <section aria-labelledby="leyes" className="mt-12">
            <h2 id="leyes" className="text-lg font-bold">
              Leyes de este tema
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pagina.leyesRelacionadas.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/test/${l.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-filete bg-superficie px-4 font-semibold transition hover:border-pino/50 hover:text-pino"
                  >
                    {l.nombreCorto} <ArrowRight aria-hidden size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <CtaBanco totalBanco={pagina.totalBanco} muestra={pagina.preguntas.length} oposicion={encuadre.oposicionCta} />

        <section aria-labelledby="faq" className="mt-12 max-w-3xl">
          <h2 id="faq" className="text-lg font-bold">
            Preguntas frecuentes
          </h2>
          <div className="mt-3">
            <Faq items={faq} />
          </div>
        </section>

        <NavVecinos anterior={pagina.anterior} siguiente={pagina.siguiente} />
        <ExploraSitio />
      </main>
      <Pie />
    </>
  );

  if (pagina.preguntas.length === 0) return intro;

  return (
    <TestConIntro
      preguntas={pagina.preguntas}
      salirA={`/test/${pagina.slug}`}
      origen={pagina.slug}
      siguiente={pagina.siguiente}
      conversion={{ totalBanco: pagina.totalBanco, muestra: pagina.preguntas.length, oposicion: encuadre.oposicionCta }}
      analitica={{
        oposicion: encuadre.oposicionCta ?? pagina.oposicion?.slug ?? "aux-age",
        tema: pagina.tema ? String(pagina.tema.numero) : pagina.slug,
      }}
    >
      {intro}
    </TestConIntro>
  );
}
