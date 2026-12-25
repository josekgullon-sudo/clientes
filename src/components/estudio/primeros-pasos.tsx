import Link from "next/link";
import { Check, ChevronRight, Flame, Rocket, Target } from "lucide-react";

/**
 * Tarjeta de bienvenida para quien acaba de llegar: tres metas cortas con su avance.
 * Desaparece sola cuando las tres están hechas o al pasar de 60 respuestas.
 */
export function PrimerosPasos({
  respuestas,
  racha,
  rachaMaxima,
  objetivo,
  hechasHoy,
  href,
}: {
  respuestas: number;
  racha: number;
  rachaMaxima: number;
  objetivo: number;
  hechasHoy: number;
  href: string;
}) {
  const pasos = [
    { t: "Haz tu primer test", d: "Diez preguntas con su explicación.", ok: respuestas > 0, i: Rocket },
    { t: `Llega a ${objetivo} preguntas en un día`, d: "Así empieza tu racha.", ok: Math.max(racha, rachaMaxima) >= 1 || hechasHoy >= objetivo, i: Target },
    { t: "Consigue 3 días de racha", d: "Con tres días ya es un hábito.", ok: Math.max(racha, rachaMaxima) >= 3, i: Flame },
  ];
  const hechos = pasos.filter((p) => p.ok).length;
  if (hechos === pasos.length || respuestas > 60) return null;
  const siguiente = pasos.findIndex((p) => !p.ok);

  return (
    <section aria-labelledby="primeros-pasos" className="tarjeta overflow-hidden p-0">
      <div className="flex items-center justify-between gap-3 bg-pino-suave px-5 py-3">
        <h2 id="primeros-pasos" className="font-display text-lg font-black">
          Tus primeros pasos
        </h2>
        <span className="cifras rounded-full bg-superficie px-3 py-1 text-sm font-extrabold text-pino">
          {hechos}/{pasos.length}
        </span>
      </div>
      <ol className="divide-y divide-filete">
        {pasos.map((p, n) => {
          const contenido = (
            <>
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-full ${p.ok ? "bg-pino-boton text-sobre-pino" : n === siguiente ? "bg-oro-suave text-oro-texto" : "bg-papel-hundido text-pizarra"}`}
              >
                {p.ok ? <Check aria-hidden size={20} strokeWidth={3} /> : <p.i aria-hidden size={20} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block font-bold ${p.ok ? "text-pizarra line-through" : ""}`}>{p.t}</span>
                <span className="text-sm text-pizarra">{p.d}</span>
              </span>
              {n === siguiente && <ChevronRight aria-hidden size={18} className="shrink-0 text-pino" />}
            </>
          );
          return (
            <li key={p.t}>
              {n === siguiente ? (
                <Link href={href} className="flex min-h-16 items-center gap-3 px-5 py-3 hover:bg-pino-suave/40">
                  {contenido}
                </Link>
              ) : (
                <div className="flex min-h-16 items-center gap-3 px-5 py-3">{contenido}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
