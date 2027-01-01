import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  Clock3,
  ExternalLink,
  FileText,
  Landmark,
  Target,
} from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { enlaceRegistro } from "@/lib/seo/conversion";
import { REVISION_CONVOCATORIAS, type FichaConvocatoria } from "@/lib/seo/convocatorias";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import { trajeDe } from "@/lib/traje";

const ESTADO_FASE = {
  hecho: { texto: "Hecho", icono: CheckCircle2, caja: "bg-pino-suave text-pino" },
  ahora: { texto: "Ahora", icono: Clock3, caja: "bg-oro-suave text-oro-texto" },
  pendiente: { texto: "Siguiente", icono: CircleDashed, caja: "bg-papel-hundido text-tinta" },
} as const;

export function PaginaConvocatoria({
  ficha,
  tests,
}: {
  ficha: FichaConvocatoria;
  tests: { href: string; texto: string }[];
}) {
  const registro = enlaceRegistro(ficha.oposicion);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${ficha.h1} ${ficha.h1Acento}`,
        description: ficha.descripcion,
        dateModified: "2026-12-26",
        inLanguage: "es",
        url: urlAbsoluta(ficha.ruta),
        author: { "@type": "Person", name: "José Carlos Gullón Vides", url: urlAbsoluta("/legal/aviso-legal#quienes-somos") },
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
      },
      {
        "@type": "FAQPage",
        mainEntity: ficha.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Convocatorias", item: urlAbsoluta("/convocatorias") },
          { "@type": "ListItem", position: 3, name: ficha.nombreMiga, item: urlAbsoluta(ficha.ruta) },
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
              <span aria-hidden="true">/</span>
              <Link href="/convocatorias" className="hover:text-pino hover:underline">
                Convocatorias
              </Link>
              <span aria-hidden="true">/</span>
              <span>{ficha.nombreMiga}</span>
            </nav>
            <div className="mt-6 flex items-start justify-between gap-3">
              <h1 className="min-w-0 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight text-tinta md:text-[2.75rem]">
                {ficha.h1} <span className="subrayado">{ficha.h1Acento}</span>
              </h1>
              <Clara pose="senala" traje={trajeDe(ficha.oposicion)} className="size-20 shrink-0" titulo="Clara señala la convocatoria" />
            </div>
            <p className="mt-4 text-lg text-tinta">{ficha.entradilla}</p>
            <p className="mt-3 text-sm font-semibold text-tinta">Última revisión: {REVISION_CONVOCATORIAS}.</p>
          </div>
        </section>

        <section aria-labelledby="claves" className="px-4 pb-10">
          <div className="mx-auto max-w-3xl">
            <h2 id="claves" className="sr-only">
              Datos clave
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                { i: FileText, t: "Plazas", d: ficha.plazasCorto },
                { i: Landmark, t: "BOE o norma vigente", d: ficha.boeCorto },
                { i: CalendarDays, t: "Ventana habitual", d: ficha.ventanaHabitual },
                { i: Target, t: "Nota de corte", d: ficha.comoCorteCorto },
              ].map((c) => (
                <li key={c.t} className="tarjeta p-4">
                  <span className="grid size-11 place-items-center rounded-2xl bg-pino-suave text-pino">
                    <c.i aria-hidden size={22} />
                  </span>
                  <p className="mt-3 text-sm font-extrabold text-tinta">{c.t}</p>
                  <p className="mt-1 text-tinta">{c.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-papel-hundido px-4 py-3 text-sm font-semibold text-tinta">{ficha.estado}</p>
            <p className="mt-3 text-sm text-tinta">
              {ficha.sistema}. {ficha.tipoExamen}. {ficha.penalizacion}
            </p>
          </div>
        </section>

        <section aria-labelledby="calendario" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="calendario" className="font-display text-3xl font-extrabold text-tinta">
              Convocatoria y calendario de fases
            </h2>
            <p className="mt-3 text-tinta">{ficha.convocatoriaRef}</p>
            <p className="mt-2 text-tinta">{ficha.plazas}</p>
            <p className="mt-2 text-tinta">{ficha.fechaExamen}</p>
            <ol className="mt-6 grid gap-3">
              {ficha.fases.map((fase) => {
                const estilo = ESTADO_FASE[fase.estado];
                const Icono = estilo.icono;
                return (
                  <li key={fase.nombre} className="tarjeta flex gap-4 p-4">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${estilo.caja}`}>
                      <Icono aria-hidden size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-black text-tinta">{fase.nombre}</span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${estilo.caja}`}>{estilo.texto}</span>
                      </span>
                      <span className="mt-1 block text-tinta">{fase.detalle}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-tinta">{ficha.ciclo}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {ficha.oficiales.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="enlace inline-flex items-center gap-1" rel="noopener noreferrer" target="_blank">
                    {e.texto} <ExternalLink aria-hidden size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="corte" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="corte" className="font-display text-3xl font-extrabold text-tinta">
              Notas de corte y cómo se calcula tu nota
            </h2>
            <p className="mt-3 text-tinta">{ficha.comoCorte}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/calculadora-nota?oposicion=${ficha.slug}`}
                className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 hover:border-pino/50"
              >
                <Calculator aria-hidden size={20} className="text-pino" />
                <span className="font-semibold text-tinta">Calcular mi nota</span>
              </Link>
              <Link href={ficha.plan} className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 hover:border-pino/50">
                <CalendarDays aria-hidden size={20} className="text-pino" />
                <span className="font-semibold text-tinta">Plan de estudio</span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="practicar" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="practicar" className="font-display text-3xl font-extrabold text-tinta">
              Practica 3 test gratis
            </h2>
            <p className="mt-2 text-tinta">Sin registro. Cada respuesta se explica con el artículo.</p>
            <ul className="mt-6 grid gap-3">
              {tests.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="tarjeta flex min-h-16 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                    <span className="font-semibold text-tinta">{t.texto}</span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <EnlaceBoton href={registro}>
                Crear cuenta y seguir {ficha.nombreCorto} <ArrowRight aria-hidden size={18} />
              </EnlaceBoton>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold text-tinta">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={ficha.faq} />
            </div>
            <ul className="mt-8 flex flex-col gap-2">
              {ficha.guias.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="enlace">
                    {g.texto}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={ficha.landing} className="enlace">
                  Test de {ficha.nombreCorto}
                </Link>
              </li>
              <li>
                <Link href="/convocatorias" className="enlace">
                  Ver todas las convocatorias
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm text-tinta">
              Autor: José Carlos Gullón Vides.{" "}
              <Link href="/legal/aviso-legal#quienes-somos" className="enlace">
                Quiénes somos y metodología
              </Link>
              . ¿Has visto un error? Escríbenos a hola@oposicionesclaras.com.
            </p>
            <p className="mt-3 text-sm text-tinta">Fuentes: {ficha.fuentes.join(" ")}</p>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
