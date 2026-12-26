"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { EnlaceBoton } from "@/components/boton";
import { enlaceRegistro } from "@/lib/seo/conversion";
import {
  calcularNota,
  formatearNota,
  penalizacionPorOpciones,
  PRESETS_CALCULADORA,
  presetPorId,
  type ClaveCalculadora,
} from "@/lib/seo/calculadora-nota";
import { enviarEventoGa } from "@/lib/analitica/google-analytics";
import { EnlaceCtaGa } from "@/components/enlace-cta-ga";

function limitar(n: number, min: number, max: number) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function CampoNumero({
  id,
  etiqueta,
  valor,
  min,
  max,
  onChange,
}: {
  id: string;
  etiqueta: string;
  valor: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="tarjeta p-4">
      <label htmlFor={id} className="block text-sm font-bold">
        {etiqueta}
      </label>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-filete bg-papel-hundido text-tinta"
          aria-label={`Quitar uno a ${etiqueta}`}
          onClick={() => onChange(limitar(valor - 1, min, max))}
        >
          <Minus aria-hidden size={18} />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={valor}
          onChange={(e) => onChange(limitar(Number(e.target.value), min, max))}
          className="cifras min-h-12 w-full rounded-2xl border-2 border-filete bg-superficie px-3 text-center font-display text-2xl font-black"
        />
        <button
          type="button"
          className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-filete bg-papel-hundido text-tinta"
          aria-label={`Sumar uno a ${etiqueta}`}
          onClick={() => onChange(limitar(valor + 1, min, max))}
        >
          <Plus aria-hidden size={18} />
        </button>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={valor}
        aria-label={etiqueta}
        onChange={(e) => onChange(limitar(Number(e.target.value), min, max))}
        className="mt-3 w-full accent-[var(--pino)]"
      />
    </div>
  );
}

export function CalculadoraNota({ tests, inicial = "aux-age" }: { tests: Record<string, string>; inicial?: ClaveCalculadora }) {
  const [clave, setClave] = useState<ClaveCalculadora>(inicial);
  const preset = presetPorId(clave);
  const [preguntas, setPreguntas] = useState(preset.preguntas);
  const [opciones, setOpciones] = useState(preset.opciones);
  const [penalizacion, setPenalizacion] = useState(preset.penalizacion);
  const [escala, setEscala] = useState(preset.escala);
  const [aciertos, setAciertos] = useState(0);
  const [fallos, setFallos] = useState(0);
  const calculoMedido = useRef(false);

  function aplicarPreset(id: ClaveCalculadora) {
    const p = presetPorId(id);
    setClave(id);
    setPreguntas(p.preguntas);
    setOpciones(p.opciones);
    setPenalizacion(p.penalizacion);
    setEscala(p.escala);
    setAciertos(0);
    setFallos(0);
  }

  const resultado = useMemo(
    () => calcularNota({ preguntas, aciertos, fallos, penalizacion, escala }),
    [preguntas, aciertos, fallos, penalizacion, escala],
  );

  useEffect(() => {
    if (resultado.aciertos === 0 && resultado.fallos === 0) return;
    if (calculoMedido.current) return;
    calculoMedido.current = true;
    enviarEventoGa("calculadora_nota_calculada", { oposicion: preset.oposicion ?? preset.id });
  }, [preset.id, preset.oposicion, resultado.aciertos, resultado.fallos]);

  const testHref = preset.oposicion ? (tests[preset.oposicion] ?? preset.landing ?? "/test") : "/test";
  const registroHref = preset.oposicion ? enlaceRegistro(preset.oposicion) : "/entrar?registro=1";
  const maxAciertos = preguntas;
  const maxFallos = preguntas - resultado.aciertos;

  return (
    <div className="grid gap-6">
      <fieldset>
        <legend className="font-display text-xl font-extrabold">Elige tu oposición</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {PRESETS_CALCULADORA.map((p) => {
            const activa = p.id === clave;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => aplicarPreset(p.id)}
                className={`min-h-14 rounded-2xl border-2 px-3 py-2 text-left text-sm font-bold ${
                  activa ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie text-tinta"
                }`}
              >
                {p.nombre}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-pizarra">{preset.notaAjuste}</p>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <CampoNumero
          id="preguntas"
          etiqueta="Preguntas"
          valor={preguntas}
          min={1}
          max={300}
          onChange={(n) => {
            setPreguntas(n);
            setAciertos((a) => limitar(a, 0, n));
            setFallos((f) => limitar(f, 0, n));
          }}
        />
        <div className="tarjeta p-4">
          <label htmlFor="penalizacion" className="block text-sm font-bold">
            Penalización
          </label>
          <select
            id="penalizacion"
            value={String(penalizacion)}
            onChange={(e) => setPenalizacion(Number(e.target.value))}
            className="mt-3 min-h-12 w-full rounded-2xl border-2 border-filete bg-superficie px-3 font-semibold"
          >
            <option value={String(1 / 3)}>Un tercio (1/3)</option>
            <option value={String(1 / 4)}>Un cuarto (1/4)</option>
            <option value={String(1 / 2)}>Un medio (1/2)</option>
            {![1 / 3, 1 / 4, 1 / 2].some((n) => Math.abs(n - penalizacionPorOpciones(opciones)) < 1e-9) && (
              <option value={String(penalizacionPorOpciones(opciones))}>Según opciones: 1/{Math.max(1, opciones - 1)}</option>
            )}
          </select>
          <label htmlFor="opciones" className="mt-4 block text-sm font-bold">
            Opciones por pregunta
          </label>
          <select
            id="opciones"
            value={opciones}
            onChange={(e) => {
              const n = Number(e.target.value);
              setOpciones(n);
              if (clave === "personalizada") setPenalizacion(penalizacionPorOpciones(n));
            }}
            className="mt-3 min-h-12 w-full rounded-2xl border-2 border-filete bg-superficie px-3 font-semibold"
          >
            <option value={3}>3 opciones</option>
            <option value={4}>4 opciones</option>
            <option value={5}>5 opciones</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3">
        <CampoNumero
          id="aciertos"
          etiqueta="Aciertos"
          valor={resultado.aciertos}
          min={0}
          max={maxAciertos}
          onChange={(n) => {
            setAciertos(n);
            setFallos((f) => limitar(f, 0, preguntas - n));
          }}
        />
        <CampoNumero id="fallos" etiqueta="Fallos" valor={resultado.fallos} min={0} max={maxFallos} onChange={setFallos} />
        <div className="tarjeta flex min-h-16 items-center justify-between px-4">
          <p className="font-bold">En blanco</p>
          <p className="cifras font-display text-2xl font-black">{resultado.blancos}</p>
        </div>
      </div>

      <section aria-live="polite" className="tarjeta overflow-hidden">
        <div className="bg-pino-boton px-5 py-6 text-center text-sobre-pino">
          <p className="text-sm font-bold uppercase tracking-wide text-white/90">Nota sobre 10</p>
          <p className="cifras mt-1 font-display text-5xl font-black">{formatearNota(resultado.nota10)}</p>
          <p className="mt-2 text-sm text-white/90">
            Puntuación {preset.etiquetaEscala}: <span className="cifras font-black">{formatearNota(resultado.puntuacion)}</span>
          </p>
        </div>
        <ul className="divide-y divide-filete">
          <li className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-semibold">Suman los aciertos</span>
            <span className="cifras font-black text-pino">+{formatearNota(resultado.puntosAciertos)}</span>
          </li>
          <li className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-semibold">Restan los fallos</span>
            <span className="cifras font-black text-teja">−{formatearNota(resultado.puntosFallos)}</span>
          </li>
          <li className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-semibold">En blanco</span>
            <span className="cifras font-black">{resultado.blancos}</span>
          </li>
          <li className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-semibold">Respuestas netas</span>
            <span className="cifras font-black">{formatearNota(resultado.netas)}</span>
          </li>
        </ul>
        <div className="border-t border-filete px-4 py-4">
          <h2 className="font-display text-lg font-black">Para llegar a 5, 7 y 8</h2>
          <ul className="mt-3 grid gap-2">
            {resultado.objetivos.map((o) => (
              <li key={o.nota} className="rounded-2xl bg-papel-hundido px-4 py-3 text-sm">
                {o.alcanzado ? (
                  <span>
                    Ya llegas al <strong>{o.nota}</strong> sobre 10.
                  </span>
                ) : o.posible ? (
                  <span>
                    Te faltan <strong className="cifras">{o.aciertosMas}</strong> aciertos más, desde las que dejaste en blanco, para el{" "}
                    {o.nota}.
                  </span>
                ) : (
                  <span>
                    Con los blancos que quedan no llegas al {o.nota}. Si pasas fallos a acierto, cada uno suma 1 + {preset.etiquetaPenalizacion}.
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <EnlaceBoton href={testHref}>
          Practicar test gratis <ArrowRight aria-hidden size={18} />
        </EnlaceBoton>
        <EnlaceCtaGa href={registroHref} variante="secundario" evento="cta_registro_click">
          Crear cuenta y seguir
        </EnlaceCtaGa>
        {preset.landing && (
          <p className="text-center">
            <Link href={preset.landing} className="enlace">
              Ver la landing de {preset.nombre}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
