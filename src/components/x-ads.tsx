"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { esRutaSinMedicion, esTraficoInterno } from "@/lib/analitica/interno";
import { snippetBaseX, vaciarColaX } from "@/lib/analitica/x-ads";
import { alCambiarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

/** Píxeles de X Ads (qcyw4 y roue7). Solo se cargan si la persona ha aceptado las cookies de publicidad. */
export function XAds() {
  const ruta = usePathname();
  const [aceptado, setAceptado] = useState(false);

  useEffect(() => {
    const revisar = () => setAceptado(leerConsentimiento() === "si" && !esTraficoInterno() && !esRutaSinMedicion(ruta));
    revisar();
    return alCambiarConsentimiento((v) => {
      // Al retirar el consentimiento recargamos para que el píxel ya cargado deje de funcionar.
      if (v !== "si" && window.twq) window.location.reload();
      else revisar();
    });
  }, [ruta]);

  if (!aceptado) return null;
  return (
    <Script
      id="x-ads"
      strategy="afterInteractive"
      onLoad={() => vaciarColaX(leerConsentimiento())}
    >
      {snippetBaseX()}
    </Script>
  );
}

declare global {
  interface Window {
    twq?: (...args: unknown[]) => void;
  }
}
