import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { indiceOtrasOposiciones } from "@/lib/seo/banco";
import { CUOTA_GRATIS, SITIO } from "@/lib/sitio";

const TITULO = "Test Policía Nacional gratis: temario y simulacro";
const DESCRIPCION =
  "Test para las oposiciones de Policía Nacional (Escala Básica): preguntas por tema del temario oficial, con la explicación y el artículo del BOE. Gratis y sin registro.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: `${SITIO.url}/policia` },
  openGraph: { title: TITULO, description: DESCRIPCION, url: `${SITIO.url}/policia`, type: "website" },
};

const FAQ = [
  {
    q: "¿Cómo es el examen de Policía Nacional?",
    a: "La primera prueba de la Escala Básica es un test de 100 preguntas sobre los 45 temas del programa, con tres opciones y 50 minutos. Los errores restan. Después vienen los psicotécnicos, las pruebas físicas, la entrevista y el reconocimiento médico.",
  },
  {
    q: "¿Qué temas incluye el temario?",
    a: "Tres bloques: ciencias jurídicas (derecho constitucional, penal, procesal, extranjería, seguridad ciudadana y más), ciencias sociales (derechos humanos, globalización, ética, inmigración, lengua) y materias técnico-científicas (informática, armas, vehículos, prevención de riesgos y seguridad vial).",
  },
  {
    q: "¿Estas preguntas son del examen oficial?",
    a: "No. Las escribimos nosotros a partir de las leyes del programa y de fuentes públicas, y cada una explica su respuesta y cita el artículo. Esta web es independiente y no está vinculada a la Policía Nacional ni al Ministerio del Interior.",
  },
  {
    q: "¿Cuántas preguntas tienen cuatro opciones y por qué?",
    a: "En el examen real son tres opciones y el error resta medio punto. Aquí usamos cuatro opciones y restamos un tercio, que es la penalización equivalente, para que el simulacro puntúe de forma parecida.",
  },
  {
    q: "¿Cuántas preguntas puedo hacer gratis?",
    a: `${CUOTA_GRATIS} preguntas al día con su explicación, sin tarjeta. Los test de cada tema de esta página no piden registro.`,
  },
];

export default function Policia() {
  const otras = indiceOtrasOposiciones();
  const op = otras.oposiciones.find((o) => o.slug === "policia-nacional");
  const temas = op?.temas ?? [];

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
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITIO.url },
          { "@type": "ListItem", position: 2, name: "Policía Nacional", item: `${SITIO.url}/policia` },
        ],
      },
    ],
  };

  return (
    <>
      <Cabecera />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <div className="flex items-center gap-4">
          <Clara pose="senala" traje="policia" className="size-24 shrink-0" titulo="Clara con gorra y chaleco de policía" />
          <p className="antetitulo">Oposiciones de seguridad</p>
        </div>
        <h1 className="mt-4 font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight md:text-[2.75rem]">
          Test de Policía Nacional con cada respuesta explicada
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-pizarra">
          Practica el temario de la Escala Básica por temas: derecho, extranjería, seguridad ciudadana, informática y
          psicotécnicos. Cada pregunta cita el artículo del BOE.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <EnlaceBoton href="/entrar?registro=1">
            Crear cuenta gratis <ArrowRight aria-hidden size={20} />
          </EnlaceBoton>
          {temas[0] && (
            <EnlaceBoton href={`/test/${temas[0].slug}`} variante="texto">
              Probar un test sin registro
            </EnlaceBoton>
          )}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-pizarra">
          {["45 temas del programa", "Simulacro de 100 preguntas", "Psicotécnicos"].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check aria-hidden size={16} className="text-pino" strokeWidth={3} /> {t}
            </li>
          ))}
        </ul>

        <section aria-labelledby="temas" className="mt-12">
          <h2 id="temas" className="font-display text-2xl font-extrabold">
            Test gratis por tema
          </h2>
          <p className="mt-2 text-pizarra">Elige un tema. Hasta diez preguntas por página, sin cuenta.</p>
          <ul className="mt-4 flex flex-col">
            {temas.map((t) => (
              <li key={t.slug} className="border-b border-filete last:border-b-0">
                <Link href={`/test/${t.slug}`} className="enlace flex min-h-11 items-center justify-between gap-3 py-1">
                  <span>
                    Tema {t.numero}. {t.titulo}
                  </span>
                  <ArrowRight aria-hidden size={16} className="shrink-0 text-pino" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq" className="mt-12">
          <h2 id="faq" className="font-display text-2xl font-extrabold">
            Preguntas frecuentes
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
                <summary className="min-h-11 cursor-pointer font-bold">{f.q}</summary>
                <p className="mt-2 text-pizarra">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-pizarra">
          Web independiente. No pertenece a la Policía Nacional ni al Ministerio del Interior y no usa sus escudos ni
          emblemas. La convocatoria oficial se publica en el BOE y en la web de la Policía Nacional.
        </p>
      </main>
      <Pie />
    </>
  );
}
