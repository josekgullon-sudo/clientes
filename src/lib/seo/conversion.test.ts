import { describe, expect, it } from "vitest";
import { PRECIOS, eur, precioMesEquivalente } from "@/lib/sitio";
import {
  encuadreDePagina,
  enlaceRegistro,
  oposicionDeQuery,
  preguntasRestantes,
  textoBancoBloqueado,
  textoFallosConversion,
  textoPremium,
  textoPremiumMuro,
  textoSiguienteTanda,
} from "./conversion";

describe("oposicionDeQuery", () => {
  it("acepta solo slugs reales y ignora valores inválidos", () => {
    expect(oposicionDeQuery("policia-nacional")).toBe("policia-nacional");
    expect(oposicionDeQuery("aux-age")).toBe("aux-age");
    expect(oposicionDeQuery("admin-age")).toBe("admin-age");
    expect(oposicionDeQuery("agente-aeat")).toBe("agente-aeat");
    expect(oposicionDeQuery("tramitacion-procesal")).toBe("tramitacion-procesal");
    expect(oposicionDeQuery("auxilio-judicial")).toBe("auxilio-judicial");
    expect(oposicionDeQuery("guardia-civil")).toBe("guardia-civil");
    expect(oposicionDeQuery("policia-local-andalucia")).toBe("policia-local-andalucia");
    expect(oposicionDeQuery("correos")).toBe("correos");
    expect(oposicionDeQuery("")).toBeNull();
    expect(oposicionDeQuery(["policia-nacional"])).toBeNull();
    expect(oposicionDeQuery(undefined)).toBeNull();
  });
});

describe("enlaces de conversión", () => {
  it("preselecciona la oposición en el registro cuando aplica", () => {
    expect(enlaceRegistro("policia-nacional")).toBe(
      "/entrar?registro=1&oposicion=policia-nacional&siguiente=%2Fapp%2Fonboarding%3Foposicion%3Dpolicia-nacional",
    );
    expect(enlaceRegistro("aux-age")).toContain("oposicion=aux-age");
    expect(enlaceRegistro("auxilio-judicial")).toContain("oposicion=auxilio-judicial");
    expect(enlaceRegistro("guardia-civil")).toContain("oposicion=guardia-civil");
    expect(enlaceRegistro("policia-local-andalucia")).toContain("oposicion=policia-local-andalucia");
    expect(enlaceRegistro("correos")).toContain("oposicion=correos");
    expect(enlaceRegistro(null)).toBe("/entrar?registro=1");
    expect(enlaceRegistro("no-existe")).toBe("/entrar?registro=1");
  });

  it("usa el precio anual real del sitio", () => {
    expect(precioMesEquivalente).toBe(PRECIOS.anual / 12);
    expect(textoPremium()).toContain(eur.format(precioMesEquivalente));
    expect(textoPremium()).toContain("pago anual");
    expect(textoPremiumMuro()).toContain(eur.format(PRECIOS.mensual));
    expect(textoPremiumMuro()).toContain(eur.format(PRECIOS.anual));
    expect(textoSiguienteTanda(2, 3)).toBe("Hacer el test 2 de 3 gratis →");
  });
});

describe("encuadre por oposición", () => {
  it("marca Policía en tests de un solo cuerpo", () => {
    const e = encuadreDePagina({
      slug: "lo-2-1986",
      tipo: "ley",
      oposicion: null,
      dondeSePregunta: ["Policía Nacional"],
    });
    expect(e.modo).toBe("cuerpo");
    expect(e.frase).toContain("Policía Nacional");
    expect(e.enlaces[0]?.href).toBe("/policia");
    expect(e.oposicionCta).toBe("policia-nacional");
  });

  it("marca ofimática como Auxiliar y Administrativo, con CTA de Auxiliar", () => {
    const e = encuadreDePagina({
      slug: "windows-11",
      tipo: "materia",
      oposicion: null,
      dondeSePregunta: ["Auxiliar Administrativo", "Administrativo", "Tramitación Procesal"],
    });
    expect(e.modo).toBe("ofimatica");
    expect(e.enlaces.map((x) => x.href)).toEqual(["/auxiliar-administrativo", "/administrativo-estado"]);
    expect(e.enlaces.map((x) => x.nombre)).toEqual(["Auxiliar Administrativo", "Administrativo del Estado"]);
    expect(e.oposicionCta).toBe("aux-age");
  });

  it("deja chips transversales y CTA sin oposición fija", () => {
    const e = encuadreDePagina({
      slug: "constitucion",
      tipo: "ley",
      oposicion: null,
      dondeSePregunta: ["Auxiliar Administrativo", "Administrativo", "Policía Nacional"],
    });
    expect(e.modo).toBe("transversal");
    expect(e.frase).toBe("Incluido en tus preparaciones:");
    expect(e.oposicionCta).toBeNull();
    expect(e.enlaces.length).toBe(3);
  });
});

describe("copy de conversión", () => {
  it("habla de fallos sin tono de castigo y usa el recuento real", () => {
    expect(textoFallosConversion(0)).toMatch(/Pleno/);
    expect(textoFallosConversion(3)).toBe("Tienes 3 fallos listos para repasar hasta dominarlos.");
    expect(preguntasRestantes(208, 10)).toBe(198);
    expect(textoBancoBloqueado(10, 208)).toContain("10 de 208");
    expect(textoBancoBloqueado(10, 208)).toContain("198");
  });
});
