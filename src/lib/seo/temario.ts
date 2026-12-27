import { LANDING_OPOSICION, datosOposicion, type SlugLanding } from "@/lib/sitio";
import { temasDePrograma } from "./banco";
import { slugPublicoTema } from "./banco";
import { descripcionSeo } from "./metadatos";

export const INDICE_TEMARIO = {
  ruta: "/temario",
  titulo: "Temario oficial por oposición",
  descripcion:
    "Temario oficial de Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos. Lista del programa y test de cada tema.",
  h1: "Temario oficial",
  h1Acento: "de cada oposición",
  entradilla: "Elige tu oposición. Ves el programa publicado y abres el test de cada tema.",
} as const;

const SLUG_PUBLICO: Record<SlugLanding, string> = {
  "aux-age": "auxiliar-administrativo",
  "admin-age": "administrativo-estado",
  "agente-aeat": "agente-hacienda",
  "tramitacion-procesal": "tramitacion-procesal",
  "auxilio-judicial": "auxilio-judicial",
  "policia-nacional": "policia",
  "guardia-civil": "guardia-civil",
  "policia-local-andalucia": "policia-local-andalucia",
  correos: "correos",
};

const FUENTE: Record<SlugLanding, string> = {
  "aux-age": "Programa de la convocatoria BOE-A-2025-26262 y de la vigente BOE-A-2026-24839.",
  "admin-age": "Anexo III de la convocatoria BOE-A-2025-26262. La de 2026 es BOE-A-2026-24839.",
  "agente-aeat": "Programa de la convocatoria BOE-A-2026-26950.",
  "tramitacion-procesal": "Anexo VI.b de BOE-A-2025-27053.",
  "auxilio-judicial": "Anexo VI.c de BOE-A-2025-27053.",
  "policia-nacional": "Anexo I de BOE-A-2026-15055.",
  "guardia-civil": "Temario de 2019, modificado en 2022. Convocatoria BOE-A-2026-9982.",
  "policia-local-andalucia": "Anexo III del Decreto 8/2026.",
  correos: "Anexo III del temario de personal laboral fijo de 14 de octubre de 2022.",
};

export type FichaTemario = {
  oposicion: SlugLanding;
  slug: string;
  ruta: string;
  nombre: string;
  corto: string;
  landing: string;
  fuente: string;
  titulo: string;
  descripcion: string;
  temas: { numero: number; bloque: string; titulo: string; hrefTest: string | null }[];
};

export function slugTemario(oposicion: SlugLanding): string {
  return SLUG_PUBLICO[oposicion];
}

export function oposicionDeTemario(slug: string): SlugLanding | null {
  const hallada = (Object.entries(SLUG_PUBLICO) as [SlugLanding, string][]).find(([, s]) => s === slug);
  return hallada?.[0] ?? null;
}

export function fichaTemario(slug: string): FichaTemario | null {
  const oposicion = oposicionDeTemario(slug);
  if (!oposicion) return null;
  const op = datosOposicion(oposicion);
  const temas = temasDePrograma(oposicion).map((t) => ({
    ...t,
    hrefTest: slugPublicoTema(oposicion, t.numero) ? `/test/${slugPublicoTema(oposicion, t.numero)}` : null,
  }));
  return {
    oposicion,
    slug,
    ruta: `/temario/${slug}`,
    nombre: op.nombre,
    corto: op.corto,
    landing: LANDING_OPOSICION[oposicion],
    fuente: FUENTE[oposicion],
    titulo: `Temario ${op.corto}`,
    descripcion: descripcionSeo(
      `Temario oficial de ${op.nombre.replace(/\s*\(.*\)/, "")}: ${temas.length} temas del programa publicado, con enlace al test de cada tema. Lista clara para imprimir o guardar.`,
    ),
    temas,
  };
}

export const FICHAS_TEMARIO = (Object.keys(SLUG_PUBLICO) as SlugLanding[]).map((o) => fichaTemario(SLUG_PUBLICO[o])!);
