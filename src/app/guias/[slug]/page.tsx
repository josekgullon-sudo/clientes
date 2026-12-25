import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaGuia } from "@/components/seo/pagina-guia";
import { TODAS_LAS_GUIAS, guiaPorSlug } from "@/lib/seo/guias";
import { metadatosPublicos } from "@/lib/seo/metadatos";

export const dynamicParams = false;

export function generateStaticParams() {
  return TODAS_LAS_GUIAS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guias/[slug]">): Promise<Metadata> {
  const guia = guiaPorSlug((await params).slug);
  if (!guia) return {};
  return metadatosPublicos({
    titulo: guia.titulo,
    descripcion: guia.descripcion,
    ruta: guia.ruta,
    keywords: guia.keywords,
    tipo: "article",
  });
}

export default async function Guia({ params }: PageProps<"/guias/[slug]">) {
  const guia = guiaPorSlug((await params).slug);
  if (!guia) notFound();
  return <PaginaGuia guia={guia} />;
}
