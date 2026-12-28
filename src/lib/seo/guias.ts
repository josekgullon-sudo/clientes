import { examenEstimado } from "@/lib/examen";
import { LANDING_OPOSICION } from "@/lib/sitio";
import type { FaqItem } from "./landings";

export type EnlaceGuia = { href: string; texto: string };

export type BloqueGuia = {
  titulo: string;
  texto: string;
  temas: string;
};

export type TablaGuia = {
  titulo: string;
  columnas: string[];
  filas: string[][];
  nota?: string;
};

export type GuiaSeo = {
  slug: string;
  ruta: string;
  titulo: string;
  descripcion: string;
  keywords: string[];
  h1: string;
  entradilla: string;
  oposicion: string;
  landing: string;
  nombreLanding: string;
  grupo: string;
  examen: { n: string; l: string }[];
  bloques: BloqueGuia[];
  errores: { t: string; d: string }[];
  plan: { t: string; d: string }[];
  tests: { oposicion: string; numero: number; texto: string }[];
  faq: FaqItem[];
  tablas?: TablaGuia[];
  relacionadas?: EnlaceGuia[];
  fuentes?: string[];
  tituloBloques?: string;
  tituloPlan?: string;
  textoPlan?: string;
  comparativa?: {
    nombreA: string;
    landingA: string;
    nombreB: string;
    landingB: string;
    enlaces: EnlaceGuia[];
  };
};

function nota(slug: string) {
  return examenEstimado(slug)?.nota ?? "La fecha oficial la publica el BOE.";
}

export const GUIAS: GuiaSeo[] = [
  {
    slug: "como-preparar-policia-nacional",
    ruta: "/guias/como-preparar-policia-nacional",
    titulo: "Cómo preparar Policía Nacional",
    descripcion:
      "Cómo preparar Policía Nacional, Escala Básica: temario, test con penalización, psicotécnicos y un plan de estudio por bloques.",
    keywords: [
      "cómo preparar policía nacional",
      "estudiar policía nacional escala básica",
      "temario policía nacional",
      "test policía nacional penalización",
    ],
    h1: "Cómo preparar Policía Nacional (Escala Básica)",
    entradilla:
      "El examen pide 100 preguntas en 50 minutos, psicotécnicos y pruebas físicas. Aquí tienes el mapa del temario, cómo entrenar el test y un plan realista.",
    oposicion: "policia-nacional",
    landing: LANDING_OPOSICION["policia-nacional"],
    nombreLanding: "Policía Nacional",
    grupo: "Policía Nacional",
    relacionadas: [
      { href: "/guias/sueldo-policia-nacional", texto: "Sueldo de Policía Nacional" },
      { href: "/guias/requisitos-policia-nacional", texto: "Requisitos de Policía Nacional" },
      { href: "/plan-estudio/policia-nacional", texto: "Plan de estudio de Policía Nacional" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    examen: [
      { n: "100", l: "preguntas en la primera prueba" },
      { n: "50 min", l: "para el test de conocimientos" },
      { n: "45", l: "temas del programa oficial" },
      { n: "1/3", l: "resta cada error aquí" },
    ],
    bloques: [
      {
        titulo: "Ciencias jurídicas",
        texto: "Es el bloque más largo. Constitución, Policía, extranjería, penal y procesal. Empieza por lo que más se pregunta y cita artículo.",
        temas: "Temas 1 a 26",
      },
      {
        titulo: "Ciencias sociales",
        texto: "Derechos humanos, sociedad, lengua y ortografía. Los temas 36 y 37 se entrenan bien con test cortos y diarios.",
        temas: "Temas 27 a 37",
      },
      {
        titulo: "Técnico-científicas",
        texto: "Informática, redes, armas y vehículos prioritarios. Menos temas, pero muy literales: conviene releer y luego testar.",
        temas: "Temas 38 a 45",
      },
      {
        titulo: "Psicotécnicos",
        texto: "No hay temario oficial. Series, cálculo y razonamiento se mejoran con práctica cronometrada, no memorizando.",
        temas: "Temas 46 a 48",
      },
    ],
    errores: [
      { t: "Dejar respuestas al azar", d: "En el examen real el error resta. Si dudas entre dos, piensa; si no sabes nada, dejar en blanco suele salir mejor que disparar." },
      { t: "Estudiar solo test", d: "El test enseña el hueco. Luego lee la explicación y el artículo. Si no, repites el mismo fallo." },
      { t: "Olvidar el reloj", d: "Tienes 30 segundos por pregunta. Entrena tandas cortas con tiempo, no solo test eternos sin prisa." },
      { t: "Aplazar lo físico", d: "Las pruebas físicas no se practican en esta web. Reserva días fijos desde el principio." },
    ],
    plan: [
      { t: "Semanas 1 a 4", d: "Bloque jurídico: Constitución, Policía y penal. Un tema al día y diez preguntas al terminar." },
      { t: "Semanas 5 a 8", d: "Cierra jurídicas y entra en sociales. Empieza psicotécnicos tres días por semana, 15 minutos." },
      { t: "Semanas 9 a 12", d: "Técnico-científicas y repaso de fallos. Un simulacro cada semana con reloj." },
      { t: "Último mes", d: "Simulacros, ortografía y puntos débiles. Nada de temas nuevos la última semana." },
    ],
    tests: [
      { oposicion: "policia-nacional", numero: 2, texto: "Tema 2 · Constitución" },
      { oposicion: "policia-nacional", numero: 8, texto: "Tema 8 · Dirección General de la Policía" },
      { oposicion: "policia-nacional", numero: 14, texto: "Tema 14 · Seguridad ciudadana" },
      { oposicion: "policia-nacional", numero: 17, texto: "Tema 17 · Derecho penal especial" },
      { oposicion: "policia-nacional", numero: 36, texto: "Tema 36 · Gramática" },
    ],
    faq: [
      {
        q: "¿Cuánto tiempo se tarda en preparar Policía Nacional?",
        a: "Depende de tu base. Un plan de tres o cuatro meses a diario da para ver el temario y hacer simulacros. Lo importante es el ritmo, no el número mágico de horas.",
      },
      {
        q: "¿El examen resta por fallar?",
        a: "Sí. En la prueba oficial cada pregunta tiene tres opciones y el error resta la mitad. Aquí las preguntas tienen cuatro opciones y restamos un tercio, que es la penalización equivalente.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("policia-nacional"),
      },
      {
        q: "¿Puedo practicar ya con test?",
        a: "Sí. En la landing de Policía Nacional tienes los temas con preguntas. Elige uno y haz hasta tres test de diez sin registrarte.",
      },
    ],
  },
  {
    slug: "como-preparar-auxiliar-administrativo",
    ruta: "/guias/como-preparar-auxiliar-administrativo",
    titulo: "Cómo preparar Auxiliar AGE",
    descripcion:
      "Cómo preparar Auxiliar Administrativo del Estado (C2): examen, temario, ofimática, psicotécnicos y un plan de estudio por bloques.",
    keywords: [
      "cómo preparar auxiliar administrativo",
      "estudiar auxiliar administrativo del estado",
      "temario auxiliar administrativo c2",
      "examen auxiliar age psicotécnicos",
    ],
    h1: "Cómo preparar Auxiliar Administrativo del Estado (C2)",
    entradilla:
      "Un solo examen de 90 minutos, dos partes y 110 preguntas. Aquí ves cómo está montado, cómo repartir el estudio y qué errores cuestan puntos.",
    oposicion: "aux-age",
    landing: LANDING_OPOSICION["aux-age"],
    nombreLanding: "Auxiliar Administrativo",
    grupo: "Auxiliar Administrativo",
    relacionadas: [
      { href: "/guias/sueldo-auxiliar-administrativo", texto: "Sueldo de Auxiliar Administrativo" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar Administrativo" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    examen: [
      { n: "110", l: "preguntas (60 + 50)" },
      { n: "90 min", l: "para las dos partes" },
      { n: "28", l: "temas del programa" },
      { n: "1/3", l: "resta cada error" },
    ],
    bloques: [
      {
        titulo: "Organización pública",
        texto: "Constitución, Gobierno, procedimiento, TREBEP y presupuesto. Es la primera parte, junto con los psicotécnicos. Estudia el artículo y luego test.",
        temas: "Temas 1 a 16",
      },
      {
        titulo: "Oficina y ofimática",
        texto: "Atención al público, registro, Windows 11 y Microsoft 365. La segunda parte son 50 preguntas: no la dejes para el final.",
        temas: "Temas 17 a 28",
      },
      {
        titulo: "Psicotécnicos",
        texto: "Series, cálculo, plazos y razonamiento. No hay temario oficial. Diez minutos al día bastan para no perder velocidad.",
        temas: "Práctica diaria corta",
      },
    ],
    errores: [
      { t: "Ignorar la penalización", d: "Cada error resta un tercio. Contestar a boleo baja la nota. Si dudas, descarta y decide; si no sabes, deja en blanco." },
      { t: "Dejar la ofimática", d: "Son 50 de las 110 preguntas. Windows, Word y Excel se olvidan si solo lees teoría. Hay que practicar el gesto." },
      { t: "Hacer test sin corregir", d: "Marca, mira la explicación y el artículo. El fallo que no entiendes vuelve en el examen." },
      { t: "Estudiar temas sueltos sin orden", d: "Cierra un bloque antes de saltar. El cerebro retiene mejor cuando el tema anterior ya tiene test hecho." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Temas 1 a 8: Constitución, Gobierno y Administración. Test de diez al acabar cada tema." },
      { t: "Semanas 4 a 6", d: "Temas 9 a 16: territorio, procedimiento, personal y presupuesto. Suma psicotécnicos tres días por semana." },
      { t: "Semanas 7 a 9", d: "Bloque II completo, con especial peso en Windows y Office. Un simulacro cada semana." },
      { t: "Último mes", d: "Repaso de fallos, ofimática y simulacros de 90 minutos. Sin temas nuevos los últimos días." },
    ],
    tests: [
      { oposicion: "aux-age", numero: 1, texto: "Tema 1 · La Constitución" },
      { oposicion: "aux-age", numero: 11, texto: "Tema 11 · Procedimiento administrativo" },
      { oposicion: "aux-age", numero: 17, texto: "Tema 17 · Atención al público" },
      { oposicion: "aux-age", numero: 22, texto: "Tema 22 · Windows" },
    ],
    faq: [
      {
        q: "¿Las dos partes son eliminatorias?",
        a: "Sí. Primero 30 preguntas del bloque I y 30 psicotécnicas; después 50 de ofimática. Hay que superar cada parte. El simulacro de la app junta las 110.",
      },
      {
        q: "¿Hace falta título de Bachiller?",
        a: "No. El Auxiliar es grupo C2: se pide el título de ESO o equivalente. El Administrativo del Estado es C1 y pide Bachiller o Técnico.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("aux-age"),
      },
      {
        q: "¿Puedo probar test sin registrarme?",
        a: "Sí. En la landing del Auxiliar eliges un tema y haces hasta tres test de diez preguntas con la explicación y el artículo.",
      },
    ],
  },
  {
    slug: "como-preparar-administrativo-estado",
    ruta: "/guias/como-preparar-administrativo-estado",
    titulo: "Cómo preparar Administrativo",
    descripcion:
      "Cómo preparar Administrativo del Estado (C1): cuestionario, supuesto práctico, 45 temas y un plan de estudio por bloques.",
    keywords: [
      "cómo preparar administrativo del estado",
      "estudiar administrativo age c1",
      "temario administrativo del estado",
      "examen administrativo supuesto práctico",
    ],
    h1: "Cómo preparar Administrativo del Estado (C1)",
    entradilla:
      "El examen dura 100 minutos: 70 preguntas de test y un supuesto práctico. Aquí tienes el mapa de los 45 temas y cómo estudiarlos sin perderte.",
    oposicion: "admin-age",
    landing: LANDING_OPOSICION["admin-age"],
    nombreLanding: "Administrativo del Estado",
    grupo: "Administrativo del Estado",
    relacionadas: [
      { href: "/guias/sueldo-administrativo-estado", texto: "Sueldo de Administrativo del Estado" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo del Estado" },
      { href: "/plan-estudio/administrativo-estado", texto: "Plan de estudio de Administrativo del Estado" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    examen: [
      { n: "70", l: "preguntas en el cuestionario" },
      { n: "20", l: "preguntas del supuesto" },
      { n: "100 min", l: "para todo el ejercicio" },
      { n: "45", l: "temas en seis bloques" },
    ],
    bloques: [
      {
        titulo: "Organización del Estado",
        texto: "Constitución, Corona, Cortes, Gobierno, territorio y Unión Europea. Base común con otras oposiciones AGE, pero con más detalle.",
        temas: "Bloque I · temas 1 a 11",
      },
      {
        titulo: "Oficinas y derecho administrativo",
        texto: "Atención al público, acto, procedimiento, contratos y responsabilidad. Aquí se nota si has leído la Ley 39/2015 y la 40/2015.",
        temas: "Bloques II y III · temas 12 a 22",
      },
      {
        titulo: "Personal y finanzas",
        texto: "TREBEP, situaciones, retribuciones, presupuesto y control del gasto. Son temas densos: ficha corta y test al día siguiente.",
        temas: "Bloques IV y V · temas 23 a 37",
      },
      {
        titulo: "Informática y ofimática",
        texto: "30 de las 70 preguntas del cuestionario salen de aquí. Windows 11 y Microsoft 365 se entrenan practicando, no solo leyendo.",
        temas: "Bloque VI · temas 38 a 45",
      },
    ],
    errores: [
      { t: "Estudiar como si fuera el Auxiliar", d: "El C1 pide personal, contratos y gestión financiera con más profundidad. No recicles solo el temario C2." },
      { t: "Olvidar el supuesto", d: "La segunda parte son 20 preguntas sobre los bloques II a V. Si solo haces el cuestionario, llegas cojo a esa mitad." },
      { t: "Contestar a boleo", d: "Cada error resta un tercio. En 70 preguntas, diez fallos al azar se notan mucho en la nota." },
      { t: "Dejar el bloque VI", d: "La ofimática pesa casi la mitad del cuestionario. Reserva huecos fijos cada semana." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Bloque I completo. Test de cada tema y una ficha de plazos y órganos." },
      { t: "Semanas 4 a 7", d: "Bloques II y III: oficinas, acto, procedimiento y contratos. Empieza a mezclar preguntas de varios temas." },
      { t: "Semanas 8 a 11", d: "Personal y gestión financiera. Son los temas que más se atragantan: repaso de fallos cada dos días." },
      { t: "Último mes", d: "Bloque VI a diario, simulacro del cuestionario y supuestos de los bloques II a V." },
    ],
    tests: [
      { oposicion: "admin-age", numero: 1, texto: "Tema 1 · Constitución" },
      { oposicion: "admin-age", numero: 16, texto: "Tema 16 · Fuentes del derecho" },
      { oposicion: "admin-age", numero: 23, texto: "Tema 23 · Personal al servicio de las AA. PP." },
      { oposicion: "admin-age", numero: 32, texto: "Tema 32 · El presupuesto" },
      { oposicion: "admin-age", numero: 38, texto: "Tema 38 · Informática básica" },
    ],
    faq: [
      {
        q: "¿El supuesto práctico entra en los test de esta web?",
        a: "El simulacro reproduce el cuestionario de 70 preguntas. El supuesto son 20 preguntas sobre los bloques II a V: esos temas sí tienen test, para que llegues con la materia fresca.",
      },
      {
        q: "¿Qué título piden?",
        a: "El Administrativo del Estado es grupo C1: Bachiller o Técnico. El Auxiliar es C2 y pide ESO.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("admin-age"),
      },
      {
        q: "¿Puedo probar un tema ahora?",
        a: "Sí. En la landing del Administrativo eliges un tema y haces hasta tres test de diez sin registrarte, con la explicación y el artículo.",
      },
    ],
  },
];

import { GUIAS_EXTRA } from "./guias-extra";
import { GUIAS_CUERPOS } from "./guias-cuerpos";
import { GUIAS_COMPARATIVAS } from "./guias-comparativas";
import { GUIAS_NORMAS } from "./guias-normas";

export { GUIAS_EXTRA, GUIAS_CUERPOS, GUIAS_COMPARATIVAS, GUIAS_NORMAS };

export const TODAS_LAS_GUIAS: GuiaSeo[] = [...GUIAS, ...GUIAS_EXTRA, ...GUIAS_CUERPOS, ...GUIAS_COMPARATIVAS, ...GUIAS_NORMAS];

export function guiaPorSlug(slug: string): GuiaSeo | undefined {
  return TODAS_LAS_GUIAS.find((g) => g.slug === slug);
}

export const GRUPOS_GUIAS = [
  "Comparativas",
  "Normas del examen",
  "Policía Nacional",
  "Auxiliar Administrativo",
  "Administrativo del Estado",
  "Agente de Hacienda",
  "Tramitación Procesal",
  "Auxilio Judicial",
  "Guardia Civil",
  "Policía Local Andalucía",
  "Correos",
] as const;

export const INDICE_GUIAS = {
  titulo: "Guías para opositar",
  descripcion:
    "Guías para opositar: examen, sueldo, requisitos y normas clave como la Ley 39/2015, el TUE y la Ley 7/1985. Test de cada oposición.",
  ruta: "/guias",
};
