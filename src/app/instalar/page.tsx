import type { Metadata } from "next";
import { Cabecera } from "@/components/cabecera";
import { InstalarAppCard } from "@/components/instalar/instalar-app-card";
import { Clara } from "@/components/mascota/clara";
import { Pie } from "@/components/pie";
import { metadatosPublicos } from "@/lib/seo/metadatos";

export const metadata: Metadata = {
  ...metadatosPublicos({
    titulo: "Instalar la app gratis",
    descripcion:
      "Añade Oposiciones Claras a la pantalla de inicio. En Android pulsas Instalar. En iPhone: Compartir y Añadir a pantalla de inicio.",
    ruta: "/instalar",
    keywords: ["instalar oposiciones claras", "app oposiciones", "añadir a pantalla de inicio"],
  }),
  robots: { index: false, follow: true },
};

export default function Instalar() {
  return (
    <>
      <Cabecera />
      <main className="flex-1 overflow-x-clip">
        <section className="mx-auto max-w-xl px-4 pt-10 pb-16">
          <div className="flex items-start gap-4">
            <Clara pose="hola" className="size-20 shrink-0" titulo="Clara te invita a instalar la app" />
            <div>
              <p className="antetitulo">Gratis, en 10 segundos</p>
              <h1 className="mt-2 font-display text-[2rem] leading-tight font-black md:text-4xl">
                Instala Oposiciones Claras
              </h1>
            </div>
          </div>
          <p className="mt-5 text-lg text-pizarra">
            Queda en tu pantalla de inicio. Entras con un toque y estudias igual que en la web.
          </p>
          <div className="mt-6">
            <InstalarAppCard />
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-sm font-semibold text-pizarra">
            <li>Sin tienda de aplicaciones.</li>
            <li>Sin pago extra.</li>
            <li>El mismo banco de preguntas y tu progreso.</li>
          </ul>
        </section>
      </main>
      <Pie />
    </>
  );
}
