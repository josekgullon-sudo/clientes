import { describe, expect, it, vi } from "vitest";
import {
  GA_MEASUREMENT_ID_POR_DEFECTO,
  enviarEventoGa,
  idMedicionGa4,
  snippetInicioGa4,
  urlScriptGtag,
} from "./google-analytics";

describe("Google Analytics 4", () => {
  it("usa el ID de medición de producción G-HKDESYFHEB", () => {
    expect(GA_MEASUREMENT_ID_POR_DEFECTO).toBe("G-HKDESYFHEB");
    expect(idMedicionGa4(undefined)).toBe("G-HKDESYFHEB");
    expect(idMedicionGa4("")).toBe("G-HKDESYFHEB");
    expect(idMedicionGa4("   ")).toBe("G-HKDESYFHEB");
  });

  it("permite sobreescribir el ID con NEXT_PUBLIC_GA_MEASUREMENT_ID", () => {
    expect(idMedicionGa4("G-TEST1234")).toBe("G-TEST1234");
    expect(idMedicionGa4("  G-OTRO99  ")).toBe("G-OTRO99");
  });

  it("ignora un valor de entorno que no es un ID de GA4", () => {
    expect(idMedicionGa4("AW-18513329642")).toBe("G-HKDESYFHEB");
    expect(idMedicionGa4("javascript:alert(1)")).toBe("G-HKDESYFHEB");
  });

  it("carga gtag.js con el ID de medición y la inicialización estándar", () => {
    const id = idMedicionGa4(undefined);
    expect(urlScriptGtag(id)).toBe("https://www.googletagmanager.com/gtag/js?id=G-HKDESYFHEB");
    const snippet = snippetInicioGa4(id);
    expect(snippet).toContain("gtag('js',new Date())");
    expect(snippet).toContain("gtag('config','G-HKDESYFHEB')");
    expect(snippet).toContain("window.dataLayer");
  });

  it("enviarEventoGa no lanza en SSR ni si falta gtag", () => {
    expect(() => enviarEventoGa("test_gratis_inicio", { oposicion: "aux-age", tema: "1", ronda: 1 })).not.toThrow();
  });

  it("enviarEventoGa llama a window.gtag solo si existe", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    enviarEventoGa("calculadora_nota_calculada", { oposicion: "aux-age" });
    expect(gtag).toHaveBeenCalledWith("event", "calculadora_nota_calculada", { oposicion: "aux-age" });
    vi.unstubAllGlobals();
  });

  it("guarda el evento si gtag aún no está y lo envía al vaciar la cola", async () => {
    const { vaciarColaGa } = await import("./google-analytics");
    vi.stubGlobal("window", {});
    enviarEventoGa("sign_up", { method: "email" });
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    vaciarColaGa();
    expect(gtag).toHaveBeenCalledWith("event", "sign_up", { method: "email" });
    vi.unstubAllGlobals();
  });
});
