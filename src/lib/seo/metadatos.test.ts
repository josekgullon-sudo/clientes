import { describe, expect, it } from "vitest";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import {
  MAX_DESCRIPCION,
  MAX_TITULO,
  MIN_DESCRIPCION,
  descripcionLey,
  descripcionTema,
  metadatosPublicos,
  tituloLey,
  tituloSeo,
  tituloTema,
} from "./metadatos";

describe("títulos y descripciones SEO", () => {
  it("añade la marca solo si el título cabe en 60 caracteres", () => {
    expect(tituloSeo("Test de oposiciones gratis")).toBe("Test de oposiciones gratis · Oposiciones Claras");
    expect(tituloSeo("Test de oposiciones gratis").length).toBeLessThanOrEqual(MAX_TITULO);
    const largo = tituloSeo("Test tema 28 Administrativo: Las incompatibilidades y el régimen disciplinario");
    expect(largo.length).toBeLessThanOrEqual(MAX_TITULO);
    expect(largo).not.toContain("Oposiciones Claras");
  });

  it("deja títulos de ley y tema únicos y cortos", () => {
    const ley = tituloSeo(tituloLey("Ley 39/2015", true));
    const otra = tituloSeo(tituloLey("LGT", false));
    const organica = tituloSeo(tituloLey("LO 2/1986", false));
    expect(organica).toContain("Ley Orgánica 2/1986");
    const tema = tituloSeo(tituloTema(14, "Policía Nacional", "La Ley Orgánica 4/2015, de 30 de marzo, de protección de la seguridad ciudadana"));
    expect(ley).toContain("Ley 39/2015");
    expect(tituloLey("TUE", true)).toBe("Test TUE: Tratado de la Unión Europea");
    expect(tituloLey("TFUE", true)).toBe("Test TFUE: funcionamiento de la UE");
    expect(tituloSeo(tituloLey("TFUE", true)).length).toBeLessThanOrEqual(MAX_TITULO);
    expect(tituloLey("Ley 7/1985", true)).toBe("Test Ley 7/1985 régimen local");
    expect(tituloSeo(tituloLey("TUE", true)).length).toBeLessThanOrEqual(MAX_TITULO);
    expect(tituloSeo(tituloLey("Ley 7/1985", true)).length).toBeLessThanOrEqual(MAX_TITULO);
    expect(otra).toContain("LGT");
    expect(tema).toContain("tema 14");
    expect(new Set([ley, otra, tema]).size).toBe(3);
    for (const t of [ley, otra, tema]) expect(t.length).toBeLessThanOrEqual(MAX_TITULO);
  });

  it("deja las descripciones entre 120 y 155 caracteres", () => {
    const muestras = [
      descripcionLey({ nombreCorto: "Constitución", preguntas: 10, auxiliar: true, oposiciones: [] }),
      descripcionLey({ nombreCorto: "TUE", preguntas: 22, auxiliar: true, oposiciones: [] }),
      descripcionLey({ nombreCorto: "Ley 7/1985", preguntas: 30, auxiliar: true, oposiciones: [] }),
      descripcionLey({ nombreCorto: "TFUE", preguntas: 20, auxiliar: true, oposiciones: [] }),
      descripcionLey({
        nombreCorto: "LGT",
        preguntas: 10,
        auxiliar: false,
        oposiciones: ["Agente de Hacienda"],
      }),
      descripcionTema({
        numero: 1,
        oposicion: "Auxiliar Administrativo",
        titulo: "El Derecho",
      }),
    ];
    for (const d of muestras) {
      expect(d.length).toBeGreaterThanOrEqual(MIN_DESCRIPCION);
      expect(d.length).toBeLessThanOrEqual(MAX_DESCRIPCION);
    }
  });
});

describe("canonical y Open Graph", () => {
  it("apunta cada página a su propia URL absoluta, sin doble barra", () => {
    const reto = metadatosPublicos({
      titulo: "Reto de test en 60 segundos",
      descripcion:
        "Reto diario de test de oposiciones: 60 segundos para acertar. Sin registro. Comparte el resultado con quien estudia contigo.",
      ruta: "/reto",
    });
    const legal = metadatosPublicos({
      titulo: "Política de privacidad",
      descripcion:
        "Qué datos trata Oposiciones Claras, para qué los usa y cuáles son tus derechos de acceso, rectificación, oposición y baja.",
      ruta: "/legal/privacidad",
    });
    expect(reto.alternates?.canonical).toBe(urlAbsoluta("/reto"));
    expect(legal.alternates?.canonical).toBe(urlAbsoluta("/legal/privacidad"));
    expect(String(reto.alternates?.canonical)).not.toBe(SITIO.url);
    expect(String(reto.alternates?.canonical)).not.toMatch(/https?:\/\/[^/]+\/\//);
    const og = reto.openGraph as { url?: string; title?: string; description?: string; images?: { url: string }[] };
    expect(og.url).toBe(urlAbsoluta("/reto"));
    expect(og.title).toBeTruthy();
    expect(og.description).toBeTruthy();
    expect(og.images?.[0]?.url).toBe(urlAbsoluta("/opengraph-image"));
  });
});
