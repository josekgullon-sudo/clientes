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

type VentanaGa = {
  gtag?: (...args: unknown[]) => void;
};

/**
 * Envía un evento a GA4. No hace nada en el servidor, en tests o si gtag aún no está.
 * Nunca lanza: el embudo público no puede romperse por la analítica.
 */
export function enviarEventoGa(nombre: string, params?: Record<string, string | number | boolean>): void {
  try {
    if (typeof window === "undefined") return;
    const gtag = (window as Window & VentanaGa).gtag;
    if (typeof gtag !== "function") return;
    if (params) gtag("event", nombre, params);
    else gtag("event", nombre);
  } catch {
    /* sin gtag: la página sigue igual */
  }
}
