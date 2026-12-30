import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, ListChecks, Scale } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Pie } from "@/components/pie";
import { TestConIntro } from "@/components/test/test-con-intro";
import { MuestraPreguntas } from "@/components/seo/muestra-preguntas";
import { NavVecinos } from "@/components/seo/nav-vecinos";
import type { PaginaPublica } from "@/lib/seo/banco";
import { landingDePaginaPublica } from "@/lib/seo/navegacion";
import { deNorma, introLey, introLeyOposiciones } from "@/lib/seo/textos";
import { BandaOposicion } from "@/components/seo/banda-oposicion";
import { CtaBanco } from "@/components/seo/cta-banco";
import { encuadreDePagina } from "@/lib/seo/conversion";
import { ExploraSitio } from "@/components/seo/explora-sitio";
import { CabeceraPrueba } from "@/components/seo/cabecera-prueba";
import { ClaraDice } from "@/components/mascota/bocadillo";
import { ANCHO_ESCRITORIO } from "@/lib/ui/ancho-escritorio";
import { GUIA_POR_LEY } from "@/lib/seo/guias-normas";
import { LANDING_OPOSICION, SLUG_POR_CORTO, urlAbsoluta } from "@/lib/sitio";

export function PaginaLey({
  pagina,
  otras,
}: {
  pagina: PaginaPublica;
  otras: { slug: string; nombre: string; total: number }[];
}) {
  const ley = pagina.ley;
  if (!ley) return null;

  const otras_opos = pagina.oposiciones.length > 0;
  const parrafos = otras_opos
    ? introLeyOposiciones({
        nombre: ley.nombre,
        nombreCorto: ley.nombreCorto,
        fecha: ley.fecha,
        total: pagina.totalBanco,
        enPagina: pagina.preguntas.length,
        articulos: pagina.articulos,
        oposiciones: pagina.oposiciones,
      })
    : introLey({
        nombre: ley.nombre,
        nombreCorto: ley.nombreCorto,
        fecha: ley.fecha,
        total: pagina.totalBanco,
        enPagina: pagina.preguntas.length,
        articulos: pagina.articulos,
        temas: pagina.temasRelacionados,
        slug: pagina.slug,
      });

  const faq = [
    {
      q: `¿Cuántas preguntas hay ${deNorma(ley.nombreCorto)}?`,
      a: `En el banco hay ${pagina.totalBanco} validadas. Esta página enseña hasta ${pagina.preguntas.length}, en tandas de diez, y cambian cada semana. Con una cuenta sigues con el resto.`,
    },
    {
      q: "¿Sirve si cambia la convocatoria?",
      a: "Las preguntas citan el artículo del BOE. Si una reforma cambia el texto, manda el consolidado oficial. Actualizamos el banco cuando cambia la norma.",
    },
    {
      q: "¿Estas preguntas son las del examen?",
      a: `No. Son de práctica, alineadas con el temario de ${otras_opos ? pagina.oposiciones.join(", ") : "Auxiliar Administrativo"}. El examen lo pone la Administración. No somos una web oficial.`,
    },
    {
      q: "¿Tengo que registrarme?",
      a: "No para estos test. Puedes hacer hasta tres tandas de diez. Si creas una cuenta gratuita, guardamos los fallos y puedes repasarlos, con treinta preguntas al día.",
    },
  ];

  const landing = landingDePaginaPublica(pagina);
  const encuadre = encuadreDePagina(pagina);
  const guiaNorma = GUIA_POR_LEY[pagina.slug];
  const jsonLd = [
    pagina.preguntas.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "Quiz",
          name: pagina.h1,
          educationalLevel: "Oposiciones",
          url: urlAbsoluta(`/test/${pagina.slug}`),
          about: { "@type": "Legislation", name: ley.nombre },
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
        { "@type": "ListItem", position: 3, name: ley.nombreCorto, item: urlAbsoluta(`/test/${pagina.slug}`) },
      ],
    },
  ].filter(Boolean);

  const iconos = [
    { icono: ListChecks, texto: `Hasta ${pagina.preguntas.length}` },
    { icono: BookOpen, texto: "Artículo del BOE" },
    { icono: Scale, texto: "Sin registro" },
  ];

  const cuerpo = (
    <>
      <Cabecera />
      <main className={`mx-auto w-full max-w-lectura flex-1 px-4 pt-8 pb-32 lg:pb-16 ${ANCHO_ESCRITORIO}`}>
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
          <ChevronRight aria-hidden size={14} />
          <span>{ley.nombreCorto}</span>
        </nav>

        <BandaOposicion encuadre={encuadre} />
        <CabeceraPrueba
          antetitulo={otras_opos ? pagina.oposiciones.join(" · ") : "Auxiliar Administrativo del Estado"}
          titulo={pagina.h1}
          intro={parrafos[0]}
          rasgos={iconos}
          puedeEmpezar={pagina.preguntas.length > 0}
          claseBloque="mt-8"
          claseAntetitulo="antetitulo"
          claseTitulo="mt-3 font-display text-[1.85rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.6rem]"
          claseIntro="mt-4 text-lg leading-relaxed text-pizarra lg:max-w-3xl"
          movil={
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {iconos.map(({ icono: Icono, texto }) => (
                <li
                  key={texto}
                  className="flex flex-col items-center gap-2 rounded-2xl border-2 border-filete bg-superficie px-2 py-3 text-center text-xs font-bold"
                >
                  <Icono aria-hidden size={18} className="text-pino" />
                  {texto}
                </li>
              ))}
            </ul>
          }
        />

        <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-10">
        <div className="flex max-w-3xl flex-col gap-4 text-[1.05rem] leading-relaxed text-pizarra">
          {parrafos.slice(1).map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>

        {pagina.articulos.length > 0 && (
          <section aria-labelledby="cae" className="mt-10 lg:sticky lg:top-24 lg:mt-0">
            <h2 id="cae" className="text-lg font-bold">
              Qué cae en el examen
            </h2>
            <p className="mt-2 text-pizarra">Artículos que más se preguntan ahora en el banco validado.</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pagina.articulos.map((a) => (
                <li
                  key={a.articulo}
                  className="cifras inline-flex min-h-11 items-center rounded-full border-2 border-filete bg-superficie px-4 text-sm font-bold"
                >
                  Art. {a.articulo}
                  <span className="ml-2 font-semibold text-pizarra">{a.veces}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        </div>

        {pagina.preguntas.length > 0 && (
          <section aria-labelledby="muestra" className="mt-12">
            <h2 id="muestra" className="font-display text-2xl font-extrabold">
              Prueba el primer test gratis
            </h2>
            <p className="mt-2 text-pizarra">Abre cada una para ver la respuesta, la explicación y el artículo.</p>
            <MuestraPreguntas preguntas={pagina.preguntas.slice(0, 10)} />
          </section>
        )}

        <CtaBanco totalBanco={pagina.totalBanco} muestra={pagina.preguntas.length} oposicion={encuadre.oposicionCta} />

        {pagina.slug === "ley-7-1985" && (
          <section aria-labelledby="aclara-ley" className="mt-12">
            <h2 id="aclara-ley" className="font-display text-2xl font-extrabold">
              Qué es la Ley 7/1985 y dónde cae
            </h2>
            <div className="mt-4 max-w-3xl">
              <ClaraDice pose="piensa" tamano="size-20">
                Este test ley 7/1985 te sirve para abrir la ley por el artículo. Si quieres el mapa del examen, sigue con la guía.
              </ClaraDice>
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              <li className="tarjeta p-4">
                <p className="text-sm font-bold text-pino">Qué es</p>
                <p className="mt-2 leading-snug">
                  Es la Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local. Fija el marco común de municipios, provincias e islas.
                </p>
              </li>
              <li className="tarjeta p-4">
                <p className="text-sm font-bold text-pino">En qué oposiciones cae</p>
                <p className="mt-2 leading-snug">
                  Entra en Auxiliar, Administrativo, Agente de Hacienda, Tramitación Procesal, Auxilio Judicial y Policía Local de Andalucía, según cada temario.
                </p>
              </li>
              <li className="tarjeta p-4">
                <p className="text-sm font-bold text-pino">Artículos más preguntados</p>
                <p className="mt-2 leading-snug">
                  {pagina.articulos.length > 0
                    ? `En el banco salen ahora sobre todo ${pagina.articulos
                        .slice(0, 3)
                        .map((a) => `el ${a.articulo}`)
                        .join(", ")}. `
                    : ""}
                  En el examen también se preguntan el 3, el 25, el 26 y el 121.
                </p>
              </li>
            </ul>
            {guiaNorma && (
              <p className="mt-4">
                <Link href={guiaNorma.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                  <span className="font-semibold">{guiaNorma.texto}</span>
                  <ArrowRight aria-hidden size={18} className="text-pino" />
                </Link>
              </p>
            )}
          </section>
        )}

        {guiaNorma && pagina.slug !== "ley-7-1985" && (
          <p className="mt-8">
            <Link href={guiaNorma.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
              <span className="font-semibold">{guiaNorma.texto}</span>
              <ArrowRight aria-hidden size={18} className="text-pino" />
            </Link>
          </p>
        )}

        {otras.length > 0 && (
          <section aria-labelledby="otras" className="mt-12">
            <h2 id="otras" className="text-lg font-bold">
              {otras_opos ? "Otras normas" : "Otras leyes del temario"}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {otras.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/test/${l.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-filete bg-superficie px-4 font-semibold transition hover:border-pino/50"
                  >
                    {l.nombre}
                    <ArrowRight aria-hidden size={15} className="text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pagina.temasRelacionados.length > 0 && (
          <section aria-labelledby="temas" className="mt-12">
            <h2 id="temas" className="text-lg font-bold">
              Temas donde entra
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {pagina.temasRelacionados.map((t) => (
                <li key={t.slug}>
                  <Link href={`/test/${t.slug}`} className="enlace inline-flex min-h-11 items-center">
                    {t.oposicion ? `${t.oposicion} · ` : ""}Tema {t.numero}. {t.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pagina.dondeSePregunta.length > 0 && (
          <section aria-labelledby="oposiciones-norma" className="mt-12">
            <h2 id="oposiciones-norma" className="text-lg font-bold">
              Oposiciones donde entra
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {pagina.dondeSePregunta.map((nombre) => {
                const slug = SLUG_POR_CORTO[nombre];
                if (!slug) return null;
                return (
                  <li key={nombre}>
                    <Link
                      href={LANDING_OPOSICION[slug]}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-filete bg-superficie px-4 font-semibold transition hover:border-pino/50 hover:text-pino"
                    >
                      {nombre} <ArrowRight aria-hidden size={15} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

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

  if (pagina.preguntas.length === 0) return cuerpo;

  return (
    <TestConIntro
      preguntas={pagina.preguntas}
      salirA={`/test/${pagina.slug}`}
      origen={pagina.slug}
      siguiente={pagina.siguiente}
      conversion={{ totalBanco: pagina.totalBanco, muestra: pagina.preguntas.length, oposicion: encuadre.oposicionCta }}
      analitica={{
        oposicion: encuadre.oposicionCta ?? pagina.oposicion?.slug ?? "aux-age",
        tema: pagina.slug,
      }}
    >
      {cuerpo}
    </TestConIntro>
  );
}
