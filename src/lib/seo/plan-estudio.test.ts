import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { esquemaOposicion } from "@/lib/preguntas/esquema";
import {
  CONFIG_PLAN_POR_DEFECTO,
  DIAS_PLAN,
  HORAS_PLAN,
  MESES_PLAN,
  generarPlanEstudio,
  plantillaSemana,
  repartirTemas,
  semanasDeMeses,
  semanasPorVuelta,
  type TemaPlan,
} from "./plan-estudio";
import { PLANES_ESTUDIO } from "./planes-estudio";

const OPOSICIONES = esquemaOposicion.array().parse(JSON.parse(readFileSync(join(process.cwd(), "datos/oposiciones.json"), "utf8")));

function temasDe(slug: string): TemaPlan[] {
  const opo = OPOSICIONES.find((o) => o.slug === slug);
  if (!opo) throw new Error(`Falta ${slug} en datos/oposiciones.json`);
  return opo.temas.map((t) => ({
    numero: t.numero,
    bloque: t.bloque,
    titulo: t.titulo,
    hrefTest: `/test/tema-${t.numero}`,
  }));
}

describe("reparto de vueltas", () => {
  it("usa 13, 26, 39 y 52 semanas para 3, 6, 9 y 12 meses", () => {
    expect(MESES_PLAN.map(semanasDeMeses)).toEqual([13, 26, 39, 52]);
  });

  it("reparte cerca del 55 / 30 / 15 y suma el total", () => {
    for (const meses of MESES_PLAN) {
      const total = semanasDeMeses(meses);
      const [v1, v2, v3] = semanasPorVuelta(total);
      expect(v1 + v2 + v3).toBe(total);
      expect(v1 / total).toBeGreaterThan(0.5);
      expect(v1 / total).toBeLessThan(0.6);
      expect(v2 / total).toBeGreaterThan(0.25);
      expect(v2 / total).toBeLessThan(0.35);
      expect(v3 / total).toBeGreaterThan(0.1);
      expect(v3 / total).toBeLessThan(0.2);
    }
  });

  it("asigna cada tema real al menos una vez", () => {
    const temas = ["a", "b", "c", "d", "e"];
    const cubos = repartirTemas(temas, 3);
    expect(cubos.flat().sort()).toEqual([...temas].sort());
    const holgado = repartirTemas(temas, 8);
    expect(new Set(holgado.flat())).toEqual(new Set(temas));
    expect(holgado.every((c) => c.length >= 1)).toBe(true);
  });
});

describe("plantilla de semana tipo", () => {
  it("deja un día fijo de descanso y reparte tema, fallos y simulacro", () => {
    const seis = plantillaSemana({ horasDia: 2, diasSemana: 6 }, 1);
    expect(seis).toHaveLength(7);
    expect(seis.filter((d) => d.tipo === "descanso")).toHaveLength(1);
    expect(seis.some((d) => d.tipo === "tema")).toBe(true);
    expect(seis.some((d) => d.tipo === "repaso")).toBe(true);
    expect(seis.some((d) => d.tipo === "simulacro")).toBe(true);
    expect(seis.find((d) => d.dia === "Domingo")?.tipo).toBe("descanso");

    const cinco = plantillaSemana({ horasDia: 3, diasSemana: 5 }, 1);
    expect(cinco.filter((d) => d.tipo === "descanso")).toHaveLength(2);
    expect(cinco.filter((d) => d.horas > 0)).toHaveLength(5);
  });
});

describe("generador de calendario por oposición", () => {
  it("cubre las 8 oposiciones reales con temas de datos/oposiciones.json", () => {
    expect(PLANES_ESTUDIO).toHaveLength(8);
    for (const plan of PLANES_ESTUDIO) {
      const temas = temasDe(plan.oposicion);
      expect(temas.length).toBeGreaterThan(20);
      const oficiales = new Map(temas.map((t) => [t.numero, t.titulo]));

      for (const meses of MESES_PLAN) {
        for (const horasDia of HORAS_PLAN) {
          for (const diasSemana of DIAS_PLAN) {
            const generado = generarPlanEstudio(temas, {
              meses,
              horasDia,
              diasSemana,
              fechaInicio: "2026-01-05",
            });
            expect(generado.semanas).toHaveLength(semanasDeMeses(meses));
            expect(generado.resumen.horasTotales).toBe(semanasDeMeses(meses) * horasDia * diasSemana);
            expect(generado.resumen.temas).toBe(temas.length);
            expect(generado.meses.length).toBeGreaterThan(0);

            const vistos = new Set<number>();
            for (const semana of generado.semanas) {
              expect(semana.temas.length).toBeGreaterThan(0);
              expect(semana.inicio <= semana.fin).toBe(true);
              for (const tema of semana.temas) {
                expect(oficiales.get(tema.numero)).toBe(tema.titulo);
                vistos.add(tema.numero);
              }
            }
            expect(vistos.size).toBe(temas.length);

            const fases = generado.semanas.map((s) => s.fase);
            expect(fases[0]).toBe(1);
            expect(fases.at(-1)).toBe(3);
            expect(new Set(fases)).toEqual(new Set([1, 2, 3]));
          }
        }
      }
    }
  });

  it("arranca por defecto en 6 meses, 2 h y 6 días, con fechas reales", () => {
    const temas = temasDe("aux-age");
    const plan = generarPlanEstudio(temas, { ...CONFIG_PLAN_POR_DEFECTO, fechaInicio: "2026-03-02" });
    expect(plan.resumen.semanas).toBe(26);
    expect(plan.semanas[0].inicio).toBe("2026-03-02");
    expect(plan.semanas[0].fin).toBe("2026-03-08");
    expect(plan.semanas[1].inicio).toBe("2026-03-09");
    expect(plan.config.meses).toBe(6);
    expect(plan.config.horasDia).toBe(2);
    expect(plan.config.diasSemana).toBe(6);
  });

  it("no inventa títulos: cada tema sale del JSON oficial", () => {
    for (const opo of OPOSICIONES) {
      const json = new Map(opo.temas.map((t) => [t.numero, t.titulo]));
      const plan = generarPlanEstudio(temasDe(opo.slug), { ...CONFIG_PLAN_POR_DEFECTO, fechaInicio: "2026-04-01" });
      for (const semana of plan.semanas) {
        for (const tema of semana.temas) {
          expect(json.get(tema.numero)).toBe(tema.titulo);
        }
      }
    }
  });
});
