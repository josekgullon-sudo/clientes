/** Marca de tráfico interno del administrador. No usa ciudad ni IP. */
export const CLAVE_TRAFICO_INTERNO = "oc-ga-interno";

export function marcarTraficoInterno() {
  try {
    localStorage.setItem(CLAVE_TRAFICO_INTERNO, "1");
  } catch {
    /* sin almacenamiento: el panel sigue igual */
  }
}

export function esTraficoInterno(): boolean {
  try {
    return localStorage.getItem(CLAVE_TRAFICO_INTERNO) === "1";
  } catch {
    return false;
  }
}

export function esRutaSinMedicion(ruta: string): boolean {
  return ruta === "/admin" || ruta.startsWith("/admin/");
}
