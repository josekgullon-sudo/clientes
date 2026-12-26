import { describe, expect, it } from "vitest";
import {
  ENLACES_OPOSICIONES,
  LANDING_OPOSICION,
  PRECIOS,
  TITULAR,
  TITULAR_INCOMPLETO,
  landingDeOposicion,
  normalizarUrlBase,
  precioMesEquivalente,
  urlAbsoluta,
} from "./sitio";

describe("precios publicados", () => {
  it("el anual coincide con lo que cobra Stripe", () => {
    expect(PRECIOS.anual).toBe(69);
    expect(PRECIOS.mensual).toBe(9.99);
    expect(precioMesEquivalente).toBeCloseTo(5.75, 2);
  });
});

describe("URL pública", () => {
  it("quita la barra final de la base", () => {
    expect(normalizarUrlBase("https://oposicionesclaras.com/")).toBe("https://oposicionesclaras.com");
    expect(normalizarUrlBase("https://oposicionesclaras.com///")).toBe("https://oposicionesclaras.com");
    expect(normalizarUrlBase("  https://oposicionesclaras.com/  ")).toBe("https://oposicionesclaras.com");
  });

  it("nunca genera doble barra al unir la ruta", () => {
    expect(urlAbsoluta("/")).not.toMatch(/https?:\/\/[^/]+\/\//);
    expect(urlAbsoluta("/test")).toBe(`${urlAbsoluta("/")}/test`);
    expect(urlAbsoluta("/sitemap.xml")).toBe(`${urlAbsoluta("/")}/sitemap.xml`);
    expect(urlAbsoluta("/reto")).not.toContain("//reto");
    expect(`${normalizarUrlBase("https://oposicionesclaras.com/")}/test`).toBe("https://oposicionesclaras.com/test");
    for (const ruta of Object.values(LANDING_OPOSICION)) {
      expect(urlAbsoluta(ruta)).not.toMatch(/https?:\/\/[^/]+\/\//);
    }
    expect(urlAbsoluta("/guias")).not.toMatch(/https?:\/\/[^/]+\/\//);
    expect(urlAbsoluta("/calculadora-nota")).not.toMatch(/https?:\/\/[^/]+\/\//);
  });
});

describe("landings de oposiciones", () => {
  it("asigna a cada oposición una ruta limpia en español", () => {
    expect(landingDeOposicion("aux-age")).toBe("/auxiliar-administrativo");
    expect(landingDeOposicion("admin-age")).toBe("/administrativo-estado");
    expect(landingDeOposicion("agente-aeat")).toBe("/agente-hacienda");
    expect(landingDeOposicion("tramitacion-procesal")).toBe("/tramitacion-procesal");
    expect(landingDeOposicion("auxilio-judicial")).toBe("/auxilio-judicial");
    expect(landingDeOposicion("policia-nacional")).toBe("/policia");
    expect(landingDeOposicion("guardia-civil")).toBe("/guardia-civil");
    expect(landingDeOposicion("policia-local-andalucia")).toBe("/policia-local-andalucia");
    expect(landingDeOposicion("correos")).toBe("/correos");
    expect(ENLACES_OPOSICIONES).toHaveLength(9);
  });
});

describe("titular", () => {
  it("identifica por completo a MONETIX LLC, sin marcadores pendientes", () => {
    expect(TITULAR.nombre).toBe("MONETIX LLC");
    expect(TITULAR_INCOMPLETO).toBe(false);
    expect(JSON.stringify(TITULAR)).not.toMatch(/\[|pendiente/i);
    expect(TITULAR.nif).toContain("30-1506187");
    expect(TITULAR.domicilio).toContain("Clovis, NM 88101");
    expect(TITULAR.email).toBe("hola@oposicionesclaras.com");
    expect(TITULAR.registro).toContain("3275319");
  });
});
