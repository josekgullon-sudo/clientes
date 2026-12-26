import { ImageResponse } from "next/og";
import { SITIO } from "@/lib/sitio";

export const alt = SITIO.nombre;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen al compartir el enlace: pino y oro, sin depender de archivos externos. */
export default function Imagen() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#15803d",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#FACC15" }}>{SITIO.nombre}</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 84, fontWeight: 900, lineHeight: 1.05 }}>
          Test de oposiciones que explican cada respuesta
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 36 }}>
          Auxiliar · Administrativo · Hacienda · Justicia · Policía · Guardia Civil · Policía Local · Correos
        </div>
      </div>
    ),
    size,
  );
}
