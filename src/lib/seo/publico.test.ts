import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { detalleOposicion, indiceMaterias, paginaPublica, resumenBanco, rutasPublicas, slugPublicoTema, temasDePrograma } from "./banco";
import { temasParaPlan } from "./plan-estudio-datos";
import { MATERIAS, MINIMO_MATERIA } from "./materias";
import { INDICE_GUIAS, TODAS_LAS_GUIAS } from "./guias";
import { INDICE_PLAN, PLANES_ESTUDIO } from "./planes-estudio";
import { MUESTRA_PUBLICA } from "./seleccion";
import { LANDINGS } from "./landings";
import { fueraDelSitemap } from "./indexacion";
import {
  MAX_DESCRIPCION,
  MAX_TITULO,
  MIN_DESCRIPCION,
  descripcionDePaginaPublica,
  metadatosPublicos,
  tituloDePaginaPublica,
  tituloSeo,
} from "./metadatos";
import { ENLACES_OPOSICIONES, LANDING_OPOSICION, urlAbsoluta } from "@/lib/sitio";

const DOBLE_BARRA = /https?:\/\/[^/]+\/\//;

describe("sitemap y robots", () => {
  it("no publican URLs con doble barra tras el dominio", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.length).toBe(401);
    expect(urls.some((u) => DOBLE_BARRA.test(u))).toBe(false);
    expect(urls).toContain(urlAbsoluta("/reto"));
    expect(urls).not.toContain(urlAbsoluta("/instalar"));
    expect(urls).toContain(urlAbsoluta("/test/psicotecnicos"));
    expect(urls).toContain(urlAbsoluta("/test/windows-11"));
    expect(urls).toContain(urlAbsoluta("/test/ofimatica"));
    expect(urls).toContain(urlAbsoluta("/test/lo-2-1986"));
    expect(urls).toContain(urlAbsoluta("/test/lo-10-1995"));
    expect(urls).toContain(urlAbsoluta("/test/trebep"));
    expect(urls).toContain(urlAbsoluta("/legal/privacidad"));
    expect(urls).toContain(urlAbsoluta("/guias"));
    expect(urls).toContain(urlAbsoluta("/temario"));
    expect(urls).toContain(urlAbsoluta("/temario/auxiliar-administrativo"));
    expect(urls).toContain(urlAbsoluta("/temario/policia"));
    expect(urls).toContain(urlAbsoluta("/temario/correos"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-agente-hacienda"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-tramitacion-procesal"));
    expect(urls).toContain(urlAbsoluta("/auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/correos"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/guias/como-preparar-correos"));
    expect(urls).toContain(urlAbsoluta("/guias/temario-examen-correos"));
    expect(urls).toContain(urlAbsoluta("/guias/baremo-meritos-correos"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-policia-nacional"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-policia-nacional"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-auxiliar-administrativo"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-auxiliar-administrativo"));
    expect(urls).toContain(urlAbsoluta("/guias/policia-nacional-vs-guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/guias/auxiliar-administrativo-vs-administrativo-estado"));
    expect(urls).toContain(urlAbsoluta("/guias/tramitacion-procesal-vs-auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/guias/guardia-civil-vs-policia-local"));
    expect(urls).toContain(urlAbsoluta("/calculadora-nota"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/auxiliar-administrativo"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/administrativo-estado"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/agente-hacienda"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/tramitacion-procesal"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/policia-nacional"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/plan-estudio/correos"));
    expect(urls).toContain(urlAbsoluta("/convocatorias"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/auxiliar-administrativo"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/administrativo-estado"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/agente-hacienda"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/tramitacion-procesal"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/policia-nacional"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/guardia-civil"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/policia-local-andalucia"));
    expect(urls).toContain(urlAbsoluta("/convocatorias/correos"));
    for (const p of PLANES_ESTUDIO) expect(urls).toContain(urlAbsoluta(p.ruta));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-administrativo-estado"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-administrativo-estado"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-agente-hacienda"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-agente-hacienda"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-tramitacion-procesal"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-tramitacion-procesal"));
    expect(urls).toContain(urlAbsoluta("/guias/sueldo-auxilio-judicial"));
    expect(urls).toContain(urlAbsoluta("/guias/requisitos-auxilio-judicial"));
    for (const ruta of Object.values(LANDING_OPOSICION)) expect(urls).toContain(urlAbsoluta(ruta));
    for (const g of TODAS_LAS_GUIAS) expect(urls).toContain(urlAbsoluta(g.ruta));
    const mapa = robots();
    expect(mapa.sitemap).toBe(urlAbsoluta("/sitemap.xml"));
    expect(String(mapa.sitemap)).not.toMatch(DOBLE_BARRA);
  });

  it("bloquea /admin y /admin/x y deja pasar /administrativo-estado", () => {
    const mapa = robots();
    const reglas = Array.isArray(mapa.rules) ? mapa.rules[0] : mapa.rules;
    const disallow = [reglas.disallow ?? []].flat();
    const allow = [reglas.allow ?? []].flat();
    expect(disallow).toContain("/admin/");
    expect(disallow).toContain("/admin$");
    expect(disallow).not.toContain("/admin");
    expect(rutaBloqueadaPorRobots("/admin", allow, disallow)).toBe(true);
    expect(rutaBloqueadaPorRobots("/admin/x", allow, disallow)).toBe(true);
    expect(rutaBloqueadaPorRobots("/administrativo-estado", allow, disallow)).toBe(false);
  });
});

/** Coincidencia de prefijo de Google: `$` cierra el path; `*` es comodín. Gana la regla más larga; en empate, Allow. */
function coincidePatronRobots(ruta: string, patron: string): boolean {
  const cierra = patron.endsWith("$");
  const cuerpo = cierra ? patron.slice(0, -1) : patron;
  const escapado = cuerpo.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${escapado}${cierra ? "$" : ""}`).test(ruta);
}

function rutaBloqueadaPorRobots(ruta: string, allow: string[], disallow: string[]): boolean {
  let mejorAllow = -1;
  let mejorDisallow = -1;
  for (const regla of allow) if (coincidePatronRobots(ruta, regla)) mejorAllow = Math.max(mejorAllow, regla.length);
  for (const regla of disallow) if (coincidePatronRobots(ruta, regla)) mejorDisallow = Math.max(mejorDisallow, regla.length);
  if (mejorDisallow < 0) return false;
  if (mejorAllow < 0) return true;
  return mejorDisallow > mejorAllow;
}

describe("páginas indexables", () => {
  it("dan a /reto y a las legales su propio canonical", () => {
    for (const ruta of ["/reto", "/instalar", "/legal/aviso-legal", "/legal/privacidad", "/legal/cookies", "/legal/condiciones"]) {
      const meta = metadatosPublicos({
        titulo: "Página",
        descripcion:
          "Texto de prueba con longitud suficiente para no recortar la descripción de esta página pública de ejemplo.",
        ruta,
      });
      expect(meta.alternates?.canonical).toBe(urlAbsoluta(ruta));
      expect(meta.alternates?.canonical).not.toBe(urlAbsoluta("/"));
    }
  });

  it("mantienen títulos únicos y descripciones en rango en /test/<slug>", () => {
    const titulos = new Set<string>();
    for (const ruta of rutasPublicas()) {
      const pagina = paginaPublica(ruta.slug);
      expect(pagina).toBeTruthy();
      const titulo = tituloSeo(tituloDePaginaPublica(pagina!));
      const descripcion = descripcionDePaginaPublica(pagina!);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(titulos.has(titulo)).toBe(false);
      titulos.add(titulo);
      const canonical = urlAbsoluta(`/test/${pagina!.slug}`);
      expect(canonical).not.toMatch(DOBLE_BARRA);
    }
    expect(titulos.size).toBe(rutasPublicas().length);
  });
});

describe("landings y guías SEO", () => {
  it("dan a cada landing y guía título corto, descripción en rango y canonical propio", () => {
    const paginas = [
      { titulo: INDICE_GUIAS.titulo, descripcion: INDICE_GUIAS.descripcion, ruta: INDICE_GUIAS.ruta },
      ...LANDINGS.map((l) => ({ titulo: l.titulo, descripcion: l.descripcion, ruta: l.ruta })),
      ...TODAS_LAS_GUIAS.map((g) => ({ titulo: g.titulo, descripcion: g.descripcion, ruta: g.ruta })),
      {
        titulo: "Calculadora nota oposición",
        descripcion:
          "Calculadora de nota: aciertos, fallos y penalización de Auxiliar, Administrativo, Hacienda, Justicia, Policía, Guardia Civil, Policía Local y Correos.",
        ruta: "/calculadora-nota",
      },
      { titulo: INDICE_PLAN.titulo, descripcion: INDICE_PLAN.descripcion, ruta: INDICE_PLAN.ruta },
      ...PLANES_ESTUDIO.map((p) => ({ titulo: p.titulo, descripcion: p.descripcion, ruta: p.ruta })),
      {
        titulo: "Instalar la app gratis",
        descripcion:
          "Añade Oposiciones Claras a la pantalla de inicio. En Android pulsas Instalar. En iPhone: Compartir y Añadir a pantalla de inicio.",
        ruta: "/instalar",
      },
    ];
    const titulos = new Set<string>();
    for (const p of paginas) {
      const meta = metadatosPublicos(p);
      const titulo = tituloSeo(p.titulo);
      expect(titulo.length).toBeLessThanOrEqual(MAX_TITULO);
      expect(p.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(p.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
      expect(meta.alternates?.canonical).toBe(urlAbsoluta(p.ruta));
      expect(String(meta.alternates?.canonical)).not.toMatch(DOBLE_BARRA);
      expect(titulos.has(titulo)).toBe(false);
      titulos.add(titulo);
      const og = meta.openGraph as { url?: string };
      expect(og.url).toBe(urlAbsoluta(p.ruta));
    }
  });

  it("enlaza las oposiciones a su landing, no a un ancla de /test", () => {
    expect(ENLACES_OPOSICIONES.map((e) => e.href)).toEqual(Object.values(LANDING_OPOSICION));
    expect(ENLACES_OPOSICIONES.every((e) => !e.href.includes("#"))).toBe(true);
  });

  it("publica Auxilio Judicial con recuento real y sin temas vacíos", () => {
    const programa = temasDePrograma("auxilio-judicial");
    expect(programa).toHaveLength(26);
    const detalle = detalleOposicion("auxilio-judicial");
    expect(detalle.preguntas).toBeGreaterThan(0);
    expect(detalle.temas.length).toBeGreaterThan(0);
    expect(detalle.temas.every((t) => t.total > 0)).toBe(true);
    expect(detalle.temas.length).toBeLessThanOrEqual(programa.length);
    const urls = sitemap().map((e) => e.url);
    for (const t of detalle.temas) {
      if (!fueraDelSitemap(`/test/${t.slug}`)) expect(urls).toContain(urlAbsoluta(`/test/${t.slug}`));
      expect(t.slug.startsWith("auxilio-judicial-")).toBe(true);
    }
    const landing = LANDINGS.find((l) => l.oposicion === "auxilio-judicial");
    expect(landing?.titulo.length).toBeLessThanOrEqual(MAX_TITULO);
    expect(landing?.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
    expect(landing?.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
  });

  it("publica Guardia Civil con recuento real y sin temas vacíos", () => {
    const programa = temasDePrograma("guardia-civil");
    expect(programa).toHaveLength(25);
    const detalle = detalleOposicion("guardia-civil");
    expect(detalle.preguntas).toBeGreaterThan(0);
    expect(detalle.temas.length).toBeGreaterThan(0);
    expect(detalle.temas.every((t) => t.total > 0)).toBe(true);
    expect(detalle.temas.length).toBe(programa.length);
    const urls = sitemap().map((e) => e.url);
    for (const t of detalle.temas) {
      if (!fueraDelSitemap(`/test/${t.slug}`)) expect(urls).toContain(urlAbsoluta(`/test/${t.slug}`));
      expect(t.slug.startsWith("guardia-civil-")).toBe(true);
    }
    const vacios = programa.filter((t) => !detalle.temas.some((x) => x.numero === t.numero)).map((t) => t.numero);
    expect(vacios).toEqual([]);
    for (const n of [16, 18, 19]) {
      expect(urls.some((u) => u.includes(`/test/guardia-civil-tema-${n}-`) || u.includes(`/test/guardia-civil-${n}-`))).toBe(true);
    }
    const landing = LANDINGS.find((l) => l.oposicion === "guardia-civil");
    expect(landing?.titulo.length).toBeLessThanOrEqual(MAX_TITULO);
    expect(landing?.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
    expect(landing?.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
  });

  it("publica Policía Local de Andalucía con recuento real y sin temas vacíos", () => {
    const programa = temasDePrograma("policia-local-andalucia");
    expect(programa).toHaveLength(45);
    const detalle = detalleOposicion("policia-local-andalucia");
    expect(detalle.preguntas).toBeGreaterThan(0);
    expect(detalle.temas.length).toBeGreaterThan(0);
    expect(detalle.temas.every((t) => t.total > 0)).toBe(true);
    expect(detalle.temas.length).toBe(programa.length);
    const urls = sitemap().map((e) => e.url);
    for (const t of detalle.temas) {
      if (!fueraDelSitemap(`/test/${t.slug}`)) expect(urls).toContain(urlAbsoluta(`/test/${t.slug}`));
      expect(t.slug.startsWith("policia-local-andalucia-")).toBe(true);
    }
    const vacios = programa.filter((t) => !detalle.temas.some((x) => x.numero === t.numero)).map((t) => t.numero);
    expect(vacios).toEqual([]);
    for (const n of [5, 6, 18, 19, 20, 21, 24, 28, 29, 39, 41, 43, 44]) {
      expect(urls.some((u) => u.includes(`/test/policia-local-andalucia-tema-${n}-`))).toBe(true);
    }
    const landing = LANDINGS.find((l) => l.oposicion === "policia-local-andalucia");
    expect(landing?.titulo.length).toBeLessThanOrEqual(MAX_TITULO);
    expect(landing?.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
    expect(landing?.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
  });

  it("publica Correos con los 12 temas oficiales y psicotécnicos", () => {
    const programa = temasDePrograma("correos");
    expect(programa).toHaveLength(15);
    const detalle = detalleOposicion("correos");
    expect(detalle.preguntas).toBeGreaterThan(600);
    expect(detalle.temas.every((t) => t.total > 0)).toBe(true);
    const urls = sitemap().map((e) => e.url);
    for (const t of detalle.temas) {
      expect(urls).toContain(urlAbsoluta(`/test/${t.slug}`));
      expect(t.slug.startsWith("correos-")).toBe(true);
    }
    const landing = LANDINGS.find((l) => l.oposicion === "correos");
    expect(landing?.titulo.length).toBeLessThanOrEqual(MAX_TITULO);
    expect(landing?.descripcion.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
    expect(landing?.descripcion.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
  });

  it("agrupa sueldo y requisitos de cada cuerpo y cruza las tres guías", () => {
    const cuerpos = [
      ["Administrativo del Estado", "como-preparar-administrativo-estado", "sueldo-administrativo-estado", "requisitos-administrativo-estado"],
      ["Agente de Hacienda", "como-preparar-agente-hacienda", "sueldo-agente-hacienda", "requisitos-agente-hacienda"],
      ["Tramitación Procesal", "como-preparar-tramitacion-procesal", "sueldo-tramitacion-procesal", "requisitos-tramitacion-procesal"],
      ["Auxilio Judicial", "como-preparar-auxilio-judicial", "sueldo-auxilio-judicial", "requisitos-auxilio-judicial"],
      ["Guardia Civil", "como-preparar-guardia-civil", "sueldo-guardia-civil", "requisitos-guardia-civil"],
      ["Policía Local Andalucía", "como-preparar-policia-local-andalucia", "sueldo-policia-local-andalucia", "requisitos-policia-local-andalucia"],
    ] as const;
    for (const [grupo, preparar, sueldo, requisitos] of cuerpos) {
      const delGrupo = TODAS_LAS_GUIAS.filter((g) => g.grupo === grupo).map((g) => g.slug);
      expect(delGrupo).toEqual(expect.arrayContaining([preparar, sueldo, requisitos]));
      const guiaSueldo = TODAS_LAS_GUIAS.find((g) => g.slug === sueldo);
      const guiaReq = TODAS_LAS_GUIAS.find((g) => g.slug === requisitos);
      expect(guiaSueldo?.relacionadas?.some((r) => r.href === `/guias/${preparar}`)).toBe(true);
      expect(guiaSueldo?.relacionadas?.some((r) => r.href === `/guias/${requisitos}`)).toBe(true);
      expect(guiaReq?.relacionadas?.some((r) => r.href === `/guias/${preparar}`)).toBe(true);
      expect(guiaReq?.relacionadas?.some((r) => r.href === `/guias/${sueldo}`)).toBe(true);
    }
  });

  it("resuelve slugs públicos reales para los test que enlazan las guías", () => {
    for (const g of TODAS_LAS_GUIAS) {
      for (const t of g.tests) {
        const slug = slugPublicoTema(t.oposicion, t.numero);
        expect(slug, `${g.slug} tema ${t.numero}`).toBeTruthy();
        expect(paginaPublica(slug!)).toBeTruthy();
      }
    }
  });

  it("publica hasta 30 preguntas en un tema con banco suficiente", () => {
    const temas = rutasPublicas().filter((r) => r.tipo === "tema" && r.ambito === "aux");
    const amplio = temas.map((t) => paginaPublica(t.slug)).find((p) => (p?.totalBanco ?? 0) >= 30);
    expect(amplio).toBeTruthy();
    expect(amplio!.preguntas.length).toBe(30);
    expect(new Set(amplio!.preguntas.map((p) => p.id)).size).toBe(30);
  });

  it("enlaza tema anterior y siguiente sin dar la vuelta al temario", () => {
    const temas = rutasPublicas().filter((r) => r.tipo === "tema" && r.ambito === "aux");
    const primero = paginaPublica(temas[0].slug);
    const segundo = paginaPublica(temas[1].slug);
    const ultimo = paginaPublica(temas[temas.length - 1].slug);
    expect(primero?.anterior).toBeNull();
    expect(primero?.siguiente?.href).toBe(`/test/${temas[1].slug}`);
    expect(segundo?.anterior?.href).toBe(`/test/${temas[0].slug}`);
    expect(ultimo?.siguiente).toBeNull();
  });
});

describe("micronichos de psicotécnicos, leyes y ofimática", () => {
  it("publica solo materias con banco validado suficiente y recuento real", () => {
    const indice = indiceMaterias();
    expect(indice.length).toBeGreaterThanOrEqual(8);
    for (const m of indice) {
      expect(m.total).toBeGreaterThanOrEqual(MINIMO_MATERIA);
      const pagina = paginaPublica(m.slug);
      expect(pagina?.tipo).toBe("materia");
      expect(pagina?.totalBanco).toBe(m.total);
      expect(pagina?.preguntas.length).toBeGreaterThan(0);
      expect(pagina?.preguntas.length).toBeLessThanOrEqual(MUESTRA_PUBLICA);
    }
    for (const materia of MATERIAS) {
      const pagina = paginaPublica(materia.slug);
      if (!pagina) continue;
      expect(rutasPublicas().some((r) => r.slug === materia.slug && r.tipo === "materia")).toBe(true);
    }
  });

  it("expone psicotécnicos, Código Penal, TREBEP y Windows 11 con H1 de búsqueda", () => {
    const psico = paginaPublica("psicotecnicos");
    expect(psico?.totalBanco).toBeGreaterThanOrEqual(200);
    expect(psico?.h1).toMatch(/psicotécnicos/i);
    expect(paginaPublica("lo-10-1995")?.h1).toBe("Test del Código Penal gratis");
    expect(paginaPublica("lo-2-1986")?.h1).toBe("Test de la Ley Orgánica 2/1986 gratis");
    expect(paginaPublica("trebep")?.h1).toBe("Test del TREBEP gratis");
    expect(paginaPublica("windows-11")?.totalBanco).toBeGreaterThanOrEqual(MINIMO_MATERIA);
    expect(paginaPublica("excel")?.totalBanco).toBeGreaterThanOrEqual(MINIMO_MATERIA);
    expect(paginaPublica("word")?.totalBanco).toBeGreaterThanOrEqual(MINIMO_MATERIA);
    expect(paginaPublica("ortografia")?.totalBanco).toBeGreaterThanOrEqual(MINIMO_MATERIA);
    expect(paginaPublica("lo-2-1986")?.dondeSePregunta).toContain("Policía Nacional");
    expect(paginaPublica("constitucion")?.dondeSePregunta.length).toBeGreaterThan(1);
  });
});

describe("cifras reales del banco", () => {
  it("cuenta las preguntas validadas de toda la web y los temas con test", () => {
    const banco = resumenBanco();
    expect(banco.preguntasValidadas).toBeGreaterThan(banco.preguntas);
    expect(banco.temasConTest).toBeGreaterThan(banco.temasConPreguntas);
    expect(banco.preguntasValidadas).toBeGreaterThan(5000);
  });
});


describe("plan de estudio", () => {
  it("usa los temas reales y solo enlaza tests públicos existentes", () => {
    const slugs = new Set(rutasPublicas().map((r) => r.slug));
    for (const plan of PLANES_ESTUDIO) {
      const programa = temasDePrograma(plan.oposicion);
      const temas = temasParaPlan(plan.oposicion);
      expect(temas).toHaveLength(programa.length);
      for (const tema of temas) {
        const oficial = programa.find((t) => t.numero === tema.numero);
        expect(oficial?.titulo).toBe(tema.titulo);
        if (!tema.hrefTest) continue;
        expect(tema.hrefTest.startsWith("/test/")).toBe(true);
        const slug = tema.hrefTest.slice("/test/".length);
        expect(slugs.has(slug), `${plan.oposicion} tema ${tema.numero} → ${slug}`).toBe(true);
        expect(paginaPublica(slug)?.preguntas.length).toBeGreaterThan(0);
      }
    }
  });
});
