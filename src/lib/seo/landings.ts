import { examenEstimado } from "@/lib/examen";
import { CUOTA_GRATIS, LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";

export type FaqItem = { q: string; a: string };

export type CifraLanding = { n: string; l: string; real?: "preguntas" };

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
  /** Fondo del hero. Si falta, se usa el pino de las landings anteriores. */
  heroFondo?: string;
  /** Color del texto del botón principal sobre el hero. */
  ctaTexto?: string;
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
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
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
    guias: [
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/sueldo-administrativo-estado", texto: "Sueldo de Administrativo del Estado" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo del Estado" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/administrativo-estado", texto: "Plan de estudio de Administrativo del Estado" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
    ],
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
    guias: [
      { href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" },
      { href: "/guias/sueldo-agente-hacienda", texto: "Sueldo de Agente de Hacienda" },
      { href: "/guias/requisitos-agente-hacienda", texto: "Requisitos de Agente de Hacienda" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/agente-hacienda", texto: "Plan de estudio de Agente de Hacienda" },
    ],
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
    guias: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/sueldo-tramitacion-procesal", texto: "Sueldo de Tramitación Procesal" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/tramitacion-procesal", texto: "Plan de estudio de Tramitación Procesal" },
      { href: "/auxilio-judicial", texto: "También preparamos Auxilio Judicial" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
    ],
    aviso:
      "Web independiente. No pertenece al Ministerio de Justicia. La convocatoria oficial se publica en el BOE y en la web del Ministerio de Justicia.",
    psicotecnicosEnApp: false,
  },
  {
    oposicion: "auxilio-judicial",
    ruta: LANDING_OPOSICION["auxilio-judicial"],
    titulo: "Test Auxilio Judicial",
    descripcion:
      "Test de Auxilio Judicial (C2): 26 temas, Justicia y Derecho procesal. Cada pregunta explica la respuesta y cita el artículo del BOE.",
    keywords: [
      "test auxilio judicial",
      "oposiciones auxilio judicial",
      "temario auxilio judicial",
      "examen auxilio judicial justicia",
      "test derecho procesal auxilio judicial",
    ],
    antetitulo: "Oposiciones Auxilio Judicial · Justicia C2",
    h1: "Test de Auxilio Judicial que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 26 temas del programa: organización del Estado, Administración de Justicia y Derecho procesal. Cada pregunta cita el artículo del BOE.",
    nombreMiga: "Auxilio Judicial",
    cifras: [
      { n: "26", l: "temas oficiales" },
      { n: "C2", l: "grupo · título de ESO" },
      { n: "", l: "preguntas validadas disponibles", real: "preguntas" },
      { n: "3", l: "tests gratis sin registro" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Auxilio Judicial?",
        a: "Hay dos ejercicios el mismo día. El primero: 100 preguntas test de los 26 temas, cuatro opciones y 100 minutos. El acierto suma 0,60 y el error resta 0,15 (un cuarto). Se califica de 0 a 60 y el mínimo es 30. El segundo: 40 preguntas sobre dos casos prácticos de diligencia judicial, en 60 minutos. Aquí practicas el cuestionario; el caso práctico no entra en el simulacro.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 26 temas: 1 a 5 de organización del Estado, 6 a 15 de Administración de Justicia y 16 a 26 de Derecho procesal, Registro Civil y archivo judicial.",
      },
      {
        q: "¿Qué título piden?",
        a: "Es grupo C2: Graduado en Educación Secundaria Obligatoria o equivalente. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("auxilio-judicial")}. ${notaExamen("auxilio-judicial")}`,
      },
      {
        q: "¿Sirve si también preparo Tramitación Procesal?",
        a: "Sí. Los temas 1 a 15 coinciden casi enteros. Auxilio es C2 y tiene 26 temas, sin ofimática. Tramitación es C1, con 37 temas y un ejercicio de Windows y Microsoft 365. Puedes cambiar de oposición en tu cuenta.",
      },
      ...FAQ_COMUN("Auxilio Judicial"),
    ],
    guia: "/guias/como-preparar-auxilio-judicial",
    guias: [
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/sueldo-auxilio-judicial", texto: "Sueldo de Auxilio Judicial" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/auxilio-judicial", texto: "Plan de estudio de Auxilio Judicial" },
      { href: "/tramitacion-procesal", texto: "También preparamos Tramitación Procesal" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
    ],
    aviso:
      "Web independiente. No pertenece al Ministerio de Justicia. La convocatoria oficial se publica en el BOE y en la web del Ministerio de Justicia.",
    psicotecnicosEnApp: false,
    heroFondo: "#312e81",
  },
  {
    oposicion: "guardia-civil",
    ruta: LANDING_OPOSICION["guardia-civil"],
    titulo: "Test Guardia Civil",
    descripcion:
      "Test de Guardia Civil, Cabos y Guardias: 25 temas oficiales y test por tema. Cada pregunta explica la respuesta y cita el BOE.",
    keywords: [
      "test guardia civil",
      "oposiciones guardia civil",
      "temario guardia civil cabos y guardias",
      "examen guardia civil",
      "test escala de cabos y guardias",
    ],
    antetitulo: "Oposiciones Guardia Civil · Cabos y Guardias",
    h1: "Test de Guardia Civil que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 25 temas del programa oficial. Practicas los que ya tienen preguntas validadas. Cada una cita el artículo y tus fallos vuelven hasta que los dominas.",
    nombreMiga: "Guardia Civil",
    cifras: [
      { n: "25", l: "temas oficiales" },
      { n: "", l: "preguntas validadas disponibles", real: "preguntas" },
      { n: "3", l: "tests gratis sin registro" },
      { n: "C1", l: "equivalencia retributiva" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Guardia Civil?",
        a: "El acceso es por concurso-oposición. La prueba de conocimientos dura 140 minutos: ortografía, gramática, 100 preguntas del temario y 20 de inglés. Cada pregunta de conocimientos tiene cuatro opciones y el error resta un tercio. Hace falta al menos 50 sobre 100. Después vienen psicotécnicos, físicas, entrevista y reconocimiento médico.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 25 temas, del temario de la Resolución de 26 de junio de 2019, modificado el 3 de octubre de 2022. Aquí ves todos. El test público solo abre los temas que ya tienen preguntas validadas.",
      },
      {
        q: "¿Qué título piden?",
        a: "Hay que cumplir alguno de los requisitos de acceso a Formación Profesional de Grado Medio. El más habitual es el Graduado en ESO o un nivel superior. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("guardia-civil")}. ${notaExamen("guardia-civil")}`,
      },
      {
        q: "¿Sirve si también preparo Policía Nacional?",
        a: "Hay materias comunes: Constitución, penal, extranjería, seguridad ciudadana y protección de datos. Los programas no son iguales. Policía pide Bachiller; Guardia Civil pide el nivel de acceso a Grado Medio y no superar 40 años en el año de la convocatoria. Puedes cambiar de oposición en tu cuenta.",
      },
      ...FAQ_COMUN("la Guardia Civil"),
    ],
    guia: "/guias/como-preparar-guardia-civil",
    guias: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/sueldo-guardia-civil", texto: "Sueldo de Guardia Civil" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/guardia-civil", texto: "Plan de estudio de Guardia Civil" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/policia-local-andalucia", texto: "También preparamos Policía Local de Andalucía" },
      { href: "/guias/policia-nacional-vs-guardia-civil", texto: "Policía Nacional o Guardia Civil" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
    ],
    aviso:
      "Web independiente. No pertenece a la Guardia Civil ni al Ministerio del Interior o de Defensa. La convocatoria oficial se publica en el BOE y en la web de la Guardia Civil.",
    psicotecnicosEnApp: false,
    heroFondo: "#1a2e14",
    ctaTexto: "#1a2e14",
  },
  {
    oposicion: "policia-local-andalucia",
    ruta: LANDING_OPOSICION["policia-local-andalucia"],
    titulo: "Test Policía Local Andalucía",
    descripcion:
      "Test de Policía Local de Andalucía (C1): 45 temas oficiales y test por tema. Cada pregunta explica la respuesta y cita el BOE.",
    keywords: [
      "test policía local andalucía",
      "oposiciones policía local andalucía",
      "temario policía local andalucía",
      "examen policía local andalucía",
      "test policía local c1",
    ],
    antetitulo: "Oposiciones Policía Local · Andalucía C1",
    h1: "Test de Policía Local de Andalucía que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 45 temas del temario unificado. Practicas los que ya tienen preguntas validadas. Cada una cita el artículo y tus fallos vuelven hasta que los dominas.",
    nombreMiga: "Policía Local Andalucía",
    cifras: [
      { n: "45", l: "temas oficiales" },
      { n: "", l: "preguntas validadas disponibles", real: "preguntas" },
      { n: "3", l: "tests gratis sin registro" },
      { n: "C1", l: "subgrupo · Bachiller o Técnico" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Policía Local de Andalucía?",
        a: "El acceso a Policía es por oposición. Hay pruebas físicas, un cuestionario de 100 preguntas con cuatro opciones y un caso práctico, psicotécnicos y reconocimiento médico. El cuestionario y el caso se califican de 0 a 10 y hace falta un 5 en cada uno. El conjunto dura, como mínimo, tres horas. El Decreto 8/2026 penaliza los errores; la fracción la concreta cada convocatoria. Aquí practicamos el cuestionario.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 45 temas del anexo III del Decreto 8/2026, comunes a los ayuntamientos andaluces. Aquí ves todos. El test público solo abre los temas que ya tienen preguntas validadas. El resto figura como Próximamente.",
      },
      {
        q: "¿Qué título piden?",
        a: "La escala básica es subgrupo C1: Bachiller, Técnico o titulación equivalente. Lo concreta el Decreto 8/2026 y la convocatoria de cada ayuntamiento.",
      },
      {
        q: "¿Quién convoca las plazas?",
        a: "Cada ayuntamiento andaluz publica su convocatoria en el Boletín Oficial de la Provincia, con anuncio en el BOE y en el BOJA. El Decreto 8/2026 también permite la convocatoria unificada si el municipio se lo encomienda a la Junta.",
      },
      {
        q: "¿Sirve si también preparo Policía Nacional o Guardia Civil?",
        a: "Hay materias comunes: Constitución, penal, seguridad ciudadana y Fuerzas y Cuerpos. Los programas no son iguales. Policía Local de Andalucía pide Bachiller o Técnico, carnets A2 y B, y no tiene un tope de 40 años. Puedes cambiar de oposición en tu cuenta.",
      },
      ...FAQ_COMUN("la Policía Local de Andalucía"),
    ],
    guia: "/guias/como-preparar-policia-local-andalucia",
    guias: [
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local de Andalucía" },
      { href: "/guias/sueldo-policia-local-andalucia", texto: "Sueldo de Policía Local de Andalucía" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local de Andalucía" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/policia-local-andalucia", texto: "Plan de estudio de Policía Local de Andalucía" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/guardia-civil", texto: "También preparamos Guardia Civil" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
    ],
    aviso:
      "Web independiente. No pertenece a ningún ayuntamiento andaluz ni a la Junta de Andalucía. La convocatoria oficial se publica en el BOP, el BOJA y el BOE.",
    psicotecnicosEnApp: false,
    heroFondo: "#0C4C86",
    ctaTexto: "#083056",
  },
  {
    oposicion: "correos",
    ruta: LANDING_OPOSICION.correos,
    titulo: "Test Correos laboral fijo",
    descripcion:
      "Test de Correos, personal laboral fijo: 12 temas oficiales, psicotécnicos y test por tema. Cada pregunta explica la respuesta.",
    keywords: [
      "test correos",
      "oposiciones correos personal laboral fijo",
      "temario correos 12 temas",
      "examen correos reparto",
      "test atención al cliente correos",
    ],
    antetitulo: "Oposiciones Correos · Personal laboral fijo",
    h1: "Test de Correos que",
    h1Acento: "te explican cada respuesta",
    entradilla:
      "Los 12 temas del programa oficial, más psicotécnicos. Cada pregunta cita la norma o la fuente oficial y tus fallos vuelven hasta que los dominas.",
    nombreMiga: "Correos",
    cifras: [
      { n: "12", l: "temas oficiales" },
      { n: "", l: "preguntas validadas disponibles", real: "preguntas" },
      { n: "3", l: "tests gratis sin registro" },
      { n: "ESO", l: "titulación de acceso habitual" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Correos?",
        a: "En la última convocatoria hubo dos pruebas: Reparto y Agente de Clasificación, y Atención al Cliente. Cada una tenía 90 preguntas del temario y 10 psicotécnicas, en 110 minutos. El acierto valía 0,60 y el error no restaba. Después viene la fase de méritos.",
      },
      {
        q: "¿Cuántos temas tiene el temario?",
        a: "Son 12 temas del Anexo III del primer desarrollo de bases de 14 de octubre de 2022. Aquí practicas esos 12 y, aparte, los psicotécnicos.",
      },
      {
        q: "¿Qué título piden?",
        a: "La última convocatoria pidió ESO, Graduado Escolar o equivalente, o experiencia equivalente según el convenio. Lo concreta cada convocatoria en el portal de empleo de Correos.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria de referencia es ${convocatoria("correos")}. ${notaExamen("correos")}`,
      },
      {
        q: "¿Dónde se publica la convocatoria?",
        a: "Correos es una sociedad estatal. Sus procesos de ingreso no salen como oposición del BOE: se publican en el portal de empleo de Correos y en administracion.gob.es.",
      },
      ...FAQ_COMUN("Correos"),
    ],
    guia: "/guias/como-preparar-correos",
    guias: [
      { href: "/guias/como-preparar-correos", texto: "Cómo preparar Correos" },
      { href: "/guias/temario-examen-correos", texto: "Temario y examen de Correos" },
      { href: "/guias/baremo-meritos-correos", texto: "Baremo de méritos de Correos" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/correos", texto: "Plan de estudio de Correos" },
    ],
    aviso:
      "Web independiente. No pertenece a Correos ni al Grupo SEPI. La convocatoria oficial se publica en el portal de empleo de Correos.",
    psicotecnicosEnApp: true,
    heroFondo: "#003a70",
    ctaTexto: "#003a70",
  },
];

export function landingPorOposicion(slug: string): LandingOposicion | undefined {
  return LANDINGS.find((l) => l.oposicion === slug);
}
