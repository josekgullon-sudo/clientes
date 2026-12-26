import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import sitemap from "@/app/sitemap";
import {
  FICHAS_CONVOCATORIA,
  INDICE_CONVOCATORIAS,
  SLUGS_CONVOCATORIA,
  fichaConvocatoriaPorSlug,
  oposicionDesdeQueryConvocatoria,
} from "./convocatorias";
import { MAX_DESCRIPCION, MAX_TITULO, MIN_DESCRIPCION, tituloSeo } from "./metadatos";
import { LANDING_OPOSICION, urlAbsoluta } from "@/lib/sitio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;
const SLUGS = [
  "auxiliar-administrativo",
  "administrativo-estado",
  "agente-hacienda",
  "tramitacion-procesal",
  "auxilio-judicial",
  "policia-nacional",
  "guardia-civil",
  "policia-local-andalucia",
  "correos",
] as const;

describe("bloque SEO de convocatorias", () => {
  it("cubre las 9 fichas con slugs limpios y datos oficiales, sin fechas inventadas de corte", () => {
    expect(FICHAS_CONVOCATORIA).toHaveLength(9);
    expect(SLUGS_CONVOCATORIA).toEqual([...SLUGS]);
    for (const slug of SLUGS) {
      const ficha = fichaConvocatoriaPorSlug(slug);
      expect(ficha, slug).toBeTruthy();
      expect(ficha!.ruta).toBe(`/convocatorias/${slug}`);
      expect(ficha!.ruta).not.toMatch(/\/\//);
      expect(ficha!.faq.length).toBeGreaterThanOrEqual(4);
      expect(ficha!.faq.length).toBeLessThanOrEqual(5);
      expect(ficha!.fases.length).toBeGreaterThanOrEqual(5);
      expect(ficha!.oficiales.length).toBeGreaterThan(0);
      expect(ficha!.oficiales.every((e) => e.href.startsWith("https://"))).toBe(true);
      expect(ficha!.landing).toBe(LANDING_OPOSICION[ficha!.oposicion]);
      expect(ficha!.fechaExamen.length).toBeGreaterThan(20);
      expect(ficha!.comoCorte.length).toBeGreaterThan(40);
      expect(ficha!.plazasCorto.length).toBeGreaterThan(5);
      expect(ficha!.boeCorto.length).toBeGreaterThan(8);
      expect(ficha!.ventanaHabitual.length).toBeGreaterThan(10);
      expect(ficha!.estadoCorto.toLowerCase()).not.toMatch(/pendiente/);
      expect(ficha!.entradilla.toLowerCase()).not.toMatch(/pendiente de publicación/);
    }
  });

  it("mantiene títulos de 60 caracteres o menos y descripciones en rango", () => {
    const paginas = [INDICE_CONVOCATORIAS, ...FICHAS_CONVOCATORIA];
    const titulos = new Set<string>();
    for (const p of paginas) {
      const titulo = tituloSeo(p.titulo);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(p.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(p.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(titulos.has(titulo)).toBe(false);
      titulos.add(titulo);
      expect(urlAbsoluta(p.ruta)).not.toMatch(DOBLE_BARRA);
    }
  });

  it("publica el hub y las 9 URLs en el sitemap, sin dobles barras", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(urlAbsoluta("/convocatorias"));
    for (const slug of SLUGS) {
      expect(urls).toContain(urlAbsoluta(`/convocatorias/${slug}`));
    }
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
    expect(urls.filter((u) => u.includes("/convocatorias")).every((u) => !u.includes("//convocatorias"))).toBe(true);
  });

  it("acepta el slug interno y el slug limpio en la calculadora", () => {
    expect(oposicionDesdeQueryConvocatoria("aux-age")).toBe("aux-age");
    expect(oposicionDesdeQueryConvocatoria("auxiliar-administrativo")).toBe("aux-age");
    expect(oposicionDesdeQueryConvocatoria("agente-hacienda")).toBe("agente-aeat");
    expect(oposicionDesdeQueryConvocatoria("no-existe")).toBeNull();
  });
});
