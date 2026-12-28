import { LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";
import type { FaqItem } from "./landings";
import { RUTA_PLAN } from "./plan-estudio";

export const REVISION_CONVOCATORIAS = "26 de diciembre de 2026";
export const RUTA_HUB_CONVOCATORIAS = "/convocatorias";

export type AmbitoConvocatoria = "Estado" | "Justicia" | "Fuerzas y Cuerpos" | "Sociedad estatal";
export type GrupoFiltro = "C1" | "C2" | "Escala Básica" | "Laboral";

export type FaseConvocatoria = {
  nombre: string;
  detalle: string;
  estado: "hecho" | "ahora" | "pendiente";
};

export type EnlaceOficial = { href: string; texto: string };

export type FichaConvocatoria = {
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
  nombreCorto: string;
  grupo: string;
  grupoFiltro: GrupoFiltro;
  ambito: AmbitoConvocatoria;
  sistema: string;
  organismo: string;
  tipoExamen: string;
  penalizacion: string;
  comoCorte: string;
  comoCorteCorto: string;
  estado: string;
  estadoCorto: string;
  plazas: string;
  plazasCorto: string;
  boeCorto: string;
  ventanaHabitual: string;
  fechaExamen: string;
  convocatoriaRef: string;
  ciclo: string;
  fases: FaseConvocatoria[];
  oficiales: EnlaceOficial[];
  fuentes: string[];
  landing: string;
  plan: string;
  guias: { href: string; texto: string }[];
  faq: FaqItem[];
};

export const INDICE_CONVOCATORIAS = {
  ruta: RUTA_HUB_CONVOCATORIAS,
  titulo: "Convocatorias y notas de corte",
  descripcion:
    "Convocatorias, fechas de examen y notas de corte de las 9 oposiciones. Datos oficiales de cada sede. Sin cifras inventadas.",
  h1: "Convocatorias, fechas de examen",
  h1Acento: "y notas de corte",
  entradilla:
    "Elige tu oposición. Ves plazas, el BOE vigente, la ventana habitual de convocatoria y examen, y cómo se calcula el corte.",
};

export const FAQ_HUB_CONVOCATORIAS: FaqItem[] = [
  {
    q: "¿Dónde se publica la fecha de examen?",
    a: "Casi nunca viene en la convocatoria. En la AGE y en Hacienda suele salir con la lista provisional de admitidos, en el BOE y en la sede del INAP o de la AEAT. En Justicia, Policía y Guardia Civil la publica el ministerio o el cuerpo en su web oficial. Aquí no ponemos una fecha si no está en esas fuentes.",
  },
  {
    q: "¿La nota de corte es un 5?",
    a: "No siempre. Un 5 sobre 10 es una referencia útil. En la AGE el tribunal fija la puntuación mínima. En Policía Nacional hace falta al menos un 3 y luego entran las mejores notas, hasta 1,75 aspirantes por plaza. En Policía Local de Andalucía el Decreto pide un mínimo de 5 en el cuestionario y otro 5 en el caso práctico.",
  },
  {
    q: "¿Cuántas plazas hay en 2026?",
    a: "Depende del cuerpo y de si miras la oferta o la convocatoria. La oferta autoriza plazas. La convocatoria las saca a examen. En cada ficha verás las cifras que ya están en el BOE o en el BOJA, con su fuente.",
  },
  {
    q: "¿Cómo sigo mi convocatoria sin perder plazos?",
    a: "Guarda el enlace de la sede oficial. Revisa el BOE o el BOJA el día que acaba el plazo de instancias. Cuando salgan las listas provisionales, mira si estás y corrige en el plazo de subsanación. La fecha de examen suele llegar con esas listas o poco después.",
  },
  {
    q: "¿Puedo calcular mi nota aquí?",
    a: "Sí. Abre la calculadora de nota, elige tu oposición y pon aciertos y fallos. Verás la nota con la penalización de esa convocatoria. El corte real lo publica el tribunal después del examen.",
  },
];

const CICLO =
  "El ciclo habitual es este: oferta de empleo público, bases en el BOE o en el BOJA, plazo de instancias, listas provisionales y definitivas, y fecha de examen. Esa fecha suele publicarse después de la convocatoria.";

export const FICHAS_CONVOCATORIA: FichaConvocatoria[] = [
  {
    oposicion: "aux-age",
    slug: "auxiliar-administrativo",
    ruta: "/convocatorias/auxiliar-administrativo",
    titulo: "Convocatoria Auxiliar AGE 2026",
    descripcion:
      "Convocatoria Auxiliar AGE 2026: 1.450 plazas, BOE del 26 de noviembre e instancias hasta el 29 de diciembre. Cómo funciona el corte.",
    keywords: [
      "convocatoria auxiliar administrativo 2026",
      "fecha examen auxiliar administrativo estado",
      "nota de corte auxiliar administrativo",
      "cuántas plazas auxiliar administrativo 2026",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Auxiliar Administrativo",
    entradilla:
      "Hay 1.450 plazas de ingreso libre. El BOE-A-2026-24839 salió el 26 de noviembre. Las instancias cierran el 29 de diciembre. El corte pide 25 sobre 50 en cada parte.",
    nombreMiga: "Auxiliar Administrativo",
    nombreCorto: "Auxiliar AGE",
    grupo: "C2",
    grupoFiltro: "C2",
    ambito: "Estado",
    sistema: "Oposición, ingreso libre",
    organismo: "Secretaría de Estado de Función Pública. Examen: INAP",
    tipoExamen: "Ejercicio único: 60 + 50 preguntas, 110 minutos",
    penalizacion: "Cada error resta un tercio. El blanco no resta.",
    comoCorte:
      "Cada parte se califica de 0 a 50. Hace falta un mínimo de 25 en cada una. La Comisión Permanente de Selección fija la puntuación directa mínima. Esa mínima no puede bajar del 30 % de la puntuación máxima. El corte real de cada parte lo publica el tribunal. No copies el del año anterior.",
    comoCorteCorto: "Mínimo 25/50 por parte. El tribunal fija el corte.",
    estado: "Convocatoria publicada. Instancias abiertas hasta el 29 de diciembre de 2026.",
    estadoCorto: "Instancias hasta el 29 dic 2026",
    plazas: "1.450 de ingreso libre, de ellas 141 para discapacidad. Fuente: BOE-A-2026-24839.",
    plazasCorto: "1.450 plazas libres",
    boeCorto: "BOE-A-2026-24839 · 26 nov 2026",
    ventanaHabitual: "Convocatoria a finales de año. Instancias hasta el 29 de diciembre de 2026.",
    fechaExamen: "La fecha, la hora y el lugar salen con la lista provisional de admitidos, en el BOE y en la sede del INAP.",
    convocatoriaRef: "Resolución de 24 de noviembre de 2026, BOE-A-2026-24839, publicada el 26 de noviembre de 2026.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público",
        detalle: "Real Decreto 387/2026, de 6 de mayo, BOE del 7 de mayo de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria en el BOE",
        detalle: "BOE-A-2026-24839, 26 de noviembre de 2026. Anexo I, ingreso libre, código 1146.",
        estado: "hecho",
      },
      {
        nombre: "Plazo de instancias",
        detalle: "Del 27 de noviembre al 29 de diciembre de 2026, ambos inclusive, según la sede del INAP.",
        estado: "ahora",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "El INAP tiene un mes desde el cierre del plazo, ampliable otro mes. Aún no hay lista en el BOE.",
        estado: "pendiente",
      },
      {
        nombre: "Fecha de examen",
        detalle: "Se anuncia con las listas, junto con el lugar y la hora. El día exacto aún no está en el BOE.",
        estado: "pendiente",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839", texto: "Convocatoria en el BOE" },
      {
        href: "https://sede.inap.gob.es/es/procedimientos-y-servicios/seleccion/procesos-selectivos-de-cuerpos-y-escalas-generales/cuerpo-general-auxiliar-de-la-administracion-del-estado-ingreso-libre-convocatoria-2026",
        texto: "Sede del INAP: Auxiliar 2026",
      },
    ],
    fuentes: [
      "BOE-A-2026-24839, Resolución de 24 de noviembre de 2026, anexo I.",
      "Sede electrónica del INAP, convocatoria 2026 de ingreso libre.",
      "Real Decreto 387/2026, BOE-A-2026-9946.",
    ],
    landing: LANDING_OPOSICION["aux-age"],
    plan: RUTA_PLAN["aux-age"],
    guias: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/sueldo-auxiliar-administrativo", texto: "Sueldo de Auxiliar AGE" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar AGE" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo es el examen de Auxiliar Administrativo del Estado 2026?",
        a: "Aún no hay fecha oficial. La convocatoria dice que el lugar, la fecha y la hora se publican con la lista provisional de admitidos, en el BOE y en la sede del INAP. Hasta entonces, cualquier mes que veas en internet es una previsión.",
      },
      {
        q: "¿Cuántas plazas hay de Auxiliar AGE en 2026?",
        a: "La convocatoria de ingreso libre ofrece 1.450 plazas, de las que 141 se reservan para personas con discapacidad. Lo publica el BOE-A-2026-24839.",
      },
      {
        q: "¿Hasta cuándo puedo inscribirme?",
        a: "La sede del INAP marca el plazo del 27 de noviembre al 29 de diciembre de 2026, ambos inclusive. Contrasta el último día en esa sede antes de enviar la solicitud.",
      },
      {
        q: "¿Cómo se calcula la nota de corte del Auxiliar AGE?",
        a: "No hay un 5 fijo. Cada parte pide un mínimo de 25 sobre 50. El tribunal transforma las puntuaciones directas y fija la mínima de cada parte, que no puede ser inferior al 30 % del máximo. El corte de cada convocatoria lo publica la Comisión Permanente de Selección.",
      },
      {
        q: "¿Cuánto dura el examen y cómo penaliza?",
        a: "El ejercicio único dura 110 minutos. La primera parte tiene un máximo de 60 preguntas y la segunda, de 50. Cada error resta un tercio. El blanco no resta. Fuente: BOE-A-2026-24839, anexo I.",
      },
    ],
  },
  {
    oposicion: "admin-age",
    slug: "administrativo-estado",
    ruta: "/convocatorias/administrativo-estado",
    titulo: "Convocatoria Administrativo AGE",
    descripcion:
      "Convocatoria Administrativo AGE 2026: 2.300 plazas, BOE del 26 de noviembre e instancias hasta el 29 de diciembre. Cómo funciona el corte.",
    keywords: [
      "convocatoria administrativo del estado 2026",
      "fecha examen administrativo age",
      "nota de corte administrativo estado",
      "plazas administrativo estado 2026",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Administrativo del Estado",
    entradilla:
      "Hay 2.300 plazas de ingreso libre. El BOE-A-2026-24839 salió el 26 de noviembre, junto con el Auxiliar. Las instancias cierran el 29 de diciembre. El corte pide 25 sobre 50 en cada parte.",
    nombreMiga: "Administrativo del Estado",
    nombreCorto: "Administrativo AGE",
    grupo: "C1",
    grupoFiltro: "C1",
    ambito: "Estado",
    sistema: "Oposición, ingreso libre",
    organismo: "Secretaría de Estado de Función Pública. Examen: INAP",
    tipoExamen: "Ejercicio único: 70 preguntas y un supuesto de 20, 100 minutos",
    penalizacion: "Cada error resta un tercio. El blanco no resta.",
    comoCorte:
      "Cada parte se califica de 0 a 50. Hace falta un mínimo de 25 en cada una. La Comisión Permanente de Selección fija la puntuación directa mínima, que no puede bajar del 30 % del máximo. El corte de cada parte lo publica el tribunal de esa convocatoria.",
    comoCorteCorto: "Mínimo 25/50 por parte. El tribunal fija el corte.",
    estado: "Convocatoria publicada. Instancias abiertas hasta el 29 de diciembre de 2026.",
    estadoCorto: "Instancias hasta el 29 dic 2026",
    plazas: "2.300 de ingreso libre, de ellas 223 para discapacidad. Fuente: BOE-A-2026-24839.",
    plazasCorto: "2.300 plazas libres",
    boeCorto: "BOE-A-2026-24839 · 26 nov 2026",
    ventanaHabitual: "Convocatoria a finales de año. Instancias hasta el 29 de diciembre de 2026.",
    fechaExamen: "La fecha, la hora y el lugar salen con la lista provisional de admitidos, en el BOE y en la sede del INAP.",
    convocatoriaRef: "Resolución de 24 de noviembre de 2026, BOE-A-2026-24839, publicada el 26 de noviembre de 2026.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público",
        detalle: "Real Decreto 387/2026, de 6 de mayo, BOE del 7 de mayo de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria en el BOE",
        detalle: "BOE-A-2026-24839, 26 de noviembre de 2026. Anexo III, ingreso libre, código 1135.",
        estado: "hecho",
      },
      {
        nombre: "Plazo de instancias",
        detalle: "Del 27 de noviembre al 29 de diciembre de 2026, ambos inclusive, según la sede del INAP.",
        estado: "ahora",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "El INAP tiene un mes desde el cierre del plazo, ampliable otro mes. Aún no hay lista en el BOE.",
        estado: "pendiente",
      },
      {
        nombre: "Fecha de examen",
        detalle: "Se anuncia con las listas, junto con el lugar y la hora. El día exacto aún no está en el BOE.",
        estado: "pendiente",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839", texto: "Convocatoria en el BOE" },
      {
        href: "https://sede.inap.gob.es/es/procedimientos-y-servicios/seleccion/procesos-selectivos-de-cuerpos-y-escalas-generales/cuerpo-general-administrativo-de-la-administracion-del-estado-ingreso-libre-convocatoria-2026",
        texto: "Sede del INAP: Administrativo 2026",
      },
    ],
    fuentes: [
      "BOE-A-2026-24839, Resolución de 24 de noviembre de 2026, anexo III.",
      "Sede electrónica del INAP, convocatoria 2026 de ingreso libre.",
      "Real Decreto 387/2026, BOE-A-2026-9946.",
    ],
    landing: LANDING_OPOSICION["admin-age"],
    plan: RUTA_PLAN["admin-age"],
    guias: [
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/sueldo-administrativo-estado", texto: "Sueldo de Administrativo" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo" },
      { href: "/guias/auxiliar-administrativo-vs-administrativo-estado", texto: "Auxiliar o Administrativo del Estado" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo es el examen de Administrativo del Estado 2026?",
        a: "Aún no hay fecha oficial. Se publica con la lista provisional de admitidos, en el BOE y en la sede del INAP. Hasta entonces no hay un día cerrado.",
      },
      {
        q: "¿Cuántas plazas hay de Administrativo AGE en 2026?",
        a: "La convocatoria de ingreso libre ofrece 2.300 plazas, de las que 223 se reservan para personas con discapacidad. Fuente: BOE-A-2026-24839.",
      },
      {
        q: "¿Hasta cuándo puedo inscribirme?",
        a: "La sede del INAP marca el plazo del 27 de noviembre al 29 de diciembre de 2026, ambos inclusive. Revisa esa sede el último día.",
      },
      {
        q: "¿Cómo funciona la nota de corte?",
        a: "Cada parte pide un mínimo de 25 sobre 50. El tribunal fija la puntuación directa mínima de cada parte, nunca por debajo del 30 % del máximo. El corte cambia con cada convocatoria y con las plazas.",
      },
      {
        q: "¿El examen es solo un test?",
        a: "No. Hay un cuestionario de hasta 70 preguntas y un supuesto práctico a elegir entre dos, de 20 preguntas. Todo en 100 minutos. Cada error resta un tercio.",
      },
    ],
  },
  {
    oposicion: "agente-aeat",
    slug: "agente-hacienda",
    ruta: "/convocatorias/agente-hacienda",
    titulo: "Convocatoria Agente Hacienda",
    descripcion:
      "Convocatoria Agente de Hacienda 2026: 1.065 plazas libres en el BOE del 23 de diciembre. Primer ejercicio de 80 preguntas. Mínimo de 5.",
    keywords: [
      "convocatoria agente hacienda pública 2026",
      "fecha examen agente hacienda",
      "nota de corte agente hacienda",
      "plazas agente hacienda 2026",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Agente de Hacienda",
    entradilla:
      "Hay 1.065 plazas de acceso libre. El BOE-A-2026-26950 salió el 23 de diciembre. El plazo es de 20 días hábiles. El primer ejercicio pide un mínimo de 5 sobre 10.",
    nombreMiga: "Agente de Hacienda",
    nombreCorto: "Agente de Hacienda",
    grupo: "C1",
    grupoFiltro: "C1",
    ambito: "Estado",
    sistema: "Oposición, acceso libre",
    organismo: "Presidencia de la Agencia Tributaria",
    tipoExamen: "Primer ejercicio: 80 preguntas, 90 minutos, nota de 0 a 10",
    penalizacion: "Cada error resta un cuarto. El blanco no resta.",
    comoCorte:
      "El primer ejercicio se califica de 0 a 10. Hace falta un mínimo de 5 para superarlo. El segundo ejercicio, de supuestos, pide un mínimo de 15 sobre 30. La nota final es la suma de los dos. El tribunal no puede aprobar a más personas que plazas convocadas.",
    comoCorteCorto: "Mínimo 5 sobre 10 en el primer ejercicio.",
    estado: "Convocatoria publicada el 23 de diciembre de 2026. Instancias en plazo de 20 días hábiles.",
    estadoCorto: "Instancias · 20 días hábiles",
    plazas: "1.065 de acceso libre y 500 de promoción interna. Fuente: BOE-A-2026-26950.",
    plazasCorto: "1.065 plazas libres",
    boeCorto: "BOE-A-2026-26950 · 23 dic 2026",
    ventanaHabitual: "BOE publicado el 23 de diciembre de 2026. Plazo de 20 días hábiles.",
    fechaExamen: "La fecha, la hora y el lugar del primer ejercicio salen con la lista provisional, en el BOE y en la sede de la AEAT.",
    convocatoriaRef: "Resolución de 3 de diciembre de 2026, BOE-A-2026-26950, publicada el 23 de diciembre de 2026.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público",
        detalle: "Real Decreto 387/2026. La OEP 2026 autoriza 1.000 plazas de ingreso libre para este cuerpo.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria en el BOE",
        detalle: "BOE-A-2026-26950, 23 de diciembre de 2026. Código 1135H.",
        estado: "hecho",
      },
      {
        nombre: "Plazo de instancias",
        detalle: "Veinte días hábiles desde el día siguiente a la publicación en el BOE. Contrasta el último día en la sede de la AEAT.",
        estado: "ahora",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "La AEAT tiene un mes desde el cierre del plazo. Con esa lista se anuncia fecha, hora y lugar del primer ejercicio.",
        estado: "pendiente",
      },
      {
        nombre: "Fecha de examen",
        detalle: "Sale con la lista provisional. Consúltala en la sede de la Agencia Tributaria. El día exacto aún no está publicado.",
        estado: "pendiente",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-26950", texto: "Convocatoria en el BOE" },
      { href: "https://sede.agenciatributaria.gob.es/Sede/trabajar-agencia-tributaria.html", texto: "Sede de la AEAT" },
    ],
    fuentes: [
      "BOE-A-2026-26950, Resolución de 3 de diciembre de 2026.",
      "Sede de la Agencia Tributaria, Trabajar en la Agencia Tributaria, actualizada el 23 de diciembre de 2026.",
      "Real Decreto 387/2026, BOE-A-2026-9946.",
    ],
    landing: LANDING_OPOSICION["agente-aeat"],
    plan: RUTA_PLAN["agente-aeat"],
    guias: [
      { href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" },
      { href: "/guias/sueldo-agente-hacienda", texto: "Sueldo de Agente de Hacienda" },
      { href: "/guias/requisitos-agente-hacienda", texto: "Requisitos de Agente de Hacienda" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo es el examen de Agente de Hacienda 2026?",
        a: "Aún no hay fecha oficial. La convocatoria se publicó el 23 de diciembre de 2026. La fecha, la hora y el lugar del primer ejercicio salen con la lista provisional de admitidos, en el BOE y en la sede de la AEAT.",
      },
      {
        q: "¿Cuántas plazas convoca Hacienda?",
        a: "1.065 plazas de acceso libre y 500 de promoción interna. Lo publica el BOE-A-2026-26950. Incluye plazas de las ofertas de 2026, 2025 y 2024.",
      },
      {
        q: "¿Qué nota hace falta para aprobar el primer ejercicio?",
        a: "El primer ejercicio se califica de 0 a 10. Hace falta un mínimo de 5. Cada error resta un cuarto. El blanco no resta. Fuente: BOE-A-2026-26950.",
      },
      {
        q: "¿Hasta cuándo puedo inscribirme?",
        a: "El plazo es de veinte días hábiles contados desde el día siguiente a la publicación en el BOE. Confirma el último día en la sede de la Agencia Tributaria.",
      },
      {
        q: "¿El proceso acaba en el primer ejercicio?",
        a: "No. Hay un segundo ejercicio de diez supuestos prácticos, calificado de 0 a 30, con mínimo de 15. La nota final es la suma de los dos.",
      },
    ],
  },
  {
    oposicion: "tramitacion-procesal",
    slug: "tramitacion-procesal",
    ruta: "/convocatorias/tramitacion-procesal",
    titulo: "Convocatoria Tramitación Procesal",
    descripcion:
      "Tramitación Procesal: 1.155 plazas en la última convocatoria, examen el 3 de octubre de 2026 y corte por plazas de cada ámbito.",
    keywords: [
      "convocatoria tramitación procesal 2026",
      "fecha examen tramitación procesal",
      "nota de corte tramitación procesal",
      "plazas tramitación procesal 2026",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Tramitación Procesal",
    entradilla:
      "La última convocatoria ofreció 1.155 plazas. El BOE-A-2025-27053 salió el 30 de diciembre de 2025. El examen fue el 3 de octubre de 2026. El corte de plaza lo marca el tribunal por ámbito.",
    nombreMiga: "Tramitación Procesal",
    nombreCorto: "Tramitación Procesal",
    grupo: "C1",
    grupoFiltro: "C1",
    ambito: "Justicia",
    sistema: "Oposición, acceso libre",
    organismo: "Ministerio de la Presidencia, Justicia y Relaciones con las Cortes",
    tipoExamen: "Tres ejercicios el mismo día: test de 100, caso práctico y ofimática",
    penalizacion: "En el primer ejercicio el acierto suma 0,60 y el error resta 0,15.",
    comoCorte:
      "El primer ejercicio se califica de 0 a 60. Hace falta un mínimo de 30. El caso práctico pide 10 sobre 20. La ofimática pide 10 sobre 20. Después, el tribunal ordena las notas y aprueba hasta el número de plazas de cada ámbito territorial. El corte de plaza no es el mínimo de 30: es la nota de la última persona que entra en esas plazas.",
    comoCorteCorto: "Mínimo 30/60. Luego corte por plazas y ámbito.",
    estado: "Proceso de 2025 en fase de notas. Último examen: 3 de octubre de 2026.",
    estadoCorto: "Último examen: 3 oct 2026",
    plazas:
      "OEP 2026: 1.010 plazas de acceso libre. Convocatoria anterior: 1.155 plazas. Fuentes: BOE-A-2026-9946 y BOE-A-2025-27053.",
    plazasCorto: "1.155 plazas · última convocatoria",
    boeCorto: "BOE-A-2025-27053 · 30 dic 2025",
    ventanaHabitual: "Último ciclo: convocatoria a finales de año. Examen el 3 de octubre de 2026.",
    fechaExamen:
      "El examen del proceso PJC/1549/2025 fue el 3 de octubre de 2026. La fecha del proceso siguiente aún no está en el BOE.",
    convocatoriaRef: "Última convocatoria: Orden PJC/1549/2025, BOE-A-2025-27053, publicada el 30 de diciembre de 2025.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público 2026",
        detalle: "Real Decreto 387/2026, anexo II: 1.010 plazas de acceso libre de Tramitación Procesal.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria de la OEP 2026",
        detalle: "A 26 de diciembre de 2026 no hay orden nueva de acceso libre en el BOE. La OEP 2026 ya autoriza 1.010 plazas.",
        estado: "pendiente",
      },
      {
        nombre: "Proceso anterior: instancias",
        detalle: "Orden PJC/1549/2025. El Ministerio marcó el plazo del 31 de diciembre de 2025 al 29 de enero de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Proceso anterior: examen",
        detalle: "3 de octubre de 2026, a las 9:00 (8:00 en Canarias). Fuente: BOE-A-2026-12731 y BOE-A-2026-18721.",
        estado: "hecho",
      },
      {
        nombre: "Proceso anterior: notas y plazas",
        detalle: "Consulta el seguimiento en la web del Ministerio de Justicia. El corte de plaza lo publica el tribunal por ámbito.",
        estado: "ahora",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2025-27053", texto: "Última convocatoria en el BOE" },
      { href: "https://www.mjusticia.gob.es/es/ciudadania/empleo-publico/acceso-libre", texto: "Empleo público del Ministerio de Justicia" },
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-9946", texto: "OEP 2026 en el BOE" },
    ],
    fuentes: [
      "BOE-A-2025-27053, Orden PJC/1549/2025, anexo IV.a.",
      "BOE-A-2026-12731 y BOE-A-2026-18721, fecha y sedes del examen del 3 de octubre de 2026.",
      "BOE-A-2026-9946, Real Decreto 387/2026, anexo II.",
      "Web del Ministerio de Justicia, acceso libre, consultada con fecha 23 de diciembre de 2026.",
    ],
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    plan: RUTA_PLAN["tramitacion-procesal"],
    guias: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/sueldo-tramitacion-procesal", texto: "Sueldo de Tramitación Procesal" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Ha salido ya la convocatoria de Tramitación Procesal 2026-2027?",
        a: "La OEP 2026 está aprobada y autoriza 1.010 plazas de acceso libre. A 26 de diciembre de 2026 la orden de convocatoria de esas plazas aún no está en el BOE. El proceso que sí está en marcha es el de la Orden PJC/1549/2025.",
      },
      {
        q: "¿Cuándo fue el examen de Tramitación Procesal?",
        a: "El de la convocatoria PJC/1549/2025 fue el 3 de octubre de 2026, a las 9:00, y a las 8:00 en Canarias. Lo fijó el BOE. La fecha del proceso siguiente aún no está publicada.",
      },
      {
        q: "¿Cuál es la nota de corte de Tramitación Procesal?",
        a: "Hay dos umbrales. Primero, mínimos para no quedar fuera: 30 sobre 60 en el test, 10 sobre 20 en el caso y 10 sobre 20 en ofimática. Después, el tribunal aprueba hasta cubrir las plazas de tu ámbito. Esa última nota es el corte de plaza y cambia cada año.",
      },
      {
        q: "¿Cuántas plazas hay?",
        a: "La convocatoria PJC/1549/2025 ofreció 1.155 plazas de acceso libre. La OEP 2026 autoriza 1.010 plazas de acceso libre. Esas 1.010 aún no están convocadas.",
      },
      {
        q: "¿Dónde sigo las notas oficiales?",
        a: "En la web del Ministerio de Justicia, apartado de acceso libre, y en el BOE. Cada ámbito territorial publica su relación de personas que superan el proceso.",
      },
    ],
  },
  {
    oposicion: "auxilio-judicial",
    slug: "auxilio-judicial",
    ruta: "/convocatorias/auxilio-judicial",
    titulo: "Convocatoria Auxilio Judicial",
    descripcion:
      "Auxilio Judicial: 425 plazas en la última convocatoria, examen el 3 de octubre de 2026 y corte por plazas de cada ámbito territorial.",
    keywords: [
      "convocatoria auxilio judicial 2026",
      "fecha examen auxilio judicial",
      "nota de corte auxilio judicial",
      "plazas auxilio judicial 2026",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Auxilio Judicial",
    entradilla:
      "La última convocatoria ofreció 425 plazas. El BOE-A-2025-27053 salió el 30 de diciembre de 2025. El examen fue el 3 de octubre de 2026. El corte de plaza lo marca el tribunal por ámbito.",
    nombreMiga: "Auxilio Judicial",
    nombreCorto: "Auxilio Judicial",
    grupo: "C2",
    grupoFiltro: "C2",
    ambito: "Justicia",
    sistema: "Oposición, acceso libre",
    organismo: "Ministerio de la Presidencia, Justicia y Relaciones con las Cortes",
    tipoExamen: "Dos ejercicios el mismo día: test de 100 y caso práctico de 40",
    penalizacion: "En el primer ejercicio el acierto suma 0,60 y el error resta 0,15.",
    comoCorte:
      "El primer ejercicio se califica de 0 a 60. Hace falta un mínimo de 30. El segundo, de 0 a 40, pide un mínimo de 20. Después, el tribunal ordena las notas y aprueba hasta el número de plazas de cada ámbito. El corte de plaza es la nota de la última persona que entra, no el mínimo de 30.",
    comoCorteCorto: "Mínimo 30/60. Luego corte por plazas y ámbito.",
    estado: "Proceso de 2025 en fase de notas. Último examen: 3 de octubre de 2026.",
    estadoCorto: "Último examen: 3 oct 2026",
    plazas: "OEP 2026: 335 plazas de acceso libre. Convocatoria anterior: 425 plazas. Fuentes: BOE-A-2026-9946 y BOE-A-2025-27053.",
    plazasCorto: "425 plazas · última convocatoria",
    boeCorto: "BOE-A-2025-27053 · 30 dic 2025",
    ventanaHabitual: "Último ciclo: convocatoria a finales de año. Examen el 3 de octubre de 2026.",
    fechaExamen:
      "El examen del proceso PJC/1549/2025 fue el 3 de octubre de 2026. La fecha del proceso siguiente aún no está en el BOE.",
    convocatoriaRef: "Última convocatoria: Orden PJC/1549/2025, BOE-A-2025-27053, publicada el 30 de diciembre de 2025.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público 2026",
        detalle: "Real Decreto 387/2026, anexo II: 335 plazas de acceso libre de Auxilio Judicial.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria de la OEP 2026",
        detalle: "A 26 de diciembre de 2026 no hay orden nueva de acceso libre en el BOE. La OEP 2026 ya autoriza 335 plazas.",
        estado: "pendiente",
      },
      {
        nombre: "Proceso anterior: instancias",
        detalle: "Orden PJC/1549/2025, publicada el 30 de diciembre de 2025.",
        estado: "hecho",
      },
      {
        nombre: "Proceso anterior: examen",
        detalle: "3 de octubre de 2026, a las 9:00 (8:00 en Canarias). Fuente: BOE-A-2026-12731 y BOE-A-2026-18721.",
        estado: "hecho",
      },
      {
        nombre: "Proceso anterior: notas y plazas",
        detalle: "Consulta el seguimiento en la web del Ministerio de Justicia. El corte de plaza lo publica el tribunal por ámbito.",
        estado: "ahora",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2025-27053", texto: "Última convocatoria en el BOE" },
      { href: "https://www.mjusticia.gob.es/es/ciudadania/empleo-publico/acceso-libre", texto: "Empleo público del Ministerio de Justicia" },
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-9946", texto: "OEP 2026 en el BOE" },
    ],
    fuentes: [
      "BOE-A-2025-27053, Orden PJC/1549/2025, anexo V.a.",
      "BOE-A-2026-12731 y BOE-A-2026-18721, fecha y sedes del examen del 3 de octubre de 2026.",
      "BOE-A-2026-9946, Real Decreto 387/2026, anexo II.",
    ],
    landing: LANDING_OPOSICION["auxilio-judicial"],
    plan: RUTA_PLAN["auxilio-judicial"],
    guias: [
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/sueldo-auxilio-judicial", texto: "Sueldo de Auxilio Judicial" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
      { href: "/guias/tramitacion-procesal-vs-auxilio-judicial", texto: "Tramitación o Auxilio Judicial" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Ha salido ya la convocatoria de Auxilio Judicial 2026-2027?",
        a: "La OEP 2026 autoriza 335 plazas de acceso libre. A 26 de diciembre de 2026 la orden de convocatoria aún no está en el BOE. El proceso en marcha es el de la Orden PJC/1549/2025.",
      },
      {
        q: "¿Cuándo fue el examen de Auxilio Judicial?",
        a: "El de la convocatoria PJC/1549/2025 fue el 3 de octubre de 2026, el mismo día que Tramitación Procesal. La fecha del proceso siguiente aún no está publicada.",
      },
      {
        q: "¿Cuál es la nota de corte de Auxilio Judicial?",
        a: "Primero hay mínimos: 30 sobre 60 en el test y 20 sobre 40 en el caso práctico. Después, el tribunal aprueba hasta cubrir las plazas de tu ámbito. Esa última nota es el corte de plaza.",
      },
      {
        q: "¿Cuántas plazas hay?",
        a: "La convocatoria PJC/1549/2025 ofreció 425 plazas de acceso libre. La OEP 2026 autoriza 335. Esas 335 aún no están convocadas.",
      },
      {
        q: "¿Auxilio Judicial pide Bachiller?",
        a: "No. Es grupo C2 y pide ESO o equivalente. Tramitación Procesal es C1 y pide Bachiller. Contrasta siempre la convocatoria vigente.",
      },
    ],
  },
  {
    oposicion: "policia-nacional",
    slug: "policia-nacional",
    ruta: "/convocatorias/policia-nacional",
    titulo: "Convocatoria Policía Nacional",
    descripcion:
      "Convocatoria Policía Nacional 2026: 2.704 plazas, BOE del 10 de julio y corte por las mejores notas, no un 5 fijo en el test.",
    keywords: [
      "convocatoria policía nacional 2026",
      "fecha examen policía nacional",
      "nota de corte policía nacional",
      "plazas policía nacional escala básica",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Policía Nacional",
    entradilla:
      "Hay 2.704 plazas. El BOE-A-2026-15055 salió el 10 de julio. En el último ciclo la convocatoria fue en verano y las pruebas siguieron entre otoño y primavera. El test pide un mínimo de 3; luego siguen las mejores notas.",
    nombreMiga: "Policía Nacional",
    nombreCorto: "Policía Nacional",
    grupo: "Escala Básica",
    grupoFiltro: "Escala Básica",
    ambito: "Fuerzas y Cuerpos",
    sistema: "Oposición libre",
    organismo: "Dirección General de la Policía",
    tipoExamen: "Test de 100 preguntas en 50 minutos, tres opciones, más físicas y otras pruebas",
    penalizacion: "Fórmula [A − E/(n−1)] · 10/P, con n = 3. Cada error resta la mitad.",
    comoCorte:
      "La prueba de conocimientos se califica de 0 a 10. Hace falta un mínimo de 3. Luego solo siguen las mejores notas, hasta 1,75 aspirantes por cada una de las 2.163 plazas no reservadas. Por eso el corte real suele quedar por encima del 3 y cambia cada año. En las plazas reservadas, la convocatoria toma como corte la menor entre 5 y la nota de la última persona apta del turno libre. Las físicas piden una media de al menos 5.",
    comoCorteCorto: "Mínimo 3/10. Luego las mejores notas, 1,75 por plaza.",
    estado: "Proceso de 2026 en las pruebas finales. Convocatoria publicada el 10 de julio de 2026.",
    estadoCorto: "Proceso 2026 en curso",
    plazas: "2.704 plazas: 2.163 de acceso libre y 541 para militares. Fuente: BOE-A-2026-15055.",
    plazasCorto: "2.704 plazas",
    boeCorto: "BOE-A-2026-15055 · 10 jul 2026",
    ventanaHabitual: "Convocatoria en verano. Pruebas entre otoño y primavera.",
    fechaExamen:
      "La fecha de la primera prueba la publica la Dirección General en el Portal del Aspirante. Interior ya recoge resultados de conocimientos y de físicas de esta convocatoria.",
    convocatoriaRef: "Resolución de 7 de julio de 2026, BOE-A-2026-15055, publicada el 10 de julio de 2026.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público",
        detalle: "Real Decreto 207/2026, BOE del 13 de marzo de 2026: 2.704 plazas de Escala Básica.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria en el BOE",
        detalle: "BOE-A-2026-15055, 10 de julio de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Plazo de instancias",
        detalle: "Del 13 al 31 de julio de 2026, según el Ministerio del Interior.",
        estado: "hecho",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "Provisional en el BOE del 13 de agosto de 2026. Definitiva en el BOE del 16 de septiembre de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Pruebas y siguientes fases",
        detalle:
          "Interior publica resultados de conocimientos y de físicas, y la convocatoria del reconocimiento médico y la entrevista. Consulta tu caso en el Portal del Aspirante. La convocatoria siguiente aún no está en el BOE.",
        estado: "ahora",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-15055", texto: "Convocatoria en el BOE" },
      {
        href: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/empleo-publico/procesos-selectivos/policia-nacional/escala-basica/",
        texto: "Ministerio del Interior: Escala Básica",
      },
      { href: "https://www.policia.es/portalaspirantes/", texto: "Portal del Aspirante" },
    ],
    fuentes: [
      "BOE-A-2026-15055, Resolución de 7 de julio de 2026, bases 1 y 6.",
      "Ministerio del Interior, Escala Básica, con plazos y listas de 2026.",
      "BOE-A-2026-5999, Real Decreto 207/2026.",
    ],
    landing: LANDING_OPOSICION["policia-nacional"],
    plan: RUTA_PLAN["policia-nacional"],
    guias: [
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/sueldo-policia-nacional", texto: "Sueldo de Policía Nacional" },
      { href: "/guias/requisitos-policia-nacional", texto: "Requisitos de Policía Nacional" },
      { href: "/guias/policia-nacional-vs-guardia-civil", texto: "Policía Nacional o Guardia Civil" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo es el examen de Policía Nacional 2026?",
        a: "La convocatoria no pone el día en el BOE. La Dirección General lo publica en el Portal del Aspirante. Interior ya recoge resultados de la prueba de conocimientos de esta convocatoria. La fecha del proceso siguiente aún no existe.",
      },
      {
        q: "¿Cuál es la nota de corte de Policía Nacional?",
        a: "No es un 5 fijo en el test. Hace falta al menos un 3 sobre 10. Luego siguen las mejores notas, hasta 1,75 aspirantes por plaza no reservada. El corte de cada año lo marca esa lista. No copies el del año anterior.",
      },
      {
        q: "¿Cuántas plazas hay?",
        a: "2.704 plazas: 2.163 de oposición libre y 541 reservadas a militares profesionales de tropa y marinería. Fuente: BOE-A-2026-15055.",
      },
      {
        q: "¿Ha salido la convocatoria siguiente?",
        a: "A 26 de diciembre de 2026 no hay una nueva resolución de Escala Básica en el BOE. Cuando salga, la verás en el BOE, en Interior y en el Portal del Aspirante.",
      },
      {
        q: "¿Las físicas piden un 5?",
        a: "Sí. Cada ejercicio físico se califica de 0 a 10. Un cero en cualquiera elimina. La media de la prueba tiene que ser al menos 5.",
      },
    ],
  },
  {
    oposicion: "guardia-civil",
    slug: "guardia-civil",
    ruta: "/convocatorias/guardia-civil",
    titulo: "Convocatoria Guardia Civil 2026",
    descripcion:
      "Convocatoria Guardia Civil 2026: 3.240 plazas. El examen fue el 11 de julio. Conocimientos: mínimo 50 sobre 100. Luego baremo y 1,5 por plaza.",
    keywords: [
      "convocatoria guardia civil 2026",
      "fecha examen guardia civil",
      "nota de corte guardia civil",
      "plazas guardia civil cabos y guardias",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Guardia Civil",
    entradilla:
      "Hay 3.240 plazas. El BOE-A-2026-9982 salió el 8 de mayo. En el último ciclo la convocatoria fue en mayo y el examen el 11 de julio. En conocimientos hace falta un mínimo de 50 sobre 100.",
    nombreMiga: "Guardia Civil",
    nombreCorto: "Guardia Civil",
    grupo: "C1",
    grupoFiltro: "C1",
    ambito: "Fuerzas y Cuerpos",
    sistema: "Concurso-oposición, acceso directo",
    organismo: "Dirección General de la Guardia Civil",
    tipoExamen: "Conocimientos de 0 a 100, más baremo de méritos, psicotécnicos y psicofísicas",
    penalizacion: "Cada error resta un tercio. Fórmula con cuatro opciones.",
    comoCorte:
      "La prueba de conocimientos generales se califica de 0 a 100. Hace falta un mínimo de 50. Ortografía y gramática son apto o no apto. El concurso suma hasta 45 puntos. La nota final es la suma de concurso y oposición. Pasan a las psicofísicas 1,5 aspirantes por plaza, entre quienes hayan sido declarados aptos. El corte de esa lista cambia cada año.",
    comoCorteCorto: "Mínimo 50/100. Luego baremo y 1,5 aspirantes por plaza.",
    estado: "Proceso de 2026 en fase final de ingreso. Examen de conocimientos: 11 de julio de 2026.",
    estadoCorto: "Examen: 11 jul 2026",
    plazas: "3.240 plazas: 1.704 libres, 1.296 para militares y 240 de Guardias Jóvenes. Fuente: BOE-A-2026-9982.",
    plazasCorto: "3.240 plazas",
    boeCorto: "BOE-A-2026-9982 · 8 may 2026",
    ventanaHabitual: "Convocatoria en mayo-junio. Examen en julio.",
    fechaExamen:
      "Las pruebas de conocimientos e intelectuales se celebraron el 11 de julio de 2026. La fecha del proceso siguiente aún no está en el BOE.",
    convocatoriaRef: "Resolución 160/38243/2026, de 5 de mayo, BOE-A-2026-9982, publicada el 8 de mayo de 2026.",
    ciclo: CICLO,
    fases: [
      {
        nombre: "Oferta de empleo público",
        detalle: "Real Decreto 206/2026, de 11 de marzo, oferta de empleo del Cuerpo de la Guardia Civil para 2026.",
        estado: "hecho",
      },
      {
        nombre: "Convocatoria en el BOE",
        detalle: "BOE-A-2026-9982, 8 de mayo de 2026.",
        estado: "hecho",
      },
      {
        nombre: "Plazo de instancias",
        detalle: "Quince días hábiles desde el día siguiente a la publicación en el BOE.",
        estado: "hecho",
      },
      {
        nombre: "Examen de conocimientos",
        detalle: "11 de julio de 2026, según la web oficial de la Guardia Civil.",
        estado: "hecho",
      },
      {
        nombre: "Ingreso y siguiente convocatoria",
        detalle:
          "Los propuestos se incorporaron el 13 de octubre de 2026. En diciembre el BOE publicó ajustes por renuncias. La convocatoria siguiente aún no está en el BOE.",
        estado: "ahora",
      },
    ],
    oficiales: [
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-9982", texto: "Convocatoria en el BOE" },
      { href: "https://web.guardiacivil.es/es/tramites/ingresos/ingresocuerpo/", texto: "Web oficial de ingreso" },
    ],
    fuentes: [
      "BOE-A-2026-9982, Resolución 160/38243/2026, bases 1, 3, 5 y 7.",
      "Web de la Guardia Civil, ingreso en la Escala de Cabos y Guardias, actualizada el 6 de octubre de 2026.",
      "BOE-A-2026-20936 y BOE-A-2026-25761, propuestas de ingreso y ajustes por renuncia.",
    ],
    landing: LANDING_OPOSICION["guardia-civil"],
    plan: RUTA_PLAN["guardia-civil"],
    guias: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/sueldo-guardia-civil", texto: "Sueldo de Guardia Civil" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/guias/policia-nacional-vs-guardia-civil", texto: "Policía Nacional o Guardia Civil" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo fue el examen de Guardia Civil 2026?",
        a: "Las pruebas de conocimientos y de aptitudes intelectuales se celebraron el 11 de julio de 2026. Lo publica la web oficial de la Guardia Civil. La fecha del proceso siguiente aún no está publicada.",
      },
      {
        q: "¿Cuál es la nota de corte de Guardia Civil?",
        a: "En conocimientos hace falta un mínimo de 50 sobre 100. Eso no basta para entrar. Suman el baremo de méritos, hasta 45 puntos, y pasan a las psicofísicas 1,5 aspirantes por plaza. El corte de esa lista cambia cada año.",
      },
      {
        q: "¿Cuántas plazas convocó 2026?",
        a: "3.240 plazas: 1.704 libres, 1.296 para militares profesionales de tropa y marinería y 240 para alumnos del Colegio de Guardias Jóvenes. Fuente: BOE-A-2026-9982.",
      },
      {
        q: "¿Ha salido la convocatoria siguiente?",
        a: "A 26 de diciembre de 2026 no hay una nueva convocatoria de acceso directo en el BOE. Cuando salga, la verás en el BOE y en la web de ingreso de la Guardia Civil.",
      },
      {
        q: "¿El sistema es oposición o concurso-oposición?",
        a: "Concurso-oposición. Primero se valoran méritos. Luego vienen las pruebas. La nota final suma las dos fases.",
      },
    ],
  },
  {
    oposicion: "policia-local-andalucia",
    slug: "policia-local-andalucia",
    ruta: "/convocatorias/policia-local-andalucia",
    titulo: "Convocatoria Policía Local Andalucía",
    descripcion:
      "Policía Local de Andalucía: no hay una fecha única. Cada ayuntamiento convoca. El Decreto 8/2026 pide un mínimo de 5 en test y caso.",
    keywords: [
      "convocatoria policía local Andalucía",
      "fecha examen policía local Andalucía",
      "nota de corte policía local Andalucía",
      "decreto 8/2026 policía local",
    ],
    h1: "Convocatoria y nota de corte de",
    h1Acento: "Policía Local de Andalucía",
    entradilla:
      "Cada ayuntamiento convoca sus plazas. El Decreto 8/2026, BOJA del 3 de febrero, fija 45 temas, cuestionario y caso práctico, y un mínimo de 5 en cada parte.",
    nombreMiga: "Policía Local Andalucía",
    nombreCorto: "Policía Local",
    grupo: "C1",
    grupoFiltro: "C1",
    ambito: "Fuerzas y Cuerpos",
    sistema: "Oposición, turno libre, categoría de Policía",
    organismo: "Cada ayuntamiento. La Junta regula el ingreso con el Decreto 8/2026",
    tipoExamen: "Cuestionario de 100 preguntas y caso práctico, mínimo tres horas",
    penalizacion: "El Decreto penaliza los errores. La fracción la fija cada convocatoria.",
    comoCorte:
      "El cuestionario y el caso práctico se califican de 0 a 10. Hace falta un mínimo de 5 en cada parte. La calificación final es la suma de ambas dividida por dos. No hay una nota de corte única para Andalucía: cada convocatoria ordena a quien supera esos mínimos y cubre sus plazas. El Decreto no fija la fracción de penalización: la concreta cada convocatoria.",
    comoCorteCorto: "Mínimo 5/10 en test y en caso. Corte por ayuntamiento.",
    estado: "Cada ayuntamiento convoca sus plazas. El Decreto 8/2026 fija el examen y el mínimo de 5.",
    estadoCorto: "Convoca cada ayuntamiento",
    plazas: "No hay un número único. Cada oferta municipal o, en su caso, la convocatoria unificada, fija las plazas.",
    plazasCorto: "Plazas de cada ayuntamiento",
    boeCorto: "Decreto 8/2026 · BOJA 3 feb 2026",
    ventanaHabitual: "Cada ayuntamiento publica bases y examen. No hay un día común.",
    fechaExamen: "La fecha sale en el BOP de cada ayuntamiento, con anuncio en BOE y BOJA. No hay un día común.",
    convocatoriaRef: "Decreto 8/2026, de 28 de enero, BOJA núm. 22, de 3 de febrero de 2026. Ley 6/2023.",
    ciclo:
      "El ciclo habitual es este: oferta de empleo del ayuntamiento, bases en el Boletín Oficial de la Provincia, anuncio en BOE y BOJA, plazo de instancias, listas provisionales y definitivas, y fecha de examen. El Decreto 8/2026 también permite la convocatoria unificada de la Junta.",
    fases: [
      {
        nombre: "Norma de ingreso",
        detalle: "Decreto 8/2026, BOJA del 3 de febrero de 2026. Temario de 45 temas en el anexo III.",
        estado: "hecho",
      },
      {
        nombre: "Oferta y bases municipales",
        detalle: "Cada ayuntamiento aprueba sus bases y las publica en el BOP. Mira el municipio al que te presentas.",
        estado: "ahora",
      },
      {
        nombre: "Anuncio en BOE y BOJA",
        detalle: "El anuncio recoge plazas, municipio, plazo y el BOP de las bases. La convocatoria surte efecto al día siguiente del anuncio en el BOE.",
        estado: "pendiente",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "Se publican en el BOP del municipio. Hay plazo de subsanación.",
        estado: "pendiente",
      },
      {
        nombre: "Fecha de examen",
        detalle: "Sale en el BOP de tu ayuntamiento. No uses la fecha de otro municipio.",
        estado: "pendiente",
      },
    ],
    oficiales: [
      { href: "https://www.juntadeandalucia.es/boja/2026/22/1.html", texto: "Decreto 8/2026 en el BOJA" },
      { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2023-17647", texto: "Ley 6/2023 en el BOE" },
      { href: "https://www.juntadeandalucia.es/boja/2026/237/37.html", texto: "Convenio tipo de convocatoria, BOJA" },
    ],
    fuentes: [
      "Decreto 8/2026, de 28 de enero, BOJA núm. 22, artículos 2, 4 y prueba de conocimientos.",
      "Ley 6/2023, de 7 de julio, de Policías Locales de Andalucía, BOE-A-2023-17647.",
      "Orden de 2 de diciembre de 2026, BOJA, convenio tipo para procedimientos selectivos.",
    ],
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    plan: RUTA_PLAN["policia-local-andalucia"],
    guias: [
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local" },
      { href: "/guias/sueldo-policia-local-andalucia", texto: "Sueldo de Policía Local" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local" },
      { href: "/guias/guardia-civil-vs-policia-local", texto: "Guardia Civil o Policía Local" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    faq: [
      {
        q: "¿Cuándo es el examen de Policía Local en Andalucía?",
        a: "No hay una fecha única. Cada ayuntamiento publica su convocatoria en el BOP, con anuncio en el BOE y el BOJA. Mira el municipio al que te presentas.",
      },
      {
        q: "¿Cuál es la nota de corte?",
        a: "El Decreto pide un mínimo de 5 sobre 10 en el cuestionario y otro 5 en el caso práctico. Después, cada convocatoria cubre sus plazas con las mejores notas. El corte de Sevilla no vale para otro pueblo.",
      },
      {
        q: "¿Cuántas plazas hay?",
        a: "No hay un número único para toda Andalucía. Lo fija la oferta y la convocatoria de cada ayuntamiento, o la convocatoria unificada si la Junta la pone en marcha.",
      },
      {
        q: "¿Cómo penalizan los errores?",
        a: "El Decreto 8/2026 dice que el cuestionario penaliza los errores. No fija la fracción. La pone cada convocatoria. Con cuatro opciones, lo habitual es restar un tercio. El blanco no resta.",
      },
      {
        q: "¿Dónde consulto las bases oficiales?",
        a: "En el Boletín Oficial de la Provincia de tu ayuntamiento. El anuncio sale también en el BOE y en el BOJA. El temario común está en el anexo III del Decreto 8/2026.",
      },
    ],
  },
  {
    oposicion: "correos",
    slug: "correos",
    ruta: "/convocatorias/correos",
    titulo: "Convocatoria Correos laboral fijo",
    descripcion:
      "Convocatoria de Correos: a 26 de diciembre de 2026 no hay bases nuevas. La referencia es el proceso de 2022 y el examen de mayo de 2023.",
    keywords: [
      "convocatoria correos",
      "oposiciones correos 2026",
      "examen correos fecha",
      "plazas correos personal laboral",
    ],
    h1: "Convocatoria y examen de",
    h1Acento: "Correos",
    entradilla:
      "Correos publica el ingreso en su portal de empleo, no como oposición del BOE. A 26 de diciembre de 2026 no hay bases nuevas ni fecha de examen.",
    nombreMiga: "Correos",
    nombreCorto: "Correos",
    grupo: "Laboral",
    grupoFiltro: "Laboral",
    ambito: "Sociedad estatal",
    sistema: "Concurso-oposición, personal laboral fijo, Grupo IV",
    organismo: "Sociedad Estatal Correos y Telégrafos, S.A., S.M.E.",
    tipoExamen: "Test de 100 preguntas: 90 de temario y 10 psicotécnicas, 110 minutos",
    penalizacion: "En la última convocatoria el error no restaba. El blanco no suma.",
    comoCorte:
      "En la convocatoria de 2022 hacía falta 55 aciertos en Reparto y Agente de Clasificación, y 60 en Atención al Cliente. Cada acierto valía 0,60, hasta 60 puntos. Después se sumaban hasta 40 puntos de méritos. La convocatoria nueva puede cambiar el corte: no copies esas cifras como si fueran las de 2027.",
    comoCorteCorto: "Referencia 2022: 55 o 60 aciertos, según la prueba.",
    estado: "No hay convocatoria nueva publicada. La referencia es el proceso de 7.757 puestos de 2022.",
    estadoCorto: "Sin bases nuevas publicadas",
    plazas: "No hay cifra oficial de una convocatoria nueva. La de 2022 ofertó 7.757 puestos de personal laboral fijo.",
    plazasCorto: "Sin plazas nuevas publicadas",
    boeCorto: "Portal de empleo de Correos",
    ventanaHabitual: "Correos publica bases y examen en su portal. No hay un día fijo en el BOE.",
    fechaExamen: "La fecha la publica Correos. El último examen de ingreso fue el 7 de mayo de 2023.",
    convocatoriaRef: "Bases de 27 de mayo de 2022 y primer desarrollo de 14 de octubre de 2022.",
    ciclo:
      "El ciclo de la última convocatoria fue: bases generales, primer desarrollo con el temario, segundo desarrollo con plazas y plazo, listas, examen y fase de méritos. La convocatoria nueva seguirá el portal de empleo de Correos.",
    fases: [
      {
        nombre: "Acuerdo de empleo",
        detalle: "El Acuerdo Marco 2025-2028 prevé procesos de ingreso por concurso-oposición. No fija plazas ni fecha.",
        estado: "hecho",
      },
      {
        nombre: "Bases de la convocatoria",
        detalle: "Correos tiene que publicar bases, temario y plazo en su portal de empleo.",
        estado: "ahora",
      },
      {
        nombre: "Plazo de solicitudes",
        detalle: "Cuando salgan las bases, el plazo y la forma de inscripción vendrán en ese documento.",
        estado: "pendiente",
      },
      {
        nombre: "Listas de admitidos",
        detalle: "Se publican en el portal de Correos. Habrá plazo para corregir datos.",
        estado: "pendiente",
      },
      {
        nombre: "Fecha de examen",
        detalle: "La fija Correos. No uses la fecha de 2023 como si fuera la próxima.",
        estado: "pendiente",
      },
    ],
    oficiales: [
      { href: "https://www.correos.com/personas-y-talento/", texto: "Personas y talento de Correos" },
      { href: "https://www.correos.com/wp-content/uploads/2022/10/Publicacion-Primer-Desarrollo-Bases-Ingreso-141022.pdf", texto: "Primer desarrollo de bases de 2022" },
      { href: "https://www.boe.es/buscar/act.php?id=BOE-A-2010-20139", texto: "Ley 43/2010 en el BOE" },
    ],
    fuentes: [
      "Primer desarrollo de bases de Correos, 14 de octubre de 2022.",
      "Portal de empleo y página Personas y talento de Correos, revisados el 26 de diciembre de 2026.",
      "Ley 43/2010, disposición adicional primera.",
    ],
    landing: LANDING_OPOSICION.correos,
    plan: RUTA_PLAN.correos,
    guias: [
      { href: "/guias/como-preparar-correos", texto: "Cómo preparar Correos" },
      { href: "/guias/temario-examen-correos", texto: "Temario y examen de Correos" },
      { href: "/guias/baremo-meritos-correos", texto: "Baremo de méritos de Correos" },
    ],
    faq: [
      {
        q: "¿Hay convocatoria de Correos abierta?",
        a: "A 26 de diciembre de 2026, no. No hay bases nuevas, ni plazas oficiales, ni fecha de examen. Las campañas temporales no son el ingreso fijo.",
      },
      {
        q: "¿Dónde se publica?",
        a: "En el portal de empleo de Correos y en administracion.gob.es. No esperes una oposición del BOE como las de la AGE.",
      },
      {
        q: "¿Cuál fue el corte la última vez?",
        a: "55 aciertos en Reparto y Agente, y 60 en Atención al Cliente. El error no restaba. La convocatoria nueva puede cambiarlo.",
      },
      {
        q: "¿Cuántas plazas habrá?",
        a: "No hay cifra oficial. La convocatoria de 2022 ofertó 7.757 puestos. No uses estimaciones de academias como dato.",
      },
      {
        q: "¿Puedo practicar el temario ya?",
        a: "Sí. En la landing de Correos eliges un tema y haces hasta tres test de diez, con la explicación, sin registrarte.",
      },
    ],
  },
];

export const SLUGS_CONVOCATORIA = FICHAS_CONVOCATORIA.map((f) => f.slug);

export function fichaConvocatoriaPorSlug(slug: string): FichaConvocatoria | null {
  return FICHAS_CONVOCATORIA.find((f) => f.slug === slug) ?? null;
}

export function fichaConvocatoriaPorOposicion(oposicion: string): FichaConvocatoria | null {
  return FICHAS_CONVOCATORIA.find((f) => f.oposicion === oposicion) ?? null;
}

export function rutaConvocatoriaDeOposicion(oposicion: string): string | null {
  return fichaConvocatoriaPorOposicion(oposicion)?.ruta ?? null;
}

/** Acepta el slug interno (`aux-age`) o el slug limpio (`auxiliar-administrativo`). */
export function oposicionDesdeQueryConvocatoria(valor: unknown): SlugLanding | null {
  if (typeof valor !== "string") return null;
  const slug = valor.trim();
  const porOposicion = FICHAS_CONVOCATORIA.find((f) => f.oposicion === slug);
  if (porOposicion) return porOposicion.oposicion;
  const porSlug = FICHAS_CONVOCATORIA.find((f) => f.slug === slug);
  return porSlug?.oposicion ?? null;
}
