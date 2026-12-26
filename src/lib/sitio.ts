/** Quita espacios y barras finales para que `${base}/ruta` nunca genere `//`. */
export function normalizarUrlBase(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

const URL_POR_DEFECTO = "http://localhost:3000";

// Nombre y lema: se cambian aquí y se propagan a toda la web.
export const SITIO = {
  nombre: "Oposiciones Claras",
  lema: "Test de oposiciones con cada respuesta explicada",
  url: normalizarUrlBase(process.env.NEXT_PUBLIC_SITE_URL || URL_POR_DEFECTO),
  descripcion:
    "Test de oposiciones para Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos. Cada respuesta, explicada con el BOE.",
  avisoNoOficial:
    "No somos una plataforma oficial ni estamos vinculados al INAP ni a ningún organismo público.",
} as const;

/**
 * URL absoluta del sitio. Pasa siempre por aquí (canonical, sitemap, robots, Open Graph, JSON-LD).
 * Aunque `NEXT_PUBLIC_SITE_URL` lleve barra final, el resultado no tiene doble barra.
 */
export function urlAbsoluta(ruta = "/"): string {
  const base = SITIO.url;
  if (!ruta || ruta === "/") return base;
  const path = ruta.startsWith("/") ? ruta : `/${ruta}`;
  return `${base}${path.replace(/\/{2,}/g, "/")}`;
}

/** Landing pública de cada oposición. Los slugs son cortos y en español, como `/policia`. */
export const LANDING_OPOSICION = {
  "aux-age": "/auxiliar-administrativo",
  "admin-age": "/administrativo-estado",
  "agente-aeat": "/agente-hacienda",
  "tramitacion-procesal": "/tramitacion-procesal",
  "auxilio-judicial": "/auxilio-judicial",
  "policia-nacional": "/policia",
  "guardia-civil": "/guardia-civil",
  "policia-local-andalucia": "/policia-local-andalucia",
  correos: "/correos",
} as const;

export type SlugLanding = keyof typeof LANDING_OPOSICION;

export function landingDeOposicion(slug: string | null | undefined): string | null {
  if (!slug) return null;
  return slug in LANDING_OPOSICION ? LANDING_OPOSICION[slug as SlugLanding] : null;
}

/** Enlaces públicos a las oposiciones: cada una apunta a su landing. */
export const ENLACES_OPOSICIONES = [
  { href: LANDING_OPOSICION["aux-age"], nombre: "Auxiliar AGE", detalle: "Grupo C2" },
  { href: LANDING_OPOSICION["admin-age"], nombre: "Administrativo AGE", detalle: "Grupo C1" },
  { href: LANDING_OPOSICION["agente-aeat"], nombre: "Agente de Hacienda", detalle: "Grupo C1" },
  { href: LANDING_OPOSICION["tramitacion-procesal"], nombre: "Tramitación Procesal", detalle: "Justicia" },
  { href: LANDING_OPOSICION["auxilio-judicial"], nombre: "Auxilio Judicial", detalle: "Justicia C2" },
  { href: LANDING_OPOSICION["policia-nacional"], nombre: "Policía Nacional", detalle: "Escala Básica" },
  { href: LANDING_OPOSICION["guardia-civil"], nombre: "Guardia Civil", detalle: "Cabos y Guardias" },
  { href: LANDING_OPOSICION["policia-local-andalucia"], nombre: "Policía Local Andalucía", detalle: "Cuerpo C1" },
  { href: LANDING_OPOSICION.correos, nombre: "Correos", detalle: "Personal laboral fijo" },
] as const;

/** Nombre corto de las páginas públicas → slug interno de la oposición. */
export const SLUG_POR_CORTO: Record<string, SlugLanding> = {
  "Auxiliar Administrativo": "aux-age",
  Administrativo: "admin-age",
  "Agente de Hacienda": "agente-aeat",
  "Tramitación Procesal": "tramitacion-procesal",
  "Auxilio Judicial": "auxilio-judicial",
  "Policía Nacional": "policia-nacional",
  "Guardia Civil": "guardia-civil",
  "Policía Local": "policia-local-andalucia",
  Correos: "correos",
};

// Precios mostrados en la web. Stripe cobra 69 € al año y 9,99 € al mes
// (STRIPE_PRICE_MENSUAL y STRIPE_PRICE_ANUAL). Estos importes tienen que coincidir.
export const PRECIOS = {
  mensual: 9.99,
  anual: 69,
} as const;

export const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

/** 69 / 12 = 5,75 €. */
export const precioMesEquivalente = PRECIOS.anual / 12;

/** Preguntas de la sesión gratuita diaria (camino de temas y repaso de fallos). */
export const CUOTA_GRATIS = 30;

/** Oposición por defecto (portada, páginas públicas y cuentas sin elegir). */
export const OPOSICION = "aux-age";

/** Oposiciones que se pueden preparar. Nombre corto para el selector y la barra. */
const TODAS = [
  {
    slug: "aux-age",
    nombre: "Auxiliar Administrativo del Estado",
    corto: "Auxiliar AGE",
    grupo: "C2",
    detalle: "Grupo C2 · título de ESO",
    escala: 50,
    penalizacion: "de un tercio",
    simulacro: "Es el examen completo: las dos partes, con los psicotécnicos y el tiempo del examen real.",
    ritmo: "En el examen tienes unos 49 s (90 min para 110 preguntas).",
    partes: ["Parte 1 · bloque I y psicotécnicos", "Parte 2 · bloque II"],
    notaPrediccion: "",
    bloques: {
      I: { nombre: "Organización pública" },
      II: { nombre: "Actividad administrativa y ofimática" },
      III: { nombre: "Aptitudes administrativas, numéricas y verbales", titulo: "Psicotécnicos" },
    },
  },
  {
    slug: "admin-age",
    nombre: "Administrativo del Estado",
    corto: "Administrativo AGE",
    grupo: "C1",
    detalle: "Grupo C1 · título de Bachiller o Técnico",
    escala: 50,
    penalizacion: "de un tercio",
    simulacro:
      "Es la primera parte del examen: 70 preguntas de todos los bloques. El supuesto práctico no entra; el tiempo es proporcional al examen real.",
    ritmo: "En el examen tienes unos 67 s (100 min para 90 preguntas).",
    partes: ["Primera parte · cuestionario", "Segunda parte"],
    notaPrediccion: " El supuesto práctico no entra en la predicción.",
    bloques: {
      I: { nombre: "Organización del Estado y de la Administración pública" },
      II: { nombre: "Organización de oficinas públicas" },
      III: { nombre: "Derecho administrativo general" },
      IV: { nombre: "Gestión de personal" },
      V: { nombre: "Gestión financiera" },
      VI: { nombre: "Informática básica y ofimática" },
    },
  },
  {
    slug: "agente-aeat",
    nombre: "Agente de la Hacienda Pública",
    corto: "Agente de Hacienda",
    grupo: "C1",
    detalle: "Grupo C1 · Agencia Tributaria",
    escala: 10,
    penalizacion: "de un cuarto",
    simulacro:
      "Es el primer ejercicio: 80 preguntas de todo el programa, con 90 minutos y un cuarto de penalización. Los supuestos prácticos del segundo ejercicio no entran.",
    ritmo: "En el examen tienes unos 68 s (90 min para 80 preguntas).",
    partes: ["Primer ejercicio · cuestionario", "Segundo ejercicio"],
    notaPrediccion: " Los supuestos prácticos del segundo ejercicio no entran en la predicción.",
    bloques: {
      I: { nombre: "Organización del Estado y funcionamiento de la Administración", titulo: "Materias comunes" },
      II: { nombre: "Derecho administrativo general" },
      III: { nombre: "Organización de la Hacienda Pública y Derecho tributario", titulo: "Materias específicas" },
    },
  },
  {
    slug: "tramitacion-procesal",
    nombre: "Tramitación Procesal y Administrativa",
    corto: "Tramitación Procesal",
    grupo: "C1",
    detalle: "Grupo C1 · Administración de Justicia",
    escala: 10,
    penalizacion: "de un cuarto",
    simulacro:
      "Reúne el primer ejercicio (100 preguntas de los temas 1 a 31) y el de Windows y Microsoft 365 (20 preguntas), con un cuarto de penalización. El caso práctico no entra.",
    ritmo: "En el examen tienes unos 70 s (100 min para 100 preguntas) y 2 min por pregunta de ofimática.",
    partes: ["Primer ejercicio · temas 1 a 31", "Tercer ejercicio · ofimática"],
    notaPrediccion: " El caso práctico del segundo ejercicio no entra en la predicción.",
    bloques: {
      I: { nombre: "Constitución, Gobierno y organización del Estado", titulo: "Organización del Estado" },
      II: { nombre: "Administración de Justicia y su personal", titulo: "Administración de Justicia" },
      III: { nombre: "Derecho procesal y Registro Civil", titulo: "Derecho procesal" },
      IV: { nombre: "Informática, Windows y Microsoft 365", titulo: "Ofimática" },
    },
  },
  {
    slug: "auxilio-judicial",
    nombre: "Auxilio Judicial",
    corto: "Auxilio Judicial",
    grupo: "C2",
    detalle: "Grupo C2 · Administración de Justicia",
    escala: 10,
    penalizacion: "de un cuarto",
    simulacro:
      "Es el primer ejercicio: 100 preguntas de los 26 temas, con 100 minutos y un cuarto de penalización. El caso práctico de diligencias no entra.",
    ritmo: "En el examen tienes 60 s por pregunta (100 min para 100 preguntas).",
    partes: ["Primer ejercicio · cuestionario", "Segundo ejercicio · caso práctico"],
    notaPrediccion: " El caso práctico del segundo ejercicio no entra en la predicción.",
    bloques: {
      I: { nombre: "Constitución, Gobierno y organización del Estado", titulo: "Organización del Estado" },
      II: { nombre: "Administración de Justicia y su personal", titulo: "Administración de Justicia" },
      III: { nombre: "Derecho procesal, Registro Civil y archivo", titulo: "Derecho procesal" },
    },
  },
  {
    slug: "policia-nacional",
    nombre: "Policía Nacional (Escala Básica)",
    corto: "Policía Nacional",
    grupo: "Escala Básica",
    detalle: "Escala Básica · categoría de Policía",
    escala: 10,
    penalizacion: "de un tercio",
    simulacro:
      "Reúne 100 preguntas de los 45 temas del programa y 40 psicotécnicos, con el tiempo proporcional al examen real. Las pruebas físicas, la entrevista y el reconocimiento médico no se practican aquí.",
    ritmo: "En el examen tienes 30 s por pregunta (50 min para 100 preguntas).",
    partes: ["Primera prueba · test de conocimientos", "Tercera prueba · psicotécnicos"],
    notaPrediccion: " Las pruebas físicas y la entrevista no entran en la predicción.",
    bloques: {
      I: { nombre: "Ciencias jurídicas", titulo: "Ciencias jurídicas" },
      II: { nombre: "Ciencias sociales" },
      III: { nombre: "Materias técnico-científicas", titulo: "Técnico-científicas" },
      IV: { nombre: "Aptitudes numéricas, verbales y lógicas", titulo: "Psicotécnicos" },
    },
  },
  {
    slug: "guardia-civil",
    nombre: "Guardia Civil (Escala de Cabos y Guardias)",
    corto: "Guardia Civil",
    grupo: "C1",
    detalle: "Escala de Cabos y Guardias · C1",
    escala: 100,
    penalizacion: "de un tercio",
    simulacro:
      "Practica las 100 preguntas de conocimientos generales, con cuatro opciones y un tercio de penalización. Ortografía, gramática, inglés, psicotécnicos, físicas y entrevista no entran.",
    ritmo: "El bloque oficial de conocimientos dura 140 min e incluye ortografía, gramática, 100 preguntas e inglés.",
    partes: ["Conocimientos generales · 100 preguntas", "Otras pruebas de la oposición"],
    notaPrediccion: " Ortografía, gramática, inglés, psicotécnicos, físicas y entrevista no entran en la predicción.",
    bloques: {
      I: { nombre: "Derechos, igualdad, Constitución, Unión Europea e instituciones", titulo: "Derechos e instituciones" },
      II: { nombre: "Derecho civil, penal, procesal, administrativo, datos, extranjería y seguridad", titulo: "Derecho y seguridad" },
      III: { nombre: "Ministerios, Guardia Civil, TIC, topografía y deontología", titulo: "Cuerpo y técnica" },
      IV: { nombre: "Menores, violencia de género, armas, fiscal, inglés y lengua", titulo: "Materias específicas" },
    },
  },
  {
    slug: "policia-local-andalucia",
    nombre: "Policía Local de Andalucía (Cuerpo de Policía Local — Subgrupo C1)",
    corto: "Policía Local",
    grupo: "C1",
    detalle: "Subgrupo C1 · Policía Local de Andalucía",
    escala: 10,
    penalizacion: "de un tercio",
    simulacro:
      "Practica el cuestionario de 100 preguntas, con cuatro opciones y la penalización típica de un tercio. El caso práctico, las físicas, el psicotécnico y el reconocimiento médico no entran.",
    ritmo: "La prueba de conocimientos dura, como mínimo, tres horas e incluye el cuestionario y el caso práctico.",
    partes: ["Prueba de conocimientos · cuestionario", "Otras pruebas de la oposición"],
    notaPrediccion: " El caso práctico, las físicas, el psicotécnico y el reconocimiento médico no entran en la predicción.",
    bloques: {
      I: { nombre: "Constitución, Andalucía, Unión Europea y entidades locales", titulo: "Estado, Andalucía y municipio" },
      II: { nombre: "Derecho administrativo, procedimiento y empleo público", titulo: "Administración y empleo" },
      III: { nombre: "Fuerzas y Cuerpos, seguridad, armas y policía administrativa", titulo: "Seguridad y policía local" },
      IV: { nombre: "Derecho penal, procesal penal, víctimas y menores", titulo: "Penal y procesal" },
      V: { nombre: "Tráfico, deontología e igualdad", titulo: "Tráfico e igualdad" },
    },
  },
  {
    slug: "correos",
    nombre: "Correos (Personal Laboral Fijo — Reparto, Agente/Clasificación y Atención al Cliente)",
    corto: "Correos",
    grupo: "Laboral",
    detalle: "Personal laboral fijo · Grupo IV",
    escala: 60,
    penalizacion: "nada",
    simulacro:
      "Practica las 100 preguntas del examen: 90 del temario y 10 psicotécnicos, en 110 minutos. En la última convocatoria el error no restaba. El baremo de méritos no entra.",
    ritmo: "En el examen tienes 66 s por pregunta (110 min para 100 preguntas).",
    partes: ["Prueba tipo test · temario y psicotécnicos", "Fase de concurso · méritos"],
    notaPrediccion: " El baremo de méritos no entra en la predicción.",
    bloques: {
      I: { nombre: "Marco postal y experiencia de personas", titulo: "Correos y personas" },
      II: { nombre: "Productos, oficinas, nuevas líneas y herramientas", titulo: "Productos y herramientas" },
      III: { nombre: "Admisión, tratamiento, transporte y entrega", titulo: "Procesos operativos" },
      IV: { nombre: "Atención al cliente, internacional, aduanas y cumplimiento", titulo: "Cliente y cumplimiento" },
      V: { nombre: "Aptitudes numéricas, verbales y lógicas", titulo: "Psicotécnicos" },
    },
  },
] as const;

/** Pon `true` cuando el SQL de las preguntas de Policía Nacional esté aplicado en producción. */
const POLICIA_LISTA = true;

/** Pon `false` si hay que ocultar Tramitación Procesal de los selectores (por ejemplo, antes de subir sus preguntas). */
const TRAMITACION_LISTA = true;

export const OPOSICIONES = TODAS.filter((o) => (o.slug !== "tramitacion-procesal" || TRAMITACION_LISTA) && (o.slug !== "policia-nacional" || POLICIA_LISTA));

type InfoBloque = { nombre: string; titulo?: string };
export type DatosOposicion = (typeof OPOSICIONES)[number] & { bloques: Record<string, InfoBloque> };

export const datosOposicion = (slug: string | null | undefined) =>
  (TODAS.find((o) => o.slug === slug) ?? TODAS[0]) as DatosOposicion;

export type SlugOposicion = (typeof OPOSICIONES)[number]["slug"];

export const esOposicion = (s: unknown): s is SlugOposicion => OPOSICIONES.some((o) => o.slug === s);

/**
 * Titular de la web (datos facilitados por el propietario el 14/10/2026).
 * MONETIX LLC no tiene NIF español: se identifica con su EIN de EE. UU.
 */
export const TITULAR = {
  nombre: "MONETIX LLC",
  nif: "EIN (número fiscal de EE. UU.) 30-1506187",
  domicilio: "412 W 7th St, Clovis, NM 88101, Estados Unidos (domicilio de su agente registrado)",
  email: "hola@oposicionesclaras.com",
  registro:
    "Sociedad de responsabilidad limitada (LLC) constituida el 27 de julio de 2026 en el estado de Nuevo México (Estados Unidos). File number 3275319, Business ID 0008119276.",
} as const;

export const TITULAR_INCOMPLETO = false;
