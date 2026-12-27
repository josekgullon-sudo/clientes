import type { Metadata } from "next";
import { RetoRelampago } from "@/components/reto/reto-relampago";
import { Pie } from "@/components/pie";
import { ExploraSitio } from "@/components/seo/explora-sitio";
import { preguntasReto } from "@/lib/seo/banco";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { hoyMadrid } from "@/lib/seo/seleccion";
import { supabaseServidor } from "@/lib/supabase/servidor";

export const metadata: Metadata = metadatosPublicos({
  titulo: "Reto de test en 60 segundos",
  descripcion:
    "Reto diario de test de oposiciones: 60 segundos para acertar. Sin registro. Comparte el resultado con quien estudia contigo.",
  ruta: "/reto",
});

export default async function Reto() {
  const dia = hoyMadrid();
  const supabase = await supabaseServidor();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return (
    <>
      <RetoRelampago key={dia} preguntas={preguntasReto(dia)} dia={dia} conSesion={!!user} />
      <div className="mx-auto w-full max-w-lectura px-4 pb-8 lg:max-w-3xl">
        <ExploraSitio titulo="Prepara tu oposición" compacto />
      </div>
      <Pie />
    </>
  );
}
