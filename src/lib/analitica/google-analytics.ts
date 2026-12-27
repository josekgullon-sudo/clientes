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

const cola: { nombre: string; params?: Record<string, string | number | boolean> }[] = [];

function gtagActual() {
  if (typeof window === "undefined") return null;
  const gtag = (window as Window & VentanaGa).gtag;
  return typeof gtag === "function" ? gtag : null;
}

/** Vacía eventos pendientes cuando gtag ya está cargado. */
export function vaciarColaGa() {
  const gtag = gtagActual();
  if (!gtag) return;
  while (cola.length > 0) {
    const ev = cola.shift();
    if (!ev) break;
    if (ev.params) gtag("event", ev.nombre, ev.params);
    else gtag("event", ev.nombre);
  }
}

/**
 * Envía un evento a GA4. No hace nada en el servidor, en tests o si gtag aún no está.
 * Nunca lanza: el embudo público no puede romperse por la analítica.
 */
export function enviarEventoGa(nombre: string, params?: Record<string, string | number | boolean>): void {
  try {
    if (typeof window === "undefined") return;
    const gtag = gtagActual();
    if (!gtag) {
      cola.push({ nombre, params });
      return;
    }
    vaciarColaGa();
    if (params) gtag("event", nombre, params);
    else gtag("event", nombre);
  } catch {
    /* sin gtag: la página sigue igual */
  }
}

/** Parámetros de purchase admitidos: sin correo, nombre ni otros datos personales. */
export function paramsPurchase(input: {
  transaction_id: string;
  value: number;
  currency: string;
  item_id: string;
  item_name: string;
}): Record<string, string | number> {
  return {
    transaction_id: input.transaction_id,
    value: input.value,
    currency: input.currency,
    item_id: input.item_id,
    item_name: input.item_name,
  };
}
