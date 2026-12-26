import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import sitemap from "@/app/sitemap";
import { GUIAS_COMPARATIVAS } from "./guias-comparativas";
import { GRUPOS_GUIAS, TODAS_LAS_GUIAS, guiaPorSlug } from "./guias";
import { MAX_DESCRIPCION, MAX_TITULO, MIN_DESCRIPCION, tituloSeo } from "./metadatos";
import { LANDING_OPOSICION, urlAbsoluta } from "@/lib/sitio";
import { RUTA_PLAN } from "./plan-estudio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;
const SLUGS = [
  "policia-nacional-vs-guardia-civil",
  "auxiliar-administrativo-vs-administrativo-estado",
  "tramitacion-procesal-vs-auxilio-judicial",
  "guardia-civil-vs-policia-local",
] as const;

describe("guías comparativas SEO", () => {
  it("publica las 4 comparativas con título, FAQ, tabla y enlaces a test, plan, convocatoria y calculadora", () => {
    expect(GUIAS_COMPARATIVAS).toHaveLength(4);
    expect(GRUPOS_GUIAS).toContain("Comparativas");
    for (const slug of SLUGS) {
      const guia = guiaPorSlug(slug);
      expect(guia, slug).toBeTruthy();
      expect(guia!.ruta).toBe(`/guias/${slug}`);
      expect(guia!.ruta).not.toMatch(/\/\//);
      expect(guia!.grupo).toBe("Comparativas");
      expect(guia!.faq).toHaveLength(4);
      expect(guia!.tablas?.[0]?.columnas).toHaveLength(3);
      expect(guia!.tablas?.[0]?.filas.length).toBeGreaterThanOrEqual(6);
      expect(guia!.comparativa).toBeTruthy();
      expect(guia!.tituloBloques).toMatch(/Cuál te conviene/);
      const hrefs = guia!.comparativa!.enlaces.map((e) => e.href);
      expect(hrefs).toContain(guia!.comparativa!.landingA);
      expect(hrefs).toContain(guia!.comparativa!.landingB);
      expect(hrefs.some((h) => h.startsWith("/plan-estudio/"))).toBe(true);
      expect(hrefs.filter((h) => h.startsWith("/plan-estudio/"))).toHaveLength(2);
      expect(hrefs.filter((h) => h.startsWith("/convocatorias/"))).toHaveLength(2);
      expect(hrefs).toContain("/calculadora-nota");
      expect(Object.values(LANDING_OPOSICION)).toEqual(expect.arrayContaining([guia!.comparativa!.landingA, guia!.comparativa!.landingB]));
      expect(Object.values(RUTA_PLAN).some((r) => hrefs.includes(r))).toBe(true);
    }
  });

  it("mantiene títulos de 60 caracteres o menos y descripciones en rango", () => {
    const titulos = new Set(TODAS_LAS_GUIAS.map((g) => tituloSeo(g.titulo)));
    expect(titulos.size).toBe(TODAS_LAS_GUIAS.length);
    for (const g of GUIAS_COMPARATIVAS) {
      const titulo = tituloSeo(g.titulo);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(g.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(g.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(urlAbsoluta(g.ruta)).not.toMatch(DOBLE_BARRA);
    }
  });

  it("incluye las 4 URLs en el sitemap, sin dobles barras", () => {
    const urls = sitemap().map((e) => e.url);
    for (const slug of SLUGS) {
      expect(urls).toContain(urlAbsoluta(`/guias/${slug}`));
    }
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
  });
});

describe("IndexNow", () => {
  it("sirve la clave exacta en public/, sin líneas extra", () => {
    const ruta = path.join(process.cwd(), "public/e4b7c91a2f8d4e60b3a5c719d8f2046e.txt");
    const contenido = readFileSync(ruta);
    expect(contenido.equals(Buffer.from("e4b7c91a2f8d4e60b3a5c719d8f2046e"))).toBe(true);
  });
});
