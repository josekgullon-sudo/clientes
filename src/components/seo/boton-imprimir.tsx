"use client";

/** Imprime la página. El temario queda en papel o PDF del navegador. */
export function BotonImprimir({ texto = "Imprimir o guardar PDF" }: { texto?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-imprimir inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-filete bg-superficie px-5 font-extrabold hover:border-pino/50"
    >
      {texto}
    </button>
  );
}
