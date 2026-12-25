import { EnlaceBoton } from "@/components/boton";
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
            <EnlaceBoton href="/suscripcion" variante="premium" ancho>
              {textoPremiumMuro()}
            </EnlaceBoton>
            <EnlaceBoton href={enlaceRegistro(datos.oposicion)} variante="secundario" ancho>
              Crear cuenta gratis
            </EnlaceBoton>
          </>
        ) : (
          <>
            <EnlaceBoton href={enlaceRegistro(datos.oposicion)} ancho>
              Crear cuenta gratis
            </EnlaceBoton>
            <EnlaceBoton href="/suscripcion" variante="premium" ancho>
              {textoPremium()}
            </EnlaceBoton>
          </>
        )}
      </div>
    </div>
  );
}
