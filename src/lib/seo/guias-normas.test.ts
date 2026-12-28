import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import sitemap from "@/app/sitemap";
import { GUIAS_NORMAS, GUIA_POR_LEY } from "./guias-normas";
import { GRUPOS_GUIAS, TODAS_LAS_GUIAS, guiaPorSlug } from "./guias";
import { MAX_DESCRIPCION, MAX_TITULO, MIN_DESCRIPCION, tituloSeo } from "./metadatos";
import { urlAbsoluta } from "@/lib/sitio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;
const SLUGS = ["ley-7-1985-regimen-local", "tue-derecho-union-europea", "ley-39-2015-procedimiento-administrativo"] as const;

describe("guías de normas del examen", () => {
  it("publica las 3 guías nuevas con FAQ, tablas y enlaces a test, plan, convocatoria y calculadora", () => {
    expect(GUIAS_NORMAS).toHaveLength(3);
    expect(GRUPOS_GUIAS).toContain("Normas del examen");
    for (const slug of SLUGS) {
      const guia = guiaPorSlug(slug);
      expect(guia, slug).toBeTruthy();
      expect(guia!.ruta).toBe(`/guias/${slug}`);
      expect(guia!.grupo).toBe("Normas del examen");
      expect(guia!.faq.length).toBeGreaterThanOrEqual(4);
      expect(guia!.tablas?.length).toBeGreaterThanOrEqual(1);
      expect(guia!.landing.startsWith("/test/")).toBe(true);
      const hrefs = guia!.relacionadas?.map((r) => r.href) ?? [];
      expect(hrefs.some((h) => h.startsWith("/test/"))).toBe(true);
      expect(hrefs.some((h) => h.startsWith("/plan-estudio/"))).toBe(true);
      expect(hrefs.some((h) => h.startsWith("/convocatorias/"))).toBe(true);
      expect(hrefs).toContain("/calculadora-nota");
    }
    expect(GUIA_POR_LEY["ley-7-1985"]?.href).toBe("/guias/ley-7-1985-regimen-local");
    expect(GUIA_POR_LEY.tue?.href).toBe("/guias/tue-derecho-union-europea");
    expect(GUIA_POR_LEY.tfue?.href).toBe("/guias/tue-derecho-union-europea");
    expect(GUIA_POR_LEY["ley-39-2015"]?.href).toBe("/guias/ley-39-2015-procedimiento-administrativo");
  });

  it("mantiene títulos de 60 caracteres o menos y descripciones en rango", () => {
    const titulos = new Set(TODAS_LAS_GUIAS.map((g) => tituloSeo(g.titulo)));
    expect(titulos.size).toBe(TODAS_LAS_GUIAS.length);
    for (const g of GUIAS_NORMAS) {
      const titulo = tituloSeo(g.titulo);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(g.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(g.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(urlAbsoluta(g.ruta)).not.toMatch(DOBLE_BARRA);
    }
  });

  it("incluye las 3 URLs en el sitemap, sin dobles barras", () => {
    const urls = sitemap().map((e) => e.url);
    for (const slug of SLUGS) {
      expect(urls).toContain(urlAbsoluta(`/guias/${slug}`));
    }
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
  });
});
