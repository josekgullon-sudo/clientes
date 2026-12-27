import { notFound } from "next/navigation";
import { MarcarTraficoInterno } from "@/components/marcar-trafico-interno";
import { esAdmin } from "@/lib/admin/acceso";

export const dynamic = "force-dynamic";

export default async function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  if (!(await esAdmin())) notFound();
  return (
    <>
      <MarcarTraficoInterno />
      {children}
    </>
  );
}
