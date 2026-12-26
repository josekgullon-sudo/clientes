import Script from "next/script";
import { idMedicionGa4, snippetInicioGa4, urlScriptGtag } from "@/lib/analitica/google-analytics";

/**
 * Etiqueta oficial de Google Analytics 4 (gtag.js).
 * Se monta en el layout raíz para cubrir todas las páginas.
 * Carga después de la hidratación para no bloquear el renderizado.
 */
export function GoogleAnalytics() {
  const id = idMedicionGa4();
  return (
    <>
      <Script src={urlScriptGtag(id)} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {snippetInicioGa4(id)}
      </Script>
    </>
  );
}
