import type { Metadata } from "next";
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
  ShieldCheck,
  Target,
  Timer,
  Users,
} from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { CtaFija } from "@/components/cta-fija";
import { Faq } from "@/components/faq";
import { PreguntaPortada } from "@/components/inicio/pregunta-portada";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { Comparativa } from "@/components/planes/comparativa";
import { detalleOposicion, paginaPublica, temasDePrograma } from "@/lib/seo/banco";
import { ENLACES_LANDING } from "@/lib/seo/materias";
import { tituloCorto } from "@/lib/tema";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { CUOTA_GRATIS, SITIO, datosOposicion, urlAbsoluta } from "@/lib/sitio";

const TITULO = "Test Policía Nacional 2027";
const DESCRIPCION =
  "Test de Policía Nacional, Escala Básica: temario, psicotécnicos y simulacro. Cada pregunta explica la respuesta y cita el BOE.";

export const metadata: Metadata = metadatosPublicos({
  titulo: TITULO,
  descripcion: DESCRIPCION,
  ruta: "/policia",
  keywords: [
    "test policía nacional",
    "oposiciones policía nacional",
    "temario policía nacional",
    "examen policía nacional",
    "psicotécnicos policía nacional",
    "simulacro policía nacional",
    "escala básica policía nacional",
  ],
});

const REGISTRO = "/entrar?registro=1&siguiente=%2Fapp%2Fonboarding%3Foposicion%3Dpolicia-nacional";
const NAVY = "bg-[#10234a]";

const FAQ = [
  {
    q: "¿Cómo es el examen de Policía Nacional?",
    a: "La primera prueba de la Escala Básica es un test de 100 preguntas sobre los 45 temas del programa, con tres opciones y 50 minutos. Los errores restan. Después vienen los psicotécnicos, las pruebas físicas, la entrevista personal y el reconocimiento médico.",
  },
  {
    q: "¿Cuántos temas tiene el temario de Policía Nacional?",
    a: "Son 45 temas, en tres bloques: ciencias jurídicas (1 a 26), ciencias sociales (27 a 37) y materias técnico-científicas (38 a 45). Aquí tienes además tres temas de psicotécnicos para entrenar la parte de aptitudes.",
  },
  {
    q: "¿Cuántas plazas hay y cuándo es el próximo examen?",
    a: "La convocatoria de 2026 ofertó 2.704 plazas. La de 2027 todavía no está publicada: calculamos otoño de 2027 a partir de la última, pero no es una fecha oficial. La oficial sale en el BOE y en la web de la Policía Nacional.",
  },
  {
    q: "¿Son preguntas del examen oficial?",
    a: "No. Las escribimos nosotros a partir de las leyes del programa y de fuentes públicas. Cada pregunta explica su respuesta y cita el artículo. Esta web es independiente y no está vinculada a la Policía Nacional ni al Ministerio del Interior.",
  },
  {
    q: "¿Por qué las preguntas tienen cuatro opciones si el examen tiene tres?",
    a: "Para que un fallo y un acierto pesen como en el examen real. Con cuatro opciones restamos un tercio por error, que es la penalización equivalente a restar la mitad con tres opciones. El simulacro puntúa de forma parecida a la prueba oficial.",
  },
  {
    q: "¿Incluye psicotécnicos?",
    a: "Sí: series, cálculo, razonamiento verbal y lógico, con la solución explicada paso a paso. No hay temario oficial de psicotécnicos, así que sirven para entrenar el tipo de ejercicio.",
  },
  {
    q: "¿Qué puedo hacer gratis?",
    a: `${CUOTA_GRATIS} preguntas al día con su explicación, el repaso de tus fallos y los niveles 1 y 2 de cada tema, sin tarjeta. En cada tema público haces hasta tres test de diez preguntas sin registrarte.`,
  },
  {
    q: "¿Qué incluye Premium?",
    a: "Preguntas sin límite, todos los niveles, simulacros completos con el tiempo del examen y predicción de nota. Cancelas desde tu cuenta, sin permanencia. La suscripción sirve para todas las oposiciones.",
  },
  {
    q: "¿Sirve para la Guardia Civil?",
    a: "Parte del temario jurídico se parece (Constitución, derecho penal, seguridad ciudadana), pero los programas son distintos. También preparamos Guardia Civil y Policía Local de Andalucía.",
  },
];

const MOTIVOS = [
  { i: BookOpenCheck, t: "Cada respuesta, explicada", d: "Sabes por qué es correcta y por qué las otras no. Y el artículo exacto de la ley al lado." },
  { i: ListChecks, t: "Tus fallos vuelven", d: "Lo que fallas reaparece hasta que lo dominas. Estudias menos y retienes más." },
  { i: Timer, t: "Simulacro con reloj", d: "100 preguntas con el tiempo proporcional al examen y la nota con penalización." },
  { i: Brain, t: "Psicotécnicos incluidos", d: "Series, cálculo y razonamiento con solución explicada para la parte de aptitudes." },
  { i: Laptop, t: "En el móvil, 10 minutos", d: "Hecho para estudiar en el transporte o en un hueco. Racha diaria para no perder el ritmo." },
  { i: Target, t: "Sabes dónde fallas", d: "Progreso por tema y por bloque para repasar lo que de verdad pesa." },
];

const ICONO_BLOQUE = { I: Gavel, II: Users, III: ShieldCheck, IV: Brain } as const;

export default function Policia() {
  const op = datosOposicion("policia-nacional");
  const { temas, preguntas, muestra } = detalleOposicion("policia-nacional");
  const primero = [...temas].sort((a, b) => b.total - a.total)[0];
  const programa = temasDePrograma("policia-nacional");
  const conTest = new Map(temas.map((t) => [t.numero, t]));
  const bloques = Object.entries(op.bloques as Record<string, { nombre: string; titulo?: string }>).map(([clave, info]) => ({
    clave,
    nombre: info.titulo ?? info.nombre,
    temas: programa.filter((t) => t.bloque === clave).map((t) => ({ ...t, test: conTest.get(t.numero) ?? null })),
  }));
  const micronichos = (ENLACES_LANDING["policia-nacional"] ?? [])
    .map((e) => {
      const pagina = paginaPublica(e.href.replace("/test/", ""));
      return pagina && pagina.totalBanco > 0 ? { ...e, total: pagina.totalBanco } : null;
    })
    .filter((e): e is { href: string; texto: string; total: number } => !!e);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlAbsoluta("/") },
          { "@type": "ListItem", position: 2, name: "Policía Nacional", item: urlAbsoluta("/policia") },
        ],
      },
      {
        "@type": "Course",
        name: "Test de oposiciones de Policía Nacional (Escala Básica)",
        description: DESCRIPCION,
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
      <main className="flex-1 overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        {/* Portada */}
        <section className={`${NAVY} relative text-white`}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_30%,rgba(250,204,21,0.18),transparent_70%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-28">
            <div className="aparecer">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-bold text-[#facc15]">
                <ShieldCheck aria-hidden size={16} /> Oposiciones Policía Nacional · Escala Básica
              </p>
              <h1 className="mt-5 font-display text-[2.5rem] leading-[1.05] font-black tracking-tight md:text-[4rem]">
                Test de Policía Nacional que <span className="text-[#facc15]">te explican cada respuesta</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">
                Los 45 temas del programa, psicotécnicos y un simulacro de 100 preguntas. Cada una cita el artículo del BOE y tus
                fallos vuelven hasta que los dominas.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                {primero && (
                  <EnlaceBoton href={`/test/${primero.slug}`} className="brillo-boton sm:px-8">
                    Probar un test gratis <ArrowRight aria-hidden size={20} />
                  </EnlaceBoton>
                )}
                <Link
                  href={REGISTRO}
                  className="inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-white/60 bg-white/10 px-6 font-extrabold tracking-wide text-white uppercase hover:bg-white/20"
                >
                  Crear cuenta gratis
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/85">
                {["Sin tarjeta", "Sin registro para probar", "Hecho para el móvil"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check aria-hidden size={16} className="text-[#4ade80]" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aparecer relative flex justify-center [animation-delay:120ms]">
              <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#facc15]/20 blur-3xl" />
              <Clara pose="hola" traje="policia" saludoInfinito className="relative size-56 md:size-80" titulo="Clara, con gorra y chaleco de policía" />
            </div>
          </div>
        </section>

        {/* Cifras */}
        <section aria-label="El examen en cifras" className="relative z-10 mx-auto -mt-10 max-w-6xl px-4">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { n: "100", l: "preguntas en la primera prueba", i: ListChecks },
              { n: "50 min", l: "para hacer el test", i: Clock },
              { n: "45", l: "temas en el programa", i: Scale },
              { n: "2.704", l: "plazas en la convocatoria de 2026", i: Users },
            ].map((c) => (
              <li key={c.l} className="tarjeta flex flex-col items-center p-4 text-center">
                <c.i aria-hidden size={22} className="text-pino" />
                <p className="cifras mt-1 font-display text-3xl font-black">{c.n}</p>
                <p className="text-sm font-semibold text-pizarra">{c.l}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Prueba en vivo */}
        {muestra.length > 0 && (
          <section aria-labelledby="prueba" className="px-4 pt-16">
            <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="antetitulo">Pruébalo aquí</p>
                <h2 id="prueba" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
                  Una pregunta de verdad, ahora
                </h2>
                <p className="mt-3 text-lg text-pizarra">
                  Responde y mira la corrección: la explicación, el artículo y el porqué de cada fallo. Así es cada pregunta del banco.
                </p>
              </div>
              <PreguntaPortada
                preguntas={muestra}
                titulo="Del banco de Policía Nacional"
                claraTraje="policia"
                cta={{ href: primero ? `/test/${primero.slug}` : REGISTRO, texto: "Haz un test completo" }}
              />
            </div>
          </section>
        )}

        {/* Por qué */}
        <section aria-labelledby="motivos" className="bloque">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo">Hecho para opositar</p>
            <h2 id="motivos" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Para aprobar no basta con hacer test: hay que entender los fallos
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MOTIVOS.map((m) => (
                <li key={m.t} className="tarjeta p-5">
                  <span className="grid size-11 place-items-center rounded-2xl bg-pino-suave text-pino">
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
                Practica lo que más se pregunta
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {micronichos.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 transition hover:border-pino/50">
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{e.texto}</span>
                        <span className="cifras text-sm text-pizarra">{e.total} preguntas validadas</span>
                      </span>
                      <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Temario */}
        <section aria-labelledby="temario" className="bloque border-y border-filete bg-superficie">
          <div className="mx-auto max-w-6xl px-4">
            <p className="antetitulo">Temario Policía Nacional</p>
            <h2 id="temario" className="mt-2 font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Test gratis por tema, con {preguntas > 0 ? `${String(preguntas).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} preguntas` : "cientos de preguntas"}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-pizarra">
              Elige un tema y haz hasta tres test de diez preguntas sin registrarte. Si te gusta, sigues dentro con el banco completo.
            </p>
            <div className="mt-8 flex flex-col gap-6">
              {bloques.map((b) => {
                const Icono = ICONO_BLOQUE[b.clave as keyof typeof ICONO_BLOQUE] ?? Scale;
                const hechos = b.temas.filter((t) => t.test).length;
                return (
                  <article key={b.clave} className="rounded-3xl border-2 border-filete bg-papel p-4 md:p-6">
                    <header className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#10234a] text-[#facc15]">
                        <Icono aria-hidden size={22} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-black">
                          Bloque {b.clave} · {b.nombre}
                        </h3>
                        <p className="cifras text-sm font-semibold text-pizarra">
                          {b.clave === "IV"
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
                            <Link href={`/test/${t.test.slug}`} className="group flex min-h-12 items-center gap-3 py-1.5 text-[0.9375rem] hover:text-pino">
                              <span className="cifras grid size-8 shrink-0 place-items-center rounded-lg bg-pino-suave text-sm font-black text-pino">{t.numero}</span>
                              <span className="flex-1 leading-snug" title={t.titulo}>{tituloCorto(t.titulo)}</span>
                              <span className="cifras shrink-0 text-xs font-bold text-pizarra">{t.test.total} preg.</span>
                              <ArrowRight aria-hidden size={15} className="shrink-0 text-pino transition group-hover:translate-x-0.5" />
                            </Link>
                          ) : (
                            <div className="flex min-h-12 items-center gap-3 py-1.5 text-[0.9375rem] text-pizarra">
                              <span className="cifras grid size-8 shrink-0 place-items-center rounded-lg bg-papel-hundido text-sm font-black">{t.numero}</span>
                              <span className="flex-1 leading-snug" title={t.titulo}>{tituloCorto(t.titulo)}</span>
                              {b.clave === "IV" ? (
                                <Link href="/test/psicotecnicos-policia-nacional" className="shrink-0 rounded-full bg-pino-suave px-2 py-0.5 text-xs font-bold text-pino">
                                  Test gratis
                                </Link>
                              ) : (
                                <span className="shrink-0 rounded-full bg-papel-hundido px-2 py-0.5 text-xs font-bold">Pronto</span>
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

        {/* Cómo funciona */}
        <section aria-labelledby="como" className="bloque">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="como" className="font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Así preparas Policía Nacional en tres pasos
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <Link href="/guias/como-preparar-policia-nacional" className="enlace">
                  Cómo preparar Policía Nacional, paso a paso
                </Link>
              </li>
              <li>
                <Link href="/guias/sueldo-policia-nacional" className="enlace">
                  Sueldo de Policía Nacional
                </Link>
              </li>
              <li>
                <Link href="/guias/requisitos-policia-nacional" className="enlace">
                  Requisitos de Policía Nacional
                </Link>
              </li>
              <li>
                <Link href="/guias/policia-nacional-vs-guardia-civil" className="enlace">
                  Policía Nacional o Guardia Civil
                </Link>
              </li>
              <li>
                <Link href="/calculadora-nota" className="enlace">
                  Calculadora de nota de oposición
                </Link>
              </li>
              <li>
                <Link href="/plan-estudio/policia-nacional" className="enlace">
                  Plan de estudio de Policía Nacional
                </Link>
              </li>
              <li>
                <Link href="/guardia-civil" className="enlace">
                  También preparamos Guardia Civil
                </Link>
              </li>
              <li>
                <Link href="/policia-local-andalucia" className="enlace">
                  También preparamos Policía Local de Andalucía
                </Link>
              </li>
            </ul>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { t: "Haz tu test del día", d: "Diez preguntas de un tema. Con la explicación y el artículo al corregir." },
                { t: "Repasa lo que fallas", d: "Tus errores vuelven en el momento justo para que se queden." },
                { t: "Mide tu nivel con el simulacro", d: "100 preguntas con reloj y nota con penalización, como el examen." },
              ].map((p, i) => (
                <li key={p.t} className="tarjeta p-5">
                  <span className="grid size-10 place-items-center rounded-full bg-[#10234a] font-display text-lg font-black text-[#facc15]">{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-black">{p.t}</h3>
                  <p className="mt-1 text-pizarra">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Planes */}
        <section id="planes" aria-labelledby="planes-titulo" className="bloque scroll-mt-16 border-t border-filete bg-superficie">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="planes-titulo" className="text-center font-display text-3xl leading-tight font-extrabold md:text-4xl">
              Empieza gratis. Pasa a Premium cuando quieras.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-lg text-pizarra">
              Una sola suscripción para todas las oposiciones. Sin permanencia: cancelas en un clic.
            </p>
            <div className="mt-8">
              <Comparativa ctaGratis={REGISTRO} ctaPremium="/suscripcion" />
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section aria-labelledby="faq" className="bloque">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="faq" className="font-display text-3xl font-extrabold md:text-4xl">
              Preguntas frecuentes sobre las oposiciones de Policía Nacional
            </h2>
            <div className="mt-6">
              <Faq items={FAQ} />
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="px-4 pb-16">
          <div className={`${NAVY} mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-[2rem] px-6 py-10 text-center text-white`}>
            <Clara pose="celebra" traje="policia" className="size-28" />
            <h2 className="font-display text-3xl font-black md:text-4xl">Tu primer test de Policía, en cinco minutos</h2>
            <p className="max-w-md text-white/85">Sin tarjeta. Si no te gusta, no pierdes nada.</p>
            <EnlaceBoton href={primero ? `/test/${primero.slug}` : REGISTRO} className="brillo-boton">
              Hacer un test gratis <ArrowRight aria-hidden size={20} />
            </EnlaceBoton>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-pizarra">
            Web independiente. No pertenece a la Policía Nacional ni al Ministerio del Interior y no usa sus escudos ni emblemas. La
            convocatoria oficial se publica en el BOE y en la web de la Policía Nacional.
          </p>
        </section>
      </main>
      <CtaFija href={REGISTRO} texto="Empezar gratis" />
      <Pie />
    </>
  );
}
