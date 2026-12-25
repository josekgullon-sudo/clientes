import { examenEstimado } from "@/lib/examen";
import { CUOTA_GRATIS, LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";

export type FaqItem = { q: string; a: string };

export type CifraLanding = { n: string; l: string };

export type LandingOposicion = {
  oposicion: SlugLanding;
  ruta: string;
  titulo: string;
  descripcion: string;
  keywords: string[];
  antetitulo: string;
  h1: string;
  h1Acento: string;
  entradilla: string;
  nombreMiga: string;
  cifras: CifraLanding[];
  faq: FaqItem[];
  guia?: string;
  guias?: { href: string; texto: string }[];
  aviso: string;
  psicotecnicosEnApp: boolean;
};

function notaExamen(slug: string): string {
  return examenEstimado(slug)?.nota ?? "La fecha oficial la publica el BOE.";
}

function convocatoria(slug: string): string {
  return examenEstimado(slug)?.convocatoria ?? "la última convocatoria";
}

const FAQ_COMUN = (nombre: string): FaqItem[] => [
  {
    q: "¿Son preguntas del examen oficial?",
    a: `No. Las escribimos a partir de las leyes del programa y de fuentes públicas. Cada pregunta explica su respuesta y cita el artículo. Esta web es independiente y no está vinculada a ningún organismo que convoque ${nombre}.`,
  },
  {
    q: "¿Qué puedo hacer gratis?",
    a: `${CUOTA_GRATIS} preguntas al día con su explicación, el repaso de tus fallos y los niveles 1 y 2 de cada tema, sin tarjeta. En cada tema público haces hasta tres test de diez preguntas sin registrarte.`,
  },
  {
    q: "¿Qué incluye Premium?",
    a: "Preguntas sin límite, todos los niveles, simulacros completos con el tiempo del examen y predicción de nota. Cancelas desde tu cuenta, sin permanencia. La suscripción sirve para todas las oposiciones.",
  },
];

export const LANDINGS: LandingOposicion[] = [
  {
    oposicion: "aux-age",
    ruta: LANDING_OPOSICION["aux-age"],
    titulo: "Test Auxiliar Administrativo",
    descripcion:
      "Test de Auxiliar Administrativo del Estado (C2): temario, ofimática y psicotécnicos. Cada pregunta explica la respuesta y cita el BOE.",
    keywords: [
      "test auxiliar administrativo",
      "oposiciones auxiliar administrativo del estado",
      "temario auxiliar administrativo",
      "examen auxiliar administrativo estado",
      "psicotécnicos auxiliar administrativo",
    ],
    antetitulo: "Oposiciones Auxiliar Administrativo · Grupo C2",
    h1: "Test de Auxiliar Administrativo que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 28 temas del programa, ofimática de Windows 11 y Microsoft 365, y psicotécnicos. Cada pregunta cita el artículo del BOE y tus fallos vuelven hasta que los dominas.",
    nombreMiga: "Auxiliar Administrativo",
    cifras: [
      { n: "110", l: "preguntas en el examen (60 + 50)" },
      { n: "90 min", l: "para las dos partes" },
      { n: "28", l: "temas del programa oficial" },
      { n: "C2", l: "grupo · título de ESO" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Auxiliar Administrativo del Estado?",
        a: "Es un ejercicio único de 90 minutos con dos partes eliminatorias. La primera: 30 preguntas del bloque I y 30 psicotécnicas. La segunda: 50 preguntas de ofimática (Windows 11 y Microsoft 365). Cada error resta un tercio. El simulacro de la app reproduce las 110 preguntas.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "El programa oficial tiene 28 temas: 16 de organización pública y 12 de actividad administrativa y ofimática. Aquí practicamos además cuatro bloques de psicotécnicos (aptitud numérica, verbal, administrativa y razonamiento lógico), que no tienen temario oficial.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("aux-age")}. ${notaExamen("aux-age")}`,
      },
      {
        q: "¿Por qué las preguntas tienen cuatro opciones?",
        a: "El examen oficial también usa cuatro opciones y resta un tercio por cada error. El simulacro puntúa igual, sobre 50.",
      },
      {
        q: "¿Incluye ofimática y psicotécnicos?",
        a: "Sí. Hay test de Windows 11, Word, Excel, Access, Outlook e Internet, y psicotécnicos de series, cálculo, plazos y razonamiento, con la solución explicada.",
      },
      ...FAQ_COMUN("el Auxiliar Administrativo del Estado"),
    ],
    guia: "/guias/como-preparar-auxiliar-administrativo",
    guias: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/sueldo-auxiliar-administrativo", texto: "Sueldo de Auxiliar Administrativo" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar Administrativo" },
    ],
    aviso:
      "Web independiente. No pertenece al INAP ni a la Administración General del Estado. La convocatoria oficial se publica en el BOE y en el INAP.",
    psicotecnicosEnApp: true,
  },
  {
    oposicion: "admin-age",
    ruta: LANDING_OPOSICION["admin-age"],
    titulo: "Test Administrativo del Estado",
    descripcion:
      "Test de Administrativo del Estado (C1): 45 temas, ofimática y simulacro. Cada pregunta explica la respuesta y cita el artículo del BOE.",
    keywords: [
      "test administrativo del estado",
      "oposiciones administrativo age",
      "temario administrativo del estado",
      "examen administrativo c1",
      "simulacro administrativo del estado",
    ],
    antetitulo: "Oposiciones Administrativo del Estado · Grupo C1",
    h1: "Test de Administrativo del Estado que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 45 temas del programa, de organización del Estado a ofimática. Cada pregunta cita el artículo del BOE y tus fallos vuelven hasta que los dominas.",
    nombreMiga: "Administrativo del Estado",
    cifras: [
      { n: "70", l: "preguntas en el cuestionario" },
      { n: "100 min", l: "para el ejercicio completo" },
      { n: "45", l: "temas en el programa" },
      { n: "C1", l: "Bachiller o Técnico" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Administrativo del Estado?",
        a: "Es un ejercicio único de 100 minutos con dos partes eliminatorias. La primera: un cuestionario de 70 preguntas (40 de los bloques I a V y 30 de ofimática). La segunda: un supuesto práctico de 20 preguntas, a elegir entre dos. Cada error resta un tercio. El simulacro de la app reproduce el cuestionario; el supuesto no entra.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 45 temas en seis bloques: organización del Estado, oficinas públicas, derecho administrativo, personal, gestión financiera e informática y ofimática.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("admin-age")}. ${notaExamen("admin-age")}`,
      },
      {
        q: "¿Practicáis el supuesto práctico?",
        a: "El supuesto es un cuestionario de 20 preguntas sobre los bloques II a V. Aquí entrenas esos temas con test. El simulacro se centra en las 70 preguntas de la primera parte, con tiempo proporcional.",
      },
      {
        q: "¿Sirve si ya preparo el Auxiliar?",
        a: "Hay materias comunes (Constitución, procedimiento, ofimática), pero el Administrativo es C1: más temas de personal, contratos, presupuesto y derecho administrativo. Elige la oposición al registrarte; puedes cambiarla después.",
      },
      ...FAQ_COMUN("el Administrativo del Estado"),
    ],
    guia: "/guias/como-preparar-administrativo-estado",
    aviso:
      "Web independiente. No pertenece al INAP ni a la Administración General del Estado. La convocatoria oficial se publica en el BOE y en el INAP.",
    psicotecnicosEnApp: false,
  },
  {
    oposicion: "agente-aeat",
    ruta: LANDING_OPOSICION["agente-aeat"],
    titulo: "Test Agente de Hacienda",
    descripcion:
      "Test de Agente de la Hacienda Pública (C1): temario, Derecho tributario y simulacro de 80 preguntas. Cada respuesta cita el BOE.",
    keywords: [
      "test agente de hacienda",
      "oposiciones agente hacienda pública",
      "temario agente aeat",
      "examen agente hacienda pública",
      "test derecho tributario oposiciones",
    ],
    antetitulo: "Oposiciones Agente de Hacienda · Grupo C1",
    h1: "Test de Agente de Hacienda que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 32 temas del programa: materias comunes, Derecho administrativo y 20 temas de Derecho tributario. Cada pregunta cita el artículo del BOE.",
    nombreMiga: "Agente de Hacienda",
    cifras: [
      { n: "80", l: "preguntas en el primer ejercicio" },
      { n: "90 min", l: "para el cuestionario" },
      { n: "32", l: "temas en el programa" },
      { n: "1/4", l: "resta cada error" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Agente de la Hacienda Pública?",
        a: "El primer ejercicio es un cuestionario de 80 preguntas sobre todo el programa, con cuatro opciones, 90 minutos y nota de 0 a 10. Cada error resta un cuarto. El segundo ejercicio son diez supuestos prácticos con respuesta razonada: no se practica aquí con test.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 32 temas: 7 de materias comunes, 5 de Derecho administrativo general y 20 de Hacienda Pública y Derecho tributario (LGT, IRPF, IVA, Sociedades y Aduanas).",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("agente-aeat")}. ${notaExamen("agente-aeat")}`,
      },
      {
        q: "¿La nota es sobre 10?",
        a: "Sí. El primer ejercicio se califica de 0 a 10. El simulacro de la app usa la misma escala y resta un cuarto por error.",
      },
      {
        q: "¿Incluye IRPF, IVA y Sociedades?",
        a: "Sí. Hay test de los temas 27 a 32, con preguntas que citan la ley del impuesto o el Código Aduanero cuando el artículo es estable.",
      },
      ...FAQ_COMUN("Agente de la Hacienda Pública"),
    ],
    guia: "/guias/como-preparar-agente-hacienda",
    guias: [{ href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" }],
    aviso:
      "Web independiente. No pertenece a la Agencia Tributaria ni al Ministerio de Hacienda. La convocatoria oficial se publica en el BOE y en la web de la AEAT.",
    psicotecnicosEnApp: false,
  },
  {
    oposicion: "tramitacion-procesal",
    ruta: LANDING_OPOSICION["tramitacion-procesal"],
    titulo: "Test Tramitación Procesal",
    descripcion:
      "Test de Tramitación Procesal y Administrativa (C1): temario, Derecho procesal y ofimática. Cada respuesta cita el artículo del BOE.",
    keywords: [
      "test tramitación procesal",
      "oposiciones tramitación procesal",
      "temario tramitación procesal",
      "examen tramitación procesal justicia",
      "test derecho procesal oposiciones",
    ],
    antetitulo: "Oposiciones Tramitación Procesal · Justicia C1",
    h1: "Test de Tramitación Procesal que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 37 temas del programa: organización del Estado, Administración de Justicia, Derecho procesal y ofimática. Cada pregunta cita el artículo del BOE.",
    nombreMiga: "Tramitación Procesal",
    cifras: [
      { n: "100", l: "preguntas del primer ejercicio" },
      { n: "100 min", l: "para el test de temas 1 a 31" },
      { n: "37", l: "temas en el programa" },
      { n: "1/4", l: "resta cada error" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Tramitación Procesal?",
        a: "El primer ejercicio son 100 preguntas test sobre los temas 1 a 31, con cuatro opciones y 100 minutos. El acierto suma 0,60 y el error resta 0,15 (un cuarto). El tercer ejercicio son 20 preguntas de Windows y Microsoft 365 en 40 minutos. El segundo, un caso práctico, no se practica aquí. El simulacro reúne el test y la ofimática: 120 preguntas y 140 minutos.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 37 temas: 1 a 5 de organización del Estado, 6 a 15 de Administración de Justicia, 16 a 31 de Derecho procesal y Registro Civil, y 32 a 37 de informática y ofimática.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("tramitacion-procesal")}. ${notaExamen("tramitacion-procesal")}`,
      },
      {
        q: "¿Incluye LEC, LECrim y el Registro Civil?",
        a: "Sí. Hay test de procedimiento civil, penal, contencioso, laboral, recursos, actos de comunicación y Registro Civil, con la explicación y el artículo.",
      },
      {
        q: "¿Practicáis el caso práctico?",
        a: "No. El segundo ejercicio es un caso práctico de 10 preguntas. Aquí entrenas el cuestionario de los temas 1 a 31 y la ofimática de los temas 32 a 37.",
      },
      ...FAQ_COMUN("Tramitación Procesal y Administrativa"),
    ],
    guia: "/guias/como-preparar-tramitacion-procesal",
    guias: [{ href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" }],
    aviso:
      "Web independiente. No pertenece al Ministerio de Justicia. La convocatoria oficial se publica en el BOE y en la web del Ministerio de Justicia.",
    psicotecnicosEnApp: false,
  },
];

export function landingPorOposicion(slug: string): LandingOposicion | undefined {
  return LANDINGS.find((l) => l.oposicion === slug);
}
