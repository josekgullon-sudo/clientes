import { hoyMadrid, sumarDias } from "@/lib/seo/seleccion";
import { type SlugLanding } from "@/lib/sitio";

export const MESES_PLAN = [3, 6, 9, 12] as const;
export const HORAS_PLAN = [1, 2, 3, 4] as const;
export const DIAS_PLAN = [5, 6] as const;

export type MesesPlan = (typeof MESES_PLAN)[number];
export type HorasPlan = (typeof HORAS_PLAN)[number];
export type DiasPlan = (typeof DIAS_PLAN)[number];
export type FaseVuelta = 1 | 2 | 3;

export type TemaPlan = {
  numero: number;
  bloque: string;
  titulo: string;
  hrefTest: string | null;
};

export type ConfigPlan = {
  meses: MesesPlan;
  horasDia: HorasPlan;
  diasSemana: DiasPlan;
  fechaInicio: string;
};

export type DiaPlantilla = {
  dia: string;
  corto: string;
  tipo: "tema" | "repaso" | "simulacro" | "descanso";
  etiqueta: string;
  horas: number;
};

export type SemanaPlan = {
  numero: number;
  inicio: string;
  fin: string;
  mesClave: string;
  mesEtiqueta: string;
  fase: FaseVuelta;
  faseNombre: string;
  temas: TemaPlan[];
  objetivo: string;
  simulacro: boolean;
};

export type ResumenPlan = {
  semanas: number;
  horasTotales: number;
  temasPorSemana: number;
  temas: number;
  vueltas: {
    fase: FaseVuelta;
    nombre: string;
    semanas: number;
    horas: number;
    porcentaje: number;
    detalle: string;
  }[];
};

export type PlanEstudio = {
  config: ConfigPlan;
  resumen: ResumenPlan;
  semanas: SemanaPlan[];
  plantilla: DiaPlantilla[];
  meses: { clave: string; etiqueta: string; semanas: SemanaPlan[] }[];
};

export const CONFIG_PLAN_POR_DEFECTO: Omit<ConfigPlan, "fechaInicio"> = {
  meses: 6,
  horasDia: 2,
  diasSemana: 6,
};

const NOMBRE_FASE: Record<FaseVuelta, string> = {
  1: "Vuelta 1",
  2: "Vuelta 2",
  3: "Vuelta 3",
};

const DETALLE_FASE: Record<FaseVuelta, string> = {
  1: "Temas nuevos y un test al acabar cada tema.",
  2: "Repaso activo y repetición de los fallos acumulados.",
  3: "Simulacros cronometrados y repaso fino de artículos clave.",
};

const DIAS_SEMANA = [
  { dia: "Lunes", corto: "L" },
  { dia: "Martes", corto: "M" },
  { dia: "Miércoles", corto: "X" },
  { dia: "Jueves", corto: "J" },
  { dia: "Viernes", corto: "V" },
  { dia: "Sábado", corto: "S" },
  { dia: "Domingo", corto: "D" },
] as const;

export const RUTA_PLAN: Record<SlugLanding, string> = {
  "aux-age": "/plan-estudio/auxiliar-administrativo",
  "admin-age": "/plan-estudio/administrativo-estado",
  "agente-aeat": "/plan-estudio/agente-hacienda",
  "tramitacion-procesal": "/plan-estudio/tramitacion-procesal",
  "auxilio-judicial": "/plan-estudio/auxilio-judicial",
  "policia-nacional": "/plan-estudio/policia-nacional",
  "guardia-civil": "/plan-estudio/guardia-civil",
  "policia-local-andalucia": "/plan-estudio/policia-local-andalucia",
  correos: "/plan-estudio/correos",
};

export const SLUG_PLAN: Record<string, SlugLanding> = {
  "auxiliar-administrativo": "aux-age",
  "administrativo-estado": "admin-age",
  "agente-hacienda": "agente-aeat",
  "tramitacion-procesal": "tramitacion-procesal",
  "auxilio-judicial": "auxilio-judicial",
  "policia-nacional": "policia-nacional",
  "guardia-civil": "guardia-civil",
  "policia-local-andalucia": "policia-local-andalucia",
  correos: "correos",
};

export function rutaPlanDeOposicion(slug: string): string | null {
  return slug in RUTA_PLAN ? RUTA_PLAN[slug as SlugLanding] : null;
}

export function oposicionDePlan(slug: string): SlugLanding | null {
  return SLUG_PLAN[slug] ?? null;
}

export function semanasDeMeses(meses: MesesPlan): number {
  return Math.round((meses * 52) / 12);
}

export function horasSemana(config: Pick<ConfigPlan, "horasDia" | "diasSemana">): number {
  return config.horasDia * config.diasSemana;
}

/** Reparte las semanas en 55 / 30 / 15. La tercera vuelta se queda con el resto. */
export function semanasPorVuelta(total: number): [number, number, number] {
  if (total < 3) return [Math.max(1, total), 0, 0];
  let v1 = Math.max(1, Math.round(total * 0.55));
  let v2 = Math.max(1, Math.round(total * 0.3));
  let v3 = total - v1 - v2;
  if (v3 < 1) {
    v3 = 1;
    if (v1 >= v2 && v1 > 1) v1 -= 1;
    else if (v2 > 1) v2 -= 1;
  }
  const suma = v1 + v2 + v3;
  if (suma !== total) v1 += total - suma;
  return [v1, v2, v3];
}

export function repartirTemas<T>(temas: T[], semanas: number): T[][] {
  if (semanas <= 0) return [];
  const cubos: T[][] = Array.from({ length: semanas }, () => []);
  if (temas.length === 0) return cubos;
  if (temas.length >= semanas) {
    for (let i = 0; i < temas.length; i++) {
      const idx = Math.min(semanas - 1, Math.floor((i * semanas) / temas.length));
      cubos[idx].push(temas[i]);
    }
    return cubos;
  }
  for (let s = 0; s < semanas; s++) {
    const idx = Math.min(temas.length - 1, Math.floor((s * temas.length) / semanas));
    cubos[s].push(temas[idx]);
  }
  return cubos;
}

export function etiquetaHoras(horas: HorasPlan): string {
  return horas === 4 ? "4 h+" : `${horas} h`;
}

export function formatearFechaCorta(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export function formatearMes(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  const texto = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function fechaInicioValida(valor: string | null | undefined, respaldo = hoyMadrid()): string {
  if (!valor || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return respaldo;
  const [y, m, d] = valor.split("-").map(Number);
  const fecha = new Date(Date.UTC(y, m - 1, d));
  if (fecha.getUTCFullYear() !== y || fecha.getUTCMonth() !== m - 1 || fecha.getUTCDate() !== d) return respaldo;
  return valor;
}

export function plantillaSemana(config: Pick<ConfigPlan, "horasDia" | "diasSemana">, fase: FaseVuelta = 1): DiaPlantilla[] {
  const horas = config.horasDia;
  const seis = config.diasSemana === 6;
  const tipos: DiaPlantilla["tipo"][] = seis
    ? ["tema", "tema", "tema", "repaso", "tema", "simulacro", "descanso"]
    : ["tema", "tema", "repaso", "tema", "simulacro", "descanso", "descanso"];

  if (fase !== 1) {
    for (let i = 0; i < tipos.length; i++) {
      if (tipos[i] === "tema") tipos[i] = "repaso";
    }
  }

  const etiqueta: Record<DiaPlantilla["tipo"], string> = {
    tema: "Tema nuevo + test",
    repaso: fase === 3 ? "Repaso fino de artículos" : "Repaso y test de fallos",
    simulacro: "Simulacro cronometrado",
    descanso: "Descanso",
  };

  return DIAS_SEMANA.map((d, i) => ({
    dia: d.dia,
    corto: d.corto,
    tipo: tipos[i],
    etiqueta: etiqueta[tipos[i]],
    horas: tipos[i] === "descanso" ? 0 : horas,
  }));
}

function objetivoSemana(fase: FaseVuelta, temas: TemaPlan[], simulacro: boolean): string {
  const n = temas.length;
  const lista = n === 1 ? "1 tema" : `${n} temas`;
  if (fase === 1) {
    return `Estudia ${lista} y haz el test al acabar cada uno.`;
  }
  if (fase === 2) {
    return simulacro
      ? `Repasa ${lista}, repite tus fallos y cierra con un simulacro.`
      : `Repasa ${lista} y repite los fallos acumulados.`;
  }
  return `Simulacro completo y repaso fino de ${lista}.`;
}

function faseDeSemana(indice: number, cortes: [number, number, number]): FaseVuelta {
  if (indice < cortes[0]) return 1;
  if (indice < cortes[0] + cortes[1]) return 2;
  return 3;
}

export function generarPlanEstudio(temas: TemaPlan[], config: ConfigPlan): PlanEstudio {
  const fechaInicio = fechaInicioValida(config.fechaInicio);
  const semanasTotal = semanasDeMeses(config.meses);
  const cortes = semanasPorVuelta(semanasTotal);
  const horasTotales = semanasTotal * horasSemana(config);
  const porVuelta = [
    repartirTemas(temas, cortes[0]),
    repartirTemas(temas, cortes[1]),
    repartirTemas(temas, cortes[2]),
  ];
  const indiceVuelta = [0, 0, 0];

  const semanas: SemanaPlan[] = [];
  for (let i = 0; i < semanasTotal; i++) {
    const fase = faseDeSemana(i, cortes);
    const temasSemana = porVuelta[fase - 1][indiceVuelta[fase - 1]] ?? [];
    indiceVuelta[fase - 1] += 1;
    const inicio = sumarDias(fechaInicio, i * 7);
    const fin = sumarDias(inicio, 6);
    const simulacro = fase === 3 || (fase === 2 && (i - cortes[0]) % 2 === 1);
    semanas.push({
      numero: i + 1,
      inicio,
      fin,
      mesClave: inicio.slice(0, 7),
      mesEtiqueta: formatearMes(inicio),
      fase,
      faseNombre: NOMBRE_FASE[fase],
      temas: temasSemana,
      objetivo: objetivoSemana(fase, temasSemana, simulacro),
      simulacro,
    });
  }

  const mesesMap = new Map<string, { clave: string; etiqueta: string; semanas: SemanaPlan[] }>();
  for (const semana of semanas) {
    const actual = mesesMap.get(semana.mesClave);
    if (actual) actual.semanas.push(semana);
    else mesesMap.set(semana.mesClave, { clave: semana.mesClave, etiqueta: semana.mesEtiqueta, semanas: [semana] });
  }

  const horasPorVuelta = cortes.map((n) => n * horasSemana(config));
  const resumen: ResumenPlan = {
    semanas: semanasTotal,
    horasTotales,
    temasPorSemana: cortes[0] > 0 ? Math.round((temas.length / cortes[0]) * 10) / 10 : temas.length,
    temas: temas.length,
    vueltas: ([1, 2, 3] as FaseVuelta[]).map((fase, i) => ({
      fase,
      nombre: NOMBRE_FASE[fase],
      semanas: cortes[i],
      horas: horasPorVuelta[i],
      porcentaje: Math.round((cortes[i] / semanasTotal) * 100),
      detalle: DETALLE_FASE[fase],
    })),
  };

  return {
    config: { ...config, fechaInicio },
    resumen,
    semanas,
    plantilla: plantillaSemana(config, 1),
    meses: [...mesesMap.values()],
  };
}
