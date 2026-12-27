import { EnlaceCtaGa } from "@/components/enlace-cta-ga";
import { enlaceRegistro, preguntasRestantes, textoPremium } from "@/lib/seo/conversion";

/** CTA estático bajo el test: recuento real bloqueado, registro y Premium. */
export function CtaBanco({
  totalBanco,
  muestra,
  oposicion,
}: {
  totalBanco: number;
  muestra: number;
  oposicion: string | null;
}) {
  const quedan = preguntasRestantes(totalBanco, muestra);
  return (
    <section aria-labelledby="seguir" className="mt-12 max-w-3xl rounded-[1.75rem] border-2 border-filete bg-superficie px-5 py-6">
      <h2 id="seguir" className="font-display text-2xl font-extrabold">
        Sigue con el banco completo
      </h2>
      <p className="mt-2 text-tinta">
        {quedan > 0 ? (
          <>
            Dentro de la cuenta te quedan <span className="cifras font-extrabold">{quedan}</span> preguntas de este
            bloque, el repaso de fallos y los simulacros.
          </>
        ) : (
          <>Con una cuenta gratis guardamos tus fallos y puedes repetir este bloque cuando quieras.</>
        )}
      </p>
      <div className="mt-5 flex flex-col gap-3">
        <EnlaceCtaGa href={enlaceRegistro(oposicion)} evento="cta_registro_click">
          Crear cuenta gratis
        </EnlaceCtaGa>
        <EnlaceCtaGa href="/suscripcion" variante="premium" evento="cta_premium_click">
          {textoPremium()}
        </EnlaceCtaGa>
      </div>
    </section>
  );
}
