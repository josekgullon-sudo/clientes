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
import { alCambiarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

type Compra = {
  transaction_id: string;
  value: number;
  currency: string;
  item_id: string;
  item_name: string;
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

/** Envía sign_up o purchase una sola vez, sin correo ni otros datos personales. */
export function MedirConversion({ compra }: { compra?: Compra | null }) {
  useEffect(() => {
    if (compra?.transaction_id) guardarCompraPendiente(compra);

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
      if (!pendiente?.transaction_id) return;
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
    };

    intentar();
    return alCambiarConsentimiento(() => intentar());
  }, [compra]);

  return null;
}
