"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { alCambiarConsentimiento, guardarConsentimiento, leerConsentimiento } from "@/lib/legal/consentimiento";

/**
 * Banner de consentimiento. Aceptar y rechazar pesan lo mismo.
 * Aparece después de la primera pintura para no ser el LCP.
 * No sale durante un test, el reto ni el área privada.
 */
export function AvisoCookies() {
  const ruta = usePathname();
  const [visible, setVisible] = useState(false);
  const [testActivo, setTestActivo] = useState(false);

  useEffect(() => {
    const mostrarSiToca = () => {
      if (leerConsentimiento() !== null) {
        setVisible(false);
        return;
      }
      setVisible(true);
    };

    let idle = 0;
    let timeout: ReturnType<typeof setTimeout> | 0 = 0;
    const lanzar = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => mostrarSiToca(), { timeout: 2500 });
      } else {
        timeout = setTimeout(mostrarSiToca, 1200);
      }
    };
    if (document.readyState === "complete") lanzar();
    else window.addEventListener("load", lanzar, { once: true });

    const syncTest = () => setTestActivo(document.body.dataset.testActivo === "1");
    syncTest();
    const obs = new MutationObserver(syncTest);
    obs.observe(document.body, { attributes: true, attributeFilter: ["data-test-activo"] });

    const off = alCambiarConsentimiento((v) => setVisible(v === null));
    return () => {
      window.removeEventListener("load", lanzar);
      if (idle && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      if (timeout) clearTimeout(timeout);
      obs.disconnect();
      off();
    };
  }, []);

  const oculto =
    ruta.startsWith("/app") || ruta.startsWith("/admin") || ruta.startsWith("/vista") || testActivo;
  if (!visible || oculto) return null;

  const boton = "min-h-11 flex-1 rounded-xl px-4 text-sm font-bold sm:flex-none";
  const enTest = ruta.startsWith("/test/");

  return (
    <div
      role="region"
      aria-label="Cookies"
      className={`no-imprimir fixed inset-x-3 z-40 mx-auto max-w-xl rounded-2xl border border-filete bg-superficie p-3 shadow-alta pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4 ${enTest ? "bottom-20 sm:bottom-24" : "bottom-3 sm:bottom-5"}`}
    >
      <p className="text-[0.8125rem] leading-snug">
        Usamos cookies técnicas. Si aceptas, también Google Analytics 4, Google Ads y el píxel de X.{" "}
        <Link href="/legal/cookies" className="enlace">
          Política de cookies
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
