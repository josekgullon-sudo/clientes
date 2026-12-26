import type { Metadata } from "next";
import { LandingOposicion } from "@/components/seo/landing-oposicion";
import { landingPorOposicion } from "@/lib/seo/landings";
import { metadatosPublicos } from "@/lib/seo/metadatos";

const LANDING = landingPorOposicion("tramitacion-procesal")!;

export const metadata: Metadata = metadatosPublicos({
  titulo: LANDING.titulo,
  descripcion: LANDING.descripcion,
  ruta: LANDING.ruta,
  keywords: LANDING.keywords,
});

export const revalidate = 600;

export default function TramitacionProcesal() {
  return <LandingOposicion config={LANDING} />;
}
