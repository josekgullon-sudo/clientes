"use client";

import { useEffect } from "react";
import { CLAVE_OPOSICION_ALTA, oposicionDeQuery } from "@/lib/seo/conversion";

/** Recuerda la oposición del alta para el onboarding, aunque se pierda el query. */
export function GuardarOposicion({ oposicion }: { oposicion: string | null }) {
  useEffect(() => {
    const slug = oposicionDeQuery(oposicion);
    if (!slug) return;
    try {
      localStorage.setItem(CLAVE_OPOSICION_ALTA, slug);
    } catch {
      /* sin almacenamiento: el query del onboarding sigue valiendo */
    }
  }, [oposicion]);
  return null;
}
