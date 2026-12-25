import { EnlaceBoton } from "@/components/boton";
import { ClaraDice } from "@/components/mascota/bocadillo";
import { enlaceRegistro, textoBancoBloqueado, textoFallosConversion, textoPremium } from "@/lib/seo/conversion";

export type DatosConversion = {
  totalBanco: number;
  muestra: number;
  oposicion: string | null;
};

/** Cierre de un test público: nota, fallos, banco bloqueado y alta. */
export function TarjetaConversion({
  fallos,
  datos,
}: {
  fallos: number;
  datos: DatosConversion;
}) {
  return (
    <div className="tarjeta p-5">
      <ClaraDice pose={fallos === 0 ? "celebra" : "senala"} tamano="size-20">
        {textoFallosConversion(fallos)}
      </ClaraDice>
      <p className="mt-4 text-[1.05rem] leading-relaxed text-tinta">{textoBancoBloqueado(datos.muestra, datos.totalBanco)}</p>
      <div className="mt-5 flex flex-col gap-3">
        <EnlaceBoton href={enlaceRegistro(datos.oposicion)} ancho>
          Crear cuenta gratis
        </EnlaceBoton>
        <EnlaceBoton href="/suscripcion" variante="premium" ancho>
          {textoPremium()}
        </EnlaceBoton>
      </div>
    </div>
  );
}
