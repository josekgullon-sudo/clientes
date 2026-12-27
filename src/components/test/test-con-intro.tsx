"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Boton } from "@/components/boton";
import type { PreguntaTest } from "@/lib/test/tipos";
import { evento } from "@/components/evento";
import { partirEnTandas } from "@/lib/seo/seleccion";
import { TestPublico } from "./test-publico";
import type { DatosConversion } from "./tarjeta-conversion";

/** Muestra la presentación (renderizada en el servidor, indexable) hasta que se pulsa Empezar. */
export function TestConIntro({
  preguntas,
  salirA,
  origen,
  siguiente,
  conversion,
  analitica,
  children,
}: {
  preguntas: PreguntaTest[];
  salirA: string;
  origen?: string;
  siguiente?: { href: string; texto: string } | null;
  conversion?: DatosConversion;
  analitica?: { oposicion: string; tema: string };
  children: ReactNode;
}) {
  const [empezado, setEmpezado] = useState(false);
  useEffect(() => {
    document.body.dataset.testActivo = empezado ? "1" : "0";
    return () => {
      delete document.body.dataset.testActivo;
    };
  }, [empezado]);
  const tandas = partirEnTandas(preguntas);
  const textoEmpezar =
    tandas.length > 1
      ? `Empezar test 1 de ${tandas.length} gratis`
      : `Empezar test de ${preguntas.length} preguntas`;
  if (empezado) {
    return (
      <TestPublico
        preguntas={preguntas}
        salirA={salirA}
        origen={origen}
        siguiente={siguiente}
        conversion={conversion}
        analitica={analitica}
      />
    );
  }
  return (
    <>
      {children}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-filete bg-superficie/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
        <div className="mx-auto max-w-lectura px-4 py-3 lg:max-w-md">
          <Boton
            ancho
            onClick={() => {
              evento("demo_start");
              setEmpezado(true);
              window.scrollTo({ top: 0 });
            }}
          >
            {textoEmpezar} <ArrowRight aria-hidden size={20} />
          </Boton>
        </div>
      </div>
    </>
  );
}
