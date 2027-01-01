import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import sitemap from "@/app/sitemap";
import { paginaPublica, rutasPublicas } from "./banco";
import { CANONICAL_A, NOINDEX, fueraDelSitemap } from "./indexacion";
import { descripcionTema } from "./metadatos";
import { urlAbsoluta } from "@/lib/sitio";

describe("indexación", () => {
  it("marca 97 rutas noindex y 3 canonical, todas existentes", () => {
    expect(NOINDEX.size).toBe(97);
    expect(Object.keys(CANONICAL_A)).toHaveLength(3);
    const rutas = new Set(rutasPublicas().map((r) => `/test/${r.slug}`));
    for (const ruta of NOINDEX) {
      if (ruta === "/instalar") continue;
      expect(rutas.has(ruta), ruta).toBe(true);
    }
    for (const [origen, destino] of Object.entries(CANONICAL_A)) {
      expect(rutas.has(origen), origen).toBe(true);
      expect(rutas.has(destino), destino).toBe(true);
      expect(NOINDEX.has(origen)).toBe(false);
      expect(NOINDEX.has(destino)).toBe(false);
    }
  });

  it("deja el sitemap en 401 URLs y fuera las rutas noindex o canonical", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toHaveLength(401);
    for (const ruta of NOINDEX) expect(urls).not.toContain(urlAbsoluta(ruta));
    for (const ruta of Object.keys(CANONICAL_A)) expect(urls).not.toContain(urlAbsoluta(ruta));
    expect(urls).toContain(urlAbsoluta("/test/ley-39-2015"));
    expect(urls).toContain(urlAbsoluta("/test/tfue"));
    expect(urls).toContain(urlAbsoluta("/"));
  });

  it("no deja en el sitemap un test sin preguntas", () => {
    const urls = new Set(sitemap().map((e) => e.url));
    for (const r of rutasPublicas()) {
      const pagina = paginaPublica(r.slug);
      if (pagina && pagina.preguntas.length === 0) {
        expect(urls.has(urlAbsoluta(`/test/${r.slug}`))).toBe(false);
      }
    }
  });

  it("quita el punto final del epígrafe antes de seguir la descripción", () => {
    const d = descripcionTema({
      numero: 7,
      oposicion: "Correos",
      titulo: "Procesos operativos I: Admisión.",
    });
    expect(d).not.toContain("..");
    expect(d).toContain("Admisión. Preguntas");
  });

  it("saca del sitemap solo las rutas marcadas", () => {
    expect(fueraDelSitemap("/instalar")).toBe(true);
    expect(fueraDelSitemap("/test/ley-39-2015")).toBe(false);
  });
});
