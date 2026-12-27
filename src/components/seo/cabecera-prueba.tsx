import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Clara } from "@/components/mascota/clara";
import { BotonEmpezarTest } from "@/components/test/test-con-intro";

type Rasgo = { icono: LucideIcon; texto: string };

/** Cabecera de una landing de test. Un solo h1: en móvil el bloque estrecho y en escritorio dos columnas. */
export function CabeceraPrueba({
  antetitulo,
  titulo,
  intro,
  rasgos,
  puedeEmpezar,
  claseBloque,
  claseAntetitulo,
  claseTitulo,
  claseIntro,
  movil,
}: {
  antetitulo: string;
  titulo: string;
  intro: ReactNode;
  rasgos: Rasgo[];
  puedeEmpezar: boolean;
  claseBloque: string;
  claseAntetitulo: string;
  claseTitulo: string;
  claseIntro: string;
  movil: ReactNode;
}) {
  return (
    <div className={`${claseBloque} lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-10`}>
      <div className="min-w-0">
        <p className={claseAntetitulo}>{antetitulo}</p>
        <h1 className={claseTitulo}>{titulo}</h1>
        {intro ? <div className={claseIntro}>{intro}</div> : null}
        <div className="lg:hidden">{movil}</div>
      </div>
      <aside className="tarjeta hidden p-6 text-left lg:block">
        <div className="flex items-center gap-3">
          <Clara pose="senala" className="size-16 shrink-0" />
          <p className="font-display text-xl font-black text-tinta">Prueba este test</p>
        </div>
        <ul className="mt-5 flex flex-col gap-3">
          {rasgos.map(({ icono: Icono, texto }) => (
            <li key={texto} className="flex items-center gap-3 text-base font-semibold text-tinta">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-pino-suave text-pino">
                <Icono aria-hidden size={18} />
              </span>
              {texto}
            </li>
          ))}
        </ul>
        {puedeEmpezar && <BotonEmpezarTest className="mt-6" />}
      </aside>
    </div>
  );
}
