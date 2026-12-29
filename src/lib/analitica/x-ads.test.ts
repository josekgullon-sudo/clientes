import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  URL_UWT,
  X_EVENTO_COMPRA,
  claveCompraX,
  enviarCompraX,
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
  it("el código base pide uwt.js y configura el píxel qcyw4", () => {
    const snippet = snippetBaseX();
    expect(snippet).toContain(URL_UWT);
    expect(snippet).toContain("twq('config','qcyw4')");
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
});
