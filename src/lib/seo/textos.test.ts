import { describe, expect, it } from "vitest";
import { deNorma, h1Ley, introLey, introLeyOposiciones, palabras } from "./textos";

const largo = {
  nombre:
    "Real Decreto Legislativo 5/2015, de 30 de octubre, por el que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público",
  nombreCorto: "TREBEP",
  fecha: "2025-07-31",
  total: 70,
  enPagina: 10,
  articulos: [{ articulo: "8" }, { articulo: "14" }, { articulo: "48" }],
  temas: [
    { numero: 11, titulo: "El personal al servicio de las Administraciones públicas", bloque: "I" },
    { numero: 12, titulo: "Derechos y deberes", bloque: "I" },
  ],
};

const minimo = {
  nombre: "Constitución Española de 1978",
  nombreCorto: "Constitución",
  fecha: "2026-05-20",
  total: 208,
  enPagina: 10,
  articulos: [{ articulo: "1.1" }],
  temas: [{ numero: 1, titulo: "La Constitución", bloque: "I" }],
};

const corto = {
  nombre: "Tratado de la Unión Europea (versión consolidada, DOUE C 202 de 7.6.2016)",
  nombreCorto: "TUE",
  fecha: null as string | null,
  total: 7,
  enPagina: 7,
  articulos: [] as { articulo: string }[],
  temas: [] as { numero: number; titulo: string; bloque: string }[],
};

describe("introducción de las páginas por ley", () => {
  it("usa el H1 pedido y el artículo correcto", () => {
    expect(h1Ley("Ley 39/2015")).toBe("Test de la Ley 39/2015 gratis");
    expect(h1Ley("LO 2/1986")).toBe("Test de la Ley Orgánica 2/1986 gratis");
    expect(h1Ley("TREBEP")).toBe("Test del TREBEP gratis");
    expect(h1Ley("Código Penal")).toBe("Test del Código Penal gratis");
    expect(deNorma("Ley 39/2015")).toBe("de la Ley 39/2015");
    expect(deNorma("TREBEP")).toBe("del TREBEP");
    expect(deNorma("Real Decreto 208/1996, de 9 de febrero")).toBe("del Real Decreto 208/1996, de 9 de febrero");
  });

  it("nombra el TUE y la Ley 7/1985 en la introducción", () => {
    const tue = introLey({ ...corto, slug: "tue", fecha: "2016-06-07" });
    const local = introLey({
      ...minimo,
      nombre: "Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local",
      nombreCorto: "Ley 7/1985",
      slug: "ley-7-1985",
    });
    expect(tue[0]).toContain("test TUE");
    expect(tue[0]).toContain("Tratado de la Unión Europea");
    expect(local[0]).toContain("Ley 7/1985");
    expect(local[0]).toContain("Régimen Local");
    for (const parrafos of [tue, local]) {
      const n = palabras(parrafos);
      expect(n).toBeGreaterThanOrEqual(150);
      expect(n).toBeLessThanOrEqual(250);
    }
  });


  it("se queda entre 150 y 250 palabras", () => {
    for (const input of [largo, corto, minimo]) {
      const n = palabras(introLey(input));
      expect(n).toBeGreaterThanOrEqual(150);
      expect(n).toBeLessThanOrEqual(250);
    }
  });
});

describe("introducción de las normas de otras oposiciones", () => {
  it("nombra las oposiciones y se queda entre 150 y 250 palabras", () => {
    const parrafos = introLeyOposiciones({
      nombre: "Ley 58/2003, de 17 de diciembre, General Tributaria",
      nombreCorto: "LGT",
      fecha: "2026-10-09",
      total: 293,
      enPagina: 10,
      articulos: [{ articulo: "104" }, { articulo: "150" }],
      oposiciones: ["Agente de Hacienda"],
    });
    expect(parrafos[0]).toContain("Agente de Hacienda");
    const n = palabras(parrafos);
    expect(n).toBeGreaterThanOrEqual(150);
    expect(n).toBeLessThanOrEqual(250);
  });
});
