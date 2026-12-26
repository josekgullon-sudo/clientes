import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Boton } from "@/components/boton";
import { Cabecera } from "@/components/cabecera";
import { NivelIntro } from "@/components/estudio/nivel-intro";
import { estadoNivel } from "@/lib/datos/retencion";
import { slugOposicion } from "@/lib/datos/usuario";
import { datosOposicion } from "@/lib/sitio";
import { crearTest, omitirNivel } from "../acciones";

export const metadata: Metadata = { title: "Tu primer test", robots: { index: false } };

export default async function PaginaNivel() {
  const [nivel, slug] = await Promise.all([estadoNivel(), slugOposicion()]);
  if (!nivel || nivel.hecho || nivel.omitido || !nivel.mostrar) {
    if (nivel?.abierto) redirect(`/app/test/${nivel.abierto}`);
    redirect("/app");
  }

  return (
    <>
      <Cabecera inicio="/app" derecha={null} />
      <main className="flex-1 overflow-x-clip pb-16">
        <NivelIntro
          oposicion={datosOposicion(slug).corto}
          acciones={
            <>
              <form action={crearTest}>
                <input type="hidden" name="modo" value="nivel" />
                <input type="hidden" name="num" value="10" />
                <Boton type="submit" ancho>
                  Empezar ahora
                </Boton>
              </form>
              <form action={omitirNivel}>
                <Boton type="submit" variante="texto" ancho>
                  Ir al panel
                </Boton>
              </form>
            </>
          }
        />
      </main>
    </>
  );
}
