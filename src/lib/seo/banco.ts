import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { esquemaArchivo, esquemaLey, esquemaOposicion, type Pregunta } from "@/lib/preguntas/esquema";
import type { PreguntaTest } from "@/lib/test/tipos";
import { elegirMuestraPublica, slugTema, type RutaPublica } from "./seleccion";
import { descripcionLey, descripcionTema } from "./metadatos";
import { MATERIAS, MINIMO_MATERIA, materiaPorSlug, type MateriaPublica } from "./materias";
import { h1Ley } from "./textos";
import { tituloCorto } from "@/lib/tema";

export type PreguntaPublica = PreguntaTest & { dificultad: 1 | 2 | 3 };

type LeyInfo = { slug: string; nombre: string; nombreCorto: string; fecha: string | null };
type TemaInfo = { numero: number; bloque: string; titulo: string; slug: string; oposicion?: string };

/** Oposiciones con páginas públicas propias, además del Auxiliar (que conserva sus páginas de siempre). */
const PREFIJO_OPOSICION: Record<string, string> = {
  "admin-age": "administrativo",
  "agente-aeat": "agente-hacienda",
  "tramitacion-procesal": "tramitacion-procesal",
  "auxilio-judicial": "auxilio-judicial",
  "policia-nacional": "policia",
  "guardia-civil": "guardia-civil",
  "policia-local-andalucia": "policia-local-andalucia",
  correos: "correos",
};

export type OposicionPublica = {
  slug: string;
  nombre: string;
  corto: string;
  penalizacion: string;
  convocatoria: string | null;
};

export type PaginaPublica = {
  slug: string;
  tipo: "ley" | "tema" | "demo" | "materia";
  titulo: string;
  h1: string;
  descripcion: string;
  ley: LeyInfo | null;
  tema: TemaInfo | null;
  preguntas: PreguntaPublica[];
  totalBanco: number;
  articulos: { articulo: string; veces: number }[];
  temasRelacionados: TemaInfo[];
  leyesRelacionadas: LeyInfo[];
  siguiente: { href: string; texto: string } | null;
  anterior: { href: string; texto: string } | null;
  enPreparacion: boolean;
  /** Página de un tema de una oposición distinta del Auxiliar. */
  oposicion: OposicionPublica | null;
  /** Páginas de una norma que no es del Auxiliar: oposiciones donde se pregunta. */
  oposiciones: string[];
  /** Oposiciones donde entra esta página, para el enlazado interno. */
  dondeSePregunta: string[];
  /** Subpáginas de un hub (psicotécnicos, ofimática). */
  variantes: { slug: string; nombre: string; total: number }[];
  /** Bloques reales que cubre una materia, sacados del banco. */
  practica: string[];
};

type Fila = Pregunta & { leyInfo: LeyInfo | null; temaInfo: TemaInfo | null };

const CORTO: Record<string, string> = {
  "aux-age": "Auxiliar Administrativo",
  "admin-age": "Administrativo",
  "agente-aeat": "Agente de Hacienda",
  "tramitacion-procesal": "Tramitación Procesal",
  "auxilio-judicial": "Auxilio Judicial",
  "policia-nacional": "Policía Nacional",
  "guardia-civil": "Guardia Civil",
  "policia-local-andalucia": "Policía Local",
  correos: "Correos",
};

const ORDEN_OPOSICION = ["aux-age", "admin-age", "agente-aeat", "tramitacion-procesal", "auxilio-judicial", "policia-nacional", "guardia-civil", "policia-local-andalucia", "correos"];

type Datos = {
  leyes: LeyInfo[];
  temas: TemaInfo[];
  filas: Fila[];
  porLey: Map<string, Fila[]>;
  porTema: Map<number, Fila[]>;
  /** Normas que solo se preguntan fuera del Auxiliar. */
  leyesOtras: LeyInfo[];
  porLeyOtras: Map<string, Fila[]>;
  oposicionesOtras: OposicionPublica[];
  temasOtras: Map<string, TemaInfo[]>;
  porTemaOtras: Map<string, Fila[]>;
  psico: Fila[];
  materias: Map<string, Fila[]>;
  catalogoMaterias: MateriaPublica[];
  totalValidadas: number;
};

let cache: Datos | null = null;

function cargar() {
  if (cache) return cache;
  const raiz = process.cwd();
  const leyesJson = esquemaLey.array().parse(JSON.parse(readFileSync(join(raiz, "datos/leyes.json"), "utf8")));
  const opos = esquemaOposicion.array().parse(JSON.parse(readFileSync(join(raiz, "datos/oposiciones.json"), "utf8")));
  const opo = opos.find((o) => o.slug === "aux-age") ?? opos[0];
  const leyes: LeyInfo[] = leyesJson.map((l) => ({
    slug: l.slug,
    nombre: l.nombre,
    nombreCorto: l.nombre_corto,
    fecha: l.fecha_version_boe,
  }));
  // Las páginas públicas son las del Auxiliar y solo de sus materias con texto legal: los psicotécnicos
  // (bloque III) no tienen ley ni BOE, y las normas del Administrativo no son del temario del Auxiliar.
  const temas: TemaInfo[] = opo.temas.filter((t) => t.bloque !== "III").map((t) => ({
    numero: t.numero,
    bloque: t.bloque,
    titulo: t.titulo,
    slug: slugTema(t.numero, t.titulo),
  }));
  const leyPorSlug = new Map(leyes.map((l) => [l.slug, l]));
  const temaPorNumero = new Map(temas.map((t) => [t.numero, t]));
  const filas: Fila[] = [];
  const todas: Pregunta[] = [];
  const psico: Fila[] = [];
  const idsValidadas = new Set<string>();
  for (const archivo of readdirSync(join(raiz, "preguntas")).filter((f) => f.endsWith(".json") && f !== "publicas.json")) {
    const parsed = esquemaArchivo.safeParse(JSON.parse(readFileSync(join(raiz, "preguntas", archivo), "utf8")));
    if (!parsed.success) continue;
    for (const p of parsed.data.preguntas) {
      if (p.estado !== "validada") continue;
      idsValidadas.add(p.id);
      if (p.ley === "psicotecnico") {
        psico.push({
          ...p,
          leyInfo: leyPorSlug.get("psicotecnico") ?? null,
          temaInfo: null,
        });
        continue;
      }
      todas.push(p);
      const numero = p.temas["aux-age"] ?? null;
      if (numero === null) continue;
      filas.push({
        ...p,
        leyInfo: p.ley ? (leyPorSlug.get(p.ley) ?? null) : null,
        temaInfo: numero ? (temaPorNumero.get(numero) ?? null) : null,
      });
    }
  }
  const porLey = new Map<string, Fila[]>();
  const porTema = new Map<number, Fila[]>();
  for (const f of filas) {
    if (f.ley) {
      const lista = porLey.get(f.ley) ?? [];
      lista.push(f);
      porLey.set(f.ley, lista);
    }
    if (f.temaInfo) {
      const lista = porTema.get(f.temaInfo.numero) ?? [];
      lista.push(f);
      porTema.set(f.temaInfo.numero, lista);
    }
  }
  const leyesConBanco = leyes.filter((l) => porLey.has(l.slug));

  // Resto de oposiciones: una página por tema con preguntas y una por cada norma que el Auxiliar no usa.
  const oposicionesOtras: OposicionPublica[] = [];
  const temasOtras = new Map<string, TemaInfo[]>();
  const porTemaOtras = new Map<string, Fila[]>();
  for (const o of opos) {
    const prefijo = PREFIJO_OPOSICION[o.slug];
    if (!prefijo) continue;
    const lista: TemaInfo[] = [];
    for (const t of o.temas) {
      const info: TemaInfo = {
        numero: t.numero,
        bloque: t.bloque,
        titulo: t.titulo,
        slug: `${prefijo}-${slugTema(t.numero, t.titulo)}`,
        oposicion: CORTO[o.slug] ?? o.nombre,
      };
      const delTema = todas
        .filter((p) => p.temas[o.slug] === t.numero)
        .map((p) => ({ ...p, leyInfo: p.ley ? (leyPorSlug.get(p.ley) ?? null) : null, temaInfo: info }));
      if (delTema.length === 0) continue;
      lista.push(info);
      porTemaOtras.set(info.slug, delTema);
    }
    if (lista.length === 0) continue;
    temasOtras.set(o.slug, lista);
    oposicionesOtras.push({
      slug: o.slug,
      nombre: o.nombre,
      corto: CORTO[o.slug] ?? o.nombre,
      penalizacion:
        o.formato_simulacro.penalizacion === 0
          ? "nada"
          : o.formato_simulacro.penalizacion === 0.25
            ? "un cuarto"
            : "un tercio",
      convocatoria: o.examen_estimado?.convocatoria ?? null,
    });
  }
  const slugsAux = new Set(leyesConBanco.map((l) => l.slug));
  const porLeyOtras = new Map<string, Fila[]>();
  for (const p of todas) {
    if (!p.ley || slugsAux.has(p.ley)) continue;
    if (!Object.keys(p.temas).some((k) => PREFIJO_OPOSICION[k])) continue;
    const lista = porLeyOtras.get(p.ley) ?? [];
    lista.push({ ...p, leyInfo: leyPorSlug.get(p.ley) ?? null, temaInfo: null });
    porLeyOtras.set(p.ley, lista);
  }
  const leyesOtras = leyes.filter((l) => porLeyOtras.has(l.slug));
  const bancoMaterias: Pregunta[] = [...todas, ...psico];
  const materias = new Map<string, Fila[]>();
  const catalogoMaterias: MateriaPublica[] = [];
  for (const materia of MATERIAS) {
    const delGrupo = bancoMaterias
      .filter(materia.filtra)
      .map((p) => ({
        ...p,
        leyInfo: p.ley ? (leyPorSlug.get(p.ley) ?? null) : null,
        temaInfo: null,
      }));
    if (delGrupo.length < MINIMO_MATERIA) continue;
    materias.set(materia.slug, delGrupo);
    catalogoMaterias.push(materia);
  }
  cache = {
    leyes: leyesConBanco,
    temas,
    filas,
    porLey,
    porTema,
    leyesOtras,
    porLeyOtras,
    oposicionesOtras,
    temasOtras,
    porTemaOtras,
    psico,
    materias,
    catalogoMaterias,
    totalValidadas: idsValidadas.size,
  };
  return cache;
}

function oposicionesDe(filas: Fila[]): string[] {
  return ORDEN_OPOSICION.filter((slug) => filas.some((f) => f.temas[slug] !== undefined)).map((slug) => CORTO[slug]);
}

function variantesDe(datos: Datos, materia: MateriaPublica) {
  return materia.hijos
    .map((slug) => {
      const hijo = materiaPorSlug(slug);
      const total = datos.materias.get(slug)?.length ?? 0;
      if (!hijo || total < MINIMO_MATERIA) return null;
      return { slug, nombre: hijo.titulo, total };
    })
    .filter((v): v is { slug: string; nombre: string; total: number } => !!v);
}

function aPregunta(f: Fila): PreguntaPublica {
  return {
    id: f.id,
    enunciado: f.enunciado,
    opciones: [...f.opciones],
    correcta: f.correcta,
    explicacion: f.explicacion,
    articulo: f.articulo,
    ley: f.leyInfo?.nombreCorto ?? null,
    tema: f.temaInfo ? { numero: f.temaInfo.numero, titulo: f.temaInfo.titulo } : null,
    dificultad: f.dificultad,
  };
}

function articulosDe(filas: Fila[]) {
  const cuenta = new Map<string, number>();
  for (const f of filas) cuenta.set(f.articulo, (cuenta.get(f.articulo) ?? 0) + 1);
  return [...cuenta.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"))
    .slice(0, 6)
    .map(([articulo, veces]) => ({ articulo, veces }));
}

export function rutasPublicas(): RutaPublica[] {
  const { leyes, temas, leyesOtras, temasOtras, catalogoMaterias } = cargar();
  return [
    ...leyes.map((l) => ({ slug: l.slug, tipo: "ley" as const, ambito: "aux" as const })),
    ...temas.map((t) => ({ slug: t.slug, tipo: "tema" as const, numero: t.numero, ambito: "aux" as const })),
    ...leyesOtras.map((l) => ({ slug: l.slug, tipo: "ley" as const, ambito: "otra" as const })),
    ...[...temasOtras.values()].flat().map((t) => ({ slug: t.slug, tipo: "tema" as const, numero: t.numero, ambito: "otra" as const })),
    ...catalogoMaterias.map((m) => ({ slug: m.slug, tipo: "materia" as const, ambito: "otra" as const })),
  ];
}

/** Índice de psicotécnicos, ofimática y lengua, con el recuento real del banco. */
export function indiceMaterias() {
  const datos = cargar();
  return datos.catalogoMaterias.map((m) => ({
    slug: m.slug,
    grupo: m.grupo,
    titulo: m.h1,
    resumen: m.resumen,
    total: datos.materias.get(m.slug)?.length ?? 0,
  }));
}

/** Para el índice: oposiciones distintas del Auxiliar con sus temas y las normas que solo ellas usan. */
export function indiceOtrasOposiciones() {
  const { oposicionesOtras, temasOtras, leyesOtras, porLeyOtras } = cargar();
  return {
    oposiciones: oposicionesOtras.map((o) => ({ ...o, temas: temasOtras.get(o.slug) ?? [] })),
    leyes: leyesOtras.map((l) => ({ ...l, total: porLeyOtras.get(l.slug)?.length ?? 0 })),
  };
}

/** Todos los temas del programa de una oposición, con o sin test público. */
export function temasDePrograma(slug: string) {
  const o = esquemaOposicion
    .array()
    .parse(JSON.parse(readFileSync(join(process.cwd(), "datos/oposiciones.json"), "utf8")))
    .find((x) => x.slug === slug);
  return (o?.temas ?? []).map((t) => ({ numero: t.numero, bloque: t.bloque, titulo: t.titulo }));
}

function muestraDe(filas: Fila[]): PreguntaPublica | null {
  const candidata = filas
    .filter((f) => f.enunciado.length <= 140 && Math.max(...f.opciones.map((o) => o.length)) <= 70 && f.ley)
    .sort((a, b) => a.dificultad - b.dificultad || a.id.localeCompare(b.id))[0];
  return candidata ? aPregunta(candidata) : null;
}

function vecinos<T extends { slug: string }>(
  lista: T[],
  indice: number,
  texto: (item: T) => string,
): { anterior: { href: string; texto: string } | null; siguiente: { href: string; texto: string } | null } {
  const prev = indice > 0 ? lista[indice - 1] : null;
  const next = indice >= 0 && indice < lista.length - 1 ? lista[indice + 1] : null;
  return {
    anterior: prev ? { href: `/test/${prev.slug}`, texto: texto(prev) } : null,
    siguiente: next ? { href: `/test/${next.slug}`, texto: texto(next) } : null,
  };
}

/** Resumen de una oposición: temas con test, preguntas y una muestra corta para la landing. */
export function detalleOposicion(slug: string) {
  const d = cargar();
  if (slug === "aux-age") {
    const temas = d.temas.map((t) => ({ ...t, total: d.porTema.get(t.numero)?.length ?? 0 }));
    const muestra: PreguntaPublica[] = [];
    for (const t of temas) {
      const m = muestraDe(d.porTema.get(t.numero) ?? []);
      if (m) muestra.push(m);
    }
    return {
      temas: temas.filter((t) => t.total > 0),
      preguntas: d.filas.length,
      muestra: muestra.slice(0, 5),
    };
  }
  const temas = (d.temasOtras.get(slug) ?? []).map((t) => ({ ...t, total: d.porTemaOtras.get(t.slug)?.length ?? 0 }));
  const muestra: PreguntaPublica[] = [];
  // En Policía, primero los temas más reconocibles del oficio.
  const orden =
    slug === "policia-nacional"
      ? [8, 17, 21, 14, 18, 10, 2, 26, 39]
      : slug === "guardia-civil"
        ? [4, 8, 9, 15, 13, 12, 1, 25, 11]
        : slug === "policia-local-andalucia"
          ? [1, 14, 15, 22, 23, 11, 37, 8, 45]
          : slug === "correos"
            ? [1, 3, 7, 9, 6, 10, 11, 12, 2]
            : [];
  const prio = (n: number) => (orden.includes(n) ? orden.indexOf(n) : 99);
  for (const t of [...temas].sort((a, b) => prio(a.numero) - prio(b.numero))) {
    const m = muestraDe(d.porTemaOtras.get(t.slug) ?? []);
    if (m) muestra.push(m);
  }
  return {
    temas,
    preguntas: temas.reduce((n, t) => n + t.total, 0),
    muestra: muestra.slice(0, 5),
  };
}

/** Slug público de un tema, si esa página existe. */
export function slugPublicoTema(oposicion: string, numero: number): string | null {
  const d = cargar();
  if (oposicion === "aux-age") return d.temas.find((t) => t.numero === numero)?.slug ?? null;
  return (d.temasOtras.get(oposicion) ?? []).find((t) => t.numero === numero)?.slug ?? null;
}

export function resumenBanco() {
  const { filas, temas, porTema, temasOtras, totalValidadas } = cargar();
  const conPreguntas = temas.filter((t) => (porTema.get(t.numero)?.length ?? 0) > 0);
  const temasOtrasConTest = [...temasOtras.values()].reduce((n, lista) => n + lista.length, 0);
  return {
    preguntas: filas.length,
    preguntasValidadas: totalValidadas,
    temas: temas.length,
    temasConPreguntas: conPreguntas.length,
    temasConTest: conPreguntas.length + temasOtrasConTest,
    temasSinPreguntas: temas.filter((t) => !porTema.get(t.numero)?.length),
  };
}

export function paginaPublica(slug: string, fecha = new Date()): PaginaPublica | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const datos = cargar();
  if (slug === "demo") {
    const ids = idsDemo();
    const porId = new Map(datos.filas.map((f) => [f.id, f]));
    const preguntas = ids.map((id) => porId.get(id)).filter((f): f is Fila => !!f).map(aPregunta);
    return {
      slug,
      tipo: "demo",
      titulo: "Test de prueba de 10 preguntas",
      h1: "Test de prueba",
      descripcion: "Prueba un test del Auxiliar Administrativo del Estado sin registrarte, con la explicación de cada respuesta.",
      ley: null,
      tema: null,
      preguntas,
      totalBanco: datos.filas.length,
      articulos: [],
      temasRelacionados: [],
      leyesRelacionadas: [],
      siguiente: datos.leyes[0] ? { href: `/test/${datos.leyes[0].slug}`, texto: datos.leyes[0].nombreCorto } : null,
      anterior: null,
      enPreparacion: preguntas.length === 0,
      oposicion: null,
      oposiciones: [],
      dondeSePregunta: ["Auxiliar Administrativo"],
      variantes: [],
      practica: [],
    };
  }

  const materia = datos.catalogoMaterias.find((m) => m.slug === slug);
  if (materia) return paginaMateria(datos, materia, fecha);

  const ley = datos.leyes.find((l) => l.slug === slug);
  const tema = datos.temas.find((t) => t.slug === slug);
  if (!ley && !tema) return paginaOtra(datos, slug, fecha);

  if (ley) {
    const filas = datos.porLey.get(ley.slug) ?? [];
    const preguntas = elegirMuestraPublica(filas, ley.slug, fecha).map(aPregunta);
    const temasRelacionados = datos.temas.filter((t) => filas.some((f) => f.temaInfo?.numero === t.numero));
    const indice = datos.leyes.findIndex((l) => l.slug === ley.slug);
    const nav = vecinos(datos.leyes, indice, (l) => `Test ${l.nombreCorto} gratis`);
    return {
      slug,
      tipo: "ley",
      titulo: `Test ${ley.nombreCorto} gratis`,
      h1: h1Ley(ley.nombreCorto),
      descripcion: descripcionLey({
        nombreCorto: ley.nombreCorto,
        preguntas: preguntas.length,
        auxiliar: true,
        oposiciones: [],
      }),
      ley,
      tema: null,
      preguntas,
      totalBanco: filas.length,
      articulos: articulosDe(filas),
      temasRelacionados,
      leyesRelacionadas: [],
      siguiente: nav.siguiente,
      anterior: nav.anterior,
      enPreparacion: filas.length === 0,
      oposicion: null,
      oposiciones: [],
      dondeSePregunta: oposicionesDe(filas),
      variantes: [],
      practica: [],
    };
  }

  if (!tema) return null;
  const filas = datos.porTema.get(tema.numero) ?? [];
  const preguntas = elegirMuestraPublica(filas, tema.slug, fecha).map(aPregunta);
  const leyesRelacionadas = datos.leyes.filter((l) => filas.some((f) => f.ley === l.slug));
  const indice = datos.temas.findIndex((t) => t.numero === tema.numero);
  const nav = vecinos(datos.temas, indice, (t) => `Tema ${t.numero}`);
  return {
    slug,
    tipo: "tema",
    titulo: `Tema ${tema.numero}. ${tituloCorto(tema.titulo)}`,
    h1: `Test del tema ${tema.numero}: ${tituloCorto(tema.titulo)}`,
    descripcion: descripcionTema({
      numero: tema.numero,
      oposicion: "Auxiliar Administrativo",
      titulo: tema.titulo,
    }),
    ley: null,
    tema,
    preguntas,
    totalBanco: filas.length,
    articulos: articulosDe(filas),
    temasRelacionados: [],
    leyesRelacionadas,
    siguiente: nav.siguiente,
    anterior: nav.anterior,
    enPreparacion: filas.length === 0,
    oposicion: null,
    oposiciones: [],
    dondeSePregunta: ["Auxiliar Administrativo"],
    variantes: [],
    practica: [],
  };
}

function paginaMateria(datos: Datos, materia: MateriaPublica, fecha: Date): PaginaPublica {
  const filas = datos.materias.get(materia.slug) ?? [];
  const preguntas = elegirMuestraPublica(filas, materia.slug, fecha).map(aPregunta);
  const hermanas = datos.catalogoMaterias.filter((m) => m.grupo === materia.grupo);
  const indice = hermanas.findIndex((m) => m.slug === materia.slug);
  const nav = vecinos(hermanas, indice, (m) => m.h1);
  return {
    slug: materia.slug,
    tipo: "materia",
    titulo: materia.titulo,
    h1: materia.h1,
    descripcion: materia.descripcion,
    ley: null,
    tema: null,
    preguntas,
    totalBanco: filas.length,
    articulos: articulosDe(filas),
    temasRelacionados: [],
    leyesRelacionadas: [],
    siguiente: nav.siguiente,
    anterior: nav.anterior,
    enPreparacion: filas.length === 0,
    oposicion: null,
    oposiciones: materia.oposiciones,
    dondeSePregunta: oposicionesDe(filas).length > 0 ? oposicionesDe(filas) : materia.oposiciones,
    variantes: variantesDe(datos, materia),
    practica: materia.quePracticas,
  };
}

/** Páginas de las oposiciones distintas del Auxiliar: temas propios y normas que el Auxiliar no usa. */
function paginaOtra(datos: Datos, slug: string, fecha: Date): PaginaPublica | null {
  const leyOtra = datos.leyesOtras.find((l) => l.slug === slug);
  if (leyOtra) {
    const filas = datos.porLeyOtras.get(leyOtra.slug) ?? [];
    const preguntas = elegirMuestraPublica(filas, leyOtra.slug, fecha).map((f) => aPregunta(f));
    const nombres = datos.oposicionesOtras
      .filter((o) => filas.some((f) => f.temas[o.slug] !== undefined))
      .map((o) => o.corto);
    const temasRelacionados = [...datos.temasOtras.values()]
      .flat()
      .filter((t) => (datos.porTemaOtras.get(t.slug) ?? []).some((f) => f.ley === leyOtra.slug))
      .slice(0, 8);
    const indice = datos.leyesOtras.findIndex((l) => l.slug === leyOtra.slug);
    const nav = vecinos(datos.leyesOtras, indice, (l) => `Test ${l.nombreCorto} gratis`);
    return {
      slug,
      tipo: "ley",
      titulo: `Test ${leyOtra.nombreCorto} gratis`,
      h1: h1Ley(leyOtra.nombreCorto),
      descripcion: descripcionLey({
        nombreCorto: leyOtra.nombreCorto,
        preguntas: preguntas.length,
        auxiliar: false,
        oposiciones: nombres,
      }),
      ley: leyOtra,
      tema: null,
      preguntas,
      totalBanco: filas.length,
      articulos: articulosDe(filas),
      temasRelacionados,
      leyesRelacionadas: [],
      siguiente: nav.siguiente,
      anterior: nav.anterior,
      enPreparacion: filas.length === 0,
      oposicion: null,
      oposiciones: nombres,
      dondeSePregunta: oposicionesDe(filas),
      variantes: [],
      practica: [],
    };
  }

  for (const o of datos.oposicionesOtras) {
    const temas = datos.temasOtras.get(o.slug) ?? [];
    const tema = temas.find((t) => t.slug === slug);
    if (!tema) continue;
    const filas = datos.porTemaOtras.get(tema.slug) ?? [];
    const preguntas = elegirMuestraPublica(filas, tema.slug, fecha).map((f) => aPregunta(f));
    const indice = temas.findIndex((t) => t.numero === tema.numero);
    const nav = vecinos(temas, indice, (t) => `Tema ${t.numero}`);
    return {
      slug,
      tipo: "tema",
      titulo: `${o.corto}, tema ${tema.numero}. ${tituloCorto(tema.titulo)}`,
      h1: `Test del tema ${tema.numero} de ${o.nombre.replace(/\s*\(.*\)/, "")}: ${tituloCorto(tema.titulo)}`,
      descripcion: descripcionTema({
        numero: tema.numero,
        oposicion: o.nombre.replace(/\s*\(.*\)/, ""),
        titulo: tema.titulo,
      }),
      ley: null,
      tema,
      preguntas,
      totalBanco: filas.length,
      articulos: articulosDe(filas),
      temasRelacionados: [],
      leyesRelacionadas: [...new Map(filas.flatMap((f) => (f.leyInfo ? [[f.leyInfo.slug, f.leyInfo] as const] : []))).values()],
      siguiente: nav.siguiente,
      anterior: nav.anterior,
      enPreparacion: false,
      oposicion: o,
      oposiciones: [],
      dondeSePregunta: [o.corto],
      variantes: [],
      practica: [],
    };
  }
  return null;
}

function idsDemo(): string[] {
  try {
    const json = JSON.parse(readFileSync(join(process.cwd(), "preguntas/publicas.json"), "utf8")) as Record<string, string[]>;
    return json.demo ?? [];
  } catch {
    return [];
  }
}

export function preguntasPublicasLocales(seleccion: string, fecha = new Date()): PreguntaTest[] {
  return paginaPublica(seleccion, fecha)?.preguntas ?? [];
}

/** Barajado estable: la misma semilla da siempre el mismo orden. */
function barajar<T>(lista: T[], semilla: string): T[] {
  let h = 2166136261;
  for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const azar = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/**
 * Preguntas del reto relámpago del día: las mismas para todo el mundo, sacadas solo de las
 * que ya son públicas esa semana (demo, leyes y temas), para no regalar el banco completo.
 */
export function preguntasReto(dia: string, cuantas = 60): PreguntaTest[] {
  const vistas = new Map<string, PreguntaTest>();
  for (const slug of ["demo", ...rutasPublicas().filter((r) => r.ambito !== "otra").map((r) => r.slug)]) {
    for (const p of paginaPublica(slug, new Date(`${dia}T12:00:00Z`))?.preguntas ?? []) vistas.set(p.id, p);
  }
  // Las de enunciado largo no caben en un reto de 60 segundos.
  const cortas = [...vistas.values()].filter((p) => p.enunciado.length <= 160);
  return barajar(cortas, `reto-${dia}`).slice(0, cuantas);
}
