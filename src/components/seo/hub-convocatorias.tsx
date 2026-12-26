"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Gavel,
  Landmark,
  Receipt,
  Scale,
  Shield,
  TreePine,
  Waves,
  Mail,
  type LucideIcon,
} from "lucide-react";
import type { AmbitoConvocatoria, FichaConvocatoria, GrupoFiltro } from "@/lib/seo/convocatorias";

const ICONO: Record<string, { icono: LucideIcon; caja: string }> = {
  "aux-age": { icono: FileText, caja: "bg-pino-suave text-pino" },
  "admin-age": { icono: Landmark, caja: "bg-cielo-suave text-cielo-texto" },
  "agente-aeat": { icono: Receipt, caja: "bg-oro-suave text-oro-texto" },
  "tramitacion-procesal": { icono: Scale, caja: "bg-naranja-suave text-naranja-texto" },
  "auxilio-judicial": { icono: Gavel, caja: "bg-morado-suave text-morado-texto" },
  "policia-nacional": { icono: Shield, caja: "bg-[#10234a] text-[#facc15]" },
  "guardia-civil": { icono: TreePine, caja: "bg-[#1a2e14] text-[#facc15]" },
  "policia-local-andalucia": { icono: Waves, caja: "bg-[#0C4C86] text-white" },
  correos: { icono: Mail, caja: "bg-[#003a70] text-[#ffd100]" },
};

const GRUPOS: { id: "todas" | GrupoFiltro; texto: string }[] = [
  { id: "todas", texto: "Todos los grupos" },
  { id: "C1", texto: "Grupo C1" },
  { id: "C2", texto: "Grupo C2" },
  { id: "Escala Básica", texto: "Escala Básica" },
  { id: "Laboral", texto: "Personal laboral" },
];

const AMBITOS: { id: "todas" | AmbitoConvocatoria; texto: string }[] = [
  { id: "todas", texto: "Todos los ámbitos" },
  { id: "Estado", texto: "Estado" },
  { id: "Justicia", texto: "Justicia" },
  { id: "Fuerzas y Cuerpos", texto: "Fuerzas y Cuerpos" },
  { id: "Sociedad estatal", texto: "Sociedad estatal" },
];

export function HubConvocatorias({ fichas }: { fichas: FichaConvocatoria[] }) {
  const [grupo, setGrupo] = useState<(typeof GRUPOS)[number]["id"]>("todas");
  const [ambito, setAmbito] = useState<(typeof AMBITOS)[number]["id"]>("todas");

  const visibles = useMemo(
    () =>
      fichas.filter((f) => (grupo === "todas" || f.grupoFiltro === grupo) && (ambito === "todas" || f.ambito === ambito)),
    [ambito, fichas, grupo],
  );

  return (
    <div>
      <div className="grid gap-4">
        <fieldset>
          <legend className="text-sm font-extrabold text-tinta">Filtra por grupo</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {GRUPOS.map((g) => {
              const activa = grupo === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGrupo(g.id)}
                  className={`min-h-11 rounded-full border-2 px-4 text-sm font-bold ${
                    activa ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie text-tinta"
                  }`}
                >
                  {g.texto}
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-extrabold text-tinta">Filtra por ámbito</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {AMBITOS.map((a) => {
              const activa = ambito === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAmbito(a.id)}
                  className={`min-h-11 rounded-full border-2 px-4 text-sm font-bold ${
                    activa ? "border-pino bg-pino-suave text-pino" : "border-filete bg-superficie text-tinta"
                  }`}
                >
                  {a.texto}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <p className="mt-4 text-sm font-semibold text-tinta" aria-live="polite">
        {visibles.length === 1 ? "1 oposición" : `${visibles.length} oposiciones`}
      </p>

      {visibles.length === 0 ? (
        <p className="tarjeta mt-4 p-5 text-tinta">No hay oposiciones con esos filtros. Prueba otro grupo o ámbito.</p>
      ) : (
        <>
          <ul className="mt-4 grid gap-3 md:hidden">
            {visibles.map((f) => {
              const estilo = ICONO[f.oposicion];
              const Icono = estilo.icono;
              return (
                <li key={f.ruta} className="tarjeta p-4">
                  <div className="flex items-start gap-3">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${estilo.caja}`}>
                      <Icono aria-hidden size={22} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg font-black text-tinta">{f.nombreCorto}</p>
                      <p className="mt-1 text-sm text-tinta">
                        {f.grupo} · {f.ambito}
                      </p>
                    </div>
                  </div>
                  <dl className="mt-4 grid gap-2 text-sm">
                    <div>
                      <dt className="font-bold text-tinta">Plazas</dt>
                      <dd className="text-tinta">{f.plazasCorto}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-tinta">BOE o norma vigente</dt>
                      <dd className="text-tinta">{f.boeCorto}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-tinta">Ventana habitual</dt>
                      <dd className="text-tinta">{f.ventanaHabitual}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-tinta">Cómo funciona el corte</dt>
                      <dd className="text-tinta">{f.comoCorteCorto}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link href={f.ruta} className="inline-flex min-h-11 items-center font-bold text-pino">
                      Ver convocatoria <ArrowRight aria-hidden size={16} className="ml-1" />
                    </Link>
                    <Link href={f.landing} className="inline-flex min-h-11 items-center font-semibold text-tinta">
                      Test de {f.nombreCorto}
                    </Link>
                    <Link href={f.plan} className="inline-flex min-h-11 items-center font-semibold text-tinta">
                      Plan de estudio
                    </Link>
                    <Link href={`/calculadora-nota?oposicion=${f.slug}`} className="inline-flex min-h-11 items-center font-semibold text-tinta">
                      Calculadora de nota
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="tarjeta mt-4 hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[52rem] text-left text-sm">
                <caption className="sr-only">Comparativa de convocatorias de las oposiciones</caption>
                <thead className="bg-papel-hundido text-tinta">
                  <tr>
                    <th className="px-4 py-3 font-bold">Oposición</th>
                    <th className="px-4 py-3 font-bold">Plazas</th>
                    <th className="px-4 py-3 font-bold">BOE vigente</th>
                    <th className="px-4 py-3 font-bold">Ventana habitual</th>
                    <th className="px-4 py-3 font-bold">Corte</th>
                    <th className="px-4 py-3 font-bold">Enlaces</th>
                  </tr>
                </thead>
                <tbody>
                  {visibles.map((f) => (
                    <tr key={f.ruta} className="border-t border-filete align-top">
                      <td className="px-4 py-3 font-semibold text-tinta">{f.nombreCorto}</td>
                      <td className="px-4 py-3 text-tinta">{f.plazasCorto}</td>
                      <td className="px-4 py-3 text-tinta">{f.boeCorto}</td>
                      <td className="px-4 py-3 text-tinta">{f.ventanaHabitual}</td>
                      <td className="px-4 py-3 text-tinta">{f.comoCorteCorto}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          <Link href={f.ruta} className="font-bold text-pino hover:underline">
                            Ficha
                          </Link>
                          <Link href={f.landing} className="text-tinta hover:underline">
                            Test
                          </Link>
                          <Link href={f.plan} className="text-tinta hover:underline">
                            Plan
                          </Link>
                          <Link href={`/calculadora-nota?oposicion=${f.slug}`} className="text-tinta hover:underline">
                            Calculadora
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
