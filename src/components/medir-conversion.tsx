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
  enviarCompraX2,
  enviarRegistroX,
  guardarCompraXPendiente,
  guardarCompraX2Pendiente,
  guardarRegistroXPendiente,
  leerCompraXPendiente,
  leerCompraX2Pendiente,
  leerRegistroXPendiente,
  claveCompraX,
  claveCompraX2,
  limpiarSessionIdDeUrl,
  payloadCompraX,
  payloadCompraPremiumX,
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

function yaMarcado(clave: string): boolean {
  try {
    return localStorage.getItem(clave) === "1";
  } catch {
    return false;
  }
}

/** Envía sign_up o purchase una sola vez. GA4 va sin correo; X solo si el pago está cobrado. */
export function MedirConversion({ compra, usuarioId }: { compra?: Compra | null; usuarioId?: string | null }) {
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
      const compraX2 = payloadCompraPremiumX({
        sessionId: compra.transaction_id,
        amountTotal: compra.importeCentimos,
        paymentStatus: compra.pagado ? "paid" : "unpaid",
      });
      if (compraX2) guardarCompraX2Pendiente(compraX2);
    }

    const intentar = () => {
      const consentimiento = leerConsentimiento();
      const metodo = leerCookieAlta();
      if (metodo && consentimiento === "no") borrarCookieAlta();
      if (consentimiento !== "si") return;

      if (metodo && usuarioId) guardarRegistroXPendiente(usuarioId);

      if (metodo && !yaEnviado(CLAVE_SIGN_UP)) {
        enviarEventoGa("sign_up", { method: metodo });
        marcarEnviado(CLAVE_SIGN_UP);
      }

      const registroId = leerRegistroXPendiente();
      if (registroId) {
        vaciarColaX(consentimiento);
        enviarRegistroX(registroId, consentimiento);
      }
      if (metodo && usuarioId && yaMarcado(`x-registro-${usuarioId}`)) borrarCookieAlta();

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

      vaciarColaX(consentimiento);
      const compraX = leerCompraXPendiente();
      const compraX2 = leerCompraX2Pendiente();
      if (compraX) enviarCompraX(compraX, consentimiento);
      if (compraX2) enviarCompraX2(compraX2, consentimiento);
      const idSesion = compra?.transaction_id ?? compraX?.conversion_id ?? compraX2?.conversion_id;
      if (!idSesion || !compra?.pagado) return;
      if (yaMarcado(claveCompraX(idSesion)) && yaMarcado(claveCompraX2(idSesion))) limpiarSessionIdDeUrl();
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
  }, [compra, usuarioId]);

  return null;
}
