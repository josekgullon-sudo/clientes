import "server-only";
import { PRECIOS } from "@/lib/sitio";
import { planDePrecio, stripe } from "@/lib/stripe";

export type CompraGa = {
  transaction_id: string;
  value: number;
  currency: string;
  item_id: string;
  item_name: string;
};

/** Lee la sesión de Stripe y devuelve datos de compra sin correo ni nombre. */
export async function compraDesdeSesion(sessionId: string, usuarioId: string): Promise<CompraGa | null> {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  if (!process.env.STRIPE_SECRET_KEY) return null;
  try {
    const sesion = await stripe().checkout.sessions.retrieve(sessionId, { expand: ["line_items"] });
    const dueno = sesion.client_reference_id === usuarioId || sesion.metadata?.usuario_id === usuarioId;
    if (!dueno) return null;
    if (sesion.status !== "complete") return null;
    const precio = sesion.line_items?.data[0]?.price?.id;
    const plan = planDePrecio(precio) ?? (sesion.amount_total === Math.round(PRECIOS.anual * 100) ? "anual" : "mensual");
    return {
      transaction_id: sesion.id,
      value: (sesion.amount_total ?? 0) / 100,
      currency: (sesion.currency ?? "eur").toUpperCase(),
      item_id: plan,
      item_name: plan === "anual" ? "Premium anual" : "Premium mensual",
    };
  } catch {
    return null;
  }
}
