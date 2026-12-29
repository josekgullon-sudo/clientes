/** Píxel de X Ads. El script solo se pide si hay consentimiento de publicidad. */

export const X_PIXEL_ID = "qcyw4";
export const X_EVENTO_COMPRA = "tw-qcyw4-ror7v";
export const URL_UWT = "https://static.ads-twitter.com/uwt.js";

const CLAVE_PENDIENTE = "x-purchase-pendiente";

export type CompraX = {
  value: number;
  currency: "EUR";
  conversion_id: string;
  email_address?: string;
};

type VentanaX = {
  twq?: ((...args: unknown[]) => void) & { queue?: unknown[] };
};

const cola: CompraX[] = [];

/** Código base de X: define twq, pide uwt.js y configura el píxel qcyw4. */
export function snippetBaseX(): string {
  return `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='${URL_UWT}',a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');twq('config','${X_PIXEL_ID}');`;
}

export function claveCompraX(sessionId: string): string {
  return `x-purchase-${sessionId}`;
}

function emailUtil(valor: string | null | undefined): string | undefined {
  const email = valor?.trim();
  if (!email || !email.includes("@") || email.length > 254) return undefined;
  return email;
}

/**
 * Arma el evento de compra con la sesión ya verificada.
 * Solo si Stripe marca el pago como paid. El correo se omite si no hay uno escrito.
 */
export function payloadCompraX(input: {
  sessionId: string;
  amountTotal: number | null | undefined;
  paymentStatus: string | null | undefined;
  email?: string | null;
}): CompraX | null {
  if (!/^cs_[A-Za-z0-9_]+$/.test(input.sessionId)) return null;
  if (input.paymentStatus !== "paid") return null;
  if (typeof input.amountTotal !== "number" || !Number.isFinite(input.amountTotal)) return null;
  const compra: CompraX = {
    value: input.amountTotal / 100,
    currency: "EUR",
    conversion_id: input.sessionId,
  };
  const email = emailUtil(input.email);
  if (email) compra.email_address = email;
  return compra;
}

function twqActual() {
  if (typeof window === "undefined") return null;
  const twq = (window as Window & VentanaX).twq;
  return typeof twq === "function" ? twq : null;
}

function yaEnviado(clave: string): boolean {
  try {
    return localStorage.getItem(clave) === "1";
  } catch {
    return false;
  }
}

function marcarEnviado(clave: string) {
  try {
    localStorage.setItem(clave, "1");
  } catch {
    /* sin almacenamiento: puede repetirse en otra visita */
  }
}

export function guardarCompraXPendiente(compra: CompraX) {
  try {
    sessionStorage.setItem(CLAVE_PENDIENTE, JSON.stringify(compra));
  } catch {
    /* sin almacenamiento */
  }
}

export function leerCompraXPendiente(): CompraX | null {
  try {
    const crudo = sessionStorage.getItem(CLAVE_PENDIENTE);
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as CompraX;
    if (!datos?.conversion_id || datos.currency !== "EUR") return null;
    if (!/^cs_[A-Za-z0-9_]+$/.test(datos.conversion_id)) return null;
    if (typeof datos.value !== "number" || !Number.isFinite(datos.value)) return null;
    const compra: CompraX = {
      value: datos.value,
      currency: "EUR",
      conversion_id: datos.conversion_id,
    };
    const email = datos.email_address?.trim();
    if (email && email.includes("@")) compra.email_address = email;
    return compra;
  } catch {
    return null;
  }
}

export function borrarCompraXPendiente() {
  try {
    sessionStorage.removeItem(CLAVE_PENDIENTE);
  } catch {
    /* sin almacenamiento */
  }
}

function enviarAhora(compra: CompraX): boolean {
  const twq = twqActual();
  if (!twq) return false;
  const params: Record<string, string | number> = {
    value: compra.value,
    currency: "EUR",
    conversion_id: compra.conversion_id,
  };
  if (compra.email_address) params.email_address = compra.email_address;
  twq("event", X_EVENTO_COMPRA, params);
  marcarEnviado(claveCompraX(compra.conversion_id));
  borrarCompraXPendiente();
  return true;
}

/**
 * Dispara la compra de X una sola vez.
 * Sin consentimiento de publicidad no envía nada y no marca la sesión como enviada.
 */
export function enviarCompraX(compra: CompraX, consentimiento: string | null): boolean {
  if (consentimiento !== "si") return false;
  if (typeof window === "undefined") return false;
  if (yaEnviado(claveCompraX(compra.conversion_id))) {
    borrarCompraXPendiente();
    return false;
  }
  if (enviarAhora(compra)) return true;
  if (!cola.some((c) => c.conversion_id === compra.conversion_id)) cola.push(compra);
  guardarCompraXPendiente(compra);
  return false;
}

/** Cuando uwt.js ya definió twq, vacía las compras que esperaban el píxel. */
export function vaciarColaX(consentimiento: string | null) {
  if (consentimiento !== "si") {
    cola.length = 0;
    return;
  }
  while (cola.length > 0) {
    const compra = cola.shift();
    if (!compra) break;
    if (yaEnviado(claveCompraX(compra.conversion_id))) continue;
    if (!enviarAhora(compra)) {
      cola.unshift(compra);
      break;
    }
  }
}

/** Quita session_id de la barra de direcciones y deja suscripcion=ok. */
export function limpiarSessionIdDeUrl() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (!url.searchParams.has("session_id")) return;
  url.searchParams.delete("session_id");
  const siguiente = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", siguiente);
}
