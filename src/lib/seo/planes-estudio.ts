import { LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";
import type { FaqItem } from "./landings";
import { RUTA_PLAN } from "./plan-estudio";

export type PlanEstudioSeo = {
  oposicion: SlugLanding;
  slug: string;
  ruta: string;
  titulo: string;
  descripcion: string;
  keywords: string[];
  h1: string;
  h1Acento: string;
  entradilla: string;
  nombreMiga: string;
  landing: string;
  guia: string;
  faq: FaqItem[];
};

export const INDICE_PLAN = {
  ruta: "/plan-estudio",
  titulo: "Plan de estudio por oposición",
  descripcion:
    "Elige tu oposición y arma un plan de estudio en tres vueltas. Calendario semanal, temas reales y test públicos. Empieza gratis hoy.",
  h1: "Plan de estudio",
  h1Acento: "por oposición",
  entradilla:
    "Elige tu cuerpo. En dos clics ves las semanas, las horas y el temario real, semana a semana, con enlace al test de cada tema.",
};

const FAQ_VUELTAS = (nombre: string, temas: number): FaqItem[] => [
  {
    q: `¿Cuánto tiempo se tarda en preparar ${nombre}?`,
    a: `Depende de tu base y de las horas que tengas. Con 2 horas al día y 6 días a la semana, un plan de 6 meses da para ver los ${temas} temas, repasar y hacer simulacros. Si tienes menos meses, el ritmo de temas por semana sube.`,
  },
  {
    q: "¿Cómo se organizan las tres vueltas?",
    a: "La primera vuelta usa cerca del 55 % del tiempo: temas nuevos y un test al acabar cada uno. La segunda, cerca del 30 %: repaso activo y repetición de fallos. La tercera, cerca del 15 %: simulacros cronometrados y artículos clave.",
  },
  {
    q: "¿Puedo cambiar el plazo o las horas después?",
    a: "Sí. Arriba eliges 3, 6, 9 o 12 meses, las horas al día y si estudias 5 o 6 días. El calendario se recalcula al momento, con fechas reales desde el día de inicio.",
  },
  {
    q: "¿El calendario usa el temario oficial?",
    a: `Sí. Cada semana muestra el número y el título de los temas reales de ${nombre}. Si el tema tiene test público, el enlace te lleva a esa página.`,
  },
  {
    q: "¿Puedo imprimir el planning?",
    a: "Sí. Pulsa «Imprimir o guardar en PDF». Se ocultan botones y barras para que te quede el resumen, la semana tipo y el calendario.",
  },
];

export const PLANES_ESTUDIO: PlanEstudioSeo[] = [
  {
    oposicion: "aux-age",
    slug: "auxiliar-administrativo",
    ruta: RUTA_PLAN["aux-age"],
    titulo: "Plan de estudio Auxiliar AGE",
    descripcion:
      "Plan de estudio de Auxiliar Administrativo: tres vueltas, calendario semanal y test de cada tema. Ajusta meses y horas y empieza gratis.",
    keywords: [
      "plan de estudio auxiliar administrativo",
      "planning estudio auxiliar administrativo",
      "cómo estudiar auxiliar administrativo",
      "temario auxiliar administrativo calendario",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Auxiliar Administrativo",
    entradilla:
      "Los 32 temas del programa, con ofimática y psicotécnicos. Elige plazo y horas. Ves el calendario real y el test de cada tema.",
    nombreMiga: "Auxiliar Administrativo",
    landing: LANDING_OPOSICION["aux-age"],
    guia: "/guias/como-preparar-auxiliar-administrativo",
    faq: FAQ_VUELTAS("Auxiliar Administrativo", 32),
  },
  {
    oposicion: "admin-age",
    slug: "administrativo-estado",
    ruta: RUTA_PLAN["admin-age"],
    titulo: "Plan de estudio Administrativo",
    descripcion:
      "Plan de estudio de Administrativo del Estado: 45 temas en tres vueltas, calendario semanal y test públicos. Ajusta meses y horas.",
    keywords: [
      "plan de estudio administrativo del estado",
      "planning estudio administrativo age",
      "cómo estudiar administrativo c1",
      "calendario temario administrativo",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Administrativo del Estado",
    entradilla:
      "Los 45 temas, de organización del Estado a ofimática. Elige plazo y horas. El calendario reparte el temario real semana a semana.",
    nombreMiga: "Administrativo del Estado",
    landing: LANDING_OPOSICION["admin-age"],
    guia: "/guias/como-preparar-administrativo-estado",
    faq: FAQ_VUELTAS("Administrativo del Estado", 45),
  },
  {
    oposicion: "agente-aeat",
    slug: "agente-hacienda",
    ruta: RUTA_PLAN["agente-aeat"],
    titulo: "Plan de estudio Agente Hacienda",
    descripcion:
      "Plan de estudio de Agente de Hacienda: 32 temas, tres vueltas y calendario semanal. Enlaza el test de cada tema y empieza gratis.",
    keywords: [
      "plan de estudio agente de hacienda",
      "planning estudio agente hacienda pública",
      "cómo estudiar agente aeat",
      "calendario temario derecho tributario",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Agente de Hacienda",
    entradilla:
      "Los 32 temas: materias comunes, Derecho administrativo y tributario. Elige plazo y horas. Cada semana trae temas reales y su test.",
    nombreMiga: "Agente de Hacienda",
    landing: LANDING_OPOSICION["agente-aeat"],
    guia: "/guias/como-preparar-agente-hacienda",
    faq: FAQ_VUELTAS("Agente de Hacienda", 32),
  },
  {
    oposicion: "tramitacion-procesal",
    slug: "tramitacion-procesal",
    ruta: RUTA_PLAN["tramitacion-procesal"],
    titulo: "Plan estudio Tramitación Procesal",
    descripcion:
      "Plan de estudio de Tramitación Procesal: 37 temas, tres vueltas y calendario semanal. Test de cada tema y simulacros al final.",
    keywords: [
      "plan de estudio tramitación procesal",
      "planning estudio tramitación procesal",
      "cómo estudiar tramitación procesal",
      "calendario temario justicia c1",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Tramitación Procesal",
    entradilla:
      "Los 37 temas: Estado, Justicia, Derecho procesal y ofimática. Elige plazo y horas. El calendario usa el temario real y sus test.",
    nombreMiga: "Tramitación Procesal",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    guia: "/guias/como-preparar-tramitacion-procesal",
    faq: FAQ_VUELTAS("Tramitación Procesal", 37),
  },
  {
    oposicion: "auxilio-judicial",
    slug: "auxilio-judicial",
    ruta: RUTA_PLAN["auxilio-judicial"],
    titulo: "Plan de estudio Auxilio Judicial",
    descripcion:
      "Plan de estudio de Auxilio Judicial: 26 temas en tres vueltas, calendario semanal y test públicos. Ajusta meses, horas y empieza.",
    keywords: [
      "plan de estudio auxilio judicial",
      "planning estudio auxilio judicial",
      "cómo estudiar auxilio judicial",
      "calendario temario auxilio judicial",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Auxilio Judicial",
    entradilla:
      "Los 26 temas de Justicia C2. Elige plazo y horas. Ves las tres vueltas, las fechas reales y el test de cada tema publicado.",
    nombreMiga: "Auxilio Judicial",
    landing: LANDING_OPOSICION["auxilio-judicial"],
    guia: "/guias/como-preparar-auxilio-judicial",
    faq: FAQ_VUELTAS("Auxilio Judicial", 26),
  },
  {
    oposicion: "policia-nacional",
    slug: "policia-nacional",
    ruta: RUTA_PLAN["policia-nacional"],
    titulo: "Plan de estudio Policía Nacional",
    descripcion:
      "Plan de estudio de Policía Nacional: temario, psicotécnicos y tres vueltas. Calendario semanal con test reales. Empieza gratis.",
    keywords: [
      "plan de estudio policía nacional",
      "planning estudio policía nacional",
      "cómo estudiar policía nacional escala básica",
      "calendario temario policía nacional",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Policía Nacional",
    entradilla:
      "Los 48 temas, con psicotécnicos. Elige plazo y horas. El calendario reparte el temario real y enlaza los test publicados.",
    nombreMiga: "Policía Nacional",
    landing: LANDING_OPOSICION["policia-nacional"],
    guia: "/guias/como-preparar-policia-nacional",
    faq: FAQ_VUELTAS("Policía Nacional", 48),
  },
  {
    oposicion: "guardia-civil",
    slug: "guardia-civil",
    ruta: RUTA_PLAN["guardia-civil"],
    titulo: "Plan de estudio Guardia Civil",
    descripcion:
      "Plan de estudio de Guardia Civil: 25 temas en tres vueltas, calendario semanal y test públicos. Ajusta meses, horas y empieza.",
    keywords: [
      "plan de estudio guardia civil",
      "planning estudio guardia civil",
      "cómo estudiar guardia civil cabos y guardias",
      "calendario temario guardia civil",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Guardia Civil",
    entradilla:
      "Los 25 temas de Cabos y Guardias. Elige plazo y horas. Ves las tres vueltas, las fechas reales y el test de cada tema publicado.",
    nombreMiga: "Guardia Civil",
    landing: LANDING_OPOSICION["guardia-civil"],
    guia: "/guias/como-preparar-guardia-civil",
    faq: FAQ_VUELTAS("Guardia Civil", 25),
  },
  {
    oposicion: "policia-local-andalucia",
    slug: "policia-local-andalucia",
    ruta: RUTA_PLAN["policia-local-andalucia"],
    titulo: "Plan estudio Policía Local",
    descripcion:
      "Plan de estudio de Policía Local de Andalucía: 45 temas en tres vueltas, calendario semanal y test públicos. Empieza gratis.",
    keywords: [
      "plan de estudio policía local andalucía",
      "planning estudio policía local",
      "cómo estudiar policía local andalucía",
      "calendario temario policía local",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Policía Local",
    entradilla:
      "Los 45 temas del temario unificado. Elige plazo y horas. Ves las tres vueltas, las fechas reales y el test de cada tema publicado.",
    nombreMiga: "Policía Local Andalucía",
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    guia: "/guias/como-preparar-policia-local-andalucia",
    faq: FAQ_VUELTAS("Policía Local de Andalucía", 45),
  },
  {
    oposicion: "correos",
    slug: "correos",
    ruta: RUTA_PLAN.correos,
    titulo: "Plan de estudio Correos",
    descripcion:
      "Plan de estudio de Correos: 12 temas y psicotécnicos en tres vueltas, calendario semanal y test públicos. Empieza gratis.",
    keywords: [
      "plan de estudio correos",
      "planning estudio correos laboral fijo",
      "cómo estudiar correos reparto",
      "calendario temario correos",
    ],
    h1: "Plan de estudio de",
    h1Acento: "Correos",
    entradilla:
      "Los 12 temas oficiales y los psicotécnicos. Elige plazo y horas. Ves las tres vueltas, las fechas reales y el test de cada tema.",
    nombreMiga: "Correos",
    landing: LANDING_OPOSICION.correos,
    guia: "/guias/como-preparar-correos",
    faq: FAQ_VUELTAS("Correos", 15),
  },
];

export const FAQ_HUB_PLAN: FaqItem[] = [
  {
    q: "¿Cuánto tiempo se tarda en preparar una oposición?",
    a: "Depende del temario y de tus horas. Un plan de 6 meses a 2 horas diarias da para una primera vuelta, un repaso y simulacros. Si partes de cero, 9 o 12 meses suelen ir más holgados.",
  },
  {
    q: "¿Qué son las tres vueltas?",
    a: "Primera: temas nuevos y test al acabar cada uno, cerca del 55 % del tiempo. Segunda: repaso y fallos, cerca del 30 %. Tercera: simulacros cronometrados y artículos clave, cerca del 15 %.",
  },
  {
    q: "¿El plan usa temas inventados?",
    a: "No. Cada landing carga los temas reales de esa oposición. Si un tema tiene test público, el calendario enlaza a esa página.",
  },
  {
    q: "¿Puedo calcular también la nota del test?",
    a: "Sí. En la calculadora de nota pones aciertos y fallos y ves la puntuación con la penalización de tu oposición.",
  },
];

export function planPorSlug(slug: string): PlanEstudioSeo | undefined {
  return PLANES_ESTUDIO.find((p) => p.slug === slug);
}

export function planPorOposicion(slug: string): PlanEstudioSeo | undefined {
  return PLANES_ESTUDIO.find((p) => p.oposicion === slug);
}
