import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { MAX_DESCRIPCION, MAX_TITULO, MIN_DESCRIPCION, tituloSeo } from "./metadatos";
import { FICHAS_TEMARIO, INDICE_TEMARIO, fichaTemario } from "./temario";

describe("temario oficial", () => {
  it("publica las 9 oposiciones con temas reales y título corto", () => {
    expect(FICHAS_TEMARIO).toHaveLength(9);
    expect(INDICE_TEMARIO.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
    expect(INDICE_TEMARIO.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
    for (const f of FICHAS_TEMARIO) {
      expect(f.temas.length).toBeGreaterThan(10);
      expect(tituloSeo(f.titulo).length).toBeLessThanOrEqual(MAX_TITULO);
      expect(f.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(f.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(f.temas.every((t) => t.titulo.length > 8)).toBe(true);
    }
    expect(fichaTemario("auxiliar-administrativo")?.temas.some((t) => t.hrefTest)).toBe(true);
  });
});
