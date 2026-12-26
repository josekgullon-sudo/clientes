"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { InstalarAppCard } from "@/components/instalar/instalar-app-card";

const CLAVE = "instalar-cerrado";

function esStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function leerCerrado() {
  try {
    return localStorage.getItem(CLAVE) === "1";
  } catch {
    return false;
  }
}

/** Acceso discreto en /app. Se oculta si ya está instalada o si se cerró. */
export function InstalarApp() {
  const instalada = useSyncExternalStore(
    (alCambiar) => {
      const media = window.matchMedia("(display-mode: standalone)");
      media.addEventListener("change", alCambiar);
      window.addEventListener("appinstalled", alCambiar);
      return () => {
        media.removeEventListener("change", alCambiar);
        window.removeEventListener("appinstalled", alCambiar);
      };
    },
    esStandalone,
    () => true,
  );
  const [cerrado, setCerrado] = useState(false);
  const cerradoGuardado = useSyncExternalStore(
    () => () => {},
    leerCerrado,
    () => true,
  );

  function cerrar() {
    setCerrado(true);
    try {
      localStorage.setItem(CLAVE, "1");
    } catch {
      /* sin almacenamiento */
    }
  }

  if (instalada || cerrado || cerradoGuardado) return null;

  return (
    <section aria-labelledby="instalar-app" className="relative pr-10">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 id="instalar-app" className="font-display text-lg font-black">
          Instalar en el móvil
        </h2>
        <Link href="/instalar" className="enlace text-sm">
          Cómo se hace
        </Link>
      </div>
      <InstalarAppCard compacta />
      <button
        type="button"
        onClick={cerrar}
        aria-label="Cerrar"
        className="absolute top-0 right-0 grid size-9 place-items-center rounded-xl text-pizarra hover:bg-papel-hundido"
      >
        <X aria-hidden size={18} />
      </button>
    </section>
  );
}
