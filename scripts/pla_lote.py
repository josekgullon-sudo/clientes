"""Constructor de lotes PLA/PN: rota la correcta, equilibra longitud y comprueba citas."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib_refuerzo import cita_en, escribir, pregunta, texto_ley, texto_web

FECHA = {
    "constitucion": "2026-05-20",
    "ley-39-2015": "2024-11-07",
    "ley-50-1997": "2025-04-03",
    "ley-7-1985": "2026-10-05",
    "lo-10-1995": "2026-12-21",
    "lecrim": "2026-04-09",
    "lo-2-1986": "2025-12-17",
    "lo-5-2000": "2026-03-05",
    "lo-1-2004": "2022-10-07",
    "rd-137-1993": "2026-12-18",
    "rdleg-6-2015": "2026-12-22",
    "rd-1428-2003": "2026-12-22",
    "ley-17-2015": "2026-10-13",
    "ley-6-2023": "2025-12-20",
    "lo-2-2007": "2026-12-15",
    "ley-5-2010": "2026-06-22",
    "ley-2-2002": "2025-12-18",
    "rd-818-2009": "2025-12-19",
    "rd-2822-1998": "2026-12-09",
    "ley-16-1987": "2026-11-05",
    "lo-6-1984": "2025-12-16",
    "rdleg-8-2004": "2026-02-18",
    "rd-920-2017": "2025-12-19",
    "ley-13-1999": "2025-12-18",
    "ley-13-2003": "2025-12-18",
    "ley-2-2026": "2026-07-28",
    "ley-11-2003": "2025-12-18",
    "ley-50-1999": "2025-12-18",
    "lista-7-2021": "2026-05-06",
    "dl-1-2012": "2026-03-23",
    "ley-14-2007": "2026-05-06",
    "ley-28-2005": "2025-12-18",
    "ley-13-2011": "2026-11-13",
    "ley-19-2007": "2025-12-19",
}


def _ops(correcta: str, malas: list[str], pos: int) -> tuple[list[str], int]:
    ops = list(malas)
    ops.insert(pos, correcta)
    return ops, pos


def item(
    *,
    id: str,
    ley: str | None,
    articulo: str,
    enunciado: str,
    ok: str,
    malas: list[str],
    cita: str,
    expl: str,
    dificultad: int,
    tema: int,
    oposicion: str = "policia-local-andalucia",
    fuente: str | None = None,
    pos: int | None = None,
) -> dict:
    if pos is None:
        pos = sum(ord(c) for c in id) % 4
    opciones, correcta = _ops(ok, malas, pos)
    return pregunta(
        id=id,
        ley=ley,
        articulo=articulo,
        enunciado=enunciado,
        opciones=opciones,
        correcta=correcta,
        cita=cita,
        explicacion=expl,
        dificultad=dificultad,
        temas={oposicion: tema},
        fecha=FECHA.get(ley) if ley else None,
        fuente=fuente,
    )


def volcar(nombre: str, descripcion: str, preguntas: list[dict]) -> None:
    if not 20 <= len(preguntas) <= 30:
        raise SystemExit(f"{nombre}: {len(preguntas)} preguntas (hace falta 20-30)")
    dif = [0, 0, 0]
    pos = [0, 0, 0, 0]
    for p in preguntas:
        texto = texto_ley(p["ley"]) if p.get("ley") else texto_web(p.get("fuente") or "")
        citas = []
        expl = p["explicacion"]
        start = 0
        while True:
            a = expl.find("«", start)
            if a < 0:
                break
            b = expl.find("»", a)
            citas.append(expl[a + 1 : b])
            start = b + 1
        for c in citas:
            if not cita_en(texto, c):
                raise SystemExit(f"{p['id']}: cita ausente: {c[:90]}")
        ops = list(p["opciones"])
        c = p["correcta"]
        for _ in range(6):
            otras = [len(ops[i]) for i in range(4) if i != c]
            if len(ops[c]) <= 1.6 * max(otras):
                break
            j = min((i for i in range(4) if i != c), key=lambda i: len(ops[i]))
            ops[j] = ops[j] + " en ese supuesto"
        p["opciones"] = ops
        otras = [len(ops[i]) for i in range(4) if i != c]
        if len(ops[c]) > 1.6 * max(otras):
            raise SystemExit(f"{p['id']}: correcta demasiado larga")
        dif[p["dificultad"] - 1] += 1
        pos[p["correcta"]] += 1
    n = len(preguntas)
    if n >= 12 and any(c / n > 0.4 for c in pos):
        raise SystemExit(f"{nombre}: correcta concentrada {pos}")
    escribir(nombre, descripcion, preguntas)
    print(f"{nombre}: {n}  dif {dif}  pos {pos}")
