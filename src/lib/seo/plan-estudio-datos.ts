import "server-only";
import { paginaPublica, slugPublicoTema, temasDePrograma } from "@/lib/seo/banco";
import type { TemaPlan } from "@/lib/seo/plan-estudio";

function hrefPublico(slug: string | null): string | null {
  if (!slug) return null;
  const pagina = paginaPublica(slug);
  if (!pagina || pagina.enPreparacion || pagina.preguntas.length === 0) return null;
  return `/test/${pagina.slug}`;
}

/** Temas reales del programa, con enlace al test público solo si esa página existe. */
export function temasParaPlan(oposicion: string): TemaPlan[] {
  return temasDePrograma(oposicion).map((t) => {
    const propio = hrefPublico(slugPublicoTema(oposicion, t.numero));
    if (propio) return { ...t, hrefTest: propio };
    if (oposicion === "aux-age" && t.bloque === "III") {
      return { ...t, hrefTest: hrefPublico("psicotecnicos") };
    }
    if (oposicion === "policia-nacional" && t.bloque === "IV") {
      return { ...t, hrefTest: hrefPublico("psicotecnicos-policia-nacional") ?? hrefPublico("psicotecnicos") };
    }
    if (oposicion === "correos" && t.bloque === "V") {
      return { ...t, hrefTest: hrefPublico("psicotecnicos") };
    }
    return { ...t, hrefTest: null };
  });
}
