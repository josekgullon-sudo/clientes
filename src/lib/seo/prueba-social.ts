import "server-only";
import { unstable_cache } from "next/cache";
import { resumenBanco } from "@/lib/seo/banco";
import { datosOposicion, OPOSICIONES } from "@/lib/sitio";
import { supabaseAdmin, supabasePublico } from "@/lib/supabase/servidor";

export type ActividadPublica = {
  texto: string;
  oposicion: string;
  acierto: number;
};

export type PruebaSocial = {
  preguntasValidadas: number;
  oposicionesActivas: number;
  testsCompletados: number | null;
  preguntasRespondidas: number | null;
  actividad: ActividadPublica[];
  fuente: "supabase" | "banco";
};

function haySupabase() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function porcentaje(aciertos: number, total: number) {
  if (total <= 0) return 0;
  return Math.round((aciertos / total) * 100);
}

function textoActividad(slug: string, acierto: number) {
  const corto = datosOposicion(slug).corto;
  return `Test de ${corto} completado · ${acierto} % de acierto`;
}

async function leerPruebaSocial(oposicion?: string): Promise<PruebaSocial> {
  const banco = resumenBanco();
  const respaldo: PruebaSocial = {
    preguntasValidadas: banco.preguntasValidadas,
    oposicionesActivas: OPOSICIONES.length,
    testsCompletados: null,
    preguntasRespondidas: null,
    actividad: [],
    fuente: "banco",
  };

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return respaldo;

  try {
    const publico = supabasePublico();
    const { count: oposiciones } = await publico.from("oposiciones").select("id", { count: "exact", head: true }).eq("activa", true);

    if (!haySupabase()) {
      return { ...respaldo, oposicionesActivas: oposiciones && oposiciones > 0 ? oposiciones : respaldo.oposicionesActivas };
    }

    const admin = supabaseAdmin();
    const [{ count: preguntas }, { count: tests }, { count: respuestas }, recientes] = await Promise.all([
      admin.from("preguntas").select("id", { count: "exact", head: true }).eq("estado", "validada"),
      admin.from("intentos").select("id", { count: "exact", head: true }).not("terminado_en", "is", null).eq("es_importado", false),
      admin.from("respuestas").select("intento_id", { count: "exact", head: true }),
      admin
        .from("intentos")
        .select("aciertos, fallos, en_blanco, oposiciones(slug)")
        .not("terminado_en", "is", null)
        .eq("es_importado", false)
        .order("terminado_en", { ascending: false })
        .limit(24),
    ]);

    const actividad: ActividadPublica[] = [];
    for (const fila of recientes.data ?? []) {
      const rel = fila.oposiciones as { slug?: string } | { slug?: string }[] | null;
      const slug = Array.isArray(rel) ? rel[0]?.slug : rel?.slug;
      if (!slug) continue;
      if (oposicion && slug !== oposicion) continue;
      const aciertos = Number(fila.aciertos ?? 0);
      const total = aciertos + Number(fila.fallos ?? 0) + Number(fila.en_blanco ?? 0);
      if (total <= 0) continue;
      const acierto = porcentaje(aciertos, total);
      actividad.push({ texto: textoActividad(slug, acierto), oposicion: slug, acierto });
      if (actividad.length >= 5) break;
    }

    return {
      preguntasValidadas: preguntas && preguntas > 0 ? preguntas : respaldo.preguntasValidadas,
      oposicionesActivas: oposiciones && oposiciones > 0 ? oposiciones : respaldo.oposicionesActivas,
      testsCompletados: tests && tests > 0 ? tests : null,
      preguntasRespondidas: respuestas && respuestas > 0 ? respuestas : null,
      actividad,
      fuente: "supabase",
    };
  } catch {
    return respaldo;
  }
}

export function pruebaSocial(oposicion?: string) {
  return unstable_cache(() => leerPruebaSocial(oposicion), ["prueba-social", oposicion ?? "todas"], {
    revalidate: 600,
    tags: ["prueba-social"],
  })();
}
