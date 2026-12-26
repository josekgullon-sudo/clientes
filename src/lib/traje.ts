/** Traje de Clara que corresponde a una oposición (módulo sin "use client": se usa también desde el servidor). */
export type TrajeOposicion = "policia" | "correos";

export const trajeDe = (oposicion: string | null | undefined): TrajeOposicion | undefined =>
  oposicion === "policia-nacional" ? "policia" : oposicion === "correos" ? "correos" : undefined;
