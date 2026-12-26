/** Traje de Clara. Vive aquí para usarlo también desde el servidor, sin "use client". */
export type TrajeClara =
  | "policia"
  | "correos"
  | "guardia"
  | "policia-local"
  | "hacienda"
  | "tramitacion"
  | "auxilio"
  | "auxiliar"
  | "administrativo";

/** Traje de Clara que corresponde a una oposición. */
export type TrajeOposicion = TrajeClara;

const TRAJE: Record<string, TrajeClara> = {
  "policia-nacional": "policia",
  correos: "correos",
  "guardia-civil": "guardia",
  "policia-local-andalucia": "policia-local",
  "agente-aeat": "hacienda",
  "tramitacion-procesal": "tramitacion",
  "auxilio-judicial": "auxilio",
  "aux-age": "auxiliar",
  "admin-age": "administrativo",
};

export const trajeDe = (oposicion: string | null | undefined): TrajeOposicion | undefined =>
  oposicion ? TRAJE[oposicion] : undefined;

export const TITULO_CLARA: Record<TrajeClara, string> = {
  policia: "Clara, con gorra y chaleco de Policía Nacional",
  correos: "Clara, con gorra y bandolera de Correos",
  guardia: "Clara, con gorra y uniforme verde de Guardia Civil",
  "policia-local": "Clara, con uniforme de Policía Local y detalle de damero",
  hacienda: "Clara, con visera y chaleco de Hacienda",
  tramitacion: "Clara, con toga corta y detalle de balanza",
  auxilio: "Clara, con uniforme de Auxilio Judicial",
  auxiliar: "Clara, con chaleco de Auxiliar Administrativo",
  administrativo: "Clara, con americana de Administrativo del Estado",
};
