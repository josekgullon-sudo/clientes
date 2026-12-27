/** Separador de miles español, sin depender del ICU del servidor. */
export function miles(n: number): string {
  const signo = n < 0 ? "-" : "";
  return signo + String(Math.abs(Math.trunc(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
