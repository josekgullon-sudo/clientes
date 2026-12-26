"use client";

import { useEffect } from "react";

/** Registra el service worker de instalación. No corre en el servidor. */
export function RegistrarSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* Si el navegador lo bloquea, la web sigue igual. */
    });
  }, []);
  return null;
}
