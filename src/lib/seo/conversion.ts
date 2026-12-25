import {
  LANDING_OPOSICION,
  OPOSICIONES,
  SLUG_POR_CORTO,
  datosOposicion,
  esOposicion,
  eur,
  PRECIOS,
  precioMesEquivalente,
  type SlugOposicion,
} from "@/lib/sitio";

export const CLAVE_OPOSICION_ALTA = "oposicion-alta";

const OFIMATICA = new Set(["ofimatica", "windows-11", "excel", "word"]);

export type EnlaceOposicion = { slug: SlugOposicion; href: string; nombre: string };

export type EncuadrePublico = {
  modo: "cuerpo" | "ofimatica" | "transversal";
  frase: string;
  enlaces: EnlaceOposicion[];
  oposicionCta: SlugOposicion | null;
};

export type PaginaConversion = {
  slug: string;
  tipo: "ley" | "tema" | "demo" | "materia";
  oposicion: { slug: string } | null;
  dondeSePregunta: string[];
};

/** Acepta solo slugs reales de las oposiciones publicadas. */
export function oposicionDeQuery(valor: unknown): SlugOposicion | null {
  if (typeof valor !== "string") return null;
  const slug = valor.trim();
  return esOposicion(slug) ? slug : null;
}

export function nombreOposicion(slug: string): string {
  return datosOposicion(slug).nombre.replace(/\s*\(.*\)/, "");
}

export function enlaceLanding(slug: string): EnlaceOposicion | null {
  if (!esOposicion(slug)) return null;
  return { slug, href: LANDING_OPOSICION[slug], nombre: nombreOposicion(slug) };
}

function enlacesDeNombres(nombres: string[]): EnlaceOposicion[] {
  const vistos = new Set<string>();
  const lista: EnlaceOposicion[] = [];
  for (const nombre of nombres) {
    const slug = SLUG_POR_CORTO[nombre];
    if (!slug || vistos.has(slug)) continue;
    const enlace = enlaceLanding(slug);
    if (!enlace) continue;
    vistos.add(slug);
    lista.push(enlace);
  }
  return lista;
}

/** Encuadre de cabecera y oposición del CTA, según el tipo de página pública. */
export function encuadreDePagina(pagina: PaginaConversion): EncuadrePublico {
  if (OFIMATICA.has(pagina.slug)) {
    const enlaces: EnlaceOposicion[] = [
      { slug: "aux-age", href: LANDING_OPOSICION["aux-age"], nombre: "Auxiliar Administrativo" },
      { slug: "admin-age", href: LANDING_OPOSICION["admin-age"], nombre: "Administrativo del Estado" },
    ];
    return {
      modo: "ofimatica",
      frase: "Parte de Auxiliar Administrativo y Administrativo del Estado",
      enlaces,
      oposicionCta: "aux-age",
    };
  }

  if (pagina.oposicion && esOposicion(pagina.oposicion.slug)) {
    const enlace = enlaceLanding(pagina.oposicion.slug)!;
    return {
      modo: "cuerpo",
      frase: `Parte de la preparación de ${enlace.nombre}`,
      enlaces: [enlace],
      oposicionCta: enlace.slug,
    };
  }

  const dePagina = enlacesDeNombres(pagina.dondeSePregunta);
  if (dePagina.length === 1) {
    return {
      modo: "cuerpo",
      frase: `Parte de la preparación de ${dePagina[0].nombre}`,
      enlaces: dePagina,
      oposicionCta: dePagina[0].slug,
    };
  }

  return {
    modo: "transversal",
    frase: "Incluido en tus preparaciones:",
    enlaces: dePagina,
    oposicionCta: null,
  };
}

export function enlaceRegistro(oposicion?: string | null): string {
  const slug = oposicionDeQuery(oposicion);
  const params = new URLSearchParams({ registro: "1" });
  if (slug) {
    params.set("oposicion", slug);
    params.set("siguiente", `/app/onboarding?oposicion=${slug}`);
  }
  return `/entrar?${params.toString()}`;
}

export function textoPremium(): string {
  return `Ver plan Premium (desde ${eur.format(precioMesEquivalente)}/mes en pago anual)`;
}

export function preguntasRestantes(totalBanco: number, muestra: number): number {
  return Math.max(0, totalBanco - muestra);
}

export function textoFallosConversion(fallos: number): string {
  if (fallos <= 0) return "Pleno en esta muestra: desbloquea el resto del banco para entrenar en serio.";
  if (fallos === 1) return "Tienes 1 fallo listo para repasar hasta dominarlo.";
  return `Tienes ${fallos} fallos listos para repasar hasta dominarlos.`;
}

export function textoBancoBloqueado(muestra: number, totalBanco: number): string {
  const quedan = preguntasRestantes(totalBanco, muestra);
  if (quedan === 0) {
    return `Has probado ${muestra} de ${totalBanco} preguntas de este bloque. Con la cuenta guardas los fallos y sigues con simulacros cronometrados.`;
  }
  return `Has probado ${muestra} de ${totalBanco} preguntas de este bloque. Te quedan ${quedan} preguntas, el repaso de fallos y los simulacros cronometrados.`;
}

export function textoPremiumMuro(): string {
  return `Desbloquear todo · ${eur.format(PRECIOS.mensual)}/mes o ${eur.format(PRECIOS.anual)}/año`;
}

export function textoSiguienteTanda(siguiente: number, total: number): string {
  return `Hacer el test ${siguiente} de ${total} gratis →`;
}

export function slugsOposicionPublicados(): string[] {
  return OPOSICIONES.map((o) => o.slug);
}
