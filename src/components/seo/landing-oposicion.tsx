import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  Check,
  Clock,
  Gavel,
  Laptop,
  ListChecks,
  Scale,
  Target,
  Timer,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Cabecera } from "@/components/cabecera";
import { CtaFija } from "@/components/cta-fija";
import { Faq } from "@/components/faq";
import { PreguntaPortada } from "@/components/inicio/pregunta-portada";
import { Clara } from "@/components/mascota/clara";
import { ClaraDice } from "@/components/mascota/bocadillo";
import { Pie } from "@/components/pie";
import { Comparativa } from "@/components/planes/comparativa";
import { EmblemaOposicion } from "@/components/seo/emblema-oposicion";
import { BloquePruebaSocial } from "@/components/seo/prueba-social";
import { detalleOposicion, paginaPublica, temasDePrograma } from "@/lib/seo/banco";
import { enlaceRegistro } from "@/lib/seo/conversion";
import { rutaConvocatoriaDeOposicion } from "@/lib/seo/convocatorias";
import type { LandingOposicion as ConfigLanding } from "@/lib/seo/landings";
import { ENLACES_LANDING } from "@/lib/seo/materias";
import { pruebaSocial } from "@/lib/seo/prueba-social";
import { temaDeLanding } from "@/lib/seo/tema-landing";
import { tituloCorto } from "@/lib/tema";
import { SITIO, datosOposicion, urlAbsoluta } from "@/lib/sitio";
import { TITULO_CLARA, trajeDe } from "@/lib/traje";

const MOTIVOS = [
  { i: BookOpenCheck, t: "Cada respuesta, explicada", d: "Sabes por qué es correcta y por qué las otras no. Y el artículo exacto de la ley al lado." },
  { i: ListChecks, t: "Tus fallos vuelven", d: "Lo que fallas reaparece hasta que lo dominas. Estudias menos y retienes más." },
  { i: Timer, t: "Simulacro con reloj", d: "El cuestionario con el tiempo proporcional al examen y la nota con penalización." },
  { i: Brain, t: "El temario por bloques", d: "Organización, leyes y, si entra, ofimática o psicotécnicos. Siempre sabes qué toca." },
  { i: Laptop, t: "En el móvil, 10 minutos", d: "Hecho para estudiar en el transporte o en un hueco. Racha diaria para no perder el ritmo." },
  { i: Target, t: "Sabes dónde fallas", d: "Progreso por tema y por bloque para repasar lo que de verdad pesa." },
];

const ICONO_CIFRA: LucideIcon[] = [ListChecks, Clock, Scale, Users];

function miles(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export async function LandingOposicion({ config }: { config: ConfigLanding }) {
  const op = datosOposicion(config.oposicion);
  const social = await pruebaSocial(config.oposicion);
  const { temas, preguntas, muestra } = detalleOposicion(config.oposicion);
  const primero = [...temas].sort((a, b) => b.total - a.total)[0];
  const programa = temasDePrograma(config.oposicion);
  const conTest = new Map(temas.map((t) => [t.numero, t]));
  const bloques = Object.entries(op.bloques as Record<string, { nombre: string; titulo?: string }>).map(([clave, info]) => ({
    clave,
    nombre: info.titulo ?? info.nombre,
    temas: programa.filter((t) => t.bloque === clave).map((t) => ({ ...t, test: conTest.get(t.numero) ?? null })),
  }));
  const registro = enlaceRegistro(config.oposicion);
  const ctaTest = primero ? `/test/${primero.slug}` : registro;
  const cifras = config.cifras.map((c) => (c.real === "preguntas" ? { ...c, n: miles(preguntas) } : c));
  const tema = temaDeLanding(config.oposicion);
  const traje = trajeDe(config.oposicion);
  const tituloClara = traje ? TITULO_CLARA[traje] : "Clara te da la bienvenida";
  const micronichos = (ENLACES_LANDING[config.oposicion] ?? [])
    .map((e) => {
      const slug = e.href.replace("/test/", "");
      const pagina = paginaPublica(slug);
      return pagina && pagina.totalBanco > 0 ? { ...e, total: pagina.totalBanco } : null;
    })
    .filter((e): e is { href: string; texto: string; total: number } => !!e);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: config.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: config.nombreMiga, item: urlAbsoluta(config.ruta) },
        ],
      },
      {
        "@type": "Course",
        name: `Test de oposiciones de ${op.nombre}`,
        description: config.descripcion,
        provider: { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/") },
        inLanguage: "es",
        educationalLevel: "Preparación de oposiciones",
        isAccessibleForFree: true,
      },
    ],
  };

  return (
    <>
      <Cabecera />
      <main
        className="landing-op flex-1 overflow-x-clip"
        style={{
          ["--op-numero" as string]: tema.numero,
          ["--op-suave" as string]: tema.suave,
          ["--op-numero-oscuro" as string]: tema.numeroOscuro,
          ["--op-suave-oscuro" as string]: tema.suaveOscuro,
        }}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <section className="relative text-white" style={{ backgroundColor: tema.fondo }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(55% 70% at 85% 30%, ${tema.brillo}, transparent 70%)` }}
          />
          {tema.damero && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3 opacity-80"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #007A33 0 10px, #F8FAFC 10px 20px, #111827 20px 30px, #F8FAFC 30px 40px)",
              }}
            />
          )}
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-28">
            <div className="aparecer">
              <div className="flex items-start justify-between gap-3">
                <p className="inline-flex max-w-[calc(100%-5.5rem)] items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-sm font-bold text-white md:max-w-none">
                  <EmblemaOposicion oposicion={config.oposicion} className="size-6 shrink-0" />
                  {config.antetitulo}
                </p>
                <Clara pose="hola" traje={traje} saludoInfinito className="size-20 shrink-0 md:hidden" titulo={tituloClara} />
              </div>
              <h1 className="mt-5 font-display text-[2.15rem] leading-[1.08] font-black tracking-tight md:text-[3.5rem]">
                {config.h1} <span style={{ color: tema.acento }}>{config.h1Acento}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white md:text-xl">{config.entradilla}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={ctaTest}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 font-extrabold tracking-wide uppercase shadow-[0_4px_0_rgb(0_0_0/0.18)] hover:brightness-105 sm:px-8"
                  style={{ backgroundColor: tema.ctaFondo, color: tema.ctaTexto }}
                >
                  Probar un test gratis <ArrowRight aria-hidden size={20} />
                </Link>
                <Link
                  href={registro}
                  className="inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-white/80 bg-white/10 px-6 font-extrabold tracking-wide text-white uppercase hover:bg-white/20"
                >
                  Crear cuenta gratis
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white">
                {["Sin tarjeta", "Sin registro para probar", "Hecho para el móvil"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check aria-hidden size={16} className="text-white" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aparecer relative hidden justify-center md:flex [animation-delay:120ms]">
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{ backgroundColor: tema.brillo }}
              />
              <Clara pose="hola" traje={traje} saludoInfinito className="relative size-72" titulo={tituloClara} />
            </div>
          </div>
        </section>

        <section aria-label="El examen en cifras" className="relative z-10 mx-auto -mt-10 max-w-6xl px-4">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {cifras.map((c, i) => {
              const Icono = ICONO_CIFRA[i] ?? Scale;
              return (
                <li key={c.l} className="tarjeta flex flex-col items-center p-4 text-center">
                  <Icono aria-hidden size={22} style={{ color: "var(--op-acento-ui)" }} />
                  <p className="cifras mt-1 font-display text-3xl font-black">{c.n}</p>
                  <p className="text-sm font-semibold text-pizarra">{c.l}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <BloquePruebaSocial datos={social} />

        {config.bloqueFresco && (
          <section aria-labelledby="convocatoria-fresca" className="px-4 pt-16">
            <div className="mx-auto max-w-6xl">
              <p className="antetitulo" style={{ color: "var(--op-acento-ui)" }}>
                Datos oficiales
              </p>
              <h2 id="convocatoria-fresca" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
                {config.bloqueFresco.titulo}
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-pizarra">{config.bloqueFresco.intro}</p>
              <div className="mt-6 max-w-3xl">
                <ClaraDice pose="senala" tamano="size-20">
                  Empieza por un test Policía Nacional gratis. Si buscas el tema 9, abre las preguntas de la LO 2/1986.
                </ClaraDice>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {config.bloqueFresco.fichas.map((f) => (
                  <li key={f.l} className="tarjeta p-4">
                    <p className="cifras font-display text-2xl font-black" style={{ color: "var(--op-acento-ui)" }}>
                      {f.n}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-pizarra">{f.l}</p>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {config.bloqueFresco.enlaces.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className="tarjeta flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:border-pino/50">
                      <span className="font-semibold">{e.texto}</span>
                      <ArrowRight aria-hidden size={18} style={{ color: "var(--op-acento-ui)" }} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="examen" className="px-4 pt-16">
          <div className="mx-auto max-w-6xl">
            <p className="antetitulo" style={{ color: "var(--op-acento-ui)" }}>
              El examen
            </p>
            <h2 id="examen" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
              {config.examenTitulo}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {config.examenPuntos.map((p) => (
                <li key={p} className="tarjeta flex items-start gap-3 p-4">
                  <span
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-sm font-black"
                    style={{ backgroundColor: "var(--op-fondo-suave)", color: "var(--op-acento-ui)" }}
                  >
                    <Check aria-hidden size={16} strokeWidth={3} />
                  </span>
                  <span className="text-[0.975rem] leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {muestra.length > 0 && (
          <section aria-labelledby="prueba" className="px-4 pt-16">
            <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="antetitulo" style={{ color: "var(--op-acento-ui)" }}>
                  Pruébalo aquí
                </p>
                <h2 id="prueba" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
                  {config.pruebaTitulo}
                </h2>
                <p className="mt-3 text-lg text-pizarra">{config.pruebaTexto}</p>
              </div>
              <PreguntaPortada
                preguntas={muestra}
                titulo={`Del banco de ${op.corto}`}
                cta={{ href: ctaTest, texto: "Haz un test completo" }}
                claraTraje={traje}
              />
            </div>
          </section>
        )}

        <section aria-labelledby="motivos" className="bloque">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo" style={{ color: "var(--op-acento-ui)" }}>
              Hecho para opositar
            </p>
            <h2 id="motivos" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Para aprobar {op.corto} hay que entender cada fallo
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MOTIVOS.map((m) => (
                <li key={m.t} className="tarjeta p-5">
                  <span className="grid size-11 place-items-center rounded-2xl" style={{ backgroundColor: "var(--op-fondo-suave)", color: "var(--op-acento-ui)" }}>
                    <m.i aria-hidden size={22} />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-black">{m.t}</h3>
                  <p className="mt-1 text-pizarra">{m.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {micronichos.length > 0 && (
          <section aria-labelledby="micronichos" className="bloque">
            <div className="mx-auto max-w-6xl px-4">
              <h2 id="micronichos" className="font-display text-3xl leading-tight font-extrabold md:text-4xl">
                Practica lo que más se pregunta en {op.corto}
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {micronichos.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 transition hover:border-pino/50">
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{e.texto}</span>
                        <span className="cifras text-sm text-pizarra">{e.total} preguntas validadas</span>
                      </span>
                      <ArrowRight aria-hidden size={18} className="shrink-0" style={{ color: "var(--op-acento-ui)" }} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="temario" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo" style={{ color: "var(--op-acento-ui)" }}>
              Temario {op.corto}
            </p>
            <h2 id="temario" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
              {config.temarioTitulo}
              {preguntas > 0 ? ` · ${miles(preguntas)} preguntas` : ""}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-pizarra">{config.temarioTexto}</p>
            <div className="mt-8 flex flex-col gap-6">
              {bloques.map((b) => {
                const hechos = b.temas.filter((t) => t.test).length;
                const psico = config.psicotecnicosEnApp && b.temas.every((t) => !t.test);
                return (
                  <article key={b.clave} className="rounded-3xl border-2 border-filete bg-papel p-4 md:p-6">
                    <header className="flex items-center gap-3">
                      <span
                        className="grid size-11 shrink-0 place-items-center rounded-2xl text-white"
                        style={{ backgroundColor: tema.fondo }}
                      >
                        {psico ? <Brain aria-hidden size={22} /> : <Gavel aria-hidden size={22} />}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-black">
                          Bloque {b.clave} · {b.nombre}
                        </h3>
                        <p className="cifras text-sm font-semibold text-pizarra">
                          {psico
                            ? "Test público de psicotécnicos"
                            : hechos === b.temas.length
                              ? `${b.temas.length} temas con test`
                              : `${hechos} de ${b.temas.length} temas con test`}
                        </p>
                      </div>
                    </header>
                    <ul className="mt-4 grid gap-x-6 md:grid-cols-2">
                      {b.temas.map((t) => (
                        <li key={t.numero} className="border-t border-filete">
                          {t.test ? (
                            <Link href={`/test/${t.test.slug}`} className="group flex min-h-12 items-center gap-3 py-1.5 text-[0.9375rem] hover:opacity-80">
                              <span
                                className="cifras grid size-8 shrink-0 place-items-center rounded-lg text-sm font-black"
                                style={{ backgroundColor: "var(--op-fondo-suave)", color: "var(--op-acento-ui)" }}
                              >
                                {t.numero}
                              </span>
                              <span className="min-w-0 flex-1 leading-snug" title={t.titulo}>
                                {tituloCorto(t.titulo)}
                              </span>
                              <span className="cifras shrink-0 text-xs font-bold text-pizarra">{t.test.total} preg.</span>
                              <ArrowRight aria-hidden size={15} className="shrink-0 transition group-hover:translate-x-0.5" style={{ color: "var(--op-acento-ui)" }} />
                            </Link>
                          ) : (
                            <div className="flex min-h-12 items-center gap-3 py-1.5 text-[0.9375rem] text-pizarra">
                              <span className="cifras grid size-8 shrink-0 place-items-center rounded-lg bg-papel-hundido text-sm font-black">{t.numero}</span>
                              <span className="min-w-0 flex-1 leading-snug" title={t.titulo}>
                                {tituloCorto(t.titulo)}
                              </span>
                              {psico ? (
                                <Link
                                  href={config.oposicion === "policia-nacional" ? "/test/psicotecnicos-policia-nacional" : "/test/psicotecnicos"}
                                  className="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold"
                                  style={{ backgroundColor: "var(--op-fondo-suave)", color: "var(--op-acento-ui)" }}
                                >
                                  Test gratis
                                </Link>
                              ) : (
                                <span className="shrink-0 rounded-full bg-papel-hundido px-2 py-0.5 text-xs font-bold">Próximamente</span>
                              )}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="como" className="bloque">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="como" className="font-display text-3xl leading-tight font-extrabold md:text-4xl">
              {config.comoTitulo}
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {config.pasos.map((p, i) => (
                <li key={p.t} className="tarjeta p-5">
                  <span
                    className="grid size-10 place-items-center rounded-full font-display text-lg font-black text-white"
                    style={{ backgroundColor: tema.fondo }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-black">{p.t}</h3>
                  <p className="mt-1 text-pizarra">{p.d}</p>
                </li>
              ))}
            </ol>
            {(config.guias?.length || config.guia) && (
              <ul className="mt-8 flex flex-col gap-2">
                {(config.guias ?? (config.guia ? [{ href: config.guia, texto: `Cómo preparar ${op.corto}, paso a paso` }] : [])).map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="enlace">
                      {g.texto}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {rutaConvocatoriaDeOposicion(config.oposicion) && (
              <p className="mt-4">
                <Link href={rutaConvocatoriaDeOposicion(config.oposicion)!} className="enlace">
                  Convocatoria, fecha de examen y nota de corte
                </Link>
              </p>
            )}
            <p className="mt-2">
              <Link href={`/temario/${config.ruta.slice(1)}`} className="enlace">
                Temario oficial de {op.corto}
              </Link>
            </p>
          </div>
        </section>

        <section id="planes" aria-labelledby="planes-titulo" className="bloque scroll-mt-16 border-t border-filete bg-superficie">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="planes-titulo" className="text-center font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Empieza gratis. Pasa a Premium cuando quieras.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-lg text-pizarra">
              Una sola suscripción para todas las oposiciones. Sin permanencia: cancelas en un clic.
            </p>
            <div className="mt-8">
              <Comparativa ctaGratis={registro} ctaPremium="/suscripcion" />
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold md:text-4xl">
              Preguntas frecuentes sobre {op.nombre.replace(/\s*\(.*\)/, "")}
            </h2>
            <div className="mt-6">
              <Faq items={config.faq} />
            </div>
          </div>
        </section>

        <section className="px-4 pb-16">
          <div
            className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-[2rem] px-6 py-10 text-center text-white"
            style={{ backgroundColor: tema.fondo }}
          >
            <Clara pose="celebra" traje={traje} className="size-28" />
            <h2 className="font-display text-3xl font-black md:text-4xl">{config.cierreTitulo}</h2>
            <p className="max-w-md text-white">Sin tarjeta. Si no te gusta, no pierdes nada.</p>
            <Link
              href={ctaTest}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 font-extrabold tracking-wide uppercase shadow-[0_4px_0_rgb(0_0_0/0.18)] hover:brightness-105"
              style={{ backgroundColor: tema.ctaFondo, color: tema.ctaTexto }}
            >
              Hacer un test gratis <ArrowRight aria-hidden size={20} />
            </Link>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-pizarra">{config.aviso}</p>
        </section>
      </main>
      <CtaFija href={registro} texto="Empezar gratis" />
      <Pie />
    </>
  );
}
