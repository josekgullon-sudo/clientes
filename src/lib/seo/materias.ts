import type { Pregunta } from "@/lib/preguntas/esquema";

export const MINIMO_MATERIA = 15;

export type GrupoMateria = "psico" | "ofimatica" | "lengua";

export type MateriaPublica = {
  slug: string;
  grupo: GrupoMateria;
  titulo: string;
  h1: string;
  descripcion: string;
  antetitulo: string;
  resumen: string;
  hijos: string[];
  oposiciones: string[];
  quePracticas: string[];
  faq: { q: string; a: string }[];
  filtra: (p: Pregunta) => boolean;
};

const psico = (p: Pregunta) => p.ley === "psicotecnico";
const ofiTemas = (p: Pregunta, aux: number[]) =>
  p.ley === null && typeof p.temas["aux-age"] === "number" && aux.includes(p.temas["aux-age"]);

const FAQ_PSICO = [
  {
    q: "¿Estas preguntas son las del examen?",
    a: "No. Son ejercicios de práctica del mismo tipo: series, cálculo, verbal y lógica. El examen lo pone la Administración. No somos una web oficial.",
  },
  {
    q: "¿Hay temario oficial de psicotécnicos?",
    a: "No. Entrenas el tipo de ejercicio. Cada pregunta explica el paso a paso de la solución.",
  },
  {
    q: "¿Tengo que registrarme?",
    a: "No para estas preguntas. Si creas una cuenta gratuita, guardamos los fallos y puedes repasarlos, con treinta preguntas al día.",
  },
];

const FAQ_OFI = [
  {
    q: "¿De dónde salen las respuestas?",
    a: "De la documentación oficial de Microsoft. Cada pregunta cita la página o el apartado que usa la explicación.",
  },
  {
    q: "¿Sirve para Auxiliar, Administrativo y Tramitación?",
    a: "Sí. Windows 11 y Microsoft 365 entran en esas oposiciones. Elige el bloque y practica hasta tres test de diez.",
  },
  {
    q: "¿Tengo que registrarme?",
    a: "No para estas preguntas. Si creas una cuenta gratuita, guardamos los fallos y puedes repasarlos, con treinta preguntas al día.",
  },
];

export const MATERIAS: MateriaPublica[] = [
  {
    slug: "psicotecnicos",
    grupo: "psico",
    titulo: "Test de psicotécnicos gratis",
    h1: "Test de psicotécnicos gratis",
    descripcion:
      "Test de psicotécnicos gratis para oposiciones: series, cálculo, verbal y lógica. Diez preguntas con la solución explicada. Practica sin registro.",
    antetitulo: "Aptitudes · Auxiliar y Policía Nacional",
    resumen: "Series, cálculo, verbal, lógica y aptitud administrativa. Cada respuesta explica el paso a paso.",
    hijos: [
      "psicotecnicos-numericos",
      "psicotecnicos-verbales",
      "psicotecnicos-logicos",
      "psicotecnicos-administrativos",
      "psicotecnicos-policia-nacional",
    ],
    oposiciones: ["Auxiliar Administrativo", "Policía Nacional"],
    quePracticas: [
      "Series numéricas, porcentajes y cálculo mental",
      "Sinónimos, analogías y ortografía de aptitud verbal",
      "Series de letras, relojes, calendarios y lógica",
      "Orden alfabético, códigos y plazos",
    ],
    faq: [
      {
        q: "¿Cuántas preguntas de psicotécnicos hay?",
        a: "El recuento de esta página sale del banco validado. Aquí ves diez, que cambian cada semana.",
      },
      ...FAQ_PSICO,
    ],
    filtra: psico,
  },
  {
    slug: "psicotecnicos-numericos",
    grupo: "psico",
    titulo: "Test psicotécnicos numéricos",
    h1: "Test de psicotécnicos numéricos gratis",
    descripcion:
      "Test de psicotécnicos numéricos gratis: series, porcentajes y cálculo. Diez preguntas con la solución explicada. Practica sin registro.",
    antetitulo: "Aptitud numérica",
    resumen: "Series de números, porcentajes, regla de tres, fracciones y cálculo.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Policía Nacional"],
    quePracticas: ["Series numéricas", "Porcentajes y regla de tres", "Fracciones, medias y cálculo"],
    faq: FAQ_PSICO,
    filtra: (p) => psico(p) && (p.temas["aux-age"] === 29 || p.temas["policia-nacional"] === 46),
  },
  {
    slug: "psicotecnicos-verbales",
    grupo: "psico",
    titulo: "Test psicotécnicos verbales",
    h1: "Test de psicotécnicos verbales gratis",
    descripcion:
      "Test de psicotécnicos verbales gratis: sinónimos, analogías y ortografía. Diez preguntas con la solución explicada. Practica sin registro.",
    antetitulo: "Aptitud verbal",
    resumen: "Sinónimos, antónimos, analogías, ortografía y uso de las palabras.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Policía Nacional"],
    quePracticas: ["Sinónimos y antónimos", "Analogías y término excluido", "Ortografía y gramática de aptitud"],
    faq: FAQ_PSICO,
    filtra: (p) => psico(p) && (p.temas["aux-age"] === 30 || p.temas["policia-nacional"] === 47),
  },
  {
    slug: "psicotecnicos-logicos",
    grupo: "psico",
    titulo: "Test de razonamiento lógico",
    h1: "Test de razonamiento lógico gratis",
    descripcion:
      "Test de razonamiento lógico gratis: series de letras, relojes y calendarios. Diez preguntas con la solución explicada. Practica sin registro.",
    antetitulo: "Razonamiento lógico",
    resumen: "Series de letras, orden, calendarios, relojes, silogismos y problemas de lógica.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Policía Nacional"],
    quePracticas: ["Series de letras y códigos", "Relojes y calendarios", "Silogismos y problemas de lógica"],
    faq: FAQ_PSICO,
    filtra: (p) => psico(p) && (p.temas["aux-age"] === 32 || p.temas["policia-nacional"] === 48),
  },
  {
    slug: "psicotecnicos-administrativos",
    grupo: "psico",
    titulo: "Test aptitud administrativa",
    h1: "Test de aptitud administrativa gratis",
    descripcion:
      "Test de aptitud administrativa gratis: orden alfabético, códigos y plazos. Diez preguntas con la solución explicada. Practica sin registro.",
    antetitulo: "Aptitud administrativa · Auxiliar",
    resumen: "Ordenación alfabética, comprobación de códigos, plazos y horarios.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo"],
    quePracticas: ["Ordenación alfabética y numérica", "Comparación de códigos y datos", "Plazos y horarios"],
    faq: FAQ_PSICO,
    filtra: (p) => psico(p) && p.temas["aux-age"] === 31,
  },
  {
    slug: "psicotecnicos-policia-nacional",
    grupo: "psico",
    titulo: "Psicotécnicos Policía Nacional",
    h1: "Test de psicotécnicos de Policía Nacional",
    descripcion:
      "Test de psicotécnicos de Policía Nacional gratis: numérico, verbal y lógico. Diez preguntas con la solución explicada. Sin registro.",
    antetitulo: "Policía Nacional · Escala Básica",
    resumen: "Aptitud numérica, verbal y razonamiento lógico del bloque de psicotécnicos.",
    hijos: ["psicotecnicos-numericos", "psicotecnicos-verbales", "psicotecnicos-logicos"],
    oposiciones: ["Policía Nacional"],
    quePracticas: ["Aptitud numérica", "Aptitud verbal", "Razonamiento lógico"],
    faq: FAQ_PSICO,
    filtra: (p) => psico(p) && typeof p.temas["policia-nacional"] === "number",
  },
  {
    slug: "ofimatica",
    grupo: "ofimatica",
    titulo: "Test de ofimática gratis",
    h1: "Test de ofimática gratis",
    descripcion:
      "Test de ofimática gratis: Windows 11, Word, Excel y Microsoft 365. Diez preguntas con la explicación oficial. Practica sin registro, desde el móvil.",
    antetitulo: "Windows 11 y Microsoft 365",
    resumen: "Informática básica, Windows 11, Word, Excel, Access, Outlook e Internet.",
    hijos: ["windows-11", "word", "excel"],
    oposiciones: ["Auxiliar Administrativo", "Administrativo", "Tramitación Procesal"],
    quePracticas: [
      "Windows 11 y el explorador de archivos",
      "Word, Excel, Access y Outlook 365",
      "Informática básica e Internet",
    ],
    faq: FAQ_OFI,
    filtra: (p) => ofiTemas(p, [21, 22, 23, 24, 25, 26, 27, 28]),
  },
  {
    slug: "windows-11",
    grupo: "ofimatica",
    titulo: "Test de Windows 11 gratis",
    h1: "Test de Windows 11 gratis",
    descripcion:
      "Test de Windows 11 gratis: escritorio, atajos y explorador. Diez preguntas con la explicación y la documentación oficial. Practica sin registro.",
    antetitulo: "Windows 11",
    resumen: "Escritorio, menú Inicio, atajos de teclado y explorador de archivos.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Administrativo", "Tramitación Procesal"],
    quePracticas: ["Escritorio, ventanas y menú Inicio", "Atajos de teclado", "Explorador, carpetas y búsqueda"],
    faq: FAQ_OFI,
    filtra: (p) => ofiTemas(p, [22, 23]),
  },
  {
    slug: "excel",
    grupo: "ofimatica",
    titulo: "Test de Excel gratis",
    h1: "Test de Excel 365 gratis",
    descripcion:
      "Test de Excel 365 gratis para oposiciones. Diez preguntas de fórmulas, celdas y gráficos, con la explicación oficial. Practica sin registro.",
    antetitulo: "Excel 365",
    resumen: "Libros, hojas, celdas, fórmulas, funciones y gráficos.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Administrativo", "Tramitación Procesal"],
    quePracticas: ["Celdas, hojas y libros", "Fórmulas y funciones", "Gráficos y gestión de datos"],
    faq: FAQ_OFI,
    filtra: (p) => ofiTemas(p, [25]),
  },
  {
    slug: "word",
    grupo: "ofimatica",
    titulo: "Test de Word gratis",
    h1: "Test de Word 365 gratis",
    descripcion:
      "Test de Word 365 gratis para oposiciones. Diez preguntas de documentos, formato e impresión, con la explicación oficial. Practica sin registro.",
    antetitulo: "Word 365",
    resumen: "Documentos, formato, grabación, impresión y entorno de trabajo.",
    hijos: [],
    oposiciones: ["Auxiliar Administrativo", "Administrativo", "Tramitación Procesal"],
    quePracticas: ["Crear y estructurar el documento", "Formato y estilos", "Guardar, recuperar e imprimir"],
    faq: FAQ_OFI,
    filtra: (p) => ofiTemas(p, [24]),
  },
  {
    slug: "ortografia",
    grupo: "lengua",
    titulo: "Test de ortografía gratis",
    h1: "Test de ortografía y lengua gratis",
    descripcion:
      "Test de ortografía y lengua gratis: tildes, gramática y norma RAE. Diez preguntas con la explicación. Practica sin registro, desde el móvil.",
    antetitulo: "Lengua · Policía Nacional",
    resumen: "Ortografía, tildes y gramática, con la norma de la RAE en la explicación.",
    hijos: [],
    oposiciones: ["Policía Nacional", "Guardia Civil"],
    quePracticas: ["Tildes, diptongos e hiatos", "Tilde diacrítica", "Gramática y análisis de la oración"],
    faq: [
      {
        q: "¿Qué norma se usa?",
        a: "La Ortografía de la RAE y el Diccionario panhispánico de dudas. Cada pregunta cita el apartado que explica la respuesta.",
      },
      {
        q: "¿Sirve para Policía Nacional?",
        a: "Sí. Cubre lengua y ortografía del programa de Policía Nacional. En Guardia Civil el tema 25 es lengua española: estas preguntas te sirven para practicar tildes y gramática.",
      },
      {
        q: "¿Tengo que registrarme?",
        a: "No para estas preguntas. Si creas una cuenta gratuita, guardamos los fallos y puedes repasarlos, con treinta preguntas al día.",
      },
    ],
    filtra: (p) =>
      p.ley === null &&
      (p.temas["policia-nacional"] === 36 || p.temas["policia-nacional"] === 37 || p.temas["guardia-civil"] === 25),
  },
];

export function materiaPorSlug(slug: string): MateriaPublica | undefined {
  return MATERIAS.find((m) => m.slug === slug);
}

export const LEYES_DESTACADAS = [
  "constitucion",
  "ley-39-2015",
  "trebep",
  "lo-2-1986",
  "lo-10-1995",
] as const;

export const ENLACES_LANDING: Record<string, { href: string; texto: string }[]> = {
  "policia-nacional": [
    { href: "/test/psicotecnicos-policia-nacional", texto: "Psicotécnicos" },
    { href: "/test/policia-tema-9-la-ley-organica-2-1986-de-13-de-marzo-de-fuerzas-y-cuerp", texto: "Tema 9 · LO 2/1986" },
    { href: "/test/lo-2-1986", texto: "LO 2/1986" },
    { href: "/test/lo-10-1995", texto: "Código Penal" },
    { href: "/test/ortografia", texto: "Ortografía" },
  ],
  "aux-age": [
    { href: "/test/psicotecnicos", texto: "Psicotécnicos" },
    { href: "/test/windows-11", texto: "Windows 11" },
    { href: "/test/ofimatica", texto: "Ofimática" },
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/ley-39-2015", texto: "Ley 39/2015" },
    { href: "/test/trebep", texto: "TREBEP" },
  ],
  "admin-age": [
    { href: "/test/windows-11", texto: "Windows 11" },
    { href: "/test/ofimatica", texto: "Ofimática" },
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/ley-39-2015", texto: "Ley 39/2015" },
    { href: "/test/trebep", texto: "TREBEP" },
  ],
  "agente-aeat": [
    { href: "/test/ley-58-2003", texto: "Ley General Tributaria" },
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/ley-39-2015", texto: "Ley 39/2015" },
    { href: "/test/ley-40-2015", texto: "Ley 40/2015" },
    { href: "/test/trebep", texto: "TREBEP" },
  ],
  "tramitacion-procesal": [
    { href: "/test/lo-6-1985", texto: "LOPJ" },
    { href: "/test/ley-1-2000", texto: "LEC" },
    { href: "/test/lecrim", texto: "LECrim" },
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/windows-11", texto: "Windows 11" },
    { href: "/test/ofimatica", texto: "Ofimática" },
  ],
  "auxilio-judicial": [
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/lo-3-2007", texto: "Igualdad" },
    { href: "/test/lo-6-1985", texto: "LOPJ" },
    { href: "/test/ley-1-2000", texto: "LEC" },
    { href: "/test/lecrim", texto: "LECrim" },
  ],
  "guardia-civil": [
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/lo-2-1986", texto: "LO 2/1986" },
    { href: "/test/lo-10-1995", texto: "Código Penal" },
    { href: "/test/lecrim", texto: "LECrim" },
    { href: "/test/ortografia", texto: "Ortografía" },
  ],
  "policia-local-andalucia": [
    { href: "/test/constitucion", texto: "Constitución" },
    { href: "/test/lo-2-1986", texto: "LO 2/1986" },
    { href: "/test/lo-10-1995", texto: "Código Penal" },
    { href: "/test/lecrim", texto: "LECrim" },
    { href: "/test/ley-39-2015", texto: "Ley 39/2015" },
  ],
  correos: [
    { href: "/test/psicotecnicos", texto: "Psicotécnicos" },
    { href: "/test/ley-43-2010", texto: "Ley 43/2010" },
    { href: "/test/lo-3-2018", texto: "Protección de datos" },
    { href: "/test/lo-3-2007", texto: "Igualdad" },
    { href: "/test/ley-31-1995", texto: "PRL" },
  ],
};
