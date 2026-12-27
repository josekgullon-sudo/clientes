"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { esRutaSinMedicion, esTraficoInterno } from "@/lib/analitica/interno";
import { alCambiarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

const GOOGLE_ADS = "AW-18513329642";
// gtag.js lo carga GA4 si hay consentimiento; si Ads monta antes, define gtag igual.
const configuracion = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('config','${GOOGLE_ADS}');`;

/** Etiqueta de Google Ads. Solo se carga si la persona ha aceptado las cookies de publicidad. */
export function GoogleAds() {
  const ruta = usePathname();
  const [aceptado, setAceptado] = useState(false);

  useEffect(() => {
    const revisar = () => setAceptado(leerConsentimiento() === "si" && !esTraficoInterno() && !esRutaSinMedicion(ruta));
    revisar();
    return alCambiarConsentimiento((v) => {
      // Al retirar el consentimiento recargamos para que la etiqueta ya cargada deje de funcionar.
      if (v !== "si" && window.gtag) window.location.reload();
      else revisar();
    });
  }, [ruta]);

  if (!aceptado) return null;
  return (
    <Script id="google-ads" strategy="afterInteractive">
      {configuracion}
    </Script>
  );
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
