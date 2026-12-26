#!/usr/bin/env python3
"""SQL idempotente del refuerzo: preguntas nuevas y temas reasignados."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
OUT = RAIZ / "supabase" / "produccion"
TOPE = 190_000


def t(v):
    if v is None:
        return "null"
    return "'" + str(v).replace("'", "''") + "'"


def arr(xs):
    return "array[" + ", ".join(t(x) for x in xs) + "]::text[]"


def cargar_actual():
    qs = {}
    for f in (RAIZ / "preguntas").glob("*.json"):
        if f.name == "publicas.json":
            continue
        data = json.loads(f.read_text(encoding="utf-8"))
        for p in data.get("preguntas", []):
            qs[p["id"]] = p
    return qs


def cargar_head():
    qs = {}
    nombres = subprocess.check_output(["git", "ls-tree", "-r", "--name-only", "HEAD", "preguntas"], cwd=RAIZ, text=True)
    for nombre in nombres.splitlines():
        if not nombre.endswith(".json") or nombre.endswith("publicas.json"):
            continue
        raw = subprocess.check_output(["git", "show", f"HEAD:{nombre}"], cwd=RAIZ)
        data = json.loads(raw)
        for p in data.get("preguntas", []):
            qs[p["id"]] = p
    return qs


def lineas_pregunta(p):
    ley = f"(select id from leyes where slug = {t(p['ley'])})" if p.get("ley") else "null"
    return (
        "insert into preguntas (id, ley_id, articulo, enunciado, opciones, correcta, explicacion, dificultad, fecha_version_boe, estado, actualizada_en) values ("
        f"{t(p['id'])}, {ley}, {t(p['articulo'])}, {t(p['enunciado'])}, {arr(p['opciones'])}, "
        f"{p['correcta']}, {t(p['explicacion'])}, {p['dificultad']}, {t(p.get('fecha_version_boe'))}, {t(p['estado'])}, now()) "
        "on conflict (id) do update set ley_id = excluded.ley_id, articulo = excluded.articulo, enunciado = excluded.enunciado, opciones = excluded.opciones, "
        "correcta = excluded.correcta, explicacion = excluded.explicacion, dificultad = excluded.dificultad, fecha_version_boe = excluded.fecha_version_boe, "
        "estado = excluded.estado, actualizada_en = now();"
    )


def lineas_tema(pid, opo, num):
    return (
        "insert into preguntas_oposiciones (pregunta_id, oposicion_id, tema_id) "
        f"select {t(pid)}, o.id, te.id from oposiciones o join temas te on te.oposicion_id = o.id and te.numero = {num} "
        f"where o.slug = {t(opo)} "
        "on conflict (pregunta_id, oposicion_id) do update set tema_id = excluded.tema_id;"
    )


def main():
    actual = cargar_actual()
    previo = cargar_head()
    leyes = json.loads((RAIZ / "datos" / "leyes.json").read_text(encoding="utf-8"))
    nuevas_leyes = [l for l in leyes if l["slug"] not in {x["slug"] for x in json.loads(subprocess.check_output(["git", "show", "HEAD:datos/leyes.json"], cwd=RAIZ))}]

    cuerpo: list[str] = []
    for l in nuevas_leyes:
        cuerpo.append(
            f"insert into leyes (slug, nombre, nombre_corto, fecha_version_boe) values ({t(l['slug'])}, {t(l['nombre'])}, {t(l['nombre_corto'])}, {t(l['fecha_version_boe'])}) "
            "on conflict (slug) do update set nombre = excluded.nombre, nombre_corto = excluded.nombre_corto, fecha_version_boe = excluded.fecha_version_boe;"
        )
    if nuevas_leyes:
        cuerpo.append("")

    nuevas = 0
    reasignadas = 0
    for pid, p in sorted(actual.items()):
        if p.get("estado") != "validada":
            continue
        antes = previo.get(pid)
        es_nueva = antes is None
        temas_antes = (antes or {}).get("temas") or {}
        temas_ahora = p.get("temas") or {}
        temas_cambiados = {k: v for k, v in temas_ahora.items() if temas_antes.get(k) != v}
        if not es_nueva and not temas_cambiados:
            continue
        if es_nueva:
            nuevas += 1
            cuerpo.append(lineas_pregunta(p))
            destinos = temas_ahora
        else:
            reasignadas += 1
            destinos = temas_cambiados
        for opo, num in destinos.items():
            cuerpo.append(lineas_tema(pid, opo, num))
        cuerpo.append("")

    # partir sin cortar una pregunta de sus temas: bloques separados por línea vacía
    bloques: list[list[str]] = []
    actual_b: list[str] = []
    for linea in cuerpo:
        actual_b.append(linea)
        if linea == "":
            bloques.append(actual_b)
            actual_b = []
    if actual_b:
        bloques.append(actual_b)

    partes: list[list[str]] = []
    parte: list[str] = []
    bytes_ = 0
    for bloque in bloques:
        extra = len(("\n".join(bloque) + "\n").encode())
        if parte and bytes_ + extra > TOPE:
            partes.append(parte)
            parte, bytes_ = [], 0
        parte.extend(bloque)
        bytes_ += extra
    if parte:
        partes.append(parte)

    # limpia refuerzos previos de esta serie si se regenera
    for viejo in OUT.glob("09-refuerzo-temas-*.sql"):
        viejo.unlink()

    for i, parte in enumerate(partes, 1):
        nombre = f"09-refuerzo-temas-{i:02d}.sql"
        cab = [
            f"-- Refuerzo de temas: preguntas nuevas y temas reasignados. Parte {i} de {len(partes)}.",
            "-- Se puede ejecutar varias veces: actualiza lo que ya existe.",
            "-- Cada pregunta se inserta antes de asignarla a preguntas_oposiciones.",
            "",
            "BEGIN;",
            "",
        ]
        texto = "\n".join(cab + parte + ["COMMIT;", ""])
        destino = OUT / nombre
        destino.write_text(texto, encoding="utf-8")
        print(f"{destino.name}: {destino.stat().st_size} bytes")

    print(f"nuevas {nuevas}; reasignadas {reasignadas}; archivos {len(partes)}")


if __name__ == "__main__":
    main()
