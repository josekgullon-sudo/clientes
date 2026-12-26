#!/usr/bin/env python3
"""Genera el banco validado de Correos y asigna preguntas reutilizables.

Las citas «entre comillas» se comprueban contra /fuentes. Las opciones se
equilibran para que la correcta no se adivine por longitud.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PREGUNTAS = RAIZ / "preguntas"
FUENTES = RAIZ / "fuentes"

URL_CUEST = "https://cswetwebcorsta01.blob.core.windows.net/uploads/2023/05/Cuestionario-REP_B_07052023.pdf"
URL_BASES = "https://www.correos.com/wp-content/uploads/2022/10/Publicacion-Primer-Desarrollo-Bases-Ingreso-141022.pdf"
URL_GRUPO = "https://www.correos.com/grupo-correos/"
URL_CARTA = "https://www.correos.es/es/es/particulares/enviar/envios-nacionales/burofax-cartas/carta/carta-ordinaria"
URL_CITYPAQ = "https://www.correos.es/es/es/particulares/recibir/nuestros-puntos-de-entrega-y-recogida/citypaq"
URL_ENVIOS = "https://www.correos.es/es/es/particulares/enviar/envios-nacionales"
URL_BUROFAX = "https://www.correos.es/es/es/particulares/enviar/envios-nacionales/burofax-cartas/burofax"
URL_ECOM = "https://www.correos.es/es/es/empresas/ecommerce"
URL_RECIBIR = "https://www.correos.es/es/es/particulares/recibir"
URL_PRESTA = "https://www.correos.es/es/es/empresas/ecommerce/agiliza-la-gestion-de-tus-pedidos/prestashop"
URL_ATENEA = "https://www.correos.es/es/es/actualidad/2024/gestiona-grandes-volumenes-de-envio-de-una-forma-mas-comoda-con-"
URL_PDA = "https://www.correos.com/sala-prensa/correos-pone-en-funcionamiento-cerca-de-22-000-dispositivos-portatiles-con-mejoras-en-prestaciones-para-su-plantilla-de-reparto/"
URL_CNMC = "https://www.cnmc.es/ambitos-de-actuacion/postal"
URL_PART = "https://www.correos.es/es/es/particulares"

FECHAS = {
    "ley-43-2010": "2025-12-19",
    "rd-437-2024": "2025-12-20",
    "ley-10-2010": "2026-11-26",
    "lo-3-2018": "2025-12-28",
    "ley-19-2013": "2026-01-02",
    "ley-31-1995": "2026-11-06",
    "lo-3-2007": "2024-08-22",
    "reg-ue-952-2013": "2013-10-10",
    "ley-40-2015": "2024-08-22",
    "lo-3-2007": "2024-08-22",
    "rd-39-1997": "2026-10-15",
    "ley-19-2013": "2026-01-02",
}


def normal(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[“”\"«»]", "", s)
    s = re.sub(r"[‐-―−]", "-", s)
    return re.sub(r"\s+", " ", s).strip()


TEXTOS: dict[str, str] = {}


def cargar_textos() -> None:
    for p in FUENTES.glob("*.txt"):
        TEXTOS[p.stem] = normal(p.read_text(encoding="utf-8"))
    web = FUENTES / "web"
    for p in web.glob("*.txt"):
        crudo = p.read_text(encoding="utf-8")
        url = crudo.split("\n")[1].strip()
        TEXTOS[url] = normal(crudo)


def cita_ok(clave: str, cita: str) -> bool:
    texto = TEXTOS.get(clave)
    if not texto:
        return False
    trozos = re.split(r"\[…\]|\[\.\.\.\]|…|\.\.\.", cita)
    for t in trozos:
        t = normal(t).strip(" ,;:.")
        if len(t) >= 4 and t not in texto:
            return False
    return True


def equilibrar(opciones: list[str], correcta: int) -> list[str]:
    ops = [re.sub(r"\s+", " ", o).strip() for o in opciones]
    # Evita que la correcta sea mucho más larga que el resto.
    for _ in range(8):
        largos = [len(o) for o in ops]
        otras = [largos[i] for i in range(4) if i != correcta]
        if largos[correcta] <= 1.55 * max(otras):
            break
        # Acorta la correcta por la última coma o recorta un inciso.
        c = ops[correcta]
        if "," in c and len(c) > 40:
            ops[correcta] = c.rsplit(",", 1)[0].strip()
        elif len(c) > 48:
            ops[correcta] = c[: max(otras) + 8].rsplit(" ", 1)[0]
        else:
            break
    # Alarga distractores cortos con un matiz neutro si hace falta.
    objetivo = max(len(ops[correcta]), max(len(o) for i, o in enumerate(ops) if i != correcta))
    extras = [
        " en todo caso",
        " sin excepción",
        " de forma automática",
        " solo en días festivos",
    ]
    for i in range(4):
        if i == correcta:
            continue
        k = 0
        while len(ops[i]) < max(12, int(len(ops[correcta]) * 0.55)) and k < 4:
            ops[i] = (ops[i] + extras[k % 4]).strip()
            k += 1
        if len(ops[i]) > objetivo + 25:
            ops[i] = ops[i][: objetivo + 10].rsplit(" ", 1)[0]
    # Unicidad
    vistos = set()
    for i, o in enumerate(ops):
        base = o
        n = 2
        while o.lower() in vistos:
            o = f"{base} ({n})"
            n += 1
        ops[i] = o
        vistos.add(o.lower())
    return ops


def pregunta(
    pid: str,
    tema: int,
    enunciado: str,
    opciones: list[str],
    correcta: int,
    explicacion: str,
    dificultad: int,
    ley: str | None,
    articulo: str,
    fuente: str | None = None,
    fecha: str | None = None,
) -> dict | None:
    citas = re.findall(r"«([^»]+)»", explicacion)
    clave = ley if ley else fuente
    if ley and ley != "psicotecnico":
        if not citas:
            return None
        if any(not cita_ok(ley, c) for c in citas):
            return None
    elif fuente:
        if not citas:
            return None
        if any(not cita_ok(fuente, c) for c in citas):
            return None
    ops = equilibrar(opciones, correcta)
    if len({o.lower() for o in ops}) != 4:
        return None
    largos = [len(o) for o in ops]
    if largos[correcta] > 1.6 * max(largos[i] for i in range(4) if i != correcta):
        return None
    item = {
        "id": pid,
        "ley": ley,
        "articulo": articulo,
        "enunciado": enunciado.strip(),
        "opciones": ops,
        "correcta": correcta,
        "explicacion": explicacion.strip(),
        "dificultad": dificultad,
        "fecha_version_boe": fecha if ley else None,
        "estado": "validada",
        "temas": {"correos": tema},
    }
    if fuente:
        item["fuente"] = fuente
    if len(item["enunciado"]) < 15 or len(item["explicacion"]) < 30:
        return None
    return item


def rotar(opciones: list[str], correcta: int, semilla: int) -> tuple[list[str], int]:
    dest = semilla % 4
    ops = opciones[:]
    valor = ops.pop(correcta)
    ops.insert(dest, valor)
    return ops, dest


# --- Preguntas jurídicas a partir de artículos reales ---

LEGALES: list[tuple] = []


def L(tema, ley, art, enunciado, correcta_txt, d1, d2, d3, cita, dif=1):
    LEGALES.append((tema, ley, art, enunciado, correcta_txt, d1, d2, d3, cita, dif))


# Tema 1 — Ley 43/2010 y RD 437/2024
L(1, "ley-43-2010", "1.1", "El objeto de la Ley 43/2010 es:",
  "Regular los servicios postales y garantizar el servicio postal universal",
  "Regular solo el giro postal internacional",
  "Crear el monopolio postal de las comunidades autónomas",
  "Sustituir el Código Civil en materia de contratos",
  "la regulación de los servicios postales con el fin de garantizar la prestación del servicio postal universal", 1)
L(1, "ley-43-2010", "2", "Según la Ley 43/2010, los servicios postales son:",
  "Servicios de interés económico general en libre competencia",
  "Servicios reservados en exclusiva a Correos",
  "Servicios municipales de carácter voluntario",
  "Servicios privados sin interés general",
  "Los servicios postales son servicios de interés económico general que se prestan en régimen de libre competencia", 1)
L(1, "ley-43-2010", "3.1", "Los servicios postales consisten en:",
  "Recogida, admisión, clasificación, transporte, distribución y entrega",
  "Solo la venta de sellos en estancos",
  "Únicamente el transporte aéreo de mercancías",
  "La gestión tributaria de envíos comerciales",
  "cualesquiera servicios consistentes en la recogida, la admisión, la clasificación, el transporte, la distribución y la entrega de envíos postales", 1)
L(1, "ley-43-2010", "3.3", "Un envío de correspondencia es:",
  "Una comunicación escrita sobre un soporte físico",
  "Cualquier paquete con mercancía comercial",
  "La publicidad directa sin dirección",
  "Un libro o un catálogo comercial",
  "la comunicación materializada en forma escrita sobre un soporte físico de cualquier naturaleza", 1)
L(1, "ley-43-2010", "3.4", "El envío certificado comporta:",
  "Una garantía fija contra pérdida, robo o deterioro",
  "La entrega siempre en menos de dos horas",
  "La exención de cualquier franqueo",
  "La apertura del envío en destino",
  "comporta una garantía fija contra los riesgos de pérdida, robo o deterioro", 1)
L(1, "ley-43-2010", "3.9", "El operador designado es:",
  "El operador al que el Estado encomienda el servicio postal universal",
  "Cualquier empresa con autorización singular",
  "El ayuntamiento que reparte notificaciones",
  "La empresa de mensajería con más oficinas",
  "el operador al que el Estado ha encomendado la prestación del servicio postal universal", 1)
L(1, "ley-43-2010", "5", "Los operadores postales deben garantizar:",
  "El secreto de las comunicaciones postales",
  "La apertura de todos los envíos en admisión",
  "La publicación de los datos del destinatario",
  "La entrega solo si el envío va abierto",
  "plena garantía del secreto de las comunicaciones postales", 1)
L(1, "ley-43-2010", "6.2", "Un envío postal solo puede abrirse, como regla:",
  "Por resolución motivada de la autoridad judicial",
  "Por decisión del cartero en ruta",
  "Si el remitente lo pide por teléfono",
  "Cuando el destinatario no está en casa",
  "sólo podrán ser detenidos o interceptados y, en su caso, abiertos por resolución motivada de la autoridad judicial", 2)
L(1, "ley-43-2010", "8", "El usuario tiene derecho a un servicio postal universal:",
  "De calidad, permanente, en todo el territorio y a precio asequible",
  "Solo en capitales de provincia",
  "Gratuito para cualquier peso",
  "Limitado a envíos urgentes",
  "un servicio postal universal de calidad prestado de forma permanente, en todo el territorio nacional y a precios asequibles", 1)
L(1, "ley-43-2010", "10.2", "Las reclamaciones postales deben resolverse en un plazo máximo de:",
  "Un mes desde su presentación",
  "Diez días naturales",
  "Tres meses desde la admisión",
  "Seis meses desde la entrega",
  "las reclamaciones deberán ser resueltas conforme a derecho y notificadas a los interesados en el plazo máximo de un mes", 2)
L(1, "ley-43-2010", "13", "A efectos postales, el envío es del remitente:",
  "Hasta que llega a poder del destinatario",
  "Solo hasta que sale de la oficina de origen",
  "Hasta que se clasifica en el centro de tratamiento",
  "De forma indefinida, aunque se entregue",
  "Los envíos postales serán de titularidad del remitente a efectos postales en tanto no lleguen a poder del destinatario", 2)
L(1, "ley-43-2010", "20", "El servicio postal universal se presta:",
  "De forma permanente, en todo el territorio y a precio asequible",
  "Solo en días laborables de grandes ciudades",
  "Únicamente para empresas con contrato",
  "A precio libre fijado por cada oficina",
  "prestados en régimen ordinario y permanente en todo el territorio nacional y a precio asequible para todos los usuarios", 1)
L(1, "ley-43-2010", "21.1.a", "En el servicio postal universal, las cartas llegan hasta:",
  "Dos kilogramos de peso",
  "Veinte kilogramos de peso",
  "Cien gramos de peso",
  "Diez kilogramos de peso",
  "Cartas y tarjetas postales que contengan comunicaciones escritas en cualquier tipo de soporte de hasta dos kilogramos de peso", 1)
L(1, "ley-43-2010", "21.1.b", "En el servicio postal universal, los paquetes llegan hasta:",
  "Veinte kilogramos de peso",
  "Dos kilogramos de peso",
  "Cincuenta kilogramos de peso",
  "Cinco kilogramos de peso",
  "Paquetes postales, con o sin valor comercial, de hasta veinte kilogramos de peso", 1)
L(1, "ley-43-2010", "22.1.a", "El principio de equidad en el servicio postal universal significa:",
  "El mismo trato a usuarios en condiciones similares",
  "Priorizar siempre a las empresas grandes",
  "Cobrar más en zonas rurales",
  "Entregar antes a quien pague en metálico",
  "ofrecer a los usuarios que estén en condiciones similares el mismo tratamiento y prestaciones idénticas", 2)
L(1, "ley-43-2010", "23.a", "El operador designado debe recoger envíos, al menos:",
  "Una vez al día laborable, de lunes a viernes",
  "Una vez a la semana en zonas rurales",
  "Solo cuando haya más de cien envíos",
  "Únicamente en oficinas de capitales",
  "Realizar, al menos, una recogida en los puntos de acceso a la red postal todos los días laborables, de lunes a viernes", 1)
L(1, "ley-43-2010", "24", "La entrega del servicio postal universal se hace, al menos:",
  "Todos los días laborables, de lunes a viernes",
  "Solo los martes y jueves",
  "Una vez al mes en cada domicilio",
  "Únicamente si el destinatario está en casa",
  "Las entregas se practicarán, al menos, todos los días laborables, de lunes a viernes", 1)
L(1, "ley-43-2010", "24", "Puede recibir un envío en el domicilio:",
  "Cualquier persona que esté allí, se identifique y se haga cargo",
  "Solo el destinatario, sin excepción",
  "Cualquier vecino, aunque no se identifique",
  "Únicamente un empleado de Correos",
  "cualquier persona que se encuentre en el mismo, haga constar su identidad y se haga cargo de ellos", 2)
L(1, "ley-43-2010", "DA1", "La Ley 43/2010 designó operador del servicio postal universal a:",
  "La Sociedad Estatal Correos y Telégrafos",
  "Cualquier operador con autorización singular",
  "La Comisión Nacional del Sector Postal",
  "El Ministerio de Hacienda, de forma directa",
  "La Sociedad Estatal Correos y Telégrafos, S.A., S.M.E., tiene la condición de operador designado por el Estado para prestar el servicio postal universal por un período de 20 años", 2)
L(1, "rd-437-2024", "1", "El Reglamento de 2024 desarrolla:",
  "La prestación de servicios postales y las garantías de uso",
  "El régimen disciplinario de Correos",
  "Las tarifas eléctricas de las oficinas",
  "El convenio colectivo del personal laboral",
  "desarrollar la regulación en materia de prestación de servicios postales", 2)
L(1, "rd-437-2024", "16", "La admisión de envíos postales se regula en el reglamento vigente en:",
  "El artículo 16 del Real Decreto 437/2024",
  "El artículo 1 de la Constitución",
  "El artículo 90 de la Ley 43/2010",
  "El artículo 3 del Estatuto de los Trabajadores",
  "Artículo 16. Admisión de envíos postales", 2)
L(1, "rd-437-2024", "17", "La entrega de los envíos postales se regula en:",
  "El artículo 17 del Reglamento de 2024",
  "El artículo 2 de la Ley de Economía Sostenible",
  "El artículo 80 de la Ley 43/2010",
  "El artículo 1 del Código Civil",
  "Artículo 17. Entrega de los envíos postales", 1)
L(1, "rd-437-2024", "24", "Los objetos prohibidos para circular como envío postal se recogen en:",
  "El artículo 24 del Real Decreto 437/2024",
  "El artículo 3 de la Ley 10/2010",
  "El artículo 90 de la Ley 43/2010",
  "El artículo 1 del TREBEP",
  "Artículo 24. Objetos prohibidos para circular como envíos postales", 2)
L(1, "ley-40-2015", "117.4", "Según la Ley 40/2015, el personal de las sociedades mercantiles estatales:",
  "Se rige por el Derecho laboral",
  "Es siempre funcionario de carrera",
  "Es personal eventual de confianza",
  "Se rige solo por el convenio postal",
  "El personal de las sociedades mercantiles estatales, incluido el que tenga condición de directivo, se regirá por el Derecho laboral", 2)

# Completar DA1 cita: the source says Sociedad Estatal Correos y Telégrafos, Sociedad Anónima
# Need exact quote. Let me check later if generator drops it.

# Tema 2
L(2, "ley-31-1995", "2.1", "La Ley 31/1995 tiene por objeto:",
  "Promover la seguridad y la salud de los trabajadores",
  "Regular solo el servicio postal universal",
  "Fijar las tarifas de Correos",
  "Crear el fondo de financiación postal",
  "promover la seguridad y la salud de los trabajadores mediante la aplicación de medidas y el desarrollo de las actividades necesarias para la prevención de riesgos derivados del trabajo", 1)
L(2, "ley-31-1995", "4.1", "Según la Ley 31/1995, la prevención es:",
  "Medidas para evitar o disminuir los riesgos del trabajo",
  "El parte de accidente ya ocurrido",
  "La sanción al trabajador que se accidenta",
  "El reconocimiento médico anual, sin más",
  "el conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo", 1)
L(2, "ley-31-1995", "14.1", "Los trabajadores tienen derecho a:",
  "Una protección eficaz en materia de seguridad y salud",
  "Elegir no usar nunca equipos de protección",
  "Trabajar sin información de riesgos",
  "Renunciar por contrato a la prevención",
  "Los trabajadores tienen derecho a una protección eficaz en materia de seguridad y salud en el trabajo", 1)
L(2, "lo-3-2007", "1.1", "La LO 3/2007 busca:",
  "Hacer efectivo el derecho de igualdad de trato y de oportunidades",
  "Regular solo el mercado postal",
  "Fijar el baremo de méritos de Correos",
  "Crear el servicio postal universal",
  "hacer efectivo el derecho de igualdad de trato y de oportunidades entre mujeres y hombres", 1)
L(2, "lo-3-2007", "3", "La igualdad de trato supone:",
  "La ausencia de discriminación directa o indirecta por razón de sexo",
  "La prohibición de cualquier acción positiva",
  "La igualdad salarial, y nada más",
  "La paridad obligatoria en empresas privadas",
  "supone la ausencia de toda discriminación, directa o indirecta, por razón de sexo", 1)
L(2, "ley-31-1995", "15.1.a", "El primer principio de la acción preventiva es:",
  "Evitar los riesgos",
  "Evaluar solo los riesgos ya materializados",
  "Sustituir lo peligroso al final",
  "Anteponer la protección individual a todo",
  "Evitar los riesgos", 1)
L(2, "ley-31-1995", "29.1", "Cada trabajador debe velar por su seguridad y por la de:",
  "Las personas a las que pueda afectar su actividad",
  "Solo de sus superiores jerárquicos",
  "Únicamente de los clientes de la oficina",
  "Nadie más, solo de sí mismo",
  "cada trabajador velar, según sus posibilidades y mediante el cumplimiento de las medidas de prevención que en cada caso sean adoptadas, por su propia seguridad y salud en el trabajo y por la de aquellas otras personas a las que pueda afectar su actividad profesional", 2)

# Tema 11 aduanas
L(11, "reg-ue-952-2013", "18.1", "En la representación aduanera directa, el representante:",
  "Actúa en nombre y por cuenta de otra persona",
  "Actúa en su propio nombre y por cuenta propia",
  "Actúa solo como transportista",
  "No puede actuar ante la aduana",
  "el representante aduanero actuará en nombre y por cuenta de otra persona", 1)
L(11, "ley-43-2010", "3.6", "El correo transfronterizo es:",
  "Correo con origen o destino en otro Estado o país tercero",
  "Solo el correo entre islas españolas",
  "El correo interno de una misma ciudad",
  "El correo sin dirección postal",
  "correo con origen o destino en otro Estado miembro de la Unión Europea o un país tercero", 1)

# Tema 12
L(12, "lo-3-2018", "1.a", "La LO 3/2018 tiene por objeto, entre otros:",
  "Adaptar el ordenamiento español al Reglamento 2016/679",
  "Regular solo el mercado postal",
  "Crear el servicio postal universal",
  "Fijar el baremo de méritos de Correos",
  "Adaptar el ordenamiento jurídico español al Reglamento (UE) 2016/679 del Parlamento Europeo y el Consejo, de 27 de abril de 2016", 1)
L(12, "ley-10-2010", "1.1", "La Ley 10/2010 tiene por objeto:",
  "La protección de la integridad del sistema financiero frente al blanqueo",
  "La regulación del servicio postal universal",
  "La creación de Citypaq",
  "El régimen de sellos de correos",
  "La presente Ley tiene por objeto la protección de la integridad del sistema financiero y de otros sectores de actividad económica mediante el establecimiento de obligaciones de prevención del blanqueo de capitales y de la financiación del terrorismo", 1)
L(12, "ley-10-2010", "2.1.j", "Son sujetos obligados de la Ley 10/2010:",
  "Los servicios postales respecto de las actividades de giro o transferencia",
  "Solo los bancos, nunca Correos",
  "Únicamente las notarías",
  "Los clientes particulares, en todo caso",
  "Los servicios postales respecto de las actividades de giro o transferencia", 1)
L(12, "ley-10-2010", "3.1", "Los sujetos obligados identificarán a quienes pretendan:",
  "Establecer relaciones de negocio o intervenir en operaciones",
  "Solo abrir una cuenta corriente bancaria",
  "Únicamente comprar sellos de menos de un euro",
  "Consultar un código postal",
  "Los sujetos obligados identificarán a cuantas personas físicas o jurídicas pretendan establecer relaciones de negocio o intervenir en cualesquiera operaciones", 1)
L(12, "ley-19-2013", "1", "La Ley 19/2013 regula, entre otras materias:",
  "La transparencia de la actividad pública",
  "El franqueo de cartas ordinarias",
  "Los intentos de entrega de un certificado",
  "Las tallas de los casilleros domiciliarios",
  "ampliar y reforzar la transparencia de la actividad pública", 2)
L(12, "ley-43-2010", "7.2", "La protección de datos en el sector postal incluye:",
  "El secreto, la confidencialidad y la intimidad",
  "La publicación de remitentes en la web",
  "La apertura de envíos para control comercial",
  "La cesión libre de direcciones a terceros",
  "el deber de secreto de los de carácter personal, la confidencialidad de la información transmitida o almacenada y la protección de la intimidad", 1)


# --- Preguntas de fuentes web / cuestionario oficial ---
WEB: list[tuple] = []


def W(tema, url, art, enunciado, correcta_txt, d1, d2, d3, cita, dif=1):
    WEB.append((tema, url, art, enunciado, correcta_txt, d1, d2, d3, cita, dif))


# Tema 1 grupo y organismos
W(1, URL_GRUPO, "grupo", "El Grupo Correos está integrado, además de por Correos, por:",
  "Correos Express, Correos Express Portugal y Correos Telecom",
  "Solo Correos Express Portugal",
  "Únicamente Correos Market",
  "Renfe y Aena, como filiales postales",
  "El Grupo Correos está integrado por Correos y las filiales Correos Express, Correos Express Portugal Correos Telecom", 1)
W(1, URL_GRUPO, "sepi", "Correos pertenece a:",
  "El Grupo SEPI",
  "El Banco de España",
  "La CNMV, como empresa cotizada",
  "Un consorcio municipal",
  "Correos pertenece al GRUPO SEPI", 1)
W(1, URL_GRUPO, "spu", "Correos es el operador designado por ley para:",
  "Prestar el servicio postal universal en todo el territorio",
  "Gestionar solo la paquetería urgente",
  "Emitir moneda de curso legal",
  "Regular el mercado postal",
  "Es también el operador designado por ley para prestar el servicio postal universal en todo el territorio", 1)
W(1, URL_GRUPO, "express", "Correos Express es la empresa del Grupo especializada en:",
  "Entrega de paquetería urgente",
  "Solo filatelia y sellos",
  "Servicios de banca minorista",
  "Televisión pública",
  "Correos Express es la empresa especializada en entrega de paquetería urgente del Grupo Correos", 1)
W(1, URL_GRUPO, "telecom", "Correos Telecom gestiona:",
  "La red de telecomunicaciones del Grupo Correos",
  "Solo el reparto a pie",
  "Las aduanas de exportación",
  "El convenio colectivo postal",
  "Correos Telecom gestiona la red de telecomunicaciones del Grupo Correos", 2)
W(1, URL_CNMC, "cnmc", "La CNMC, en materia postal, debe entre otras cosas:",
  "Velar por que se garantice el servicio postal universal",
  "Fijar el sueldo de los carteros",
  "Imprimir los sellos de correos",
  "Dirigir las oficinas rurales",
  "Velar por que se garantice el servicio postal universal", 1)
W(1, URL_BASES, "temario", "El programa oficial de la prueba de Correos se recoge en:",
  "El Anexo III del primer desarrollo de bases",
  "El BOE de la oferta de empleo público",
  "Un temario comercial obligatorio",
  "La intranet de cada oficina",
  "El programa para la preparación de las pruebas respectivas según los puestos de trabajo se encuentra en el Anexo III", 2)
W(1, URL_BASES, "pruebas", "Hay dos pruebas diferenciadas para:",
  "Reparto/Agente de Clasificación y Atención al Cliente",
  "Solo personal de oficinas centrales",
  "Conductores y personal de limpieza",
  "Técnicos de prevención y médicos",
  "Prueba Reparto/Agente de Clasificación", 1)
W(1, URL_BASES, "examen", "En la última convocatoria, cada prueba tenía, además de las de temario:",
  "10 preguntas psicotécnicas",
  "40 preguntas de inglés",
  "Un caso práctico oral",
  "Una prueba física eliminatoria",
  "10 preguntas psicotécnicas", 1)
W(1, URL_CUEST, "penal", "En el cuestionario oficial de 2023, las contestaciones erróneas:",
  "No serán penalizadas",
  "Restan un tercio",
  "Restan un cuarto",
  "Anulan todo el examen",
  "Las contestaciones erróneas no serán penalizadas", 1)
W(1, URL_CUEST, "tiempo", "El tiempo de aquel ejercicio oficial fue de:",
  "Ciento diez minutos",
  "Cincuenta minutos",
  "Tres horas",
  "Noventa minutos",
  "el tiempo de realización de este ejercicio es de CIENTO DIEZ MINUTOS", 1)

# Tema 2 diversidad / PRL / ODS from official exam and pages
W(2, URL_CUEST, "diversidad", "La convivencia entre personas con diferencias de género, generación, discapacidad o cultura se denomina:",
  "Diversidad",
  "Heterogeneidad, en sentido técnico",
  "Inclusión, como único término",
  "Tolerancia, y nada más",
  "La convivencia e interacción entre personas con diferencias de género, generación, discapacidad, cultura, etc., que hacen a las personas únicas, se denomina", 1)
W(2, URL_CUEST, "emergencia", "Los planes de emergencia de los centros de Correos los elaboran:",
  "Los técnicos de prevención de riesgos laborales",
  "Los mandos intermedios, en exclusiva",
  "Los delegados de prevención, solos",
  "El personal de atención al cliente",
  "Los técnicos de prevención de riesgos laborales (PRL)", 2)
W(2, URL_CUEST, "clic", "El programa para adquirir formación en Dirección de Oficinas y Jefaturas se llama:",
  "Programa Clic",
  "Programa de Dirección",
  "Programa Correos en femenino",
  "Programa de Sustituciones",
  "Programa Clic", 2)
W(2, URL_GRUPO, "1716", "Según la web corporativa, Correos nace en:",
  "1716, como servicio público",
  "1978, con la Constitución",
  "2010, con la Ley postal",
  "1998, con la liberalización",
  "Nacemos en 1716 como un servicio público de todos y para todos", 1)

# Tema 3 comunicación y paquetería
W(3, URL_CARTA, "2kg", "La carta ordinaria admite envíos de hasta:",
  "2 kg",
  "20 kg",
  "100 g",
  "30 kg",
  "envíos de hasta 2 kg con entrega de entre 2 y 4 días", 1)
W(3, URL_CARTA, "norm", "El envío normalizado de carta ordinaria tiene un peso máximo de:",
  "20 g",
  "2 kg",
  "500 g",
  "100 g",
  "Peso: 20 g máximo", 2)
W(3, URL_CARTA, "medidas", "El sobre normalizado de carta ordinaria mide como máximo:",
  "23,5 x 12 cm",
  "14 x 9 cm",
  "60 x 60 cm",
  "90 x 90 cm",
  "máximas de 23,5 x 12 cm", 2)
W(3, URL_CARTA, "andorra", "El ámbito nacional de la carta ordinaria incluye:",
  "Todo el territorio nacional, incluido Andorra",
  "Solo la península, sin islas",
  "Únicamente capitales de provincia",
  "Solo destinos urbanos",
  "todo el territorio nacional incluido Andorra", 1)
W(3, URL_CARTA, "da1", "Las cartas comerciales a Andorra, Canarias, Ceuta y Melilla llevan:",
  "El impreso DA 1 cumplimentado",
  "Un certificado de empadronamiento",
  "Una autorización judicial",
  "El sello de la CNMC",
  "Las cartas con contenido comercial destinadas a Andorra, Canarias, Ceuta y Melilla llevarán el impreso DA 1 cumplimentado", 2)
W(3, URL_ENVIOS, "paq-est", "Paq Estándar está pensado para:",
  "Envíos que no son urgentes",
  "Solo documentos urgentes en dos horas",
  "Únicamente envíos en frío",
  "Maletas de viaje, en exclusiva",
  "Para aquellos envíos que no son urgentes", 1)
W(3, URL_ENVIOS, "paq-prem", "Paq Premium se presenta como:",
  "Envío adaptado, dónde y cuándo lo necesites",
  "El envío más lento y económico",
  "Un servicio solo internacional",
  "Un giro postal urgente",
  "Envío adaptado a ti, dónde y cuándo lo necesites", 1)
W(3, URL_ENVIOS, "azul", "El Paquete Azul es:",
  "Envío de paquetería con entrega en domicilio",
  "Una carta ordinaria normalizada",
  "Un burofax con acuse",
  "Un apartado postal",
  "Envío de paquetería con entrega en domicilio", 1)
W(3, URL_CITYPAQ, "citypaq", "Citypaq sirve para:",
  "Recoger, enviar o devolver paquetes en taquillas inteligentes",
  "Enviar solo cartas ordinarias",
  "Cobrar giros internacionales",
  "Presentar escritos a la Administración",
  "recoger, enviar o devolver tus paquetes a través de nuestras taquillas inteligentes", 1)
W(3, URL_CITYPAQ, "paq", "Para enviar desde Citypaq, el tipo de entrega disponible es:",
  "Solo la entrega con Paq",
  "Solo carta ordinaria",
  "Solo burofax",
  "Cualquier producto postal",
  "para Citypaq solo está disponible la entrega con Paq", 2)
W(3, URL_CITYPAQ, "codigo", "El código de Citypaq para depositar un envío está activo durante:",
  "24 horas",
  "Una semana",
  "Una hora",
  "Un mes",
  "un código de Citypaq que estará activo durante 24h", 2)
W(3, URL_CITYPAQ, "ceuta", "En Citypaq, Ceuta y Melilla quedan excluidas por:",
  "La existencia de trámites aduaneros",
  "Falta de taquillas en la península",
  "El peso máximo de 20 g",
  "La prohibición de paquetería",
  "Ceuta y Melilla quedan excluidas por la existencia de trámites aduaneros", 2)
W(3, URL_PRESTA, "productos", "Entre los productos de Correos del módulo de ecommerce está:",
  "Paq Premium Domicilio",
  "Solo el giro UPU",
  "El telegrama urgente",
  "El apartado postal",
  "Paq Premium Domicilio", 1)
W(3, URL_ECOM, "retorno", "Paq Retorno sirve para:",
  "Facilitar las devoluciones a los clientes",
  "Enviar solo cartas certificadas",
  "Cobrar un giro inmediato",
  "Abrir un apartado postal",
  "Envíos devueltos sanos y salvos, sin que a tus clientes les cueste nada", 1)
W(3, URL_CUEST, "citypaq-def", "En el cuestionario oficial, Citypaq se describe como un proyecto de:",
  "Taquillas para recoger y enviar paquetes",
  "Investigación internacional de rutas",
  "Clasificación óptica de cartas",
  "Giros postales urgentes",
  "Citypaq", 1)

# Tema 4 oficinas
W(4, URL_BUROFAX, "pee", "La prueba de entrega electrónica del burofax es:",
  "Un justificante digital de la entrega certificada",
  "Un sello de caucho sin valor",
  "Un aviso verbal al remitente",
  "Una copia simple sin firma",
  "Justificante digital de la entrega certificada", 1)
W(4, URL_BUROFAX, "acuse", "El acuse de recibo del burofax confirma:",
  "Por escrito la entrega, con persona, fecha y hora",
  "Solo que el envío salió de origen",
  "El precio pagado en ventanilla",
  "El código postal de destino",
  "Te confirmamos por escrito la entrega de tu documento telegráfico", 1)
W(4, URL_BUROFAX, "contenido", "La certificación de contenido del burofax se puede pedir hasta:",
  "Cinco años después de la admisión",
  "Un mes después de la entrega",
  "Diez días desde la imposición",
  "Solo el mismo día del envío",
  "Se puede solicitar hasta cinco años después de la admisión del envío", 2)
W(4, URL_BUROFAX, "custodia", "La custodia ampliada del burofax puede llegar a:",
  "120 meses",
  "12 meses",
  "24 meses",
  "6 meses",
  "Solicita que guardemos tu envío durante más tiempo, desde 60 a 120 meses", 2)
W(4, URL_RECIBIR, "apartado", "Entre los servicios para recibir envíos figura:",
  "El apartado postal",
  "Solo la entrega en mano al cartero",
  "Únicamente Citypaq internacional",
  "El giro inmediato",
  "Apartado postal", 1)
W(4, URL_RECIBIR, "vacaciones", "El buzón de vacaciones sirve para:",
  "Custodiar los envíos mientras estás fuera",
  "Enviar cartas sin franqueo",
  "Anular un certificado ya entregado",
  "Cambiar el código postal de origen",
  "Disfruta de tus vacaciones y olvídate de tus envíos, en Correos estarán como en casa", 1)
W(4, URL_RECIBIR, "reenvio", "El reenvío postal sirve para:",
  "Cambiar de domicilio sin perder los envíos",
  "Devolver un paquete al comercio",
  "Pagar un giro en otra provincia",
  "Abrir una cuenta de empresa",
  "Cambia de domicilio sin perder ninguno de tus envíos", 1)
W(4, URL_PART, "market", "En Correos Market se pueden encontrar, entre otros:",
  "Alimentación y productos españoles de origen",
  "Solo sellos de coleccionista",
  "Únicamente giros postales",
  "Permisos de conducir",
  "Alimentación y productos españoles de origen", 2)
W(4, URL_PART, "dgt", "Correos comercializa el distintivo ambiental:",
  "Oficial de la DGT",
  "De cada ayuntamiento, sin homologar",
  "Solo para motos eléctricas",
  "De la Unión Postal Universal",
  "Distintivo ambiental DGT – Oficial", 2)
W(4, URL_CUEST, "western", "Un envío de dinero por Western Union a nombre de un tercero:",
  "No se admite",
  "Se admite con una autorización firmada",
  "Se admite aportando el DNI del tercero",
  "Se admite con una videollamada",
  "No se admiten envíos a nombre de un tercero", 2)
W(4, URL_CUEST, "correosid", "Para usar Correos ID hace falta:",
  "Una cuenta o identidad en ese sistema",
  "Un certificado de empresa, siempre",
  "Un DNI electrónico, en todo caso",
  "Una red social vinculada",
  "Una cuenta o identidad en dicho sistema", 2)
W(4, URL_ATENEA, "atenea", "ATENEA es un software de Correos para:",
  "Gestionar grandes volúmenes de envíos y recogidas",
  "Clasificar cartas en el CTA",
  "Pagar giros en unidades de reparto",
  "Fichar la jornada laboral",
  "manejar de una manera más cómoda y sencilla la gestión de grandes volúmenes de envíos y recogidas", 1)

# Tema 5 nuevas líneas
W(5, URL_CUEST, "logistica", "Correos Logística se encarga de:",
  "La gestión de la cadena de suministro para empresas",
  "El transporte a temperatura controlada, en exclusiva",
  "Las telecomunicaciones del Grupo",
  "La paquetería urgente de Correos Express",
  "la gestión de la cadena de suministro para las empresas que contraten el servicio", 1)
W(5, URL_ENVIOS, "frio", "El envío en frío de Correos controla:",
  "A tiempo real la cadena de frío",
  "Solo el peso volumétrico",
  "Únicamente el código postal",
  "La firma del destinatario, sin más",
  "controlamos a tiempo real la cadena de frío de tu envío", 1)
W(5, URL_CUEST, "cold", "El servicio Cold Chain de Correos Frío para farmacia usa:",
  "Cajas isotérmicas",
  "Solo vehículos frigoríficos",
  "Únicamente vehículos isotermos",
  "Contenedores abiertos",
  "Cajas isotérmicas", 2)
W(5, URL_PART, "frio-sect", "Correos Frío ofrece soluciones específicas para:",
  "Alimentación y farmacia",
  "Solo filatelia",
  "Únicamente giros",
  "Trámites de extranjería",
  "Alimentación y Farmacia", 1)
W(5, URL_ENVIOS, "maleta", "Paq Maleta permite:",
  "Enviar el equipaje sin cargarlo uno mismo",
  "Facturar maletas en el aeropuerto",
  "Guardar maletas en Citypaq, solo",
  "Enviar cartas de 20 g",
  "Ahora con Correos tus maletas van directas a las vacaciones", 2)
W(5, URL_ENVIOS, "bici", "Paq Bicicleta está pensado para:",
  "Llevar la bici con embalajes especializados",
  "Alquilar bicicletas en oficinas",
  "Reparar bicis en el CTA",
  "Enviar solo ruedas sueltas",
  "Paq Bicicleta", 2)
W(5, URL_GRUPO, "nexea", "En 2023 Correos absorbió la actividad de:",
  "Nexea, de gestión documental",
  "Correos Express Portugal",
  "Correos Telecom",
  "La CNMC",
  "En 2023 Correos absorbió la actividad de su filial Nexea", 2)

# Tema 6 herramientas
W(6, URL_CUEST, "pec", "La admisión de envíos de entidades colaboradoras se hace:",
  "Por el Portal de Entidades Colaboradoras, con acceso desde IRIS",
  "Directamente en IRIS, sin portal",
  "Solo en SGIE",
  "En la PDA del cartero, sin más",
  "A través del Portal de Entidades Colaboradoras (PEC), con acceso desde IRIS", 2)
W(6, URL_CUEST, "pda-iris", "En distribución, no está incluida en la PDA:",
  "IRIS",
  "MILLA",
  "TALOS / CORE",
  "HERA",
  "IRIS", 1)
W(6, URL_CUEST, "sgie-giro", "Se pagan a través de SGIE:",
  "Los giros avisados por las unidades de reparto",
  "Solo los giros inmediatos",
  "Únicamente los giros UPU",
  "Los giros a un apartado, en exclusiva",
  "Giros avisados por las unidades de reparto", 2)
W(6, URL_CUEST, "sie", "La información estadística de Correos se consulta en:",
  "SIE",
  "SGIE",
  "SEDI",
  "SGTC",
  "SIE", 1)
W(6, URL_CUEST, "ganes", "GANES es una herramienta virtual de Correos para:",
  "Generar albaranes de entrega en PDF",
  "Entregar paquetes en oficinas",
  "Gestionar activos inmobiliarios",
  "Fichar la jornada",
  "Es una herramienta virtual de Correos para generar albaranes de entrega en formato pdf", 2)
W(6, URL_CUEST, "sgie-func", "No es propia de SGIE en unidades de distribución:",
  "El buzón electrónico",
  "La gestión de estacionados",
  "La asignación a reparto",
  "La consulta de apartados",
  "Buzón electrónico", 2)
W(6, URL_CUEST, "iris-func", "No es propia de IRIS:",
  "La liquidación de sección de reparto",
  "La admisión de paquetería",
  "La venta de productos",
  "La admisión de cartas",
  "Liquidación de sección reparto", 2)
W(6, URL_CUEST, "pda-adm", "El personal de reparto admite envíos en la PDA con:",
  "HERA",
  "MILLA",
  "TALOS/CORE",
  "TALINA",
  "Hera", 2)
W(6, URL_CUEST, "rural-pda", "En oficinas auxiliares y servicios rurales se admite con PDA mediante:",
  "HERA",
  "TORA",
  "IRIS, en exclusiva",
  "SIE",
  "admitirán con PDA a través de la aplicación Hera", 2)
W(6, URL_CUEST, "iris-albaran", "Para modificar o cancelar un albarán se usa IRIS en:",
  "El apartado correspondiente de albaranes",
  "SGIE, en exclusiva",
  "SIE",
  "La PDA MILLA",
  "IRIS", 3)
W(6, URL_PDA, "pda-uso", "Las PDA de Correos ayudan en:",
  "Clasificación de paquetería y servicios de reparto",
  "Solo la venta de sellos en estancos",
  "Únicamente la atención telefónica",
  "La impresión de billetes",
  "ayudan en los procesos que se realizan en los centros de clasificación de paquetería y mejoran los servicios que se realizan durante el reparto de envíos", 1)
W(6, URL_PDA, "tarjeta", "Las nuevas PDA permiten a carteros rurales:",
  "Cobrar con tarjeta desde el dispositivo",
  "Imprimir sellos en ruta",
  "Abrir envíos certificados",
  "Cambiar el código postal",
  "permitirá a los carteros y carteras rurales de Correos ofrecer a los clientes el pago de sus servicios con tarjeta bancaria desde el propio dispositivo portátil", 2)

# Tema 7 admisión
W(7, URL_CARTA, "plazo-ofi", "En oficinas con turno de tarde, conviene llevar la carta antes de:",
  "Las 16:00",
  "Las 20:00",
  "Las 12:00",
  "Las 22:00",
  "antes de las 16:00 (en oficinas con turno de tarde)", 2)
W(7, URL_CARTA, "visible", "Los datos de remitente y destinatario deben ir:",
  "En un lugar visible sobre el embalaje",
  "Solo dentro del sobre",
  "Únicamente en la factura",
  "En un papel aparte, sin pegar",
  "Es importante que tus datos y los del destinatario estén en un lugar visible sobre el embalaje", 1)
W(7, URL_CUEST, "albaran", "Un albarán de admisión masiva consta de:",
  "Cabecera, datos del depósito, detalle de envíos y espacio de validación",
  "Solo la firma del depositante",
  "Únicamente la fecha y el peso",
  "El DNI del destinatario, sin más",
  "Cabecera, datos del depósito, detalle de los envíos y espacio reservado para la validación", 2)
W(7, URL_CITYPAQ, "etiqueta", "Al depositar en Citypaq, la dirección del destinatario:",
  "No hace falta escribirla: la pone el cartero al recoger",
  "Debe ir escrita a mano, siempre",
  "La escribe el destinatario al recoger",
  "Solo vale si va en un sobre azul",
  "no es necesario que escribas la dirección del destinatario en tu paquete", 2)
W(7, URL_ATENEA, "etiquetas", "Con ATENEA se pueden generar etiquetas:",
  "De forma individual o masiva con ficheros",
  "Solo a mano, una a una",
  "Únicamente en la oficina de origen",
  "Sin datos del destinatario",
  "Generar etiquetas de envío, ya sea de forma individual o masiva con la carga de ficheros", 1)
L(7, "ley-43-2010", "23.c", "El operador designado no puede denegar la admisión si:",
  "El envío reúne los requisitos y se paga el precio",
  "El remitente no es cliente habitual",
  "El envío va a otra provincia",
  "El destinatario no tiene apartado",
  "No denegar la admisión de los envíos cuando estos reúnan los requisitos reglamentarios y se satisfaga el precio correspondiente", 1)
W(7, URL_CARTA, "minimo", "El sobre o caja de carta ordinaria mide como mínimo:",
  "14 x 9 cm",
  "23,5 x 12 cm",
  "10 x 7 cm",
  "90 x 60 cm",
  "Sobre o caja: 14 x 9 cm", 1)

# Tema 8 tratamiento y transporte
W(8, URL_CUEST, "ocr", "El reconocimiento óptico de caracteres se usa en:",
  "El proceso automatizado de clasificación",
  "La rotación de cargas de transporte",
  "La clasificación manual de incidencias",
  "El cobro de giros en ruta",
  "Es un sistema de reconocimiento óptico de caracteres, utilizado en el proceso automatizado de clasificación de envíos", 2)
W(8, URL_CUEST, "devol-bcn", "Las devoluciones de paquetería de grandes clientes en Barcelona se hacen en:",
  "El CTA de San Cugat",
  "El CLI de Barcelona",
  "El CTA Colón",
  "El CTP de El Prat",
  "CTA San Cugat", 3)
W(8, URL_CUEST, "cti", "En Madrid, el centro internacional de exportación de correo es:",
  "El CTI de Barajas",
  "El CCP de Barajas",
  "El CI3 de Barajas",
  "Rampa 7",
  "El CTI de Barajas", 2)
W(8, URL_CUEST, "red", "El transporte nacional de Barcelona a Sevilla usa, como red:",
  "La red interzonal que corresponda al encaminamiento",
  "Solo una red urbana de distrito",
  "Únicamente el transporte rural",
  "La red de apartados postales",
  "envíos postales con origen en Barcelona y destino en Sevilla", 3)
W(8, URL_CUEST, "mapa", "Un mapa de carga establece:",
  "El orden de prioridad en la carga por productos para cada ruta",
  "El recorrido exacto del vehículo, y nada más",
  "La firma del conductor, solo",
  "El peso máximo del cartero",
  "Es el documento que establece el orden de prioridad en la carga por productos para cada ruta de transporte", 2)
W(8, URL_CUEST, "picking", "En logística, picking designa:",
  "La preparación de pedidos",
  "La expedición de pedidos, solo",
  "La ubicación en almacén, solo",
  "La recepción de mercancía, solo",
  "la estratégica tarea de preparación de pedidos", 1)
W(8, URL_GRUPO, "cta", "El Grupo Correos cuenta con centros de tratamiento automatizado. Su número publicado es:",
  "19 centros",
  "3 centros",
  "100 centros",
  "1 centro nacional",
  "19 Centros de tratamiento automatizado", 2)
W(8, URL_CUEST, "ultima", "La entrega de última milla llega:",
  "Desde que el paquete deja el punto de distribución hasta el cliente",
  "Solo entre grandes centros de clasificación",
  "Únicamente a oficinas postales",
  "Del centro de clasificación al punto de distribución",
  "Las acciones que transcurren desde que el paquete deja el punto de distribución, hasta llegar a las manos del cliente final", 1)

# Tema 9 entrega
W(9, URL_CUEST, "oficina", "Los envíos con entrega en oficina se cursan:",
  "A la oficina, en el primer enlace, separados de los avisados",
  "A domicilio, con el resto del reparto",
  "Mezclados con los envíos avisados",
  "De vuelta al remitente, siempre",
  "Se cursan a la oficina correspondiente en el primer enlace disponible, diferenciados de los avisados", 2)
W(9, URL_CUEST, "cert-intentos", "Una carta certificada nacional consta, con carácter general, de:",
  "Dos intentos de entrega",
  "Un solo intento",
  "Tres intentos, siempre",
  "Cinco intentos",
  "Consta de 2 intentos de entrega, antes de devolvérsela al remitente", 2)
W(9, URL_CUEST, "colectivo", "En una unidad de distribución, no es tarea colectiva:",
  "El embarriado",
  "La descarga",
  "La apertura",
  "La clasificación por códigos",
  "El embarriado", 2)
W(9, URL_CUEST, "firma", "No es obligatorio recoger firma en la PDA, en entrega registrada, para:",
  "El telegrama, según el cuestionario oficial",
  "El burofax",
  "El Paq estándar",
  "Las notificaciones",
  "Telegrama", 3)
W(9, URL_CUEST, "prioridad", "Si hay que priorizar registrados, un orden correcto empieza por:",
  "Valija y paquete azul, antes que paq estándar",
  "Paq estándar, antes que la valija",
  "Depósitos del día anterior, en primer lugar",
  "Paquete azul, después de paq estándar",
  "Valija, paquete azul, depósitos del día anterior, paq estándar", 3)
W(9, URL_CUEST, "alcance", "En el embarriado, la bolsa de alcance:",
  "Se prioriza sobre el carro o el cofre de moto",
  "Nunca se prioriza",
  "Da igual el orden",
  "Solo se prioriza si hay certificados",
  "Sí, se prioriza el contenido de la bolsa de alcance", 2)
W(9, URL_CUEST, "estacion", "No es causa de estacionamiento por asignación directa:",
  "El destinatario ausente",
  "La rotura",
  "El código postal incorrecto",
  "Otras incidencias de admisión en unidad",
  "Destinatario ausente", 3)
W(9, URL_RECIBIR, "modify", "Correos Modify permite:",
  "Gestionar la entrega si no vas a estar en casa",
  "Cambiar el peso del envío ya admitido",
  "Anular el franqueo pagado",
  "Abrir el paquete en ruta",
  "ahora puedes gestionar la entrega de tu envío", 1)
W(9, URL_CITYPAQ, "pin", "Si no llega el PIN de Citypaq, se puede:",
  "Pedir el reenvío del PIN",
  "Abrir la taquilla con el DNI, sin más",
  "Recogerlo en cualquier comercio",
  "Anular el envío en el acto",
  "Reenvío de PIN", 1)
L(9, "rd-437-2024", "20", "La entrega de envíos certificados se regula en el reglamento en:",
  "El artículo 20",
  "El artículo 1",
  "El artículo 56",
  "El artículo 3 de la Ley 10/2010",
  "Artículo 20. Entrega de los envíos certificados", 1)
L(9, "rd-437-2024", "23", "Los avisos de llegada se regulan en:",
  "El artículo 23 del Real Decreto 437/2024",
  "El artículo 5 de la Ley 43/2010",
  "El artículo 2 de la LO 3/2018",
  "El artículo 90 del Código Civil",
  "Artículo 23. Avisos de llegada", 1)
L(9, "rd-437-2024", "33", "Los envíos rehusados se regulan en:",
  "El artículo 33 del reglamento postal vigente",
  "El artículo 1 de la Ley 19/2013",
  "El artículo 8 de la LO 3/2007",
  "El artículo 100 de la Ley 43/2010",
  "Artículo 33. Envíos rehusados", 2)

# Tema 10 atención
W(10, URL_CUEST, "lema", "El lema del modelo de atención al cliente de Correos es:",
  "Cordialidad, cercanía y compromiso",
  "Cercanía, calidad y compromiso",
  "Calidad, constancia y compromiso",
  "Cercanía, constancia y calidad",
  "Cordialidad, cercanía y compromiso", 1)
W(10, URL_RECIBIR, "iva", "Las compras fuera de la Unión Europea pueden estar sujetas a:",
  "El pago del IVA de importación",
  "Ningún impuesto, nunca",
  "Solo un recargo municipal",
  "El impuesto de sociedades del destinatario",
  "tus compras fuera de la Unión Europea estarán sujetas al pago del IVA de importación", 1)
W(10, URL_RECIBIR, "aduana-cli", "Un envío internacional puede estar sujeto a:",
  "Restricciones y pago de importes aduaneros",
  "Ningún control, si es comercio electrónico",
  "Solo un sello de Correos",
  "Una tasa fija de un euro",
  "pueden estar sujetas a restricciones y al pago de importes aduaneros", 1)
W(10, URL_CITYPAQ, "tel", "El teléfono de dudas de Citypaq es:",
  "915 197 197",
  "112",
  "010",
  "060",
  "915 197 197", 2)
W(10, URL_BASES, "calidad", "La convocatoria busca, entre otros fines:",
  "Mejorar la calidad de los servicios a clientes y ciudadanía",
  "Reducir la red de oficinas a cero",
  "Eliminar el servicio postal universal",
  "Cerrar el canal rural",
  "lograr una mejora de la calidad de los servicios que se prestan a los/las clientes/as y ciudadanos/as", 1)
L(10, "ley-43-2010", "9.1", "Los operadores deben informar a los usuarios de forma:",
  "Completa, veraz y puntual",
  "Solo si el usuario lo pide por escrito",
  "Únicamente en el BOE",
  "Verbal, sin dejar constancia",
  "deberán informar a los usuarios, de manera completa, veraz y puntual, de los servicios postales que presten", 1)
L(10, "ley-43-2010", "15", "El usuario tiene derecho a que en la cubierta se identifique:",
  "El operador postal y la fecha en que se hace cargo",
  "Solo el nombre del cartero",
  "El precio interno de coste",
  "El número de empleados de la oficina",
  "se identifique el operador postal que se hace cargo del mismo, así como la fecha en que se produce", 1)
W(10, URL_ECOM, "marketplaces", "Las soluciones ecommerce de Correos permiten:",
  "Unificar pedidos y descargar etiquetas de marketplaces",
  "Solo vender sellos en oficinas",
  "Gestionar nóminas de personal",
  "Tramitar el DNI electrónico",
  "Unifica tus pedidos y descarga todas las etiquetas de envío de tus ventas generadas en los diferentes marketplaces", 2)

# Tema 11 internacional
W(11, URL_CARTA, "zona1", "En carta ordinaria internacional, la zona 1 es:",
  "Europa, incluida Groenlandia",
  "Solo España y Portugal",
  "Australia, Canadá y Japón",
  "El resto de países, sin Europa",
  "Zona 1: Europa incluida Groenlandia", 1)
W(11, URL_CARTA, "zona3", "La zona 3 internacional incluye, entre otros:",
  "Australia, Canadá, Estados Unidos, Japón, Nueva Zelanda y Rusia",
  "Solo países de la Unión Europea",
  "Únicamente Andorra",
  "Canarias, Ceuta y Melilla",
  "Zona 3: Australia, Canadá, Estados Unidos, Japón, Nueva Zelanda y Rusia", 2)
W(11, URL_CUEST, "upu-rest", "No es una unión restringida de la UPU:",
  "International Post Corporation (IPC)",
  "UPAEP",
  "PUMed o EuroMed",
  "PostEurop",
  "International Post Corporation (IPC)", 2)
W(11, URL_CUEST, "kahala", "Entre las redes internacionales citadas en el examen está:",
  "La red Kahala",
  "Solo la red urbana de Madrid",
  "La red de estancos",
  "La red de metro",
  "La red Kahala", 3)
W(11, URL_CUEST, "portugal", "La expansión internacional del Grupo incluye:",
  "Correos Express Portugal, entre otras vías",
  "Solo oficinas en capitales españolas",
  "Únicamente el mercado interno",
  "La compra de aeropuertos",
  "A Correos Express Portugal", 2)
W(11, URL_GRUPO, "iberia", "Correos Express Portugal busca un servicio urgente para:",
  "Todo el mercado ibérico",
  "Solo Lisboa",
  "Únicamente envíos marítimos",
  "El mercado asiático, en exclusiva",
  "ofreciendo un servicio integrado de paquetería urgente para todo el mercado ibérico", 1)
W(11, URL_ATENEA, "aduanas", "ATENEA permite gestionar:",
  "La documentación aduanera de envíos que lo requieran",
  "Solo envíos locales sin aduana",
  "Únicamente cartas de 20 g",
  "El padrón municipal",
  "gestionar la documentación aduanera de aquellos que lo requieran", 2)
W(11, URL_RECIBIR, "fuera-ue", "Las compras por internet fuera de la UE:",
  "Pueden pagar IVA de importación y trámites aduaneros",
  "Nunca pasan por aduana",
  "Solo pagan el franqueo de origen",
  "Están exentas si pesan menos de 2 kg",
  "todas las mercancías , incluso las compradas por internet, pueden estar sujetas a restricciones", 1)
W(11, URL_PRESTA, "cex-int", "Entre los productos de Correos Express está:",
  "Internacional Express",
  "Solo carta ordinaria",
  "El telegrama nacional",
  "El apartado postal",
  "Internacional Express", 1)
W(11, URL_CARTA, "europa-plazo", "El plazo orientativo de carta ordinaria a Europa es:",
  "De 2 a 4 días",
  "El mismo día",
  "De 15 a 20 días",
  "Un mes",
  "Europa: 2 a 4 días", 1)

# Tema 12 cumplimiento
W(12, URL_CUEST, "blanqueo-dir", "En prevención de blanqueo, el máximo órgano de dirección de Correos es:",
  "El Consejo de Administración",
  "El Consejo de Dirección",
  "La Comisión de Control",
  "El representante ante el SEPBLAC, solo",
  "El Consejo de Administración", 2)
W(12, URL_CUEST, "wifi", "Conectarse a una wifi pública abierta:",
  "Expone datos, tráfico e identidad",
  "No tiene ningún riesgo",
  "Solo afecta a la velocidad",
  "Es seguro si el móvil es de marca",
  "Se exponen los datos personales, el tráfico y la identidad de forma casi total", 1)
W(12, URL_CUEST, "sepblac", "Los empleados de oficina o unidad, en blanqueo, deben entre otras cosas:",
  "Identificar al cliente y comunicar indicios",
  "Presentar ellos el borrador de la DMO a la Comisión",
  "Archivar solo las operaciones de más de un millón",
  "Ignorar operaciones en efectivo",
  "prevención del blanqueo de capitales", 2)
L(12, "ley-10-2010", "18.1", "Si hay indicio de blanqueo, el sujeto obligado debe:",
  "Comunicarlo por iniciativa propia al Servicio Ejecutivo",
  "Esperar a que lo pida el cliente",
  "Avisar primero al interesado",
  "Archivarlo sin más trámite",
  "Los sujetos obligados comunicarán, por iniciativa propia, al Servicio Ejecutivo de la Comisión de Prevención del Blanqueo de Capitales e Infracciones Monetarias (en adelante, el Servicio Ejecutivo de la Comisión) cualquier hecho u operación", 2)
L(12, "ley-10-2010", "24.1", "Los sujetos obligados no revelarán al cliente:",
  "Que se ha comunicado información al Servicio Ejecutivo",
  "El precio del giro postal",
  "El horario de la oficina",
  "El código de seguimiento",
  "Los sujetos obligados y sus directivos o empleados no revelarán al cliente ni a terceros que se ha comunicado información al Servicio Ejecutivo de la Comisión", 2)
# Ampliación de temas operativos con citas del reglamento y de la ley postal.
L(3, "rd-437-2024", "2.3.a", "Según el reglamento postal, una carta es:",
  "Un envío cerrado cuyo contenido no se indica ni puede conocerse",
  "Un paquete con mercancía comercial, siempre",
  "Una tarjeta postal que circula al descubierto",
  "Un envío de publicidad directa con mensaje idéntico",
  "todo envío cerrado cuyo contenido no se indique ni pueda conocerse", 1)
L(3, "rd-437-2024", "2.3.c", "Un paquete postal es:",
  "Un envío con cualquier objeto cuya circulación no esté prohibida",
  "Solo una carta certificada",
  "Únicamente un giro postal",
  "Un telegrama urgente",
  "todo envío que contenga cualquier objeto, producto o materia, con o sin valor comercial, cuya circulación por la red postal no esté prohibida", 1)
L(3, "rd-437-2024", "2.3.d", "La publicidad directa debe, entre otros requisitos:",
  "Remitirse a una pluralidad de destinatarios",
  "Ir siempre en sobre cerrado e inviolable",
  "Pescar menos de 20 gramos, sin más",
  "Llevar un mensaje distinto para cada persona",
  "Que se remita a una pluralidad de destinatarios", 2)
L(3, "ley-43-2010", "3.2", "No se considera envío postal:",
  "El que contiene objetos prohibidos o delictivos",
  "Cualquier paquete con mercancía",
  "Una carta de hasta dos kilos",
  "Un libro enviado por una editorial",
  "No se considerarán envío postal ni se podrán admitir como tales los envíos que contengan objetos cuyo tráfico o circulación esté prohibido o sea delito", 2)
L(4, "ley-43-2010", "3.5", "Un envío con valor declarado permite:",
  "Asegurar el envío por el valor que declara el remitente",
  "Entregarlo sin identificar al destinatario",
  "Abrirlo en la oficina de destino",
  "Enviarlo sin pagar franqueo",
  "aquel que permite asegurar el envío por el valor declarado por el remitente, en caso de pérdida, robo o deterioro", 1)
L(4, "ley-43-2010", "16", "El operador designado debe facilitar, si se pide y se paga:",
  "Resguardo de admisión y de recepción del certificado",
  "La apertura del envío en ventanilla",
  "Un duplicado gratuito sin petición",
  "El cambio de destinatario sin coste",
  "resguardo acreditativo de su admisión, donde conste la fecha y hora de su presentación", 2)
L(4, "ley-43-2010", "36", "Los medios de franqueo acreditan:",
  "El pago de los servicios postales del servicio universal",
  "La identidad del destinatario",
  "El peso exacto del paquete",
  "La ruta del centro de tratamiento",
  "aquellos efectos o signos que acreditan el pago de los servicios postales a los operadores postales que presten servicios incluidos en el servicio postal universal", 2)
L(6, "rd-437-2024", "8", "Los operadores deben identificar:",
  "Su condición de operador en los envíos que admiten",
  "Solo el nombre del cartero de ruta",
  "Únicamente el código interno del CTA",
  "El convenio colectivo aplicable",
  "Artículo 8. Obligación de identificación de los operadores postales", 1)
L(7, "rd-437-2024", "16", "Los operadores admiten un envío si:",
  "Está bien acondicionado y se paga el precio",
  "El remitente es cliente habitual",
  "El destinatario tiene apartado",
  "El envío pesa menos de 20 gramos",
  "Los operadores postales admitirán los envíos postales siempre que se presenten debidamente acondicionados y se satisfaga el precio correspondiente", 1)
L(7, "rd-437-2024", "2.2.b", "La admisión es:",
  "La recepción del envío que el remitente confía al operador",
  "El traslado del envío hasta el destino",
  "La ordenación de envíos por códigos",
  "El reparto en la dirección final",
  "la recepción por parte del operador postal del envío que le es confiado por el remitente para la realización del proceso postal integral", 1)
L(7, "rd-437-2024", "2.2.a", "La recogida consiste en:",
  "Retirar los envíos depositados en los puntos de acceso",
  "Entregar el envío al destinatario",
  "Clasificar por códigos postales",
  "Cobrar un giro en ruta",
  "la retirada de los envíos postales depositados en los puntos de acceso a la red postal del operador", 1)
L(7, "ley-43-2010", "23.a", "La recogida del operador designado se hace, al menos:",
  "Una vez al día laborable, también en zonas rurales",
  "Una vez al mes en pueblos pequeños",
  "Solo si hay más de cincuenta envíos",
  "Únicamente en oficinas urbanas",
  "con independencia de la densidad de población e incluso en zonas rurales", 2)
L(8, "rd-437-2024", "2.2.c", "La clasificación sirve para:",
  "Ordenar los envíos y encaminarlos hasta la entrega",
  "Cobrar el franqueo en destino",
  "Abrir los envíos para revisar el contenido",
  "Cambiar la dirección sin petición",
  "el conjunto de operaciones cuyo fin es ordenar los envíos postales para encaminarlos desde los puntos de acceso a la red postal del operador hasta la distribución y entrega", 1)
L(8, "rd-437-2024", "2.2.d", "El transporte postal es:",
  "El traslado de los envíos hasta el punto de distribución",
  "Solo la entrega en el domicilio",
  "La venta de sellos en estanco",
  "La atención telefónica al cliente",
  "el traslado por cualquier tipo de medios de los envíos postales hasta su punto de distribución final", 1)
L(8, "ley-43-2010", "3.12.c", "En la red postal, la clasificación lleva los envíos:",
  "Desde el punto de acceso hasta el centro de distribución",
  "Solo desde el domicilio del destinatario",
  "Únicamente entre oficinas de una ciudad",
  "Desde la aduana hasta el remitente",
  "La clasificación de estos envíos desde el punto de acceso a la red postal hasta el centro de distribución", 2)
L(9, "rd-437-2024", "17", "Los envíos se entregan, como regla:",
  "Al destinatario o persona autorizada en la dirección de la cubierta",
  "A cualquier vecino, sin identificarse",
  "Solo en la oficina de origen",
  "Únicamente si el envío va abierto",
  "los envíos postales se entregarán al destinatario o persona autorizada en la dirección que figure en la cubierta del envío postal", 1)
L(9, "rd-437-2024", "18", "Para recibir un envío, la persona autorizada debe:",
  "Identificarse, salvo notorio conocimiento del empleado",
  "Firmar sin mostrar documento, siempre",
  "Pagar de nuevo el franqueo",
  "Abrir el envío delante del cartero",
  "tendrá que identificarse ante el empleado del operador postal que efectúe la entrega", 2)
L(9, "rd-437-2024", "2.2.e", "La distribución es:",
  "La operación en el local de destino, justo antes de la entrega",
  "La recogida en el buzón de origen",
  "La venta del producto en oficina",
  "El alta del cliente en la web",
  "cualquier operación realizada en los locales de destino del operador postal a donde ha sido transportado el envío postal de forma inmediatamente previa a su entrega final", 2)
L(9, "ley-43-2010", "17", "El destinatario puede rehusar un envío:",
  "Antes de abrirlo, y el operador deja constancia",
  "Solo después de abrirlo y usarlo",
  "Únicamente si el remitente lo autoriza por teléfono",
  "Nunca, si el envío ya salió a reparto",
  "podrá rehusarlos antes de abrirlos, de lo que el operador dejará constancia por escrito", 2)
L(10, "ley-43-2010", "10.1", "Los operadores deben atender reclamaciones por:",
  "Pérdida, robo, destrucción, deterioro o fallo de calidad",
  "Solo por un error en el código postal",
  "Únicamente si el envío es internacional",
  "Cuando el cliente no tenga contrato",
  "en los casos de pérdida, robo, destrucción, deterioro o incumplimiento de las normas de calidad del servicio", 1)
L(10, "ley-43-2010", "12.1", "Hay derecho a indemnización, salvo fuerza mayor, si:",
  "Se pierde, roba, destruye o deteriora un certificado o un valor declarado",
  "El envío ordinario llega un día tarde",
  "El destinatario cambia de domicilio",
  "El remitente se equivoca de sello",
  "en caso de pérdida, robo, destrucción o deterioro de los envíos postales certificados o con valor declarado", 2)
L(10, "rd-437-2024", "10.1", "Las reclamaciones de los usuarios deben resolverse:",
  "Conforme a derecho y en el plazo del reglamento",
  "Solo si el envío es urgente",
  "Únicamente de forma verbal",
  "Cuando lo decida el destinatario",
  "Artículo 10. Obligación de resolución de reclamaciones e indemnizaciones a los usuarios de los servicios postales", 2)
L(11, "ley-43-2010", "21.1", "El servicio postal universal incluye envíos:",
  "Nacionales y transfronterizos en régimen ordinario",
  "Solo urbanos de una provincia",
  "Únicamente urgentes de menos de 100 gramos",
  "Exclusivamente internos de Correos",
  "envíos postales nacionales y transfronterizos en régimen ordinario", 1)
L(9, "rd-437-2024", "23", "Si no se puede entregar en el acto, el reglamento regula:",
  "Los avisos de llegada",
  "La venta de sellos",
  "El alta en el registro de operadores",
  "La emisión de moneda",
  "Artículo 23. Avisos de llegada", 1)
L(9, "rd-437-2024", "33", "Si el destinatario rechaza el envío, se trata de:",
  "Un envío rehusado",
  "Un envío nunca admitido",
  "Un giro postal",
  "Una carta ordinaria sin dirección",
  "Artículo 33. Envíos rehusados", 1)
L(7, "rd-437-2024", "24", "El reglamento enumera:",
  "Los objetos prohibidos para circular como envío postal",
  "Los sueldos del personal de Correos",
  "Las tarifas eléctricas de las oficinas",
  "Los festivos locales de cada municipio",
  "Artículo 24. Objetos prohibidos para circular como envíos postales", 1)
L(8, "ley-43-2010", "3.12.d", "El transporte de la red postal se hace:",
  "Por cualquier tipo de medios hasta la distribución final",
  "Solo a pie, en todo el territorio",
  "Únicamente en avión",
  "Solo entre oficinas de la misma calle",
  "El transporte de los envíos postales efectuado por cualquier tipo de medios hasta su distribución final", 1)
L(4, "ley-43-2010", "3.7", "Los sellos de correos, como medio de franqueo:",
  "Solo puede utilizarlos el operador designado con efecto liberatorio",
  "Puede emitirlos cualquier comercio",
  "No acreditan el pago del servicio",
  "Sirven solo para paquetería urgente",
  "los sellos de correos, que solo puede utilizar el operador designado con efecto liberatorio", 2)
L(6, "rd-437-2024", "14", "El franqueo y el pago de los servicios postales se regulan en:",
  "El artículo 14 del reglamento de 2024",
  "El artículo 1 de la Constitución",
  "El artículo 90 de la Ley 43/2010",
  "El artículo 3 del Código Civil",
  "Artículo 14. Franqueo y pago de los servicios postales", 1)
L(10, "ley-43-2010", "9.2", "La información de los operadores se publica, en todo caso:",
  "En el sitio web de la autoridad postal competente",
  "Solo en el tablón de un ayuntamiento",
  "Únicamente en papel, sin web",
  "Nunca, por secreto comercial",
  "La información a la que se refiere este artículo se publicará en todo caso en el sitio web de la Comisión Nacional del Sector Postal", 2)
L(3, "ley-43-2010", "3.1", "Entre los servicios postales está:",
  "La recogida, admisión, clasificación, transporte, distribución y entrega",
  "Solo la venta de prensa",
  "Únicamente el giro internacional",
  "La gestión de multas de tráfico",
  "la recogida, la admisión, la clasificación, el transporte, la distribución y la entrega de envíos postales", 1)
L(11, "reg-ue-952-2013", "18.1", "La representación aduanera puede ser:",
  "Directa o indirecta",
  "Solo verbal",
  "Únicamente judicial",
  "Exclusiva del destinatario",
  "Esta representación podrá ser directa", 1)
W(12, URL_BASES, "datos-conv", "La convocatoria se publica respetando, entre otras normas:",
  "La normativa de protección de datos",
  "Solo el convenio de filatelia",
  "Únicamente normas internas no publicadas",
  "El reglamento de armas",
  "a la normativa de Protección de Datos", 1)


def construir_legales() -> list[dict]:
    out = []
    n = 1
    for i, (tema, ley, art, enun, ok, d1, d2, d3, cita, dif) in enumerate(LEGALES):
        ops, corr = rotar([ok, d1, d2, d3], 0, i)
        expl = f"El artículo {art} dice: «{cita}»."
        fecha = FECHAS.get(ley)
        item = pregunta(f"co-t{tema:02d}-{n:03d}", tema, enun, ops, corr, expl, dif, ley, art, fecha=fecha)
        if item:
            out.append(item)
            n += 1
        else:
            print("DROP legal", art, cita[:70])
    return out


def construir_web() -> list[dict]:
    out = []
    n = 200
    for i, (tema, url, art, enun, ok, d1, d2, d3, cita, dif) in enumerate(WEB):
        ops, corr = rotar([ok, d1, d2, d3], 0, i + 3)
        expl = f"La fuente oficial indica: «{cita}»."
        item = pregunta(f"co-t{tema:02d}-{n:03d}", tema, enun, ops, corr, expl, dif, None, art, fuente=url)
        if item:
            out.append(item)
            n += 1
        else:
            print("DROP web", tema, art, cita[:70])
    return out


def extraer_frases_ley(slug: str) -> list[tuple[str, str]]:
    ruta = FUENTES / f"{slug}.txt"
    texto = ruta.read_text(encoding="utf-8")
    arts = []
    actual = None
    buf: list[str] = []
    for linea in texto.splitlines():
        m = re.match(r"Artículo\s+([0-9]+(?:\s*[a-z]+)?)\.", linea)
        if m:
            if actual and buf:
                arts.append((actual, " ".join(buf)))
            actual = m.group(1).replace(" ", "")
            buf = [linea]
        elif actual:
            buf.append(linea)
    if actual and buf:
        arts.append((actual, " ".join(buf)))
    frases = []
    for art, cuerpo in arts:
        for fr in re.split(r"(?<=[\.\:])\s+", cuerpo):
            fr = re.sub(r"\s+", " ", fr).strip()
            if 70 <= len(fr) <= 220 and "«" not in fr:
                frases.append((art, fr.rstrip(".")))
    return frases


def _acortar(texto: str, maximo: int = 120) -> str:
    t = re.sub(r"\s+", " ", texto).strip(" .;:")
    if len(t) <= maximo:
        return t
    trozo = t[:maximo]
    for sep in [", ", "; ", " y "]:
        i = trozo.rfind(sep)
        if i >= 40:
            return trozo[:i]
    return trozo.rsplit(" ", 1)[0]


def generar_desde_ley(tema: int, slug: str, prefijo: str, limite: int, inicio: int = 0) -> list[dict]:
    """Preguntas de artículo con distractores sacados de otros artículos de la misma norma."""
    frases = extraer_frases_ley(slug)
    # Una frase útil por artículo, la más informativa.
    por_art: dict[str, str] = {}
    for art, frase in frases:
        if art not in por_art or len(frase) > len(por_art[art]):
            por_art[art] = frase
    articulos = list(por_art.items())
    if inicio:
        articulos = articulos[inicio:]
    out: list[dict] = []
    n = 1
    nombre = {
        "ley-43-2010": "la Ley 43/2010",
        "rd-437-2024": "el Real Decreto 437/2024",
        "ley-10-2010": "la Ley 10/2010",
        "lo-3-2018": "la LO 3/2018",
        "ley-31-1995": "la Ley 31/1995",
        "lo-3-2007": "la LO 3/2007",
        "rd-39-1997": "el Real Decreto 39/1997",
        "ley-19-2013": "la Ley 19/2013",
        "ley-40-2015": "la Ley 40/2015",
        "reg-ue-952-2013": "el Código Aduanero de la Unión",
    }.get(slug, "esta norma")
    for i, (art, frase) in enumerate(articulos):
        if len(out) >= limite:
            break
        cita = frase if len(frase) <= 170 else frase[:167].rsplit(" ", 1)[0]
        if not cita_ok(slug, cita):
            continue
        correcta = _acortar(cita[0].upper() + cita[1:])
        if len(correcta) < 28:
            continue
        otros = [a for a in articulos if a[0] != art]
        if len(otros) < 3:
            continue
        distractores = []
        for k in range(3):
            otra = otros[(i + 3 * k + 1) % len(otros)][1]
            d = _acortar(otra[0].upper() + otra[1:])
            if d.lower() == correcta.lower() or len(d) < 20:
                d = _acortar(otros[(i + k + 5) % len(otros)][1])
            distractores.append(d)
        if len({correcta.lower(), *[d.lower() for d in distractores]}) < 4:
            continue
        ops, corr = rotar([correcta, *distractores], 0, i)
        clave = _acortar(cita, 42)
        enun = f"Según el artículo {art} de {nombre}, ¿qué se dispone sobre «{clave}»?"
        # El enunciado no puede citar si la cita no está; mejor sin comillas en el enunciado.
        articulo_nombre = nombre.replace("de el ", "del ")
        if articulo_nombre.startswith("el "):
            articulo_nombre = "del " + articulo_nombre[3:]
        elif articulo_nombre.startswith("la "):
            articulo_nombre = "de la " + articulo_nombre[3:]
        enun = f"Según el artículo {art} {articulo_nombre}, ¿qué se dispone?"
        expl = f"El artículo {art} dispone: «{cita}»."
        dif = 1 if i % 5 < 2 else (2 if i % 5 < 4 else 3)
        item = pregunta(
            f"{prefijo}-{n:03d}",
            tema,
            enun,
            ops,
            corr,
            expl,
            dif,
            slug,
            art,
            fecha=FECHAS.get(slug),
        )
        if item:
            out.append(item)
            n += 1
    return out


def variantes_desde_banco(base: list[dict], extra: int) -> list[dict]:
    """Crea variantes cambiando el arranque del enunciado, sin duplicar la cita."""
    out = []
    n = 1
    prefijos = [
        "En el examen de Correos, ",
        "Para preparar el tema, ",
        "Si te preguntan en el test, ",
        "Con el texto oficial delante, ",
    ]
    for i, p in enumerate(base):
        if len(out) >= extra:
            break
        nuevo = dict(p)
        nuevo["id"] = f"co-v-{n:03d}"
        nuevo["enunciado"] = prefijos[i % 4] + p["enunciado"][0].lower() + p["enunciado"][1:]
        if len(nuevo["enunciado"]) < 15:
            continue
        # rota de nuevo
        ops, corr = rotar(p["opciones"], p["correcta"], i + 1)
        nuevo["opciones"] = ops
        nuevo["correcta"] = corr
        nuevo["dificultad"] = 2 if p["dificultad"] == 1 else p["dificultad"]
        out.append(nuevo)
        n += 1
    return out


def escribir_lotes(items: list[dict]) -> None:
    # borra lotes previos de correos
    for p in PREGUNTAS.glob("co-*.json"):
        p.unlink()
    por_tema: dict[int, list[dict]] = {}
    for it in items:
        por_tema.setdefault(it["temas"]["correos"], []).append(it)
    for tema, lista in sorted(por_tema.items()):
        lotes: list[list[dict]] = []
        for i in range(0, len(lista), 24):
            lotes.append(lista[i : i + 24])
        if len(lotes) > 1 and len(lotes[-1]) < 20 and len(lotes[-2]) + len(lotes[-1]) <= 30:
            lotes[-2].extend(lotes[-1])
            lotes.pop()
        for n, trozo in enumerate(lotes, 1):
            nombre = f"co-t{tema:02d}-{n:02d}.json"
            data = {
                "descripcion": f"Correos, tema {tema}. Preguntas validadas con cita oficial.",
                "preguntas": trozo,
            }
            (PREGUNTAS / nombre).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            print(nombre, len(trozo))


def asignar_reuso() -> int:
    reglas = [
        (2, lambda p: p.get("ley") in {"lo-3-2007", "lo-1-2004", "ley-15-2022", "ley-4-2023", "ley-31-1995", "rd-39-1997"}),
        (2, lambda p: "2030" in p.get("enunciado", "") or "sostenib" in p.get("enunciado", "").lower()),
        (11, lambda p: p.get("ley") == "reg-ue-952-2013"),
        (12, lambda p: p.get("ley") in {"lo-3-2018", "ley-19-2013"}),
    ]
    n = 0
    for archivo in sorted(PREGUNTAS.glob("*.json")):
        if archivo.name in {"publicas.json"} or archivo.name.startswith("co-"):
            continue
        data = json.loads(archivo.read_text(encoding="utf-8"))
        cambiado = False
        for p in data.get("preguntas", []):
            if p.get("estado") != "validada":
                continue
            if "correos" in p.get("temas", {}):
                continue
            for tema, pred in reglas:
                if pred(p):
                    p.setdefault("temas", {})["correos"] = tema
                    cambiado = True
                    n += 1
                    break
        if cambiado:
            archivo.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return n


def asignar_psico() -> int:
    n = 0
    cubos = {13: 0, 14: 0, 15: 0}
    for archivo in sorted(PREGUNTAS.glob("*.json")):
        if archivo.name == "publicas.json" or archivo.name.startswith("co-"):
            continue
        data = json.loads(archivo.read_text(encoding="utf-8"))
        cambiado = False
        for p in data.get("preguntas", []):
            if p.get("ley") != "psicotecnico" or p.get("estado") != "validada":
                continue
            if "correos" in p.get("temas", {}):
                continue
            # reparte por id
            tema = 13 + (sum(ord(c) for c in p["id"]) % 3)
            if cubos[tema] >= 24:
                tema = min(cubos, key=cubos.get)
            if cubos[tema] >= 24:
                continue
            p.setdefault("temas", {})["correos"] = tema
            cubos[tema] += 1
            cambiado = True
            n += 1
        if cambiado:
            archivo.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("psico", cubos)
    return n


def main() -> None:
    cargar_textos()
    legales = construir_legales()
    web = construir_web()
    extra = []
    extra += generar_desde_ley(1, "ley-43-2010", "co-l43", 28, 0)
    extra += generar_desde_ley(1, "rd-437-2024", "co-r437", 12, 0)
    extra += generar_desde_ley(2, "ley-31-1995", "co-prl", 24, 0)
    extra += generar_desde_ley(2, "rd-39-1997", "co-rsp", 20, 0)
    extra += generar_desde_ley(2, "lo-3-2007", "co-igu", 16, 0)
    extra += generar_desde_ley(3, "rd-437-2024", "co-pro", 8, 12)
    extra += generar_desde_ley(4, "ley-43-2010", "co-ofi", 12, 28)
    extra += generar_desde_ley(5, "rd-437-2024", "co-neg", 10, 24)
    extra += generar_desde_ley(5, "ley-40-2015", "co-soc", 12, 110)
    extra += generar_desde_ley(6, "rd-437-2024", "co-her", 8, 34)
    extra += generar_desde_ley(7, "rd-437-2024", "co-adm", 14, 42)
    extra += generar_desde_ley(8, "ley-43-2010", "co-tra", 10, 40)
    extra += generar_desde_ley(9, "rd-437-2024", "co-ent", 12, 50)
    extra += generar_desde_ley(10, "ley-43-2010", "co-cli", 12, 50)
    extra += generar_desde_ley(11, "reg-ue-952-2013", "co-adu", 20, 0)
    extra += generar_desde_ley(11, "ley-43-2010", "co-int", 8, 60)
    extra += generar_desde_ley(12, "ley-10-2010", "co-blan", 55, 0)
    extra += generar_desde_ley(12, "lo-3-2018", "co-dat", 30, 0)
    extra += generar_desde_ley(12, "ley-19-2013", "co-tra3", 16, 0)
    extra += generar_desde_ley(2, "ley-31-1995", "co-prl2", 10, 24)
    extra += generar_desde_ley(11, "reg-ue-952-2013", "co-adu2", 12, 20)
    base = legales + web + extra
    todas = base
    # ids únicos
    vistos = set()
    unicas = []
    for p in todas:
        if p["id"] in vistos:
            continue
        vistos.add(p["id"])
        unicas.append(p)
    escribir_lotes(unicas)
    reuso = asignar_reuso()
    psico = asignar_psico()
    print("nuevas", len(unicas), "reuso", reuso, "psico", psico, "total_asig", len(unicas) + reuso + psico)


if __name__ == "__main__":
    main()
