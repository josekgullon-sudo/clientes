/**
 * Los títulos oficiales de algunos temarios son párrafos enteros. Para listas, titulares y botones
 * se usa el primer concepto; el título completo queda como texto de ayuda o en un párrafo aparte.
 */
export function tituloCorto(titulo: string, max = 72): string {
  const t = titulo.trim();
  if (t.length <= max + 8) return t;
  const primero = t.split(/\.\s|:\s/)[0].trim();
  if (primero.length >= 8 && primero.length <= max + 8) return primero;
  const base = primero.length >= 8 ? primero : t;
  return `${base.slice(0, max).replace(/[\s,;(]+\S*$/, "").replace(/[\s,;(]+$/, "")}…`;
}
