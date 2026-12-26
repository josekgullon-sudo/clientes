/* Service worker mínimo: habilita la instalación en Android/Chrome.
 * No cachea HTML, APIs, autenticación, Stripe ni Supabase. Todo pasa a la red. */
const BLOQUEADAS = [/^\/api\//, /^\/auth\//, /^\/app(\/|$)/, /^\/admin(\/|$)/, /^\/entrar/, /^\/suscripcion/];

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (BLOQUEADAS.some((r) => r.test(url.pathname))) return;
  if (req.headers.get("accept")?.includes("text/html")) return;

  event.respondWith(fetch(req));
});
