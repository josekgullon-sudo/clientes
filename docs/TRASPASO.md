# Traspaso del proyecto — Oposiciones Claras

Estado a 25-12-2026. Producto: plataforma de test por suscripción para oposiciones españolas, estilo app de juego (mascota Clara). Web en producción: oposicionesclaras.com.

## 1. Dónde está todo

- **Repositorio:** github.com/josekgullon-sudo/clientes
- **Rama de trabajo:** `claude/oposiciones-test-platform-6ga336`. Cada push a esa rama **se despliega solo en producción** (Vercel). No hay rama de pruebas intermedia.
- `main` existe, pero va muy por detrás de la rama de trabajo. No hay PR abierto. Para llevar el trabajo a `main` hay que abrir un PR de la rama a `main` (decisión del dueño).
- Reglas de oro de trabajo: empujar solo a esa rama; si el remoto se movió, `git merge` (nunca rebase ni force-push); no crear PR sin que el dueño lo pida; mensajes de commit con las líneas `Co-Authored-By` y `Claude-Session` que use cada agente.
- Léete `CLAUDE.md` y `AGENTS.md` en la raíz: contienen la guía de diseño, las oposiciones y avisos importantes. **Next.js 16 tiene cambios incompatibles**: consulta `node_modules/next/dist/docs/` antes de escribir código de Next.

## 2. Pila técnica

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind · Supabase (Postgres, auth, RPC) · Stripe (suscripción) · Vercel · Vitest · Playwright (solo scripts de capturas/recorrido).

Variables de entorno (`.env.example`; los valores están en Vercel y en `.env.local`, **nunca en el repo ni en el chat**): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_MENSUAL`, `STRIPE_PRICE_ANUAL`.

## 3. Comandos

```
npm run dev | build | lint | typecheck | test
npm run preguntas:validar     # esquema; debe dar 0 errores
npm run preguntas:duplicados  # debe dar 0
npm run preguntas:citas       # comprueba citas legales contra /fuentes
npm run preguntas:importar    # carga las validadas en la base local
npm run preguntas:sql [-- --solo <oposicion> [--ids pn-t36,pn-t37]]  # SQL de producción
npm run recorrido [-- dark|agente|tramitacion]   # recorre la web con Playwright (380 px)
```
Antes de cada push: `npx tsc --noEmit`, `npx eslint src`, `npx vitest run` y `npx next build` (el build ya cazó un error que el typecheck no vio).

## 4. Producto

Cinco oposiciones en `datos/oposiciones.json`: `aux-age` (Auxiliar AGE), `admin-age` (Administrativo AGE), `agente-aeat` (Agente Hacienda Pública), `tramitacion-procesal` (Justicia C1), `policia-nacional` (Escala Básica). Cada persona elige la suya (`perfil_estudio.oposicion`). Banderas en `src/lib/sitio.ts` (`TRAMITACION_LISTA`, `POLICIA_LISTA`, `CUOTA_GRATIS = 30`).

- **Gratis:** 3 tests al día (30 preguntas). **Premium:** sin límite, simulacros, repaso, etc. (planes en `/suscripcion`).
- **Área privada** (`/app`): Hoy, Camino (zigzag de temas), Liga semanal por XP, Progreso, Perfil; racha, cofre diario, misiones. Clara se viste de policía si la oposición es Policía (`TrajeClaraProvider`, `src/lib/traje.ts`).
- **SEO:** `/test/<slug>` por ley y tema, `/policia` (landing), `sitemap.ts`, JSON-LD, OG image. Hay slugs largos truncados (pendiente: redirecciones).
- **Banco de preguntas:** `/preguntas/*.json` (esquema en `src/lib/preguntas/esquema.ts`), ≈4.186 preguntas. **Las nuevas siempre `estado: "borrador"`; solo se importan las `validada`.** Fuentes legales en `/fuentes` (una por ley) y `fuentes/web/pn-*.txt`.

## 5. Base de datos y producción (importante)

No hay Docker aquí, así que **el dueño ejecuta a mano el SQL en el SQL Editor de Supabase**. Las migraciones están en `supabase/migrations/` y el SQL de datos se genera con `preguntas:sql` a `supabase/produccion/`. Convención: se entrega en bloques ≤85 KB con botón de copiar (páginas Artifact) y se pueden repetir sin riesgo (`on conflict do update`).

Ya aplicado en producción por el dueño: catálogo y preguntas de Policía (19 bloques), `20261025100000_cuota_gratis_30.sql`.
**Pendiente de ejecutar por el dueño:** lote de 60 preguntas de Lengua y Ortografía de Policía (temas 36 y 37), `supabase/produccion/04-lote.sql` (3 bloques; el enlace del Artifact lo tiene el dueño).

Avisos: hay dos migraciones con la misma versión (`20261016180000_modos.sql` y `..._retencion.sql`) sin revisar; las migraciones de CRM las hizo otra persona y no están revisadas.

## 6. Dónde me quedé

Hecho en la última etapa: oposición Policía Nacional completa (≈1.100 preguntas nuevas, landing `/policia`, Clara uniformada), cuota gratis a 30 preguntas, mejoras SEO, títulos de tema acortados (`src/lib/tema.ts`), panel con «Primeros pasos», plan en el onboarding, fecha de examen vigente, mensajes de oficio para Policía.

**Pendiente, por orden de valor:**
1. Validar el resto de preguntas de Policía en `borrador` (temas 28–35, 40, 41 y sueltas `pn-t25-030`, `pn-t01-012`, `pn-t42-027..033`): ≈300; requieren contraste con fuente oficial. Mientras tanto esos temas salen como «Pronto» en `/policia`. Luego regenerar SQL delta con `--ids`.
2. «Momento WOW» tras registrarse: cofre de bienvenida con XP al acabar el primer test (requiere cambiar una RPC en Supabase) y pantalla de celebración del primer test.
3. Revisión visual del **área privada**: nunca se pudo renderizar en local (sin Supabase). Hay que mirarla en producción con capturas móviles (380 px) y de ordenador, con cuenta de Policía y de Auxiliar. La tarjeta «Primeros pasos» y la de «Tu plan» del onboarding no se han visto renderizadas.
4. SEO: dar de alta en Google Search Console y enviar `/sitemap.xml`; redirecciones de slugs truncados; guías de contenido («cómo preparar Policía Nacional 2027»).
5. Corregir 27 avisos de longitud en las preguntas de t4/t27/t28 de Policía.
6. Futuro: Guardia Civil y otras oposiciones; verificar en producción que las preguntas de Policía cargan con una cuenta nueva.

## 7. Preferencias del dueño

Responder en español. Textos de la interfaz en español, frases cortas, segunda persona, **sin mensajes de castigo**. Mobile first (380 px). No decir pronombres de personas. Confirmar antes de acciones difíciles de revertir. No poner secretos en el chat. Parar solo procesos propios (`fuser -k PUERTO/tcp`).
