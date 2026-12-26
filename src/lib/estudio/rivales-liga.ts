import { AVATARES, type ClaveAvatar } from "@/lib/estudio/perfil";
import { diasEntre, hoyMadrid } from "@/lib/seo/seleccion";

export const META_FILAS_LIGA = 20;

export type FilaLigaBase = {
  pos: number;
  alias: string;
  avatar: string;
  xp: number;
  racha: number;
  yo: boolean;
};

export type FilaLigaVista = FilaLigaBase & { practica: boolean };

export type LigaVista = {
  inicio: string;
  fin: string;
  participantes: number;
  participantesReales: number;
  filas: FilaLigaVista[];
  mi_posicion: number | null;
  mi_posicion_real: number | null;
  rivalesPractica: number;
};

const ALIAS_PRACTICA = [
  "Ritmo suave",
  "Ritmo constante",
  "Ritmo ligero",
  "Ritmo firme",
  "Ritmo medio",
  "Ritmo alto",
  "Referencia alba",
  "Referencia tarde",
  "Referencia noche",
  "Referencia diaria",
  "Referencia corta",
  "Referencia larga",
  "Práctica norte",
  "Práctica sur",
  "Práctica este",
  "Práctica oeste",
  "Práctica centro",
  "Práctica valle",
  "Práctica sierra",
  "Práctica costa",
] as const;

const AVATARES_LISTA = Object.keys(AVATARES) as ClaveAvatar[];

function hash(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Día de la semana en Madrid: 0 lunes … 6 domingo. */
export function diaSemanaLiga(inicio: string, hoy = hoyMadrid()): number {
  return Math.min(6, Math.max(0, diasEntre(inicio, hoy)));
}

export function xpRivalPractica(inicio: string, indice: number, dia: number): number {
  const semilla = hash(`${inicio}:semanal:${indice}`);
  const base = 36 + (semilla % 90);
  const ritmo = 7 + ((semilla >>> 8) % 16);
  return base + ritmo * dia;
}

export function rivalesDePractica(inicio: string, cuantos: number, dia: number): FilaLigaVista[] {
  return Array.from({ length: cuantos }, (_, i) => {
    const semilla = hash(`${inicio}:avatar:${i}`);
    return {
      pos: 0,
      alias: ALIAS_PRACTICA[i % ALIAS_PRACTICA.length],
      avatar: AVATARES_LISTA[semilla % AVATARES_LISTA.length],
      xp: xpRivalPractica(inicio, i, dia),
      racha: 1 + (semilla % 5),
      yo: false,
      practica: true,
    };
  });
}

/** Completa la tabla hasta META_FILAS_LIGA sin tocar los datos reales. */
export function completarLiga(
  liga: {
    inicio: string;
    fin: string;
    participantes: number;
    filas: FilaLigaBase[];
    mi_posicion: number | null;
  },
  hoy = hoyMadrid(),
): LigaVista {
  const reales = liga.filas.map((f) => ({ ...f, practica: false }));
  const faltan = Math.max(0, META_FILAS_LIGA - reales.length);
  const dia = diaSemanaLiga(liga.inicio, hoy);
  const mezcla = [...reales, ...rivalesDePractica(liga.inicio, faltan, dia)].sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (b.racha !== a.racha) return b.racha - a.racha;
    if (a.practica !== b.practica) return a.practica ? 1 : -1;
    return a.alias.localeCompare(b.alias, "es");
  });
  const filas = mezcla.map((f, i) => ({ ...f, pos: i + 1 }));
  const yo = filas.find((f) => f.yo);
  return {
    inicio: liga.inicio,
    fin: liga.fin,
    participantes: filas.length,
    participantesReales: liga.participantes,
    filas,
    mi_posicion: yo?.pos ?? liga.mi_posicion,
    mi_posicion_real: liga.mi_posicion,
    rivalesPractica: faltan,
  };
}
