import { LANDING_OPOSICION, SLUG_POR_CORTO, landingDeOposicion } from "@/lib/sitio";

export type MigaOposicion = { href: string; nombre: string };

/** Landing a la que debe volver una página de test, si se puede saber. */
export function landingDePaginaPublica(input: {
  oposicion: { slug: string; corto: string; nombre: string } | null;
  oposiciones: string[];
}): MigaOposicion | null {
  if (input.oposicion) {
    const href = landingDeOposicion(input.oposicion.slug);
    if (href) return { href, nombre: input.oposicion.corto };
  }
  if (input.oposiciones.length === 1) {
    const slug = SLUG_POR_CORTO[input.oposiciones[0]];
    if (slug) return { href: LANDING_OPOSICION[slug], nombre: input.oposiciones[0] };
  }
  if (input.oposiciones.length === 0) {
    return { href: LANDING_OPOSICION["aux-age"], nombre: "Auxiliar Administrativo" };
  }
  return null;
}
