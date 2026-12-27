"use client";

import { useEffect } from "react";
import { marcarTraficoInterno } from "@/lib/analitica/interno";

/** Quien entra al panel deja de medirse en GA4 en este navegador. */
export function MarcarTraficoInterno() {
  useEffect(() => {
    marcarTraficoInterno();
  }, []);
  return null;
}
