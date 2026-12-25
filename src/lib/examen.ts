import oposiciones from "../../datos/oposiciones.json";
import { diasEntre, hoyMadrid } from "@/lib/seo/seleccion";

export function examenEstimado(slug = "aux-age") {
  return oposiciones.find((o) => o.slug === slug)?.examen_estimado ?? null;
}

export function diasHastaExamenEstimado(fecha = new Date()) {
  const ex = examenEstimado();
  if (!ex) return null;
  return diasEntre(hoyMadrid(fecha), ex.fecha);
}

/**
 * Fecha de examen que se enseña: la que guardó la persona si aún no ha pasado; si no, la estimada de su
 * oposición (si no ha pasado). Una fecha guardada de otra oposición o ya vencida no debe dar «0 días».
 */
export function fechaExamenVigente(guardada: string | null | undefined, oposicion: string | null | undefined) {
  const hoy = hoyMadrid();
  if (guardada && diasEntre(hoy, guardada) > 0) return guardada;
  const estimada = examenEstimado(oposicion ?? undefined)?.fecha;
  return estimada && diasEntre(hoy, estimada) > 0 ? estimada : null;
}
