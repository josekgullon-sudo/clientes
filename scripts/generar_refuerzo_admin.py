#!/usr/bin/env python3
"""Refuerzo de Administrativo AGE, Justicia y Agente de Hacienda."""
from lib_refuerzo import escribir, pregunta

def P(**kw):
    return pregunta(**kw)

def dump(nombre, desc, qs):
    escribir(nombre, desc, qs)
    print(nombre, len(qs))

AA = lambda n: {"admin-age": n}
JU = lambda tp, aj=None: {"tramitacion-procesal": tp, **({"auxilio-judicial": aj} if aj else {})}

admin = []

# T16 fuentes: 4 más
for i, row in enumerate([
    ("constitucion", "9.3", "2026-05-20", "La Constitución garantiza, entre otros, el principio de:",
     ["Jerarquía normativa", "Unidad de mercado europea", "Libre designación de jueces", "Inmunidad de la Administración"],
     0, "la jerarquía normativa", "El artículo 9.3 enumera la jerarquía normativa.", 1, AA(16)),
    ("ley-40-2015", "128.2", "2024-08-22", "Las fundaciones del sector público estatal:",
     ["No podrán ejercer potestades públicas", "Ejercen siempre potestades públicas", "Dictan reglamentos", "Nombran funcionarios"],
     0, "Las fundaciones no podrán ejercer potestades públicas", "Las fundaciones no ejercen potestades públicas.", 2, AA(16)),
    ("constitucion", "103.1", "2026-05-20", "La Administración Pública actúa con sometimiento pleno:",
     ["A la ley y al Derecho", "Solo a los reglamentos internos", "Solo a las instrucciones verbales", "Solo a la costumbre"],
     0, "con sometimiento pleno a la ley y al Derecho", "El artículo 103.1 impone ese sometimiento.", 1, AA(16)),
    ("ley-40-2015", "47.1", "2024-08-22", "Los convenios no podrán tener por objeto:",
     ["Prestaciones propias de los contratos", "Fines comunes entre Administraciones", "Colaboración con universidades públicas", "Acuerdos con sujetos privados para un fin común"],
     0, "Los convenios no podrán tener por objeto prestaciones propias de los contratos", "Si hay prestación contractual, rige la LCSP.", 2, AA(16)),
], 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif, temas = row
    admin.append(P(id=f"aa-t16-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=temas, fecha=fecha))

# T20 actividad
for i, row in enumerate([
    ("ley-40-2015", "3.1", "Las Administraciones sirven con objetividad:",
     ["Los intereses generales", "Solo los intereses del Gobierno", "Solo los de sus funcionarios", "Solo los de los contratistas"],
     0, "Las Administraciones Públicas sirven con objetividad los intereses generales", "El servicio objetivo a los intereses generales es principio básico.", 1),
    ("ley-40-2015", "3.1", "Entre los principios de actuación figura:",
     ["Eficacia, jerarquía, descentralización, desconcentración y coordinación", "Arbitrariedad y secreto", "Unidad de caja privada", "Libre disposición de fondos"],
     0, "eficacia, jerarquía, descentralización, desconcentración y coordinación", "El artículo 3.1 enumera esos principios.", 1),
    ("ley-40-2015", "3.1.a", "Uno de los principios de relación con los ciudadanos es:",
     ["Servicio efectivo a los ciudadanos", "Servicio solo a empresas", "Silencio como regla de oro", "Proximidad solo digital"],
     0, "Servicio efectivo a los ciudadanos", "El servicio efectivo es principio de actuación.", 1),
    ("ley-40-2015", "3.1.b", "También deben respetar:",
     ["Simplicidad, claridad y proximidad a los ciudadanos", "Oscuridad y lejanía", "Complejidad deliberada", "Opacidad"],
     0, "Simplicidad, claridad y proximidad a los ciudadanos", "Claridad y proximidad son principios.", 1),
    ("ley-40-2015", "3.1.c", "La actuación administrativa debe respetar:",
     ["Participación, objetividad y transparencia", "Secreto y parcialidad", "Improvisación", "Discrecionalidad absoluta"],
     0, "Participación, objetividad y transparencia de la actuación administrativa", "Transparencia y objetividad son exigibles.", 1),
    ("ley-40-2015", "128.2", "Las actividades propias de las fundaciones del sector público estatal se realizan:",
     ["Sin ánimo de lucro, para fines de interés general", "Con ánimo de lucro siempre", "Para repartir dividendos", "Para ejercer policía"],
     0, "las realizadas, sin ánimo de lucro, para el cumplimiento de fines de interés general", "No hay ánimo de lucro.", 2),
    ("constitucion", "103.2", "Los órganos de la Administración del Estado son creados, regidos y coordinados:",
     ["De acuerdo con la ley", "Por decreto verbal", "Por costumbre", "Por cada funcionario"],
     0, "Los órganos de la Administración del Estado son creados, regidos y coordinados de acuerdo con la ley", "Rige la reserva de ley organizativa.", 1),
    ("ley-40-2015", "47.1", "Son convenios los acuerdos con efectos jurídicos adoptados para:",
     ["Un fin común", "Un precio de mercado", "Una sanción", "Una expropiación"],
     0, "para un fin común", "El convenio persigue un fin común.", 2),
    ("ley-40-2015", "47.1", "No son convenios los protocolos que:",
     ["Comporten meras declaraciones de intención sin compromisos exigibles", "Creen obligaciones jurídicas concretas", "Tengan efectos jurídicos plenos", "Sean contratos de obras"],
     0, "los Protocolos Generales de Actuación o instrumentos similares que comporten meras declaraciones de intención", "Sin compromisos exigibles no hay convenio.", 3),
    ("ley-40-2015", "128.1", "Una fundación es del sector público estatal si, entre otros casos:",
     ["La mayoría de derechos de voto del patronato corresponde a representantes públicos estatales", "Su sede está en Madrid", "Tiene más de diez empleados", "Publica una memoria"],
     0, "La mayoría de derechos de voto en su patronato corresponda a representantes de la Administración General del Estado", "El control del patronato es un criterio.", 3),
    ("ley-39-2015", "34.1", "Los actos administrativos se producen:",
     ["Por el órgano competente, de oficio o a instancia del interesado", "Por cualquier empleado", "Solo a instancia de parte", "Solo de oficio"],
     0, "se producirán por el órgano competente ajustándose a los requisitos y al procedimiento establecido", "Competencia y procedimiento son requisitos.", 1),
    ("ley-39-2015", "34.2", "El contenido de los actos debe ser:",
     ["Determinado y adecuado a sus fines", "Indeterminado", "Secreto siempre", "Verbal siempre"],
     0, "será determinado y adecuado a los fines de aquéllos", "El contenido no puede ser indeterminado.", 1),
    ("ley-40-2015", "3.1.d", "También es principio de actuación:",
     ["Racionalización y agilidad de los procedimientos", "Lentitud deliberada", "Duplicar trámites", "Evitar la gestión"],
     0, "Racionalización y agilidad de los procedimientos administrativos y de las actividades materiales de gestión", "Agilidad y racionalización son principios.", 1),
    ("constitucion", "103.3", "La ley regulará el acceso a la función pública de acuerdo con:",
     ["Los principios de mérito y capacidad", "La libre designación política", "La antigüedad exclusiva", "El sorteo"],
     0, "el acceso a la función pública de acuerdo con los principios de mérito y capacidad", "Mérito y capacidad son constitucionales.", 1),
    ("ley-40-2015", "128.2", "En la denominación de estas fundaciones debe figurar:",
     ["«fundación del sector público» o «F.S.P.»", "Solo el nombre comercial", "La palabra «empresa»", "Ninguna mención especial"],
     0, "deberá figurar necesariamente la indicación «fundación del sector público» o su abreviatura «F.S.P.»", "La denominación es obligatoria.", 2),
    ("ley-40-2015", "3.1", "Las Administraciones actúan con sometimiento pleno a:",
     ["La Constitución, a la Ley y al Derecho", "Solo a las circulares", "Solo a la costumbre", "Solo a los planes internos"],
     0, "con sometimiento pleno a la Constitución, a la Ley y al Derecho", "El sometimiento es pleno.", 1),
], 1):
    ley, art, enun, ops, corr, cita, expl, dif = row
    fecha = {"constitucion": "2026-05-20", "ley-40-2015": "2024-08-22", "ley-39-2015": "2024-11-07"}[ley]
    admin.append(P(id=f"aa-t20-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(20), fecha=fecha))

# T21 responsabilidad
for i, row in enumerate([
    ("32.1", "Los particulares tienen derecho a ser indemnizados de toda lesión que sea consecuencia:",
     ["Del funcionamiento normal o anormal de los servicios públicos", "Solo de un delito del funcionario", "Solo de fuerza mayor", "Solo de un contrato privado"],
     0, "siempre que la lesión sea consecuencia del funcionamiento normal o anormal de los servicios públicos",
     "La responsabilidad cubre funcionamiento normal o anormal.", 1),
    ("32.1", "No hay derecho a indemnización en casos de:",
     ["Fuerza mayor o daños que el particular deba soportar", "Cualquier daño menor", "Cualquier retraso", "Cualquier molestia"],
     0, "salvo en los casos de fuerza mayor o de daños que el particular tenga el deber jurídico de soportar",
     "Fuerza mayor y deber de soportar excluyen la indemnización.", 2),
    ("32.1", "La anulación de un acto:",
     ["No presupone por sí misma derecho a indemnización", "Genera siempre indemnización automática", "Impide reclamar", "Obliga a dimitir al órgano"],
     0, "no presupone, por sí misma, derecho a la indemnización",
     "Anular no equivale a indemnizar.", 2),
    ("32.2", "El daño alegado habrá de ser:",
     ["Efectivo, evaluable económicamente e individualizado", "Hipotético y general", "Solo moral no evaluable", "Futuro e incierto siempre"],
     0, "el daño alegado habrá de ser efectivo, evaluable económicamente e individualizado",
     "Esos tres requisitos son legales.", 1),
    ("32.7", "La responsabilidad patrimonial del Estado por el funcionamiento de la Administración de Justicia se rige por:",
     ["La Ley Orgánica del Poder Judicial", "El Código Civil exclusivamente", "La Ley de Contratos", "El Estatuto de los Trabajadores"],
     0, "se regirá por la Ley Orgánica 6/1985, de 1 de julio, del Poder Judicial",
     "La justicia tiene régimen específico en la LOPJ.", 2),
    ("32.3", "También cabe indemnización por actos legislativos de naturaleza no expropiatoria:",
     ["Cuando así lo establezca el propio acto legislativo", "Siempre y en todo caso", "Nunca", "Solo si lo pide el Defensor del Pueblo"],
     0, "cuando así se establezca en los propios actos legislativos y en los términos que en ellos se especifiquen",
     "Hace falta previsión en el propio acto legislativo.", 3),
    ("33", "Si varias Administraciones concurren en el daño, la responsabilidad puede ser:",
     ["Concurrente, según el artículo 33", "Siempre exclusiva del Estado", "Siempre del municipio", "Inexistente"],
     0, "Responsabilidad concurrente de las Administraciones Públicas",
     "El artículo 33 regula la concurrencia.", 2),
    ("32.4", "Si el daño deriva de una ley declarada inconstitucional, procede indemnizar cuando el particular:",
     ["Obtuvo sentencia firme desestimatoria habiendo alegado esa inconstitucionalidad", "No recurrió nunca", "Aceptó el acto sin más", "Pidió solo una queja"],
     0, "cuando el particular haya obtenido, en cualquier instancia, sentencia firme desestimatoria de un recurso contra la actuación administrativa que ocasionó el daño",
     "Hay requisitos procesales estrictos.", 3),
    ("32.5.a", "Si el daño deriva de una norma contraria al Derecho de la UE, la norma ha de:",
     ["Tener por objeto conferir derechos a los particulares", "Ser un reglamento interno", "Carecer de destinatarios", "Ser una recomendación"],
     0, "La norma ha de tener por objeto conferir derechos a los particulares",
     "Es uno de los tres requisitos del apartado 5.", 3),
    ("32.5.b", "Además, el incumplimiento del Derecho de la UE ha de estar:",
     ["Suficientemente caracterizado", "Apenas insinuado", "Basado en un rumor", "Pendiente de recurso"],
     0, "El incumplimiento ha de estar suficientemente caracterizado",
     "El incumplimiento debe estar caracterizado.", 3),
    ("32.5.c", "También debe existir:",
     ["Relación de causalidad directa entre el incumplimiento y el daño", "Solo una coincidencia temporal", "Una mera sospecha", "Un daño hipotético"],
     0, "Ha de existir una relación de causalidad directa entre el incumplimiento de la obligación impuesta a la Administración responsable por el Derecho de la Unión Europea y el daño sufrido por los particulares",
     "La causalidad directa es requisito.", 3),
    ("32.9", "La responsabilidad por daños en la ejecución de contratos se determina:",
     ["Por el procedimiento de la Ley de Procedimiento Administrativo Común", "Solo ante el orden social", "Solo por arbitraje privado", "Sin procedimiento"],
     0, "Se seguirá el procedimiento previsto en la Ley de Procedimiento Administrativo Común de las Administraciones Públicas",
     "El procedimiento es el de la Ley 39/2015, con especialidades contractuales.", 2),
    ("34.1", "No son indemnizables los daños que se deriven de hechos:",
     ["Que no se hubieran podido prever o evitar según el estado de la ciencia", "Cualesquiera, aunque fueran previsibles", "Solo los causados por dolo", "Solo los de cuantía inferior a 100 euros"],
     0, "No serán indemnizables los daños que se deriven de hechos o circunstancias que no se hubiesen podido prever o evitar según el estado de los conocimientos de la ciencia o de la técnica existentes en el momento de producción de aquéllos",
     "El riesgo del desarrollo puede excluir la indemnización.", 3),
    ("34.3", "La cuantía de la indemnización se calcula con referencia:",
     ["Al día en que la lesión efectivamente se produjo", "Al día de la sentencia siempre", "Al día de la reclamación", "Al día del pago"],
     0, "La cuantía de la indemnización se calculará con referencia al día en que la lesión efectivamente se produjo",
     "La fecha de la lesión fija el cálculo, sin perjuicio de actualizaciones.", 2),
    ("36.2", "Tras indemnizar, la Administración exigirá de oficio a sus autoridades y personal:",
     ["La responsabilidad en que hubieran incurrido por dolo, culpa o negligencia graves", "Nada, porque responde solo el patrimonio público", "Solo una amonestación verbal", "La dimisión automática"],
     0, "la Administración correspondiente, cuando hubiere indemnizado a los lesionados, exigirá de oficio en vía administrativa de sus autoridades y demás personal a su servicio la responsabilidad en que hubieran incurrido por dolo, o culpa o negligencia graves",
     "Hay acción de regreso por dolo o culpa grave.", 3),
    ("32.8", "Cuando el Tribunal Constitucional declare funcionamiento anormal en amparo, el importe lo fija:",
     ["El Consejo de Ministros", "El propio recurrente", "El Defensor del Pueblo", "El municipio"],
     0, "El Consejo de Ministros fijará el importe de las indemnizaciones que proceda abonar",
     "El Consejo de Ministros fija esas indemnizaciones.", 3),
    ("32.2", "El daño debe estar individualizado con relación a:",
     ["Una persona o grupo de personas", "Toda la población siempre", "Solo las empresas", "Solo el Estado"],
     0, "individualizado con relación a una persona o grupo de personas",
     "No basta un daño genérico.", 1),
    ("32.1", "El derecho a indemnización corresponde a:",
     ["Los particulares", "Solo los funcionarios", "Solo las Administraciones", "Solo los concesionarios"],
     0, "Los particulares tendrán derecho a ser indemnizados por las Administraciones Públicas correspondientes",
     "El titular es el particular lesionado.", 1),
], 1):
    art, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t21-r{i:02d}", ley="ley-40-2015", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(21), fecha="2024-08-22"))

dump("aa-refuerzo-01.json", "Administrativo AGE. Refuerzo de temas flojos. Lote 1.", admin[:30])
dump("aa-refuerzo-02.json", "Administrativo AGE. Refuerzo de temas flojos. Lote 2.", admin[30:])
print("admin parcial", len(admin))
