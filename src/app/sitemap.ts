import type { MetadataRoute } from "next";
import { rutasPublicas } from "@/lib/seo/banco";
import { TODAS_LAS_GUIAS } from "@/lib/seo/guias";
import { FICHAS_CONVOCATORIA, INDICE_CONVOCATORIAS } from "@/lib/seo/convocatorias";
import { INDICE_PLAN, PLANES_ESTUDIO } from "@/lib/seo/planes-estudio";
import { FICHAS_TEMARIO, INDICE_TEMARIO } from "@/lib/seo/temario";
import { fueraDelSitemap } from "@/lib/seo/indexacion";
import { paginaPublica } from "@/lib/seo/banco";
import { LANDING_OPOSICION, urlAbsoluta } from "@/lib/sitio";

export const revalidate = 3600;

// /admin no se incluye: es privado y lleva noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = rutasPublicas();
  return [
    { url: urlAbsoluta("/"), changeFrequency: "weekly", priority: 1 },
    { url: urlAbsoluta("/test"), changeFrequency: "weekly", priority: 0.9 },
    { url: urlAbsoluta(INDICE_TEMARIO.ruta), changeFrequency: "weekly", priority: 0.8 },
    ...FICHAS_TEMARIO.map((f) => ({
      url: urlAbsoluta(f.ruta),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...Object.values(LANDING_OPOSICION).map((ruta) => ({
      url: urlAbsoluta(ruta),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: urlAbsoluta("/guias"), changeFrequency: "weekly", priority: 0.8 },
    { url: urlAbsoluta(INDICE_CONVOCATORIAS.ruta), changeFrequency: "weekly", priority: 0.8 },
    ...FICHAS_CONVOCATORIA.map((f) => ({
      url: urlAbsoluta(f.ruta),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: urlAbsoluta("/calculadora-nota"), changeFrequency: "monthly", priority: 0.8 },
    { url: urlAbsoluta(INDICE_PLAN.ruta), changeFrequency: "weekly", priority: 0.8 },
    ...PLANES_ESTUDIO.map((p) => ({
      url: urlAbsoluta(p.ruta),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...TODAS_LAS_GUIAS.map((g) => ({
      url: urlAbsoluta(g.ruta),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: urlAbsoluta("/reto"), changeFrequency: "daily", priority: 0.8 },
    ...paginas
      .filter((p) => {
        const ruta = `/test/${p.slug}`;
        if (fueraDelSitemap(ruta)) return false;
        const pagina = paginaPublica(p.slug);
        return !!pagina && pagina.preguntas.length > 0;
      })
      .map((p) => ({
        url: urlAbsoluta(`/test/${p.slug}`),
        changeFrequency: "weekly" as const,
        priority: p.tipo === "ley" || p.tipo === "materia" ? 0.8 : 0.7,
      })),
    ...["aviso-legal", "privacidad", "cookies", "condiciones"].map((p) => ({
      url: urlAbsoluta(`/legal/${p}`),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
