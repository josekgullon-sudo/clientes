import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { estadisticasUsuario } from "@/lib/datos/estudio";
import { progresoPorTema } from "@/lib/datos/usuario";
import { OPOSICIONES, esOposicion } from "@/lib/sitio";
import { oposicionDeQuery } from "@/lib/seo/conversion";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = { title: "Empieza", robots: { index: false } };

export default async function Onboarding({ searchParams }: PageProps<"/app/onboarding">) {
  const q = await searchParams;
  const [estadisticas, progreso] = await Promise.all([estadisticasUsuario(), progresoPorTema()]);
  if (estadisticas?.onboarding_completado) redirect("/app");
  const hayPreguntas = progreso.some((t) => t.total > 0);
  return (
    <>
      <Cabecera inicio="/app" derecha={null} />
      <main className="mx-auto w-full max-w-lectura flex-1 overflow-x-clip px-4 pt-6 pb-16">
        <OnboardingForm
          hayPreguntas={hayPreguntas}
          inicial={oposicionDeQuery(q.oposicion) ?? (esOposicion(estadisticas?.oposicion) ? estadisticas.oposicion : OPOSICIONES[0].slug)}
          desdeQuery={!!oposicionDeQuery(q.oposicion)}
        />
      </main>
    </>
  );
}
