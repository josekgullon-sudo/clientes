import Link from "next/link";
import type { ReactNode } from "react";
import { AccesoPublico } from "./acceso-publico";
import { InterruptorTema } from "./interruptor-tema";
import { Logo } from "./logo";

const NAV_PUBLICA = [
  { href: "/test", texto: "Test" },
  { href: "/guias", texto: "Guías" },
  { href: "/convocatorias", texto: "Convocatorias" },
] as const;

/**
 * Cabecera fija. Sin `derecha`, muestra el acceso de la web pública.
 * Con `derecha={null}` no muestra nada (onboarding, pantallas de un solo paso).
 */
export function Cabecera({ derecha, inicio = "/" }: { derecha?: ReactNode | null; inicio?: string }) {
  const publica = derecha === undefined;
  return (
    <header className="sticky top-0 z-30 border-b border-filete/70 bg-papel/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link href={inicio} className="min-w-0 rounded-xl" aria-label="Oposiciones Claras, inicio">
          <Logo />
        </Link>
        <div className="flex shrink-0 items-center gap-1">
          {publica && (
            <nav aria-label="Secciones" className="mr-1 hidden items-center md:flex">
              {NAV_PUBLICA.map((e) => (
                <Link key={e.href} href={e.href} className="inline-flex min-h-11 items-center px-3 font-semibold hover:text-pino">
                  {e.texto}
                </Link>
              ))}
            </nav>
          )}
          <InterruptorTema />
          {publica ? <AccesoPublico /> : derecha}
        </div>
      </div>
      {publica && (
        <nav aria-label="Secciones" className="grid grid-cols-3 border-t border-filete/70 md:hidden">
          {NAV_PUBLICA.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="inline-flex min-h-11 items-center justify-center font-semibold hover:text-pino"
            >
              {e.texto}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
