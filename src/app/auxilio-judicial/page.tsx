import type { Metadata } from "next";
import { LandingOposicion } from "@/components/seo/landing-oposicion";
import { landingPorOposicion } from "@/lib/seo/landings";
import { metadatosPublicos } from "@/lib/seo/metadatos";

const LANDING = landingPorOposicion("auxilio-judicial")!;

export const metadata: Metadata = metadatosPublicos({
  titulo: LANDING.titulo,
  descripcion: LANDING.descripcion,
  ruta: LANDING.ruta,
  keywords: LANDING.keywords,
});

export default function AuxilioJudicial() {
  return <LandingOposicion config={LANDING} />;
}
