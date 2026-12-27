import type { MetadataRoute } from "next";
import { urlAbsoluta } from "@/lib/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/app", "/admin/", "/admin$", "/api", "/auth", "/entrar", "/suscripcion", "/demo", "/vista", "/baja"] },
    sitemap: urlAbsoluta("/sitemap.xml"),
  };
}
