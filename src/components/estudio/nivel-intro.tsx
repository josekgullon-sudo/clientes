import type { ReactNode } from "react";
import { Clock3, Sparkles, Target } from "lucide-react";
import { Clara } from "@/components/mascota/clara";

const HITOS = [
  { icono: Target, texto: "10 preguntas" },
  { icono: Clock3, texto: "Unos 5 minutos" },
  { icono: Sparkles, texto: "Ganas XP" },
] as const;

/** Primera pantalla tras el registro: 10 preguntas, o saltar. */
export function NivelIntro({
  acciones,
  oposicion,
}: {
  acciones: ReactNode;
  oposicion?: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-lectura flex-col gap-6 px-4 pt-8 lg:max-w-3xl">
      <div className="flex flex-col items-center text-center">
        <Clara pose="hola" saludoInfinito className="size-28" />
        {oposicion && <p className="antetitulo mt-4">{oposicion}</p>}
        <h1 className="mt-1 font-display text-[1.85rem] leading-tight font-black">Tu primer test</h1>
        <p className="mt-2 max-w-xs font-semibold text-pizarra">
          10 preguntas de varios temas. Al acabar ves por dónde empezar y sumas XP.
        </p>
      </div>
      <ul className="grid grid-cols-3 gap-2">
        {HITOS.map(({ icono: Icono, texto }) => (
          <li key={texto} className="tarjeta flex flex-col items-center gap-1 px-2 py-3 text-center">
            <Icono aria-hidden size={20} className="text-pino" />
            <span className="text-xs leading-tight font-extrabold">{texto}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3">{acciones}</div>
    </section>
  );
}
