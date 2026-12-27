import { describe, expect, it } from "vitest";
import { clavePurchase, metodoAltaValido } from "./conversiones";
import { esRutaSinMedicion } from "./interno";
import { paramsPurchase } from "./google-analytics";

describe("conversiones GA4", () => {
  it("acepta solo métodos de alta conocidos", () => {
    expect(metodoAltaValido("google")).toBe("google");
    expect(metodoAltaValido("email")).toBe("email");
    expect(metodoAltaValido("otro")).toBe("email");
  });

  it("arma una clave de compra por transacción", () => {
    expect(clavePurchase("cs_test_123")).toBe("ga4-purchase-cs_test_123");
  });

  it("no incluye datos personales en purchase", () => {
    const params = paramsPurchase({
      transaction_id: "cs_live_abc",
      value: 69,
      currency: "EUR",
      item_id: "anual",
      item_name: "Premium anual",
    });
    expect(params).toEqual({
      transaction_id: "cs_live_abc",
      value: 69,
      currency: "EUR",
      item_id: "anual",
      item_name: "Premium anual",
    });
    expect(JSON.stringify(params)).not.toMatch(/@|email|nombre/i);
  });

  it("excluye el panel de administración y no usa la ciudad", () => {
    expect(esRutaSinMedicion("/admin")).toBe(true);
    expect(esRutaSinMedicion("/admin/usuarios")).toBe(true);
    expect(esRutaSinMedicion("/administrativo-estado")).toBe(false);
    expect(esRutaSinMedicion("/")).toBe(false);
  });
});
