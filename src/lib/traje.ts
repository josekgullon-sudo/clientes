/** Traje de Clara que corresponde a una oposición (módulo sin "use client": se usa también desde el servidor). */
export const trajeDe = (oposicion: string | null | undefined): "policia" | undefined =>
  oposicion === "policia-nacional" ? "policia" : undefined;
