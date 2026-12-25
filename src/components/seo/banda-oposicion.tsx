import Link from "next/link";
import type { EncuadrePublico } from "@/lib/seo/conversion";

/** Banda de cabecera: deja claro de qué oposición forma parte el test. */
export function BandaOposicion({ encuadre }: { encuadre: EncuadrePublico }) {
  if (encuadre.enlaces.length === 0) return null;

  if (encuadre.modo === "transversal") {
    return (
      <div className="mt-6 rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
        <p className="text-sm font-bold text-tinta">{encuadre.frase}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {encuadre.enlaces.map((e) => (
            <li key={e.slug}>
              <Link
                href={e.href}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-filete bg-papel px-3 text-sm font-bold text-tinta hover:border-pino/50 hover:text-pino"
              >
                {e.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl border-2 border-filete bg-superficie px-4 py-3">
      <p className="text-sm font-semibold text-tinta">
        {encuadre.modo === "cuerpo" ? (
          <>
            Parte de la preparación de{" "}
            <Link href={encuadre.enlaces[0].href} className="font-extrabold text-pino underline decoration-pino/35 underline-offset-4">
              {encuadre.enlaces[0].nombre}
            </Link>
          </>
        ) : (
          <>
            Parte de{" "}
            {encuadre.enlaces.map((e, i) => (
              <span key={e.slug}>
                {i > 0 ? " y " : ""}
                <Link href={e.href} className="font-extrabold text-pino underline decoration-pino/35 underline-offset-4">
                  {e.nombre}
                </Link>
              </span>
            ))}
          </>
        )}
      </p>
    </div>
  );
}
