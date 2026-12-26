import { describe, expect, it } from "vitest";
import { LANDING_OPOSICION } from "@/lib/sitio";
import { LANDINGS } from "./landings";
import { TEMAS_LANDING } from "./tema-landing";

function lum(hex: string) {
  const n = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contraste(a: string, b: string) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

describe("landings de oposición", () => {
  it("cubre las nueve landings con título, H1 y FAQ únicos", () => {
    expect(LANDINGS).toHaveLength(9);
    expect(new Set(LANDINGS.map((l) => l.oposicion))).toEqual(new Set(Object.keys(LANDING_OPOSICION)));
    expect(new Set(LANDINGS.map((l) => l.titulo)).size).toBe(9);
    expect(new Set(LANDINGS.map((l) => l.h1)).size).toBe(9);
    expect(new Set(LANDINGS.map((l) => l.entradilla)).size).toBe(9);
    expect(new Set(LANDINGS.map((l) => l.faq[0]?.q)).size).toBe(9);
    for (const l of LANDINGS) {
      expect(l.faq.length).toBeGreaterThanOrEqual(6);
      expect(l.examenPuntos.length).toBeGreaterThanOrEqual(4);
      expect(l.pasos).toHaveLength(3);
    }
  });

  it("mantiene contraste AA en hero, acento, botón y tarjetas", () => {
    for (const tema of Object.values(TEMAS_LANDING)) {
      expect(contraste("#FFFFFF", tema.fondo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.acento, tema.fondo)).toBeGreaterThanOrEqual(3);
      expect(contraste(tema.ctaTexto, tema.ctaFondo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numero, tema.suave)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numero, "#f7f9f6")).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numeroOscuro, "#131F24")).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numeroOscuro, "#0D1417")).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numeroOscuro, "#17201c")).toBeGreaterThanOrEqual(4.5);
      expect(contraste(tema.numeroOscuro, tema.suaveOscuro)).toBeGreaterThanOrEqual(4.5);
    }
    expect(TEMAS_LANDING.correos.ctaFondo).toBe("#FFD100");
    expect(TEMAS_LANDING.correos.ctaTexto).toBe("#003A70");
  });
});
