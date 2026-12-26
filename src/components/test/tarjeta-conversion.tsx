import { EnlaceCtaGa } from "@/components/enlace-cta-ga";
import { ClaraDice } from "@/components/mascota/bocadillo";
import {
  enlaceRegistro,
  textoBancoBloqueado,
  textoFallosConversion,
  textoPremium,
  textoPremiumMuro,
} from "@/lib/seo/conversion";
import { eur, PRECIOS, precioMesEquivalente } from "@/lib/sitio";

export type DatosConversion = {
  totalBanco: number;
  muestra: number;
  oposicion: string | null;
};

/** Cierre de un test público: nota, fallos, banco bloqueado y alta. */
export function TarjetaConversion({
  fallos,
  datos,
  fuerte = false,
}: {
  fallos: number;
  datos: DatosConversion;
  fuerte?: boolean;
}) {
  return (
    <div className="tarjeta p-5">
      <ClaraDice pose={fallos === 0 ? "celebra" : "senala"} tamano="size-20">
        {textoFallosConversion(fallos)}
      </ClaraDice>
      <p className="mt-4 text-[1.05rem] leading-relaxed text-tinta">{textoBancoBloqueado(datos.muestra, datos.totalBanco)}</p>
      {fuerte && (
        <p className="mt-3 text-sm font-semibold text-pizarra">
          Premium: {eur.format(PRECIOS.mensual)}/mes o {eur.format(PRECIOS.anual)}/año (desde{" "}
          {eur.format(precioMesEquivalente)}/mes en pago anual).
        </p>
      )}
      <div className="mt-5 flex flex-col gap-3">
        {fuerte ? (
          <>
            <EnlaceCtaGa href="/suscripcion" variante="premium" ancho evento="cta_premium_click">
              {textoPremiumMuro()}
            </EnlaceCtaGa>
            <EnlaceCtaGa href={enlaceRegistro(datos.oposicion)} variante="secundario" ancho evento="cta_registro_click">
              Crear cuenta gratis
            </EnlaceCtaGa>
          </>
        ) : (
          <>
            <EnlaceCtaGa href={enlaceRegistro(datos.oposicion)} ancho evento="cta_registro_click">
              Crear cuenta gratis
            </EnlaceCtaGa>
            <EnlaceCtaGa href="/suscripcion" variante="premium" ancho evento="cta_premium_click">
              {textoPremium()}
            </EnlaceCtaGa>
          </>
        )}
      </div>
    </div>
  );
}
