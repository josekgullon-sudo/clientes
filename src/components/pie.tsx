import Link from "next/link";
import { ENLACES_OPOSICIONES, SITIO } from "@/lib/sitio";
import { Logo } from "./logo";

const legales = [
  { href: "/test", texto: "Test gratis" },
  { href: "/temario", texto: "Temario oficial" },
  { href: "/guias", texto: "Guías" },
  { href: "/calculadora-nota", texto: "Calculadora de nota" },
  { href: "/plan-estudio", texto: "Plan de estudio" },
  { href: "/convocatorias", texto: "Convocatorias" },
  { href: "/instalar", texto: "Instalar la app" },
  { href: "/legal/aviso-legal#quienes-somos", texto: "Quiénes somos" },
  { href: "/legal/aviso-legal", texto: "Aviso legal" },
  { href: "/legal/privacidad", texto: "Privacidad" },
  { href: "/legal/cookies", texto: "Cookies" },
  { href: "/legal/condiciones", texto: "Condiciones" },
];

export function Pie() {
  return (
    <footer className="mt-auto border-t border-filete bg-superficie pb-24 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm text-pizarra">{SITIO.lema}.</p>
          <p className="mt-3 text-sm text-pizarra">{SITIO.avisoNoOficial}</p>
        </div>
        <nav aria-label="Oposiciones">
          <p className="text-sm font-extrabold">Oposiciones</p>
          <ul className="mt-2 flex flex-col">
            {ENLACES_OPOSICIONES.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-11 items-center font-semibold text-pizarra hover:text-pino md:min-h-9">
                  {e.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Información legal">
          <p className="text-sm font-extrabold">Información</p>
          <ul className="mt-2 flex flex-col">
            {legales.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="inline-flex min-h-11 items-center font-semibold text-pizarra hover:text-pino md:min-h-9">
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-filete py-4 text-center text-xs text-pizarra">
        © {new Date().getFullYear()} {SITIO.nombre}
      </p>
    </footer>
  );
}
