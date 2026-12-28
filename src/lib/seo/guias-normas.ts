import { LANDING_OPOSICION } from "@/lib/sitio";
import type { GuiaSeo } from "./guias";

export const RUTA_GUIA_LEY_7_1985 = "/guias/ley-7-1985-regimen-local";
export const RUTA_GUIA_TUE = "/guias/tue-derecho-union-europea";
export const RUTA_GUIA_LEY_39_2015 = "/guias/ley-39-2015-procedimiento-administrativo";

/** Guía de estudio enlazada desde la página del test de cada norma. */
export const GUIA_POR_LEY: Record<string, { href: string; texto: string }> = {
  "ley-7-1985": { href: RUTA_GUIA_LEY_7_1985, texto: "Ley 7/1985: lo que cae en el examen" },
  tue: { href: RUTA_GUIA_TUE, texto: "TUE y Derecho de la UE para oposiciones" },
  tfue: { href: RUTA_GUIA_TUE, texto: "TUE y Derecho de la UE para oposiciones" },
  "ley-39-2015": { href: RUTA_GUIA_LEY_39_2015, texto: "Ley 39/2015: lo que cae en el examen" },
};

const ENLACE_LEY_7 = { href: RUTA_GUIA_LEY_7_1985, texto: "Ley 7/1985: lo que cae en el examen" };
const ENLACE_TUE = { href: RUTA_GUIA_TUE, texto: "TUE y Derecho de la UE" };
const ENLACE_LEY_39 = { href: RUTA_GUIA_LEY_39_2015, texto: "Ley 39/2015: lo que cae en el examen" };

/** Guías de normas que se preguntan en varias oposiciones activas. */
export const GUIAS_NORMAS_POR_OPOSICION: Record<string, { href: string; texto: string }[]> = {
  "aux-age": [ENLACE_LEY_39, ENLACE_LEY_7, ENLACE_TUE],
  "admin-age": [ENLACE_LEY_39, ENLACE_LEY_7, ENLACE_TUE],
  "agente-aeat": [ENLACE_LEY_39, ENLACE_LEY_7, ENLACE_TUE],
  "tramitacion-procesal": [ENLACE_LEY_7, ENLACE_TUE],
  "auxilio-judicial": [ENLACE_LEY_7, ENLACE_TUE],
  "policia-nacional": [ENLACE_TUE],
  "guardia-civil": [ENLACE_LEY_39, ENLACE_TUE],
  "policia-local-andalucia": [ENLACE_LEY_7, ENLACE_LEY_39, ENLACE_TUE],
  correos: [],
};

export const GUIAS_NORMAS: GuiaSeo[] = [
  {
    slug: "ley-7-1985-regimen-local",
    ruta: RUTA_GUIA_LEY_7_1985,
    titulo: "Ley 7/1985 en el examen",
    descripcion:
      "Ley 7/1985 de Bases del Régimen Local: entidades, padrón, órganos y servicios. Lo que más se pregunta y test gratis con el artículo del BOE.",
    keywords: [
      "ley 7/1985",
      "test ley 7/1985",
      "ley 7/1985 régimen local",
      "ley de bases de régimen local oposiciones",
    ],
    h1: "Ley 7/1985 de Bases de Régimen Local: lo que cae en el examen",
    entradilla:
      "Si preparas Auxiliar, Administrativo, Hacienda, Justicia o Policía Local, esta ley te sale en el temario. Aquí ves qué artículos mirar y luego pasas al test.",
    oposicion: "aux-age",
    landing: "/test/ley-7-1985",
    nombreLanding: "Ley 7/1985",
    grupo: "Normas del examen",
    tituloBloques: "Estudia la ley por estos bloques",
    tituloPlan: "Un plan de cinco días",
    textoPlan: "No es un calendario oficial. Encaja este bloque en tu plan de estudio.",
    examen: [
      { n: "2 abr", l: "fecha de la Ley 7/1985" },
      { n: "Art. 3", l: "entidades locales territoriales" },
      { n: "5.000", l: "habitantes: umbral de la Junta de Gobierno" },
      { n: "Art. 26", l: "servicios mínimos del municipio" },
    ],
    bloques: [
      {
        titulo: "Qué es una entidad local",
        texto: "El municipio es la entidad local básica. Tiene territorio, población y organización. La provincia y la isla también son territoriales.",
        temas: "Arts. 1, 3 y 11",
      },
      {
        titulo: "Padrón y vecinos",
        texto: "Te inscribes en el municipio donde resides. El padrón prueba el domicilio. El ayuntamiento lo forma, lo revisa y lo custodia.",
        temas: "Arts. 15 a 17",
      },
      {
        titulo: "Órganos del ayuntamiento",
        texto: "Alcalde, tenientes y Pleno existen siempre. La Junta de Gobierno Local es obligatoria si el municipio supera 5.000 habitantes.",
        temas: "Arts. 19 a 22",
      },
      {
        titulo: "Competencias y servicios",
        texto: "El art. 25 lista materias propias. El art. 26 fija servicios mínimos según la población: 5.000, 20.000 y 50.000 habitantes.",
        temas: "Arts. 25 y 26",
      },
      {
        titulo: "Pleno y mayorías",
        texto: "El Pleno se reúne cada mes, cada dos o cada tres, según habitantes. La regla general es mayoría simple. Algunas materias piden absoluta.",
        temas: "Arts. 46 y 47",
      },
      {
        titulo: "Municipios de gran población",
        texto: "El título X se aplica, entre otros, a municipios de más de 250.000 habitantes y a capitales de provincia de más de 175.000.",
        temas: "Art. 121",
      },
    ],
    tablas: [
      {
        titulo: "Cifras que más se preguntan",
        columnas: ["Dato", "Qué dice la ley", "Artículo"],
        filas: [
          ["Entidades territoriales", "Municipio, provincia e isla (Baleares y Canarias)", "3.1"],
          ["Elementos del municipio", "Territorio, población y organización", "11.2"],
          ["Nuevo municipio", "Núcleos diferenciados de al menos 4.000 habitantes", "13.2"],
          ["Junta de Gobierno Local", "Obligatoria si hay más de 5.000 habitantes", "20.1.b"],
          ["Pleno ordinario", "Cada mes si hay más de 20.000 habitantes", "46.2.a"],
          ["Gran población", "Más de 250.000 habitantes, con otros supuestos", "121.1.a"],
        ],
        nota: "Texto consolidado del BOE. Contrasta siempre el artículo vigente: la ley se ha reformado varias veces.",
      },
      {
        titulo: "Servicios mínimos del artículo 26",
        columnas: ["Población", "Servicios que se añaden"],
        filas: [
          ["Todos los municipios", "Alumbrado, cementerio, residuos, limpieza, agua, alcantarillado, acceso y pavimentación"],
          ["Más de 5.000", "Parque público, biblioteca y tratamiento de residuos"],
          ["Más de 20.000", "Protección civil, servicios sociales, incendios e instalaciones deportivas"],
          ["Más de 50.000", "Transporte colectivo urbano y medio ambiente urbano"],
        ],
        nota: "Son servicios mínimos. El municipio puede prestar más, dentro de sus competencias.",
      },
    ],
    errores: [
      { t: "Mezclar territoriales y no territoriales", d: "Municipio, provincia e isla son territoriales. Comarca, área metropolitana y mancomunidad también son entidades locales, pero no territoriales." },
      { t: "Confundir 5.000 con 20.000", d: "La Junta de Gobierno mira 5.000 habitantes. El Pleno mensual mira 20.000. No uses el mismo umbral para todo." },
      { t: "Estudiar solo el municipio", d: "También caen provincia, padrón, mayorías del Pleno y el título X. Reparte el tiempo." },
      { t: "Hacer test sin abrir el artículo", d: "Si fallas el 3.1 o el 26, relee ese precepto. El resumen no basta cuando el enunciado copia la ley." },
    ],
    plan: [
      { t: "Día 1", d: "Arts. 1 a 11: autonomía, entidades y elementos del municipio. Luego diez preguntas." },
      { t: "Día 2", d: "Padrón, arts. 15 a 18. Ficha corta de datos obligatorios y del concepto de vecino." },
      { t: "Día 3", d: "Organización: arts. 19 a 22. Dibuja qué órgano existe siempre y cuál depende de la población." },
      { t: "Día 4", d: "Arts. 25 y 26. Aprende los tramos de servicios mínimos con una tabla, no de memoria suelta." },
      { t: "Día 5", d: "Pleno, mayorías y gran población. Cierra con el test de la Ley 7/1985." },
    ],
    tests: [
      { oposicion: "aux-age", numero: 9, texto: "Auxiliar · tema 9 · Administración local" },
      { oposicion: "admin-age", numero: 10, texto: "Administrativo · tema 10 · Organización territorial" },
      { oposicion: "policia-local-andalucia", numero: 8, texto: "Policía Local · tema 8 · Entidades locales" },
      { oposicion: "agente-aeat", numero: 4, texto: "Agente de Hacienda · tema 4 · Entidades locales" },
    ],
    faq: [
      {
        q: "¿Qué es la Ley 7/1985?",
        a: "Es la Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local. Fija el marco común de municipios, provincias e islas. El texto consolidado está en el BOE.",
      },
      {
        q: "¿En qué oposiciones entra?",
        a: "Entra en Auxiliar, Administrativo, Agente de Hacienda, Tramitación Procesal, Auxilio Judicial y Policía Local de Andalucía, según el temario de cada programa.",
      },
      {
        q: "¿Dónde hago el test de la Ley 7/1985?",
        a: "En el test de la Ley 7/1985 de esta web. Hay preguntas gratis, con la explicación y el artículo. Hasta tres tandas de diez sin registrarte.",
      },
      {
        q: "¿Puedo practicar ya con test?",
        a: "Sí. Abre el test de la ley o el tema de tu oposición. Cada respuesta cita el artículo del BOE.",
      },
    ],
    relacionadas: [
      { href: "/test/ley-7-1985", texto: "Test de la Ley 7/1985" },
      { href: RUTA_GUIA_LEY_39_2015, texto: "Ley 39/2015: lo que cae en el examen" },
      { href: RUTA_GUIA_TUE, texto: "TUE y Derecho de la UE" },
      { href: LANDING_OPOSICION["aux-age"], texto: "Test de Auxiliar Administrativo" },
      { href: LANDING_OPOSICION["policia-local-andalucia"], texto: "Test de Policía Local de Andalucía" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/plan-estudio/policia-local-andalucia", texto: "Plan de estudio de Policía Local" },
      { href: "/convocatorias/auxiliar-administrativo", texto: "Convocatoria de Auxiliar Administrativo" },
      { href: "/convocatorias/policia-local-andalucia", texto: "Convocatoria de Policía Local" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
    ],
    fuentes: [
      "Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local. BOE-A-1985-5392.",
      "Texto consolidado del BOE. Última actualización publicada el 3 de octubre de 2026.",
      "Temarios de las convocatorias vigentes de cada oposición, publicados en el BOE o en el boletín autonómico.",
    ],
  },
  {
    slug: "tue-derecho-union-europea",
    ruta: RUTA_GUIA_TUE,
    titulo: "TUE para oposiciones",
    descripcion:
      "TUE y Derecho de la UE para oposiciones: valores, instituciones y plazos. Distingue el TUE del TFUE y practica el test con el artículo.",
    keywords: [
      "test tue",
      "tue oposiciones",
      "tratado de la unión europea oposiciones",
      "derecho de la unión europea test",
    ],
    h1: "TUE y Derecho de la UE para oposiciones",
    entradilla:
      "El Tratado de la Unión Europea entra en casi todas las oposiciones activas de esta web. Aquí separas el TUE del TFUE y ves qué instituciones caen.",
    oposicion: "aux-age",
    landing: "/test/tue",
    nombreLanding: "TUE",
    grupo: "Normas del examen",
    tituloBloques: "Estudia el TUE por estos bloques",
    tituloPlan: "Un plan de cinco días",
    textoPlan: "No es un calendario oficial. Encaja este bloque en tu plan de estudio.",
    examen: [
      { n: "7", l: "instituciones del artículo 13 TUE" },
      { n: "5 años", l: "mandato del Parlamento y de la Comisión" },
      { n: "55 %", l: "de miembros para la mayoría cualificada" },
      { n: "2 años", l: "plazo de retirada si no hay acuerdo" },
    ],
    bloques: [
      {
        titulo: "Valores y objetivos",
        texto: "El art. 2 lista dignidad, libertad, democracia, igualdad, Estado de Derecho y derechos humanos. El art. 3 fija los objetivos, incluido el mercado interior.",
        temas: "TUE arts. 2 y 3",
      },
      {
        titulo: "Las siete instituciones",
        texto: "Parlamento, Consejo Europeo, Consejo, Comisión, Tribunal de Justicia, Banco Central Europeo y Tribunal de Cuentas. El art. 13 las nombra todas.",
        temas: "TUE art. 13",
      },
      {
        titulo: "Parlamento y Consejo Europeo",
        texto: "El Parlamento legisla con el Consejo y elige al presidente de la Comisión. El Consejo Europeo da impulsos y no legisla.",
        temas: "TUE arts. 14 y 15",
      },
      {
        titulo: "Consejo y Comisión",
        texto: "El Consejo reúne a un ministro por Estado. Desde 2014 la mayoría cualificada es 55 % de miembros y 65 % de población. La Comisión vela por los Tratados.",
        temas: "TUE arts. 16 y 17",
      },
      {
        titulo: "Adhesión y retirada",
        texto: "Un Estado europeo que respete el art. 2 puede pedir el ingreso. La retirada se notifica al Consejo Europeo. Si no hay acuerdo, los Tratados dejan de aplicarse a los dos años.",
        temas: "TUE arts. 49 y 50",
      },
      {
        titulo: "Qué deja el TUE al TFUE",
        texto: "El TUE dibuja las instituciones. El detalle del Banco Central, el Tribunal de Cuentas y muchos procedimientos está en el TFUE. No mezcles los dos tests.",
        temas: "TUE art. 13.3 · TFUE",
      },
    ],
    tablas: [
      {
        titulo: "TUE y TFUE: no los confundas",
        columnas: ["Pregunta", "TUE", "TFUE"],
        filas: [
          ["Qué regula", "Valores, objetivos e instituciones", "Competencias, políticas y detalle institucional"],
          ["Valor jurídico", "Los dos Tratados tienen el mismo valor", "Los dos Tratados tienen el mismo valor"],
          ["Dónde practicar", "Test TUE de esta web", "Test TFUE de esta web"],
          ["Versión que usamos", "DOUE C 202 de 7.6.2016", "DOUE C 202 de 7.6.2016"],
        ],
        nota: "Si buscas «test TUE», empieza por el Tratado de la Unión Europea. El TFUE es otro tratado.",
      },
      {
        titulo: "Instituciones del artículo 13 TUE",
        columnas: ["Institución", "Idea clave para el test", "Artículo"],
        filas: [
          ["Parlamento Europeo", "Representa a los ciudadanos. Mandato de 5 años. Tope: 750 diputados más el presidente", "14"],
          ["Consejo Europeo", "Jefes de Estado o de Gobierno. No ejerce función legislativa", "15"],
          ["Consejo", "Un representante de rango ministerial por Estado", "16"],
          ["Comisión Europea", "Promueve el interés general. Mandato de 5 años", "17"],
          ["Tribunal de Justicia", "Garantiza el Derecho en la interpretación de los Tratados", "19"],
          ["BCE y Tribunal de Cuentas", "El detalle está en el TFUE", "13.3"],
        ],
      },
    ],
    errores: [
      { t: "Estudiar el TFUE cuando buscas el TUE", d: "Son dos tratados. El TUE es más corto y cae por instituciones, valores y plazos. El TFUE desarrolla competencias y procedimientos." },
      { t: "Olvidar el Banco Central y el Tribunal de Cuentas", d: "El art. 13 lista siete instituciones. Muchos resúmenes se quedan en cinco." },
      { t: "Decir que el Consejo Europeo legisla", d: "El art. 15.1 lo dice claro: no ejerce función legislativa. Quien legisla con el Parlamento es el Consejo." },
      { t: "Memorizar cifras sin el artículo", d: "750 diputados, 55 % y 65 %, cinco años: ábrelos en el TUE. El examen copia el número." },
    ],
    plan: [
      { t: "Día 1", d: "Arts. 1 a 6: valores, objetivos y principios. Test corto al terminar." },
      { t: "Día 2", d: "Art. 13 y fichas de las siete instituciones. Una frase por institución." },
      { t: "Día 3", d: "Arts. 14 a 17: Parlamento, Consejo Europeo, Consejo y Comisión." },
      { t: "Día 4", d: "Arts. 49 y 50, más el Alto Representante del art. 18. Luego el test TUE." },
      { t: "Día 5", d: "Repasa fallos y, si tu temario lo pide, abre el test TFUE." },
    ],
    tests: [
      { oposicion: "aux-age", numero: 10, texto: "Auxiliar · tema 10 · Unión Europea" },
      { oposicion: "admin-age", numero: 11, texto: "Administrativo · tema 11 · Unión Europea" },
      { oposicion: "policia-nacional", numero: 4, texto: "Policía Nacional · tema 4 · Unión Europea" },
      { oposicion: "guardia-civil", numero: 5, texto: "Guardia Civil · tema 5 · Unión Europea" },
    ],
    faq: [
      {
        q: "¿Qué es el TUE?",
        a: "Es el Tratado de la Unión Europea. Junto con el TFUE, es uno de los dos Tratados en los que se fundamenta la Unión. Usamos la versión consolidada del DOUE C 202 de 7 de junio de 2016.",
      },
      {
        q: "¿El TUE y el TFUE son lo mismo?",
        a: "No. Tienen el mismo valor jurídico, pero no el mismo contenido. El TUE trata valores, objetivos e instituciones. El TFUE desarrolla el funcionamiento de la Unión.",
      },
      {
        q: "¿Dónde hago el test TUE?",
        a: "En el test TUE de esta web. El test del TFUE es otra página. Los dos son gratis, con la explicación y el artículo.",
      },
      {
        q: "¿En qué oposiciones entra el Derecho de la UE?",
        a: "En Auxiliar, Administrativo, Hacienda, Justicia, Policía Nacional, Guardia Civil y Policía Local de Andalucía, según el temario de cada programa.",
      },
    ],
    relacionadas: [
      { href: "/test/tue", texto: "Test TUE" },
      { href: "/test/tfue", texto: "Test TFUE" },
      { href: RUTA_GUIA_LEY_39_2015, texto: "Ley 39/2015: lo que cae en el examen" },
      { href: RUTA_GUIA_LEY_7_1985, texto: "Ley 7/1985: lo que cae en el examen" },
      { href: LANDING_OPOSICION["aux-age"], texto: "Test de Auxiliar Administrativo" },
      { href: LANDING_OPOSICION["policia-nacional"], texto: "Test de Policía Nacional" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/plan-estudio/policia-nacional", texto: "Plan de estudio de Policía Nacional" },
      { href: "/convocatorias/auxiliar-administrativo", texto: "Convocatoria de Auxiliar Administrativo" },
      { href: "/convocatorias/policia-nacional", texto: "Convocatoria de Policía Nacional" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
    ],
    fuentes: [
      "Tratado de la Unión Europea, versión consolidada, DOUE C 202 de 7.6.2016.",
      "Tratado de Funcionamiento de la Unión Europea, versión consolidada, DOUE C 202 de 7.6.2016.",
      "EUR-Lex: textos consolidados de los Tratados.",
    ],
  },
  {
    slug: "ley-39-2015-procedimiento-administrativo",
    ruta: RUTA_GUIA_LEY_39_2015,
    titulo: "Ley 39/2015 en el examen",
    descripcion:
      "Ley 39/2015 del Procedimiento Administrativo: plazos, silencio, recursos y registro. Lo que cae en el examen y test gratis con el BOE.",
    keywords: [
      "ley 39/2015",
      "test ley 39/2015",
      "procedimiento administrativo común oposiciones",
      "ley 39/2015 plazos silencio recursos",
    ],
    h1: "Ley 39/2015: lo que cae en el examen",
    entradilla:
      "El procedimiento administrativo se pregunta con plazos y silencios. Aquí tienes el mapa de la Ley 39/2015 y el test con el artículo del BOE.",
    oposicion: "aux-age",
    landing: "/test/ley-39-2015",
    nombreLanding: "Ley 39/2015",
    grupo: "Normas del examen",
    tituloBloques: "Estudia la ley por estos bloques",
    tituloPlan: "Un plan de cinco días",
    textoPlan: "No es un calendario oficial. Encaja este bloque en tu plan de estudio.",
    examen: [
      { n: "3 meses", l: "plazo máximo si la norma no fija otro" },
      { n: "10 días", l: "para subsanar la solicitud" },
      { n: "1 mes", l: "para alzada o reposición, si el acto es expreso" },
      { n: "Art. 16", l: "registro electrónico y lugares de presentación" },
    ],
    bloques: [
      {
        titulo: "Quién se relaciona por internet",
        texto: "La persona física elige canal, salvo obligación. Personas jurídicas, profesionales colegiados y empleados públicos, en su condición, van por medios electrónicos.",
        temas: "Art. 14",
      },
      {
        titulo: "Registro y solicitud",
        texto: "Cada Administración tiene un Registro Electrónico General. Si falta un requisito, te dan diez días para subsanar.",
        temas: "Arts. 16 y 68",
      },
      {
        titulo: "Plazos hábiles",
        texto: "Si el plazo va en días, son hábiles: no cuentan sábados, domingos ni festivos. El cómputo empieza al día siguiente de la notificación.",
        temas: "Art. 30",
      },
      {
        titulo: "Resolver y silencio",
        texto: "La Administración debe resolver y notificar. Si la norma no fija plazo, son tres meses. El máximo no puede pasar de seis, salvo ley o Derecho de la UE.",
        temas: "Arts. 21 y 24",
      },
      {
        titulo: "Recursos",
        texto: "Alzada y reposición: un mes si el acto es expreso. La alzada se resuelve en tres meses. La reposición, en uno. Luego queda el contencioso.",
        temas: "Arts. 122 a 124",
      },
      {
        titulo: "Notificación",
        texto: "El acto se notifica a quien tenga derecho. Sin notificación válida, el plazo para recurrir no corre igual. Lee el art. 40 con calma.",
        temas: "Art. 40",
      },
    ],
    tablas: [
      {
        titulo: "Plazos que más se preguntan",
        columnas: ["Trámite", "Plazo", "Artículo"],
        filas: [
          ["Resolver si la norma no fija plazo", "3 meses", "21.3"],
          ["Tope general del plazo máximo", "6 meses, salvo ley o Derecho de la UE", "21.2"],
          ["Subsanar la solicitud", "10 días", "68.1"],
          ["Recurso de alzada, acto expreso", "1 mes para interponerlo", "122.1"],
          ["Resolver la alzada", "3 meses", "122.2"],
          ["Recurso de reposición, acto expreso", "1 mes para interponerlo", "124.1"],
          ["Resolver la reposición", "1 mes", "124.2"],
        ],
        nota: "Texto consolidado del BOE. Si una ley especial fija otro plazo, manda esa ley.",
      },
    ],
    errores: [
      { t: "Contar sábados en un plazo de días", d: "En la Ley 39/2015 los días son hábiles, salvo que una ley diga que son naturales. El art. 30 lo deja claro." },
      { t: "Creer que todo silencio estima", d: "En procedimientos a solicitud, la regla es estimar. Hay excepciones legales, y los recursos tienen su propio régimen." },
      { t: "Mezclar alzada y reposición", d: "La alzada va al superior. La reposición es potestativa y va al mismo órgano, si el acto agota la vía administrativa." },
      { t: "Hacer test sin el artículo", d: "Los plazos se copian del BOE. Si fallas un mes o diez días, relee el precepto antes de seguir." },
    ],
    plan: [
      { t: "Día 1", d: "Arts. 14 y 16: canal electrónico y registro. Diez preguntas al terminar." },
      { t: "Día 2", d: "Arts. 21, 24 y 30: resolver, silencio y cómputo de plazos." },
      { t: "Día 3", d: "Solicitud y subsanación: arts. 66 y 68. Ficha de diez días." },
      { t: "Día 4", d: "Recursos: arts. 112 y 121 a 125. Tabla de plazos de alzada y reposición." },
      { t: "Día 5", d: "Repaso de fallos y test de la Ley 39/2015." },
    ],
    tests: [
      { oposicion: "aux-age", numero: 11, texto: "Auxiliar · tema 11 · Procedimiento administrativo" },
      { oposicion: "admin-age", numero: 16, texto: "Administrativo · tema 16 · Fuentes del derecho" },
      { oposicion: "agente-aeat", numero: 10, texto: "Agente de Hacienda · tema 10 · Procedimiento administrativo" },
      { oposicion: "policia-local-andalucia", numero: 11, texto: "Policía Local · tema 11 · Procedimiento administrativo" },
    ],
    faq: [
      {
        q: "¿Qué regula la Ley 39/2015?",
        a: "El procedimiento administrativo común de las Administraciones Públicas: interesados, plazos, silencio, registro, notificación y recursos. El texto consolidado está en el BOE.",
      },
      {
        q: "¿En qué oposiciones entra?",
        a: "Entra, entre otras, en Auxiliar, Administrativo, Agente de Hacienda, Guardia Civil y Policía Local de Andalucía, según el temario de cada programa.",
      },
      {
        q: "¿Dónde hago el test de la Ley 39/2015?",
        a: "En el test de la Ley 39/2015 de esta web. Hay preguntas gratis, con la explicación y el artículo del BOE.",
      },
      {
        q: "¿Puedo practicar ya con test?",
        a: "Sí. Abre el test de la ley o el tema de procedimiento de tu oposición. Hasta tres tandas de diez sin registrarte.",
      },
    ],
    relacionadas: [
      { href: "/test/ley-39-2015", texto: "Test de la Ley 39/2015" },
      { href: RUTA_GUIA_LEY_7_1985, texto: "Ley 7/1985: lo que cae en el examen" },
      { href: RUTA_GUIA_TUE, texto: "TUE y Derecho de la UE" },
      { href: LANDING_OPOSICION["aux-age"], texto: "Test de Auxiliar Administrativo" },
      { href: LANDING_OPOSICION["admin-age"], texto: "Test de Administrativo del Estado" },
      { href: "/plan-estudio/auxiliar-administrativo", texto: "Plan de estudio de Auxiliar Administrativo" },
      { href: "/plan-estudio/administrativo-estado", texto: "Plan de estudio de Administrativo" },
      { href: "/convocatorias/auxiliar-administrativo", texto: "Convocatoria de Auxiliar Administrativo" },
      { href: "/convocatorias/administrativo-estado", texto: "Convocatoria de Administrativo" },
      { href: "/calculadora-nota", texto: "Calculadora de nota de oposición" },
      { href: "/guias/como-preparar-auxiliar-administrativo", texto: "Cómo preparar Auxiliar AGE" },
    ],
    fuentes: [
      "Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas. BOE-A-2015-10565.",
      "Texto consolidado del BOE. Última actualización publicada el 6 de noviembre de 2024.",
      "Temarios de las convocatorias vigentes de cada oposición.",
    ],
  },
];
