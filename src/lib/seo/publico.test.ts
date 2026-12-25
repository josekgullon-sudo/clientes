import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { paginaPublica, rutasPublicas, slugPublicoTema } from "./banco";
import { GUIAS, INDICE_GUIAS } from "./guias";
import { LANDINGS } from "./landings";
import {
  MAX_DESCRIPCION,
  MAX_TITULO,
  MIN_DESCRIPCION,
  descripcionDePaginaPublica,
  metadatosPublicos,
  tituloDePaginaPublica,
  tituloSeo,
} from "./metadatos";
import { ENLACES_OPOSICIONES, LANDING_OPOSICION, urlAbsoluta } from "@/lib/sitio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;

describe("sitemap y robots", () => {
  it("no publican URLs con doble barra tras el dominio", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.length).toBeGreaterThan(40);
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
    expect(urls).toContain(urlAbsoluta("/reto"));
    expect(urls).toContain(urlAbsoluta("/legal/privacidad"));
    expect(urls).toContain(urlAbsoluta("/guias"));
    for (const ruta of Object.values(LANDING_OPOSICION)) expect(urls).toContain(urlAbsoluta(ruta));
    for (const g of GUIAS) expect(urls).toContain(urlAbsoluta(g.ruta));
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

describe("landings y guías SEO", () => {
  it("dan a cada landing y guía título corto, descripción en rango y canonical propio", () => {
    const paginas = [
      { titulo: INDICE_GUIAS.titulo, descripcion: INDICE_GUIAS.descripcion, ruta: INDICE_GUIAS.ruta },
      ...LANDINGS.map((l) => ({ titulo: l.titulo, descripcion: l.descripcion, ruta: l.ruta })),
      ...GUIAS.map((g) => ({ titulo: g.titulo, descripcion: g.descripcion, ruta: g.ruta })),
      {
        titulo: "Test Policía Nacional 2027",
        descripcion:
          "Test de Policía Nacional, Escala Básica: temario, psicotécnicos y simulacro. Cada pregunta explica la respuesta y cita el BOE.",
        ruta: "/policia",
      },
    ];
    const titulos = new Set<string>();
    for (const p of paginas) {
      const meta = metadatosPublicos(p);
      const titulo = tituloSeo(p.titulo);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(p.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(p.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(meta.alternates?.canonical).toBe(urlAbsoluta(p.ruta));
      expect(String(meta.alternates?.canonical)).not.toMatch(DOBLE_BARRA);
      expect(titulos.has(titulo)).toBe(false);
      titulos.add(titulo);
      const og = meta.openGraph as { url?: string };
      expect(og.url).toBe(urlAbsoluta(p.ruta));
    }
  });

  it("enlaza las cinco oposiciones a su landing, no a un ancla de /test", () => {
    expect(ENLACES_OPOSICIONES.map((e) => e.href)).toEqual(Object.values(LANDING_OPOSICION));
    expect(ENLACES_OPOSICIONES.every((e) => !e.href.includes("#"))).toBe(true);
  });

  it("resuelve slugs públicos reales para los test que enlazan las guías", () => {
    for (const g of GUIAS) {
      for (const t of g.tests) {
        const slug = slugPublicoTema(t.oposicion, t.numero);
        expect(slug, `${g.slug} tema ${t.numero}`).toBeTruthy();
        expect(paginaPublica(slug!)).toBeTruthy();
      }
    }
  });

  it("enlaza tema anterior y siguiente sin dar la vuelta al temario", () => {
    const temas = rutasPublicas().filter((r) => r.tipo === "tema" && r.ambito === "aux");
    const primero = paginaPublica(temas[0].slug);
    const segundo = paginaPublica(temas[1].slug);
    const ultimo = paginaPublica(temas[temas.length - 1].slug);
    expect(primero?.anterior).toBeNull();
    expect(primero?.siguiente?.href).toBe(`/test/${temas[1].slug}`);
    expect(segundo?.anterior?.href).toBe(`/test/${temas[0].slug}`);
    expect(ultimo?.siguiente).toBeNull();
  });
});
