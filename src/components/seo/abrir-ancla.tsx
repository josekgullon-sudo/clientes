"use client";

import { useEffect } from "react";

/** Si llegas con #admin-age u otra ancla, abre el bloque y lo deja a la vista. */
export function AbrirAncla() {
  useEffect(() => {
    const abrir = () => {
      const id = decodeURIComponent(location.hash.replace(/^#/, ""));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
      el?.scrollIntoView({ block: "start" });
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);
  return null;
}
