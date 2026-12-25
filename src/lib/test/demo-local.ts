/** Respuestas del test público, para importarlas al crear la cuenta. */
export const CLAVE_DEMO = "oc-respuestas-publicas";

/** Prefijo del progreso de las tandas gratuitas de cada página `/test/*`. */
export const CLAVE_TANDAS = "oc-tandas-publicas";

export type DemoGuardada = {
  v: 1;
  origen: string;
  fallos: number;
  respuestas: { pregunta_id: string; respuesta: number | null }[];
};

export type ProgresoTandas = {
  v: 1;
  origen: string;
  semana: string;
  tandasHechas: number;
  aciertos: number;
  fallos: number;
  blancos: number;
  hechas: number;
  respuestas: { pregunta_id: string; respuesta: number | null }[];
};

export function esDemoGuardada(valor: unknown): valor is DemoGuardada {
  if (!valor || typeof valor !== "object") return false;
  const v = valor as DemoGuardada;
  return v.v === 1 && typeof v.origen === "string" && Array.isArray(v.respuestas);
}

export function claveTandas(origen: string): string {
  return `${CLAVE_TANDAS}:${origen}`;
}

export function esProgresoTandas(valor: unknown): valor is ProgresoTandas {
  if (!valor || typeof valor !== "object") return false;
  const v = valor as ProgresoTandas;
  return (
    v.v === 1 &&
    typeof v.origen === "string" &&
    typeof v.semana === "string" &&
    typeof v.tandasHechas === "number" &&
    typeof v.fallos === "number" &&
    Array.isArray(v.respuestas)
  );
}
