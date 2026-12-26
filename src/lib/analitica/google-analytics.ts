/** ID de medición de GA4 en producción. Se puede sobreescribir con NEXT_PUBLIC_GA_MEASUREMENT_ID. */
export const GA_MEASUREMENT_ID_POR_DEFECTO = "G-HKDESYFHEB";

const ID_GA4 = /^G-[A-Z0-9]+$/i;

/** Devuelve el ID de GA4: el de entorno si es válido, si no el de producción. */
export function idMedicionGa4(
  desdeEnv: string | undefined = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
): string {
  const candidato = desdeEnv?.trim();
  if (candidato && ID_GA4.test(candidato)) return candidato;
  return GA_MEASUREMENT_ID_POR_DEFECTO;
}

export function urlScriptGtag(id: string): string {
  return `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
}

/** Inicialización estándar de gtag.js: dataLayer, gtag('js') y gtag('config'). */
export function snippetInicioGa4(id: string): string {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`;
}
