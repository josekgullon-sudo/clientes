import { examenEstimado } from "@/lib/examen";
import { LANDING_OPOSICION } from "@/lib/sitio";
import type { GuiaSeo } from "./guias";


function nota(slug: string) {
  return examenEstimado(slug)?.nota ?? "La fecha oficial la publica el BOE.";
}

/** Guías nuevas: dos de preparación y el primer paquete long-tail de sueldo y requisitos. */
export const GUIAS_EXTRA: GuiaSeo[] = [
  {
    slug: "como-preparar-agente-hacienda",
    ruta: "/guias/como-preparar-agente-hacienda",
    titulo: "Cómo preparar Agente Hacienda",
    descripcion:
      "Cómo preparar Agente de la Hacienda Pública (C1): 80 preguntas, temario tributario, penalización de un cuarto y plan de estudio.",
    keywords: [
      "cómo preparar agente de hacienda",
      "estudiar agente hacienda pública",
      "temario agente aeat",
      "examen agente hacienda 80 preguntas",
    ],
    h1: "Cómo preparar Agente de la Hacienda Pública (C1)",
    entradilla:
      "El primer ejercicio son 80 preguntas en 90 minutos, con nota sobre 10. Aquí tienes el mapa de los 32 temas y cómo entrenar el test.",
    oposicion: "agente-aeat",
    landing: LANDING_OPOSICION["agente-aeat"],
    nombreLanding: "Agente de Hacienda",
    grupo: "Agente de Hacienda",
    examen: [
      { n: "80", l: "preguntas en el primer ejercicio" },
      { n: "90 min", l: "para el cuestionario" },
      { n: "32", l: "temas del programa" },
      { n: "1/4", l: "resta cada error" },
    ],
    bloques: [
      {
        titulo: "Materias comunes",
        texto: "Constitución, organización del Estado y Unión Europea. Base corta: ficha y test al día siguiente.",
        temas: "Temas 1 a 7",
      },
      {
        titulo: "Derecho administrativo",
        texto: "Acto, procedimiento, contratos y personal. Relees la Ley 39/2015 y la 40/2015, luego testas.",
        temas: "Temas 8 a 12",
      },
      {
        titulo: "Hacienda y tributos",
        texto: "LGT, IRPF, IVA, Sociedades y Aduanas. Es el bloque que más pesa. Un tema, diez preguntas, y a por el siguiente.",
        temas: "Temas 13 a 32",
      },
    ],
    errores: [
      { t: "Dejar el bloque tributario", d: "Son 20 de los 32 temas. Si solo estudias lo común, llegas corto al cuestionario de 80." },
      { t: "Ignorar la penalización", d: "Cada error resta un cuarto. Contestar a boleo baja la nota sobre 10. Si no sabes, deja en blanco." },
      { t: "Hacer test sin el artículo", d: "Marca, lee la explicación y abre la ley. El fallo que no entiendes vuelve en el examen." },
      { t: "Olvidar el segundo ejercicio", d: "Los supuestos prácticos no se practican aquí con test. Reserva horas de desarrollo desde el principio." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Temas 1 a 12: comunes y Derecho administrativo. Test de diez al acabar cada tema." },
      { t: "Semanas 4 a 8", d: "LGT y procedimientos. Mezcla preguntas de varios temas dos días por semana." },
      { t: "Semanas 9 a 12", d: "IRPF, IVA, Sociedades y Aduanas. Un simulacro de 80 preguntas cada semana." },
      { t: "Último mes", d: "Repaso de fallos y simulacros con reloj. Sin temas nuevos los últimos días." },
    ],
    tests: [
      { oposicion: "agente-aeat", numero: 1, texto: "Tema 1 · Constitución" },
      { oposicion: "agente-aeat", numero: 13, texto: "Tema 13 · Derecho tributario" },
      { oposicion: "agente-aeat", numero: 27, texto: "Tema 27 · IRPF" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Agente de Hacienda?",
        a: "El primer ejercicio es un cuestionario de 80 preguntas, 90 minutos y nota de 0 a 10. Cada error resta un cuarto. El segundo son supuestos prácticos: no se practican aquí con test.",
      },
      {
        q: "¿Qué título piden?",
        a: "Es grupo C1: Bachiller o Técnico. La convocatoria oficial lo detalla en el BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("agente-aeat"),
      },
      {
        q: "¿Puedo probar un tema ahora?",
        a: "Sí. En la landing de Agente de Hacienda eliges un tema y haces hasta tres test de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/sueldo-agente-hacienda", texto: "Sueldo de Agente de Hacienda" },
      { href: "/guias/requisitos-agente-hacienda", texto: "Requisitos de Agente de Hacienda" },
      { href: "/agente-hacienda", texto: "Test de Agente de Hacienda" },
      { href: "/plan-estudio/agente-hacienda", texto: "Plan de estudio de Agente de Hacienda" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
  },
  {
    slug: "como-preparar-tramitacion-procesal",
    ruta: "/guias/como-preparar-tramitacion-procesal",
    titulo: "Cómo preparar Tramitación",
    descripcion:
      "Cómo preparar Tramitación Procesal (C1): 100 preguntas, Derecho procesal, ofimática y un plan de estudio por bloques del temario.",
    keywords: [
      "cómo preparar tramitación procesal",
      "estudiar tramitación procesal justicia",
      "temario tramitación procesal",
      "examen tramitación procesal 100 preguntas",
    ],
    h1: "Cómo preparar Tramitación Procesal (C1)",
    entradilla:
      "El primer ejercicio son 100 preguntas en 100 minutos. Luego hay caso práctico y ofimática. Aquí ves el mapa de los 37 temas.",
    oposicion: "tramitacion-procesal",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    nombreLanding: "Tramitación Procesal",
    grupo: "Tramitación Procesal",
    examen: [
      { n: "100", l: "preguntas del primer ejercicio" },
      { n: "100 min", l: "para el test de temas 1 a 31" },
      { n: "37", l: "temas del programa" },
      { n: "1/4", l: "resta cada error" },
    ],
    bloques: [
      {
        titulo: "Organización del Estado",
        texto: "Constitución, igualdad, Gobierno y Administración. Base común: test cortos y artículo al lado.",
        temas: "Temas 1 a 5",
      },
      {
        titulo: "Administración de Justicia",
        texto: "Órganos, personal y oficina judicial. Aquí se nota si has leído la LOPJ con calma.",
        temas: "Temas 6 a 15",
      },
      {
        titulo: "Derecho procesal",
        texto: "Civil, penal, contencioso, laboral y Registro Civil. Es el bloque más largo: un orden, no saltos.",
        temas: "Temas 16 a 31",
      },
      {
        titulo: "Ofimática",
        texto: "Windows y Microsoft 365. El tercer ejercicio son 20 preguntas. Practica el gesto, no solo la teoría.",
        temas: "Temas 32 a 37",
      },
    ],
    errores: [
      { t: "Estudiar solo Constitución", d: "El grueso está en Justicia y procesal. Si te quedas en los primeros temas, el test de 100 se hace largo." },
      { t: "Dejar la ofimática", d: "El tercer ejercicio es eliminatorio en la práctica del proceso. Windows y Office se olvidan si no se tocan." },
      { t: "Ignorar la penalización", d: "Cada error resta un cuarto. En 100 preguntas, diez fallos al azar se notan." },
      { t: "Olvidar el caso práctico", d: "El segundo ejercicio no se practica aquí. Reserva horas para redactar desde el segundo mes." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Temas 1 a 15: Estado y Justicia. Test de diez al acabar cada tema." },
      { t: "Semanas 4 a 8", d: "Procesal civil y penal. Mezcla preguntas y abre la LEC o la LECrim en cada fallo." },
      { t: "Semanas 9 a 12", d: "Resto de procesal, Registro Civil y ofimática tres días por semana." },
      { t: "Último mes", d: "Simulacro de test y ofimática. El caso práctico, en papel, dos veces por semana." },
    ],
    tests: [
      { oposicion: "tramitacion-procesal", numero: 1, texto: "Tema 1 · Constitución" },
      { oposicion: "tramitacion-procesal", numero: 16, texto: "Tema 16 · Proceso civil" },
      { oposicion: "tramitacion-procesal", numero: 32, texto: "Tema 32 · Informática básica" },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Tramitación Procesal?",
        a: "El primer ejercicio son 100 preguntas de los temas 1 a 31, en 100 minutos. El error resta un cuarto. El tercero son 20 preguntas de ofimática. El caso práctico no se practica aquí.",
      },
      {
        q: "¿Qué título piden?",
        a: "Es grupo C1: Bachiller o Técnico. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("tramitacion-procesal"),
      },
      {
        q: "¿Puedo probar un tema ahora?",
        a: "Sí. En la landing de Tramitación Procesal eliges un tema y haces hasta tres test de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/sueldo-tramitacion-procesal", texto: "Sueldo de Tramitación Procesal" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/tramitacion-procesal", texto: "Test de Tramitación Procesal" },
      { href: "/auxilio-judicial", texto: "Test de Auxilio Judicial" },
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/plan-estudio/tramitacion-procesal", texto: "Plan de estudio de Tramitación Procesal" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
  },
  {
    slug: "como-preparar-auxilio-judicial",
    ruta: "/guias/como-preparar-auxilio-judicial",
    titulo: "Cómo preparar Auxilio Judicial",
    descripcion:
      "Cómo preparar Auxilio Judicial (C2): examen, 26 temas, requisitos de ESO, caso práctico y plan junto a Tramitación Procesal.",
    keywords: [
      "cómo preparar auxilio judicial",
      "estudiar auxilio judicial justicia",
      "temario auxilio judicial c2",
      "examen auxilio judicial 100 preguntas",
    ],
    h1: "Cómo preparar Auxilio Judicial (C2)",
    entradilla:
      "El primer ejercicio son 100 preguntas en 100 minutos. Luego hay un caso práctico tipo test. Aquí ves el mapa de los 26 temas.",
    oposicion: "auxilio-judicial",
    landing: LANDING_OPOSICION["auxilio-judicial"],
    nombreLanding: "Auxilio Judicial",
    grupo: "Auxilio Judicial",
    examen: [
      { n: "100", l: "preguntas del primer ejercicio" },
      { n: "100 min", l: "para el cuestionario" },
      { n: "26", l: "temas del programa" },
      { n: "1/4", l: "resta cada error" },
    ],
    bloques: [
      {
        titulo: "Organización del Estado",
        texto: "Constitución, igualdad, Gobierno, territorio y Unión Europea. Es la base común con Tramitación.",
        temas: "Temas 1 a 5",
      },
      {
        titulo: "Administración de Justicia",
        texto: "Poder Judicial, tribunales, oficina judicial y cuerpos. Aquí pesa la LOPJ y el trabajo diario del auxilio.",
        temas: "Temas 6 a 15",
      },
      {
        titulo: "Derecho procesal",
        texto: "Civil, penal, contencioso, laboral, actos, comunicaciones, Registro Civil y archivo. Un orden, no saltos.",
        temas: "Temas 16 a 26",
      },
    ],
    errores: [
      { t: "Estudiar solo Constitución", d: "El grueso está en Justicia y procesal. Si te quedas en los primeros temas, el test de 100 se hace largo." },
      { t: "Dejar el caso práctico", d: "El segundo ejercicio son 40 preguntas sobre diligencias. Reserva horas desde el segundo mes." },
      { t: "Ignorar la penalización", d: "Cada error resta un cuarto. En 100 preguntas, diez fallos al azar se notan." },
      { t: "Mezclar temarios sin mapa", d: "Si también haces Tramitación, marca qué temas coinciden y cuáles son solo de C1 u ofimática." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Temas 1 a 15: Estado y Justicia. Test de diez al acabar cada tema." },
      { t: "Semanas 4 a 8", d: "Procesal civil y penal. Mezcla preguntas y abre la LEC o la LECrim en cada fallo." },
      { t: "Semanas 9 a 12", d: "Resto de procesal, Registro Civil y archivo. Empieza casos de diligencias en papel." },
      { t: "Último mes", d: "Simulacro del cuestionario. El caso práctico, dos veces por semana, con tiempo." },
    ],
    tests: [
      { oposicion: "auxilio-judicial", numero: 1, texto: "Tema 1 · Constitución" },
      { oposicion: "auxilio-judicial", numero: 16, texto: "Tema 16 · Proceso civil" },
      { oposicion: "auxilio-judicial", numero: 23, texto: "Tema 23 · Auxilio judicial y exhortos" },
    ],
    tablas: [
      {
        titulo: "Así es el examen de Auxilio Judicial",
        columnas: ["Ejercicio", "Qué piden", "Tiempo", "Nota"],
        filas: [
          ["Primero", "100 preguntas test de los 26 temas", "100 min", "0 a 60 · mínimo 30"],
          ["Segundo", "40 preguntas sobre 2 casos de diligencia judicial", "60 min", "0 a 40 · mínimo 20"],
        ],
        nota: "Fuente: Orden PJC/1549/2025 (BOE-A-2025-27053), anexo V.a. Cada error resta un cuarto del acierto. El simulacro de la app reproduce el primer ejercicio.",
      },
      {
        titulo: "Requisitos de acceso (C2)",
        columnas: ["Requisito", "Qué exige la convocatoria"],
        filas: [
          ["Grupo", "C2 · Cuerpo de Auxilio Judicial"],
          ["Título", "Graduado en ESO o equivalente"],
          ["Edad", "16 años cumplidos y no haber llegado a la jubilación forzosa"],
          ["Nacionalidad", "Española, según la convocatoria"],
        ],
        nota: "Fuente: Orden PJC/1549/2025, base 4. Contrasta siempre el BOE vigente.",
      },
      {
        titulo: "Auxilio Judicial y Tramitación Procesal",
        columnas: ["", "Auxilio Judicial", "Tramitación Procesal"],
        filas: [
          ["Grupo", "C2 · ESO", "C1 · Bachiller o Técnico"],
          ["Temas", "26", "37"],
          ["Primer ejercicio", "100 preguntas · 100 min", "100 preguntas · 100 min"],
          ["Segundo ejercicio", "Caso práctico tipo test (40 preguntas)", "Caso práctico de 10 preguntas"],
          ["Ofimática", "No entra", "Tercer ejercicio · 20 preguntas"],
        ],
        nota: "Los temas 1 a 15 coinciden casi enteros. Si preparas las dos, estudia ese bloque una vez y separa procesal y ofimática.",
      },
    ],
    faq: [
      {
        q: "¿Cómo es el examen de Auxilio Judicial?",
        a: "El primer ejercicio son 100 preguntas de los 26 temas, en 100 minutos. El error resta un cuarto. El segundo son 40 preguntas sobre dos casos de diligencia judicial. El simulacro de aquí cubre el cuestionario.",
      },
      {
        q: "¿Qué título piden?",
        a: "Es grupo C2: Graduado en Educación Secundaria Obligatoria o equivalente. Lo concreta la convocatoria del BOE.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("auxilio-judicial"),
      },
      {
        q: "¿Puedo probar un tema ahora?",
        a: "Sí. En la landing de Auxilio Judicial eliges un tema y haces hasta tres test de diez sin registrarte.",
      },
    ],
    fuentes: ["BOE-A-2025-27053, Orden PJC/1549/2025, anexos V.a y VI.c"],
    relacionadas: [
      { href: "/guias/sueldo-auxilio-judicial", texto: "Sueldo de Auxilio Judicial" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
      { href: "/auxilio-judicial", texto: "Test de Auxilio Judicial" },
      { href: "/tramitacion-procesal", texto: "Test de Tramitación Procesal" },
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/plan-estudio/auxilio-judicial", texto: "Plan de estudio de Auxilio Judicial" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
  },
  {
    slug: "sueldo-policia-nacional",
    ruta: "/guias/sueldo-policia-nacional",
    titulo: "Sueldo Policía Nacional",
    descripcion:
      "Sueldo de Policía Nacional, Escala Básica: sueldo C1, destino, específico, pagas extras y trienios. Sin cifras inventadas del puesto.",
    keywords: [
      "sueldo policía nacional",
      "nómina policía nacional escala básica",
      "complemento específico policía",
      "retribuciones policía nacional c1",
    ],
    h1: "Sueldo de Policía Nacional (Escala Básica)",
    entradilla:
      "La Escala Básica es subgrupo C1. El sueldo base y los trienios salen de las tablas oficiales. El específico, la turnicidad y la territorialidad dependen del puesto y del destino.",
    oposicion: "policia-nacional",
    landing: LANDING_OPOSICION["policia-nacional"],
    nombreLanding: "Policía Nacional",
    grupo: "Policía Nacional",
    examen: [
      { n: "C1", l: "subgrupo de la Escala Básica" },
      { n: "17", l: "nivel mínimo de destino · Policía" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo del subgrupo C1 y trienios. Los fija la normativa presupuestaria de cada año, igual para todo el C1.",
        temas: "TREBEP arts. 22 y 23 · LO 9/2015 art. 17",
      },
      {
        titulo: "Complemento de destino",
        texto: "La categoría Policía tiene nivel mínimo 17. Si el puesto o el grado personal es superior, cobras ese nivel.",
        temas: "RD 950/2005, anexo II",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga el riesgo y la dedicación policial. Tiene componente general (por categoría) y singular (por puesto).",
        temas: "RD 950/2005, art. 4.B",
      },
      {
        titulo: "Destino y turnos",
        texto: "Turnicidad y territorialidad, cuando el puesto las tiene, cambian con la plantilla. No hay una cifra única para toda España.",
        temas: "Catálogo de puestos · varía por destino",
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
          ["Destino nivel 17 (12 pagas)", "5.589,00 €"],
        ],
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). El destino se cobra también en las pagas extras. No incluye complemento específico.",
      },
      {
        titulo: "Qué cambia con el destino",
        columnas: ["Concepto", "De qué depende"],
        filas: [
          ["Complemento específico general", "De la categoría. Lo fija la norma de retribuciones policiales."],
          ["Complemento específico singular", "Del puesto: dificultad, responsabilidad o penosidad."],
          ["Turnicidad", "Del régimen de turnos del puesto, si lo tiene asignado."],
          ["Territorialidad", "De la plantilla. Hay destinos con ella y destinos sin ella."],
        ],
        nota: "Estas cuantías no se publican como una tabla única en el BOE para cada destino. Míralas en el catálogo de puestos o en tu toma de posesión. No uses una nómina ajena como si fuera la tuya.",
      },
    ],
    tests: [{ oposicion: "policia-nacional", numero: 8, texto: "Tema 8 · Dirección General de la Policía" }],
    faq: [
      {
        q: "¿Cuánto cobra un Policía Nacional al mes?",
        a: "No hay una cifra única. Suma el sueldo C1, el destino del puesto, el específico y, si toca, turnos y territorialidad. El específico y el destino concreto salen del catálogo, no de un número fijo del cuerpo.",
      },
      {
        q: "¿La Escala Básica es C1?",
        a: "Sí. La Ley Orgánica 9/2015 clasifica la Escala Básica en el grupo C, subgrupo C1.",
      },
      {
        q: "¿El nivel de destino de Policía es siempre 17?",
        a: "El anexo II del RD 950/2005 asigna nivel 17 a la categoría Policía como mínimo. Si el puesto o el grado consolidado es superior, se aplica ese nivel.",
      },
      {
        q: "¿Puedo practicar el examen mientras miro el sueldo?",
        a: "Sí. Abre un test de Policía Nacional y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/requisitos-policia-nacional", texto: "Requisitos de Policía Nacional" },
    ],
    fuentes: [
      "Ley Orgánica 9/2015, art. 17 (Escala Básica, subgrupo C1) y art. 82 (retribuciones).",
      "Real Decreto 950/2005, arts. 4 y anexos II y III.",
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
    ],
  },
  {
    slug: "requisitos-policia-nacional",
    ruta: "/guias/requisitos-policia-nacional",
    titulo: "Requisitos Policía Nacional",
    descripcion:
      "Requisitos de Policía Nacional, Escala Básica: nacionalidad, edad, Bachiller, carnet B, idioma A2 y pruebas del proceso. BOE.",
    keywords: [
      "requisitos policía nacional",
      "requisitos policía nacional escala básica",
      "edad policía nacional",
      "carnet B policía nacional",
    ],
    h1: "Requisitos para Policía Nacional (Escala Básica)",
    entradilla:
      "Las bases de la última convocatoria (BOE-A-2026-15055) piden nacionalidad española, 18 años, Bachiller, carnet B e idioma A2. Luego vienen las pruebas eliminatorias.",
    oposicion: "policia-nacional",
    landing: LANDING_OPOSICION["policia-nacional"],
    nombreLanding: "Policía Nacional",
    grupo: "Policía Nacional",
    examen: [
      { n: "18", l: "años cumplidos, mínimo" },
      { n: "Bach.", l: "título de Bachiller o equivalente" },
      { n: "B", l: "permiso de conducción" },
      { n: "A2", l: "inglés o francés" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad y edad",
        texto: "Nacionalidad española. Dieciocho años cumplidos y no superar la edad máxima de jubilación en la Policía Nacional.",
        temas: "Base 2.1.1.a y 2.1.1.b",
      },
      {
        titulo: "Titulación y carnet",
        texto: "Bachiller o equivalente. Permiso de conducción de la clase B, sin restricción sobre el vehículo.",
        temas: "Base 2.1.1.g y 2.1.1.h",
      },
      {
        titulo: "Antecedentes y compromiso",
        texto: "Sin condena por delito doloso grave o menos grave. Compromiso de portar armas. No consumir drogas, salvo prescripción.",
        temas: "Base 2.1.1.c, e y f",
      },
      {
        titulo: "Salud e idioma",
        texto: "No estar en el cuadro médico de exclusiones (RD 326/2021). Acreditar al menos A2 de inglés o francés.",
        temas: "Base 2.1.1.d e i",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Pruebas del proceso (eliminatorias)",
        columnas: ["Prueba", "Qué es"],
        filas: [
          ["1.ª Conocimientos", "100 preguntas en 50 minutos, tres opciones. Nota de 0 a 10."],
          ["2.ª Aptitud física", "Los ejercicios del anexo II. Media mínima de 5."],
          ["3.ª Reconocimiento médico", "Cuadro de exclusiones del RD 326/2021. Apto o no apto."],
          ["3.ª Entrevista", "Idoneidad profesional y personal. Apto o no apto."],
          ["3.ª Psicotécnicos", "Hasta 60 minutos. Aptitudes para la función policial."],
        ],
        nota: "Fuente: BOE-A-2026-15055, base 6. La nota de corte de cada prueba la marca esa convocatoria y el número de plazas: no es un aprobado fijo de un año para otro.",
      },
    ],
    tests: [{ oposicion: "policia-nacional", numero: 2, texto: "Tema 2 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Policía Nacional?",
        a: "Sí. La convocatoria pide el título de Bachiller o equivalente. Las equivalencias las marca Educación.",
      },
      {
        q: "¿Hay edad máxima?",
        a: "Hay que tener 18 años cumplidos y no superar la edad máxima de jubilación en la Policía Nacional. Esa edad la fija la normativa de personal, no un rumor de academia.",
      },
      {
        q: "¿Piden carnet de conducir?",
        a: "Sí. Permiso de la clase B, sin restricción sobre el vehículo a conducir, al cierre del plazo de solicitudes.",
      },
      {
        q: "¿Puedo ver el tipo de test?",
        a: "Sí. En la landing de Policía Nacional eliges un tema y haces hasta tres test de diez. El examen real tiene tres opciones; aquí entrenas con cuatro y penalización equivalente.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/sueldo-policia-nacional", texto: "Sueldo de Policía Nacional" },
    ],
    fuentes: [
      "Resolución de 7 de julio de 2026, BOE-A-2026-15055, bases 2 y 6.",
      "Real Decreto 326/2021, cuadro médico de exclusiones.",
      "Ministerio del Interior, ficha de requisitos de la Escala Básica.",
    ],
  },
  {
    slug: "sueldo-auxiliar-administrativo",
    ruta: "/guias/sueldo-auxiliar-administrativo",
    titulo: "Sueldo Auxiliar Administrativo",
    descripcion:
      "Sueldo de Auxiliar Administrativo del Estado (C2): sueldo base, niveles 14 a 18, pagas extras y trienios. El específico depende del puesto.",
    keywords: [
      "sueldo auxiliar administrativo del estado",
      "nómina auxiliar administrativo c2",
      "complemento destino auxiliar administrativo",
      "retribuciones auxiliar age",
    ],
    h1: "Sueldo de Auxiliar Administrativo del Estado (C2)",
    entradilla:
      "El Auxiliar es subgrupo C2. El sueldo base y los trienios son oficiales y fijos. El nivel de destino y el complemento específico los marca el puesto que elijas.",
    oposicion: "aux-age",
    landing: LANDING_OPOSICION["aux-age"],
    nombreLanding: "Auxiliar Administrativo",
    grupo: "Auxiliar Administrativo",
    examen: [
      { n: "C2", l: "subgrupo del cuerpo" },
      { n: "14-18", l: "niveles de destino habituales" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo C2 y trienios. Los fija cada año la normativa presupuestaria. Son iguales para todo el subgrupo C2.",
        temas: "TREBEP arts. 22 y 23",
      },
      {
        titulo: "Complemento de destino",
        texto: "Cada puesto tiene un nivel. En el Auxiliar de la AGE es habitual ver niveles 14 a 18. El nivel es del puesto, no tuyo.",
        temas: "Tablas SEPG · relación de puestos",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga la dificultad, la responsabilidad o la dedicación del puesto. Cambia de un ministerio a otro. No hay una cifra única del cuerpo.",
        temas: "TREBEP art. 24 · relación de puestos",
      },
      {
        titulo: "Pagas extras y trienios",
        texto: "Hay dos pagas extras, en junio y diciembre. Cada trienio suma una cantidad C2 cada tres años de servicio.",
        temas: "TREBEP arts. 22.4 y 23.b",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Cuantías básicas C2 en 2026",
        columnas: ["Concepto", "Importe oficial"],
        filas: [
          ["Sueldo anual (12 pagas)", "8.994,96 €"],
          ["Sueldo de cada paga extra", "742,75 €"],
          ["Un trienio al año (12 pagas)", "269,28 €"],
          ["Trienio en cada paga extra", "22,20 €"],
        ],
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). No incluye destino ni complemento específico.",
      },
      {
        titulo: "Complemento de destino C2 (2026)",
        columnas: ["Nivel", "Anual (12 pagas)", "Al mes"],
        filas: [
          ["14", "4.578,84 €", "381,57 €"],
          ["15", "4.915,08 €", "409,59 €"],
          ["16", "5.252,76 €", "437,73 €"],
          ["17", "5.589,00 €", "465,75 €"],
          ["18", "5.926,32 €", "493,86 €"],
        ],
        nota: "Importes anuales de 12 mensualidades según SEPG 2026. El destino también se cobra en las dos pagas extras. El nivel concreto lo trae el puesto ofertado.",
      },
    ],
    tests: [{ oposicion: "aux-age", numero: 1, texto: "Tema 1 · La Constitución" }],
    faq: [
      {
        q: "¿Cuánto cobra un Auxiliar Administrativo al mes?",
        a: "Suma el sueldo C2, el destino del puesto y el complemento específico. El específico no es único: lo fija la relación de puestos. Por eso no publicamos un neto inventado.",
      },
      {
        q: "¿Qué nivel de destino tiene el Auxiliar?",
        a: "El nivel es del puesto. En la AGE es habitual el intervalo 14 a 18 para este cuerpo. Lo ves en la relación de puestos cuando eliges destino.",
      },
      {
        q: "¿El complemento específico es igual en todos los destinos?",
        a: "No. Retribuye las condiciones de cada puesto. Dos plazas del mismo cuerpo pueden tener específicos distintos.",
      },
      {
        q: "¿Puedo practicar el examen ya?",
        a: "Sí. Abre un test del Auxiliar y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar Administrativo" },
    ],
    fuentes: [
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
      "La relación de puestos de trabajo de cada destino fija nivel y complemento específico.",
    ],
  },
  {
    slug: "requisitos-auxiliar-administrativo",
    ruta: "/guias/requisitos-auxiliar-administrativo",
    titulo: "Requisitos Auxiliar AGE",
    descripcion:
      "Requisitos del Auxiliar Administrativo del Estado (C2): nacionalidad, 16 años, ESO y examen único con cuestionario y ofimática.",
    keywords: [
      "requisitos auxiliar administrativo del estado",
      "titulación auxiliar administrativo c2",
      "edad auxiliar administrativo age",
      "examen auxiliar administrativo requisitos",
    ],
    h1: "Requisitos del Auxiliar Administrativo del Estado (C2)",
    entradilla:
      "La convocatoria AGE pide ESO o equivalente, 16 años y los requisitos generales de empleo público. El examen es único: cuestionario, psicotécnicos y ofimática.",
    oposicion: "aux-age",
    landing: LANDING_OPOSICION["aux-age"],
    nombreLanding: "Auxiliar Administrativo",
    grupo: "Auxiliar Administrativo",
    examen: [
      { n: "16", l: "años cumplidos, mínimo" },
      { n: "ESO", l: "título o equivalente" },
      { n: "C2", l: "subgrupo del cuerpo" },
      { n: "90 min", l: "ejercicio único" },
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
        texto: "Graduado en Educación Secundaria, equivalencias de la Orden EDU/1603/2009, o título superior.",
        temas: "Anexo I · titulación C2",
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
          ["Primera parte", "Hasta 30 preguntas del bloque I y 30 psicotécnicas. Hay que aprobarla."],
          ["Segunda parte", "Hasta 50 preguntas de ofimática: Windows 11 y Microsoft 365."],
          ["Tiempo", "90 minutos para las dos partes, juntas."],
          ["Penalización", "Cada error resta un tercio. El blanco no resta."],
        ],
        nota: "Fuente: BOE-A-2025-26262, anexo I. La nota de corte de cada OEP la fija el tribunal con las plazas de esa convocatoria: no copies la del año anterior.",
      },
    ],
    tests: [{ oposicion: "aux-age", numero: 11, texto: "Tema 11 · Procedimiento administrativo" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Auxiliar?",
        a: "No. El Auxiliar es C2: se pide ESO o equivalente. El Administrativo es C1 y pide Bachiller o Técnico.",
      },
      {
        q: "¿Puedo presentarme con 16 años?",
        a: "Sí, si tienes 16 cumplidos al cierre del plazo de solicitudes y no superas la edad máxima de jubilación forzosa que marcan las bases.",
      },
      {
        q: "¿El examen es tipo test?",
        a: "Sí. Un ejercicio único con dos partes eliminatorias: cuestionario y psicotécnicos, luego ofimática. Todo en 90 minutos.",
      },
      {
        q: "¿Puedo probar el test ahora?",
        a: "Sí. En la landing del Auxiliar eliges un tema y haces hasta tres tandas de diez, con la explicación y el artículo.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/sueldo-auxiliar-administrativo", texto: "Sueldo de Auxiliar Administrativo" },
    ],
    fuentes: [
      "Resolución de 18 de diciembre de 2025, BOE-A-2025-26262, bases comunes 3 y anexo I.",
      "TREBEP, requisitos de acceso al empleo público.",
    ],
  },
  {
    slug: "como-preparar-guardia-civil",
    ruta: "/guias/como-preparar-guardia-civil",
    titulo: "Cómo preparar Guardia Civil",
    descripcion:
      "Cómo preparar Guardia Civil, Cabos y Guardias: conocimientos, ortografía, inglés, psicotécnicos, físicas y un plan por bloques.",
    keywords: [
      "cómo preparar guardia civil",
      "estudiar guardia civil cabos y guardias",
      "temario guardia civil",
      "examen guardia civil 100 preguntas",
    ],
    h1: "Cómo preparar Guardia Civil (Cabos y Guardias)",
    entradilla:
      "El bloque de conocimientos dura 140 minutos: ortografía, gramática, 100 preguntas e inglés. Luego psicotécnicos, físicas y entrevista.",
    oposicion: "guardia-civil",
    landing: LANDING_OPOSICION["guardia-civil"],
    nombreLanding: "Guardia Civil",
    grupo: "Guardia Civil",
    relacionadas: [
      { href: "/guias/sueldo-guardia-civil", texto: "Sueldo de Guardia Civil" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/plan-estudio/guardia-civil", texto: "Plan de estudio de Guardia Civil" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/policia-local-andalucia", texto: "También preparamos Policía Local de Andalucía" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
    ],
    examen: [
      { n: "100", l: "preguntas de conocimientos" },
      { n: "140 min", l: "para el bloque teórico-práctico" },
      { n: "25", l: "temas del programa oficial" },
      { n: "1/3", l: "resta cada error" },
    ],
    bloques: [
      {
        titulo: "Derechos e instituciones",
        texto: "Derechos humanos, igualdad, prevención de riesgos, Constitución, Unión Europea e instituciones internacionales. Empieza por la Constitución: se pregunta con artículo.",
        temas: "Temas 1 a 6",
      },
      {
        titulo: "Derecho y seguridad",
        texto: "Civil, penal, procesal penal, administrativo, datos, extranjería y seguridad pública y privada. Es el bloque más largo. Un tema, diez preguntas, y a por el siguiente.",
        temas: "Temas 7 a 13",
      },
      {
        titulo: "Cuerpo y técnica",
        texto: "Ministerios, Guardia Civil, protección civil, TIC, topografía y deontología. Cada tema tiene test con preguntas validadas.",
        temas: "Temas 14 a 19",
      },
      {
        titulo: "Específicas y lengua",
        texto: "Menores, violencia de género, armas, derecho fiscal, inglés y lengua española. Ortografía y gramática son apto o no apto: seis errores te dejan fuera.",
        temas: "Temas 20 a 25",
      },
    ],
    errores: [
      { t: "Dejar respuestas al azar", d: "En conocimientos cada error resta un tercio. Si no sabes nada, dejar en blanco suele salir mejor que disparar." },
      { t: "Olvidar ortografía y gramática", d: "No puntúan como el test, pero son eliminatorias. Seis errores en cualquiera de las dos te declaran no apto." },
      { t: "Estudiar solo test", d: "El test enseña el hueco. Luego lee la explicación y el artículo. Si no, repites el mismo fallo." },
      { t: "Aplazar lo físico", d: "Hay 2.000 metros, circuito, extensiones de brazos y 50 metros de natación. Reserva días fijos desde el principio." },
    ],
    plan: [
      { t: "Semanas 1 a 4", d: "Temas 1 a 6: derechos, Constitución y Unión Europea. Test de diez al acabar cada tema." },
      { t: "Semanas 5 a 8", d: "Temas 7 a 13: penal, procesal, extranjería y seguridad. Ortografía tres días por semana." },
      { t: "Semanas 9 a 12", d: "Temas 14 a 25 con test donde ya hay preguntas. Un simulacro de 100 cada semana." },
      { t: "Último mes", d: "Simulacros, lengua e inglés. Nada de temas nuevos la última semana. Las físicas, ya entrenadas." },
    ],
    tests: [
      { oposicion: "guardia-civil", numero: 4, texto: "Tema 4 · Constitución" },
      { oposicion: "guardia-civil", numero: 8, texto: "Tema 8 · Derecho penal" },
      { oposicion: "guardia-civil", numero: 9, texto: "Tema 9 · Procesal penal" },
      { oposicion: "guardia-civil", numero: 15, texto: "Tema 15 · Fuerzas y Cuerpos de Seguridad" },
      { oposicion: "guardia-civil", numero: 25, texto: "Tema 25 · Lengua española" },
    ],
    faq: [
      {
        q: "¿En qué se diferencia de Policía Nacional?",
        a: "Los dos cuerpos preguntan Constitución, penal y seguridad. Guardia Civil tiene 25 temas, pide el nivel de acceso a Grado Medio y no superar 40 años en el año de la convocatoria. Policía Nacional pide Bachiller y no tiene esa edad máxima de 40. Los programas no se copian.",
      },
      {
        q: "¿El examen resta por fallar?",
        a: "Sí. En conocimientos, inglés y psicotécnicos cada pregunta tiene cuatro opciones y la fórmula resta un tercio por error. El blanco no resta.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("guardia-civil"),
      },
      {
        q: "¿Puedo practicar ya con test?",
        a: "Sí. En la landing de Guardia Civil tienes los temas con preguntas validadas. Elige uno y haz hasta tres test de diez sin registrarte.",
      },
    ],
  },
  {
    slug: "sueldo-guardia-civil",
    ruta: "/guias/sueldo-guardia-civil",
    titulo: "Sueldo Guardia Civil",
    descripcion:
      "Sueldo de Guardia Civil, Cabos y Guardias: C1, destino 17, específico, turnos y residencia. Sin un neto único inventado.",
    keywords: [
      "sueldo guardia civil",
      "nómina guardia civil cabos y guardias",
      "complemento específico guardia civil",
      "retribuciones guardia civil c1",
    ],
    h1: "Sueldo de Guardia Civil (Cabos y Guardias)",
    entradilla:
      "A efectos retributivos, de Cabo Mayor a Guardia Civil eres C1. El sueldo base y el destino 17 salen de tablas oficiales. El específico singular, los turnos y la residencia dependen del puesto.",
    oposicion: "guardia-civil",
    landing: LANDING_OPOSICION["guardia-civil"],
    nombreLanding: "Guardia Civil",
    grupo: "Guardia Civil",
    examen: [
      { n: "C1", l: "subgrupo retributivo" },
      { n: "17", l: "nivel de destino · Guardia Civil" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo C1 y trienios. Los fija la normativa presupuestaria de cada año. En 2026 las tablas SEPG publican esas cuantías.",
        temas: "Ley 29/2014 art. 105 · TREBEP arts. 22 y 23",
      },
      {
        titulo: "Complemento de destino",
        texto: "El empleo Guardia Civil tiene nivel 17. Cabo y Cabo Primero, nivel 19. El nivel es del empleo, no un extra voluntario.",
        temas: "RD 950/2005, anexo II",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga el riesgo y la dedicación. Tiene componente general por empleo y componente singular por puesto. El singular no es una cifra única.",
        temas: "RD 950/2005, art. 4.B y anexo III",
      },
      {
        titulo: "Turnos, festivos y residencia",
        texto: "Productividad, festivos, turnicidad y residencia, cuando el puesto los tiene, cambian con el destino. No hay un neto oficial igual para toda España.",
        temas: "Catálogo de puestos · varía por destino",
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
          ["Destino nivel 17 (12 pagas)", "5.589,00 €"],
          ["Destino nivel 17 al mes", "465,75 €"],
        ],
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). El destino se cobra también en las pagas extras. No incluye complemento específico, productividad ni residencia.",
      },
      {
        titulo: "Qué cambia con el destino",
        columnas: ["Concepto", "De qué depende"],
        filas: [
          ["Complemento específico general", "Del empleo. El RD 950/2005 fija el componente general de Guardia Civil."],
          ["Complemento específico singular", "Del puesto: dificultad, responsabilidad, peligrosidad o penosidad."],
          ["Turnicidad y festivos", "Del régimen de servicio del puesto, si lo tiene asignado."],
          ["Residencia e indemnización", "De la localidad y de las normas de indemnización por razón del servicio."],
        ],
        nota: "Estas cuantías no se publican como una tabla única para cada destino. Míralas en el catálogo de puestos. No uses una nómina ajena como si fuera la tuya. No publicamos un neto único.",
      },
    ],
    tests: [{ oposicion: "guardia-civil", numero: 15, texto: "Tema 15 · Fuerzas y Cuerpos de Seguridad" }],
    faq: [
      {
        q: "¿Cuánto cobra un Guardia Civil al mes?",
        a: "No hay una cifra única. Suma el sueldo C1, el destino del empleo, el específico y, si toca, turnos, festivos y residencia. El específico singular sale del puesto, no de un número fijo del cuerpo.",
      },
      {
        q: "¿La Escala de Cabos y Guardias es C1?",
        a: "Sí, a efectos retributivos. El artículo 105.2 de la Ley 29/2014 equipara de Cabo Mayor a Guardia Civil al grupo C, subgrupo C1.",
      },
      {
        q: "¿El nivel de destino de Guardia Civil es 17?",
        a: "El anexo II del RD 950/2005 asigna nivel 17 al empleo Guardia Civil. Cabo y Cabo Primero tienen nivel 19.",
      },
      {
        q: "¿Puedo practicar el examen mientras miro el sueldo?",
        a: "Sí. Abre un test de Guardia Civil y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Ley 29/2014, art. 105.2 (Cabo Mayor a Guardia Civil, subgrupo C1).",
      "Real Decreto 950/2005, arts. 3 y 4 y anexos II y III.",
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
    ],
  },
  {
    slug: "requisitos-guardia-civil",
    ruta: "/guias/requisitos-guardia-civil",
    titulo: "Requisitos Guardia Civil",
    descripcion:
      "Requisitos de Guardia Civil 2026: nacionalidad, 18 a 40 años, ESO, carnet B, antecedentes y pruebas físicas. Bases del BOE.",
    keywords: [
      "requisitos guardia civil",
      "edad guardia civil",
      "requisitos guardia civil cabos y guardias",
      "carnet B guardia civil",
    ],
    h1: "Requisitos para Guardia Civil (Cabos y Guardias)",
    entradilla:
      "Las bases de 2026 (BOE-A-2026-9982) piden nacionalidad española, 18 años, no superar 40 en ese año, nivel de ESO, carnet B y aptitud psicofísica.",
    oposicion: "guardia-civil",
    landing: LANDING_OPOSICION["guardia-civil"],
    nombreLanding: "Guardia Civil",
    grupo: "Guardia Civil",
    examen: [
      { n: "18-40", l: "años en el año de la convocatoria" },
      { n: "ESO", l: "o equivalente de Grado Medio" },
      { n: "B", l: "permiso de conducción" },
      { n: "ES", l: "nacionalidad española" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad y edad",
        texto: "Nacionalidad española. 18 años cumplidos en el año de la convocatoria y no cumplir 41 en ese mismo año. En 2026 eso equivale a no superar los 40.",
        temas: "Base 2.1.1, 2.1.6 y 2.1.7",
      },
      {
        titulo: "Titulación y carnet",
        texto: "Alguno de los requisitos de acceso a Formación Profesional de Grado Medio. El más habitual es el Graduado en ESO. Permiso de la clase B.",
        temas: "Base 2.1.9 y 2.1.14",
      },
      {
        titulo: "Antecedentes y compromiso",
        texto: "Sin antecedentes penales. Sin procedimiento abierto por delito doloso. Compromiso de portar armas. Sin separación del servicio ni inhabilitación.",
        temas: "Base 2.1.3, 2.1.4, 2.1.5 y 2.1.13",
      },
      {
        titulo: "Salud y aspecto",
        texto: "Aptitud psicofísica: reconocimiento médico según el cuadro de la Orden PCI/155/2019. Hay reglas sobre tatuajes visibles con el uniforme.",
        temas: "Base 2.1.8 y 2.1.15",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Pruebas del proceso",
        columnas: ["Prueba", "Qué es"],
        filas: [
          ["Ortografía", "Apto o no apto. Seis errores o más: no apto."],
          ["Gramática", "Apto o no apto. Seis errores o más: no apto."],
          ["Conocimientos", "100 preguntas, cuatro opciones, 0 a 100. Mínimo 50."],
          ["Inglés", "20 preguntas. Mínimo 8 sobre 20."],
          ["Psicotécnicos", "80 preguntas en 55 minutos. Mínimo 12 sobre 30."],
          ["Físicas", "2.000 m, circuito, extensiones de brazos y 50 m de natación. Apto o no apto."],
          ["Entrevista", "Idoneidad profesional. Apto o no apto."],
          ["Reconocimiento médico", "Cuadro de exclusiones de la Orden PCI/155/2019. Apto o no apto."],
        ],
        nota: "Fuente: BOE-A-2026-9982, bases 5 a 8 y apéndice II. Las marcas físicas cambian por sexo y tramo de edad. Contrasta siempre la convocatoria vigente.",
      },
    ],
    tests: [{ oposicion: "guardia-civil", numero: 4, texto: "Tema 4 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Guardia Civil?",
        a: "No. Las bases piden el nivel de acceso a Formación Profesional de Grado Medio. El título habitual es el Graduado en ESO o equivalente. Policía Nacional sí pide Bachiller.",
      },
      {
        q: "¿Hay edad máxima?",
        a: "Sí. En la convocatoria de 2026 no puedes cumplir 41 años durante ese año. En la práctica, no superar los 40 en el año de la convocatoria.",
      },
      {
        q: "¿Piden carnet de conducir?",
        a: "Sí. Permiso de la clase B, según la base 2.1.14.",
      },
      {
        q: "¿Puedo ver el tipo de test?",
        a: "Sí. En la landing de Guardia Civil eliges un tema con preguntas validadas y haces hasta tres test de diez.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/sueldo-guardia-civil", texto: "Sueldo de Guardia Civil" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Resolución 160/38243/2026, BOE-A-2026-9982, bases 2, 5, 6, 7 y 8.",
      "Orden PCI/155/2019, cuadro médico de exclusiones.",
      "Temario: Resolución de 26 de junio de 2019, modificada el 3 de octubre de 2022.",
    ],
  },
  {
    slug: "como-preparar-policia-local-andalucia",
    ruta: "/guias/como-preparar-policia-local-andalucia",
    titulo: "Cómo preparar Policía Local",
    descripcion:
      "Cómo preparar Policía Local de Andalucía: test, caso práctico, físicas, psicotécnico y médico. Temario de 45 temas y plan.",
    keywords: [
      "cómo preparar policía local andalucía",
      "estudiar policía local andalucía",
      "temario policía local andalucía 45 temas",
      "examen policía local decreto 8/2026",
    ],
    h1: "Cómo preparar Policía Local de Andalucía",
    entradilla:
      "La prueba de conocimientos junta 100 preguntas y un caso práctico. Luego psicotécnico, físicas y reconocimiento médico. El temario es el mismo en todos los ayuntamientos.",
    oposicion: "policia-local-andalucia",
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    nombreLanding: "Policía Local Andalucía",
    grupo: "Policía Local Andalucía",
    relacionadas: [
      { href: "/guias/sueldo-policia-local-andalucia", texto: "Sueldo de Policía Local de Andalucía" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local de Andalucía" },
      { href: "/plan-estudio/policia-local-andalucia", texto: "Plan de estudio de Policía Local de Andalucía" },
      { href: "/policia", texto: "También preparamos Policía Nacional" },
      { href: "/guardia-civil", texto: "También preparamos Guardia Civil" },
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/ley-7-1985-regimen-local", texto: "Ley 7/1985: lo que cae en el examen" },
      { href: "/guias/ley-39-2015-procedimiento-administrativo", texto: "Ley 39/2015: lo que cae en el examen" },
      { href: "/guias/tue-derecho-union-europea", texto: "TUE y Derecho de la UE" },
    ],
    examen: [
      { n: "100", l: "preguntas del cuestionario" },
      { n: "3 h", l: "mínimo para conocimientos" },
      { n: "45", l: "temas del programa oficial" },
      { n: "5", l: "mínimo sobre 10 en cada parte" },
    ],
    bloques: [
      {
        titulo: "Estado, Andalucía y municipio",
        texto: "Constitución, derechos, órganos, territorio, Estatuto, Junta, Unión Europea y entidades locales. Empieza por la Constitución: se pregunta con artículo.",
        temas: "Temas 1 a 9",
      },
      {
        titulo: "Administración y empleo",
        texto: "Fuentes, Ley 39/2015, Ley 40/2015 y TREBEP. Un tema, diez preguntas, y a por el siguiente.",
        temas: "Temas 10 a 13",
      },
      {
        titulo: "Seguridad y policía local",
        texto: "Fuerzas y Cuerpos, seguridad ciudadana, armas y la Ley 6/2023. Los temas autonómicos ya tienen preguntas validadas.",
        temas: "Temas 14 a 21",
      },
      {
        titulo: "Penal, tráfico e igualdad",
        texto: "Código Penal, LECrim, víctimas, tráfico e igualdad. El caso práctico no se practica aquí: primero asegura el cuestionario.",
        temas: "Temas 22 a 45",
      },
    ],
    errores: [
      { t: "Dejar respuestas al azar", d: "El Decreto penaliza los errores. Si no sabes nada, dejar en blanco suele salir mejor que disparar. Mira la fracción de tu convocatoria." },
      { t: "Olvidar el caso práctico", d: "Hace falta un 5 en el cuestionario y otro 5 en el caso. Aquí entrenas el test. El caso lo preparas aparte, con el mismo temario." },
      { t: "Estudiar solo test", d: "El test enseña el hueco. Luego lee la explicación y el artículo. Si no, repites el mismo fallo." },
      { t: "Aplazar lo físico", d: "Las físicas son eliminatorias. Reserva días fijos desde el principio, con las marcas del anexo II del Decreto 8/2026." },
    ],
    plan: [
      { t: "Semanas 1 a 4", d: "Temas 1 a 9: Constitución, territorio, Unión Europea y municipio. Test de diez al acabar cada tema publicado." },
      { t: "Semanas 5 a 8", d: "Temas 10 a 21: procedimiento, empleo, Fuerzas y Cuerpos y seguridad. El Estatuto y la Ley 6/2023, en lectura aunque aún no haya test." },
      { t: "Semanas 9 a 12", d: "Temas 22 a 45 con test donde ya hay preguntas. Un simulacro de 100 cada semana." },
      { t: "Último mes", d: "Simulacros y caso práctico. Nada de temas nuevos la última semana. Las físicas, ya entrenadas." },
    ],
    tests: [
      { oposicion: "policia-local-andalucia", numero: 1, texto: "Tema 1 · Constitución" },
      { oposicion: "policia-local-andalucia", numero: 14, texto: "Tema 14 · Fuerzas y Cuerpos de Seguridad" },
      { oposicion: "policia-local-andalucia", numero: 22, texto: "Tema 22 · Derecho penal" },
      { oposicion: "policia-local-andalucia", numero: 23, texto: "Tema 23 · Procedimientos penales" },
      { oposicion: "policia-local-andalucia", numero: 37, texto: "Tema 37 · Circulación" },
    ],
    faq: [
      {
        q: "¿En qué se diferencia de Policía Nacional y Guardia Civil?",
        a: "Los tres preguntan Constitución, penal y seguridad. Policía Local de Andalucía tiene 45 temas, pide Bachiller o Técnico, carnets A2 y B, y no fija un tope de 40 años. Policía Nacional pide Bachiller. Guardia Civil pide el nivel de Grado Medio y no superar 40 años en el año de la convocatoria. Cada ayuntamiento convoca sus plazas.",
      },
      {
        q: "¿El examen resta por fallar?",
        a: "Sí. El Decreto 8/2026 dice que el cuestionario penaliza los errores. No fija la fracción: la pone cada convocatoria. Con cuatro opciones, lo habitual es restar un tercio. El blanco no resta.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: "No hay una fecha única. Cada ayuntamiento publica su convocatoria en el BOP, con anuncio en el BOE y el BOJA. El Decreto 8/2026 también permite la convocatoria unificada de la Junta.",
      },
      {
        q: "¿Puedo practicar ya con test?",
        a: "Sí. En la landing de Policía Local Andalucía tienes los temas con preguntas validadas. Elige uno y haz hasta tres test de diez sin registrarte.",
      },
    ],
    fuentes: [
      "Ley 6/2023, de 7 de julio, de Policías Locales de Andalucía (BOE-A-2023-17647).",
      "Decreto 8/2026, de 28 de enero (BOJA núm. 22, de 3 de febrero de 2026), arts. 4, 5 y 20 y anexo III.",
    ],
  },
  {
    slug: "sueldo-policia-local-andalucia",
    ruta: "/guias/sueldo-policia-local-andalucia",
    titulo: "Sueldo Policía Local Andalucía",
    descripcion:
      "Sueldo de Policía Local de Andalucía: C1, sueldo base, trienios, destino y específico municipal. Sin un neto único inventado.",
    keywords: [
      "sueldo policía local andalucía",
      "nómina policía local andalucía",
      "retribuciones policía local c1",
      "complemento específico policía local",
    ],
    h1: "Sueldo de Policía Local de Andalucía",
    entradilla:
      "Eres personal funcionario de Administración Local, subgrupo C1. El sueldo base y los trienios salen de tablas oficiales. El destino, el específico, la nocturnidad y los festivos los fija cada ayuntamiento.",
    oposicion: "policia-local-andalucia",
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    nombreLanding: "Policía Local Andalucía",
    grupo: "Policía Local Andalucía",
    examen: [
      { n: "C1", l: "subgrupo de la escala básica" },
      { n: "14", l: "pagas al año (12 + 2 extras)" },
      { n: "3", l: "años por cada trienio" },
      { n: "Ayto.", l: "fija destino y específico" },
    ],
    bloques: [
      {
        titulo: "Retribuciones básicas",
        texto: "Sueldo C1 y trienios. Los fija la normativa presupuestaria de cada año. En 2026 las tablas SEPG publican esas cuantías.",
        temas: "TREBEP arts. 22 y 23 · SEPG 2026",
      },
      {
        titulo: "Complemento de destino",
        texto: "Paga el nivel del puesto. En la Policía Local ese nivel lo asigna cada ayuntamiento. No hay un nivel único para toda Andalucía.",
        temas: "TREBEP art. 24 · relación de puestos",
      },
      {
        titulo: "Complemento específico",
        texto: "Paga el riesgo, la dedicación y las condiciones del puesto. Cambia de un municipio a otro. No publicamos una cifra única.",
        temas: "TREBEP art. 24 · cada Ayuntamiento",
      },
      {
        titulo: "Turnos, noches y festivos",
        texto: "Nocturnidad, festivos y turnicidad, cuando el puesto los tiene, cambian con el servicio. No hay un neto oficial igual para toda Andalucía.",
        temas: "Ley 6/2023 · retribuciones adecuadas al riesgo y al horario",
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
        nota: "Fuente: tablas SEPG 2026 (RD-ley 14/2025). No incluye complemento de destino, específico, nocturnidad, festivos ni turnicidad.",
      },
      {
        titulo: "Qué cambia con el ayuntamiento",
        columnas: ["Concepto", "De qué depende"],
        filas: [
          ["Complemento de destino", "Del nivel que asigne el Ayuntamiento a la plaza de Policía."],
          ["Complemento específico", "Del puesto: riesgo, dedicación, incompatibilidad y horario."],
          ["Nocturnidad y festivos", "Del régimen de turnos del municipio, si el puesto los tiene."],
          ["Turnicidad", "De cómo organice el servicio cada plantilla."],
        ],
        nota: "Estas cuantías no se publican como una tabla única para todos los municipios andaluces. Míralas en la relación de puestos o en la nómina tipo de tu Ayuntamiento. No publicamos un neto único.",
      },
    ],
    tests: [{ oposicion: "policia-local-andalucia", numero: 13, texto: "Tema 13 · Empleo público" }],
    faq: [
      {
        q: "¿Cuánto cobra un Policía Local en Andalucía al mes?",
        a: "No hay una cifra única. Suma el sueldo C1, el destino y el específico de tu Ayuntamiento y, si toca, noches, festivos y turnos. El específico sale del puesto municipal, no de un número fijo del cuerpo.",
      },
      {
        q: "¿La categoría de Policía es C1?",
        a: "Sí. El artículo 23 de la Ley 6/2023 clasifica la escala básica, categorías Oficial y Policía, en el grupo C, subgrupo C1.",
      },
      {
        q: "¿El complemento específico es igual en todos los municipios?",
        a: "No. Cada Ayuntamiento fija el específico de sus puestos. Por eso no publicamos un neto único.",
      },
      {
        q: "¿Puedo practicar el examen mientras miro el sueldo?",
        a: "Sí. Abre un test de Policía Local Andalucía y haz hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local de Andalucía" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local de Andalucía" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Ley 6/2023, art. 23 (escala básica, subgrupo C1) y régimen retributivo.",
      "TREBEP, arts. 22 a 24.",
      "Tablas SEPG de retribuciones del personal funcionario 2026 (RD-ley 14/2025).",
    ],
  },
  {
    slug: "requisitos-policia-local-andalucia",
    ruta: "/guias/requisitos-policia-local-andalucia",
    titulo: "Requisitos Policía Local",
    descripcion:
      "Requisitos de Policía Local de Andalucía: nacionalidad, 18 años, Bachiller, carnets A2 y B, armas y reconocimiento médico.",
    keywords: [
      "requisitos policía local andalucía",
      "edad policía local andalucía",
      "carnet A2 policía local",
      "titulación policía local andalucía",
    ],
    h1: "Requisitos para Policía Local de Andalucía",
    entradilla:
      "El Decreto 8/2026 pide nacionalidad española, 18 años, Bachiller o Técnico, carnets A2 y B, compromiso de armas y no tener antecedentes por delitos dolosos.",
    oposicion: "policia-local-andalucia",
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    nombreLanding: "Policía Local Andalucía",
    grupo: "Policía Local Andalucía",
    examen: [
      { n: "18", l: "años cumplidos · sin tope general de 40" },
      { n: "C1", l: "Bachiller, Técnico o equivalente" },
      { n: "A2+B", l: "permisos de conducción" },
      { n: "ES", l: "nacionalidad española" },
    ],
    bloques: [
      {
        titulo: "Nacionalidad y edad",
        texto: "Nacionalidad española. 18 años cumplidos y no haber cumplido la edad de jubilación forzosa. No hay un tope general de 40 años.",
        temas: "Ley 6/2023 art. 49 · Decreto 8/2026 art. 18",
      },
      {
        titulo: "Titulación y carnets",
        texto: "Bachiller, Técnico o equivalente, propio del subgrupo C1. Permisos A2 y B, sin que ambos estén limitados a vehículos automáticos. Compromiso de conducir vehículos policiales.",
        temas: "Decreto 8/2026 arts. 18 y 19",
      },
      {
        titulo: "Antecedentes y compromiso",
        texto: "Sin antecedentes penales por delitos dolosos, salvo rehabilitación. Sin separación del servicio ni inhabilitación. Compromiso de portar armas y, en su caso, usarlas.",
        temas: "Decreto 8/2026 art. 18",
      },
      {
        titulo: "Salud y pruebas",
        texto: "Reconocimiento médico según el cuadro de exclusiones del anexo V. También físicas, psicotécnico, conocimientos y el curso de ingreso.",
        temas: "Decreto 8/2026 art. 20 y anexos II, IV y V",
      },
    ],
    errores: [],
    plan: [],
    tablas: [
      {
        titulo: "Pruebas del proceso",
        columnas: ["Prueba", "Qué es"],
        filas: [
          ["Físicas", "Fuerza, agilidad, flexibilidad, velocidad y resistencia. Marcas del anexo II. Eliminatoria."],
          ["Conocimientos", "100 preguntas, cuatro opciones, y un caso práctico. De 0 a 10. Mínimo 5 en cada parte."],
          ["Psicotécnico", "Aptitudes y actitudes, con entrevista. Apto o no apto."],
          ["Reconocimiento médico", "Cuadro de exclusiones del anexo V. Apto o no apto."],
          ["Curso de ingreso", "Preceptivo para obtener la plaza de Policía."],
        ],
        nota: "Fuente: Decreto 8/2026, art. 20 y anexos II a V. Las marcas físicas cambian por sexo. Contrasta siempre la convocatoria de tu Ayuntamiento.",
      },
    ],
    tests: [{ oposicion: "policia-local-andalucia", numero: 1, texto: "Tema 1 · Constitución" }],
    faq: [
      {
        q: "¿Hace falta Bachiller para Policía Local de Andalucía?",
        a: "Sí. La escala básica pide Bachiller, Técnico o titulación equivalente, propio del subgrupo C1.",
      },
      {
        q: "¿Hay edad máxima?",
        a: "No hay un tope general de 40 años. El Decreto pide 18 años cumplidos y no haber cumplido la edad de jubilación forzosa.",
      },
      {
        q: "¿Piden carnet de moto?",
        a: "Sí. Permisos de las clases A2 y B. Ninguno de los dos puede estar limitado solo a vehículos automáticos.",
      },
      {
        q: "¿Puedo ver el tipo de test?",
        a: "Sí. En la landing de Policía Local Andalucía eliges un tema con preguntas validadas y haces hasta tres test de diez.",
      },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local de Andalucía" },
      { href: "/guias/sueldo-policia-local-andalucia", texto: "Sueldo de Policía Local de Andalucía" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
    ],
    fuentes: [
      "Ley 6/2023, arts. 23, 46 y 49.",
      "Decreto 8/2026, arts. 18, 19 y 20 y anexos II a V.",
      "TREBEP, titulación del subgrupo C1.",
    ],
  },
  {
    slug: "como-preparar-correos",
    ruta: "/guias/como-preparar-correos",
    titulo: "Cómo preparar Correos",
    descripcion:
      "Cómo preparar Correos, personal laboral fijo: 12 temas, test de 100 preguntas, psicotécnicos y un plan de estudio por bloques.",
    keywords: [
      "cómo preparar correos",
      "estudiar correos personal laboral fijo",
      "temario correos oposiciones",
      "examen correos 100 preguntas",
    ],
    h1: "Cómo preparar Correos (personal laboral fijo)",
    entradilla:
      "El examen junta 90 preguntas del temario y 10 psicotécnicas en 110 minutos. Aquí tienes el mapa de los 12 temas y cómo entrenar el test.",
    oposicion: "correos",
    landing: LANDING_OPOSICION.correos,
    nombreLanding: "Correos",
    grupo: "Correos",
    relacionadas: [
      { href: "/guias/temario-examen-correos", texto: "Temario y examen de Correos" },
      { href: "/guias/baremo-meritos-correos", texto: "Baremo de méritos de Correos" },
      { href: "/plan-estudio/correos", texto: "Plan de estudio de Correos" },
    ],
    examen: [
      { n: "100", l: "preguntas: 90 de temario y 10 psicotécnicas" },
      { n: "110 min", l: "para el cuestionario" },
      { n: "12", l: "temas del programa oficial" },
      { n: "0", l: "resta cada error en la última convocatoria" },
    ],
    bloques: [
      {
        titulo: "Marco postal y personas",
        texto: "Ley 43/2010, reglamento postal, Grupo Correos, igualdad y prevención. Empieza por el servicio postal universal: se pregunta con artículo.",
        temas: "Temas 1 y 2",
      },
      {
        titulo: "Productos y herramientas",
        texto: "Cartas, paquetería, Citypaq, oficinas, Correos Frío e IRIS, SGIE y PDA. Un producto, un test corto y a por el siguiente.",
        temas: "Temas 3 a 6",
      },
      {
        titulo: "Procesos operativos",
        texto: "Admisión, tratamiento, transporte y entrega. Es el oficio. Practica el orden del envío, de la ventanilla al buzón.",
        temas: "Temas 7 a 9",
      },
      {
        titulo: "Cliente, aduanas y cumplimiento",
        texto: "Atención al cliente, envíos internacionales, datos, blanqueo y ciberseguridad. Cierra con psicotécnicos tres días por semana.",
        temas: "Temas 10 a 15",
      },
    ],
    errores: [
      { t: "Estudiar solo el temario de 2022", d: "El reglamento postal vigente es el Real Decreto 437/2024. La Ley 43/2010 sigue siendo la norma base." },
      { t: "Dejar los productos para el final", d: "Cartas, Paq, Citypaq y burofax se preguntan con detalle. Un test por producto fija más que releer." },
      { t: "Olvidar los psicotécnicos", d: "Son 10 de las 100 preguntas. Quince minutos, tres días por semana, bastan para no perder ritmo." },
      { t: "Ignorar el baremo", d: "La fase de méritos puede decidir la plaza. Guarda contratos, cursos y permisos con fecha." },
    ],
    plan: [
      { t: "Semanas 1 a 3", d: "Temas 1 y 2: ley postal, igualdad y prevención. Un tema y diez preguntas al acabar." },
      { t: "Semanas 4 a 7", d: "Productos, oficinas y herramientas. Alterna test de Citypaq, IRIS y SGIE." },
      { t: "Semanas 8 a 10", d: "Admisión, tratamiento y entrega. Un simulacro corto cada semana." },
      { t: "Último mes", d: "Cliente, aduanas, cumplimiento y psicotécnicos. Repasa fallos, no abras temas nuevos la última semana." },
    ],
    tests: [
      { oposicion: "correos", numero: 1, texto: "Tema 1 · Marco postal" },
      { oposicion: "correos", numero: 3, texto: "Tema 3 · Comunicación y paquetería" },
      { oposicion: "correos", numero: 7, texto: "Tema 7 · Admisión" },
      { oposicion: "correos", numero: 9, texto: "Tema 9 · Entrega" },
    ],
    faq: [
      {
        q: "¿El error resta en Correos?",
        a: "En la última convocatoria, no. Cada acierto valía 0,60 y el blanco no sumaba. La convocatoria nueva puede cambiarlo: mira las bases cuando salgan.",
      },
      {
        q: "¿Hay dos exámenes distintos?",
        a: "Sí. Una prueba para Reparto y Agente de Clasificación, y otra para Atención al Cliente. El temario de 12 temas es el mismo.",
      },
      {
        q: "¿Qué título piden?",
        a: "La última convocatoria pidió ESO o equivalente. Lo concreta cada convocatoria en el portal de empleo de Correos.",
      },
      {
        q: "¿Cuándo es el próximo examen?",
        a: nota("correos"),
      },
    ],
    fuentes: [
      "Primer desarrollo de bases de Correos, 14 de octubre de 2022, Anexo III.",
      "Ley 43/2010, del servicio postal universal.",
      "Real Decreto 437/2024, Reglamento de los servicios postales.",
    ],
  },
  {
    slug: "temario-examen-correos",
    ruta: "/guias/temario-examen-correos",
    titulo: "Temario y examen de Correos",
    descripcion:
      "Temario y examen de Correos: 12 temas oficiales, 100 preguntas, 110 minutos y psicotécnicos. Qué entra y cómo se puntúa el test.",
    keywords: [
      "temario correos",
      "examen correos 2026",
      "12 temas correos",
      "preguntas examen correos",
    ],
    h1: "Temario y examen de Correos",
    entradilla:
      "El programa oficial tiene 12 temas. El examen de la última convocatoria fue un test de 100 preguntas en 110 minutos, sin penalización.",
    oposicion: "correos",
    landing: LANDING_OPOSICION.correos,
    nombreLanding: "Correos",
    grupo: "Correos",
    relacionadas: [
      { href: "/guias/como-preparar-correos", texto: "Cómo preparar Correos" },
      { href: "/guias/baremo-meritos-correos", texto: "Baremo de méritos de Correos" },
      { href: "/correos", texto: "Test de Correos" },
    ],
    examen: [
      { n: "12", l: "temas del Anexo III" },
      { n: "90", l: "preguntas de temario" },
      { n: "10", l: "preguntas psicotécnicas" },
      { n: "110 min", l: "de tiempo máximo" },
    ],
    bloques: [
      {
        titulo: "Temas 1 y 2",
        texto: "Marco normativo postal, Grupo Correos, igualdad, prevención, sostenibilidad e innovación.",
        temas: "Bloque de base",
      },
      {
        titulo: "Temas 3 a 6",
        texto: "Comunicación, paquetería, Citypaq, oficinas, nuevas líneas de negocio y herramientas.",
        temas: "Productos y sistemas",
      },
      {
        titulo: "Temas 7 a 9",
        texto: "Admisión, tratamiento y transporte, distribución y entrega.",
        temas: "Procesos operativos",
      },
      {
        titulo: "Temas 10 a 12",
        texto: "Atención al cliente, internacionalización, aduanas, datos, blanqueo y ciberseguridad.",
        temas: "Cliente y cumplimiento",
      },
    ],
    errores: [
      { t: "Memorizar solo títulos", d: "El examen pregunta productos, plazos y herramientas. Baja al detalle de cada tema." },
      { t: "Usar el reglamento derogado", d: "El Real Decreto 1829/1999 quedó sustituido, salvo un resto de notificaciones. Estudia el de 2024." },
      { t: "Saltarte el tema 6", d: "IRIS, SGIE, SIE y la PDA salen en el cuestionario. Aprende para qué sirve cada una." },
      { t: "No mirar las dos pruebas", d: "Reparto y Atención al Cliente comparten temario, pero el corte de la última convocatoria no fue el mismo." },
    ],
    plan: [
      { t: "Primera vuelta", d: "Lee el epígrafe oficial y haz el test del tema. Marca los artículos de la Ley 43/2010." },
      { t: "Segunda vuelta", d: "Repite los temas de productos y procesos. Ahí se decide gran parte de la nota." },
      { t: "Tercera vuelta", d: "Simulacros de 100 preguntas con reloj. Cierra con psicotécnicos." },
      { t: "Antes del examen", d: "Repasa fallos, citas y herramientas. No abras un tema nuevo la víspera." },
    ],
    tests: [
      { oposicion: "correos", numero: 1, texto: "Tema 1 · Marco postal" },
      { oposicion: "correos", numero: 6, texto: "Tema 6 · Herramientas" },
      { oposicion: "correos", numero: 12, texto: "Tema 12 · Cumplimiento" },
    ],
    faq: [
      {
        q: "¿El temario está en el BOE?",
        a: "No. Correos publicó el programa en el Anexo III del primer desarrollo de bases de 14 de octubre de 2022, en su web.",
      },
      {
        q: "¿Cuántas preguntas tiene el examen?",
        a: "En la última convocatoria, 100: 90 del temario y 10 psicotécnicas, más 10 de reserva. El tiempo fue de 110 minutos.",
      },
      {
        q: "¿Cuál fue el corte?",
        a: "Hacía falta 55 aciertos en Reparto y Agente, y 60 en Atención al Cliente. El corte de una convocatoria nueva puede cambiar.",
      },
      {
        q: "¿Puedo practicar el temario ahora?",
        a: "Sí. En la landing de Correos eliges un tema y haces hasta tres test de diez sin registrarte.",
      },
    ],
    fuentes: [
      "Anexo III del primer desarrollo de bases de 14 de octubre de 2022.",
      "Cuestionario oficial de Reparto y Agente de 7 de mayo de 2023.",
    ],
  },
  {
    slug: "baremo-meritos-correos",
    ruta: "/guias/baremo-meritos-correos",
    titulo: "Baremo de méritos de Correos",
    descripcion:
      "Baremo de méritos de Correos: experiencia, formación, idiomas y permisos. Qué se valoró en la última convocatoria y cómo preparar la fase.",
    keywords: [
      "baremo méritos correos",
      "concurso correos personal laboral",
      "méritos correos experiencia",
      "fase de concurso correos",
    ],
    h1: "Baremo de méritos de Correos",
    entradilla:
      "Tras el test viene el concurso. En la última convocatoria se valoraron servicios prestados, formación, idiomas y permisos. La nueva puede cambiar el peso.",
    oposicion: "correos",
    landing: LANDING_OPOSICION.correos,
    nombreLanding: "Correos",
    grupo: "Correos",
    relacionadas: [
      { href: "/guias/como-preparar-correos", texto: "Cómo preparar Correos" },
      { href: "/guias/temario-examen-correos", texto: "Temario y examen de Correos" },
      { href: "/convocatorias/correos", texto: "Convocatoria de Correos" },
    ],
    examen: [
      { n: "60", l: "puntos máximos del test" },
      { n: "40", l: "puntos máximos de méritos, referencia 2022" },
      { n: "12", l: "temas del programa" },
      { n: "ESO", l: "requisito, no mérito" },
    ],
    bloques: [
      {
        titulo: "Experiencia",
        texto: "Los servicios prestados en Correos y, en su caso, en el Grupo, suelen pesar más que un curso suelto. Guarda vida laboral y certificados.",
        temas: "Fase de concurso",
      },
      {
        titulo: "Formación",
        texto: "Cursos relacionados con el puesto, con horas y fecha. Un título que ya es requisito de acceso no se puntúa otra vez como mérito.",
        temas: "Fase de concurso",
      },
      {
        titulo: "Idiomas y permisos",
        texto: "La última convocatoria valoró idiomas y permisos de conducir, sobre todo para Reparto motorizado. Mira la tabla de la convocatoria vigente.",
        temas: "Fase de concurso",
      },
      {
        titulo: "Qué no inventar",
        texto: "No uses el baremo de 2022 como si fuera el de la próxima convocatoria. Cuando Correos publique las bases, esa tabla manda.",
        temas: "Bases oficiales",
      },
    ],
    errores: [
      { t: "Dejar los méritos para el final", d: "Pide certificados mientras estudias. Algunos tardan semanas." },
      { t: "Contar la ESO como mérito", d: "En la última convocatoria la titulación de acceso era requisito, no puntuaba." },
      { t: "Olvidar la fecha de corte", d: "Solo cuentan los méritos obtenidos hasta la fecha que fijen las bases." },
      { t: "No pasar el test", d: "Sin superar la prueba no se valoran los méritos. Primero el cuestionario." },
    ],
    plan: [
      { t: "Esta semana", d: "Haz una lista de contratos, cursos, idiomas y permisos. Marca lo que aún no tienes en papel." },
      { t: "Mientras estudias", d: "Pide la vida laboral y los certificados de empresa. Guarda copias legibles." },
      { t: "Cuando salgan las bases", d: "Cruza tu lista con el baremo nuevo. No copies el de 2022 sin mirar." },
      { t: "Tras el examen", d: "Si superas el corte, presenta los méritos en el plazo. Un documento tarde no entra." },
    ],
    tests: [
      { oposicion: "correos", numero: 1, texto: "Tema 1 · Marco postal" },
      { oposicion: "correos", numero: 2, texto: "Tema 2 · Personas e igualdad" },
    ],
    faq: [
      {
        q: "¿Cuánto pesa el concurso?",
        a: "En la convocatoria de 2022 el test llegaba a 60 puntos y los méritos a 40. La próxima convocatoria puede cambiar esas cifras.",
      },
      {
        q: "¿La experiencia en Correos cuenta?",
        a: "En la última convocatoria, sí: los servicios prestados eran un mérito principal. El detalle lo fijan las bases vigentes.",
      },
      {
        q: "¿Hace falta carnet para Reparto 1?",
        a: "Sí. El puesto motorizado pedía el permiso de conducción del vehículo. En otros puestos no era requisito.",
      },
      {
        q: "¿Dónde miro el baremo oficial?",
        a: "En las bases que publique Correos en su portal de empleo. Hasta entonces, usa la última convocatoria solo como referencia.",
      },
    ],
    fuentes: [
      "Primer desarrollo de bases de 14 de octubre de 2022, fase de valoración de méritos.",
      "Bases generales de 27 de mayo de 2022.",
    ],
  },
];
