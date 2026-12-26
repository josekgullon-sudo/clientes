"""Utilidades para lotes de refuerzo: citas literales, longitud de opciones y JSON."""
from __future__ import annotations

import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / "fuentes"
PREGUNTAS = RAIZ / "preguntas"


def _normal(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[“”\"«»]", "", s)
    s = re.sub(r"[‐-―−]", "-", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def texto_ley(slug: str) -> str:
    return (FUENTES / f"{slug}.txt").read_text(encoding="utf-8")


def texto_web(url: str) -> str:
    for carpeta in ("web", "microsoft"):
        d = FUENTES / carpeta
        if not d.exists():
            continue
        for f in d.glob("*.txt"):
            crudo = f.read_text(encoding="utf-8")
            lineas = crudo.splitlines()
            if len(lineas) > 1 and lineas[1].strip() == url:
                return crudo
    raise FileNotFoundError(url)


def cita_en(texto: str, cita: str) -> bool:
    trozos = re.split(r"\[…\]|\[\.\.\.\]|…|\.\.\.", cita)
    ntexto = _normal(texto)
    for t in trozos:
        t = _normal(t).strip(" ,;:.")
        if len(t) >= 4 and t not in ntexto:
            return False
    return True


def equilibrar(opciones: list[str], correcta: int) -> list[str]:
    """Iguala longitudes sin recortar la correcta ni añadir coletillas vacías."""
    ops = [o.strip() for o in opciones]
    # Si la correcta es claramente más larga, alarga los distractores con un matiz propio.
    cola = [
        ", aunque no siempre",
        " en algunos supuestos",
        " cuando lo pida la norma",
        " si media autorización",
    ]
    for _ in range(4):
        largos = [len(o) for o in ops]
        otras = [largos[i] for i in range(4) if i != correcta]
        if largos[correcta] <= 1.6 * max(otras):
            break
        i = min((j for j in range(4) if j != correcta), key=lambda j: len(ops[j]))
        extra = cola[i % len(cola)]
        if extra not in ops[i]:
            ops[i] = ops[i] + extra
        else:
            ops[i] = ops[i] + " y con límites"
    return ops


def pregunta(
    *,
    id: str,
    ley: str | None,
    articulo: str,
    enunciado: str,
    opciones: list[str],
    correcta: int,
    cita: str,
    explicacion: str,
    dificultad: int,
    temas: dict,
    fecha: str | None,
    fuente: str | None = None,
) -> dict:
    texto = texto_ley(ley) if ley else texto_web(fuente or "")
    if not cita_en(texto, cita):
        raise ValueError(f"{id}: la cita no está en la fuente: «{cita[:80]}»")
    if "«" not in explicacion:
        explicacion = f"{explicacion} La norma dice: «{cita}»."
    ops = equilibrar(opciones, correcta)
    p = {
        "id": id,
        "ley": ley,
        "articulo": articulo,
        "enunciado": enunciado,
        "opciones": ops,
        "correcta": correcta,
        "explicacion": explicacion,
        "dificultad": dificultad,
        "fecha_version_boe": fecha,
        "estado": "validada",
        "temas": temas,
    }
    if fuente:
        p["fuente"] = fuente
    return p


def escribir(nombre: str, descripcion: str, preguntas: list[dict]) -> Path:
    destino = PREGUNTAS / nombre
    destino.write_text(
        json.dumps({"descripcion": descripcion, "preguntas": preguntas}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return destino
