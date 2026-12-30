/** Píxel de X Ads. El script solo se pide si hay consentimiento de publicidad. */

export const X_PIXEL_ID = "qcyw4";
export const X_PIXEL_ID_2 = "roue7";
export const X_EVENTO_COMPRA = "tw-qcyw4-ror7v";
export const X_EVENTO_REGISTRO_2 = "tw-roue7-rouew";
export const X_EVENTO_COMPRA_2 = "tw-roue7-rouex";
export const URL_UWT = "https://static.ads-twitter.com/uwt.js";

const CLAVE_PENDIENTE = "x-purchase-pendiente";
const CLAVE_PENDIENTE_2 = "x-roue7-purchase-pendiente";
const CLAVE_REGISTRO_PENDIENTE = "x-registro-pendiente";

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
const colaCompra2: CompraPremiumX[] = [];
const colaRegistro: string[] = [];

export type CompraPremiumX = {
  value: number;
  currency: "EUR";
  conversion_id: string;
};

/** Código base de X: un solo uwt.js y los dos píxeles, qcyw4 y roue7. */
export function snippetBaseX(): string {
  return `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='${URL_UWT}',a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');twq('config','${X_PIXEL_ID}');twq('config','${X_PIXEL_ID_2}');`;
}

export function claveCompraX(sessionId: string): string {
  return `x-purchase-${sessionId}`;
}

export function claveCompraX2(sessionId: string): string {
  return `x-roue7-purchase-${sessionId}`;
}

export function claveRegistroX(usuarioId: string): string {
  return `x-registro-${usuarioId}`;
}

function usuarioValido(usuarioId: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(usuarioId);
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

/** Compra del píxel roue7: mismo importe y sesión, sin correo. */
export function payloadCompraPremiumX(input: {
  sessionId: string;
  amountTotal: number | null | undefined;
  paymentStatus: string | null | undefined;
}): CompraPremiumX | null {
  if (!/^cs_[A-Za-z0-9_]+$/.test(input.sessionId)) return null;
  if (input.paymentStatus !== "paid") return null;
  if (typeof input.amountTotal !== "number" || !Number.isFinite(input.amountTotal)) return null;
  return {
    value: input.amountTotal / 100,
    currency: "EUR",
    conversion_id: input.sessionId,
  };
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

export function guardarCompraX2Pendiente(compra: CompraPremiumX) {
  try {
    sessionStorage.setItem(CLAVE_PENDIENTE_2, JSON.stringify(compra));
  } catch {
    /* sin almacenamiento */
  }
}

export function leerCompraX2Pendiente(): CompraPremiumX | null {
  try {
    const crudo = sessionStorage.getItem(CLAVE_PENDIENTE_2);
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as CompraPremiumX;
    if (!datos?.conversion_id || datos.currency !== "EUR") return null;
    if (!/^cs_[A-Za-z0-9_]+$/.test(datos.conversion_id)) return null;
    if (typeof datos.value !== "number" || !Number.isFinite(datos.value)) return null;
    return { value: datos.value, currency: "EUR", conversion_id: datos.conversion_id };
  } catch {
    return null;
  }
}

export function borrarCompraX2Pendiente() {
  try {
    sessionStorage.removeItem(CLAVE_PENDIENTE_2);
  } catch {
    /* sin almacenamiento */
  }
}

export function guardarRegistroXPendiente(usuarioId: string) {
  if (!usuarioValido(usuarioId)) return;
  try {
    sessionStorage.setItem(CLAVE_REGISTRO_PENDIENTE, usuarioId);
  } catch {
    /* sin almacenamiento */
  }
}

export function leerRegistroXPendiente(): string | null {
  try {
    const id = sessionStorage.getItem(CLAVE_REGISTRO_PENDIENTE);
    return id && usuarioValido(id) ? id : null;
  } catch {
    return null;
  }
}

export function borrarRegistroXPendiente() {
  try {
    sessionStorage.removeItem(CLAVE_REGISTRO_PENDIENTE);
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

function enviarCompra2Ahora(compra: CompraPremiumX): boolean {
  const twq = twqActual();
  if (!twq) return false;
  twq("event", X_EVENTO_COMPRA_2, {
    value: compra.value,
    currency: "EUR",
    conversion_id: compra.conversion_id,
  });
  marcarEnviado(claveCompraX2(compra.conversion_id));
  borrarCompraX2Pendiente();
  return true;
}

/** Compra Premium del píxel roue7. La marca de qcyw4 no bloquea este envío. */
export function enviarCompraX2(compra: CompraPremiumX, consentimiento: string | null): boolean {
  if (consentimiento !== "si") return false;
  if (typeof window === "undefined") return false;
  if (yaEnviado(claveCompraX2(compra.conversion_id))) {
    borrarCompraX2Pendiente();
    return false;
  }
  if (enviarCompra2Ahora(compra)) return true;
  if (!colaCompra2.some((c) => c.conversion_id === compra.conversion_id)) colaCompra2.push(compra);
  guardarCompraX2Pendiente(compra);
  return false;
}

function enviarRegistroAhora(usuarioId: string): boolean {
  const twq = twqActual();
  if (!twq) return false;
  twq("event", X_EVENTO_REGISTRO_2, { conversion_id: usuarioId });
  marcarEnviado(claveRegistroX(usuarioId));
  borrarRegistroXPendiente();
  return true;
}

/** Registro del píxel roue7, una vez por id de usuario. Sin consentimiento no se envía. */
export function enviarRegistroX(usuarioId: string, consentimiento: string | null): boolean {
  if (consentimiento !== "si") return false;
  if (typeof window === "undefined") return false;
  if (!usuarioValido(usuarioId)) return false;
  if (yaEnviado(claveRegistroX(usuarioId))) {
    borrarRegistroXPendiente();
    return false;
  }
  if (enviarRegistroAhora(usuarioId)) return true;
  if (!colaRegistro.includes(usuarioId)) colaRegistro.push(usuarioId);
  guardarRegistroXPendiente(usuarioId);
  return false;
}

/** Cuando uwt.js ya definió twq, vacía compras y registros que esperaban el píxel. */
export function vaciarColaX(consentimiento: string | null) {
  if (consentimiento !== "si") {
    cola.length = 0;
    colaCompra2.length = 0;
    colaRegistro.length = 0;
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
  while (colaCompra2.length > 0) {
    const compra = colaCompra2.shift();
    if (!compra) break;
    if (yaEnviado(claveCompraX2(compra.conversion_id))) continue;
    if (!enviarCompra2Ahora(compra)) {
      colaCompra2.unshift(compra);
      break;
    }
  }
  while (colaRegistro.length > 0) {
    const usuarioId = colaRegistro.shift();
    if (!usuarioId) break;
    if (yaEnviado(claveRegistroX(usuarioId))) continue;
    if (!enviarRegistroAhora(usuarioId)) {
      colaRegistro.unshift(usuarioId);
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
