"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Clock,
  Flag,
  Printer,
  Repeat,
  Target,
  Timer,
} from "lucide-react";
import { Boton } from "@/components/boton";
import { enlaceRegistro, textoPremium } from "@/lib/seo/conversion";
import {
  CONFIG_PLAN_POR_DEFECTO,
  DIAS_PLAN,
  HORAS_PLAN,
  MESES_PLAN,
  etiquetaHoras,
  fechaInicioValida,
  formatearFechaCorta,
  generarPlanEstudio,
  plantillaSemana,
  type DiasPlan,
  type FaseVuelta,
  type HorasPlan,
  type MesesPlan,
  type TemaPlan,
} from "@/lib/seo/plan-estudio";
import { tituloCorto } from "@/lib/tema";
import { enviarEventoGa } from "@/lib/analitica/google-analytics";

const ICONO_VUELTA = { 1: BookOpen, 2: Repeat, 3: Flag } as const;

const COLOR_FASE: Record<FaseVuelta, string> = {
  1: "bg-pino-suave text-pino",
  2: "bg-cielo-suave text-cielo-texto",
  3: "bg-naranja-suave text-naranja-texto",
};

function OpcionGrupo<T extends string | number>({
  leyenda,
  valor,
  opciones,
  onChange,
}: {
  leyenda: string;
  valor: T;
  opciones: { valor: T; etiqueta: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-bold">{leyenda}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {opciones.map((o) => {
          const activo = o.valor === valor;
          return (
            <button
              key={String(o.valor)}
              type="button"
              aria-pressed={activo}
              onClick={() => onChange(o.valor)}
              className={`min-h-11 rounded-2xl border-2 px-3 text-sm font-extrabold ${
                activo ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie text-tinta hover:border-pino/50"
              }`}
            >
              {o.etiqueta}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PlanificadorEstudio({
  oposicion,
  nombre,
  temas,
  fechaHoy,
}: {
  oposicion: string;
  nombre: string;
  temas: TemaPlan[];
  fechaHoy: string;
}) {
  const [meses, setMeses] = useState<MesesPlan>(CONFIG_PLAN_POR_DEFECTO.meses);
  const [horasDia, setHorasDia] = useState<HorasPlan>(CONFIG_PLAN_POR_DEFECTO.horasDia);
  const [diasSemana, setDiasSemana] = useState<DiasPlan>(CONFIG_PLAN_POR_DEFECTO.diasSemana);
  const [fechaInicio, setFechaInicio] = useState(fechaHoy);
  const [mesAbierto, setMesAbierto] = useState<string | null>(null);
  const [fasePlantilla, setFasePlantilla] = useState<FaseVuelta>(1);
  const planInicial = useRef(true);

  const plan = useMemo(
    () =>
      generarPlanEstudio(temas, {
        meses,
        horasDia,
        diasSemana,
        fechaInicio: fechaInicioValida(fechaInicio, fechaHoy),
      }),
    [temas, meses, horasDia, diasSemana, fechaInicio, fechaHoy],
  );

  useEffect(() => {
    if (planInicial.current) {
      planInicial.current = false;
      return;
    }
    enviarEventoGa("plan_estudio_generado", { oposicion });
  }, [diasSemana, fechaInicio, horasDia, meses, oposicion]);

  const plantilla = plantillaSemana({ horasDia, diasSemana }, fasePlantilla);
  const mesVisible = mesAbierto && plan.meses.some((m) => m.clave === mesAbierto) ? mesAbierto : plan.meses[0]?.clave;
  const registro = enlaceRegistro(oposicion);

  return (
    <div className="plan-estudio flex flex-col gap-8">
      <section aria-labelledby="configura" className="tarjeta p-4 md:p-6">
        <p className="antetitulo">En dos clics</p>
        <h2 id="configura" className="mt-1 font-display text-2xl font-extrabold">
          Arma tu calendario de {nombre}
        </h2>
        <p className="mt-2 text-pizarra">Elige plazo, horas y días. El planning se actualiza al momento.</p>
        <div className="mt-5 grid gap-5">
          <OpcionGrupo
            leyenda="Plazo hasta el examen"
            valor={meses}
            onChange={setMeses}
            opciones={MESES_PLAN.map((m) => ({ valor: m, etiqueta: `${m} meses` }))}
          />
          <OpcionGrupo
            leyenda="Horas de estudio al día"
            valor={horasDia}
            onChange={setHorasDia}
            opciones={HORAS_PLAN.map((h) => ({ valor: h, etiqueta: etiquetaHoras(h) }))}
          />
          <OpcionGrupo
            leyenda="Días de estudio por semana"
            valor={diasSemana}
            onChange={setDiasSemana}
            opciones={DIAS_PLAN.map((d) => ({ valor: d, etiqueta: `${d} días` }))}
          />
          <div>
            <label htmlFor="fecha-inicio" className="block text-sm font-bold">
              Fecha de inicio
            </label>
            <input
              id="fecha-inicio"
              type="date"
              value={fechaInicioValida(fechaInicio, fechaHoy)}
              onChange={(e) => setFechaInicio(e.target.value)}
              className="mt-2 min-h-12 w-full max-w-xs rounded-2xl border-2 border-filete bg-superficie px-3 font-semibold text-tinta"
            />
            <p className="mt-2 text-sm text-pizarra">Por defecto es hoy. El domingo queda de descanso si estudias 6 días.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="resumen">
        <h2 id="resumen" className="font-display text-2xl font-extrabold">
          Tu resumen
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {[
            { i: CalendarDays, n: String(plan.resumen.semanas), l: "semanas totales" },
            { i: Clock, n: String(plan.resumen.horasTotales), l: "horas estimadas" },
            { i: Target, n: String(plan.resumen.temasPorSemana).replace(".", ","), l: "temas por semana" },
            { i: Timer, n: String(plan.resumen.temas), l: "temas del programa" },
          ].map((c) => (
            <li key={c.l} className="tarjeta flex flex-col items-center p-4 text-center">
              <c.i aria-hidden size={22} className="text-pino" />
              <p className="cifras mt-1 font-display text-3xl font-black">{c.n}</p>
              <p className="text-sm font-semibold text-pizarra">{c.l}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {plan.resumen.vueltas.map((v) => {
            const Icono = ICONO_VUELTA[v.fase];
            return (
              <li key={v.fase} className="tarjeta p-4">
                <span className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-extrabold ${COLOR_FASE[v.fase]}`}>
                  <Icono aria-hidden size={14} /> {v.nombre} · {v.porcentaje} %
                </span>
                <p className="cifras mt-3 font-display text-2xl font-black">
                  {v.semanas} sem. · {v.horas} h
                </p>
                <p className="mt-1 text-sm text-pizarra">{v.detalle}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="semana-tipo" className="tarjeta p-4 md:p-6">
        <h2 id="semana-tipo" className="font-display text-2xl font-extrabold">
          Semana tipo
        </h2>
        <p className="mt-2 text-pizarra">Así repartes las horas de lunes a domingo, según la vuelta.</p>
        <div className="no-imprimir mt-3 flex flex-wrap gap-2">
          {([1, 2, 3] as FaseVuelta[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={fasePlantilla === f}
              onClick={() => setFasePlantilla(f)}
              className={`min-h-11 rounded-2xl border-2 px-3 text-sm font-extrabold ${
                fasePlantilla === f ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie"
              }`}
            >
              Vuelta {f}
            </button>
          ))}
        </div>
        <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {plantilla.map((d) => (
            <li
              key={d.dia}
              className={`rounded-2xl border-2 px-3 py-3 ${
                d.tipo === "descanso" ? "border-filete bg-papel-hundido" : "border-filete bg-superficie"
              }`}
            >
              <p className="text-xs font-extrabold tracking-wide text-pizarra uppercase">{d.dia}</p>
              <p className="mt-1 text-sm font-bold leading-snug">{d.etiqueta}</p>
              <p className={`cifras mt-1 text-sm font-semibold ${d.horas > 0 ? "text-pino" : "text-tinta"}`}>
                {d.horas > 0 ? `${d.horas} h` : "Libre"}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="calendario">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="calendario" className="font-display text-2xl font-extrabold">
              Calendario semana a semana
            </h2>
            <p className="mt-2 text-pizarra">Cada semana trae los temas reales de {nombre} y el test, si está publicado.</p>
          </div>
          <Boton
            type="button"
            variante="secundario"
            tamano="md"
            className="no-imprimir"
            onClick={() => {
              enviarEventoGa("plan_estudio_generado", { oposicion });
              window.print();
            }}
          >
            <Printer aria-hidden size={18} /> Imprimir o guardar en PDF
          </Boton>
        </div>

        <div className="no-imprimir mt-4 flex gap-2 overflow-x-auto pb-1">
          {plan.meses.map((m) => (
            <button
              key={m.clave}
              type="button"
              aria-pressed={mesVisible === m.clave}
              onClick={() => setMesAbierto(m.clave)}
              className={`min-h-11 shrink-0 rounded-2xl border-2 px-3 text-sm font-extrabold ${
                mesVisible === m.clave ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie"
              }`}
            >
              {m.etiqueta}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-6">
          {plan.meses.map((m) => (
            <div key={m.clave} className={mesVisible === m.clave ? "block" : "hidden print:block"}>
              <h3 className="font-display text-xl font-black">{m.etiqueta}</h3>
              <ol className="mt-3 flex flex-col gap-3">
                {m.semanas.map((s) => (
                  <li key={s.numero} className="tarjeta p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="cifras rounded-full bg-papel-hundido px-2.5 py-1 text-xs font-extrabold">Semana {s.numero}</span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${COLOR_FASE[s.fase]}`}>{s.faseNombre}</span>
                      {s.simulacro && (
                        <span className="rounded-full bg-oro-suave px-2.5 py-1 text-xs font-extrabold text-oro-texto">Simulacro</span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-pizarra">
                      {formatearFechaCorta(s.inicio)} – {formatearFechaCorta(s.fin)}
                    </p>
                    <p className="mt-2 font-semibold">{s.objetivo}</p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {s.temas.map((t) => (
                        <li key={`${s.numero}-${t.numero}`} className="rounded-2xl border border-filete bg-papel px-3 py-2">
                          <p className="text-sm font-bold">
                            Tema {t.numero}. {tituloCorto(t.titulo, 88)}
                          </p>
                          {t.hrefTest ? (
                            <Link href={t.hrefTest} className="enlace mt-1 inline-flex min-h-11 items-center text-sm">
                              Hacer el test del tema {t.numero}
                            </Link>
                          ) : (
                            <p className="mt-1 text-sm text-pizarra">Este tema aún no tiene test público.</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="no-imprimir rounded-[2rem] bg-pino-boton px-5 py-8 text-center text-sobre-pino">
        <h2 className="font-display text-2xl font-black md:text-3xl">
          Sigue este plan con tu cuenta gratis y deja que repitamos tus fallos automáticamente
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-white">Sin tarjeta. Empiezas con {nombre} ya elegida.</p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <Link
            href={registro}
            onClick={() => enviarEventoGa("cta_registro_click")}
            className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-white px-6 font-extrabold tracking-wide text-[#052e16] uppercase shadow-[0_4px_0_rgb(0_0_0/0.18)] hover:bg-[#f8faf8]"
          >
            Crear cuenta gratis
          </Link>
          <Link
            href="/suscripcion"
            onClick={() => enviarEventoGa("cta_premium_click")}
            className="font-bold text-white underline decoration-white/50 underline-offset-4"
          >
            {textoPremium()}
          </Link>
        </div>
      </section>
    </div>
  );
}
