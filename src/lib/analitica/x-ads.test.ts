import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  URL_UWT,
  X_EVENTO_COMPRA,
  X_EVENTO_COMPRA_2,
  X_EVENTO_REGISTRO_2,
  claveCompraX,
  claveCompraX2,
  claveRegistroX,
  enviarCompraX,
  enviarCompraX2,
  enviarRegistroX,
  payloadCompraPremiumX,
  payloadCompraX,
  snippetBaseX,
  vaciarColaX,
} from "./x-ads";

function memoria() {
  const datos = new Map<string, string>();
  return {
    getItem: (clave: string) => datos.get(clave) ?? null,
    setItem: (clave: string, valor: string) => {
      datos.set(clave, valor);
    },
    removeItem: (clave: string) => {
      datos.delete(clave);
    },
  };
}

beforeEach(() => {
  vaciarColaX("no");
});

afterEach(() => {
  vaciarColaX("no");
  vi.unstubAllGlobals();
});

describe("píxel de X Ads", () => {
  it("el código base pide un solo uwt.js y configura qcyw4 y roue7", () => {
    const snippet = snippetBaseX();
    expect(snippet).toContain(URL_UWT);
    expect(snippet.match(/uwt\.js/g)).toHaveLength(1);
    expect(snippet).toContain("twq('config','qcyw4')");
    expect(snippet).toContain("twq('config','roue7')");
    expect(snippet.indexOf("twq('config','qcyw4')")).toBeLessThan(snippet.indexOf("twq('config','roue7')"));
    expect(snippet).toContain("e.twq||");
  });

  it("arma la compra solo si Stripe marca el pago como paid", () => {
    expect(
      payloadCompraX({
        sessionId: "cs_test_123",
        amountTotal: 6900,
        paymentStatus: "unpaid",
        email: "ana@example.com",
      }),
    ).toBeNull();

    expect(
      payloadCompraX({
        sessionId: "cs_test_123",
        amountTotal: 6900,
        paymentStatus: "paid",
        email: "ana@example.com",
      }),
    ).toEqual({
      value: 69,
      currency: "EUR",
      conversion_id: "cs_test_123",
      email_address: "ana@example.com",
    });
  });

  it("omite el correo si el cliente no lo ha escrito", () => {
    const compra = payloadCompraX({
      sessionId: "cs_live_abc",
      amountTotal: 1299,
      paymentStatus: "paid",
      email: "  ",
    });
    expect(compra).toEqual({
      value: 12.99,
      currency: "EUR",
      conversion_id: "cs_live_abc",
    });
    expect(compra).not.toHaveProperty("email_address");
  });

  it("sin consentimiento no llama a twq ni marca la sesión", () => {
    const twq = vi.fn();
    const local = memoria();
    vi.stubGlobal("window", { twq });
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", memoria());

    const compra = payloadCompraX({
      sessionId: "cs_test_123",
      amountTotal: 6900,
      paymentStatus: "paid",
    });
    expect(compra).not.toBeNull();
    expect(enviarCompraX(compra!, null)).toBe(false);
    expect(enviarCompraX(compra!, "no")).toBe(false);
    expect(twq).not.toHaveBeenCalled();
    expect(local.getItem(claveCompraX("cs_test_123"))).toBeNull();
  });

  it("con consentimiento dispara el evento una sola vez", () => {
    const twq = vi.fn();
    const local = memoria();
    vi.stubGlobal("window", { twq });
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", memoria());

    const compra = payloadCompraX({
      sessionId: "cs_test_123",
      amountTotal: 6900,
      paymentStatus: "paid",
      email: "ana@example.com",
    })!;

    expect(enviarCompraX(compra, "si")).toBe(true);
    expect(twq).toHaveBeenCalledTimes(1);
    expect(twq).toHaveBeenCalledWith("event", X_EVENTO_COMPRA, {
      value: 69,
      currency: "EUR",
      conversion_id: "cs_test_123",
      email_address: "ana@example.com",
    });

    expect(enviarCompraX(compra, "si")).toBe(false);
    expect(twq).toHaveBeenCalledTimes(1);
  });

  it("si el píxel aún no está, guarda la compra y la envía al vaciar la cola", () => {
    const local = memoria();
    const sesion = memoria();
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", sesion);

    const compra = payloadCompraX({
      sessionId: "cs_test_999",
      amountTotal: 500,
      paymentStatus: "paid",
    })!;
    expect(enviarCompraX(compra, "si")).toBe(false);

    const twq = vi.fn();
    vi.stubGlobal("window", { twq });
    vaciarColaX("si");
    expect(twq).toHaveBeenCalledWith("event", X_EVENTO_COMPRA, {
      value: 5,
      currency: "EUR",
      conversion_id: "cs_test_999",
    });
    vaciarColaX("si");
    expect(twq).toHaveBeenCalledTimes(1);
  });

  it("la compra Premium de roue7 usa el importe real y no lleva correo", () => {
    expect(
      payloadCompraPremiumX({
        sessionId: "cs_test_123",
        amountTotal: 6900,
        paymentStatus: "unpaid",
      }),
    ).toBeNull();
    expect(
      payloadCompraPremiumX({
        sessionId: "cs_test_123",
        amountTotal: 6900,
        paymentStatus: "paid",
      }),
    ).toEqual({
      value: 69,
      currency: "EUR",
      conversion_id: "cs_test_123",
    });
  });

  it("el envío de un píxel no bloquea al otro y cada uno se deduplica solo", () => {
    const twq = vi.fn();
    const local = memoria();
    vi.stubGlobal("window", { twq });
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", memoria());

    const compra = payloadCompraX({
      sessionId: "cs_test_123",
      amountTotal: 6900,
      paymentStatus: "paid",
      email: "ana@example.com",
    })!;
    const premium = payloadCompraPremiumX({
      sessionId: "cs_test_123",
      amountTotal: 6900,
      paymentStatus: "paid",
    })!;

    expect(enviarCompraX(compra, "si")).toBe(true);
    expect(enviarCompraX2(premium, "si")).toBe(true);
    expect(twq).toHaveBeenCalledWith("event", X_EVENTO_COMPRA, {
      value: 69,
      currency: "EUR",
      conversion_id: "cs_test_123",
      email_address: "ana@example.com",
    });
    expect(twq).toHaveBeenCalledWith("event", X_EVENTO_COMPRA_2, {
      value: 69,
      currency: "EUR",
      conversion_id: "cs_test_123",
    });
    expect(enviarCompraX(compra, "si")).toBe(false);
    expect(enviarCompraX2(premium, "si")).toBe(false);
    expect(twq).toHaveBeenCalledTimes(2);
    expect(local.getItem(claveCompraX("cs_test_123"))).toBe("1");
    expect(local.getItem(claveCompraX2("cs_test_123"))).toBe("1");
  });

  it("el registro de roue7 exige consentimiento y se envía una vez por usuario", () => {
    const twq = vi.fn();
    const local = memoria();
    vi.stubGlobal("window", { twq });
    vi.stubGlobal("localStorage", local);
    vi.stubGlobal("sessionStorage", memoria());
    const usuario = "11111111-2222-4333-8444-555555555555";

    expect(enviarRegistroX(usuario, null)).toBe(false);
    expect(enviarRegistroX(usuario, "no")).toBe(false);
    expect(twq).not.toHaveBeenCalled();

    expect(enviarRegistroX(usuario, "si")).toBe(true);
    expect(twq).toHaveBeenCalledWith("event", X_EVENTO_REGISTRO_2, { conversion_id: usuario });
    expect(enviarRegistroX(usuario, "si")).toBe(false);
    expect(twq).toHaveBeenCalledTimes(1);
    expect(local.getItem(claveRegistroX(usuario))).toBe("1");
  });

  it("sin consentimiento la compra Premium no llama a twq", () => {
    const twq = vi.fn();
    vi.stubGlobal("window", { twq });
    vi.stubGlobal("localStorage", memoria());
    vi.stubGlobal("sessionStorage", memoria());
    const premium = payloadCompraPremiumX({
      sessionId: "cs_test_123",
      amountTotal: 1299,
      paymentStatus: "paid",
    })!;
    expect(enviarCompraX2(premium, "no")).toBe(false);
    expect(twq).not.toHaveBeenCalled();
  });
});
