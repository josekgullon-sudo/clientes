import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Building2,
  Eye,
  FileSpreadsheet,
  FileText,
  Flag,
  Gavel,
  HeartHandshake,
  Landmark,
  Monitor,
  Scale,
  Shield,
  SpellCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { AbrirAncla } from "@/components/seo/abrir-ancla";
import { detalleOposicion, indiceMaterias, indiceOtrasOposiciones, paginaPublica, rutasPublicas } from "@/lib/seo/banco";
import { slugTemario } from "@/lib/seo/temario";
import { LEYES_DESTACADAS } from "@/lib/seo/materias";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { ENLACES_OPOSICIONES, landingDeOposicion, urlAbsoluta } from "@/lib/sitio";
import { ExploraSitio } from "@/components/seo/explora-sitio";

const ICONOS: Record<string, LucideIcon> = {
  constitucion: Landmark,
  "ley-39-2015": BookOpen,
  "ley-40-2015": Building2,
  "ley-19-2013": Eye,
  "ley-50-1997": Landmark,
  trebep: Users,
  "lo-3-2018": Shield,
  "lo-3-2007": Scale,
  "ley-47-2003": Scale,
  "lo-1-2004": HeartHandshake,
  "rd-208-1996": BookOpen,
  "rd-203-2021": Monitor,
  "rd-951-2005": Scale,
  "ley-7-1985": Building2,
  "lo-6-1985": Gavel,
  tue: Flag,
  tfue: Flag,
  "ley-50-1981": Gavel,
  "lo-2-1986": Shield,
  "lo-10-1995": Gavel,
};

const ICONO_MATERIA: Record<string, LucideIcon> = {
  psicotecnicos: Brain,
  "psicotecnicos-numericos": Brain,
  "psicotecnicos-verbales": BookOpen,
  "psicotecnicos-logicos": Brain,
  "psicotecnicos-administrativos": BookOpen,
  "psicotecnicos-policia-nacional": Shield,
  ofimatica: Monitor,
  "windows-11": Monitor,
  excel: FileSpreadsheet,
  word: FileText,
  ortografia: SpellCheck,
};

export const metadata: Metadata = metadatosPublicos({
  titulo: "Test de oposiciones por ley",
  descripcion:
    "Test gratis por ley y por tema: Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos.",
  ruta: "/test",
});

export default function IndiceTest() {
  const otras = indiceOtrasOposiciones();
  const materias = indiceMaterias();
  const psico = materias.filter((m) => m.grupo === "psico" && (m.slug === "psicotecnicos" || m.slug.startsWith("psicotecnicos-")));
  const ofimatica = materias.filter((m) => m.grupo === "ofimatica" || m.grupo === "lengua");
  const leyes = rutasPublicas()
    .filter((r) => r.tipo === "ley" && r.ambito === "aux")
    .map((r) => paginaPublica(r.slug))
    .filter((p) => p && p.totalBanco > 0 && p.ley);
  const destacadas = LEYES_DESTACADAS.map((slug) => paginaPublica(slug)).filter((p) => p && p.totalBanco > 0 && p.ley);
  const temasAux = detalleOposicion("aux-age").temas;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Test gratis por ley",
    itemListElement: leyes.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p!.h1,
      url: urlAbsoluta(`/test/${p!.slug}`),
    })),
  };

  return (
    <>
      <Cabecera />
      <AbrirAncla />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-16 lg:max-w-6xl 2xl:max-w-[80rem]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <p id="aux-age" className="antetitulo scroll-mt-20">
          Oposiciones de la Administración
        </p>
        <p className="mt-2">
          <Link href="/auxiliar-administrativo" className="enlace">
            Ver la landing de Auxiliar Administrativo
          </Link>
        </p>
        <h1 className="mt-3 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
          Test gratis por oposición
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-pizarra">
          Elige tu oposición y luego un tema o una ley. Cada página trae hasta tres test de diez, con la respuesta explicada.
          Sin registro. Si quieres guardar los fallos, crea una cuenta.
        </p>

        <section aria-labelledby="landings-oposicion" className="mt-8">
          <h2 id="landings-oposicion" className="font-display text-xl font-extrabold">
            Entra por tu oposición
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ENLACES_OPOSICIONES.map((o) => (
              <li key={o.href}>
                <Link
                  href={o.href}
                  className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-filete bg-superficie px-4 font-semibold hover:border-pino/50"
                >
                  <span>
                    Test de {o.nombre}
                    <span className="ml-2 text-sm font-semibold text-pizarra">{o.detalle}</span>
                  </span>
                  <ArrowRight aria-hidden size={16} className="text-pino" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="psicotecnicos" className="mt-10">
          <h2 id="psicotecnicos" className="font-display text-2xl font-extrabold">
            Psicotécnicos
          </h2>
          <p className="mt-2 text-pizarra">Series, cálculo, verbal y lógica, con la solución explicada.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {psico.map((m) => {
              const Icono = ICONO_MATERIA[m.slug] ?? Brain;
              return (
                <li key={m.slug}>
                  <Link
                    href={`/test/${m.slug}`}
                    className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-filete bg-superficie px-4 py-3 transition hover:border-pino/50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-cielo-suave text-cielo-texto">
                      <Icono aria-hidden size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{m.titulo}</span>
                      <span className="cifras text-sm text-pizarra">{m.total} preguntas validadas</span>
                    </span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="leyes-destacadas" className="mt-10">
          <h2 id="leyes-destacadas" className="font-display text-2xl font-extrabold">
            Leyes más preguntadas
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {destacadas.map((p) => {
              const Icono = ICONOS[p!.slug] ?? BookOpen;
              return (
                <li key={p!.slug}>
                  <Link
                    href={`/test/${p!.slug}`}
                    className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-filete bg-superficie px-4 py-3 transition hover:border-pino/50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-oro-suave text-oro-texto">
                      <Icono aria-hidden size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{p!.ley!.nombreCorto === "LO 2/1986" ? "Ley Orgánica 2/1986" : p!.ley!.nombreCorto}</span>
                      <span className="cifras text-sm text-pizarra">{p!.totalBanco} preguntas en el banco</span>
                    </span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="ofimatica" className="mt-10">
          <h2 id="ofimatica" className="font-display text-2xl font-extrabold">
            Ofimática y ortografía
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ofimatica.map((m) => {
              const Icono = ICONO_MATERIA[m.slug] ?? Monitor;
              return (
                <li key={m.slug}>
                  <Link
                    href={`/test/${m.slug}`}
                    className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-filete bg-superficie px-4 py-3 transition hover:border-pino/50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-naranja-suave text-naranja-texto">
                      <Icono aria-hidden size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{m.titulo}</span>
                      <span className="cifras text-sm text-pizarra">{m.total} preguntas validadas</span>
                    </span>
                    <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="temas-aux" className="mt-12">
          <h2 id="temas-aux" className="font-display text-2xl font-extrabold">
            Temas del Auxiliar Administrativo
          </h2>
          <p className="mt-2">
            <Link href="/auxiliar-administrativo" className="enlace">
              Landing de Auxiliar Administrativo
            </Link>
            {" · "}
            <Link href={`/temario/${slugTemario("aux-age")}`} className="enlace">
              Temario oficial del Auxiliar
            </Link>
          </p>
          <ul className="mt-4 grid lg:grid-cols-2 lg:gap-x-8">
            {temasAux.map((t) => (
              <li key={t.slug}>
                <Link href={`/test/${t.slug}`} className="flex min-h-12 items-center gap-3 border-b border-filete py-2 font-semibold hover:text-pino">
                  <span className="cifras w-7 shrink-0 text-pizarra">{t.numero}</span>
                  <span>{t.titulo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <details className="mt-12 rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
          <summary className="min-h-11 cursor-pointer font-display text-xl font-extrabold">Leyes del Auxiliar</summary>
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {leyes.map((p) => {
            const Icono = ICONOS[p!.slug] ?? BookOpen;
            return (
              <li key={p!.slug}>
                <Link
                  href={`/test/${p!.slug}`}
                  className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-filete bg-superficie px-4 py-3 transition hover:border-pino/50"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                    <Icono aria-hidden size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{p!.ley!.nombreCorto}</span>
                    <span className="cifras text-sm text-pizarra">{p!.totalBanco} preguntas en el banco</span>
                  </span>
                  <ArrowRight aria-hidden size={18} className="shrink-0 text-pino" />
                </Link>
              </li>
            );
          })}
        </ul>
        </details>

        {otras.leyes.length > 0 && (
          <section aria-labelledby="otras-normas" className="mt-12">
            <h2 id="otras-normas" className="font-display text-2xl font-extrabold">
              Derecho tributario, procesal y más
            </h2>
            <p className="mt-2 text-pizarra">Normas de Agente de Hacienda, Tramitación Procesal, Auxilio Judicial, Policía Nacional, Guardia Civil, Policía Local y Administrativo.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {otras.leyes.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/test/${l.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-filete bg-superficie px-4 font-semibold transition hover:border-pino/50"
                  >
                    {l.nombreCorto}
                    <ArrowRight aria-hidden size={15} className="text-pino" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {otras.oposiciones.length > 0 && (
          <section aria-labelledby="por-oposicion" className="mt-12">
            <h2 id="por-oposicion" className="font-display text-2xl font-extrabold">
              Test por tema, agrupados por oposición
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              {otras.oposiciones.map((o) => (
                <details key={o.slug} id={o.slug} className="scroll-mt-20 rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
                  <summary className="min-h-11 cursor-pointer font-bold">
                    {o.nombre} <span className="cifras text-sm font-semibold text-pizarra">· {o.temas.length} temas</span>
                  </summary>
                  {landingDeOposicion(o.slug) && (
                    <p className="mt-2">
                      <Link href={landingDeOposicion(o.slug)!} className="enlace">
                        Ver la landing de {o.corto}
                      </Link>
                    </p>
                  )}
                  <ul className="mt-3 flex flex-col">
                    {o.temas.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/test/${t.slug}`} className="flex min-h-12 items-center gap-3 border-b border-filete py-2 font-semibold hover:text-pino">
                          <span className="cifras w-7 shrink-0 text-pizarra">{t.numero}</span>
                          <span>{t.titulo}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 rounded-[1.75rem] bg-pino-suave px-5 py-6">
          <h2 className="font-display text-2xl font-extrabold">¿Quieres guardar los fallos?</h2>
          <p className="mt-2 text-pizarra">Crea una cuenta gratis. Treinta preguntas al día y el repaso de lo que fallas.</p>
          <div className="mt-5">
            <EnlaceBoton href="/entrar?registro=1">Crear cuenta gratis</EnlaceBoton>
          </div>
        </section>
        <ExploraSitio titulo="Guías, convocatorias y plan" />
      </main>
      <Pie />
    </>
  );
}
