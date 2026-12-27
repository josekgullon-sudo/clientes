/** Evita repetir sign_up o purchase en el mismo navegador. Sin datos personales. */

export const CLAVE_SIGN_UP = "ga4-sign_up";
export const COOKIE_ALTA = "oc_alta";

export function clavePurchase(transactionId: string): string {
  return `ga4-purchase-${transactionId}`;
}

export function yaEnviado(clave: string): boolean {
  try {
    return localStorage.getItem(clave) === "1";
  } catch {
    return false;
  }
}

export function marcarEnviado(clave: string) {
  try {
    localStorage.setItem(clave, "1");
  } catch {
    /* sin almacenamiento: puede repetirse en otra visita */
  }
}

export function leerCookieAlta(): "google" | "email" | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_ALTA}=([^;]*)`));
  const v = m?.[1];
  return v === "google" || v === "email" ? v : null;
}

export function borrarCookieAlta() {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_ALTA}=; Max-Age=0; Path=/; SameSite=Lax`;
}

export function metodoAltaValido(valor: unknown): "google" | "email" {
  return valor === "google" ? "google" : "email";
}
