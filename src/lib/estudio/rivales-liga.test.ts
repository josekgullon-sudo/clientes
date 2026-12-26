import { describe, expect, it } from "vitest";
import { completarLiga, META_FILAS_LIGA, xpRivalPractica } from "./rivales-liga";

const base = {
  inicio: "2026-12-21",
  fin: "2026-12-27",
  participantes: 2,
  mi_posicion: 1,
  filas: [
    { pos: 1, alias: "Zorro Tenaz", avatar: "zorro", xp: 80, racha: 3, yo: true },
    { pos: 2, alias: "Búho Veloz", avatar: "buho", xp: 40, racha: 1, yo: false },
  ],
};

describe("rivales de práctica de la liga", () => {
  it("completa hasta 20 filas y marca las de práctica", () => {
    const liga = completarLiga(base, "2026-12-23");
    expect(liga.filas).toHaveLength(META_FILAS_LIGA);
    expect(liga.participantesReales).toBe(2);
    expect(liga.rivalesPractica).toBe(18);
    expect(liga.filas.filter((f) => f.practica)).toHaveLength(18);
    expect(liga.filas.filter((f) => !f.practica)).toHaveLength(2);
    expect(liga.filas.every((f, i) => f.pos === i + 1)).toBe(true);
  });

  it("es determinista el mismo día y sube el XP al avanzar la semana", () => {
    const miercoles = completarLiga(base, "2026-12-23");
    const otraVez = completarLiga(base, "2026-12-23");
    const domingo = completarLiga(base, "2026-12-27");
    expect(miercoles.filas.map((f) => f.xp)).toEqual(otraVez.filas.map((f) => f.xp));
    expect(xpRivalPractica(base.inicio, 0, 6)).toBeGreaterThan(xpRivalPractica(base.inicio, 0, 0));
    const xpMiercoles = miercoles.filas.find((f) => f.practica)!.xp;
    const xpDomingo = domingo.filas.find((f) => f.alias === miercoles.filas.find((x) => x.practica)!.alias)!.xp;
    expect(xpDomingo).toBeGreaterThanOrEqual(xpMiercoles);
  });

  it("no añade práctica cuando ya hay 20 usuarios reales", () => {
    const filas = Array.from({ length: 20 }, (_, i) => ({
      pos: i + 1,
      alias: `Real ${i + 1}`,
      avatar: "zorro",
      xp: 100 - i,
      racha: 1,
      yo: i === 0,
    }));
    const liga = completarLiga({ ...base, participantes: 20, filas }, "2026-12-23");
    expect(liga.rivalesPractica).toBe(0);
    expect(liga.filas.every((f) => !f.practica)).toBe(true);
  });
});
