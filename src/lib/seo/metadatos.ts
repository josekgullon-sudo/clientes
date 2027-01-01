import type { Metadata } from "next";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import { tituloCorto } from "@/lib/tema";

export const MAX_TITULO = 60;
export const MIN_DESCRIPCION = 120;
export const MAX_DESCRIPCION = 155;

const SUFIJO_MARCA = ` · ${SITIO.nombre}`;

/** Corta en el último espacio útil y añade puntos suspensivos. */
export function recortarEnPalabra(texto: string, max: number): string {
  const t = texto.trim().replace(/\s+/g, " ");
  if (t.length <= max) return t;
  const corte = t.slice(0, Math.max(1, max - 1));
  const i = Math.max(corte.lastIndexOf(" "), corte.lastIndexOf(":"), corte.lastIndexOf(","));
  const base = (i >= Math.floor(max * 0.45) ? corte.slice(0, i) : corte).replace(/[\s,;:.(…]+$/u, "");
  return `${base}…`;
}

/**
 * Título de pestaña. Añade la marca si cabe en 60 caracteres; si no, deja el título solo.
 * Así cada página sigue siendo única y no se dispara la longitud.
 */
export function tituloSeo(base: string): string {
  const limpio = base.trim().replace(/\s+/g, " ");
  const conMarca = `${limpio}${SUFIJO_MARCA}`;
  if (conMarca.length <= MAX_TITULO) return conMarca;
  if (limpio.length <= MAX_TITULO) return limpio;
  return recortarEnPalabra(limpio, MAX_TITULO);
}

/** Deja la descripción entre 120 y 155 caracteres cuando el texto de partida lo permite. */
export function descripcionSeo(texto: string): string {
  const t = texto.trim().replace(/\s+/g, " ");
  if (t.length <= MAX_DESCRIPCION) return t;
  return recortarEnPalabra(t, MAX_DESCRIPCION);
}

export function tituloLey(nombreCorto: string, auxiliar: boolean): string {
  if (nombreCorto === "TUE") return "Test TUE: Tratado de la Unión Europea";
  if (nombreCorto === "TFUE") return "Test TFUE: funcionamiento de la UE";
  if (nombreCorto === "Ley 7/1985") return "Test ley 7/1985 gratis";
  const nombre = nombreCorto.startsWith("LO ") ? `Ley Orgánica ${nombreCorto.slice(3)}` : nombreCorto;
  const candidato = `Test ${nombre} gratis`;
  if (candidato.length <= MAX_TITULO) return candidato;
  return auxiliar ? `Test ${nombreCorto} Auxiliar` : `Test ${nombreCorto} oposiciones`;
}

export function tituloTema(numero: number, oposicionCorta: string, titulo: string): string {
  const prefijo = `Test tema ${numero} ${oposicionCorta}`;
  const hueco = Math.max(12, MAX_TITULO - prefijo.length - 2);
  return `${prefijo}: ${tituloCorto(titulo, hueco)}`;
}

export function descripcionLey(input: {
  nombreCorto: string;
  preguntas: number;
  auxiliar: boolean;
  oposiciones: string[];
}): string {
  const cuantas =
    input.preguntas === 1
      ? "1 pregunta gratis"
      : input.preguntas > 10
        ? `Hasta ${input.preguntas} preguntas gratis`
        : `${input.preguntas} preguntas gratis`;
  if (input.nombreCorto === "TFUE") {
    return descripcionSeo(
      `${cuantas} del Tratado de Funcionamiento de la Unión Europea (TFUE). Cada respuesta, explicada. Practica el test TFUE gratis, sin registro.`,
    );
  }
  if (input.nombreCorto === "TUE") {
    return descripcionSeo(
      `${cuantas} del Tratado de la Unión Europea (TUE). Cada respuesta, explicada con el artículo. Practica el test TUE gratis, sin registro.`,
    );
  }
  if (input.nombreCorto === "Ley 7/1985") {
    return descripcionSeo(
      `Test ley 7/1985 gratis: ${input.preguntas} preguntas de Bases del Régimen Local. Cada respuesta cita el artículo del BOE. Practica sin registro.`,
    );
  }
  if (input.auxiliar) {
    return descripcionSeo(
      `${cuantas} de ${input.nombreCorto} para preparar el Auxiliar Administrativo del Estado. Cada respuesta, explicada con el artículo del BOE. Sin registro.`,
    );
  }
  const lista = input.oposiciones.slice(0, 2).join(" y ") || "oposiciones";
  return descripcionSeo(
    `${cuantas} de ${input.nombreCorto} para ${lista}. Cada respuesta, explicada con el artículo del BOE. Practica sin registro.`,
  );
}

export function descripcionTema(input: { numero: number; oposicion: string; titulo: string }): string {
  const corto = tituloCorto(input.titulo, 42).replace(/\.+$/, "");
  return descripcionSeo(
    `Test del tema ${input.numero} de ${input.oposicion}: ${corto}. Preguntas con explicación y el artículo del BOE. Practica gratis, sin registro.`,
  );
}

type PaginaSeo = {
  tipo: "ley" | "tema" | "demo" | "materia";
  slug: string;
  titulo: string;
  descripcion: string;
  ley: { nombreCorto: string } | null;
  tema: { numero: number; titulo: string } | null;
  preguntas: { length: number };
  oposicion: { corto: string; nombre: string } | null;
  oposiciones: string[];
};

export function tituloDePaginaPublica(pagina: PaginaSeo): string {
  if (pagina.tipo === "ley" && pagina.ley) return tituloLey(pagina.ley.nombreCorto, pagina.oposiciones.length === 0);
  if (pagina.tipo === "tema" && pagina.tema) {
    return tituloTema(pagina.tema.numero, pagina.oposicion?.corto ?? "Auxiliar", pagina.tema.titulo);
  }
  return pagina.titulo;
}

export function descripcionDePaginaPublica(pagina: PaginaSeo): string {
  if (pagina.tipo === "ley" && pagina.ley) {
    return descripcionLey({
      nombreCorto: pagina.ley.nombreCorto,
      preguntas: pagina.preguntas.length,
      auxiliar: pagina.oposiciones.length === 0,
      oposiciones: pagina.oposiciones,
    });
  }
  if (pagina.tipo === "tema" && pagina.tema) {
    return descripcionTema({
      numero: pagina.tema.numero,
      oposicion: pagina.oposicion?.nombre.replace(/\s*\(.*\)/, "") ?? "Auxiliar Administrativo",
      titulo: pagina.tema.titulo,
    });
  }
  return descripcionSeo(pagina.descripcion);
}

/** Metadatos de una página indexable: título, descripción, canonical absoluto y Open Graph. */
export function metadatosPublicos(input: {
  titulo: string;
  descripcion: string;
  ruta: string;
  keywords?: string[];
  tipo?: "website" | "article";
}): Metadata {
  const url = urlAbsoluta(input.ruta);
  const title = tituloSeo(input.titulo);
  const description = descripcionSeo(input.descripcion);
  const imagen = urlAbsoluta("/opengraph-image");
  return {
    title: { absolute: title },
    description,
    keywords: input.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: input.tipo ?? "website",
      siteName: SITIO.nombre,
      locale: "es_ES",
      url,
      title,
      description,
      images: [{ url: imagen, width: 1200, height: 630, alt: SITIO.nombre }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imagen],
    },
  };
}
