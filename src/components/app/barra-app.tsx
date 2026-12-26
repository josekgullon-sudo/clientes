import { Crown, Flame, Zap } from "lucide-react";
import Link from "next/link";
import { InterruptorTema } from "@/components/interruptor-tema";
import { MarcaLogo } from "@/components/logo";
import { NavApp } from "./nav-app";

/** Cabecera del área privada: marca, racha, XP y plan siempre a la vista. */
export function BarraApp({ racha, xp, premium }: { racha: number; xp: number; premium: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-filete bg-papel/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-3 sm:gap-2 sm:px-4">
        <Link href="/app" className="flex shrink-0 items-center gap-2 rounded-xl" aria-label="Inicio">
          <MarcaLogo className="size-9" />
        </Link>
        <NavApp lugar="cabecera" />
        <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
          <Link
            href="/app/racha"
            className="cifras inline-flex min-h-11 items-center gap-1 rounded-xl px-2 font-display text-lg font-black text-naranja-texto hover:bg-papel-hundido sm:px-2.5"
            aria-label={`Racha de ${racha} ${racha === 1 ? "día" : "días"}`}
          >
            <Flame aria-hidden size={22} className={racha > 0 ? "llama fill-naranja" : "text-filete"} strokeWidth={2.2} />
            <span className={racha > 0 ? "" : "text-pizarra"}>{racha}</span>
          </Link>
          <Link
            href="/app/liga"
            className="cifras inline-flex min-h-11 max-w-[5.5rem] items-center gap-1 rounded-xl px-2 font-display text-lg font-black text-oro-texto hover:bg-papel-hundido sm:max-w-none sm:px-2.5"
            aria-label={`${xp} puntos de experiencia`}
          >
            <Zap aria-hidden size={21} className="shrink-0 fill-subrayador text-subrayador" />
            <span className="truncate">{xp}</span>
          </Link>
          <Link
            href={premium ? "/app/cuenta" : "/suscripcion"}
            className="inline-flex min-h-11 items-center rounded-xl px-2.5 hover:bg-papel-hundido"
            aria-label={premium ? "Premium activo" : "Pasar a Premium"}
          >
            <Crown aria-hidden size={22} className={premium ? "fill-[#a78bfa] text-[#7c3aed]" : "text-pizarra"} strokeWidth={2.2} />
          </Link>
          <span className="hidden sm:block">
            <InterruptorTema />
          </span>
        </div>
      </div>
    </header>
  );
}
