import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  FileText,
  Flag,
  Gavel,
  Landmark,
  Receipt,
  Repeat,
  Scale,
  Shield,
  TreePine,
  Waves,
  Mail,
} from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { Faq } from "@/components/faq";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { FAQ_HUB_PLAN, INDICE_PLAN, PLANES_ESTUDIO } from "@/lib/seo/planes-estudio";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { SITIO, urlAbsoluta } from "@/lib/sitio";

export const metadata: Metadata = metadatosPublicos({
  titulo: INDICE_PLAN.titulo,
  descripcion: INDICE_PLAN.descripcion,
  ruta: INDICE_PLAN.ruta,
  keywords: [
    "plan de estudio oposición",
    "planning estudio oposiciones",
    "plan de estudio auxiliar administrativo",
    "planning estudio policía nacional",
  ],
});

const TARJETAS = [
  { oposicion: "aux-age", icono: FileText, fondo: "bg-pino-suave text-pino", detalle: "C2 · 32 temas" },
  { oposicion: "admin-age", icono: Landmark, fondo: "bg-cielo-suave text-cielo-texto", detalle: "C1 · 45 temas" },
  { oposicion: "agente-aeat", icono: Receipt, fondo: "bg-oro-suave text-oro-texto", detalle: "C1 · 32 temas" },
  { oposicion: "tramitacion-procesal", icono: Scale, fondo: "bg-morado-suave text-morado-texto", detalle: "Justicia C1 · 37 temas" },
  { oposicion: "auxilio-judicial", icono: Gavel, fondo: "bg-naranja-suave text-naranja-texto", detalle: "Justicia C2 · 26 temas" },
  { oposicion: "policia-nacional", icono: Shield, fondo: "bg-teja-suave text-teja", detalle: "Escala Básica · 48 temas" },
  { oposicion: "guardia-civil", icono: TreePine, fondo: "bg-[#1a2e14] text-[#facc15]", detalle: "Cabos y Guardias · 25 temas" },
  { oposicion: "policia-local-andalucia", icono: Waves, fondo: "bg-[#0C4C86] text-white", detalle: "Andalucía C1 · 45 temas" },
  { oposicion: "correos", icono: Mail, fondo: "bg-[#003a70] text-[#ffd100]", detalle: "Laboral fijo · 15 temas" },
] as const;

export default function PaginaPlanEstudioHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Plan de estudio por oposición",
        url: urlAbsoluta(INDICE_PLAN.ruta),
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "es",
        description: INDICE_PLAN.descripcion,
        publisher: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
      },
      {
        "@type": "HowTo",
        name: "Cómo armar un plan de estudio en tres vueltas",
        inLanguage: "es",
        step: [
          { "@type": "HowToStep", position: 1, name: "Elige tu oposición", text: "Entra en la landing de tu cuerpo y abre el plan." },
          { "@type": "HowToStep", position: 2, name: "Marca plazo y horas", text: "Elige meses, horas al día y días por semana. El calendario se recalcula." },
          { "@type": "HowToStep", position: 3, name: "Sigue las tres vueltas", text: "Temas nuevos, repaso de fallos y simulacros, con el temario real." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_HUB_PLAN.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Plan de estudio", item: urlAbsoluta(INDICE_PLAN.ruta) },
        ],
      },
      {
        "@type": "ItemList",
        name: "Planes de estudio por oposición",
        itemListElement: PLANES_ESTUDIO.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.nombreMiga,
          url: urlAbsoluta(p.ruta),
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
                <p className="antetitulo">Método de tres vueltas</p>
                <h1 className="mt-2 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
                  {INDICE_PLAN.h1} <span className="subrayado">{INDICE_PLAN.h1Acento}</span>
                </h1>
              </div>
              <Clara pose="hola" className="size-20 shrink-0" titulo="Clara te da la bienvenida" />
            </div>
            <p className="mt-4 text-lg text-pizarra">{INDICE_PLAN.entradilla}</p>
          </div>
        </section>

        <section aria-labelledby="elige" className="px-4 pb-10">
          <div className="mx-auto max-w-3xl">
            <h2 id="elige" className="font-display text-2xl font-extrabold">
              Elige tu oposición
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {PLANES_ESTUDIO.map((p) => {
                const estilo = TARJETAS.find((t) => t.oposicion === p.oposicion)!;
                const Icono = estilo.icono;
                return (
                  <li key={p.ruta}>
                    <Link href={p.ruta} className="tarjeta flex min-h-24 items-center gap-4 px-4 py-4 transition hover:border-pino/50">
                      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${estilo.fondo}`}>
                        <Icono aria-hidden size={22} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-black">{p.nombreMiga}</span>
                        <span className="mt-1 block text-sm text-pizarra">{estilo.detalle}</span>
                      </span>
                      <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="metodo" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-3xl px-4">
            <p className="antetitulo">El método</p>
            <h2 id="metodo" className="mt-2 font-display text-3xl font-extrabold">
              Tres vueltas, un calendario
            </h2>
            <ol className="mt-6 grid gap-3">
              {[
                { i: BookOpen, t: "1.ª vuelta · ~55 %", d: "Temas nuevos. Al acabar cada tema, un test. Así sabes qué se te escapa." },
                { i: Repeat, t: "2.ª vuelta · ~30 %", d: "Repaso activo. Repites los fallos acumulados hasta que dejen de volver." },
                { i: Flag, t: "3.ª vuelta · ~15 %", d: "Simulacros cronometrados completos y repaso fino de artículos y leyes clave." },
              ].map((p) => (
                <li key={p.t} className="tarjeta flex gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                    <p.i aria-hidden size={22} />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-black">{p.t}</span>
                    <span className="mt-1 block text-pizarra">{p.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/calculadora-nota" className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 hover:border-pino/50">
                <Calculator aria-hidden size={20} className="text-pino" />
                <span className="font-semibold">Calculadora de nota</span>
              </Link>
              <Link href="/convocatorias" className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 hover:border-pino/50">
                <ClipboardList aria-hidden size={20} className="text-pino" />
                <span className="font-semibold">Convocatorias y notas de corte</span>
              </Link>
              <Link href="/test" className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 hover:border-pino/50">
                <BookOpen aria-hidden size={20} className="text-pino" />
                <span className="font-semibold">Test públicos</span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold">
              Preguntas frecuentes
            </h2>
            <div className="mt-6">
              <Faq items={FAQ_HUB_PLAN} />
            </div>
          </div>
        </section>
      </main>
      <Pie />
    </>
  );
}
