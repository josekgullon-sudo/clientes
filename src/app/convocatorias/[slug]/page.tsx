import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaConvocatoria } from "@/components/seo/pagina-convocatoria";
import { detalleOposicion } from "@/lib/seo/banco";
import { FICHAS_CONVOCATORIA, fichaConvocatoriaPorSlug } from "@/lib/seo/convocatorias";
import { metadatosPublicos } from "@/lib/seo/metadatos";

export const dynamicParams = false;

export function generateStaticParams() {
  return FICHAS_CONVOCATORIA.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/convocatorias/[slug]">): Promise<Metadata> {
  const ficha = fichaConvocatoriaPorSlug((await params).slug);
  if (!ficha) return {};
  return metadatosPublicos({
    titulo: ficha.titulo,
    descripcion: ficha.descripcion,
    ruta: ficha.ruta,
    keywords: ficha.keywords,
    tipo: "article",
  });
}

export default async function ConvocatoriaOposicion({ params }: PageProps<"/convocatorias/[slug]">) {
  const ficha = fichaConvocatoriaPorSlug((await params).slug);
  if (!ficha) notFound();
  const tests = detalleOposicion(ficha.oposicion)
    .temas.filter((t) => t.total > 0)
    .slice(0, 3)
    .map((t) => ({ href: `/test/${t.slug}`, texto: `Test tema ${t.numero}` }));
  return <PaginaConvocatoria ficha={ficha} tests={tests} />;
}
