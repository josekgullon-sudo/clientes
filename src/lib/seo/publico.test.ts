import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { paginaPublica, rutasPublicas } from "./banco";
import {
  MAX_DESCRIPCION,
  MAX_TITULO,
  MIN_DESCRIPCION,
  descripcionDePaginaPublica,
  metadatosPublicos,
  tituloDePaginaPublica,
  tituloSeo,
} from "./metadatos";
import { urlAbsoluta } from "@/lib/sitio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;

describe("sitemap y robots", () => {
  it("no publican URLs con doble barra tras el dominio", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.length).toBeGreaterThan(40);
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
    expect(urls).toContain(urlAbsoluta("/reto"));
    expect(urls).toContain(urlAbsoluta("/legal/privacidad"));
    const mapa = robots();
    expect(mapa.sitemap).toBe(urlAbsoluta("/sitemap.xml"));
    expect(String(mapa.sitemap)).not.toMatch(DOBLE_BARRA);
  });
});

describe("páginas indexables", () => {
  it("dan a /reto y a las legales su propio canonical", () => {
    for (const ruta of ["/reto", "/legal/aviso-legal", "/legal/privacidad", "/legal/cookies", "/legal/condiciones"]) {
      const meta = metadatosPublicos({
        titulo: "Página",
        descripcion:
          "Texto de prueba con longitud suficiente para no recortar la descripción de esta página pública de ejemplo.",
        ruta,
      });
      expect(meta.alternates?.canonical).toBe(urlAbsoluta(ruta));
      expect(meta.alternates?.canonical).not.toBe(urlAbsoluta("/"));
    }
  });

  it("mantienen títulos únicos y descripciones en rango en /test/<slug>", () => {
    const titulos = new Set<string>();
    for (const ruta of rutasPublicas()) {
      const pagina = paginaPublica(ruta.slug);
      expect(pagina).toBeTruthy();
      const titulo = tituloSeo(tituloDePaginaPublica(pagina!));
      const descripcion = descripcionDePaginaPublica(pagina!);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(titulos.has(titulo)).toBe(false);
      titulos.add(titulo);
      const canonical = urlAbsoluta(`/test/${pagina!.slug}`);
      expect(canonical).not.toMatch(DOBLE_BARRA);
    }
    expect(titulos.size).toBe(rutasPublicas().length);
  });
});
