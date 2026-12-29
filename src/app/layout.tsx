import type { Metadata, Viewport } from "next";
import { Figtree, Nunito, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Analitica } from "@/components/analitica";
import { AvisoCookies } from "@/components/aviso-cookies";
import { CapturaOrigen } from "@/components/captura-origen";
import { RegistrarSW } from "@/components/instalar/registrar-sw";
import { GoogleAds } from "@/components/google-ads";
import { GoogleAnalytics } from "@/components/google-analytics";
import { XAds } from "@/components/x-ads";
import { SITIO, urlAbsoluta } from "@/lib/sitio";
import { tituloSeo } from "@/lib/seo/metadatos";
import "./globals.css";

// Figtree: muy legible y con cifras limpias (el cero sin tachar) para contadores y botones.
const interfaz = Figtree({
  variable: "--fuente-interfaz",
  subsets: ["latin"],
  display: "swap",
});

// Nunito: titulares redondeados y cercanos.
const titulos = Nunito({
  variable: "--fuente-titulos",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

// Source Serif 4: solo para el texto literal de la ley, que así se distingue del resto.
const lectura = Source_Serif_4({
  variable: "--fuente-lectura",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: tituloSeo("Test de oposiciones gratis"),
    template: `%s · ${SITIO.nombre}`,
  },
  description: SITIO.descripcion,
  applicationName: SITIO.nombre,
  openGraph: {
    type: "website",
    siteName: SITIO.nombre,
    locale: "es_ES",
    url: urlAbsoluta("/"),
    title: tituloSeo("Test de oposiciones gratis"),
    description: SITIO.descripcion,
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: "OpoClaras", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/iconos/icono-48.png", sizes: "48x48", type: "image/png" },
      { url: "/iconos/icono-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1513" },
  ],
};

// Aplica el tema guardado antes de pintar para evitar el parpadeo.
const scriptTema = `try{var t=localStorage.getItem("tema");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${interfaz.variable} ${titulos.variable} ${lectura.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "WebSite", name: SITIO.nombre, url: urlAbsoluta("/"), inLanguage: "es" },
                { "@type": "Organization", name: SITIO.nombre, url: urlAbsoluta("/"), logo: urlAbsoluta("/icon.svg") },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <RegistrarSW />
        <CapturaOrigen />
        <GoogleAnalytics />
        <GoogleAds />
        <XAds />
        <Analitica />
        <AvisoCookies />
        <Analytics />
      </body>
    </html>
  );
}
