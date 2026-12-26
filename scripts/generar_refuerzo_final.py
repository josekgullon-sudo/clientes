#!/usr/bin/env python3
"""Cierra los temas que siguen por debajo de 25."""
from lib_refuerzo import escribir, pregunta

def P(**kw):
    return pregunta(**kw)

def dump(n, d, qs):
    escribir(n, d, qs)
    print(n, len(qs))

AA = lambda n: {"admin-age": n}
JU = lambda tp, aj: {"tramitacion-procesal": tp, "auxilio-judicial": aj}
TP = lambda n: {"tramitacion-procesal": n}
AE = lambda n: {"agente-aeat": n}

# Admin T28, T32, T34, T35, T36
admin = []
t28 = [
    ("ley-53-1984", "1.1", "2025-12-16", "Como regla, el personal público no puede compatibilizar su actividad con:",
     ["Un segundo puesto en el sector público, salvo excepciones legales", "Cualquier actividad privada inocua", "La docencia autorizada", "La administración del propio patrimonio"],
     0, "no podrá compatibilizar sus actividades con el desempeño, por sí o mediante sustitución, de un segundo puesto de trabajo, cargo o actividad en el sector público, salvo en los supuestos previstos en la misma",
     "La regla es un solo puesto público.", 1),
    ("ley-53-1984", "1.2", "2025-12-16", "Salvo excepciones, no se puede percibir:",
     ["Más de una remuneración con cargo a presupuestos públicos", "Ninguna retribución", "Solo pagas extras", "Solo dietas"],
     0, "no se podrá percibir, salvo en los supuestos previstos en esta Ley, más de una remuneración con cargo a los presupuestos de las Administraciones Públicas",
     "La ley limita la doble remuneración pública.", 2),
    ("ley-53-1984", "1.3", "2025-12-16", "Es incompatible cualquier actividad que pueda:",
     ["Impedir el cumplimiento de los deberes o comprometer la imparcialidad", "Mejorar la formación", "Aumentar la experiencia", "Facilitar el servicio"],
     0, "que pueda impedir o menoscabar el estricto cumplimiento de sus deberes o comprometer su imparcialidad o independencia",
     "El límite es el deber y la imparcialidad.", 1),
    ("rd-33-1986", "6.a", "2025-12-17", "Es falta muy grave:",
     ["El incumplimiento del deber de fidelidad a la Constitución", "Llegar cinco minutos tarde una vez", "Pedir un día de asuntos propios", "Usar el correo corporativo"],
     0, "El incumplimiento del deber de fidelidad a la Constitución en el ejercicio de la Función Pública",
     "La fidelidad constitucional es deber esencial.", 2),
    ("rd-33-1986", "6.b", "2025-12-17", "También es falta muy grave:",
     ["Toda actuación que suponga discriminación", "Un error material leve", "Una consulta al superior", "Una sugerencia de mejora"],
     0, "Toda actuación que suponga discriminación por razón de raza, sexo, religión, lengua, opinión, lugar de nacimiento, vecindad",
     "La discriminación es falta muy grave.", 1),
    ("constitucion", "103.3", "2026-05-20", "La ley regulará el sistema de:",
     ["Incompatibilidades y las garantías de imparcialidad", "Libre pluriempleo", "Inmunidad disciplinaria", "Designación hereditaria"],
     0, "el sistema de incompatibilidades y las garantías para la imparcialidad en el ejercicio de sus funciones",
     "La Constitución remite incompatibilidades a la ley.", 1),
    ("ley-53-1984", "1.1", "2025-12-16", "A efectos de esta Ley, es actividad del sector público la de:",
     ["El personal de todas las Administraciones, incluida la de Justicia", "Solo las empresas privadas", "Solo los autónomos", "Solo las ONG"],
     0, "de todas las Administraciones Públicas, incluida la Administración de Justicia",
     "El ámbito incluye la Administración de Justicia.", 2),
]
for i, row in enumerate(t28, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t28-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(28), fecha=fecha))

t32 = [
    ("26.1", "La programación presupuestaria se rige, entre otros, por los principios de:",
     ["Estabilidad, sostenibilidad, plurianualidad y transparencia", "Opacidad y anualidad exclusiva", "Libre disposición", "Improvisación"],
     0, "estabilidad presupuestaria, sostenibilidad financiera, plurianualidad, transparencia",
     "El artículo 26.1 enumera esos principios.", 1),
    ("32", "Los Presupuestos Generales del Estado son:",
     ["La expresión cifrada, conjunta y sistemática de derechos y obligaciones del ejercicio", "Un listado de subvenciones", "Un plan de empleo", "Un inventario de bienes"],
     0, "Los Presupuestos Generales del Estado constituyen la expresión cifrada, conjunta y sistemática de los derechos y obligaciones a liquidar durante el ejercicio",
     "Esa es la definición legal.", 1),
    ("34.1", "El ejercicio presupuestario coincide con:",
     ["El año natural", "El año escolar", "La legislatura", "El semestre"],
     0, "El ejercicio presupuestario coincidirá con el año natural",
     "El ejercicio es el año natural.", 1),
    ("26.2", "Los actos que afecten a gastos públicos deben supeditarse a:",
     ["Las disponibilidades presupuestarias y los escenarios plurianuales", "La voluntad del gestor", "El remanente de tesorería libre", "Un acuerdo verbal"],
     0, "supeditarse de forma estricta a las disponibilidades presupuestarias y a los límites de los escenarios presupuestarios plurianuales",
     "No hay gasto sin cobertura presupuestaria.", 2),
    ("73.1", "La primera fase de la gestión del gasto es:",
     ["La aprobación del gasto", "El pago material", "La ordenación del pago", "El reconocimiento de la obligación"],
     0, "a) Aprobación del gasto.", "La aprobación abre el procedimiento.", 1),
]
for i, row in enumerate(t32, 1):
    art, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t32-r{i:02d}", ley="ley-47-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(32), fecha="2026-09-30"))

t34 = [
    ("73.2", "La aprobación del gasto es el acto que:",
     ["Autoriza un gasto y reserva crédito", "Paga al acreedor", "Reconoce la obligación", "Cierra el ejercicio"],
     0, "La aprobación es el acto mediante el cual se autoriza la realización de un gasto determinado por una cuantía cierta o aproximada, reservando a tal fin la totalidad o parte de un crédito presupuestario",
     "Aprobar es autorizar y reservar crédito.", 1),
    ("73.2", "La aprobación inicia la ejecución del gasto y:",
     ["No implica relaciones con terceros ajenos a la Hacienda", "Obliga ya al pago", "Crea un contrato", "Extingue el crédito"],
     0, "sin que implique relaciones con terceros ajenos a la Hacienda Pública estatal o a la Seguridad Social",
     "Aprobar no vincula aún a terceros.", 2),
    ("73.3", "El compromiso es el acto que:",
     ["Acuerda realizar gastos previamente aprobados por un importe determinado o determinable", "Aprueba el presupuesto", "Ordena el pago material", "Liquida el tributo"],
     0, "El compromiso es el acto mediante el cual se acuerda, tras el cumplimiento de los trámites legalmente establecidos, la realización de gastos previamente aprobados, por un importe determinado o determinable",
     "El compromiso concreta el gasto aprobado.", 2),
    ("74.1", "Salvo reserva al Consejo de Ministros, aprueban y comprometen gastos:",
     ["Los Ministros y titulares de órganos con dotación diferenciada", "Cualquier funcionario", "El Tribunal de Cuentas", "Los interventores en exclusiva"],
     0, "Corresponde a los Ministros y a los titulares de los demás órganos del Estado con dotaciones diferenciadas en los Presupuestos Generales del Estado aprobar y comprometer los gastos propios de sus presupuestos",
     "La competencia ordinaria es ministerial.", 2),
    ("73.1.d", "Una fase de la gestión del gasto es:",
     ["La ordenación del pago", "La aprobación de la ley de presupuestos", "La liquidación del IRPF", "La fiscalización previa del TC"],
     0, "d) Ordenación del pago.", "Ordenar el pago es una fase legal.", 1),
    ("73.1.e", "La última fase de la gestión del gasto es:",
     ["El pago material", "La aprobación", "El compromiso", "La prórroga"],
     0, "e) Pago material.", "El pago material cierra las fases.", 1),
    ("73.1.c", "Otra fase es:",
     ["El reconocimiento de la obligación", "La elaboración del proyecto de ley", "La enmienda parlamentaria", "La cuenta general"],
     0, "c) Reconocimiento de la obligación.", "Reconocer la obligación es fase de ejecución.", 1),
    ("74.1", "Los Ministros pueden fijar límites por debajo de los cuales esas competencias corresponden a:",
     ["Secretarios de Estado y Subsecretario", "Los alcaldes", "Los jueces", "Los sindicatos"],
     0, "fijar los límites por debajo de los cuales las citadas competencias corresponderán, en su ámbito respectivo, a los Secretarios de Estado y Subsecretario del departamento",
     "Cabe desconcentración interna.", 3),
]
for i, row in enumerate(t34, 1):
    art, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t34-r{i:02d}", ley="ley-47-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(34), fecha="2026-09-30"))

t35 = [
    ("rd-462-2002", "3.1", "2025-12-18", "Son comisiones de servicio con derecho a indemnización los cometidos:",
     ["Que deban desempeñarse fuera del término municipal de la residencia oficial", "Dentro de la misma oficina", "En el propio domicilio", "Durante las vacaciones"],
     0, "que deba desempeñar fuera del término municipal donde radique su residencia oficial",
     "La comisión exige salir del término de residencia oficial.", 1),
    ("rd-462-2002", "2.1.a", "2025-12-18", "El RD 462/2002 se aplica, entre otros, a:",
     ["El personal civil y militar de la AGE y sus organismos", "Solo el personal laboral privado", "Solo los altos cargos autonómicos", "Solo los jueces"],
     0, "El personal, civil y militar, que presta servicios en la Administración General del Estado y los Organismos públicos vinculados o dependientes de ella",
     "El ámbito incluye personal civil y militar de la AGE.", 1),
    ("rd-462-2002", "3.1", "2025-12-18", "No es comisión de servicio el desplazamiento habitual:",
     ["Desde la residencia autorizada hasta el centro de trabajo", "A otra provincia por orden de servicio", "Al extranjero por comisión", "A un municipio distinto por un cometido especial"],
     0, "en ningún caso, podrá tener la consideración de comisión de servicio el desplazamiento habitual desde el lugar donde se esté autorizado a residir hasta el del centro de trabajo",
     "El trayecto diario no es comisión.", 2),
    ("rdleg-4-2000", "1", "2025-12-18", "El régimen especial de Seguridad Social de los funcionarios civiles del Estado se rige por:",
     ["Esa ley, sus normas de desarrollo y la legislación de Clases Pasivas", "Solo el Estatuto de los Trabajadores", "Solo la LGSS del régimen general", "Solo un convenio colectivo"],
     0, "se rige por lo dispuesto en la presente Ley y en sus normas de aplicación y desarrollo, así como por la legislación de Clases Pasivas del Estado",
     "MUFACE y Clases Pasivas articulan ese régimen.", 2),
    ("constitucion", "103.3", "2026-05-20", "La ley regulará las peculiaridades del derecho de sindicación de:",
     ["Los funcionarios públicos", "Solo los empresarios", "Solo los jueces", "Solo los militares"],
     0, "las peculiaridades del ejercicio de su derecho a sindicación",
     "La Constitución remite esas peculiaridades a la ley.", 2),
    ("trebep", "12.1", "2025-07-31", "El personal eventual se retribuye con cargo a:",
     ["Los créditos presupuestarios consignados para ese fin", "Una caja privada", "Donaciones", "Tasas municipales"],
     0, "siendo retribuido con cargo a los créditos presupuestarios consignados para este fin",
     "La retribución del eventual es presupuestaria.", 2),
]
for i, row in enumerate(t35, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t35-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(35), fecha=fecha))

t36 = [
    ("78.1", "Los anticipos de caja fija son provisiones de fondos:",
     ["Extrapresupuestarias y permanentes para gastos periódicos o repetitivos", "Presupuestarias anuales", "Para inversiones grandes", "Para pagar nóminas"],
     0, "Se entienden por anticipos de caja fija las provisiones de fondos de carácter extrapresupuestario y permanente",
     "Son fondos permanentes y extrapresupuestarios.", 1),
    ("78.1", "Los anticipos de caja fija atienden gastos del capítulo de:",
     ["Gastos corrientes en bienes y servicios", "Inversiones reales", "Activos financieros", "Pasivos financieros"],
     0, "posterior aplicación al capítulo de gastos corrientes en bienes y servicios del presupuesto del año en que se realicen",
     "Se imputan a gastos corrientes.", 2),
    ("79.1", "Los pagos a justificar proceden cuando, excepcionalmente:",
     ["No pueda aportarse la documentación justificativa en el momento previsto", "El gasto sea inferior a 10 euros", "Lo pida cualquier ciudadano", "Haya crédito insuficiente"],
     0, "Cuando, excepcionalmente, no pueda aportarse la documentación justificativa de las obligaciones en el momento previsto",
     "La falta temporal de justificante permite el libramiento a justificar.", 2),
    ("79.1", "También pueden librarse a justificar gastos:",
     ["Que hayan tenido o vayan a tener lugar en el extranjero", "Solo de personal", "Solo de protocolo", "Solo de intereses"],
     0, "cuando los servicios y prestaciones a que se refieran hayan tenido o vayan a tener lugar en el extranjero",
     "El extranjero es supuesto típico.", 2),
    ("79.2", "También tienen carácter de a justificar los pagos en localidad donde:",
     ["No exista dependencia del ministerio u organismo", "Haya delegación completa", "Esté la sede central", "Haya intervención"],
     0, "para satisfacer gastos a realizar en localidad donde no exista dependencia del ministerio, organismo, entidad gestora o servicio común de que se trate",
     "La falta de dependencia local justifica ese libramiento.", 3),
]
# need 20 for T36 (currently 8)
more36 = [
    ("78.1", "Los ministros establecen las normas de anticipos de caja fija previo informe de:",
     ["Su Intervención Delegada", "El Tribunal Constitucional", "El Defensor del Pueblo", "El Consejo de Estado siempre"],
     0, "previo informe de su Intervención Delegada en ambos casos", "La intervención informa esas normas.", 2),
    ("78.2", "En la Seguridad Social, las normas de fondos de maniobra las establece:",
     ["El Director General de la Tesorería, previo informe de la Intervención", "Cada empresa", "El alcalde", "El juez de lo social"],
     0, "El Director General de la Tesorería General de la Seguridad Social, previo informe de la Intervención General de la Seguridad Social",
     "Hay un régimen específico para la Seguridad Social.", 3),
    ("79.2", "La autorización de pagos a justificar en localidad sin dependencia corresponde a:",
     ["Ministros o presidentes de organismos", "Cualquier habilitado", "El interesado", "El banco pagador"],
     0, "la expedición de pagos a justificar será autorizada por los ministros, presidentes o directores de los organismos autónomos",
     "La autorización es del titular del departamento u organismo.", 2),
    ("73.1.b", "La segunda fase de la gestión del gasto es:",
     ["El compromiso de gasto", "El pago material", "La aprobación", "La prórroga"],
     0, "b) Compromiso de gasto.", "Tras aprobar viene el compromiso.", 1),
    ("32", "Los PGE expresan derechos y obligaciones a liquidar durante:",
     ["El ejercicio", "La legislatura", "El mes", "El trimestre"],
     0, "a liquidar durante el ejercicio", "La referencia temporal es el ejercicio.", 1),
    ("34.1", "Al ejercicio se imputan los derechos liquidados:",
     ["Durante el ejercicio, cualquiera que sea el periodo del que deriven", "Solo los nacidos ese año", "Solo los cobrados en enero", "Solo los de capital"],
     0, "Los derechos económicos liquidados durante el ejercicio, cualquiera que sea el período del que deriven",
     "Rige el criterio de liquidación en el ejercicio.", 2),
    ("26.1", "Otro principio de programación presupuestaria es:",
     ["Eficiencia en la asignación y utilización de los recursos públicos", "Opacidad", "Improvisación", "Libre disposición"],
     0, "eficiencia en la asignación y utilización de los recursos públicos",
     "La eficiencia es principio legal.", 1),
    ("26.1", "También rigen:",
     ["Responsabilidad y lealtad institucional", "Secreto y arbitrariedad", "Autonomía absoluta", "Discrecionalidad sin control"],
     0, "responsabilidad y lealtad institucional", "Esos principios cierran la lista.", 2),
    ("78.1", "Los anticipos se realizan a:",
     ["Pagadurías, cajas y habilitaciones", "Cuentas privadas de funcionarios", "Empresas concesionarias", "Particulares"],
     0, "que se realicen a pagadurías, cajas y habilitaciones", "Los perceptores son órganos de pago internos.", 2),
    ("79.1", "Los libramientos a justificar tienen carácter:",
     ["Excepcional", "Ordinario y general", "Obligatorio en todo gasto", "Prohibido"],
     0, "podrán tramitarse propuestas de pagos presupuestarios y librarse fondos con el carácter de a justificar",
     "Es un régimen excepcional.", 1),
    ("73.2", "La aprobación reserva:",
     ["La totalidad o parte de un crédito presupuestario", "Todo el presupuesto del ministerio", "Un crédito extraordinario siempre", "Fondos privados"],
     0, "reservando a tal fin la totalidad o parte de un crédito presupuestario", "Sin reserva de crédito no hay aprobación.", 1),
    ("74.1", "Los ministros también reconocen:",
     ["Las obligaciones económicas correspondientes", "Las sentencias penales", "Los recursos de amparo", "Las ordenanzas locales"],
     0, "así como reconocer las obligaciones económicas correspondientes", "Reconocer la obligación es competencia de gestión.", 2),
    ("73.1", "Las fases de gestión del gasto se aplican también a:",
     ["Organismos autónomos y Seguridad Social con presupuesto limitativo", "Solo empresas privadas", "Solo entidades locales forales", "Solo fundaciones"],
     0, "de las Entidades gestoras y Servicios comunes de la Seguridad Social", "El procedimiento alcanza a esos entes.", 2),
    ("78.1", "Los gastos atendidos con anticipos de caja fija son:",
     ["Periódicos o repetitivos", "Inversiones singulares", "Transferencias de capital", "Amortizaciones de deuda"],
     0, "de gastos periódicos o repetitivos", "El anticipo cubre gasto repetitivo.", 1),
    ("79.2", "La designación del órgano que gestiona pagos a justificar implica competencia para:",
     ["Realizar gastos y pagos y rendir las cuentas", "Aprobar el presupuesto", "Nombrar al ministro", "Dictar reglamentos"],
     0, "la atribución de competencias para la realización de los gastos y pagos que de ellos se deriven y la formación, rendición y justificación de las correspondientes cuentas",
     "Quien gestiona debe justificar.", 3),
]
for i, row in enumerate(t36 + more36, 1):
    art, enun, ops, corr, cita, expl, dif = row
    admin.append(P(id=f"aa-t36-r{i:02d}", ley="ley-47-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                   cita=cita, explicacion=expl, dificultad=dif, temas=AA(36), fecha="2026-09-30"))

dump("aa-refuerzo-04.json", "Administrativo AGE. Incompatibilidades, presupuesto y gastos.", admin[:30])
dump("aa-refuerzo-05.json", "Administrativo AGE. Cierre de temas flojos.", admin[30:])
print("admin final", len(admin))
