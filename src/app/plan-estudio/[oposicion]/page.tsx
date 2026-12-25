import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaPlanEstudio } from "@/components/seo/pagina-plan-estudio";
import { PLANES_ESTUDIO, planPorSlug } from "@/lib/seo/planes-estudio";
import { metadatosPublicos } from "@/lib/seo/metadatos";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLANES_ESTUDIO.map((p) => ({ oposicion: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/plan-estudio/[oposicion]">): Promise<Metadata> {
  const plan = planPorSlug((await params).oposicion);
  if (!plan) return {};
  return metadatosPublicos({
    titulo: plan.titulo,
    descripcion: plan.descripcion,
    ruta: plan.ruta,
    keywords: plan.keywords,
  });
}

export default async function PlanOposicion({ params }: PageProps<"/plan-estudio/[oposicion]">) {
  const plan = planPorSlug((await params).oposicion);
  if (!plan) notFound();
  return <PaginaPlanEstudio plan={plan} />;
}
