import { describe, expect, it } from "vitest";
import { calcularNota, penalizacionPorOpciones, PRESETS_CALCULADORA, presetPorId } from "./calculadora-nota";

describe("fórmula de la calculadora de nota", () => {
  it("resta un tercio por error y deja el blanco a cero", () => {
    const r = calcularNota({ preguntas: 90, aciertos: 60, fallos: 15, penalizacion: 1 / 3, escala: 50 });
    expect(r.blancos).toBe(15);
    expect(r.puntosAciertos).toBe(60);
    expect(r.puntosFallos).toBeCloseTo(5, 5);
    expect(r.netas).toBeCloseTo(55, 5);
    expect(r.nota10).toBeCloseTo((55 / 90) * 10, 5);
    expect(r.puntuacion).toBeCloseTo((55 / 90) * 50, 5);
  });

  it("resta un cuarto en Hacienda y Justicia", () => {
    const r = calcularNota({ preguntas: 80, aciertos: 50, fallos: 20, penalizacion: 1 / 4, escala: 10 });
    expect(r.netas).toBeCloseTo(45, 5);
    expect(r.nota10).toBeCloseTo(5.625, 5);
    expect(r.puntuacion).toBeCloseTo(5.625, 5);
  });

  it("usa un medio cuando hay tres opciones, como Policía", () => {
    expect(penalizacionPorOpciones(3)).toBeCloseTo(0.5, 5);
    expect(penalizacionPorOpciones(4)).toBeCloseTo(1 / 3, 5);
    const r = calcularNota({ preguntas: 100, aciertos: 70, fallos: 20, penalizacion: 1 / 2, escala: 10 });
    expect(r.netas).toBeCloseTo(60, 5);
    expect(r.nota10).toBeCloseTo(6, 5);
  });

  it("no deja aciertos y fallos por encima del total", () => {
    const r = calcularNota({ preguntas: 10, aciertos: 8, fallos: 8, penalizacion: 1 / 3, escala: 10 });
    expect(r.aciertos).toBe(8);
    expect(r.fallos).toBe(2);
    expect(r.blancos).toBe(0);
  });

  it("dice cuántos aciertos más hacen falta para 5, 7 y 8", () => {
    const r = calcularNota({ preguntas: 100, aciertos: 40, fallos: 0, penalizacion: 1 / 4, escala: 10 });
    expect(r.nota10).toBeCloseTo(4, 5);
    expect(r.objetivos[0]).toMatchObject({ nota: 5, alcanzado: false, aciertosMas: 10, posible: true });
    expect(r.objetivos[1]).toMatchObject({ nota: 7, alcanzado: false, aciertosMas: 30, posible: true });
    expect(r.objetivos[2]).toMatchObject({ nota: 8, alcanzado: false, aciertosMas: 40, posible: true });
  });

  it("marca el objetivo como alcanzado y avisa si ya no quedan blancos", () => {
    const hecho = calcularNota({ preguntas: 10, aciertos: 8, fallos: 0, penalizacion: 1 / 3, escala: 10 });
    expect(hecho.objetivos.every((o) => o.alcanzado)).toBe(true);
    const corto = calcularNota({ preguntas: 10, aciertos: 2, fallos: 8, penalizacion: 1 / 3, escala: 10 });
    expect(corto.blancos).toBe(0);
    expect(corto.objetivos[0].posible).toBe(false);
  });
});

describe("presets de la calculadora", () => {
  it("carga las nueve oposiciones y la opción personalizada", () => {
    expect(PRESETS_CALCULADORA.map((p) => p.id)).toEqual([
      "aux-age",
      "admin-age",
      "agente-aeat",
      "tramitacion-procesal",
      "auxilio-judicial",
      "policia-nacional",
      "guardia-civil",
      "policia-local-andalucia",
      "correos",
      "personalizada",
    ]);
    expect(presetPorId("agente-aeat").preguntas).toBe(80);
    expect(presetPorId("agente-aeat").penalizacion).toBeCloseTo(0.25, 5);
    expect(presetPorId("policia-nacional").penalizacion).toBeCloseTo(0.5, 5);
    expect(presetPorId("auxilio-judicial").escala).toBe(60);
    expect(presetPorId("guardia-civil").preguntas).toBe(100);
    expect(presetPorId("guardia-civil").opciones).toBe(4);
    expect(presetPorId("guardia-civil").penalizacion).toBeCloseTo(1 / 3, 5);
    expect(presetPorId("guardia-civil").escala).toBe(100);
    expect(presetPorId("policia-local-andalucia").preguntas).toBe(100);
    expect(presetPorId("policia-local-andalucia").opciones).toBe(4);
    expect(presetPorId("policia-local-andalucia").penalizacion).toBeCloseTo(1 / 3, 5);
    expect(presetPorId("policia-local-andalucia").escala).toBe(10);
    expect(presetPorId("correos").preguntas).toBe(100);
    expect(presetPorId("correos").penalizacion).toBe(0);
    expect(presetPorId("correos").escala).toBe(60);
    expect(presetPorId("no-existe").id).toBe("aux-age");
  });
});
