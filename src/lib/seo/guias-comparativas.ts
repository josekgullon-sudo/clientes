import { LANDING_OPOSICION } from "@/lib/sitio";
import type { GuiaSeo } from "./guias";
import { RUTA_PLAN } from "./plan-estudio";

/** Comparativas de alta intención. Solo cifras y requisitos ya contrastados en el repo. */
export const GUIAS_COMPARATIVAS: GuiaSeo[] = [
  {
    slug: "policia-nacional-vs-guardia-civil",
    ruta: "/guias/policia-nacional-vs-guardia-civil",
    titulo: "Policía Nacional vs Guardia Civil",
    descripcion:
      "Policía Nacional o Guardia Civil: grupo, requisitos, temas, pruebas, sueldo base C1 y plazas del último BOE. Elige con datos oficiales.",
    keywords: [
      "policía nacional o guardia civil",
      "diferencias policía nacional guardia civil",
      "qué es mejor policía o guardia civil",
      "requisitos policía nacional vs guardia civil",
    ],
    h1: "Policía Nacional o Guardia Civil: cuál te conviene",
    entradilla:
      "Las dos son Fuerzas y Cuerpos y las dos cobran el sueldo base C1. Cambian el título, la edad, el temario y cómo se calcula el corte. Aquí comparas con el último BOE.",
    oposicion: "policia-nacional",
    landing: LANDING_OPOSICION["policia-nacional"],
    nombreLanding: "Policía Nacional o Guardia Civil",
    grupo: "Comparativas",
    tituloBloques: "Cuál te conviene según tu perfil",
    comparativa: {
      nombreA: "Policía Nacional",
      landingA: LANDING_OPOSICION["policia-nacional"],
      nombreB: "Guardia Civil",
      landingB: LANDING_OPOSICION["guardia-civil"],
      enlaces: [
        { href: LANDING_OPOSICION["policia-nacional"], texto: "Test de Policía Nacional" },
        { href: LANDING_OPOSICION["guardia-civil"], texto: "Test de Guardia Civil" },
        { href: RUTA_PLAN["policia-nacional"], texto: "Plan de estudio de Policía Nacional" },
        { href: RUTA_PLAN["guardia-civil"], texto: "Plan de estudio de Guardia Civil" },
        { href: "/convocatorias/policia-nacional", texto: "Convocatoria de Policía Nacional" },
        { href: "/convocatorias/guardia-civil", texto: "Convocatoria de Guardia Civil" },
        { href: "/calculadora-nota", texto: "Calculadora de nota" },
      ],
    },
    examen: [
      { n: "C1", l: "las dos, subgrupo retributivo C1" },
      { n: "45+3", l: "temas de Policía, con psicotécnicos" },
      { n: "25", l: "temas de Guardia Civil" },
      { n: "2.704", l: "plazas PN 2026 · GC 3.240" },
    ],
    tablas: [
      {
        titulo: "Comparativa oficial",
        columnas: ["Criterio", "Policía Nacional", "Guardia Civil"],
        filas: [
          ["Grupo", "Escala Básica · C1", "Cabos y Guardias · C1"],
          ["Titulación", "Bachiller o equivalente", "Nivel de acceso a Grado Medio · ESO habitual"],
          ["Edad", "18 años. Sin tope de 40 en las bases citadas", "18 años y no superar 40 en el año de la convocatoria"],
          ["Otros requisitos", "Carnet B e idioma A2", "Carnet B"],
          ["Temas", "45 del programa + psicotécnicos 46 a 48", "25 temas del temario"],
          ["Pruebas", "Test de 100 en 50 min, físicas y más fases", "Conocimientos 0 a 100, baremo, psicotécnicos y psicofísicas"],
          ["Sueldo base 2026", "10.807,56 € al año (12 pagas) · C1", "10.807,56 € al año (12 pagas) · C1"],
          ["Complementos", "Destino mínimo nivel 17. Específico y turnos según puesto", "Destino nivel 17. Específico y turnos según puesto"],
          ["Plazas último BOE", "2.704 · BOE-A-2026-15055", "3.240 · BOE-A-2026-9982"],
          ["Corte", "Mínimo 3/10. Luego 1,75 aspirantes por plaza", "Mínimo 50/100. Luego baremo y 1,5 por plaza"],
        ],
        nota: "Sueldo: tablas SEPG 2026. El específico, la turnicidad y el destino cambian la nómina. Plazas y cortes: convocatorias citadas.",
      },
    ],
    bloques: [
      {
        titulo: "Si tienes Bachiller y puedes con un test muy rápido",
        texto: "Policía Nacional pide Bachiller, carnet B e idioma A2. El test son 100 preguntas en 50 minutos. Encaja si ya tienes ese título y entrenas velocidad.",
        temas: "Policía Nacional",
      },
      {
        titulo: "Si tu título es la ESO y no superas 40 años",
        texto: "Guardia Civil pide el nivel de acceso a Grado Medio. El título habitual es la ESO. En 2026 no podías superar 40 años en el año de la convocatoria.",
        temas: "Guardia Civil",
      },
      {
        titulo: "Si te pesa el baremo o el temario corto",
        texto: "Guardia Civil suma méritos, hasta 45 puntos, y tiene 25 temas. Policía tiene 45 temas más psicotécnicos y no usa ese baremo de ingreso.",
        temas: "Sistema de acceso",
      },
    ],
    errores: [],
    plan: [],
    tests: [
      { oposicion: "policia-nacional", numero: 2, texto: "Policía · tema 2 · Constitución" },
      { oposicion: "guardia-civil", numero: 1, texto: "Guardia Civil · tema 1" },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-policia-nacional", texto: "Cómo preparar Policía Nacional" },
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/requisitos-policia-nacional", texto: "Requisitos de Policía Nacional" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
    ],
    fuentes: [
      "BOE-A-2026-15055, Policía Nacional, Escala Básica, bases 1, 2 y 6.",
      "BOE-A-2026-9982, Guardia Civil, bases 1, 2, 3, 5 y 7.",
      "Tablas SEPG 2026 (RD-ley 14/2025), sueldo base C1.",
    ],
    faq: [
      {
        q: "¿Piden el mismo título Policía Nacional y Guardia Civil?",
        a: "No. Policía Nacional pide Bachiller o equivalente. Guardia Civil pide el nivel de acceso a Formación Profesional de Grado Medio. El título habitual es el Graduado en ESO.",
      },
      {
        q: "¿Hay tope de edad en las dos?",
        a: "En las bases de 2026, Guardia Civil pide 18 años y no superar 40 en el año de la convocatoria. Policía Nacional pide 18 años. Contrasta siempre el BOE vigente.",
      },
      {
        q: "¿Cuál tiene más temas?",
        a: "Policía Nacional tiene 45 temas del programa y psicotécnicos. Guardia Civil tiene 25 temas. Los programas no se copian, aunque hay materias comunes.",
      },
      {
        q: "¿El sueldo base es el mismo?",
        a: "Sí en lo básico: las dos son C1 y el sueldo base 2026 es 10.807,56 € en 12 pagas, según SEPG. El destino, el específico y los turnos cambian la nómina de cada puesto.",
      },
    ],
  },
  {
    slug: "auxiliar-administrativo-vs-administrativo-estado",
    ruta: "/guias/auxiliar-administrativo-vs-administrativo-estado",
    titulo: "Auxiliar vs Administrativo AGE",
    descripcion:
      "Auxiliar o Administrativo del Estado: C2 o C1, ESO o Bachiller, temas, examen, sueldo base y plazas del BOE de noviembre de 2026.",
    keywords: [
      "auxiliar o administrativo del estado",
      "diferencias auxiliar administrativo age",
      "auxiliar c2 o administrativo c1",
      "qué oposición age elegir",
    ],
    h1: "Auxiliar o Administrativo del Estado: cuál te conviene",
    entradilla:
      "Las dos son de la AGE y las dos convocó el BOE-A-2026-24839. Cambian el grupo, el título, el examen y el sueldo base. Compara y elige con tu titulación.",
    oposicion: "aux-age",
    landing: LANDING_OPOSICION["aux-age"],
    nombreLanding: "Auxiliar o Administrativo",
    grupo: "Comparativas",
    tituloBloques: "Cuál te conviene según tu perfil",
    comparativa: {
      nombreA: "Auxiliar Administrativo",
      landingA: LANDING_OPOSICION["aux-age"],
      nombreB: "Administrativo del Estado",
      landingB: LANDING_OPOSICION["admin-age"],
      enlaces: [
        { href: LANDING_OPOSICION["aux-age"], texto: "Test de Auxiliar Administrativo" },
        { href: LANDING_OPOSICION["admin-age"], texto: "Test de Administrativo del Estado" },
        { href: RUTA_PLAN["aux-age"], texto: "Plan de estudio de Auxiliar Administrativo" },
        { href: RUTA_PLAN["admin-age"], texto: "Plan de estudio de Administrativo del Estado" },
        { href: "/convocatorias/auxiliar-administrativo", texto: "Convocatoria de Auxiliar AGE" },
        { href: "/convocatorias/administrativo-estado", texto: "Convocatoria de Administrativo AGE" },
        { href: "/calculadora-nota", texto: "Calculadora de nota" },
      ],
    },
    examen: [
      { n: "C2", l: "Auxiliar · título de ESO" },
      { n: "C1", l: "Administrativo · Bachiller o Técnico" },
      { n: "1.450", l: "plazas Auxiliar 2026" },
      { n: "2.300", l: "plazas Administrativo 2026" },
    ],
    tablas: [
      {
        titulo: "Comparativa oficial",
        columnas: ["Criterio", "Auxiliar Administrativo", "Administrativo del Estado"],
        filas: [
          ["Grupo", "C2", "C1"],
          ["Titulación", "ESO o equivalente", "Bachiller o Técnico"],
          ["Temas", "28 temas + psicotécnicos", "45 temas en seis bloques"],
          ["Pruebas", "Ejercicio único: 60 + 50 preguntas, 110 min", "70 preguntas y un supuesto de 20, 100 min"],
          ["Sueldo base 2026", "8.994,96 € al año (12 pagas) · C2", "10.807,56 € al año (12 pagas) · C1"],
          ["Complementos", "Destino habitual niveles 14 a 18. Específico según puesto", "Destino habitual niveles 15 a 22. Específico según puesto"],
          ["Plazas 2026", "1.450 libres · BOE-A-2026-24839", "2.300 libres · BOE-A-2026-24839"],
          ["Corte", "Mínimo 25/50 por parte. El tribunal fija el corte", "Mínimo 25/50 por parte. El tribunal fija el corte"],
        ],
        nota: "Sueldo: tablas SEPG 2026. El destino y el específico dependen del puesto. Plazas: anexo I y anexo III del BOE-A-2026-24839.",
      },
    ],
    bloques: [
      {
        titulo: "Si tu título es la ESO",
        texto: "El Auxiliar es C2 y pide ESO o equivalente. El Administrativo es C1 y pide Bachiller o Técnico. Con solo la ESO, el camino oficial es el Auxiliar.",
        temas: "Auxiliar Administrativo",
      },
      {
        titulo: "Si tienes Bachiller o Técnico",
        texto: "Puedes presentarte a las dos. El Administrativo pide más temas, un supuesto práctico y tiene sueldo base C1. El Auxiliar es más corto y pide ofimática y psicotécnicos.",
        temas: "Administrativo del Estado",
      },
      {
        titulo: "Si te importa el plazo de 2026",
        texto: "Las dos convocatorias salieron el 26 de noviembre de 2026. Las instancias cierran el 29 de diciembre. Elige una o prepara las dos con el temario que se solapa.",
        temas: "Convocatoria AGE 2026",
      },
    ],
    errores: [],
    plan: [],
    tests: [
      { oposicion: "aux-age", numero: 1, texto: "Auxiliar · tema 1 · Constitución" },
      { oposicion: "admin-age", numero: 1, texto: "Administrativo · tema 1 · Constitución" },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
      { href: "/guias/como-preparar-administrativo-estado", texto: "Cómo preparar Administrativo" },
      { href: "/guias/requisitos-auxiliar-administrativo", texto: "Requisitos de Auxiliar AGE" },
      { href: "/guias/requisitos-administrativo-estado", texto: "Requisitos de Administrativo" },
    ],
    fuentes: [
      "BOE-A-2026-24839, anexos I y III, ingreso libre 2026.",
      "Tablas SEPG 2026 (RD-ley 14/2025), sueldo base C2 y C1.",
    ],
    faq: [
      {
        q: "¿Puedo hacer Administrativo si solo tengo la ESO?",
        a: "No. El Administrativo del Estado es C1 y pide Bachiller o Técnico, o un título superior. El Auxiliar es C2 y pide ESO o equivalente.",
      },
      {
        q: "¿El examen es el mismo?",
        a: "No. El Auxiliar hace un ejercicio único de 60 + 50 preguntas en 110 minutos, con psicotécnicos y ofimática. El Administrativo hace 70 preguntas y un supuesto de 20 en 100 minutos.",
      },
      {
        q: "¿Cuántas plazas hay en 2026?",
        a: "El BOE-A-2026-24839 ofrece 1.450 plazas libres de Auxiliar y 2.300 de Administrativo. Las instancias cierran el 29 de diciembre de 2026.",
      },
      {
        q: "¿Cobra más el Administrativo?",
        a: "El sueldo base C1 es 10.807,56 € al año en 12 pagas. El C2 es 8.994,96 €. El destino y el específico dependen del puesto que elijas.",
      },
    ],
  },
  {
    slug: "tramitacion-procesal-vs-auxilio-judicial",
    ruta: "/guias/tramitacion-procesal-vs-auxilio-judicial",
    titulo: "Tramitación vs Auxilio Judicial",
    descripcion:
      "Tramitación Procesal o Auxilio Judicial: C1 o C2, Bachiller o ESO, temas, pruebas, sueldo de Justicia y plazas del último BOE.",
    keywords: [
      "tramitación procesal o auxilio judicial",
      "diferencias tramitación auxilio judicial",
      "auxilio judicial o tramitación",
      "qué oposición de justicia elegir",
    ],
    h1: "Tramitación Procesal o Auxilio Judicial: cuál te conviene",
    entradilla:
      "Las dos son de Justicia y compartieron examen el 3 de octubre de 2026. Cambian el grupo, el título, los temas y la ofimática. Compara con la última convocatoria.",
    oposicion: "tramitacion-procesal",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    nombreLanding: "Tramitación o Auxilio Judicial",
    grupo: "Comparativas",
    tituloBloques: "Cuál te conviene según tu perfil",
    comparativa: {
      nombreA: "Tramitación Procesal",
      landingA: LANDING_OPOSICION["tramitacion-procesal"],
      nombreB: "Auxilio Judicial",
      landingB: LANDING_OPOSICION["auxilio-judicial"],
      enlaces: [
        { href: LANDING_OPOSICION["tramitacion-procesal"], texto: "Test de Tramitación Procesal" },
        { href: LANDING_OPOSICION["auxilio-judicial"], texto: "Test de Auxilio Judicial" },
        { href: RUTA_PLAN["tramitacion-procesal"], texto: "Plan de estudio de Tramitación Procesal" },
        { href: RUTA_PLAN["auxilio-judicial"], texto: "Plan de estudio de Auxilio Judicial" },
        { href: "/convocatorias/tramitacion-procesal", texto: "Convocatoria de Tramitación Procesal" },
        { href: "/convocatorias/auxilio-judicial", texto: "Convocatoria de Auxilio Judicial" },
        { href: "/calculadora-nota", texto: "Calculadora de nota" },
      ],
    },
    examen: [
      { n: "C1", l: "Tramitación · Bachillerato" },
      { n: "C2", l: "Auxilio · ESO" },
      { n: "37", l: "temas de Tramitación" },
      { n: "26", l: "temas de Auxilio Judicial" },
    ],
    tablas: [
      {
        titulo: "Comparativa oficial",
        columnas: ["Criterio", "Tramitación Procesal", "Auxilio Judicial"],
        filas: [
          ["Grupo", "C1", "C2"],
          ["Titulación", "Bachillerato o equivalente", "ESO o equivalente"],
          ["Temas", "37 temas del anexo VI.b", "26 temas del anexo VI.c"],
          ["Pruebas", "Test de 100, caso práctico y ofimática", "Test de 100 y caso práctico de 40"],
          ["Sueldo base 2026", "13.677,00 € al año (12 pagas)", "12.405,60 € al año (12 pagas)"],
          ["Complementos", "Complemento general según tipo de puesto. Específico según ámbito", "Complemento general según tipo de puesto. Específico según ámbito"],
          ["Plazas última convocatoria", "1.155 libres · BOE-A-2025-27053", "425 libres · BOE-A-2025-27053"],
          ["Corte", "Mínimo 30/60. Luego corte por plazas y ámbito", "Mínimo 30/60. Luego corte por plazas y ámbito"],
        ],
        nota: "Sueldo: cuantías SEPG 2026 de Justicia. El complemento general, el específico y las guardias dependen del puesto. Plazas: Orden PJC/1549/2025.",
      },
    ],
    bloques: [
      {
        titulo: "Si tu título es la ESO",
        texto: "Auxilio Judicial es C2 y pide ESO o equivalente. Tramitación es C1 y pide Bachillerato. Con solo la ESO, el camino oficial es Auxilio.",
        temas: "Auxilio Judicial",
      },
      {
        titulo: "Si tienes Bachillerato y se te da bien la ofimática",
        texto: "Tramitación pide 37 temas y un tercer ejercicio de Windows y Microsoft 365. Auxilio no tiene ese ejercicio de ofimática.",
        temas: "Tramitación Procesal",
      },
      {
        titulo: "Si quieres preparar las dos",
        texto: "Los temas 1 a 15 coinciden casi enteros. Estudia ese bloque una vez y separa después el procesal de C1 y la ofimática.",
        temas: "Temario común",
      },
    ],
    errores: [],
    plan: [],
    tests: [
      { oposicion: "tramitacion-procesal", numero: 1, texto: "Tramitación · tema 1" },
      { oposicion: "auxilio-judicial", numero: 1, texto: "Auxilio · tema 1" },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-tramitacion-procesal", texto: "Cómo preparar Tramitación Procesal" },
      { href: "/guias/como-preparar-auxilio-judicial", texto: "Cómo preparar Auxilio Judicial" },
      { href: "/guias/requisitos-tramitacion-procesal", texto: "Requisitos de Tramitación Procesal" },
      { href: "/guias/requisitos-auxilio-judicial", texto: "Requisitos de Auxilio Judicial" },
    ],
    fuentes: [
      "BOE-A-2025-27053, Orden PJC/1549/2025, anexos IV.a, V.a, VI.b y VI.c.",
      "Cuantías SEPG 2026 de Justicia, art. 28.Tres de la Ley 31/2022.",
    ],
    faq: [
      {
        q: "¿Hace falta Bachiller para las dos?",
        a: "No. Tramitación Procesal pide Bachillerato o equivalente. Auxilio Judicial pide Graduado en ESO o equivalente.",
      },
      {
        q: "¿El examen es el mismo día?",
        a: "En el último ciclo, sí: el 3 de octubre de 2026, a las 9:00, y a las 8:00 en Canarias. Lo fijó el BOE para los dos cuerpos.",
      },
      {
        q: "¿Cuántos temas tiene cada una?",
        a: "Tramitación tiene 37 temas. Auxilio Judicial tiene 26. Los temas 1 a 15 coinciden casi enteros.",
      },
      {
        q: "¿Cuál tiene más plazas en la última convocatoria?",
        a: "La Orden PJC/1549/2025 ofreció 1.155 plazas libres de Tramitación y 425 de Auxilio Judicial. El corte de plaza lo marca cada ámbito.",
      },
    ],
  },
  {
    slug: "guardia-civil-vs-policia-local",
    ruta: "/guias/guardia-civil-vs-policia-local",
    titulo: "Guardia Civil vs Policía Local",
    descripcion:
      "Guardia Civil o Policía Local de Andalucía: requisitos, temas, pruebas, sueldo base C1 y cómo se convocan las plazas. Datos oficiales.",
    keywords: [
      "guardia civil o policía local",
      "diferencias guardia civil policía local Andalucía",
      "policía local o guardia civil",
      "requisitos policía local vs guardia civil",
    ],
    h1: "Guardia Civil o Policía Local: cuál te conviene",
    entradilla:
      "Las dos piden pruebas físicas y las dos son C1 a efectos de sueldo base. Cambian el título, la edad, el temario y quién convoca. Compara con el BOE y el Decreto 8/2026.",
    oposicion: "guardia-civil",
    landing: LANDING_OPOSICION["guardia-civil"],
    nombreLanding: "Guardia Civil o Policía Local",
    grupo: "Comparativas",
    tituloBloques: "Cuál te conviene según tu perfil",
    comparativa: {
      nombreA: "Guardia Civil",
      landingA: LANDING_OPOSICION["guardia-civil"],
      nombreB: "Policía Local de Andalucía",
      landingB: LANDING_OPOSICION["policia-local-andalucia"],
      enlaces: [
        { href: LANDING_OPOSICION["guardia-civil"], texto: "Test de Guardia Civil" },
        { href: LANDING_OPOSICION["policia-local-andalucia"], texto: "Test de Policía Local de Andalucía" },
        { href: RUTA_PLAN["guardia-civil"], texto: "Plan de estudio de Guardia Civil" },
        { href: RUTA_PLAN["policia-local-andalucia"], texto: "Plan de estudio de Policía Local" },
        { href: "/convocatorias/guardia-civil", texto: "Convocatoria de Guardia Civil" },
        { href: "/convocatorias/policia-local-andalucia", texto: "Convocatoria de Policía Local" },
        { href: "/calculadora-nota", texto: "Calculadora de nota" },
      ],
    },
    examen: [
      { n: "C1", l: "las dos, sueldo base C1" },
      { n: "25", l: "temas de Guardia Civil" },
      { n: "45", l: "temas de Policía Local" },
      { n: "3.240", l: "plazas GC 2026" },
    ],
    tablas: [
      {
        titulo: "Comparativa oficial",
        columnas: ["Criterio", "Guardia Civil", "Policía Local de Andalucía"],
        filas: [
          ["Grupo", "Cabos y Guardias · C1", "Subgrupo C1"],
          ["Titulación", "Nivel de acceso a Grado Medio · ESO habitual", "Bachiller, Técnico o equivalente"],
          ["Edad", "18 años y no superar 40 en el año de la convocatoria", "18 años. El Decreto no fija un tope de 40"],
          ["Otros requisitos", "Carnet B", "Carnets A2 y B. Compromiso de armas"],
          ["Temas", "25 temas", "45 temas del anexo III del Decreto 8/2026"],
          ["Pruebas", "Conocimientos 0 a 100, baremo, psicotécnicos y psicofísicas", "Cuestionario de 100, caso práctico, físicas y más fases"],
          ["Sueldo base 2026", "10.807,56 € al año (12 pagas) · C1", "10.807,56 € al año (12 pagas) · C1"],
          ["Complementos", "Destino nivel 17. Específico según puesto", "Destino y específico los fija cada ayuntamiento"],
          ["Plazas", "3.240 · BOE-A-2026-9982", "Las fija cada ayuntamiento. No hay un número único"],
          ["Corte", "Mínimo 50/100. Luego baremo y 1,5 por plaza", "Mínimo 5/10 en test y en caso. Corte por municipio"],
        ],
        nota: "Sueldo: tablas SEPG 2026. En Policía Local el destino, el específico y los turnos cambian con el ayuntamiento. No hay una cifra única para Andalucía.",
      },
    ],
    bloques: [
      {
        titulo: "Si tu título es la ESO y no superas 40 años",
        texto: "Guardia Civil pide el nivel de Grado Medio y, en 2026, no superar 40 años. Policía Local de Andalucía pide Bachiller o Técnico.",
        temas: "Guardia Civil",
      },
      {
        titulo: "Si tienes Bachiller y quieres quedarte en Andalucía",
        texto: "Policía Local pide Bachiller o Técnico, carnets A2 y B, y no tiene el tope de 40 años. Cada ayuntamiento convoca sus plazas.",
        temas: "Policía Local de Andalucía",
      },
      {
        titulo: "Si te pesa el temario o el baremo",
        texto: "Guardia Civil tiene 25 temas y suma méritos. Policía Local tiene 45 temas, caso práctico y un mínimo de 5 en test y en caso.",
        temas: "Sistema de acceso",
      },
    ],
    errores: [],
    plan: [],
    tests: [
      { oposicion: "guardia-civil", numero: 1, texto: "Guardia Civil · tema 1" },
      { oposicion: "policia-local-andalucia", numero: 1, texto: "Policía Local · tema 1" },
    ],
    relacionadas: [
      { href: "/guias/como-preparar-guardia-civil", texto: "Cómo preparar Guardia Civil" },
      { href: "/guias/como-preparar-policia-local-andalucia", texto: "Cómo preparar Policía Local" },
      { href: "/guias/requisitos-guardia-civil", texto: "Requisitos de Guardia Civil" },
      { href: "/guias/requisitos-policia-local-andalucia", texto: "Requisitos de Policía Local" },
    ],
    fuentes: [
      "BOE-A-2026-9982, Guardia Civil, bases 1, 2, 3, 5 y 7.",
      "Decreto 8/2026, BOJA núm. 22, y Ley 6/2023.",
      "Tablas SEPG 2026 (RD-ley 14/2025), sueldo base C1.",
    ],
    faq: [
      {
        q: "¿Piden el mismo título Guardia Civil y Policía Local?",
        a: "No. Guardia Civil pide el nivel de acceso a Grado Medio. Policía Local de Andalucía pide Bachiller, Técnico o equivalente, propio del subgrupo C1.",
      },
      {
        q: "¿Hay tope de 40 años en las dos?",
        a: "En las bases de 2026, Guardia Civil pide no superar 40 años en el año de la convocatoria. El Decreto 8/2026 de Policía Local no fija ese tope.",
      },
      {
        q: "¿Quién convoca las plazas?",
        a: "Guardia Civil convoca en el BOE para todo el Estado. Policía Local de Andalucía la convoca cada ayuntamiento, con anuncio en BOP, BOJA y BOE.",
      },
      {
        q: "¿El sueldo base es el mismo?",
        a: "Sí en lo básico: las dos son C1 y el sueldo base 2026 es 10.807,56 € en 12 pagas. En Policía Local el destino y el específico los fija cada ayuntamiento.",
      },
    ],
  },
];
