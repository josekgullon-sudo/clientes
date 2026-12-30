import { TrajeClaraProvider } from "@/components/mascota/clara";
import { Latido } from "@/components/latido";
import { MedirConversion } from "@/components/medir-conversion";
import { tocarAcceso } from "@/lib/crm/eventos";
import { estadisticasUsuario } from "@/lib/datos/estudio";
import { claimsActuales } from "@/lib/datos/usuario";
import { trajeDe } from "@/lib/traje";

/** Cualquier visita con sesión actualiza el último acceso, como mucho cada 10 minutos. */
export default async function LayoutApp({ children }: LayoutProps<"/app">) {
  await tocarAcceso();
  const [estudio, claims] = await Promise.all([
    estadisticasUsuario().catch(() => null),
    claimsActuales().catch(() => null),
  ]);
  return (
    <TrajeClaraProvider traje={trajeDe(estudio?.oposicion)}>
      <Latido />
      <MedirConversion usuarioId={claims?.sub ?? null} />
      {children}
    </TrajeClaraProvider>
  );
}
