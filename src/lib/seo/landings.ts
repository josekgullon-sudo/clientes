import { examenEstimado } from "@/lib/examen";
import { CUOTA_GRATIS, LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";

export type FaqItem = { q: string; a: string };

export type CifraLanding = { n: string; l: string; real?: "preguntas" };

export type PasoLanding = { t: string; d: string };

export type FichaFresco = { n: string; l: string };

export type BloqueFresco = {
  titulo: string;
  intro: string;
  fichas: FichaFresco[];
  enlaces: { href: string; texto: string }[];
};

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
  bloqueFresco?: BloqueFresco;
  faq: FaqItem[];
  guia?: string;
  guias?: { href: string; texto: string }[];
  aviso: string;
  psicotecnicosEnApp: boolean;
  pruebaTitulo: string;
  pruebaTexto: string;
  temarioTitulo: string;
  temarioTexto: string;
  comoTitulo: string;
  pasos: PasoLanding[];
  cierreTitulo: string;
  examenTitulo: string;
  examenPuntos: string[];
};

function notaExamen(slug: string): string {
  return examenEstimado(slug)?.nota ?? "La fecha oficial la publica el BOE.";
}

function convocatoria(slug: string): string {
  return examenEstimado(slug)?.convocatoria ?? "la última convocatoria";
}

const FAQ_PRODUCTO = (nombre: string): FaqItem[] => [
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
    titulo: "Test Auxiliar Administrativo C2",
    descripcion:
      "Test Auxiliar Administrativo del Estado C2 gratis: 28 temas, ofimática y psicotécnicos. 110 minutos y un tercio por error. Cada respuesta, explicada.",
    keywords: [
      "test auxiliar administrativo",
      "test auxiliar administrativo del estado c2",
      "oposiciones auxiliar administrativo del estado",
      "temario auxiliar administrativo",
      "examen auxiliar administrativo estado",
      "psicotécnicos auxiliar administrativo",
    ],
    antetitulo: "Auxiliar Administrativo del Estado · C2",
    h1: "Test de Auxiliar Administrativo C2",
    h1Acento: "con cada respuesta explicada",
    entradilla:
      "Preparas el Cuerpo General Auxiliar. Aquí practicas los 28 temas, Windows 11, Microsoft 365 y los psicotécnicos del ejercicio único.",
    nombreMiga: "Auxiliar Administrativo",
    cifras: [
      { n: "110", l: "preguntas: 60 + 50" },
      { n: "110 min", l: "ejercicio único 2026" },
      { n: "1/3", l: "resta cada error" },
      { n: "28", l: "temas del programa" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Auxiliar Administrativo del Estado?",
        a: "Es un ejercicio único. La convocatoria de 2026 marca 110 minutos. Primera parte: hasta 60 preguntas de organización y psicotécnicos. Segunda: hasta 50 de ofimática (Windows 11 y Microsoft 365). Cada error resta un tercio. El blanco no resta. Fuente: BOE-A-2026-24839.",
      },
      {
        q: "¿Cuántos temas tiene el temario del Auxiliar C2?",
        a: "El programa oficial tiene 28 temas: 16 de organización pública y 12 de actividad administrativa y ofimática. Aquí hay además psicotécnicos de aptitud numérica, verbal, administrativa y lógica.",
      },
      {
        q: "¿Qué título piden para el Auxiliar AGE?",
        a: "Es grupo C2. El acceso habitual es el Graduado en ESO o equivalente. Lo concreta la convocatoria del BOE y la sede del INAP.",
      },
      {
        q: "¿Cuándo es el próximo examen de Auxiliar?",
        a: `La última convocatoria publicada es ${convocatoria("aux-age")}. ${notaExamen("aux-age")}`,
      },
      {
        q: "¿Incluye ofimática y psicotécnicos?",
        a: "Sí. Hay test de Windows 11, Word, Excel, Access, Outlook e Internet, y psicotécnicos de series, cálculo, plazos y razonamiento, con la solución explicada.",
      },
      ...FAQ_PRODUCTO("el Auxiliar Administrativo del Estado"),
    ],
    guia: "/guias/como-preparar-auxiliar-administrativo",
    guias: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/sueldo-auxiliar-administrativo", texto: "Sueldo de Auxiliar Administrativo" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar Administrativo" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/convocatorias/auxiliar-administrativo", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece al INAP ni a la Administración General del Estado. La convocatoria oficial se publica en el BOE y en el INAP.",
    psicotecnicosEnApp: true,
    pruebaTitulo: "Una pregunta de Auxiliar, ahora",
    pruebaTexto: "Responde un ítem del C2. Al corregir ves la explicación, el artículo y por qué fallan las otras opciones.",
    temarioTitulo: "Test por tema del Auxiliar C2",
    temarioTexto: "Elige un tema de organización, ofimática o psicotécnicos. Hasta tres test de diez preguntas, sin registrarte.",
    comoTitulo: "Así preparas el Auxiliar AGE",
    pasos: [
      { t: "Haz el test del día", d: "Diez preguntas de un tema C2. Corriges con el artículo al lado." },
      { t: "Repasa ofimática y fallos", d: "Windows 11 y Microsoft 365 vuelven hasta que los dominas." },
      { t: "Mide el ejercicio único", d: "Simulacro con las dos partes, el reloj y la resta de un tercio." },
    ],
    cierreTitulo: "Tu primer test de Auxiliar, en cinco minutos",
    examenTitulo: "El examen del Auxiliar C2, en claro",
    examenPuntos: [
      "Ejercicio único con dos partes eliminatorias.",
      "Hasta 60 preguntas de temario y psicotécnicos, y hasta 50 de ofimática.",
      "Cada error resta un tercio. El blanco no resta.",
      "Normas que más caen: Constitución, Ley 39/2015, Ley 40/2015 y TREBEP.",
    ],
  },
  {
    oposicion: "admin-age",
    ruta: LANDING_OPOSICION["admin-age"],
    titulo: "Test Administrativo Estado C1",
    descripcion:
      "Test Administrativo del Estado C1 gratis: 45 temas, ofimática y cuestionario de 70 preguntas. Cada error resta un tercio. Respuesta explicada.",
    keywords: [
      "test administrativo del estado",
      "test administrativo del estado c1",
      "oposiciones administrativo age",
      "temario administrativo del estado",
      "examen administrativo c1",
      "simulacro administrativo del estado",
    ],
    antetitulo: "Administrativo del Estado · Grupo C1",
    h1: "Test de Administrativo del Estado C1",
    h1Acento: "para el cuestionario y la ofimática",
    entradilla:
      "El C1 pide 45 temas: organización, oficinas, derecho administrativo, personal, presupuesto e informática. Aquí entrenas el cuestionario de 70 preguntas.",
    nombreMiga: "Administrativo del Estado",
    cifras: [
      { n: "70", l: "preguntas del cuestionario" },
      { n: "100 min", l: "para el ejercicio" },
      { n: "1/3", l: "resta cada error" },
      { n: "45", l: "temas en el programa" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Administrativo del Estado?",
        a: "Es un ejercicio único de 100 minutos con dos partes eliminatorias. La primera: 70 preguntas (40 de los bloques I a V y 30 de ofimática). La segunda: un supuesto de 20 preguntas, a elegir entre dos. Cada error resta un tercio. El simulacro reproduce el cuestionario; el supuesto no entra.",
      },
      {
        q: "¿Cuántos temas tiene el Administrativo C1?",
        a: "Son 45 temas en seis bloques: organización del Estado, oficinas públicas, derecho administrativo, personal, gestión financiera e informática.",
      },
      {
        q: "¿Qué título piden?",
        a: "Grupo C1: Bachiller, Técnico o titulación equivalente. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("admin-age")}. ${notaExamen("admin-age")}`,
      },
      {
        q: "¿Practicáis el supuesto práctico?",
        a: "El supuesto es un cuestionario de 20 preguntas sobre los bloques II a V. Aquí entrenas esos temas con test. El simulacro se centra en las 70 preguntas de la primera parte.",
      },
      {
        q: "¿Sirve si ya preparo el Auxiliar?",
        a: "Hay materias comunes (Constitución, procedimiento, ofimática), pero el Administrativo es C1: más temas de personal, contratos, presupuesto y derecho administrativo.",
      },
      ...FAQ_PRODUCTO("el Administrativo del Estado"),
    ],
    guia: "/guias/como-preparar-administrativo-estado",
    guias: [
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/sueldo-administrativo-estado", texto: "Sueldo de Administrativo del Estado" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo del Estado" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/administrativo-estado", texto: "Plan de estudio de Administrativo del Estado" },
      { href: "/convocatorias/administrativo-estado", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece al INAP ni a la Administración General del Estado. La convocatoria oficial se publica en el BOE y en el INAP.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Administrativo C1",
    pruebaTexto: "Prueba un ítem del temario C1. Ves la corrección, el artículo y el fallo típico de cada distractor.",
    temarioTitulo: "Test por tema del Administrativo C1",
    temarioTexto: "Abre un tema de los 45. Practicas personal, contratos, presupuesto u ofimática con diez preguntas.",
    comoTitulo: "Así preparas el Administrativo AGE",
    pasos: [
      { t: "Estudia un tema C1", d: "Diez preguntas del bloque que toque, con la cita legal al corregir." },
      { t: "Refuerza ofimática", d: "Las 30 preguntas de Windows y Microsoft 365 pesan en el cuestionario." },
      { t: "Haz el simulacro de 70", d: "Reloj y resta de un tercio, como la primera parte del examen." },
    ],
    cierreTitulo: "Tu primer test de Administrativo, en cinco minutos",
    examenTitulo: "El examen del Administrativo C1, en claro",
    examenPuntos: [
      "Cuestionario de 70 preguntas y supuesto de 20, en 100 minutos.",
      "40 preguntas de los bloques I a V y 30 de ofimática.",
      "Cada error resta un tercio. El blanco no resta.",
      "Normas clave: Constitución, Ley 39/2015, Ley 40/2015, TREBEP y contratos.",
    ],
  },
  {
    oposicion: "agente-aeat",
    ruta: LANDING_OPOSICION["agente-aeat"],
    titulo: "Test Agente Hacienda Pública",
    descripcion:
      "Test Agente de la Hacienda Pública C1: 32 temas, LGT, IRPF e IVA. Primer ejercicio de 80 preguntas, 90 minutos y un cuarto por error.",
    keywords: [
      "test agente de hacienda",
      "test agente hacienda pública",
      "oposiciones agente hacienda pública",
      "temario agente aeat",
      "examen agente hacienda pública",
      "test derecho tributario oposiciones",
    ],
    antetitulo: "Agente de la Hacienda Pública · C1",
    h1: "Test de Agente de Hacienda Pública",
    h1Acento: "con Derecho tributario explicado",
    entradilla:
      "El C1 de la Agencia Tributaria pide 32 temas: materias comunes, Derecho administrativo y 20 temas de Hacienda, LGT, IRPF, IVA, Sociedades y Aduanas.",
    nombreMiga: "Agente de Hacienda",
    cifras: [
      { n: "80", l: "preguntas del primer ejercicio" },
      { n: "90 min", l: "para el cuestionario" },
      { n: "1/4", l: "resta cada error" },
      { n: "32", l: "temas en el programa" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Agente de la Hacienda Pública?",
        a: "El primer ejercicio es un cuestionario de 80 preguntas sobre todo el programa, cuatro opciones, 90 minutos y nota de 0 a 10. Cada error resta un cuarto. El segundo ejercicio son diez supuestos prácticos con respuesta razonada: no se practica aquí con test.",
      },
      {
        q: "¿Cuántos temas tiene el temario de Agente AEAT?",
        a: "Son 32 temas: 7 de materias comunes, 5 de Derecho administrativo general y 20 de Hacienda Pública y Derecho tributario.",
      },
      {
        q: "¿La nota es sobre 10?",
        a: "Sí. El primer ejercicio se califica de 0 a 10. El simulacro usa la misma escala y resta un cuarto por error.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("agente-aeat")}. ${notaExamen("agente-aeat")}`,
      },
      {
        q: "¿Incluye LGT, IRPF, IVA y Sociedades?",
        a: "Sí. Hay test de la Ley General Tributaria y de los temas 27 a 32, con preguntas que citan la ley del impuesto o el Código Aduanero cuando el artículo es estable.",
      },
      ...FAQ_PRODUCTO("Agente de la Hacienda Pública"),
    ],
    guia: "/guias/como-preparar-agente-hacienda",
    guias: [
      { href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" },
      { href: "/guias/sueldo-agente-hacienda", texto: "Sueldo de Agente de Hacienda" },
      { href: "/guias/requisitos-agente-hacienda", texto: "Requisitos de Agente de Hacienda" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/agente-hacienda", texto: "Plan de estudio de Agente de Hacienda" },
      { href: "/convocatorias/agente-hacienda", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece a la Agencia Tributaria ni al Ministerio de Hacienda. La convocatoria oficial se publica en el BOE y en la web de la AEAT.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Hacienda, ahora",
    pruebaTexto: "Responde un ítem de Agente AEAT. Al corregir ves el artículo de la LGT o de la ley del impuesto.",
    temarioTitulo: "Test por tema de Agente de Hacienda",
    temarioTexto: "Entra en materias comunes, Derecho administrativo o un impuesto. Diez preguntas con la cita al lado.",
    comoTitulo: "Así preparas Agente de Hacienda",
    pasos: [
      { t: "Cierra las materias comunes", d: "Constitución, procedimiento y TREBEP, con explicación en cada fallo." },
      { t: "Ataca el bloque tributario", d: "LGT, IRPF, IVA, Sociedades y Aduanas, tema a tema." },
      { t: "Simula las 80 preguntas", d: "90 minutos, nota sobre 10 y un cuarto de resta por error." },
    ],
    cierreTitulo: "Tu primer test de Hacienda, en cinco minutos",
    examenTitulo: "El examen de Agente AEAT, en claro",
    examenPuntos: [
      "Primer ejercicio: 80 preguntas, 90 minutos, nota de 0 a 10.",
      "Cada error resta un cuarto. El blanco no resta.",
      "Segundo ejercicio: supuestos prácticos. Aquí no se practican.",
      "Normas clave: LGT, IRPF, IVA, Impuesto sobre Sociedades y Código Aduanero.",
    ],
  },
  {
    oposicion: "tramitacion-procesal",
    ruta: LANDING_OPOSICION["tramitacion-procesal"],
    titulo: "Test Tramitación Procesal C1",
    descripcion:
      "Test Tramitación Procesal C1 gratis: 37 temas, LOPJ, LEC y ofimática. Primer ejercicio de 100 preguntas. Cada error resta un cuarto.",
    keywords: [
      "test tramitación procesal",
      "test tramitación procesal c1",
      "oposiciones tramitación procesal",
      "temario tramitación procesal",
      "examen tramitación procesal justicia",
      "test derecho procesal oposiciones",
    ],
    antetitulo: "Tramitación Procesal · Justicia C1",
    h1: "Test de Tramitación Procesal C1",
    h1Acento: "de Justicia, con el artículo al lado",
    entradilla:
      "El Cuerpo de Tramitación pide 37 temas: Estado, Administración de Justicia, Derecho procesal, Registro Civil y ofimática. Aquí entrenas el test y Windows.",
    nombreMiga: "Tramitación Procesal",
    cifras: [
      { n: "100", l: "preguntas del primer ejercicio" },
      { n: "100 min", l: "para el test de temas" },
      { n: "1/4", l: "resta cada error" },
      { n: "37", l: "temas en el programa" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Tramitación Procesal?",
        a: "El primer ejercicio son 100 preguntas test sobre los temas 1 a 31, cuatro opciones y 100 minutos. El acierto suma 0,60 y el error resta 0,15 (un cuarto). El tercer ejercicio son 20 preguntas de Windows y Microsoft 365 en 40 minutos. El caso práctico no se practica aquí. El simulacro reúne test y ofimática: 120 preguntas y 140 minutos.",
      },
      {
        q: "¿Cuántos temas tiene Tramitación Procesal?",
        a: "Son 37 temas: 1 a 5 de organización del Estado, 6 a 15 de Administración de Justicia, 16 a 31 de Derecho procesal y Registro Civil, y 32 a 37 de informática.",
      },
      {
        q: "¿Qué título piden?",
        a: "Grupo C1: Bachiller, Técnico o equivalente. Lo concreta la convocatoria de Justicia en el BOE.",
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
        a: "No. El segundo ejercicio es un caso práctico. Aquí entrenas el cuestionario de los temas 1 a 31 y la ofimática de los temas 32 a 37.",
      },
      ...FAQ_PRODUCTO("Tramitación Procesal y Administrativa"),
    ],
    guia: "/guias/como-preparar-tramitacion-procesal",
    guias: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/sueldo-tramitacion-procesal", texto: "Sueldo de Tramitación Procesal" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/tramitacion-procesal", texto: "Plan de estudio de Tramitación Procesal" },
      { href: "/convocatorias/tramitacion-procesal", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/auxilio-judicial", texto: "También preparamos Auxilio Judicial" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece al Ministerio de Justicia. La convocatoria oficial se publica en el BOE y en la web del Ministerio de Justicia.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Tramitación, ahora",
    pruebaTexto: "Responde un ítem de Justicia C1. Ves la corrección con la LOPJ, la LEC o la norma que toque.",
    temarioTitulo: "Test por tema de Tramitación Procesal",
    temarioTexto: "Elige Estado, Justicia, procesal u ofimática. Diez preguntas y el artículo al corregir.",
    comoTitulo: "Así preparas Tramitación Procesal",
    pasos: [
      { t: "Cierra Justicia y procesal", d: "Temas 6 a 31: LOPJ, LEC, LECrim y Registro Civil." },
      { t: "No dejes la ofimática", d: "El tercer ejercicio son 20 preguntas de Windows y Microsoft 365." },
      { t: "Simula test y ofimática", d: "120 preguntas y 140 minutos, con un cuarto de resta." },
    ],
    cierreTitulo: "Tu primer test de Tramitación, en cinco minutos",
    examenTitulo: "El examen de Tramitación C1, en claro",
    examenPuntos: [
      "Primer ejercicio: 100 preguntas de los temas 1 a 31, en 100 minutos.",
      "El acierto suma 0,60 y el error resta 0,15.",
      "Tercer ejercicio: 20 preguntas de ofimática en 40 minutos.",
      "Normas clave: LOPJ, LEC, LECrim, LRJS y Ley 20/2011 del Registro Civil.",
    ],
  },
  {
    oposicion: "auxilio-judicial",
    ruta: LANDING_OPOSICION["auxilio-judicial"],
    titulo: "Test Auxilio Judicial C2",
    descripcion:
      "Test Auxilio Judicial C2 gratis: 26 temas, Justicia y Derecho procesal. Primer ejercicio de 100 preguntas y 100 minutos. Un cuarto por error.",
    keywords: [
      "test auxilio judicial",
      "test auxilio judicial c2",
      "oposiciones auxilio judicial",
      "temario auxilio judicial",
      "examen auxilio judicial justicia",
      "test derecho procesal auxilio judicial",
    ],
    antetitulo: "Auxilio Judicial · Justicia C2",
    h1: "Test de Auxilio Judicial C2",
    h1Acento: "para el cuestionario de Justicia",
    entradilla:
      "Auxilio es C2: 26 temas de Estado, Administración de Justicia y Derecho procesal. Sin ofimática. Aquí practicas el primer ejercicio de 100 preguntas.",
    nombreMiga: "Auxilio Judicial",
    cifras: [
      { n: "100", l: "preguntas del primer ejercicio" },
      { n: "100 min", l: "para el cuestionario" },
      { n: "1/4", l: "resta cada error" },
      { n: "26", l: "temas oficiales" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Auxilio Judicial?",
        a: "Hay dos ejercicios el mismo día. El primero: 100 preguntas test de los 26 temas, cuatro opciones y 100 minutos. El acierto suma 0,60 y el error resta 0,15 (un cuarto). Se califica de 0 a 60 y el mínimo es 30. El segundo: 40 preguntas sobre dos casos prácticos de diligencia judicial, en 60 minutos. Aquí practicas el cuestionario.",
      },
      {
        q: "¿Cuántos temas tiene Auxilio Judicial?",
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
        a: "Sí. Los temas 1 a 15 coinciden casi enteros. Auxilio es C2 y tiene 26 temas, sin ofimática. Tramitación es C1, con 37 temas y un ejercicio de Windows y Microsoft 365.",
      },
      ...FAQ_PRODUCTO("Auxilio Judicial"),
    ],
    guia: "/guias/como-preparar-auxilio-judicial",
    guias: [
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/sueldo-auxilio-judicial", texto: "Sueldo de Auxilio Judicial" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/auxilio-judicial", texto: "Plan de estudio de Auxilio Judicial" },
      { href: "/convocatorias/auxilio-judicial", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/tramitacion-procesal", texto: "También preparamos Tramitación Procesal" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece al Ministerio de Justicia. La convocatoria oficial se publica en el BOE y en la web del Ministerio de Justicia.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Auxilio Judicial",
    pruebaTexto: "Prueba un ítem C2 de Justicia. Al corregir ves el artículo de la LOPJ, la LEC o la LECrim.",
    temarioTitulo: "Test por tema de Auxilio Judicial",
    temarioTexto: "Abre un tema de los 26. Practicas actos de comunicación, archivo y procesal con diez preguntas.",
    comoTitulo: "Así preparas Auxilio Judicial",
    pasos: [
      { t: "Repasa los 15 primeros temas", d: "Estado y Administración de Justicia, la base común con Tramitación." },
      { t: "Cierra el bloque procesal", d: "Temas 16 a 26: LEC, LECrim, Registro Civil y archivo." },
      { t: "Simula las 100 preguntas", d: "100 minutos, nota sobre 60 y un cuarto de resta por error." },
    ],
    cierreTitulo: "Tu primer test de Auxilio, en cinco minutos",
    examenTitulo: "El examen de Auxilio Judicial, en claro",
    examenPuntos: [
      "Primer ejercicio: 100 preguntas, 100 minutos, mínimo 30 sobre 60.",
      "El acierto suma 0,60 y el error resta 0,15.",
      "Segundo ejercicio: casos de diligencia. Aquí no se practican.",
      "Normas clave: LOPJ, LEC, LECrim y Ley 20/2011 del Registro Civil.",
    ],
  },
  {
    oposicion: "policia-nacional",
    ruta: LANDING_OPOSICION["policia-nacional"],
    titulo: "Test Policía Nacional gratis",
    descripcion:
      "Test Policía Nacional gratis de Escala Básica: 45 temas, psicotécnicos y 100 preguntas. Incluye el tema 9. Cada respuesta cita el BOE.",
    keywords: [
      "test policía nacional",
      "test policía nacional gratis",
      "test policía nacional escala básica",
      "preguntas tema 9 cnp",
      "oposiciones policía nacional",
      "temario policía nacional",
      "examen policía nacional",
      "psicotécnicos policía nacional",
      "simulacro policía nacional",
    ],
    antetitulo: "Policía Nacional · Escala Básica",
    h1: "Test Policía Nacional gratis",
    h1Acento: "Escala Básica, con el artículo",
    entradilla:
      "Haz un test Policía Nacional gratis, sin registro. Practicas los 45 temas, el tema 9 de la LO 2/1986 y los psicotécnicos. Cada respuesta cita el BOE.",
    nombreMiga: "Policía Nacional",
    cifras: [
      { n: "100", l: "preguntas de conocimientos" },
      { n: "50 min", l: "para el test oficial" },
      { n: "45", l: "temas del programa" },
      { n: "2.704", l: "plazas en 2026" },
    ],
    bloqueFresco: {
      titulo: "Convocatoria de la Escala Básica, al día",
      intro:
        "Estos datos salen del BOE, del Ministerio del Interior y del Portal del Aspirante. Si un dato aún no está publicado, lo dejamos así.",
      fichas: [
        { n: "2.704", l: "plazas: 2.163 libres y 541 para militares" },
        { n: "10 jul", l: "BOE-A-2026-15055, última convocatoria publicada" },
        { n: "13–31 jul", l: "plazo de solicitudes de 2026, ya cerrado" },
        { n: "26 sep", l: "test de conocimientos y psicotécnicos de 2026" },
        { n: "7,05", l: "corte de conocimientos de 2026, sobre 10" },
        { n: "Pendiente", l: "convocatoria siguiente: pendiente de publicación" },
      ],
      enlaces: [
        { href: "/test/policia-tema-9-la-ley-organica-2-1986-de-13-de-marzo-de-fuerzas-y-cuerp", texto: "Preguntas del tema 9: LO 2/1986" },
        { href: "/convocatorias/policia-nacional", texto: "Convocatoria, fecha y nota de corte" },
        { href: "/plan-estudio/policia-nacional", texto: "Plan de estudio de Policía Nacional" },
        { href: "/calculadora-nota", texto: "Calculadora de nota" },
      ],
    },
    faq: [
      {
        q: "¿Cómo es el examen de Policía Nacional?",
        a: "La primera prueba es un test de 100 preguntas sobre los 45 temas, con tres opciones y 50 minutos. En el mismo acto haces los psicotécnicos. Después vienen las físicas. La tercera prueba junta reconocimiento médico, entrevista y, otra vez, psicotécnicos. Fuente: BOE-A-2026-15055.",
      },
      {
        q: "¿Cuántos temas tiene el temario de Policía Nacional?",
        a: "Son 45 temas, en tres bloques: ciencias jurídicas (1 a 26), ciencias sociales (27 a 37) y materias técnico-científicas (38 a 45). Aquí hay además psicotécnicos de aptitudes.",
      },
      {
        q: "¿Cuántas plazas hay y cuándo es el examen?",
        a: "La última convocatoria publicada es la de 2026: 2.704 plazas, BOE-A-2026-15055 del 10 de julio. El plazo de solicitudes fue del 13 al 31 de julio. El test de conocimientos se hizo el 26 de septiembre. El corte de esa prueba fue 7,05 sobre 10, según el Portal del Aspirante. Interior sitúa ahora el proceso en el reconocimiento médico y la entrevista. La convocatoria siguiente está pendiente de publicación.",
      },
      {
        q: "¿Por qué las preguntas tienen cuatro opciones si el examen tiene tres?",
        a: "Para que un fallo y un acierto pesen como en el examen real. Con cuatro opciones restamos un tercio por error, equivalente a restar la mitad con tres opciones.",
      },
      {
        q: "¿Incluye psicotécnicos de Policía?",
        a: "Sí: series, cálculo, razonamiento verbal y lógico, con la solución explicada. No hay temario oficial de psicotécnicos.",
      },
      {
        q: "¿Qué título piden?",
        a: "Bachiller o equivalente. También hay requisitos de edad, nacionalidad y pruebas físicas. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Sirve para la Guardia Civil?",
        a: "Parte del temario jurídico se parece (Constitución, penal, seguridad ciudadana), pero los programas no son iguales. También preparamos Guardia Civil y Policía Local de Andalucía.",
      },
      ...FAQ_PRODUCTO("la Policía Nacional"),
    ],
    guia: "/guias/como-preparar-policia-nacional",
    guias: [
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/sueldo-policia-nacional", texto: "Sueldo de Policía Nacional" },
      { href: "/guias/requisitos-policia-nacional", texto: "Requisitos de Policía Nacional" },
      { href: "/test/policia-tema-9-la-ley-organica-2-1986-de-13-de-marzo-de-fuerzas-y-cuerp", texto: "Preguntas del tema 9 de Policía Nacional" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/policia-nacional", texto: "Plan de estudio de Policía Nacional" },
      { href: "/convocatorias/policia-nacional", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/guardia-civil", texto: "También preparamos Guardia Civil" },
      { href: "/policia-local-andalucia", texto: "También preparamos Policía Local de Andalucía" },
      { href: "/guias/policia-nacional-vs-guardia-civil", texto: "Policía Nacional o Guardia Civil" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece a la Policía Nacional ni al Ministerio del Interior y no usa sus escudos ni emblemas. La convocatoria oficial se publica en el BOE y en la web de la Policía Nacional.",
    psicotecnicosEnApp: true,
    pruebaTitulo: "Prueba un test Policía Nacional gratis",
    pruebaTexto: "Responde un ítem de la Escala Básica. Ves la corrección con la LO 2/1986, el Código Penal o la norma que toque.",
    temarioTitulo: "Test por tema de Policía Nacional",
    temarioTexto: "Elige un tema jurídico, social o técnico. También puedes abrir los psicotécnicos de la Escala Básica.",
    comoTitulo: "Así preparas Policía Nacional",
    pasos: [
      { t: "Cierra el bloque jurídico", d: "Constitución, penal, procesal y LO 2/1986, con el artículo al corregir." },
      { t: "Entrena psicotécnicos", d: "Series, cálculo y verbal, al ritmo de la prueba de aptitudes." },
      { t: "Simula las 100 preguntas", d: "Tiempo proporcional a los 50 minutos y nota con penalización." },
    ],
    cierreTitulo: "Tu primer test Policía Nacional gratis, en cinco minutos",
    examenTitulo: "El examen de la Escala Básica, en claro",
    examenPuntos: [
      "Conocimientos: 100 preguntas, tres opciones y 50 minutos. Los psicotécnicos van en el mismo acto.",
      "Hace falta un mínimo de 3 sobre 10. Luego siguen las mejores notas, 1,75 por plaza libre.",
      "En 2026 el corte de conocimientos fue 7,05. Ese número cambia cada año.",
      "Después: físicas, reconocimiento médico y entrevista. El proceso sigue con curso y prácticas.",
      "Normas clave: Constitución, LO 2/1986 (tema 9), Código Penal y seguridad ciudadana.",
    ],
  },
  {
    oposicion: "guardia-civil",
    ruta: LANDING_OPOSICION["guardia-civil"],
    titulo: "Test Guardia Civil Cabos",
    descripcion:
      "Test Guardia Civil Cabos y Guardias: 25 temas, 100 preguntas y un tercio por error. Ortografía, inglés y físicas van aparte. Respuesta explicada.",
    keywords: [
      "test guardia civil",
      "test guardia civil cabos y guardias",
      "oposiciones guardia civil",
      "temario guardia civil cabos y guardias",
      "examen guardia civil",
      "test escala de cabos y guardias",
    ],
    antetitulo: "Guardia Civil · Cabos y Guardias",
    h1: "Test de Guardia Civil Cabos y Guardias",
    h1Acento: "con los 25 temas oficiales",
    entradilla:
      "El ingreso es concurso-oposición. La prueba de conocimientos dura 140 minutos: lengua, 100 preguntas del temario e inglés. Aquí practicas los temas con preguntas validadas.",
    nombreMiga: "Guardia Civil",
    cifras: [
      { n: "100", l: "preguntas de conocimientos" },
      { n: "140 min", l: "bloque de conocimientos" },
      { n: "1/3", l: "resta cada error" },
      { n: "25", l: "temas oficiales" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Guardia Civil?",
        a: "El acceso es por concurso-oposición. La prueba de conocimientos dura 140 minutos: ortografía, gramática, 100 preguntas del temario y 20 de inglés. Cada pregunta de conocimientos tiene cuatro opciones y el error resta un tercio. Hace falta al menos 50 sobre 100. Después vienen psicotécnicos, físicas, entrevista y reconocimiento médico.",
      },
      {
        q: "¿Cuántos temas tiene el temario de Guardia Civil?",
        a: "Son 25 temas, del temario de la Resolución de 26 de junio de 2019, modificado el 3 de octubre de 2022. El test público abre los 25 temas, todos con preguntas validadas.",
      },
      {
        q: "¿Qué título piden?",
        a: "Hay que cumplir alguno de los requisitos de acceso a Formación Profesional de Grado Medio. El más habitual es el Graduado en ESO o un nivel superior. No superar 40 años en el año de la convocatoria.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria publicada es ${convocatoria("guardia-civil")}. ${notaExamen("guardia-civil")}`,
      },
      {
        q: "¿Cuántas plazas hay?",
        a: "La convocatoria de 2026 ofertó 3.240 plazas: 1.704 libres, 1.296 para militares y 240 de Guardias Jóvenes. Fuente: BOE-A-2026-9982.",
      },
      {
        q: "¿Sirve si también preparo Policía Nacional?",
        a: "Hay materias comunes: Constitución, penal, extranjería, seguridad ciudadana y protección de datos. Policía pide Bachiller; Guardia Civil pide el nivel de acceso a Grado Medio.",
      },
      ...FAQ_PRODUCTO("la Guardia Civil"),
    ],
    guia: "/guias/como-preparar-guardia-civil",
    guias: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/sueldo-guardia-civil", texto: "Sueldo de Guardia Civil" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/guardia-civil", texto: "Plan de estudio de Guardia Civil" },
      { href: "/convocatorias/guardia-civil", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/policia-local-andalucia", texto: "También preparamos Policía Local de Andalucía" },
      { href: "/guias/policia-nacional-vs-guardia-civil", texto: "Policía Nacional o Guardia Civil" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece a la Guardia Civil ni al Ministerio del Interior o de Defensa. La convocatoria oficial se publica en el BOE y en la web de la Guardia Civil.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Guardia Civil",
    pruebaTexto: "Responde un ítem de Cabos y Guardias. Al corregir ves el artículo y el porqué de cada opción.",
    temarioTitulo: "Test por tema de Guardia Civil",
    temarioTexto: "Abre cualquiera de los 25 temas. Todos tienen preguntas validadas.",
    comoTitulo: "Así preparas Guardia Civil",
    pasos: [
      { t: "Cierra derechos e instituciones", d: "Constitución, igualdad y Unión Europea, con la cita al lado." },
      { t: "Trabaja penal y seguridad", d: "Código Penal, LECrim, extranjería y LO 2/1986, tema a tema." },
      { t: "Simula las 100 de conocimientos", d: "Cuatro opciones, un tercio de resta y nota sobre 100." },
    ],
    cierreTitulo: "Tu primer test de Guardia Civil, en cinco minutos",
    examenTitulo: "El examen de Cabos y Guardias, en claro",
    examenPuntos: [
      "Conocimientos: 140 minutos con lengua, 100 preguntas e inglés.",
      "Cada error de conocimientos resta un tercio. Mínimo 50 sobre 100.",
      "Después: psicotécnicos, físicas, entrevista y reconocimiento médico.",
      "Normas clave: Constitución, LO 2/1986, Código Penal y LECrim.",
    ],
  },
  {
    oposicion: "policia-local-andalucia",
    ruta: LANDING_OPOSICION["policia-local-andalucia"],
    titulo: "Test Policía Local Andalucía",
    descripcion:
      "Test Policía Local de Andalucía C1: 45 temas del Decreto 8/2026, cuestionario de 100 preguntas y caso práctico. Cada respuesta, explicada.",
    keywords: [
      "test policía local andalucía",
      "test policía local andalucía c1",
      "oposiciones policía local andalucía",
      "temario policía local andalucía",
      "examen policía local andalucía",
      "test policía local c1",
    ],
    antetitulo: "Policía Local de Andalucía · C1",
    h1: "Test de Policía Local de Andalucía",
    h1Acento: "con el temario unificado C1",
    entradilla:
      "Los 45 temas del anexo III del Decreto 8/2026 valen para los ayuntamientos andaluces. Aquí practicas el cuestionario de 100 preguntas de los temas que ya tienen banco.",
    nombreMiga: "Policía Local Andalucía",
    cifras: [
      { n: "100", l: "preguntas del cuestionario" },
      { n: "3 h", l: "mínimo de conocimientos" },
      { n: "45", l: "temas del Decreto 8/2026" },
      { n: "C1", l: "Bachiller o Técnico" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Policía Local de Andalucía?",
        a: "El acceso es por oposición. Hay pruebas físicas, un cuestionario de 100 preguntas con cuatro opciones y un caso práctico, psicotécnicos y reconocimiento médico. El cuestionario y el caso se califican de 0 a 10 y hace falta un 5 en cada uno. El conjunto dura, como mínimo, tres horas. El Decreto 8/2026 penaliza los errores; la fracción la concreta cada convocatoria. Aquí practicamos el cuestionario.",
      },
      {
        q: "¿Cuántos temas tiene el temario unificado?",
        a: "Son 45 temas del anexo III del Decreto 8/2026. El test público abre los 45 temas, cada uno con preguntas validadas.",
      },
      {
        q: "¿Qué título piden?",
        a: "La escala básica es subgrupo C1: Bachiller, Técnico o equivalente. También piden carnets A2 y B. Lo concreta el Decreto 8/2026 y la convocatoria de cada ayuntamiento.",
      },
      {
        q: "¿Quién convoca las plazas?",
        a: "Cada ayuntamiento andaluz publica su convocatoria en el Boletín Oficial de la Provincia, con anuncio en el BOE y en el BOJA. El Decreto 8/2026 también permite la convocatoria unificada si el municipio se lo encomienda a la Junta.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: `La última convocatoria de referencia es ${convocatoria("policia-local-andalucia")}. ${notaExamen("policia-local-andalucia")}`,
      },
      {
        q: "¿Sirve si también preparo Policía Nacional o Guardia Civil?",
        a: "Hay materias comunes: Constitución, penal, seguridad ciudadana y Fuerzas y Cuerpos. Policía Local de Andalucía pide Bachiller o Técnico y no tiene un tope de 40 años.",
      },
      ...FAQ_PRODUCTO("la Policía Local de Andalucía"),
    ],
    guia: "/guias/como-preparar-policia-local-andalucia",
    guias: [
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local de Andalucía" },
      { href: "/guias/sueldo-policia-local-andalucia", texto: "Sueldo de Policía Local de Andalucía" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local de Andalucía" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/policia-local-andalucia", texto: "Plan de estudio de Policía Local de Andalucía" },
      { href: "/convocatorias/policia-local-andalucia", texto: "Convocatoria, fecha y nota de corte" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/guardia-civil", texto: "También preparamos Guardia Civil" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    aviso:
      "Web independiente. No pertenece a ningún ayuntamiento andaluz ni a la Junta de Andalucía. La convocatoria oficial se publica en el BOP, el BOJA y el BOE.",
    psicotecnicosEnApp: false,
    pruebaTitulo: "Una pregunta de Policía Local",
    pruebaTexto: "Responde un ítem del temario andaluz. Ves la corrección con el artículo y el porqué de cada fallo.",
    temarioTitulo: "Test por tema de Policía Local",
    temarioTexto: "Abre un tema del Decreto 8/2026. Los 45 temas tienen test público.",
    comoTitulo: "Así preparas Policía Local de Andalucía",
    pasos: [
      { t: "Cierra Estado y Andalucía", d: "Constitución, Estatuto y entidades locales, con la cita al lado." },
      { t: "Trabaja seguridad y tráfico", d: "LO 2/1986, penal, armas y tráfico, tema a tema." },
      { t: "Simula el cuestionario", d: "100 preguntas, cuatro opciones y la penalización típica de un tercio." },
    ],
    cierreTitulo: "Tu primer test de Policía Local, en cinco minutos",
    examenTitulo: "El examen de Policía Local, en claro",
    examenPuntos: [
      "Cuestionario de 100 preguntas y caso práctico, mínimo tres horas.",
      "Hace falta un 5 sobre 10 en el cuestionario y en el caso.",
      "El Decreto 8/2026 penaliza errores; cada convocatoria fija la fracción.",
      "Normas clave: Constitución, Estatuto de Andalucía, LO 2/1986 y tráfico.",
    ],
  },
  {
    oposicion: "correos",
    ruta: LANDING_OPOSICION.correos,
    titulo: "Test Correos gratis",
    descripcion:
      "Test Correos gratis de personal laboral fijo: 12 temas, 100 preguntas y 110 minutos. En la última convocatoria el error no restaba.",
    keywords: [
      "test correos",
      "test correos gratis",
      "oposiciones correos personal laboral fijo",
      "temario correos 12 temas",
      "examen correos reparto",
      "test atención al cliente correos",
    ],
    antetitulo: "Correos · Personal laboral fijo",
    h1: "Test de Correos gratis",
    h1Acento: "para personal laboral fijo",
    entradilla:
      "Reparto, clasificación y atención al cliente. Aquí practicas los 12 temas del Anexo III y los psicotécnicos del test de 100 preguntas.",
    nombreMiga: "Correos",
    cifras: [
      { n: "100", l: "preguntas: 90 + 10" },
      { n: "110 min", l: "para el test" },
      { n: "0", l: "resta cada error" },
      { n: "12", l: "temas oficiales" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Correos?",
        a: "En la última convocatoria hubo dos pruebas: Reparto y Agente de Clasificación, y Atención al Cliente. Cada una tenía 90 preguntas del temario y 10 psicotécnicas, en 110 minutos. El acierto valía 0,60 y el error no restaba. Después viene la fase de méritos.",
      },
      {
        q: "¿Cuántos temas tiene el temario de Correos?",
        a: "Son 12 temas del Anexo III del primer desarrollo de bases de 14 de octubre de 2022. Aquí practicas esos 12 y, aparte, los psicotécnicos.",
      },
      {
        q: "¿El error resta en Correos?",
        a: "En la última convocatoria el error no restaba. El blanco no sumaba. El simulacro de la app sigue esa regla y puntúa sobre 60.",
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
      ...FAQ_PRODUCTO("Correos"),
    ],
    guia: "/guias/como-preparar-correos",
    guias: [
      { href: "/guias/como-preparar-correos", texto: "Cómo preparar Correos" },
      { href: "/guias/temario-examen-correos", texto: "Temario y examen de Correos" },
      { href: "/guias/baremo-meritos-correos", texto: "Baremo de méritos de Correos" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/plan-estudio/correos", texto: "Plan de estudio de Correos" },
      { href: "/convocatorias/correos", texto: "Convocatoria, fecha y nota de corte" },
    ],
    aviso:
      "Web independiente. No pertenece a Correos ni al Grupo SEPI. La convocatoria oficial se publica en el portal de empleo de Correos.",
    psicotecnicosEnApp: true,
    pruebaTitulo: "Una pregunta de Correos, ahora",
    pruebaTexto: "Responde un ítem de personal laboral fijo. Al corregir ves la norma postal, de datos o de prevención que toque.",
    temarioTitulo: "Test por tema de Correos",
    temarioTexto: "Elige admisión, reparto, atención al cliente o psicotécnicos. Diez preguntas, sin registrarte.",
    comoTitulo: "Así preparas Correos",
    pasos: [
      { t: "Cierra los 12 temas", d: "Marco postal, productos, procesos y atención al cliente." },
      { t: "Entrena psicotécnicos", d: "Las 10 preguntas de aptitudes cuentan en el test de 100." },
      { t: "Simula el examen", d: "100 preguntas, 110 minutos y, como en la última convocatoria, sin resta por error." },
    ],
    cierreTitulo: "Tu primer test de Correos, en cinco minutos",
    examenTitulo: "El examen de Correos, en claro",
    examenPuntos: [
      "Test de 100 preguntas: 90 del temario y 10 psicotécnicas.",
      "110 minutos. En la última convocatoria el error no restaba.",
      "Después viene la fase de concurso con el baremo de méritos.",
      "Normas clave: Ley 43/2010 postal, protección de datos, igualdad y PRL.",
    ],
  },
];

export function landingPorOposicion(slug: string): LandingOposicion | undefined {
  return LANDINGS.find((l) => l.oposicion === slug);
}
