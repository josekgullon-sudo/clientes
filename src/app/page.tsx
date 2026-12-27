import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  Flame,
  Gauge,
  Landmark,
  Receipt,
  RotateCcw,
  Gavel,
  Scale,
  Shield,
  Stamp,
  TreePine,
  Waves,
  Mail,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { CtaFija } from "@/components/cta-fija";
import { Faq } from "@/components/faq";
import { PreguntaPortada } from "@/components/inicio/pregunta-portada";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { Comparativa } from "@/components/planes/comparativa";
import { BloquePruebaSocial } from "@/components/seo/prueba-social";
import { AvisoPlazo } from "@/components/seo/aviso-plazo";
import { diasHastaExamenEstimado, examenEstimado } from "@/lib/examen";
import { detalleOposicion, paginaPublica, resumenBanco } from "@/lib/seo/banco";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { pruebaSocial } from "@/lib/seo/prueba-social";
import { slugTemario } from "@/lib/seo/temario";
import { miles } from "@/lib/ui/miles";
import { CUOTA_GRATIS, ENLACES_OPOSICIONES, LANDING_OPOSICION, SITIO, type SlugLanding } from "@/lib/sitio";

export const revalidate = 600;

export const metadata: Metadata = metadatosPublicos({
  titulo: "Test de oposiciones gratis",
  descripcion: SITIO.descripcion,
  ruta: "/",
});

const ACENTO_OPOSICION: Record<string, { icono: LucideIcon; caja: string }> = {
  "/auxiliar-administrativo": { icono: Stamp, caja: "bg-pino-suave text-pino" },
  "/administrativo-estado": { icono: Landmark, caja: "bg-cielo-suave text-cielo-texto" },
  "/agente-hacienda": { icono: Receipt, caja: "bg-oro-suave text-oro-texto" },
  "/tramitacion-procesal": { icono: Scale, caja: "bg-naranja-suave text-naranja-texto" },
  "/auxilio-judicial": { icono: Gavel, caja: "bg-morado-suave text-morado-texto" },
  "/policia": { icono: Shield, caja: "bg-[#10234a] text-[#facc15]" },
  "/guardia-civil": { icono: TreePine, caja: "bg-[#1a2e14] text-[#facc15]" },
  "/policia-local-andalucia": { icono: Waves, caja: "bg-[#0C4C86] text-white" },
  "/correos": { icono: Mail, caja: "bg-[#003a70] text-[#ffd100]" },
};

export default async function Inicio() {
  const banco = resumenBanco();
  const social = await pruebaSocial();
  const examen = examenEstimado();
  // Preguntas cortas y fáciles de la demo para responder en la portada.
  const paraPortada = (paginaPublica("demo")?.preguntas ?? [])
    .filter((p) => p.enunciado.length <= 120 && Math.max(...p.opciones.map((o) => o.length)) <= 48)
    .sort((a, b) => a.dificultad - b.dificultad)
    .slice(0, 3);
  const dias = diasHastaExamenEstimado();
  const gruposTest = (Object.entries(LANDING_OPOSICION) as [SlugLanding, string][]).map(([slug, href]) => {
    const detalle = detalleOposicion(slug);
    const enlace = ENLACES_OPOSICIONES.find((e) => e.href === href);
    return {
      slug,
      href,
      nombre: enlace?.nombre ?? slug,
      temas: detalle.temas.slice(0, 4),
      totalTemas: detalle.temas.length,
      temario: `/temario/${slugTemario(slug)}`,
    };
  });

  const faq = [
    {
      q: "¿Qué incluye el plan gratis?",
      a: `${CUOTA_GRATIS} preguntas al día con su explicación, el repaso de tus fallos, los niveles 1 y 2 de cada tema y un simulacro de prueba. Sin tarjeta.`,
    },
    {
      q: "¿De dónde salen las preguntas?",
      a: "Las escribimos a partir del texto consolidado del BOE y cada una cita su artículo. Si una reforma cambia la ley, actualizamos la pregunta.",
    },
    {
      q: "¿Qué oposiciones puedo preparar?",
      a: "Auxiliar Administrativo del Estado (C2), Administrativo del Estado (C1), Agente de la Hacienda Pública (C1, Agencia Tributaria), Tramitación Procesal (C1, Justicia), Auxilio Judicial (C2, Justicia), Policía Nacional (Escala Básica), Guardia Civil (Cabos y Guardias), Policía Local de Andalucía (C1) y Correos (personal laboral fijo), con el temario de la última convocatoria. Eliges una al empezar y puedes cambiarla cuando quieras. La suscripción sirve para todas.",
    },
    {
      q: "¿Está todo el temario?",
      a: "Sí: las nueve oposiciones activas tienen preguntas validadas en todos sus temas, también Policía Nacional y Policía Local de Andalucía.",
    },
    {
      q: "¿La fecha del examen es oficial?",
      a: examen?.nota ?? "Es una estimación. La fecha oficial la publica el BOE.",
    },
    {
      q: "¿Cómo cancelo Premium?",
      a: "Desde tu cuenta, en un clic. Sigues con Premium hasta el final del periodo pagado y no hay permanencia.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const cifras = [
    { n: banco.preguntasValidadas, l: "preguntas validadas" },
    { n: banco.temasConTest, l: "temas con test" },
    { n: dias !== null && dias > 0 ? dias : null, l: "días al examen*" },
  ];

  return (
    <>
      <Cabecera />
      <AvisoPlazo />
      <main className="flex-1 overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Portada */}
        <section className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_60%_at_80%_20%,var(--pino-suave),transparent_70%)]"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 md:grid-cols-[1.1fr_1fr] md:pt-20 md:pb-24">
            <div className="aparecer">
              <p className="inline-flex items-center gap-2 rounded-full border border-filete bg-superficie px-3 py-1 text-sm font-semibold text-pizarra shadow-tarjeta">
                <span className="size-2 rounded-full bg-pino" aria-hidden="true" />
                Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos
              </p>
              <h1 className="mt-5 font-display text-[2.375rem] leading-[1.08] font-extrabold tracking-tight md:text-[3.75rem]">
                Test que te explican <span className="subrayado subrayado-titular">cada respuesta</span>.
              </h1>
              <p className="mt-5 max-w-lg text-lg text-pizarra md:text-xl">
                Diez minutos al día. Cada pregunta cita el artículo exacto del BOE y tus fallos vuelven hasta que los
                dominas.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <EnlaceBoton href="/demo" className="brillo-boton sm:px-8">
                  Empezar gratis <ArrowRight aria-hidden size={20} />
                </EnlaceBoton>
                <EnlaceBoton href="#planes" variante="texto" className="sm:px-4">
                  Ver planes
                </EnlaceBoton>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-pizarra">
                {["Sin registro para probar", "Sin tarjeta", "Hecho para el móvil"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check aria-hidden size={16} className="text-pino" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aparecer relative [animation-delay:120ms]">
              {/* Insignias que flotan alrededor de la pregunta, como en la app. */}
              <span aria-hidden="true" className="flotar absolute -top-2 -left-1 z-20 inline-flex items-center gap-1 rounded-2xl border-2 border-filete bg-superficie px-2.5 py-1 font-display text-sm font-black text-oro-texto shadow-[0_3px_0_var(--filete)] md:-left-8">
                <Zap size={15} className="fill-subrayador text-subrayador" /> +10 XP
              </span>
              <span aria-hidden="true" className="flotar absolute -bottom-4 -left-1 z-20 inline-flex items-center gap-1 rounded-2xl border-2 border-filete bg-superficie px-2.5 py-1 font-display text-sm font-black text-naranja-texto shadow-[0_3px_0_var(--filete)] [animation-delay:-1s] md:-left-10">
                <Flame size={15} className="fill-naranja text-naranja" /> 12 días
              </span>
              <span aria-hidden="true" className="flotar absolute right-2 -bottom-5 z-20 inline-flex items-center gap-1 rounded-2xl border-2 border-filete bg-superficie px-2.5 py-1 font-display text-sm font-black text-morado-texto shadow-[0_3px_0_var(--filete)] [animation-delay:-2s] md:-right-8">
                <Crown size={15} className="fill-[#a78bfa] text-[#7c3aed]" /> ¡Corona!
              </span>
              {paraPortada.length > 0 ? (
                <PreguntaPortada preguntas={paraPortada} />
              ) : null}
            </div>
          </div>
        </section>

        <section aria-label="El banco en cifras" className="border-y border-filete bg-superficie">
          <ul className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-filete px-2 py-7">
            {cifras.map((c) => (
              <li key={c.l} className="px-2 text-center">
                <p className="cifras font-display text-3xl font-extrabold md:text-5xl">
                  {c.n === null ? "—" : miles(c.n)}
                </p>
                <p className="mt-1 text-xs font-semibold text-pizarra md:text-sm">{c.l}</p>
              </li>
            ))}
          </ul>
          {examen && (
            <p className="mx-auto max-w-6xl px-4 pb-4 text-center text-xs text-pizarra">
              *Estimación: {examen.etiqueta}. La fecha oficial la publica el BOE.
            </p>
          )}
        </section>

        <BloquePruebaSocial datos={social} />

        <section aria-labelledby="oposiciones" className="px-4 pt-10">
          <div className="mx-auto max-w-6xl">
            <h2 id="oposiciones" className="font-display text-2xl font-extrabold md:text-3xl">
              Elige tu oposición
            </h2>
            <p className="mt-2 max-w-2xl text-pizarra">Entra a la landing de cada una: temario, cifras del examen y test gratis.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ENLACES_OPOSICIONES.map((o) => {
                const acento = ACENTO_OPOSICION[o.href] ?? { icono: Scale, caja: "bg-pino-suave text-pino" };
                const Icono = acento.icono;
                return (
                  <li key={o.href}>
                    <Link
                      href={o.href}
                      className="tarjeta flex min-h-16 items-center gap-3 px-4 py-4 transition hover:border-pino/50"
                    >
                      <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${acento.caja}`}>
                        <Icono aria-hidden size={20} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{o.nombre}</span>
                        <span className="text-sm text-pizarra">{o.detalle}</span>
                      </span>
                      <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="policia" className="px-4 pt-10">
          <div className="mx-auto flex max-w-3xl items-center gap-4 rounded-[1.75rem] border-2 border-filete bg-superficie p-4 shadow-tarjeta md:gap-6 md:p-6">
            <Clara pose="senala" traje="policia" className="size-20 shrink-0 md:size-28" />
            <div className="min-w-0">
              <h2 id="policia" className="font-display text-xl font-extrabold md:text-2xl">
                ¿Preparas Policía Nacional?
              </h2>
              <p className="mt-1 text-pizarra">45 temas del programa, psicotécnicos y simulacro de 100 preguntas.</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <EnlaceBoton href="/policia" variante="secundario">
                  Ver test de Policía <ArrowRight aria-hidden size={18} />
                </EnlaceBoton>
                <EnlaceBoton href="/guias/como-preparar-policia-nacional" variante="texto">
                  Cómo prepararla
                </EnlaceBoton>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="guias" className="px-4 pt-10">
          <div className="mx-auto max-w-6xl">
            <h2 id="guias" className="font-display text-2xl font-extrabold md:text-3xl">
              Guías para empezar
            </h2>
            <p className="mt-2 max-w-2xl text-pizarra">El examen, el temario y un plan. Luego, el test.</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {[
                { href: "/guias/como-preparar-policia-nacional", t: "Policía Nacional", d: "Escala Básica, por bloques" },
                { href: "/guias/como-preparar-guardia-civil", t: "Guardia Civil", d: "Cabos y Guardias, 25 temas" },
                { href: "/guias/como-preparar-policia-local-andalucia", t: "Policía Local", d: "Andalucía C1, 45 temas" },
                { href: "/guias/como-preparar-correos", t: "Correos", d: "Personal laboral fijo, 12 temas" },
              ].map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="tarjeta flex min-h-16 items-center justify-between gap-3 px-5 py-4 transition hover:border-pino/50">
                    <span>
                      <span className="block font-bold">{g.t}</span>
                      <span className="text-sm text-pizarra">{g.d}</span>
                    </span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
              <Link href="/guias" className="enlace">
                Ver todas las guías
              </Link>
              <Link href="/convocatorias" className="enlace">
                Convocatorias, fechas y notas de corte
              </Link>
              <Link href="/plan-estudio" className="enlace">
                Plan de estudio por oposición
              </Link>
              <Link href="/calculadora-nota" className="enlace">
                Calculadora de nota del test
              </Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="reto" className="px-4 pt-12">
          <div className="revelar relative mx-auto flex max-w-6xl flex-col items-start gap-5 overflow-hidden rounded-[2rem] border-2 border-subrayador bg-oro-suave px-6 py-8 md:flex-row md:items-center md:px-12">
            <span aria-hidden="true" className="rayo-fondo !inset-auto -top-16 -right-16 size-64" />
            <span className="latido relative grid size-16 shrink-0 place-items-center rounded-2xl bg-subrayador text-[#422006] shadow-[0_4px_0_#ca8a04]" aria-hidden="true">
              <Zap size={34} className="fill-current" />
            </span>
            <div className="relative md:flex-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-black tracking-wide text-oro-texto uppercase">
                <Timer aria-hidden size={16} /> Reto del día
              </p>
              <h2 id="reto" className="mt-1 font-display text-[1.75rem] leading-tight font-black md:text-[2.25rem]">
                ¿Cuántas aciertas en 60 segundos?
              </h2>
              <p className="mt-1 font-semibold text-pizarra">Un reto nuevo cada día. Sin registro. Reta a tus amigos.</p>
            </div>
            <EnlaceBoton href="/reto" className="relative shrink-0">
              Aceptar el reto <ArrowRight aria-hidden size={20} />
            </EnlaceBoton>
          </div>
        </section>

        {/* Lo que nos diferencia, enseñado con piezas reales de la app. */}
        <section aria-labelledby="diferente" className="bloque">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo">Por qué funciona</p>
            <h2 id="diferente" className="mt-2 max-w-2xl font-display text-[2rem] leading-tight font-extrabold md:text-[2.5rem]">
              Estudias entendiendo, no memorizando letras.
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-pizarra">
              Cada respuesta trae el porqué y el artículo. Y la app decide qué toca hoy, para que no pierdas tiempo.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <article className="tarjeta tarjeta-viva revelar p-6">
                <Clara pose="senala" className="size-20" />
                <h3 className="mt-4 text-xl font-bold">Un camino por temas</h3>
                <p className="mt-1 text-pizarra">Cinco niveles por tema y un examen final. Siempre sabes qué toca hoy.</p>
                <ol className="camino mt-5" aria-hidden="true">
                  {[
                    { n: 1, t: "La Constitución Española", e: "corona", nivel: 5 },
                    { n: 2, t: "La Corona y las Cortes", e: "actual", nivel: 2 },
                    { n: 3, t: "El Poder Judicial", e: "pendiente", nivel: 1 },
                  ].map((p) => (
                    <li key={p.n} className="camino-paso !pb-3" data-estado={p.e}>
                      <span className="camino-nodo">{p.e === "corona" ? <Crown size={17} /> : p.n}</span>
                      <span className="pt-1.5">
                        <span className="block font-semibold">{p.t}</span>
                        <span className="niveles mt-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <span key={n} data-hecho={n < p.nivel || p.e === "corona"} data-actual={n === p.nivel && p.e !== "corona"} />
                          ))}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>

              <article className="tarjeta tarjeta-viva revelar p-6">
                <Clara pose="animo" className="size-20" />
                <h3 className="mt-4 text-xl font-bold">Tus fallos vuelven</h3>
                <p className="mt-1 text-pizarra">Repaso espaciado: lo que fallas aparece otra vez justo antes de olvidarlo.</p>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-papel p-4" aria-hidden="true">
                  <span className="grid size-11 place-items-center rounded-xl bg-pino-suave text-pino">
                    <RotateCcw size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold">Repasa tus fallos</span>
                    <span className="text-sm text-pizarra">Hoy toca repasar</span>
                  </span>
                  <span className="rounded-full bg-teja-suave px-2.5 py-0.5 text-sm font-bold text-teja">6</span>
                </div>
              </article>

              <article className="tarjeta tarjeta-viva revelar p-6">
                <Clara pose="celebra" className="size-20" />
                <h3 className="mt-4 text-xl font-bold">Sabes cómo vas</h3>
                <p className="mt-1 text-pizarra">Racha diaria, acierto por tema y predicción de nota con la penalización real.</p>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center" aria-hidden="true">
                  {[
                    { v: "12", t: "días", i: <Flame size={16} className="text-teja" /> },
                    { v: "78 %", t: "acierto", i: <Check size={16} className="text-pino" /> },
                    { v: "31,5", t: "sobre 50", i: <Gauge size={16} className="text-oro-texto" /> },
                  ].map((d) => (
                    <div key={d.t} className="rounded-2xl bg-papel py-3">
                      <p className="flex items-center justify-center gap-1 text-lg font-extrabold">
                        {d.i}
                        {d.v}
                      </p>
                      <p className="text-xs font-semibold text-pizarra">{d.t}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="planes" aria-labelledby="titulo-planes" className="bloque scroll-mt-16">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center">
              <p className="antetitulo">Planes</p>
              <h2 id="titulo-planes" className="mt-2 font-display text-[2rem] leading-tight font-extrabold md:text-[2.5rem]">
                Empieza gratis. Pasa a Premium cuando quieras.
              </h2>
            </div>
            <div className="mt-10">
              <Comparativa ctaGratis="/demo" ctaPremium="/entrar?registro=1&siguiente=/suscripcion" />
            </div>
          </div>
        </section>

        <section aria-labelledby="practica" className="bloque border-t border-filete bg-superficie">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo">Test gratis, sin registro</p>
            <h2 id="practica" className="mt-2 font-display text-[2rem] leading-tight font-extrabold md:text-[2.5rem]">
              Practica por ley o por tema
            </h2>
            <p className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-6">
              <Link href="/test" className="enlace">
                Ver el índice de test por oposición
              </Link>
              <Link href="/temario" className="enlace">
                Ver el temario oficial de cada oposición
              </Link>
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {gruposTest.map((g) => {
                const acento = ACENTO_OPOSICION[g.href] ?? { icono: Scale, caja: "bg-pino-suave text-pino" };
                const Icono = acento.icono;
                return (
                  <article key={g.slug} className="tarjeta p-4">
                    <div className="flex items-center gap-3">
                      <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${acento.caja}`}>
                        <Icono aria-hidden size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold">{g.nombre}</h3>
                        <p className="cifras text-sm text-pizarra">{g.totalTemas} temas con test</p>
                      </div>
                    </div>
                    <ul className="mt-3 flex flex-col">
                      {g.temas.map((t) => (
                        <li key={t.slug}>
                          <Link href={`/test/${t.slug}`} className="flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-pino">
                            <span className="cifras w-6 text-pizarra">{t.numero}</span>
                            <span className="line-clamp-1">{t.titulo}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 flex flex-wrap gap-x-4">
                      <Link href={g.href} className="enlace text-sm">
                        Landing de {g.nombre}
                      </Link>
                      <Link href={g.temario} className="enlace text-sm">
                        Temario de {g.nombre}
                      </Link>
                    </p>
                  </article>
                );
              })}
            </div>
            <p className="mt-6">
              <Link href="/entrar?registro=1" className="enlace">
                Crear cuenta gratis y guardar tus fallos
              </Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-lectura px-4">
            <h2 id="faq" className="text-center font-display text-[2rem] leading-tight font-extrabold">
              Preguntas frecuentes
            </h2>
            <div className="mt-8">
              <Faq items={faq} />
            </div>
          </div>
        </section>

        <section className="px-4 pb-16">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-pino-boton px-6 py-10 text-sobre-pino shadow-[0_6px_0_var(--pino-sombra)] md:flex-row md:items-center md:justify-between md:px-12">
            <Clara pose="hola" saludoInfinito className="size-28 shrink-0 md:order-last" />
            <div className="md:flex-1">
              <h2 className="font-display text-[2rem] leading-tight font-extrabold">Tu primer test, en cinco minutos.</h2>
              <p className="mt-2">Sin registro y sin tarjeta. Si te gusta, guardas tus fallos al crear la cuenta.</p>
            </div>
            <Link
              href="/demo"
              className="brillo-boton inline-flex min-h-14 [--destello:rgb(21_128_61/0.2)] shrink-0 items-center gap-2 rounded-2xl bg-white px-7 text-[0.9375rem] font-extrabold tracking-wide text-[#15803d] uppercase shadow-[0_4px_0_rgb(0_0_0/0.2)] transition hover:brightness-95 active:translate-y-[3px] active:shadow-none"
            >
              Hacer el test <ArrowRight aria-hidden size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Pie />
      <CtaFija href="/demo" texto="Empezar gratis" />
    </>
  );
}
