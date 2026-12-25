import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function NavVecinos({
  anterior,
  siguiente,
}: {
  anterior: { href: string; texto: string } | null;
  siguiente: { href: string; texto: string } | null;
}) {
  if (!anterior && !siguiente) return null;
  return (
    <nav aria-label="Tema anterior y siguiente" className="mt-10 grid gap-3 sm:grid-cols-2">
      {anterior ? (
        <Link href={anterior.href} className="tarjeta flex min-h-16 items-center gap-3 px-4 py-3 transition hover:border-pino/50">
          <ArrowLeft aria-hidden size={20} className="shrink-0 text-pino" />
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-pizarra">Anterior</span>
            <span className="block truncate font-bold">{anterior.texto}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {siguiente ? (
        <Link href={siguiente.href} className="tarjeta flex min-h-16 items-center justify-end gap-3 px-4 py-3 text-right transition hover:border-pino/50">
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-pizarra">Siguiente</span>
            <span className="block truncate font-bold">{siguiente.texto}</span>
          </span>
          <ArrowRight aria-hidden size={20} className="shrink-0 text-pino" />
        </Link>
      ) : null}
    </nav>
  );
}
