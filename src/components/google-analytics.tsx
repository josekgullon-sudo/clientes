"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { idMedicionGa4, snippetInicioGa4, urlScriptGtag, vaciarColaGa } from "@/lib/analitica/google-analytics";
import { esRutaSinMedicion, esTraficoInterno } from "@/lib/analitica/interno";
import { alCambiarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

/**
 * GA4 solo se carga si hay consentimiento, fuera del panel y sin la marca de tráfico interno.
 */
export function GoogleAnalytics() {
  const ruta = usePathname();
  const [activo, setActivo] = useState(false);
  const id = idMedicionGa4();

  useEffect(() => {
    const revisar = () => {
      const consentimiento = leerConsentimiento() === "si";
      const interno = esTraficoInterno() || esRutaSinMedicion(ruta);
      setActivo(consentimiento && !interno);
    };
    revisar();
    return alCambiarConsentimiento(() => {
      if (leerConsentimiento() !== "si" && window.gtag) window.location.reload();
      else revisar();
    });
  }, [ruta]);

  if (!activo) return null;
  return (
    <>
      <Script src={urlScriptGtag(id)} strategy="lazyOnload" />
      <Script id="google-analytics" strategy="lazyOnload" onLoad={() => vaciarColaGa()}>
        {snippetInicioGa4(id)}
      </Script>
    </>
  );
}
