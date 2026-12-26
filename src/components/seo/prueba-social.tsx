import type { PruebaSocial } from "@/lib/seo/prueba-social";

function miles(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function BloquePruebaSocial({
  datos,
  acento,
  suave,
}: {
  datos: PruebaSocial;
  acento?: string;
  suave?: string;
}) {
  const cifras = [
    { n: datos.preguntasValidadas, l: "preguntas validadas" },
    { n: datos.oposicionesActivas, l: "oposiciones activas" },
    datos.testsCompletados ? { n: datos.testsCompletados, l: "tests completados" } : null,
    datos.preguntasRespondidas ? { n: datos.preguntasRespondidas, l: "preguntas respondidas" } : null,
  ].filter((c): c is { n: number; l: string } => !!c);

  return (
    <section aria-labelledby="prueba-social" className="px-4 pt-10">
      <div className="mx-auto max-w-6xl">
        <p className="antetitulo" style={acento ? { color: acento } : undefined}>
          Datos reales
        </p>
        <h2 id="prueba-social" className="mt-2 font-display text-2xl leading-tight font-extrabold md:text-3xl">
          Lo que ya hay en la plataforma
        </h2>
        <ul className={`mt-5 grid gap-3 ${cifras.length > 2 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2"}`}>
          {cifras.map((c) => (
            <li key={c.l} className="tarjeta px-3 py-4 text-center">
              <p className="cifras font-display text-2xl font-black md:text-3xl" style={acento ? { color: acento } : undefined}>
                {miles(c.n)}
              </p>
              <p className="mt-1 text-xs font-semibold text-pizarra md:text-sm">{c.l}</p>
            </li>
          ))}
        </ul>
        {datos.actividad.length > 0 ? (
          <ul className="mt-4 flex flex-col gap-2">
            {datos.actividad.map((a) => (
              <li
                key={a.texto}
                className="rounded-2xl px-4 py-3 text-sm font-semibold"
                style={{ backgroundColor: suave ?? "var(--papel-hundido)", color: acento ?? "var(--tinta)" }}
              >
                {a.texto}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-pizarra">Ahora mismo no hay actividad reciente que mostrar. Las cifras salen del banco validado.</p>
        )}
      </div>
    </section>
  );
}
