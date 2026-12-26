import { Cabecera } from "@/components/cabecera";
import { OnboardingForm } from "@/app/app/onboarding/onboarding-form";

/** Maqueta del onboarding, sin sesión, para revisar el alta a 380 px. */
export default function VistaOnboarding() {
  return (
    <>
      <Cabecera inicio="/vista/onboarding" derecha={null} />
      <main className="mx-auto w-full max-w-lectura flex-1 overflow-x-clip px-4 pt-6 pb-16">
        <OnboardingForm hayPreguntas inicial="policia-nacional" desdeQuery />
      </main>
    </>
  );
}
