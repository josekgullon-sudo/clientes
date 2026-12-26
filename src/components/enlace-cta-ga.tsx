"use client";

import type { ComponentProps } from "react";
import { EnlaceBoton } from "@/components/boton";
import { enviarEventoGa } from "@/lib/analitica/google-analytics";

type Props = ComponentProps<typeof EnlaceBoton> & {
  evento: "cta_registro_click" | "cta_premium_click";
};

/** CTA del embudo público. El clic se mide en GA4 y el enlace sigue igual. */
export function EnlaceCtaGa({ evento, onClick, ...props }: Props) {
  return (
    <EnlaceBoton
      {...props}
      onClick={(e) => {
        enviarEventoGa(evento);
        onClick?.(e);
      }}
    />
  );
}
