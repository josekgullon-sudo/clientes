import Link from "next/link";
import { ArrowRight, BookOpen, Check, ChevronRight, Clock, Target, TriangleAlert } from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { slugPublicoTema } from "@/lib/seo/banco";
import { enlaceRegistro } from "@/lib/seo/conversion";
import type { GuiaSeo } from "@/lib/seo/guias";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import { trajeDe } from "@/lib/traje";

function hrefTest(href: string, oposicion: string) {
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}oposicion=${encodeURIComponent(oposicion)}`;
}

export function PaginaGuia({ guia }: { guia: GuiaSeo }) {
  const tests = guia.tests
    .map((t) => {
      const slug = slugPublicoTema(t.oposicion, t.numero);
      return slug ? { href: hrefTest(`/test/${slug}`, t.oposicion), texto: t.texto } : null;
    })
    .filter((t): t is { href: string; texto: string } => !!t);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guia.h1,
        description: guia.descripcion,
        inLanguage: "es",
        author: { "@type": "Person", name: "José Carlos Gullón Vides", url: urlAbsoluta("/legal/aviso-legal#quienes-somos") },
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
        mainEntityOfPage: urlAbsoluta(guia.ruta),
      },
      {
        "@type": "FAQPage",
        mainEntity: guia.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Guías", item: urlAbsoluta("/guias") },
          { "@type": "ListItem", position: 3, name: guia.nombreLanding, item: urlAbsoluta(guia.ruta) },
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
            <nav aria-label="Migas" className="flex flex-wrap items-center gap-1.5 text-sm text-tinta">
              <Link href="/" className="hover:text-pino hover:underline">
                Inicio
              </Link>
              <ChevronRight aria-hidden size={14} />
              <Link href="/guias" className="hover:text-pino hover:underline">
                Guías
              </Link>
            </nav>
            <p className="antetitulo mt-6">Guía práctica</p>
            <div className="mt-2 flex items-start justify-between gap-3">
              <h1 className="font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">{guia.h1}</h1>
              <Clara pose="senala" traje={trajeDe(guia.oposicion)} className="size-20 shrink-0" titulo="Clara te señala la guía" />
            </div>
            <p className="mt-4 text-lg text-tinta">{guia.entradilla}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {guia.comparativa ? (
                <>
                  <EnlaceBoton href={guia.comparativa.landingA}>
                    Test de {guia.comparativa.nombreA} <ArrowRight aria-hidden size={18} />
                  </EnlaceBoton>
                  <EnlaceBoton href={guia.comparativa.landingB} variante="secundario">
                    Test de {guia.comparativa.nombreB}
                  </EnlaceBoton>
                </>
              ) : (
                <>
                  <EnlaceBoton href={guia.landing}>
                    Ver test de {guia.nombreLanding} <ArrowRight aria-hidden size={18} />
                  </EnlaceBoton>
                  {tests[0] && (
                    <EnlaceBoton href={tests[0].href} variante="secundario">
                      Probar un tema gratis
                    </EnlaceBoton>
                  )}
                </>
              )}
              <EnlaceBoton href={enlaceRegistro(guia.oposicion)} variante="texto">
                Crear cuenta
              </EnlaceBoton>
            </div>
          </div>
        </section>

        <section aria-label="Datos clave" className="px-4 pb-4">
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-3">
            {guia.examen.map((c) => (
              <li key={c.l} className="tarjeta p-4 text-center">
                <p className="cifras font-display text-3xl font-black">{c.n}</p>
                <p className="mt-1 text-sm font-semibold text-tinta">{c.l}</p>
              </li>
            ))}
          </ul>
        </section>

        {guia.bloques.length > 0 && (
          <section aria-labelledby="bloques" className="bloque">
            <div className="mx-auto max-w-3xl px-4">
              <p className="antetitulo">Por bloques</p>
              <h2 id="bloques" className="mt-2 font-display text-3xl font-extrabold">
                {guia.tituloBloques ?? "Organiza el estudio así"}
              </h2>
              <ul className="mt-6 grid gap-3">
                {guia.bloques.map((b) => (
                  <li key={b.titulo} className="tarjeta p-5">
                    <p className="text-sm font-bold text-pino">{b.temas}</p>
                    <h3 className="mt-1 font-display text-xl font-black">{b.titulo}</h3>
                    <p className="mt-2 text-tinta">{b.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {guia.tablas && guia.tablas.length > 0 && (
          <section aria-labelledby="tablas" className="bloque border-y border-filete bg-superficie">
            <div className="mx-auto max-w-3xl px-4">
              <p className="antetitulo">Tablas</p>
              <h2 id="tablas" className="mt-2 font-display text-3xl font-extrabold">
                {guia.comparativa ? "Tabla comparativa" : "Datos oficiales, sin rodeos"}
              </h2>
              <div className="mt-6 grid gap-6">
                {guia.tablas.map((tabla) => (
                  <article key={tabla.titulo} className="tarjeta overflow-hidden">
                    <h3 className="border-b border-filete px-4 py-3 font-display text-lg font-black">{tabla.titulo}</h3>
                    <ul className="divide-y divide-filete md:hidden">
                      {tabla.filas.map((fila) => (
                        <li key={fila.join("|")} className="px-4 py-3">
                          <p className="font-bold">{fila[0]}</p>
                          {fila.slice(1).map((celda, i) => (
                            <p key={tabla.columnas[i + 1] ?? i} className="mt-1 text-sm text-tinta">
                              <span className="font-semibold text-tinta">{tabla.columnas[i + 1]}: </span>
                              {celda}
                            </p>
                          ))}
                        </li>
                      ))}
                    </ul>
                    <div className="hidden overflow-x-auto md:block">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-papel-hundido text-tinta">
                          <tr>
                            {tabla.columnas.map((c) => (
                              <th key={c} className="px-4 py-3 font-bold">
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tabla.filas.map((fila) => (
                            <tr key={fila.join("|")} className="border-t border-filete">
                              {fila.map((celda, i) => (
                                <td key={`${fila[0]}-${i}`} className={`px-4 py-3 ${i === 0 ? "font-semibold" : "cifras"}`}>
                                  {celda}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {tabla.nota && <p className="border-t border-filete px-4 py-3 text-sm text-tinta">{tabla.nota}</p>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {guia.errores.length > 0 && (
          <section aria-labelledby="errores" className="bloque border-y border-filete bg-superficie">
            <div className="mx-auto max-w-3xl px-4">
              <p className="antetitulo">Penalización</p>
              <h2 id="errores" className="mt-2 font-display text-3xl font-extrabold">
                Errores habituales al hacer test
              </h2>
              <ul className="mt-6 grid gap-3">
                {guia.errores.map((e) => (
                  <li key={e.t} className="flex gap-3 rounded-2xl border-2 border-filete bg-papel p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-oro-suave text-oro-texto">
                      <TriangleAlert aria-hidden size={18} />
                    </span>
                    <span>
                      <span className="block font-bold">{e.t}</span>
                      <span className="mt-1 block text-pizarra">{e.d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {guia.plan.length > 0 && (
          <section aria-labelledby="plan" className="bloque">
            <div className="mx-auto max-w-3xl px-4">
              <p className="antetitulo">Orientativo</p>
              <h2 id="plan" className="mt-2 font-display text-3xl font-extrabold">
                {guia.tituloPlan ?? "Un plan de tres meses"}
              </h2>
              <p className="mt-2 text-pizarra">{guia.textoPlan ?? "No es un calendario oficial. Ajústalo a tu fecha y a las horas que tengas."}</p>
              <ol className="mt-6 grid gap-3">
                {guia.plan.map((p, i) => (
                  <li key={p.t} className="tarjeta flex gap-4 p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-pino-boton font-display font-black text-[#facc15]">{i + 1}</span>
                    <span>
                      <span className="block font-display text-lg font-black">{p.t}</span>
                      <span className="mt-1 block text-pizarra">{p.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {tests.length > 0 && (
          <section aria-labelledby="tests" className="px-4 pb-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="tests" className="font-display text-2xl font-extrabold">
                Empieza por estos test
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {tests.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                      <span className="flex items-center gap-2 font-semibold">
                        <BookOpen aria-hidden size={18} className="text-pino" />
                        {t.texto}
                      </span>
                      <ArrowRight aria-hidden size={18} className="text-pino" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href={guia.landing} className="enlace">
                  Ver el temario completo de {guia.nombreLanding}
                </Link>
              </p>
            </div>
          </section>
        )}

        {guia.comparativa && (
          <section aria-labelledby="practicar-comparativa" className="px-4 pb-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="practicar-comparativa" className="font-display text-2xl font-extrabold">
                Pasa a practicar
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {guia.comparativa.enlaces.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                      <span className="font-semibold text-tinta">{r.texto}</span>
                      <ArrowRight aria-hidden size={18} className="text-pino" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {guia.relacionadas && guia.relacionadas.length > 0 && (
          <section aria-labelledby="relacionadas" className="px-4 pb-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="relacionadas" className="font-display text-2xl font-extrabold">
                Sigue por aquí
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {guia.relacionadas.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                      <span className="font-semibold">{r.texto}</span>
                      <ArrowRight aria-hidden size={18} className="text-pino" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={guia.faq} />
            </div>
          </div>
        </section>

        <section className="px-4 pb-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-tinta">
              Autor: José Carlos Gullón Vides.{" "}
              <Link href="/legal/aviso-legal#quienes-somos" className="enlace">
                Quiénes somos y metodología
              </Link>
              . ¿Has visto un error? Escríbenos a hola@oposicionesclaras.com.
            </p>
          </div>
        </section>

        {guia.fuentes && guia.fuentes.length > 0 && (
          <section aria-labelledby="fuentes" className="px-4 pb-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="fuentes" className="text-lg font-bold">
                Fuentes oficiales
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-tinta">
                {guia.fuentes.map((f) => (
                  <li key={f} className="rounded-2xl border border-filete bg-superficie px-4 py-3">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="px-4 pb-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-[2rem] bg-pino-boton px-6 py-10 text-center text-sobre-pino">
            <Clara pose="senala" traje={trajeDe(guia.oposicion)} className="size-24" />
            <h2 className="font-display text-3xl font-black">Pasa de la guía al test</h2>
            <p className="max-w-md text-white">Hasta tres test de diez, la explicación y el artículo. Sin registro.</p>
            <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold text-white">
              <span className="inline-flex items-center gap-1">
                <Check aria-hidden size={16} /> Sin tarjeta
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock aria-hidden size={16} /> Cinco minutos
              </span>
              <span className="inline-flex items-center gap-1">
                <Target aria-hidden size={16} /> Un tema concreto
              </span>
            </div>
            <EnlaceBoton href={tests[0]?.href ?? guia.landing} className="brillo-boton">
              Hacer un test gratis <ArrowRight aria-hidden size={20} />
            </EnlaceBoton>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
