import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { metadatosPublicos } from "@/lib/seo/metadatos";
import { TITULAR, TITULAR_INCOMPLETO } from "@/lib/sitio";
import { TEXTOS } from "./textos";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TEXTOS).map((pagina) => ({ pagina }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[pagina]">): Promise<Metadata> {
  const pagina = (await params).pagina;
  const t = TEXTOS[pagina];
  return t ? metadatosPublicos({ titulo: t.titulo, descripcion: t.descripcion, ruta: `/legal/${pagina}` }) : {};
}

export default async function PaginaLegal({ params }: PageProps<"/legal/[pagina]">) {
  const t = TEXTOS[(await params).pagina];
  if (!t) notFound();
  return (
    <>
      <Cabecera />
      <main className="mx-auto w-full max-w-lectura flex-1 px-4 pt-10 pb-16">
        <p className="antetitulo">Información legal</p>
        <h1 className="mt-2 font-display text-[2.25rem] leading-tight font-extrabold">{t.titulo}</h1>
        {TITULAR_INCOMPLETO && (
          <p className="mt-4 rounded-xl border border-teja/40 bg-teja-suave p-3 text-[0.95rem]" role="note">
            Datos del titular incompletos. La razón social es {TITULAR.nombre}. Faltan la dirección y el EIN. Hasta
            completarlos, estos textos no identifican del todo al prestador.
          </p>
        )}
        <div className="legal tarjeta mt-6 p-6 font-serif text-[1.0625rem] leading-relaxed">{t.contenido}</div>
      </main>
      <Pie />
    </>
  );
}
