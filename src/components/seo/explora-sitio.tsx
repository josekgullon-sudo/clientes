import Link from "next/link";
import { ENLACES_OPOSICIONES } from "@/lib/sitio";

const SECCIONES = [
  { href: "/test", texto: "Índice de test por oposición" },
  { href: "/temario", texto: "Temario oficial por oposición" },
  { href: "/guias", texto: "Guías para opositar" },
  { href: "/convocatorias", texto: "Convocatorias, fechas y notas de corte" },
  { href: "/plan-estudio", texto: "Plan de estudio por oposición" },
  { href: "/calculadora-nota", texto: "Calculadora de nota del test" },
] as const;

/** Enlaces rastreables a landings y secciones, con texto descriptivo. */
export function ExploraSitio({
  titulo = "Sigue por tu oposición",
  compacto = false,
}: {
  titulo?: string;
  compacto?: boolean;
}) {
  return (
    <nav aria-label={titulo} className={compacto ? "mt-8" : "mt-12"}>
      <h2 className="font-display text-xl font-extrabold">{titulo}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {ENLACES_OPOSICIONES.map((o) => (
          <li key={o.href}>
            <Link
              href={o.href}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-filete bg-superficie px-4 text-sm font-semibold hover:border-pino/50 hover:text-pino"
            >
              Test de {o.nombre}
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-col gap-1">
        {SECCIONES.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="enlace inline-flex min-h-11 items-center">
              {s.texto}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
