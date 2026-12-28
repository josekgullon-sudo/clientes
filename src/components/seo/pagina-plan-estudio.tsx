import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { PlanificadorEstudio } from "@/components/seo/planificador-estudio";
import { temasParaPlan } from "@/lib/seo/plan-estudio-datos";
import { GUIAS_NORMAS_POR_OPOSICION } from "@/lib/seo/guias-normas";
import type { PlanEstudioSeo } from "@/lib/seo/planes-estudio";
import { hoyMadrid } from "@/lib/seo/seleccion";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import { trajeDe } from "@/lib/traje";

export function PaginaPlanEstudio({ plan }: { plan: PlanEstudioSeo }) {
  const temas = temasParaPlan(plan.oposicion);
  const fechaHoy = hoyMadrid();
  const guiasNorma = GUIAS_NORMAS_POR_OPOSICION[plan.oposicion] ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: `Plan de estudio de ${plan.nombreMiga}`,
        url: urlAbsoluta(plan.ruta),
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "es",
        description: plan.descripcion,
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
      },
      {
        "@type": "HowTo",
        name: `Cómo organizar el estudio de ${plan.nombreMiga} en tres vueltas`,
        description: plan.entradilla,
        inLanguage: "es",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Primera vuelta",
            text: "Estudia temas nuevos y haz un test al acabar cada tema. Reserva cerca del 55 % del tiempo.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Segunda vuelta",
            text: "Repasa de forma activa y repite los fallos acumulados. Reserva cerca del 30 % del tiempo.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Tercera vuelta",
            text: "Haz simulacros cronometrados completos y un repaso fino de artículos y leyes clave. Reserva cerca del 15 % del tiempo.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: plan.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Plan de estudio", item: urlAbsoluta("/plan-estudio") },
          { "@type": "ListItem", position: 3, name: plan.nombreMiga, item: urlAbsoluta(plan.ruta) },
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
            <nav aria-label="Migas" className="flex flex-wrap items-center gap-1.5 text-sm text-pizarra">
              <Link href="/" className="hover:text-pino hover:underline">
                Inicio
              </Link>
              <ChevronRight aria-hidden size={14} />
              <Link href="/plan-estudio" className="hover:text-pino hover:underline">
                Plan de estudio
              </Link>
              <ChevronRight aria-hidden size={14} />
              <span>{plan.nombreMiga}</span>
            </nav>
            <div className="mt-6 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="antetitulo">Calendario de tres vueltas</p>
                <h1 className="mt-2 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
                  {plan.h1} <span className="subrayado">{plan.h1Acento}</span>
                </h1>
              </div>
              <Clara pose="senala" traje={trajeDe(plan.oposicion)} className="size-20 shrink-0" titulo="Clara te señala el plan" />
            </div>
            <p className="mt-4 text-lg text-pizarra">{plan.entradilla}</p>
            <p className="mt-3 text-sm text-pizarra">
              {temas.length} temas reales del programa.{" "}
              <Link href={plan.landing} className="enlace">
                Ver test de {plan.nombreMiga}
              </Link>
              {" · "}
              <Link href={plan.guia} className="enlace">
                Cómo prepararla
              </Link>
            </p>
          </div>
        </section>

        <section className="px-4 pb-10">
          <div className="mx-auto max-w-3xl">
            <PlanificadorEstudio oposicion={plan.oposicion} nombre={plan.nombreMiga} temas={temas} fechaHoy={fechaHoy} />
          </div>
        </section>

        {guiasNorma.length > 0 && (
          <section aria-labelledby="normas-plan" className="px-4 pb-8">
            <div className="mx-auto max-w-3xl">
              <h2 id="normas-plan" className="font-display text-2xl font-extrabold">
                Normas que te conviene tener fichadas
              </h2>
              <ul className="mt-4 flex flex-col gap-2">
                {guiasNorma.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                      <span className="font-semibold">{g.texto}</span>
                      <ChevronRight aria-hidden size={18} className="text-pino" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="faq" className="bloque border-t border-filete">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={plan.faq} />
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
