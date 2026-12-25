import { examenEstimado } from "@/lib/examen";
import { LANDING_OPOSICION } from "@/lib/sitio";
import type { GuiaSeo } from "./guias";

function nota(slug: string) {
  return examenEstimado(slug)?.nota ?? "La fecha oficial la publica el BOE.";
}

/** Sueldo y requisitos de Administrativo, Agente de Hacienda, Tramitación y Auxilio. */
export const GUIAS_CUERPOS: GuiaSeo[] = [
  {
    slug: "sueldo-administrativo-estado",
    ruta: "/guias/sueldo-administrativo-estado",
    titulo: "Sueldo Administrativo Estado",
    descripcion:
      "Sueldo de Administrativo del Estado (C1): sueldo base, niveles 15 a 22, pagas extras y trienios. El específico depende del puesto.",
    keywords: [
      "sueldo administrativo del estado",
      "nómina administrativo age c1",
      "complemento destino administrativo",
      "retribuciones administrativo c1",
    ],
    h1: "Sueldo de Administrativo del Estado (C1)",
    entradilla:
      "El Administrativo es subgrupo C1. El sueldo base y los trienios salen de las tablas oficiales. El nivel de destino y el complemento específico los marca el puesto que elijas.",
    oposicion: "admin-age",
    landing: LANDING_OPOSICION["admin-age"],
    nombreLanding: "Administrativo del Estado",
    grupo: "Administrativo del Estado",
    examen: [
      { n: "C1", l: "subgrupo del cuerpo" },
      { n: "15-22", l: "niveles de destino habituales" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo C1 y trienios. Los fija cada año la normativa presupuestaria. Son iguales para todo el subgrupo C1 de la AGE.",
        temas: "TREBEP arts. 22 y 23",
      },
      {
        titulo: "Complemento de destino",
        texto: "Cada puesto tiene un nivel. En el Administrativo de la AGE es habitual ver niveles 15 a 22. El nivel es del puesto, no tuyo.",
        temas: "Tablas SEPG · relación de puestos",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga la dificultad, la responsabilidad o la dedicación del puesto. Cambia de un ministerio a otro. No hay una cifra única del cuerpo.",
        temas: "TREBEP art. 24 · relación de puestos",
      },
      {
        titulo: "Pagas extras y trienios",
        texto: "Hay dos pagas extras, en junio y diciembre. Cada trienio suma una cantidad C1 cada tres años de servicio.",
        temas: "TREBEP arts. 22.4 y 23.b",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Cuantías básicas C1 en 2026",
        columnas: ["Concepto", "Importe oficial"],
        filas: [
          ["Sueldo anual (12 pagas)", "10.807,56 €"],
          ["Sueldo de cada paga extra", "778,42 €"],
          ["Un trienio al año (12 pagas)", "395,52 €"],
          ["Trienio en cada paga extra", "28,45 €"],
        ],
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). No incluye destino ni complemento específico.",
      },
      {
        titulo: "Complemento de destino C1 (2026)",
        columnas: ["Nivel", "Anual (12 pagas)", "Al mes"],
        filas: [
          ["15", "4.915,08 €", "409,59 €"],
          ["16", "5.252,76 €", "437,73 €"],
          ["17", "5.589,00 €", "465,75 €"],
          ["18", "5.926,32 €", "493,86 €"],
          ["19", "6.263,28 €", "521,94 €"],
          ["20", "6.600,12 €", "550,01 €"],
          ["21", "7.105,32 €", "592,11 €"],
          ["22", "7.652,76 €", "637,73 €"],
        ],
        nota: "Importes anuales de 12 mensualidades según SEPG 2026. El destino también se cobra en las dos pagas extras. El nivel concreto lo trae el puesto ofertado.",
      },
    ],
    tests: [{ oposicion: "admin-age", numero: 23, texto: "Tema 23 · Personal al servicio de las AA. PP." }],
    faq: [
      {
        q: "¿Cuánto cobra un Administrativo del Estado al mes?",
        a: "Suma el sueldo C1, el destino del puesto y el complemento específico. El específico no es único: lo fija la relación de puestos. Por eso no publicamos un neto inventado.",
      },
      {
        q: "¿Qué nivel de destino tiene el Administrativo?",
        a: "El nivel es del puesto. En la AGE es habitual el intervalo 15 a 22 para este cuerpo. Lo ves en la relación de puestos cuando eliges destino.",
      },
      {
        q: "¿El complemento específico es igual en todos los destinos?",
        a: "No. Retribuye las condiciones de cada puesto. Dos plazas del mismo cuerpo pueden tener específicos distintos.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("admin-age"),
      },
      {
        q: "¿Puedo practicar el examen ya?",
        a: "Sí. Abre un test del Administrativo y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo del Estado" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
      "La relación de puestos de trabajo de cada destino fija nivel y complemento específico.",
    ],
  },
  {
    slug: "requisitos-administrativo-estado",
    ruta: "/guias/requisitos-administrativo-estado",
    titulo: "Requisitos Administrativo AGE",
    descripcion:
      "Requisitos del Administrativo del Estado (C1): nacionalidad, 16 años, Bachiller o Técnico y examen único con cuestionario y supuesto.",
    keywords: [
      "requisitos administrativo del estado",
      "titulación administrativo age c1",
      "edad administrativo del estado",
      "examen administrativo requisitos",
    ],
    h1: "Requisitos del Administrativo del Estado (C1)",
    entradilla:
      "La convocatoria AGE pide Bachiller o Técnico, 16 años y los requisitos generales de empleo público. El examen es único: cuestionario de 70 preguntas y supuesto de 20.",
    oposicion: "admin-age",
    landing: LANDING_OPOSICION["admin-age"],
    nombreLanding: "Administrativo del Estado",
    grupo: "Administrativo del Estado",
    examen: [
      { n: "16", l: "años cumplidos, mínimo" },
      { n: "Bach.", l: "Bachiller o Técnico" },
      { n: "C1", l: "subgrupo del cuerpo" },
      { n: "100 min", l: "ejercicio único" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad",
        texto: "Nacionalidad española. También pueden participar, con las condiciones del TREBEP, nacionales de la UE y determinados familiares.",
        temas: "BOE-A-2025-26262, base 3.2",
      },
      {
        titulo: "Edad y capacidad",
        texto: "Dieciséis años cumplidos y no superar la edad máxima de jubilación forzosa, 65 años en esas bases. Capacidad funcional para las tareas.",
        temas: "Bases 3.3 y 3.4",
      },
      {
        titulo: "Titulación",
        texto: "Bachiller o Técnico, equivalencias de la Orden EDU/1603/2009, o un título superior. El C1 no se cubre solo con la ESO.",
        temas: "Anexo III · titulación C1",
      },
      {
        titulo: "Habilitación",
        texto: "No haber sido separado del servicio ni estar inhabilitado. No pertenecer ya al mismo cuerpo.",
        temas: "Base 3.5",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "El examen: un ejercicio único",
        columnas: ["Parte", "Qué entra"],
        filas: [
          ["Primera parte", "Hasta 70 preguntas: 40 de los bloques I a V y 30 de ofimática. Hay que aprobarla."],
          ["Segunda parte", "Un supuesto práctico a elegir entre dos, de 20 preguntas, sobre los bloques II a V."],
          ["Tiempo", "100 minutos para las dos partes, juntas."],
          ["Penalización", "Cada error resta un tercio. El blanco no resta."],
        ],
        nota: "Fuente: BOE-A-2025-26262, anexo III. Cada parte se califica de 0 a 50 y pide un mínimo de 25. La nota de corte de cada OEP la fija el tribunal con las plazas de esa convocatoria.",
      },
    ],
    tests: [{ oposicion: "admin-age", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Administrativo?",
        a: "Sí. El Administrativo es C1: se pide Bachiller o Técnico, o un título superior. El Auxiliar es C2 y pide ESO.",
      },
      {
        q: "¿Puedo presentarme con 16 años?",
        a: "Sí, si tienes 16 cumplidos al cierre del plazo de solicitudes y no superas la edad máxima de jubilación forzosa que marcan las bases.",
      },
      {
        q: "¿El examen es tipo test?",
        a: "Sí. Un ejercicio único con dos partes eliminatorias: cuestionario de 70 preguntas y supuesto de 20. Todo en 100 minutos.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("admin-age"),
      },
      {
        q: "¿Puedo probar el test ahora?",
        a: "Sí. En la landing del Administrativo eliges un tema y haces hasta tres tandas de diez, con la explicación y el artículo.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/sueldo-administrativo-estado", texto: "Sueldo de Administrativo del Estado" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Resolución de 18 de diciembre de 2025, BOE-A-2025-26262, bases comunes 3 y anexo III.",
      "TREBEP, arts. 56 y 76 (requisitos y titulación C1).",
    ],
  },
  {
    slug: "sueldo-agente-hacienda",
    ruta: "/guias/sueldo-agente-hacienda",
    titulo: "Sueldo Agente de Hacienda",
    descripcion:
      "Sueldo de Agente de Hacienda (C1): sueldo base, destino, específico y productividad AEAT. Sin una cifra neta inventada del puesto.",
    keywords: [
      "sueldo agente de hacienda",
      "nómina agente hacienda pública",
      "productividad aeat agente",
      "retribuciones agente hacienda c1",
    ],
    h1: "Sueldo de Agente de la Hacienda Pública (C1)",
    entradilla:
      "El Agente es subgrupo C1. El sueldo base y los trienios son los del C1. El destino, el específico y la productividad de la AEAT dependen del puesto y no tienen una cifra única.",
    oposicion: "agente-aeat",
    landing: LANDING_OPOSICION["agente-aeat"],
    nombreLanding: "Agente de Hacienda",
    grupo: "Agente de Hacienda",
    examen: [
      { n: "C1", l: "subgrupo del cuerpo" },
      { n: "AEAT", l: "destino en la Agencia Tributaria" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo C1 y trienios. Son los mismos que los de cualquier C1 de la AGE. Los fija cada año la normativa presupuestaria.",
        temas: "TREBEP arts. 22 y 23 · tablas SEPG 2026",
      },
      {
        titulo: "Complemento de destino",
        texto: "Cada puesto de Agente tiene un nivel. El nivel lo trae la relación de puestos de la AEAT, no una tabla única del cuerpo.",
        temas: "Tablas SEPG · relación de puestos AEAT",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga las condiciones del puesto en la Agencia. Cambia según el destino y las funciones. No publicamos un específico fijo de entrada.",
        temas: "TREBEP art. 24 · catálogo de puestos",
      },
      {
        titulo: "Productividad de la AEAT",
        texto: "La Agencia reparte un complemento de productividad con reglas propias. No hay una cuantía fija publicada para todos los agentes.",
        temas: "Instrucciones de productividad AEAT",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Cuantías básicas C1 en 2026",
        columnas: ["Concepto", "Importe oficial"],
        filas: [
          ["Sueldo anual (12 pagas)", "10.807,56 €"],
          ["Sueldo de cada paga extra", "778,42 €"],
          ["Un trienio al año (12 pagas)", "395,52 €"],
          ["Trienio en cada paga extra", "28,45 €"],
        ],
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). El Agente pertenece al Cuerpo General Administrativo, especialidad Agentes de la Hacienda Pública. No incluye destino, específico ni productividad.",
      },
      {
        titulo: "Qué cambia con el puesto",
        columnas: ["Concepto", "De qué depende"],
        filas: [
          ["Complemento de destino", "Del nivel del puesto en la relación de puestos de la AEAT."],
          ["Complemento específico", "Del puesto: dificultad, responsabilidad, dedicación o incompatibilidad."],
          ["Productividad", "De las reglas de la Agencia y del desempeño. No hay una cifra única."],
          ["Pagas extras", "Dos al año. Incluyen sueldo, trienios y, en su caso, destino y específico."],
        ],
        nota: "Estas cuantías no salen como un neto único en el BOE. Míralas en el catálogo de puestos o en el nombramiento. No uses una nómina ajena como si fuera la tuya.",
      },
    ],
    tests: [{ oposicion: "agente-aeat", numero: 13, texto: "Tema 13 · Derecho tributario" }],
    faq: [
      {
        q: "¿Cuánto cobra un Agente de Hacienda al mes?",
        a: "No hay una cifra única. Suma el sueldo C1, el destino del puesto, el específico y la productividad que te corresponda. El específico y la productividad no son iguales en todos los destinos.",
      },
      {
        q: "¿El Agente cobra el sueldo C1 de la AGE?",
        a: "Sí. El sueldo base y los trienios son los del subgrupo C1. Lo que cambia respecto a otros C1 es el puesto en la AEAT: destino, específico y productividad.",
      },
      {
        q: "¿La productividad de la AEAT es fija?",
        a: "No. La Agencia la reparte con instrucciones propias. No hay una tabla pública con un importe igual para todos los agentes.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("agente-aeat"),
      },
      {
        q: "¿Puedo practicar el examen mientras miro el sueldo?",
        a: "Sí. Abre un test de Agente de Hacienda y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" },
      { href: "/guias/requisitos-agente-hacienda", texto: "Requisitos de Agente de Hacienda" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
      "Resolución de 22 de diciembre de 2025, BOE-A-2025-27056 (cuerpo y especialidad).",
      "Sede de la AEAT, información sobre el complemento de productividad.",
    ],
  },
  {
    slug: "requisitos-agente-hacienda",
    ruta: "/guias/requisitos-agente-hacienda",
    titulo: "Requisitos Agente Hacienda",
    descripcion:
      "Requisitos de Agente de Hacienda (C1): nacionalidad española, 16 años, Bachiller o Técnico y dos ejercicios del proceso selectivo.",
    keywords: [
      "requisitos agente de hacienda",
      "titulación agente hacienda pública",
      "examen agente aeat dos ejercicios",
      "nacionalidad agente de hacienda",
    ],
    h1: "Requisitos de Agente de la Hacienda Pública (C1)",
    entradilla:
      "La convocatoria pide nacionalidad española, 16 años y Bachiller o Técnico. El proceso tiene dos ejercicios: un cuestionario de 80 preguntas y supuestos prácticos.",
    oposicion: "agente-aeat",
    landing: LANDING_OPOSICION["agente-aeat"],
    nombreLanding: "Agente de Hacienda",
    grupo: "Agente de Hacienda",
    examen: [
      { n: "16", l: "años cumplidos, mínimo" },
      { n: "Bach.", l: "Bachiller o Técnico" },
      { n: "C1", l: "subgrupo del cuerpo" },
      { n: "2", l: "ejercicios eliminatorios" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad",
        texto: "Nacionalidad española, de acuerdo con el Real Decreto 543/2001. Esta convocatoria no abre el acceso a otras nacionalidades.",
        temas: "BOE-A-2025-27056, base 3.2",
      },
      {
        titulo: "Edad y capacidad",
        texto: "Dieciséis años cumplidos y no superar la edad máxima de jubilación forzosa. Capacidad funcional para las tareas.",
        temas: "Bases 3.3 y 3.4",
      },
      {
        titulo: "Titulación",
        texto: "Bachiller o Técnico, o estar en condiciones de obtenerlo. Equivalencias de la Orden EDU/1603/2009. Título superior también vale.",
        temas: "Base 3.7",
      },
      {
        titulo: "Habilitación",
        texto: "No haber sido separado del servicio ni estar inhabilitado. No pertenecer ya al mismo cuerpo o especialidad.",
        temas: "Base 3.5",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Los dos ejercicios del proceso",
        columnas: ["Ejercicio", "Qué piden", "Tiempo", "Nota"],
        filas: [
          ["Primero", "80 preguntas test de todo el programa", "90 min", "0 a 10 · mínimo 5"],
          ["Segundo", "Diez supuestos prácticos de materias específicas", "150 min", "0 a 30 · mínimo 15"],
        ],
        nota: "Fuente: BOE-A-2025-27056. En el primer ejercicio cada error resta un cuarto. El blanco no resta. El segundo ejercicio no se practica aquí con test.",
      },
    ],
    tests: [{ oposicion: "agente-aeat", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Agente de Hacienda?",
        a: "Sí. Es grupo C1: Bachiller o Técnico, o un título superior. Las equivalencias las marca Educación.",
      },
      {
        q: "¿Puedo presentarme sin nacionalidad española?",
        a: "En esta convocatoria, no. La base 3.2 pide nacionalidad española, de acuerdo con el Real Decreto 543/2001.",
      },
      {
        q: "¿Cómo es el examen?",
        a: "Dos ejercicios. El primero: 80 preguntas, 90 minutos y nota de 0 a 10. El segundo: diez supuestos prácticos. Los dos son eliminatorios.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("agente-aeat"),
      },
      {
        q: "¿Puedo probar el test ahora?",
        a: "Sí. En la landing de Agente de Hacienda eliges un tema y haces hasta tres tandas de diez, con la explicación y el artículo.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-agente-hacienda", texto: "Cómo preparar Agente de Hacienda" },
      { href: "/guias/sueldo-agente-hacienda", texto: "Sueldo de Agente de Hacienda" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Resolución de 22 de diciembre de 2025, BOE-A-2025-27056, bases 3 y ejercicios.",
      "TREBEP, arts. 56 y 76.",
      "Real Decreto 543/2001, acceso de nacionales de otros Estados.",
    ],
  },
  {
    slug: "sueldo-tramitacion-procesal",
    ruta: "/guias/sueldo-tramitacion-procesal",
    titulo: "Sueldo Tramitación Procesal",
    descripcion:
      "Sueldo de Tramitación Procesal (C1): sueldo de Justicia, complemento general del puesto y específico según el ámbito. Sin neto único.",
    keywords: [
      "sueldo tramitación procesal",
      "nómina tramitación procesal justicia",
      "complemento general puesto tramitación",
      "retribuciones tramitación c1",
    ],
    h1: "Sueldo de Tramitación Procesal (C1)",
    entradilla:
      "Tramitación es C1 de Justicia. El sueldo del cuerpo y el complemento general del puesto salen de las tablas oficiales. El específico y las guardias dependen del ámbito y del destino.",
    oposicion: "tramitacion-procesal",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    nombreLanding: "Tramitación Procesal",
    grupo: "Tramitación Procesal",
    examen: [
      { n: "C1", l: "cuerpo de Justicia" },
      { n: "7", l: "tipos de complemento general" },
      { n: "12", l: "mensualidades del sueldo anual" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Sueldo del cuerpo",
        texto: "Justicia tiene sueldo propio de cuerpo, distinto del C1 general de la AGE. La cuantía 2026 la publica la SEPG.",
        temas: "Ley 31/2022 art. 28 · cuantías SEPG 2026",
      },
      {
        titulo: "Complemento general del puesto",
        texto: "Depende del tipo y subtipo del puesto (I-A a IV-C). Lo clasifica el Real Decreto 1033/2007. No es un nivel de destino de la AGE.",
        temas: "RD 1033/2007 · tablas SEPG 2026",
      },
      {
        titulo: "Complemento específico",
        texto: "Lo fija el ámbito: Ministerio o comunidad con Justicia transferida. No hay una cifra única para toda España.",
        temas: "Ámbito territorial · relación de puestos",
      },
      {
        titulo: "Guardias y trienios",
        texto: "Si el puesto tiene guardias, se retribuyen aparte. Cada trienio C1 suma una cantidad oficial cada tres años.",
        temas: "TREBEP art. 23 · normativa de guardias",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Sueldo de Tramitación en 2026",
        columnas: ["Concepto", "Importe oficial"],
        filas: [
          ["Sueldo anual (12 pagas)", "13.677,00 €"],
          ["Sueldo al mes", "1.139,75 €"],
          ["Un trienio al año (14 pagas)", "452,42 €"],
        ],
        nota: "Fuente: cuantías SEPG 2026 (RD-ley 14/2025), art. 28.Tres de la Ley 31/2022. El sueldo al mes es el anual entre 12. No incluye complemento general, específico ni guardias.",
      },
      {
        titulo: "Complemento general de puesto (2026)",
        columnas: ["Tipo", "Anual (12 pagas)", "Al mes"],
        filas: [
          ["I A", "4.324,44 €", "360,37 €"],
          ["I B", "5.293,68 €", "441,14 €"],
          ["II A", "3.929,76 €", "327,48 €"],
          ["II B", "4.899,12 €", "408,26 €"],
          ["III A", "3.732,36 €", "311,03 €"],
          ["III B", "4.701,48 €", "391,79 €"],
          ["IV C", "3.535,32 €", "294,61 €"],
        ],
        nota: "Cuantías de 12 mensualidades para Tramitación Procesal. El tipo lo marca el puesto y la localidad. El específico, las guardias y los complementos autonómicos no entran en esta tabla.",
      },
    ],
    tests: [{ oposicion: "tramitacion-procesal", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Cuánto cobra un tramitador al mes?",
        a: "Suma el sueldo del cuerpo, el complemento general del puesto y el específico del ámbito. Si hay guardias, se añaden. Por eso no publicamos un neto único.",
      },
      {
        q: "¿El sueldo es el mismo C1 de la AGE?",
        a: "No. Los cuerpos de Justicia tienen sueldo propio. En 2026 el de Tramitación es 13.677,00 € anuales en 12 pagas, según las cuantías de la SEPG.",
      },
      {
        q: "¿Cambia el sueldo si el destino es una comunidad transferida?",
        a: "El sueldo del cuerpo es estatal. El específico y otros complementos pueden cambiar según pague el Ministerio o la comunidad. Mira las tablas de ese ámbito.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("tramitacion-procesal"),
      },
      {
        q: "¿Puedo practicar el examen ya?",
        a: "Sí. Abre un test de Tramitación Procesal y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Cuantías retributivas SEPG 2026 (RD-ley 14/2025), sueldos y complemento general de Justicia.",
      "Ley 31/2022, art. 28, actualizada por las normas presupuestarias posteriores.",
      "Real Decreto 1033/2007, tipos y subtipos de puesto.",
      "TREBEP, arts. 22 a 24, en lo que resulte de aplicación.",
    ],
  },
  {
    slug: "requisitos-tramitacion-procesal",
    ruta: "/guias/requisitos-tramitacion-procesal",
    titulo: "Requisitos Tramitación",
    descripcion:
      "Requisitos de Tramitación Procesal (C1): nacionalidad española, 16 años, Bachillerato y los tres ejercicios del proceso selectivo.",
    keywords: [
      "requisitos tramitación procesal",
      "titulación tramitación procesal",
      "examen tramitación procesal ejercicios",
      "nacionalidad tramitación procesal",
    ],
    h1: "Requisitos de Tramitación Procesal (C1)",
    entradilla:
      "La convocatoria pide nacionalidad española, 16 años y Bachillerato o equivalente. El proceso tiene tres ejercicios: test, caso práctico y ofimática.",
    oposicion: "tramitacion-procesal",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    nombreLanding: "Tramitación Procesal",
    grupo: "Tramitación Procesal",
    examen: [
      { n: "16", l: "años cumplidos, mínimo" },
      { n: "Bach.", l: "Bachillerato o equivalente" },
      { n: "C1", l: "cuerpo de Justicia" },
      { n: "3", l: "ejercicios eliminatorios" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad",
        texto: "Nacionalidad española. A diferencia de muchas oposiciones AGE, esta convocatoria no abre el acceso a otras nacionalidades.",
        temas: "BOE-A-2025-27053, base 4.1",
      },
      {
        titulo: "Edad y capacidad",
        texto: "Dieciséis años cumplidos y no haber alcanzado la edad legal de jubilación forzosa. Capacidad funcional para las funciones del cuerpo.",
        temas: "Bases 4.2 y 4.4",
      },
      {
        titulo: "Titulación",
        texto: "Bachillerato o equivalente, o estar en condiciones de obtenerlo. Los títulos extranjeros piden homologación o equivalencia.",
        temas: "Base 4.3.b",
      },
      {
        titulo: "Habilitación",
        texto: "Sin condena por delito doloso con pena de prisión, salvo cancelación. Sin separación ni inhabilitación. No ser ya funcionario de carrera del mismo cuerpo.",
        temas: "Base 4.5",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Los tres ejercicios del proceso",
        columnas: ["Ejercicio", "Qué piden", "Tiempo", "Nota"],
        filas: [
          ["Primero", "100 preguntas test de los temas 1 a 31", "100 min", "0 a 60 · mínimo 30"],
          ["Segundo", "10 preguntas test sobre un caso práctico", "30 min", "0 a 20 · mínimo 10"],
          ["Tercero", "20 preguntas de Windows y Microsoft 365", "40 min", "0 a 20 · mínimo 10"],
        ],
        nota: "Fuente: Orden PJC/1549/2025 (BOE-A-2025-27053), anexo IV.a. En el primer ejercicio el acierto suma 0,60 y el error resta 0,15. El caso práctico no se practica aquí con test.",
      },
    ],
    tests: [{ oposicion: "tramitacion-procesal", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachillerato para Tramitación?",
        a: "Sí. La convocatoria pide Bachillerato o equivalente. Auxilio Judicial es C2 y pide ESO.",
      },
      {
        q: "¿Puedo presentarme sin nacionalidad española?",
        a: "No. La base 4.1 pide nacionalidad española. Contrasta siempre el BOE de la convocatoria vigente.",
      },
      {
        q: "¿Cuántos ejercicios hay?",
        a: "Tres, el mismo día: cuestionario de 100 preguntas, caso práctico de 10 y ofimática de 20. Los tres son eliminatorios.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("tramitacion-procesal"),
      },
      {
        q: "¿Puedo probar el test ahora?",
        a: "Sí. En la landing de Tramitación Procesal eliges un tema y haces hasta tres tandas de diez, con la explicación y el artículo.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/sueldo-tramitacion-procesal", texto: "Sueldo de Tramitación Procesal" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Orden PJC/1549/2025, BOE-A-2025-27053, base 4 y anexo IV.a.",
      "TREBEP, requisitos generales de acceso, en lo que resulte de aplicación.",
    ],
  },
  {
    slug: "sueldo-auxilio-judicial",
    ruta: "/guias/sueldo-auxilio-judicial",
    titulo: "Sueldo Auxilio Judicial",
    descripcion:
      "Sueldo de Auxilio Judicial (C2): sueldo de Justicia, complemento general del puesto y específico según el ámbito territorial. Sin neto único.",
    keywords: [
      "sueldo auxilio judicial",
      "nómina auxilio judicial c2",
      "complemento general puesto auxilio",
      "retribuciones auxilio judicial",
    ],
    h1: "Sueldo de Auxilio Judicial (C2)",
    entradilla:
      "Auxilio Judicial es C2 de Justicia. El sueldo del cuerpo y el complemento general del puesto salen de las tablas oficiales. El específico depende del ámbito y del destino.",
    oposicion: "auxilio-judicial",
    landing: LANDING_OPOSICION["auxilio-judicial"],
    nombreLanding: "Auxilio Judicial",
    grupo: "Auxilio Judicial",
    examen: [
      { n: "C2", l: "cuerpo de Justicia" },
      { n: "7", l: "tipos de complemento general" },
      { n: "12", l: "mensualidades del sueldo anual" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Sueldo del cuerpo",
        texto: "Justicia tiene sueldo propio de cuerpo, distinto del C2 general de la AGE. La cuantía 2026 la publica la SEPG.",
        temas: "Ley 31/2022 art. 28 · cuantías SEPG 2026",
      },
      {
        titulo: "Complemento general del puesto",
        texto: "Depende del tipo y subtipo del puesto (I-A a IV-C). Lo clasifica el Real Decreto 1033/2007. No es un nivel de destino de la AGE.",
        temas: "RD 1033/2007 · tablas SEPG 2026",
      },
      {
        titulo: "Complemento específico",
        texto: "Lo fija el ámbito: Ministerio o comunidad con Justicia transferida. No hay una cifra única para toda España.",
        temas: "Ámbito territorial · relación de puestos",
      },
      {
        titulo: "Guardias y trienios",
        texto: "Si el puesto tiene guardias, se retribuyen aparte. Cada trienio C2 suma una cantidad oficial cada tres años.",
        temas: "TREBEP art. 23 · normativa de guardias",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Sueldo de Auxilio Judicial en 2026",
        columnas: ["Concepto", "Importe oficial"],
        filas: [
          ["Sueldo anual (12 pagas)", "12.405,60 €"],
          ["Sueldo al mes", "1.033,80 €"],
          ["Un trienio al año (14 pagas)", "313,68 €"],
        ],
        nota: "Fuente: cuantías SEPG 2026 (RD-ley 14/2025), art. 28.Tres de la Ley 31/2022. El sueldo al mes es el anual entre 12. No incluye complemento general, específico ni guardias.",
      },
      {
        titulo: "Complemento general de puesto (2026)",
        columnas: ["Tipo", "Anual (12 pagas)", "Al mes"],
        filas: [
          ["I A", "3.396,96 €", "283,08 €"],
          ["I B", "4.366,32 €", "363,86 €"],
          ["II A", "3.001,68 €", "250,14 €"],
          ["II B", "3.971,16 €", "330,93 €"],
          ["III A", "2.804,52 €", "233,71 €"],
          ["III B", "3.774,24 €", "314,52 €"],
          ["IV C", "2.607,36 €", "217,28 €"],
        ],
        nota: "Cuantías de 12 mensualidades para Auxilio Judicial. El tipo lo marca el puesto y la localidad. El específico, las guardias y los complementos autonómicos no entran en esta tabla.",
      },
    ],
    tests: [{ oposicion: "auxilio-judicial", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Cuánto cobra un auxilio judicial al mes?",
        a: "Suma el sueldo del cuerpo, el complemento general del puesto y el específico del ámbito. Si hay guardias, se añaden. Por eso no publicamos un neto único.",
      },
      {
        q: "¿El sueldo es el mismo C2 de la AGE?",
        a: "No. Los cuerpos de Justicia tienen sueldo propio. En 2026 el de Auxilio Judicial es 12.405,60 € anuales en 12 pagas, según las cuantías de la SEPG.",
      },
      {
        q: "¿Cambia el sueldo si el destino es una comunidad transferida?",
        a: "El sueldo del cuerpo es estatal. El específico y otros complementos pueden cambiar según pague el Ministerio o la comunidad. Mira las tablas de ese ámbito.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("auxilio-judicial"),
      },
      {
        q: "¿Puedo practicar el examen ya?",
        a: "Sí. Abre un test de Auxilio Judicial y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Cuantías retributivas SEPG 2026 (RD-ley 14/2025), sueldos y complemento general de Justicia.",
      "Ley 31/2022, art. 28, actualizada por las normas presupuestarias posteriores.",
      "Real Decreto 1033/2007, tipos y subtipos de puesto.",
      "TREBEP, arts. 22 a 24, en lo que resulte de aplicación.",
    ],
  },
  {
    slug: "requisitos-auxilio-judicial",
    ruta: "/guias/requisitos-auxilio-judicial",
    titulo: "Requisitos Auxilio Judicial",
    descripcion:
      "Requisitos de Auxilio Judicial (C2): nacionalidad española, 16 años, ESO o equivalente y dos ejercicios tipo test del proceso.",
    keywords: [
      "requisitos auxilio judicial",
      "titulación auxilio judicial c2",
      "examen auxilio judicial dos ejercicios",
      "nacionalidad auxilio judicial",
    ],
    h1: "Requisitos de Auxilio Judicial (C2)",
    entradilla:
      "La convocatoria pide nacionalidad española, 16 años y ESO o equivalente. El proceso tiene dos ejercicios tipo test: cuestionario de 100 y caso práctico de 40.",
    oposicion: "auxilio-judicial",
    landing: LANDING_OPOSICION["auxilio-judicial"],
    nombreLanding: "Auxilio Judicial",
    grupo: "Auxilio Judicial",
    examen: [
      { n: "16", l: "años cumplidos, mínimo" },
      { n: "ESO", l: "título o equivalente" },
      { n: "C2", l: "cuerpo de Justicia" },
      { n: "2", l: "ejercicios tipo test" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad",
        texto: "Nacionalidad española. A diferencia de muchas oposiciones AGE, esta convocatoria no abre el acceso a otras nacionalidades.",
        temas: "BOE-A-2025-27053, base 4.1",
      },
      {
        titulo: "Edad y capacidad",
        texto: "Dieciséis años cumplidos y no haber alcanzado la edad legal de jubilación forzosa. Capacidad funcional para las funciones del cuerpo.",
        temas: "Bases 4.2 y 4.4",
      },
      {
        titulo: "Titulación",
        texto: "Graduado en ESO o equivalente, o estar en condiciones de obtenerlo. Los títulos extranjeros piden homologación o equivalencia.",
        temas: "Base 4.3.c",
      },
      {
        titulo: "Habilitación",
        texto: "Sin condena por delito doloso con pena de prisión, salvo cancelación. Sin separación ni inhabilitación. No ser ya funcionario de carrera del mismo cuerpo.",
        temas: "Base 4.5",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Los dos ejercicios del proceso",
        columnas: ["Ejercicio", "Qué piden", "Tiempo", "Nota"],
        filas: [
          ["Primero", "100 preguntas test de los 26 temas", "100 min", "0 a 60 · mínimo 30"],
          ["Segundo", "40 preguntas sobre 2 casos de diligencia judicial", "60 min", "0 a 40 · mínimo 20"],
        ],
        nota: "Fuente: Orden PJC/1549/2025 (BOE-A-2025-27053), anexo V.a. En el primer ejercicio el acierto suma 0,60 y el error resta 0,15. El caso práctico no se practica aquí con test.",
      },
    ],
    tests: [{ oposicion: "auxilio-judicial", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Auxilio Judicial?",
        a: "No. Es grupo C2: Graduado en ESO o equivalente. Tramitación Procesal es C1 y pide Bachillerato.",
      },
      {
        q: "¿Puedo presentarme sin nacionalidad española?",
        a: "No. La base 4.1 pide nacionalidad española. Contrasta siempre el BOE de la convocatoria vigente.",
      },
      {
        q: "¿Los dos ejercicios son tipo test?",
        a: "Sí. El primero: 100 preguntas de los 26 temas. El segundo: 40 preguntas sobre dos casos de diligencia judicial. Los dos son eliminatorios.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("auxilio-judicial"),
      },
      {
        q: "¿Puedo probar el test ahora?",
        a: "Sí. En la landing de Auxilio Judicial eliges un tema y haces hasta tres tandas de diez, con la explicación y el artículo.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/sueldo-auxilio-judicial", texto: "Sueldo de Auxilio Judicial" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Orden PJC/1549/2025, BOE-A-2025-27053, base 4 y anexo V.a.",
      "TREBEP, arts. 56 y 76 (requisitos y titulación C2).",
    ],
  },
];
