"use client";

import { useEffect } from "react";
import { enviarEventoGa } from "@/lib/analitica/google-analytics";
import {
  CLAVE_SIGN_UP,
  borrarCookieAlta,
  clavePurchase,
  leerCookieAlta,
  marcarEnviado,
  yaEnviado,
} from "@/lib/analitica/conversiones";
import {
  enviarCompraX,
  guardarCompraXPendiente,
  leerCompraXPendiente,
  claveCompraX,
  limpiarSessionIdDeUrl,
  payloadCompraX,
  vaciarColaX,
} from "@/lib/analitica/x-ads";
import { alCambiarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

type Compra = {
  transaction_id: string;
  value: number;
  currency: string;
  item_id: string;
  item_name: string;
  pagado?: boolean;
  importeCentimos?: number | null;
  email?: string | null;
};

const CLAVE_COMPRA_PENDIENTE = "ga4-purchase-pendiente";

function leerCompraPendiente(): Compra | null {
  try {
    const crudo = sessionStorage.getItem(CLAVE_COMPRA_PENDIENTE);
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as Compra;
    if (!datos?.transaction_id) return null;
    return datos;
  } catch {
    return null;
  }
}

function guardarCompraPendiente(compra: Compra) {
  try {
    sessionStorage.setItem(CLAVE_COMPRA_PENDIENTE, JSON.stringify(compra));
  } catch {
    /* sin almacenamiento */
  }
}

function borrarCompraPendiente() {
  try {
    sessionStorage.removeItem(CLAVE_COMPRA_PENDIENTE);
  } catch {
    /* sin almacenamiento */
  }
}

/** Envía sign_up o purchase una sola vez. GA4 va sin correo; X solo si el pago está cobrado. */
export function MedirConversion({ compra }: { compra?: Compra | null }) {
  useEffect(() => {
    if (compra?.transaction_id) {
      guardarCompraPendiente({
        transaction_id: compra.transaction_id,
        value: compra.value,
        currency: compra.currency,
        item_id: compra.item_id,
        item_name: compra.item_name,
      });
      const compraX = payloadCompraX({
        sessionId: compra.transaction_id,
        amountTotal: compra.importeCentimos,
        paymentStatus: compra.pagado ? "paid" : "unpaid",
        email: compra.email,
      });
      if (compraX) guardarCompraXPendiente(compraX);
    }

    const intentar = () => {
      const consentimiento = leerConsentimiento();
      const metodo = leerCookieAlta();
      if (metodo && consentimiento === "no") borrarCookieAlta();
      if (consentimiento !== "si") return;

      if (metodo && !yaEnviado(CLAVE_SIGN_UP)) {
        enviarEventoGa("sign_up", { method: metodo });
        marcarEnviado(CLAVE_SIGN_UP);
      }
      if (metodo) borrarCookieAlta();

      const pendiente = compra ?? leerCompraPendiente();
      if (pendiente?.transaction_id) {
        const clave = clavePurchase(pendiente.transaction_id);
        if (!yaEnviado(clave)) {
          enviarEventoGa("purchase", {
            transaction_id: pendiente.transaction_id,
            value: pendiente.value,
            currency: pendiente.currency,
            item_id: pendiente.item_id,
            item_name: pendiente.item_name,
          });
          marcarEnviado(clave);
        }
        borrarCompraPendiente();
      }

      const compraX = leerCompraXPendiente();
      if (!compraX) return;
      vaciarColaX(consentimiento);
      const enviada = enviarCompraX(compraX, consentimiento);
      let yaEstaba = false;
      try {
        yaEstaba = localStorage.getItem(claveCompraX(compraX.conversion_id)) === "1";
      } catch {
        yaEstaba = false;
      }
      if (enviada || yaEstaba) limpiarSessionIdDeUrl();
    };

    intentar();
    const reintento = window.setInterval(() => intentar(), 250);
    const parar = window.setTimeout(() => window.clearInterval(reintento), 8000);
    const off = alCambiarConsentimiento(() => intentar());
    return () => {
      window.clearInterval(reintento);
      window.clearTimeout(parar);
      off();
    };
  }, [compra]);

  return null;
}
