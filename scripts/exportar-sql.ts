/**
 * Genera SQL listo para pegar en el SQL Editor de Supabase, sin claves:
 * el mismo catálogo y las mismas preguntas `validada` que `preguntas:importar`.
 * Usa slugs y números de tema en vez de ids, así sirve en cualquier proyecto.
 *
 *   npm run preguntas:sql                       # escribe supabase/produccion/02-preguntas.sql
 *   npm run preguntas:sql -- --solo policia-nacional
 *   npm run preguntas:sql -- --solo auxilio-judicial
 *   npm run preguntas:sql -- --solo guardia-civil
 *   npm run preguntas:sql -- --solo policia-local-andalucia
 *   npm run preguntas:sql -- --solo correos
 *       # solo lo que añade esa oposición: catálogo, sus preguntas nuevas (id con prefijo propio) y los temas
 *       # que asigna a preguntas que ya estaban en producción. Escribe 03-<oposición>.sql,
 *       # 05-guardia-civil.sql, 06-policia-local-andalucia.sql o 08-correos-NN.sql.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RAIZ, cargarLeyes, cargarOposiciones, cargarPreguntas, cargarPublicas } from "./lib/cargar";

const iIds = process.argv.indexOf("--ids");
const prefijosIds = iIds >= 0 ? process.argv[iIds + 1].split(",") : null;
const iSolo = process.argv.indexOf("--solo");
const solo = iSolo >= 0 ? process.argv[iSolo + 1] : null;
const t = (v: string | null | undefined) => (v == null ? "null" : `'${v.replaceAll("'", "''")}'`);
const arr = (xs: string[]) => `array[${xs.map(t).join(", ")}]::text[]`;

const out: string[] = [
  "-- Catálogo y preguntas validadas de Oposiciones Claras.",
  "-- Generado con `npm run preguntas:sql`. Se puede ejecutar varias veces: actualiza lo que ya existe.",
  "begin;",
  "",
];

for (const l of cargarLeyes()) {
  out.push(
    `insert into leyes (slug, nombre, nombre_corto, fecha_version_boe) values (${t(l.slug)}, ${t(l.nombre)}, ${t(l.nombre_corto)}, ${t(l.fecha_version_boe)}) ` +
      `on conflict (slug) do update set nombre = excluded.nombre, nombre_corto = excluded.nombre_corto, fecha_version_boe = excluded.fecha_version_boe;`,
  );
}
out.push("");

for (const o of cargarOposiciones()) {
  out.push(
    `insert into oposiciones (slug, nombre, activa, formato_simulacro) values (${t(o.slug)}, ${t(o.nombre)}, ${o.activa}, ${t(JSON.stringify(o.formato_simulacro))}::jsonb) ` +
      `on conflict (slug) do update set nombre = excluded.nombre, activa = excluded.activa, formato_simulacro = excluded.formato_simulacro;`,
  );
  for (const tema of o.temas) {
    out.push(
      `insert into temas (oposicion_id, numero, titulo, bloque) select id, ${tema.numero}, ${t(tema.titulo)}, ${t(tema.bloque)} from oposiciones where slug = ${t(o.slug)} ` +
        `on conflict (oposicion_id, numero) do update set titulo = excluded.titulo, bloque = excluded.bloque;`,
    );
  }
}
out.push("");

const preguntas = cargarPreguntas().filter(
  (p) => (p.estado === "validada" || p.estado === "retirada") && (!solo || solo in p.temas) && (!prefijosIds || prefijosIds.some((x) => p.id.startsWith(x))),
);
// Con --solo, las preguntas que ya estaban en producción (ids sin el prefijo de la oposición) solo reciben su tema.
const esNueva = (id: string) => !solo || (solo === "correos" ? true : id.startsWith("pn-"));
for (const p of preguntas) {
  if (esNueva(p.id)) out.push(
    `insert into preguntas (id, ley_id, articulo, enunciado, opciones, correcta, explicacion, dificultad, fecha_version_boe, estado, actualizada_en) values (` +
      `${t(p.id)}, ${p.ley ? `(select id from leyes where slug = ${t(p.ley)})` : "null"}, ${t(p.articulo)}, ${t(p.enunciado)}, ${arr(p.opciones)}, ` +
      `${p.correcta}, ${t(p.explicacion)}, ${p.dificultad}, ${t(p.fecha_version_boe)}, ${t(p.estado)}, now()) ` +
      `on conflict (id) do update set ley_id = excluded.ley_id, articulo = excluded.articulo, enunciado = excluded.enunciado, opciones = excluded.opciones, ` +
      `correcta = excluded.correcta, explicacion = excluded.explicacion, dificultad = excluded.dificultad, fecha_version_boe = excluded.fecha_version_boe, ` +
      `estado = excluded.estado, actualizada_en = now();`,
  );
  for (const [opo, num] of Object.entries(p.temas)) {
    if (solo && opo !== solo) continue;
    out.push(
      `insert into preguntas_oposiciones (pregunta_id, oposicion_id, tema_id) select ${t(p.id)}, o.id, te.id from oposiciones o join temas te on te.oposicion_id = o.id and te.numero = ${num} where o.slug = ${t(opo)} ` +
        `on conflict (pregunta_id, oposicion_id) do update set tema_id = excluded.tema_id;`,
    );
  }
}
out.push("");

const subidas = new Set(preguntas.filter((p) => p.estado === "validada").map((p) => p.id));
if (!solo) out.push("delete from selecciones_publicas;");
let publicas = 0;
for (const [seleccion, ids] of Object.entries(solo ? {} : cargarPublicas())) {
  ids
    .filter((id) => subidas.has(id))
    .forEach((id, orden) => {
      publicas++;
      out.push(`insert into selecciones_publicas (seleccion, pregunta_id, orden) values (${t(seleccion)}, ${t(id)}, ${orden});`);
    });
}

out.push("", "commit;", "");

const dir = join(RAIZ, "supabase", "produccion");
mkdirSync(dir, { recursive: true });

function partirSql(lineas: string[], tope: number): string[][] {
  const bloques: string[][] = [];
  let actual: string[] = ["begin;", ""];
  let bytes = Buffer.byteLength(actual.join("\n"), "utf8");
  for (const linea of lineas) {
    if (linea === "begin;" || linea === "commit;" || linea === "") continue;
    const extra = Buffer.byteLength(linea + "\n", "utf8");
    if (bytes + extra > tope && actual.length > 2) {
      actual.push("", "commit;", "");
      bloques.push(actual);
      actual = ["begin;", ""];
      bytes = Buffer.byteLength(actual.join("\n"), "utf8");
    }
    actual.push(linea);
    bytes += extra;
  }
  actual.push("", "commit;", "");
  bloques.push(actual);
  return bloques;
}

if (solo === "correos") {
  const cuerpo = out.filter((l) => l !== "begin;" && l !== "commit;");
  const partes = partirSql(cuerpo, 190_000);
  partes.forEach((parte, i) => {
    const n = String(i + 1).padStart(2, "0");
    const destino = join(dir, `08-correos-${n}.sql`);
    const cabecera = [
      `-- Correos: catálogo, temas y preguntas validadas. Parte ${i + 1} de ${partes.length}.`,
      "-- Se puede ejecutar varias veces: actualiza lo que ya existe.",
      "-- Cada pregunta se inserta antes de asignarla a preguntas_oposiciones.",
      "",
    ];
    writeFileSync(destino, [...cabecera, ...parte].join("\n"));
    console.log(`${destino} (${Buffer.byteLength([...cabecera, ...parte].join("\n"), "utf8")} bytes)`);
  });
  console.log(`${subidas.size} preguntas validadas de Correos en ${partes.length} archivos`);
} else {
  const destino = join(
    dir,
    prefijosIds
      ? "04-lote.sql"
      : solo === "guardia-civil"
        ? "05-guardia-civil.sql"
        : solo === "policia-local-andalucia"
          ? "06-policia-local-andalucia.sql"
          : solo
            ? `03-${solo}.sql`
            : "02-preguntas.sql",
  );
  writeFileSync(destino, out.join("\n"));
  console.log(`${subidas.size} preguntas validadas y ${publicas} públicas en ${destino}`);
}
