#!/usr/bin/env python3
"""Resto del refuerzo: personal, presupuesto, Justicia y AEAT."""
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

qs = []

# Admin T23 personal
filas = [
    ("trebep", "8.1", "2025-07-31", "Son empleados públicos quienes:",
     ["Desempeñan funciones retribuidas en las Administraciones al servicio de los intereses generales", "Trabajan en cualquier empresa privada", "Colaboran sin retribución", "Solo ocupan cargos electos"],
     0, "Son empleados públicos quienes desempeñan funciones retribuidas en las Administraciones Públicas al servicio de los intereses generales",
     "La retribución y el servicio a los intereses generales definen al empleado público.", 1, AA(23)),
    ("trebep", "8.2", "2025-07-31", "Los empleados públicos se clasifican en funcionarios de carrera, interinos, personal laboral y:",
     ["Personal eventual", "Personal militar exclusivamente", "Becarios", "Contratistas"],
     0, "d) Personal eventual.", "El artículo 8.2 enumera las cuatro clases.", 1, AA(23)),
    ("trebep", "11.1", "2025-07-31", "El personal laboral presta servicios en virtud de:",
     ["Contrato de trabajo formalizado por escrito", "Nombramiento estatutario", "Real decreto de libre designación", "Contrato verbal"],
     0, "en virtud de contrato de trabajo formalizado por escrito", "El laboral se vincula por contrato escrito.", 1, AA(23)),
    ("trebep", "12.1", "2025-07-31", "El personal eventual solo realiza funciones:",
     ["Expresamente calificadas como de confianza o asesoramiento especial", "Propias de funcionario de carrera", "De autoridad pública permanente", "De inspección tributaria"],
     0, "sólo realiza funciones expresamente calificadas como de confianza o asesoramiento especial", "El eventual es de confianza o asesoramiento.", 2, AA(23)),
    ("trebep", "12.3", "2025-07-31", "El cese del personal eventual es:",
     ["Libre, y se produce en todo caso al cesar la autoridad a la que asiste", "Solo por expediente disciplinario", "Imposible durante el mandato", "Decidido por sorteo"],
     0, "El nombramiento y cese serán libres. El cese tendrá lugar, en todo caso, cuando se produzca el de la autoridad a la que se preste la función de confianza o asesoramiento",
     "El cese sigue al de la autoridad.", 2, AA(23)),
    ("trebep", "13.1", "2025-07-31", "Es personal directivo el que desarrolla:",
     ["Funciones directivas profesionales definidas en las normas de cada Administración", "Solo tareas de archivo", "Solo atención telefónica", "Funciones de personal eventual"],
     0, "Es personal directivo el que desarrolla funciones directivas profesionales en las Administraciones Públicas",
     "La dirección profesional es una categoría propia.", 2, AA(23)),
    ("trebep", "13.2", "2025-07-31", "La designación del personal directivo atenderá a:",
     ["Mérito, capacidad e idoneidad, con publicidad y concurrencia", "Libre cese sin publicidad", "Sorteo", "Antigüedad exclusiva"],
     0, "Su designación atenderá a principios de mérito y capacidad y a criterios de idoneidad, y se llevará a cabo mediante procedimientos que garanticen la publicidad y concurrencia",
     "La designación directiva es pública y concurrencial.", 2, AA(23)),
    ("constitucion", "103.3", "2026-05-20", "La ley regulará el estatuto de:",
     ["Los funcionarios públicos", "Solo el personal laboral", "Solo los altos cargos", "Solo los contratistas"],
     0, "La ley regulará el estatuto de los funcionarios públicos", "Hay reserva de ley para el estatuto funcionarial.", 1, AA(23)),
    ("trebep", "9.2", "2025-07-31", "El ejercicio de potestades públicas corresponde exclusivamente a:",
     ["Los funcionarios públicos, en los términos de la ley de desarrollo", "El personal eventual", "Cualquier contratista", "El personal laboral temporal"],
     0, "corresponden exclusivamente a los funcionarios públicos", "Las potestades públicas se reservan a funcionarios.", 2, AA(23)),
    ("trebep", "11.3", "2025-07-31", "La selección del personal laboral se rige por:",
     ["Igualdad, mérito y capacidad", "Libre designación", "Sorteo", "Antigüedad"],
     0, "rigiéndose en todo caso por los principios de igualdad, mérito y capacidad", "También el laboral se selecciona con esos principios.", 1, AA(23)),
]
# more T23
extra23 = [
    ("trebep", "8.2.a", "Una de las clases de empleados públicos es:",
     ["Funcionarios de carrera", "Concejales", "Diputados", "Jueces sustitutos"],
     0, "a) Funcionarios de carrera.", "Los funcionarios de carrera son una clase legal.", 1),
    ("trebep", "8.2.b", "Otra clase de empleados públicos es:",
     ["Funcionarios interinos", "Notarios", "Registradores", "Procuradores"],
     0, "b) Funcionarios interinos.", "Los interinos son empleados públicos.", 1),
    ("trebep", "11.1", "Según la duración del contrato, el personal laboral puede ser:",
     ["Fijo, por tiempo indefinido o temporal", "Solo fijo", "Solo eventual", "Solo interino"],
     0, "En función de la duración del contrato éste podrá ser fijo, por tiempo indefinido o temporal",
     "La ley distingue tres duraciones.", 2),
    ("trebep", "12.2", "El número máximo de personal eventual lo establece:",
     ["Los respectivos órganos de gobierno, y será público", "Cada funcionario", "El sindicato", "El juzgado de lo social"],
     0, "El número máximo se establecerá por los respectivos órganos de gobierno. Este número y las condiciones retributivas serán públicas",
     "Número y retribuciones del eventual son públicos.", 3),
    ("constitucion", "103.1", "La Administración actúa de acuerdo con los principios de:",
     ["Eficacia, jerarquía, descentralización, desconcentración y coordinación", "Oportunidad política exclusiva", "Secreto y arbitrariedad", "Autonomía absoluta de cada órgano"],
     0, "principios de eficacia, jerarquía, descentralización, desconcentración y coordinación",
     "Esos principios son constitucionales.", 1),
    ("trebep", "9.1", "Los funcionarios de carrera están vinculados por:",
     ["Una relación estatutaria regulada por el Derecho Administrativo", "Un contrato laboral ordinario", "Un contrato mercantil", "Un convenio colectivo exclusivamente"],
     0, "están vinculados a una Administración Pública por una relación estatutaria regulada por el Derecho Administrativo",
     "La relación funcionarial es estatutaria.", 1),
    ("trebep", "10.1", "Los interinos se nombran por razones de:",
     ["Necesidad y urgencia, con carácter temporal", "Confianza política", "Libre designación permanente", "Mérito sin convocatoria"],
     0, "por razones expresamente justificadas de necesidad y urgencia, son nombrados como tales con carácter temporal",
     "La interinidad es temporal y justificada.", 2),
    ("trebep", "55.1", "El acceso al empleo público se rige por:",
     ["Igualdad, mérito y capacidad", "Libre designación general", "Sorteo", "Afinidad"],
     0, "de acuerdo con los principios constitucionales de igualdad, mérito y capacidad",
     "Esos principios rigen el acceso.", 1),
    ("trebep", "13", "El régimen del personal directivo lo pueden establecer:",
     ["El Gobierno y los órganos de gobierno de las comunidades autónomas", "Solo los sindicatos", "Solo los ayuntamientos", "Solo el Consejo de Estado"],
     0, "El Gobierno y los órganos de gobierno de las comunidades autónomas podrán establecer, en desarrollo de este Estatuto, el régimen jurídico específico del personal directivo",
     "Estado y CCAA desarrollan ese régimen.", 3),
    ("trebep", "11.2", "Las leyes de Función Pública determinarán los puestos que puede desempeñar:",
     ["El personal laboral, respetando la reserva de potestades a funcionarios", "Solo el personal eventual", "Cualquier ciudadano", "Solo los interinos"],
     0, "establecerán los criterios para la determinación de los puestos de trabajo que pueden ser desempeñados por personal laboral",
     "No todo puesto puede ser laboral.", 2),
]
for i, row in enumerate(filas + [(a,b,c,d,e,f,g,h,i_,j) for a,b,c,d,e,f,g,h,i_,j in []], 1):
    pass

# rebuild T23 cleanly
t23 = []
all23 = filas + [
    ("trebep", "8.2.a", "2025-07-31", *extra23[0][3:], extra23[0][2], AA(23)),
]
# simpler: just iterate extra23 with fecha
n = 0
for row in filas:
    n += 1
    ley, art, fecha, enun, ops, corr, cita, expl, dif, temas = row
    t23.append(P(id=f"aa-t23-r{n:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                 cita=cita, explicacion=expl, dificultad=dif, temas=temas, fecha=fecha))
for row in extra23:
    n += 1
    ley, art, enun, ops, corr, cita, expl, dif = row
    fecha = "2026-05-20" if ley == "constitucion" else "2025-07-31"
    t23.append(P(id=f"aa-t23-r{n:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                 cita=cita, explicacion=expl, dificultad=dif, temas=AA(23), fecha=fecha))

# T24 selección +8
t24 = []
for i, row in enumerate([
    ("55.2.a", "Las convocatorias y sus bases deben respetar el principio de:",
     ["Publicidad", "Secreto", "Oralidad exclusiva", "Gratuidad absoluta"],
     0, "Publicidad de las convocatorias y de sus bases", "La publicidad es principio rector.", 1),
    ("55.2.b", "Otro principio de los procesos selectivos es:",
     ["Transparencia", "Opacidad", "Improvisación", "Discrecionalidad absoluta"],
     0, "Transparencia", "La transparencia es principio rector.", 1),
    ("55.2.c", "Los órganos de selección deben actuar con:",
     ["Imparcialidad y profesionalidad", "Afinidad política", "Dependencia jerárquica absoluta", "Secreto de sus miembros"],
     0, "Imparcialidad y profesionalidad de los miembros de los órganos de selección", "Imparcialidad y profesionalidad son exigibles.", 1),
    ("55.2.d", "Los órganos de selección actúan con:",
     ["Independencia y discrecionalidad técnica", "Mandato imperativo del Gobierno", "Instrucciones de los sindicatos", "Órdenes de los aspirantes"],
     0, "Independencia y discrecionalidad técnica en la actuación de los órganos de selección", "Hay independencia técnica.", 2),
    ("55.2.e", "El contenido de los procesos selectivos debe adecuarse a:",
     ["Las funciones o tareas a desarrollar", "El temario de otra oposición", "La voluntad del tribunal", "Un examen único nacional"],
     0, "Adecuación entre el contenido de los procesos selectivos y las funciones o tareas a desarrollar", "Las pruebas deben conectar con el puesto.", 2),
    ("61.1", "Los procesos selectivos tendrán carácter:",
     ["Abierto y garantizarán la libre concurrencia", "Cerrado a funcionarios", "Reservado a un sindicato", "Limitado a un municipio"],
     0, "Los procesos selectivos tendrán carácter abierto y garantizarán la libre concurrencia", "La regla es la libre concurrencia.", 1),
    ("61.1", "Los órganos de selección velarán por:",
     ["La igualdad de oportunidades entre sexos", "La preferencia por un sexo", "La exclusión de personas con discapacidad", "La reserva a un territorio"],
     0, "Los órganos de selección velarán por el cumplimiento del principio de igualdad de oportunidades entre sexos", "La igualdad de sexos es deber del tribunal.", 1),
    ("61.2", "Los procedimientos de selección cuidarán la conexión entre las pruebas y:",
     ["El desempeño de las tareas de los puestos convocados", "La antigüedad de los aspirantes", "El lugar de nacimiento", "La afiliación sindical"],
     0, "la conexión entre el tipo de pruebas a superar y la adecuación al desempeño de las tareas de los puestos de trabajo convocados",
     "Las pruebas deben servir para el puesto.", 2),
], 1):
    art, enun, ops, corr, cita, expl, dif = row
    t24.append(P(id=f"aa-t24-r{i:02d}", ley="trebep", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                 cita=cita, explicacion=expl, dificultad=dif, temas=AA(24), fecha="2025-07-31"))

# T25 funcionarios +19
t25 = []
base25 = [
    ("9.1", "Son funcionarios de carrera quienes, en virtud de nombramiento legal:",
     ["Están vinculados por una relación estatutaria de Derecho Administrativo para servicios permanentes", "Firman un contrato temporal", "Ocupan un puesto de confianza", "Trabajan sin nombramiento"],
     0, "quienes, en virtud de nombramiento legal, están vinculados a una Administración Pública por una relación estatutaria regulada por el Derecho Administrativo para el desempeño de servicios profesionales retribuidos de carácter permanente",
     "Carrera implica nombramiento, estatuto y permanencia.", 1),
    ("10.1.a", "Puede nombrarse interino por plaza vacante, si no cabe cubrirla con funcionarios de carrera, por un máximo de:",
     ["Tres años", "Seis meses", "Un mes", "Diez años"],
     0, "por un máximo de tres años", "El tope de la vacante es de tres años.", 2),
    ("10.1.b", "También cabe interinidad por:",
     ["Sustitución transitoria de los titulares", "Libre designación permanente", "Confianza política", "Jubilación del interesado"],
     0, "La sustitución transitoria de los titulares, durante el tiempo estrictamente necesario", "La sustitución es causa típica.", 1),
    ("10.1.d", "El exceso o acumulación de tareas permite interinidad por un máximo de:",
     ["Nueve meses dentro de dieciocho", "Tres años", "Un mes", "Cinco años"],
     0, "por plazo máximo de nueve meses, dentro de un periodo de dieciocho meses", "El tope es 9 meses en 18.", 2),
    ("10.2", "La selección de interinos será pública y se regirá por:",
     ["Igualdad, mérito, capacidad, publicidad y celeridad", "Libre designación", "Sorteo", "Antigüedad"],
     0, "rigiéndose en todo caso por los principios de igualdad, mérito, capacidad, publicidad y celeridad",
     "La celeridad se añade a los principios clásicos.", 2),
    ("10.2", "El nombramiento de interino:",
     ["En ningún caso da lugar a la condición de funcionario de carrera", "Convierte automáticamente en funcionario de carrera", "Equivale a personal eventual", "Es un contrato laboral fijo"],
     0, "en ningún caso dará lugar al reconocimiento de la condición de funcionario de carrera",
     "La interinidad no consolida la carrera.", 1),
    ("10.3.a", "La interinidad termina, entre otras causas, por:",
     ["La cobertura reglada del puesto por funcionario de carrera", "El simple deseo del interino de continuar", "El cambio de Gobierno", "La afiliación sindical"],
     0, "Por la cobertura reglada del puesto por personal funcionario de carrera",
     "Cubrir la plaza extingue la interinidad.", 1),
    ("10.1.c", "Los programas temporales que justifican interinidad no pueden superar:",
     ["Tres años, ampliables hasta doce meses más", "Nueve meses", "Un mes", "Diez años"],
     0, "que no podrán tener una duración superior a tres años, ampliable hasta doce meses más",
     "El programa temporal tiene tope de tres años más prórroga legal.", 3),
    ("9.2", "Las funciones que implican potestades públicas corresponden:",
     ["Exclusivamente a los funcionarios públicos", "Al personal eventual", "A cualquier laboral temporal", "A los contratistas"],
     0, "corresponden exclusivamente a los funcionarios públicos", "Hay reserva funcionarial de potestades.", 2),
    ("10.3.b", "También finaliza la interinidad por:",
     ["Supresión o amortización de los puestos asignados", "El cambio de despacho", "Una queja anónima", "El fin de semana"],
     0, "Por razones organizativas que den lugar a la supresión o a la amortización de los puestos asignados",
     "La amortización extingue la interinidad.", 2),
]
for i, row in enumerate(base25, 1):
    art, enun, ops, corr, cita, expl, dif = row
    t25.append(P(id=f"aa-t25-r{i:02d}", ley="trebep", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                 cita=cita, explicacion=expl, dificultad=dif, temas=AA(25), fecha="2025-07-31"))
# 9 more
more25 = [
    ("10.3.c", "También acaba la interinidad por:",
     ["La finalización del plazo autorizado en el nombramiento", "El inicio de las vacaciones", "Un cambio de turno", "La solicitud de un compañero"],
     0, "Por la finalización del plazo autorizado expresamente recogido en su nombramiento", "El plazo del nombramiento es causa de cese.", 2),
    ("10.3.d", "Y también por:",
     ["La finalización de la causa que dio lugar al nombramiento", "El cambio de mesa", "Una baja de un día", "El uso de permiso"],
     0, "Por la finalización de la causa que dio lugar a su nombramiento", "Si desaparece la causa, cesa la interinidad.", 1),
    ("10.3", "La finalización de la interinidad se formaliza:",
     ["De oficio por la Administración, sin compensación", "Solo a petición del interino", "Por el juzgado de lo social siempre", "Con indemnización automática de carrera"],
     0, "la Administración formalizará de oficio la finalización de la relación de interinidad", "El cese es de oficio y sin compensación por esas causas.", 2),
    ("10.4", "Las vacantes ocupadas por interinos deben cubrirse:",
     ["Por los mecanismos de provisión o movilidad de cada Administración", "Nunca", "Solo por libre designación", "Solo por concurso de méritos interno secreto"],
     0, "deberán ser objeto de cobertura mediante cualquiera de los mecanismos de provisión o movilidad previstos en la normativa de cada Administración Pública",
     "La vacante no puede quedar indefinidamente en interinidad.", 3),
    ("9.1", "Los servicios de los funcionarios de carrera son:",
     ["Profesionales retribuidos de carácter permanente", "Gratuitos y ocasionales", "De confianza política", "Temporales por definición"],
     0, "para el desempeño de servicios profesionales retribuidos de carácter permanente", "La permanencia distingue a la carrera.", 1),
    ("8.2.b", "Los funcionarios interinos son:",
     ["Una clase de empleados públicos", "Personal eventual", "Contratistas", "Altos cargos"],
     0, "b) Funcionarios interinos.", "La ley los clasifica como empleados públicos.", 1),
    ("55.1", "Todos los ciudadanos tienen derecho al acceso al empleo público según:",
     ["Igualdad, mérito y capacidad", "Libre designación", "Sorteo", "Afinidad"],
     0, "Todos los ciudadanos tienen derecho al acceso al empleo público de acuerdo con los principios constitucionales de igualdad, mérito y capacidad",
     "El acceso es un derecho sujeto a esos principios.", 1),
    ("10.1", "El interino desempeña:",
     ["Funciones propias de funcionarios de carrera", "Solo funciones de confianza", "Solo funciones directivas", "Funciones de alto cargo"],
     0, "para el desempeño de funciones propias de funcionarios de carrera", "El interino cubre funciones de carrera.", 1),
    ("9.2", "La reserva de potestades a funcionarios se concreta:",
     ["En la ley de desarrollo de cada Administración", "En un convenio colectivo", "En una instrucción verbal", "En un contrato privado"],
     0, "en los términos que en la ley de desarrollo de cada Administración Pública se establezca",
     "Cada Administración desarrolla esa reserva por ley.", 3),
]
for i, row in enumerate(more25, 11):
    art, enun, ops, corr, cita, expl, dif = row
    t25.append(P(id=f"aa-t25-r{i:02d}", ley="trebep", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                 cita=cita, explicacion=expl, dificultad=dif, temas=AA(25), fecha="2025-07-31"))

dump("aa-refuerzo-03.json", "Administrativo AGE. Personal y selección.", t23 + t24 + t25)
print("t23", len(t23), "t24", len(t24), "t25", len(t25))
