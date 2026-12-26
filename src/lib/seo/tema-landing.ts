import type { SlugLanding } from "@/lib/sitio";

/** Paleta de una landing. El texto del hero es siempre claro sobre fondo oscuro. */
export type TemaLanding = {
  fondo: string;
  acento: string;
  ctaFondo: string;
  ctaTexto: string;
  suave: string;
  numero: string;
  brillo: string;
  damero?: boolean;
};

export const TEMAS_LANDING: Record<SlugLanding, TemaLanding> = {
  correos: {
    fondo: "#003A70",
    acento: "#FFD100",
    ctaFondo: "#FFD100",
    ctaTexto: "#003A70",
    suave: "#E8F1FA",
    numero: "#003A70",
    brillo: "rgba(255, 209, 0, 0.24)",
  },
  "policia-nacional": {
    fondo: "#102A5C",
    acento: "#F5C542",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#102A5C",
    suave: "#E7EEF8",
    numero: "#102A5C",
    brillo: "rgba(59, 130, 246, 0.28)",
  },
  "guardia-civil": {
    fondo: "#1E5631",
    acento: "#E8C547",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#1E5631",
    suave: "#E7F2EA",
    numero: "#1E5631",
    brillo: "rgba(232, 197, 71, 0.22)",
  },
  "policia-local-andalucia": {
    fondo: "#0C3D6E",
    acento: "#7DCEA0",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#0C3D6E",
    suave: "#E6F4EC",
    numero: "#0C3D6E",
    brillo: "rgba(0, 122, 51, 0.28)",
    damero: true,
  },
  "agente-aeat": {
    fondo: "#0B4F6C",
    acento: "#F0B429",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#0B4F6C",
    suave: "#E6F3F7",
    numero: "#0B4F6C",
    brillo: "rgba(240, 180, 41, 0.24)",
  },
  "tramitacion-procesal": {
    fondo: "#7A1F3D",
    acento: "#E8C872",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#7A1F3D",
    suave: "#F8EDEF",
    numero: "#7A1F3D",
    brillo: "rgba(232, 200, 114, 0.22)",
  },
  "auxilio-judicial": {
    fondo: "#3B2458",
    acento: "#F0A36B",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#3B2458",
    suave: "#F3EEF8",
    numero: "#3B2458",
    brillo: "rgba(240, 163, 107, 0.24)",
  },
  "aux-age": {
    fondo: "#1B4F72",
    acento: "#5EEAD4",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#1B4F72",
    suave: "#E6F7F4",
    numero: "#1B4F72",
    brillo: "rgba(94, 234, 212, 0.22)",
  },
  "admin-age": {
    fondo: "#1E3A5F",
    acento: "#FBBF24",
    ctaFondo: "#FFFFFF",
    ctaTexto: "#1E3A5F",
    suave: "#EEF3FA",
    numero: "#1E3A5F",
    brillo: "rgba(251, 191, 36, 0.22)",
  },
};

export function temaDeLanding(oposicion: SlugLanding): TemaLanding {
  return TEMAS_LANDING[oposicion];
}
