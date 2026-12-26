"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { alCambiarConsentimiento, guardarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

/**
 * Banner de consentimiento: las cookies técnicas y GA4 no lo necesitan, las de Google Ads sí.
 * Aceptar y rechazar pesan lo mismo. No aparece durante un test ni en el área privada (tiene
 * barras de acción fijas abajo); sin respuesta, Google Ads no se carga.
 */
export function AvisoCookies() {
  const ruta = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- depende de localStorage, solo existe en el cliente
    setVisible(leerConsentimiento() === null);
    // Si se borra la elección desde la política de cookies, el banner vuelve a salir.
    return alCambiarConsentimiento((v) => setVisible(v === null));
  }, []);

  const oculto =
    ruta === "/demo" ||
    ruta === "/reto" ||
    ruta.startsWith("/app") ||
    ruta.startsWith("/admin") ||
    ruta.startsWith("/test/") ||
    ruta.startsWith("/vista");
  if (!visible || oculto) return null;

  const boton = "min-h-10 flex-1 rounded-xl px-4 text-sm font-bold sm:flex-none";

  return (
    <div
      role="region"
      aria-label="Cookies"
      className="no-imprimir fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl rounded-2xl border border-filete bg-superficie p-3 shadow-alta pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4 sm:bottom-5"
    >
      <p className="text-[0.8125rem] leading-snug sm:text-sm">
        Usamos cookies técnicas y Google Analytics 4 (GA4) para medir el uso de la web. Si aceptas, también las de
        Google Ads, para saber qué anuncios nos traen visitas.{" "}
        <Link href="/legal/cookies" className="enlace">
          Más información
        </Link>
      </p>
      <div className="mt-2 flex gap-2 sm:mt-3 sm:justify-end">
        <button type="button" onClick={() => guardarConsentimiento("no")} className={`${boton} bg-tinta text-papel`}>
          Rechazar
        </button>
        <button type="button" onClick={() => guardarConsentimiento("si")} className={`${boton} bg-tinta text-papel`}>
          Aceptar
        </button>
      </div>
    </div>
  );
}
