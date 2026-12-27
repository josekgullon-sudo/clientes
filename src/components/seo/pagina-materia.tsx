import Link from "next/link";
import { ArrowRight, BookOpen, Brain, ChevronRight, ListChecks, Monitor, SpellCheck } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Pie } from "@/components/pie";
import { TestConIntro } from "@/components/test/test-con-intro";
import { NavVecinos } from "@/components/seo/nav-vecinos";
import { ExploraSitio } from "@/components/seo/explora-sitio";
import type { PaginaPublica } from "@/lib/seo/banco";
import { BandaOposicion } from "@/components/seo/banda-oposicion";
import { CtaBanco } from "@/components/seo/cta-banco";
import { encuadreDePagina } from "@/lib/seo/conversion";
import { materiaPorSlug } from "@/lib/seo/materias";
import { LANDING_OPOSICION, SLUG_POR_CORTO, urlAbsoluta } from "@/lib/sitio";
import { LETRAS } from "@/lib/test/tipos";
import { CabeceraPrueba } from "@/components/seo/cabecera-prueba";
import { ANCHO_ESCRITORIO } from "@/lib/ui/ancho-escritorio";

const ICONO = {
  psico: Brain,
  ofimatica: Monitor,
  lengua: SpellCheck,
} as const;

export function PaginaMateria({ pagina }: { pagina: PaginaPublica }) {
  const materia = materiaPorSlug(pagina.slug);
  if (!materia) return null;
  const Icono = ICONO[materia.grupo];
  const encuadre = encuadreDePagina(pagina);
  const faq = materia.faq.map((f) =>
    f.q === "¿Cuántas preguntas de psicotécnicos hay?"
      ? {
          ...f,
          a: `En el banco hay ${pagina.totalBanco} preguntas validadas. Esta página enseña hasta ${pagina.preguntas.length}, en tandas de diez, y cambian cada semana. Con una cuenta sigues con el resto.`,
        }
      : f,
  );

  const jsonLd = [
    pagina.preguntas.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "Quiz",
          name: pagina.h1,
          educationalLevel: "Oposiciones",
          url: urlAbsoluta(`/test/${pagina.slug}`),
          about: materia.h1,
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
        { "@type": "ListItem", position: 2, name: "Test", item: urlAbsoluta("/test") },
        { "@type": "ListItem", position: 3, name: pagina.titulo, item: urlAbsoluta(`/test/${pagina.slug}`) },
      ],
    },
  ].filter(Boolean);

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
          <Link href="/test" className="hover:text-pino hover:underline">
            Test
          </Link>
          <ChevronRight aria-hidden size={14} />
          <span>{pagina.titulo}</span>
        </nav>

        <BandaOposicion encuadre={encuadre} />
        <CabeceraPrueba
          antetitulo={materia.antetitulo}
          titulo={pagina.h1}
          intro={materia.resumen}
          rasgos={[
            { icono: ListChecks, texto: `Hasta ${pagina.preguntas.length}` },
            { icono: Icono, texto: `${pagina.totalBanco} en el banco` },
            { icono: BookOpen, texto: "Sin registro" },
          ]}
          puedeEmpezar={pagina.preguntas.length > 0}
          claseBloque="mt-8"
          claseAntetitulo="antetitulo"
          claseTitulo="mt-3 font-display text-[1.85rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.6rem]"
          claseIntro="mt-4 text-lg leading-relaxed text-pizarra lg:max-w-3xl"
          movil={
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {[
                { icono: ListChecks, texto: `Hasta ${pagina.preguntas.length}` },
                { icono: Icono, texto: `${pagina.totalBanco} en el banco` },
                { icono: BookOpen, texto: "Sin registro" },
              ].map(({ icono: Ico, texto }) => (
                <li
                  key={texto}
                  className="flex flex-col items-center gap-2 rounded-2xl border-2 border-filete bg-superficie px-2 py-3 text-center text-xs font-bold"
                >
                  <Ico aria-hidden size={18} className="text-pino" />
                  {texto}
                </li>
              ))}
            </ul>
          }
        />

        {pagina.variantes.length > 0 && (
          <section aria-labelledby="tipos" className="mt-10">
            <h2 id="tipos" className="font-display text-2xl font-extrabold">
              Elige el tipo de ejercicio
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pagina.variantes.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/test/${v.slug}`}
                    className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 transition hover:border-pino/50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                      <Icono aria-hidden size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{v.nombre}</span>
                      <span className="cifras text-sm text-pizarra">{v.total} preguntas validadas</span>
                    </span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pagina.practica.length > 0 && (
          <section aria-labelledby="cae" className="mt-10">
            <h2 id="cae" className="text-lg font-bold">
              Qué vas a practicar
            </h2>
            <ul className="mt-3 grid gap-2 lg:grid-cols-2">
              {pagina.practica.map((t) => (
                <li key={t} className="flex items-start gap-2 rounded-2xl border-2 border-filete bg-superficie px-4 py-3 font-semibold">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-pino" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}

        {pagina.preguntas.length > 0 && (
          <section aria-labelledby="muestra" className="mt-12">
            <h2 id="muestra" className="font-display text-2xl font-extrabold">
              Prueba el primer test gratis
            </h2>
            <p className="mt-2 text-pizarra">Abre cada una para ver la respuesta y la explicación.</p>
            <ol className="mt-4 grid gap-3 lg:grid-cols-2">
              {pagina.preguntas.slice(0, 10).map((p, i) => (
                <li key={p.id}>
                  <details className="group rounded-2xl border-2 border-filete bg-superficie open:bg-papel">
                    <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-4 [&::-webkit-details-marker]:hidden">
                      <span className="cifras grid size-8 shrink-0 place-items-center rounded-full bg-pino-suave text-sm font-extrabold text-pino">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block leading-snug font-semibold">{p.enunciado}</span>
                        <span className="mt-1 block text-sm font-semibold text-pizarra">{p.articulo}</span>
                      </span>
                    </summary>
                    <div className="border-t border-filete px-4 py-4">
                      <p className="text-sm font-bold text-pizarra">La correcta es la {LETRAS[p.correcta]}.</p>
                      <ul className="mt-3 flex flex-col gap-2">
                        {p.opciones.map((opcion, indice) => (
                          <li
                            key={opcion}
                            className={`rounded-xl border px-3 py-2 text-sm leading-snug ${
                              indice === p.correcta ? "border-pino bg-pino-suave font-semibold" : "border-filete"
                            }`}
                          >
                            <span className="cifras mr-2 font-extrabold text-pizarra">{LETRAS[indice]}</span>
                            {opcion}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 font-serif text-[1.0625rem] leading-relaxed">{p.explicacion}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        )}

        <CtaBanco totalBanco={pagina.totalBanco} muestra={pagina.preguntas.length} oposicion={encuadre.oposicionCta} />

        {pagina.dondeSePregunta.length > 0 && (
          <section aria-labelledby="oposiciones-materia" className="mt-12">
            <h2 id="oposiciones-materia" className="text-lg font-bold">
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
