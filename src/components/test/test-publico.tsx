"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EnlaceBoton, Boton } from "@/components/boton";
import { ClaraDice } from "@/components/mascota/bocadillo";
import { TrajeClaraProvider } from "@/components/mascota/clara";
import { sonidos } from "@/lib/ui/sonido";
import { evento } from "@/components/evento";
import {
  CLAVE_DEMO,
  claveTandas,
  esProgresoTandas,
  type DemoGuardada,
  type ProgresoTandas,
} from "@/lib/test/demo-local";
import { calcularResultado, temasAMejorar, type PreguntaTest } from "@/lib/test/tipos";
import { enlaceRegistro, textoSiguienteTanda } from "@/lib/seo/conversion";
import { partirEnTandas, semanaISO, textoIndicadorTanda } from "@/lib/seo/seleccion";
import { trajeDe } from "@/lib/traje";
import { enviarEventoGa } from "@/lib/analitica/google-analytics";
import { ListaCorreccion } from "./lista-correccion";
import { Resumen } from "./resumen";
import { SesionTest } from "./sesion-test";
import { TarjetaConversion, type DatosConversion } from "./tarjeta-conversion";

const PENALIZACION = 1 / 3;

function leerProgreso(origen: string, semana: string): ProgresoTandas | null {
  try {
    const crudo = localStorage.getItem(claveTandas(origen));
    if (!crudo) return null;
    const datos = JSON.parse(crudo) as unknown;
    if (!esProgresoTandas(datos) || datos.origen !== origen || datos.semana !== semana) return null;
    return datos;
  } catch {
    return null;
  }
}

function guardarProgreso(progreso: ProgresoTandas) {
  try {
    localStorage.setItem(claveTandas(progreso.origen), JSON.stringify(progreso));
  } catch {
    /* sin almacenamiento: el resultado se ve igual */
  }
}

function guardarDemo(origen: string, preguntas: PreguntaTest[], respuestas: Map<string, number | null>) {
  const resultado = calcularResultado(preguntas, respuestas, PENALIZACION);
  const guardado: DemoGuardada = {
    v: 1,
    origen,
    fallos: resultado.fallos,
    respuestas: preguntas.map((p) => ({ pregunta_id: p.id, respuesta: respuestas.get(p.id) ?? null })),
  };
  try {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify(guardado));
  } catch {
    /* sin almacenamiento: el resultado se ve igual */
  }
  return resultado;
}

function mapaDe(respuestas: ProgresoTandas["respuestas"]): Map<string, number | null> {
  return new Map(respuestas.map((r) => [r.pregunta_id, r.respuesta]));
}

type PropsTestPublico = {
  preguntas: PreguntaTest[];
  salirA: string;
  origen?: string;
  siguiente?: { href: string; texto: string } | null;
  conversion?: DatosConversion;
  analitica?: { oposicion: string; tema: string };
};

/** Test gratuito sin registro. La corrección se hace en el navegador y los fallos se guardan en el dispositivo. */
export function TestPublico(props: PropsTestPublico) {
  return (
    <TrajeClaraProvider traje={trajeDe(props.analitica?.oposicion)}>
      <TestPublicoInterno {...props} />
    </TrajeClaraProvider>
  );
}

function TestPublicoInterno({
  preguntas,
  salirA,
  origen = "demo",
  siguiente,
  conversion,
  analitica,
}: PropsTestPublico) {
  const tandas = useMemo(() => partirEnTandas(preguntas), [preguntas]);
  const totalTandas = Math.max(1, tandas.length);
  const semana = semanaISO();
  const progresivo = !!conversion && totalTandas > 1;

  const [listo, setListo] = useState(!progresivo);
  const [tanda, setTanda] = useState(0);
  const [fase, setFase] = useState<"test" | "intermedio" | "muro">("test");
  const [ronda, setRonda] = useState(0);
  const [respuestasTanda, setRespuestasTanda] = useState<Map<string, number | null> | null>(null);
  const [acumulado, setAcumulado] = useState<ProgresoTandas | null>(null);
  const muroMedido = useRef(false);

  useEffect(() => {
    document.body.dataset.testActivo = "1";
    return () => {
      delete document.body.dataset.testActivo;
    };
  }, []);

  useEffect(() => {
    if (!progresivo) return;
    const guardado = leerProgreso(origen, semana);
    if (guardado) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- el progreso vive en localStorage, solo en el cliente
      setAcumulado(guardado);
      if (guardado.tandasHechas >= totalTandas) {
        setFase("muro");
        setTanda(totalTandas - 1);
      } else if (guardado.tandasHechas > 0) {
        setFase("intermedio");
        setTanda(guardado.tandasHechas - 1);
      }
    }
    setListo(true);
  }, [origen, progresivo, semana, totalTandas]);

  useEffect(() => {
    if (fase !== "muro" || muroMedido.current) return;
    muroMedido.current = true;
    enviarEventoGa("muro_premium_visto", analitica ? { oposicion: analitica.oposicion, tema: analitica.tema } : undefined);
  }, [analitica, fase]);

  const preguntasTanda = tandas[tanda] ?? preguntas;
  const etiqueta = textoIndicadorTanda(Math.min(tanda + 1, totalTandas), totalTandas);
  const mapaGuardado = acumulado ? mapaDe(acumulado.respuestas) : new Map<string, number | null>();
  const respuestasTandaVista =
    respuestasTanda ??
    new Map(preguntasTanda.filter((p) => mapaGuardado.has(p.id)).map((p) => [p.id, mapaGuardado.get(p.id) ?? null]));

  if (!listo) {
    return (
      <main className="flex flex-1 items-center justify-center bg-papel px-4 py-16">
        <p className="font-semibold text-pizarra">Cargando tu test gratis…</p>
      </main>
    );
  }

  if (fase === "test" && !respuestasTanda) {
    return (
      <SesionTest
        key={`${tanda}-${ronda}`}
        preguntas={preguntasTanda}
        modo="estudio"
        salirA={salirA}
        avisoEn={Math.min(5, preguntasTanda.length)}
        aviso="Al acabar ves la nota de esta tanda."
        etiqueta={progresivo || conversion ? etiqueta : undefined}
        alPrimeraRespuesta={() => {
          if (!analitica) return;
          enviarEventoGa("test_gratis_inicio", {
            oposicion: analitica.oposicion,
            tema: analitica.tema,
            ronda: tanda + 1,
          });
        }}
        alTerminarLocal={(r) => {
          const resultado = calcularResultado(preguntasTanda, r, PENALIZACION);
          const previas = acumulado?.respuestas ?? [];
          const idsPrevios = new Set(previas.map((x) => x.pregunta_id));
          const nuevas = preguntasTanda
            .filter((p) => !idsPrevios.has(p.id))
            .map((p) => ({ pregunta_id: p.id, respuesta: r.get(p.id) ?? null }));
          const respuestas = [...previas.filter((x) => !preguntasTanda.some((p) => p.id === x.pregunta_id)), ...nuevas];
          const hechasPreguntas = preguntas.filter((p) => respuestas.some((x) => x.pregunta_id === p.id));
          const mapa = mapaDe(respuestas);
          const total = calcularResultado(hechasPreguntas, mapa, PENALIZACION);
          const progreso: ProgresoTandas = {
            v: 1,
            origen,
            semana,
            tandasHechas: Math.max(acumulado?.tandasHechas ?? 0, tanda + 1),
            aciertos: total.aciertos,
            fallos: total.fallos,
            blancos: total.enBlanco,
            hechas: hechasPreguntas.length,
            respuestas,
          };
          if (progresivo) guardarProgreso(progreso);
          guardarDemo(origen, hechasPreguntas, mapa);
          evento("demo_end", { fallos: resultado.fallos, aciertos: resultado.aciertos, tanda: tanda + 1 });
          if (analitica) {
            enviarEventoGa("test_gratis_fin", {
              oposicion: analitica.oposicion,
              tema: analitica.tema,
              ronda: tanda + 1,
              aciertos: resultado.aciertos,
            });
          }
          sonidos.fin();
          setAcumulado(progreso);
          setRespuestasTanda(r);
          const ultima = tanda + 1 >= totalTandas;
          setFase(progresivo && !ultima ? "intermedio" : conversion ? "muro" : "intermedio");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const mapaTanda = respuestasTandaVista;
  const resultadoTanda = calcularResultado(preguntasTanda, mapaTanda, PENALIZACION);
  const mapaTotal = acumulado ? mapaDe(acumulado.respuestas) : mapaTanda;
  const preguntasHechas = acumulado
    ? preguntas.filter((p) => acumulado.respuestas.some((r) => r.pregunta_id === p.id))
    : preguntasTanda;
  const resultadoTotal = calcularResultado(preguntasHechas, mapaTotal, PENALIZACION);
  const ultima = tanda + 1 >= totalTandas;
  const nFallos = resultadoTotal.fallos;
  const textoFallos =
    nFallos === 0 ? "Guarda tu resultado" : nFallos === 1 ? "Guarda tu fallo para repasarlo" : `Guarda tus ${nFallos} fallos para repasarlos`;

  if (fase === "intermedio" && progresivo && !ultima) {
    const siguienteTanda = (acumulado?.tandasHechas ?? tanda + 1) + 1;
    return (
      <main className="flex-1 bg-papel">
        <p className="mx-auto max-w-lectura px-4 pt-6 text-center text-sm font-extrabold text-pino lg:max-w-3xl">
          {textoIndicadorTanda(acumulado?.tandasHechas ?? tanda + 1, totalTandas)}
        </p>
        <Resumen
          resultado={resultadoTanda.total ? resultadoTanda : resultadoTotal}
          penalizacion={PENALIZACION}
          temas={temasAMejorar(preguntasTanda, mapaTanda)}
          acciones={
            <>
              <div className="tarjeta p-5">
                <ClaraDice pose="feliz" tamano="size-20">
                  Llevas {resultadoTotal.aciertos} aciertos y {resultadoTotal.fallos}{" "}
                  {resultadoTotal.fallos === 1 ? "fallo" : "fallos"} en {resultadoTotal.total} preguntas. Sigue: aún te
                  queda test gratis.
                </ClaraDice>
                <Boton
                  ancho
                  className="mt-4"
                  onClick={() => {
                    setTanda((acumulado?.tandasHechas ?? tanda + 1));
                    setRespuestasTanda(null);
                    setFase("test");
                    setRonda((n) => n + 1);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  {textoSiguienteTanda(siguienteTanda, totalTandas)}
                </Boton>
                <p className="mt-3 text-center">
                  <a href={enlaceRegistro(conversion?.oposicion)} className="enlace text-sm">
                    Crear cuenta y guardar mis fallos
                  </a>
                </p>
              </div>
            </>
          }
        />
        {mapaTanda.size > 0 && <ListaCorreccion preguntas={preguntasTanda} respuestas={Object.fromEntries(mapaTanda)} />}
      </main>
    );
  }

  const muestraFinal = conversion ? preguntasHechas.length || preguntas.length : preguntasTanda.length;
  const datosCierre = conversion ? { ...conversion, muestra: muestraFinal } : undefined;

  return (
    <main className="flex-1 bg-papel">
      {(progresivo || conversion) && (
        <p className="mx-auto max-w-lectura px-4 pt-6 text-center text-sm font-extrabold text-pino lg:max-w-3xl">
          {ultima || fase === "muro" ? `Has terminado los ${totalTandas} tests gratis` : etiqueta}
        </p>
      )}
      <Resumen
        resultado={progresivo || conversion ? resultadoTotal : resultadoTanda}
        penalizacion={PENALIZACION}
        temas={temasAMejorar(progresivo || conversion ? preguntasHechas : preguntasTanda, progresivo || conversion ? mapaTotal : mapaTanda)}
        acciones={
          <>
            {datosCierre ? (
              <TarjetaConversion fallos={nFallos} datos={datosCierre} fuerte />
            ) : (
              <div className="tarjeta p-5">
                <ClaraDice pose="senala" tamano="size-20">
                  {textoFallos}: crea tu cuenta y te los guardo para mañana.
                </ClaraDice>
                <ul className="mt-1 grid grid-cols-3 gap-2 text-center text-xs font-bold text-pizarra">
                  <li className="rounded-xl bg-naranja-suave px-2 py-2 text-naranja-texto">🔥 Tu racha diaria</li>
                  <li className="rounded-xl bg-cielo-suave px-2 py-2 text-cielo-texto">🔁 Repaso de fallos</li>
                  <li className="rounded-xl bg-pino-suave px-2 py-2 text-pino">🎁 Gratis, sin tarjeta</li>
                </ul>
                <EnlaceBoton href={`/entrar?registro=1&siguiente=${encodeURIComponent("/app")}`} ancho className="mt-4">
                  Crear cuenta gratis
                </EnlaceBoton>
              </div>
            )}
            {siguiente && (
              <EnlaceBoton href={siguiente.href} variante="secundario" ancho>
                Otro test · {siguiente.texto}
              </EnlaceBoton>
            )}
            {!progresivo && (
              <Boton
                variante="texto"
                ancho
                onClick={() => {
                  setRespuestasTanda(null);
                  setFase("test");
                  setRonda((n) => n + 1);
                }}
              >
                Repetir este test
              </Boton>
            )}
          </>
        }
      />
      <ListaCorreccion
        preguntas={progresivo || conversion ? preguntasHechas : preguntasTanda}
        respuestas={Object.fromEntries(progresivo || conversion ? mapaTotal : mapaTanda)}
      />
    </main>
  );
}
