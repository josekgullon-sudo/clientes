import { LANDING_OPOSICION, type SlugLanding } from "@/lib/sitio";

export type ClaveCalculadora = SlugLanding | "personalizada";

export type PresetCalculadora = {
  id: ClaveCalculadora;
  nombre: string;
  preguntas: number;
  opciones: number;
  /** Fracción del acierto que resta cada error. 1/3, 1/4 o 1/2. */
  penalizacion: number;
  etiquetaPenalizacion: string;
  escala: number;
  etiquetaEscala: string;
  landing: string | null;
  oposicion: SlugLanding | null;
  notaAjuste: string;
  fuente: string;
};

export const PRESETS_CALCULADORA: PresetCalculadora[] = [
  {
    id: "aux-age",
    nombre: "Auxiliar Administrativo",
    preguntas: 110,
    opciones: 4,
    penalizacion: 1 / 3,
    etiquetaPenalizacion: "1/3",
    escala: 50,
    etiquetaEscala: "sobre 50",
    landing: LANDING_OPOSICION["aux-age"],
    oposicion: "aux-age",
    notaAjuste: "El examen real junta 110 preguntas. Si tu convocatoria cambia el número o la penalización, ajústalos aquí.",
    fuente: "BOE-A-2025-26262, anexo I. Cada error resta un tercio.",
  },
  {
    id: "admin-age",
    nombre: "Administrativo del Estado",
    preguntas: 70,
    opciones: 4,
    penalizacion: 1 / 3,
    etiquetaPenalizacion: "1/3",
    escala: 50,
    etiquetaEscala: "sobre 50",
    landing: LANDING_OPOSICION["admin-age"],
    oposicion: "admin-age",
    notaAjuste: "Aquí calculas el cuestionario de 70 preguntas. El supuesto son otras 20, con la misma penalización. Ajusta si tu convocatoria cambia.",
    fuente: "BOE-A-2025-26262, anexo III. Cada error resta un tercio. La primera parte se califica de 0 a 50.",
  },
  {
    id: "agente-aeat",
    nombre: "Agente de Hacienda",
    preguntas: 80,
    opciones: 4,
    penalizacion: 1 / 4,
    etiquetaPenalizacion: "1/4",
    escala: 10,
    etiquetaEscala: "sobre 10",
    landing: LANDING_OPOSICION["agente-aeat"],
    oposicion: "agente-aeat",
    notaAjuste: "El primer ejercicio son 80 preguntas. Si tu convocatoria cambia el número o la penalización, ajústalos aquí.",
    fuente: "BOE-A-2025-27056. Cada error resta un cuarto. Nota de 0 a 10.",
  },
  {
    id: "tramitacion-procesal",
    nombre: "Tramitación Procesal",
    preguntas: 100,
    opciones: 4,
    penalizacion: 1 / 4,
    etiquetaPenalizacion: "1/4",
    escala: 60,
    etiquetaEscala: "sobre 60",
    landing: LANDING_OPOSICION["tramitacion-procesal"],
    oposicion: "tramitacion-procesal",
    notaAjuste: "El primer ejercicio son 100 preguntas. El acierto suma 0,60 y el error resta 0,15. Ajusta si tu convocatoria cambia.",
    fuente: "BOE-A-2025-27053, anexo IV.a. Cada error resta un cuarto. Nota de 0 a 60.",
  },
  {
    id: "auxilio-judicial",
    nombre: "Auxilio Judicial",
    preguntas: 100,
    opciones: 4,
    penalizacion: 1 / 4,
    etiquetaPenalizacion: "1/4",
    escala: 60,
    etiquetaEscala: "sobre 60",
    landing: LANDING_OPOSICION["auxilio-judicial"],
    oposicion: "auxilio-judicial",
    notaAjuste: "El primer ejercicio son 100 preguntas. El acierto suma 0,60 y el error resta 0,15. Ajusta si tu convocatoria cambia.",
    fuente: "BOE-A-2025-27053, anexo V.a. Cada error resta un cuarto. Nota de 0 a 60.",
  },
  {
    id: "policia-nacional",
    nombre: "Policía Nacional",
    preguntas: 100,
    opciones: 3,
    penalizacion: 1 / 2,
    etiquetaPenalizacion: "1/2",
    escala: 10,
    etiquetaEscala: "sobre 10",
    landing: LANDING_OPOSICION["policia-nacional"],
    oposicion: "policia-nacional",
    notaAjuste:
      "En el examen oficial cada pregunta tiene tres opciones y el error resta la mitad. Aquí los test usan cuatro opciones y restan un tercio, que es la penalización equivalente. Ajusta si tu convocatoria cambia.",
    fuente: "BOE-A-2026-15055. Fórmula [A − E/(n−1)] · 10/P, con n = 3.",
  },
  {
    id: "guardia-civil",
    nombre: "Guardia Civil",
    preguntas: 100,
    opciones: 4,
    penalizacion: 1 / 3,
    etiquetaPenalizacion: "1/3",
    escala: 100,
    etiquetaEscala: "sobre 100",
    landing: LANDING_OPOSICION["guardia-civil"],
    oposicion: "guardia-civil",
    notaAjuste:
      "Aquí calculas las 100 preguntas de conocimientos generales. El mínimo oficial es 50 sobre 100. Ortografía, gramática e inglés van aparte. Ajusta si tu convocatoria cambia.",
    fuente: "BOE-A-2026-9982, base 7.3. Fórmula Y/T · (A − E/(N−1)), con N = 4. Cada error resta un tercio.",
  },
  {
    id: "policia-local-andalucia",
    nombre: "Policía Local Andalucía",
    preguntas: 100,
    opciones: 4,
    penalizacion: 1 / 3,
    etiquetaPenalizacion: "1/3",
    escala: 10,
    etiquetaEscala: "sobre 10",
    landing: LANDING_OPOSICION["policia-local-andalucia"],
    oposicion: "policia-local-andalucia",
    notaAjuste:
      "Aquí calculas el cuestionario de 100 preguntas, sobre 10. El Decreto 8/2026 penaliza los errores y deja la fracción a cada convocatoria. Usamos un tercio, que es lo habitual con cuatro opciones. El caso práctico va aparte. Ajusta si tu convocatoria cambia.",
    fuente: "Decreto 8/2026, art. 20.2.b. 100 preguntas, cuatro opciones, nota de 0 a 10. Penalización típica de un tercio.",
  },
  {
    id: "correos",
    nombre: "Correos",
    preguntas: 100,
    opciones: 4,
    penalizacion: 0,
    etiquetaPenalizacion: "0",
    escala: 60,
    etiquetaEscala: "sobre 60",
    landing: LANDING_OPOSICION.correos,
    oposicion: "correos",
    notaAjuste:
      "Aquí calculas las 100 preguntas: 90 de temario y 10 psicotécnicas. En la última convocatoria el error no restaba y cada acierto valía 0,60. Ajusta si tu convocatoria cambia.",
    fuente: "Primer desarrollo de bases de 14 de octubre de 2022. 100 preguntas, 110 minutos, sin penalización. Nota de 0 a 60.",
  },
  {
    id: "personalizada",
    nombre: "Personalizada",
    preguntas: 100,
    opciones: 4,
    penalizacion: 1 / 3,
    etiquetaPenalizacion: "1/3",
    escala: 10,
    etiquetaEscala: "sobre 10",
    landing: null,
    oposicion: null,
    notaAjuste: "Elige tú el número de preguntas, las opciones y la penalización. Sirve si tu convocatoria no coincide con las de esta web.",
    fuente: "La penalización habitual es 1/(opciones − 1): un tercio con cuatro opciones, un medio con tres.",
  },
];

export const FAQ_CALCULADORA = [
  {
    q: "¿Cómo se calcula la nota con penalización?",
    a: "Restas a los aciertos una fracción de cada error. Con cuatro opciones suele ser un tercio o un cuarto. El blanco no suma ni resta. Luego pasas esa puntuación directa a la escala del ejercicio: 10, 50 o 60, según el cuerpo.",
  },
  {
    q: "¿Puedo cambiar el número de preguntas?",
    a: "Sí. Cada oposición carga el formato de la última convocatoria. Si la tuya cambia el número de preguntas o la penalización, ajústalos en la calculadora.",
  },
  {
    q: "¿Por qué Policía resta un medio?",
    a: "El examen oficial de Policía Nacional tiene tres opciones. Cada error resta la mitad. En esta web los test tienen cuatro opciones y restan un tercio, que es la penalización equivalente.",
  },
  {
    q: "¿La nota de corte es un 5?",
    a: "No siempre. Un 5 sobre 10 es una referencia útil. El mínimo real lo marca cada convocatoria y, a veces, el tribunal con las plazas de ese año. No copies la nota de corte del año anterior.",
  },
  {
    q: "¿Puedo practicar el test de mi oposición?",
    a: "Sí. Elige la oposición, mira tu nota y abre un test gratis. Hasta tres tandas de diez, con la explicación y el artículo, sin registrarte.",
  },
];

export const INDICE_CALCULADORA = {
  titulo: "Calculadora nota oposición",
  descripcion:
    "Calculadora de nota: aciertos, fallos y penalización de Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos.",
  ruta: "/calculadora-nota",
};

export function presetPorId(id: string): PresetCalculadora {
  return PRESETS_CALCULADORA.find((p) => p.id === id) ?? PRESETS_CALCULADORA[0];
}

export function penalizacionPorOpciones(opciones: number): number {
  const n = Math.max(2, Math.floor(opciones));
  return 1 / (n - 1);
}

function entero(n: number, min: number, max: number) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export type EntradaNota = {
  preguntas: number;
  aciertos: number;
  fallos: number;
  blancos?: number;
  penalizacion: number;
  escala: number;
};

export type ObjetivoNota = {
  nota: 5 | 7 | 8;
  alcanzado: boolean;
  aciertosMas: number;
  posible: boolean;
};

export type ResultadoNota = {
  preguntas: number;
  aciertos: number;
  fallos: number;
  blancos: number;
  penalizacion: number;
  puntosAciertos: number;
  puntosFallos: number;
  netas: number;
  nota10: number;
  puntuacion: number;
  escala: number;
  objetivos: ObjetivoNota[];
};

/** Nota de un test con penalización. El blanco no suma ni resta. */
export function calcularNota(entrada: EntradaNota): ResultadoNota {
  const preguntas = entero(entrada.preguntas, 1, 300);
  const aciertos = entero(entrada.aciertos, 0, preguntas);
  const fallos = entero(entrada.fallos, 0, preguntas - aciertos);
  const blancosMax = preguntas - aciertos - fallos;
  const blancos = entrada.blancos === undefined ? blancosMax : entero(entrada.blancos, 0, blancosMax);
  const penalizacion = Number.isFinite(entrada.penalizacion) ? Math.max(0, entrada.penalizacion) : 0;
  const escala = Number.isFinite(entrada.escala) && entrada.escala > 0 ? entrada.escala : 10;
  const puntosAciertos = aciertos;
  const puntosFallos = fallos * penalizacion;
  const netas = puntosAciertos - puntosFallos;
  const nota10 = (netas / preguntas) * 10;
  const puntuacion = (netas / preguntas) * escala;
  const objetivos: ObjetivoNota[] = ([5, 7, 8] as const).map((nota) => {
    const netasObjetivo = (nota / 10) * preguntas;
    const faltan = netasObjetivo - netas;
    if (faltan <= 1e-9) return { nota, alcanzado: true, aciertosMas: 0, posible: true };
    const aciertosMas = Math.ceil(faltan - 1e-9);
    return { nota, alcanzado: false, aciertosMas, posible: aciertosMas <= blancos };
  });
  return {
    preguntas,
    aciertos,
    fallos,
    blancos,
    penalizacion,
    puntosAciertos,
    puntosFallos,
    netas,
    nota10,
    puntuacion,
    escala,
    objetivos,
  };
}

export function formatearNota(n: number, decimales = 2): string {
  return n.toLocaleString("es-ES", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}
