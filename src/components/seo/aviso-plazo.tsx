import Link from "next/link";
import { hoyMadrid } from "@/lib/seo/seleccion";

/** Aviso de plazos oficiales abiertos. Se oculta cuando el plazo publicado ya cerró. */
export function AvisoPlazo() {
  const hoy = hoyMadrid();
  if (hoy > "2026-12-29") return null;

  return (
    <aside className="border-b border-filete bg-oro-suave px-4 py-3">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-tinta">
          Auxiliar y Administrativo: instancias hasta el 29 de diciembre de 2026.{" "}
          <span className="font-medium text-pizarra">Fuente: BOE-A-2026-24839 y sede del INAP.</span>
        </p>
        <Link href="/convocatorias" className="enlace shrink-0 text-sm">
          Ver convocatorias y plazos
        </Link>
      </div>
    </aside>
  );
}
