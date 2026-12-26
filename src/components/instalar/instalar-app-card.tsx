"use client";

import { Check, Monitor, Plus, Share, Smartphone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Boton } from "@/components/boton";

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function esStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function suscribirStandalone(alCambiar: () => void) {
  const media = window.matchMedia("(display-mode: standalone)");
  media.addEventListener("change", alCambiar);
  window.addEventListener("appinstalled", alCambiar);
  return () => {
    media.removeEventListener("change", alCambiar);
    window.removeEventListener("appinstalled", alCambiar);
  };
}

export function InstalarAppCard({ compacta = false }: { compacta?: boolean }) {
  const instalada = useSyncExternalStore(suscribirStandalone, esStandalone, () => false);
  const ios = useSyncExternalStore(
    () => () => {},
    () => /iphone|ipad|ipod/i.test(navigator.userAgent),
    () => false,
  );
  const movil = useSyncExternalStore(
    () => () => {},
    () => /android|iphone|ipad|ipod/i.test(navigator.userAgent),
    () => false,
  );
  const cliente = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [hecho, setHecho] = useState(false);

  useEffect(() => {
    const alPedir = (e: Event) => {
      e.preventDefault();
      setEvento(e as EventoInstalar);
    };
    const alInstalar = () => setHecho(true);
    window.addEventListener("beforeinstallprompt", alPedir);
    window.addEventListener("appinstalled", alInstalar);
    return () => {
      window.removeEventListener("beforeinstallprompt", alPedir);
      window.removeEventListener("appinstalled", alInstalar);
    };
  }, []);

  async function instalar() {
    if (!evento) return;
    await evento.prompt();
    const { outcome } = await evento.userChoice;
    if (outcome === "accepted") setHecho(true);
    setEvento(null);
  }

  if (!cliente) {
    return (
      <div className="tarjeta p-5">
        <p className="font-semibold text-pizarra">Preparando la instalación…</p>
      </div>
    );
  }

  if (instalada || hecho) {
    return (
      <div className="tarjeta flex items-start gap-3 p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
          <Check aria-hidden size={22} strokeWidth={3} />
        </span>
        <div>
          <p className="font-display text-lg font-black">Ya la tienes instalada</p>
          <p className="mt-1 text-pizarra">Ábrela desde el icono de Oposiciones Claras en tu pantalla de inicio.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`tarjeta ${compacta ? "p-4" : "p-5 md:p-6"}`}>
      {evento && (
        <div className="flex flex-col gap-3">
          <p className="font-semibold">Un toque y queda en tu pantalla de inicio. Es gratis.</p>
          <Boton type="button" onClick={instalar} ancho>
            Instalar app
          </Boton>
        </div>
      )}

      {!evento && ios && (
        <ol className="flex flex-col gap-3">
          <li className="flex items-start gap-3 rounded-2xl bg-papel-hundido p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-superficie text-pino">
              <Share aria-hidden size={20} />
            </span>
            <span>
              <span className="block font-black">1. Pulsa Compartir</span>
              <span className="text-sm text-pizarra">Está abajo, en Safari, o arriba en iPad.</span>
            </span>
          </li>
          <li className="flex items-start gap-3 rounded-2xl bg-papel-hundido p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-superficie text-pino">
              <Plus aria-hidden size={20} />
            </span>
            <span>
              <span className="block font-black">2. Pulsa «Añadir a pantalla de inicio»</span>
              <span className="text-sm text-pizarra">Confirma y verás el icono de Clara.</span>
            </span>
          </li>
        </ol>
      )}

      {!evento && !ios && movil && (
        <ol className="flex flex-col gap-3">
          <li className="flex items-start gap-3 rounded-2xl bg-papel-hundido p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-superficie text-pino">
              <Smartphone aria-hidden size={20} />
            </span>
            <span>
              <span className="block font-black">1. Abre el menú del navegador</span>
              <span className="text-sm text-pizarra">En Chrome o Edge, los tres puntos de arriba.</span>
            </span>
          </li>
          <li className="flex items-start gap-3 rounded-2xl bg-papel-hundido p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-superficie text-pino">
              <Plus aria-hidden size={20} />
            </span>
            <span>
              <span className="block font-black">2. Pulsa «Instalar app» o «Añadir a inicio»</span>
              <span className="text-sm text-pizarra">Así entra como app, a pantalla completa.</span>
            </span>
          </li>
        </ol>
      )}

      {!evento && !movil && (
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
            <Monitor aria-hidden size={22} />
          </span>
          <div>
            <p className="font-semibold">En el ordenador, Chrome o Edge pueden ofrecer instalarla.</p>
            <p className="mt-1 text-sm text-pizarra">
              Si no ves el botón, abre{" "}
              <Link href="/instalar" className="enlace">
                oposicionesclaras.com/instalar
              </Link>{" "}
              en el móvil.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
