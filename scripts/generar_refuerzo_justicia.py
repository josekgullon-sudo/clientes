#!/usr/bin/env python3
"""Refuerzo de Tramitación, Auxilio y Agente de Hacienda."""
from lib_refuerzo import escribir, pregunta

def P(**kw):
    return pregunta(**kw)

def dump(n, d, qs):
    escribir(n, d, qs)
    print(n, len(qs))

JU = lambda tp, aj: {"tramitacion-procesal": tp, "auxilio-judicial": aj}
TP = lambda n: {"tramitacion-procesal": n}
AE = lambda n: {"agente-aeat": n}

qs = []

# Carta de derechos T9 ambas
carta = [
    ("Preámbulo", "La Carta de Derechos de los Ciudadanos ante la Justicia fue aprobada por el Pleno del Congreso el:",
     ["22 de abril de 2002, como proposición no de ley", "6 de diciembre de 1978", "1 de julio de 1985", "14 de abril de 1931"],
     0, "que fue aprobada por el Pleno del Congreso de los Diputados en su sesión del día 22 de abril de 2002 como Proposición no de Ley",
     "La Carta se aprobó como proposición no de ley.", 1),
    ("Preámbulo", "La sociedad demanda una Justicia más abierta capaz de dar servicio con:",
     ["Mayor agilidad, calidad y eficacia", "Mayor secreto y lentitud", "Menor información", "Menos medios"],
     0, "una Justicia más abierta que sea capaz de dar servicio a los ciudadanos con mayor agilidad, calidad y eficacia",
     "El preámbulo pide agilidad, calidad y eficacia.", 1),
    ("Título I", "El ciudadano tiene derecho a recibir información general y actualizada sobre:",
     ["El funcionamiento de juzgados y tribunales y los requisitos de los procedimientos", "Solo las sentencias firmes", "Solo los nombramientos", "Solo las tasas"],
     0, "el ciudadano tiene derecho a recibir información general y actualizada sobre el funcionamiento de los juzgados y tribunales",
     "El título I reconoce ese derecho de información.", 1),
    ("Título I", "Para ello se impulsará la creación de:",
     ["Oficinas de Atención al Ciudadano en todo el territorio", "Solo un registro central", "Solo un buzón de quejas", "Solo una web ministerial"],
     0, "se impulsará la creación y dotación material de Oficinas de Atención al Ciudadano, asegurando su implantación en todo el territorio nacional",
     "Las oficinas de atención son instrumento de la Carta.", 1),
    ("Apartado 2", "Los ciudadanos tienen derecho a información transparente sobre:",
     ["El estado, la actividad y los asuntos tramitados y pendientes", "Solo el presupuesto del CGPJ", "Solo las oposiciones", "Solo las vacaciones judiciales"],
     0, "recibir información transparente sobre el estado, la actividad y los asuntos tramitados y pendientes de todos los órganos jurisdiccionales de España",
     "La transparencia alcanza a todos los órganos.", 2),
    ("Apartado 2", "También tienen derecho a conocer:",
     ["El contenido actualizado de las leyes españolas y de la Unión Europea", "Solo el BOE en papel", "Solo las normas locales", "Solo las circulares internas"],
     0, "el derecho de los ciudadanos a conocer el contenido actualizado de las leyes españolas y de la Unión Europea mediante un sistema electrónico de datos fácilmente accesible",
     "El acceso electrónico a las leyes forma parte de la Carta.", 2),
    ("Apartado 2", "Los interesados pueden acceder a documentos judiciales:",
     ["Que no tengan carácter reservado", "Aunque sean secretos", "Solo si son parte acusadora", "Nunca"],
     0, "el acceso por los interesados a los documentos, libros, archivos y registros judiciales que no tengan carácter reservado",
     "El acceso se limita a lo no reservado.", 2),
    ("Preámbulo", "Los ciudadanos podrán formular:",
     ["Quejas y sugerencias sobre el funcionamiento de la Justicia", "Solo recursos de amparo", "Solo denuncias penales", "Solo reclamaciones patrimoniales"],
     0, "los ciudadanos podrán formular sus quejas y sugerencias sobre el funcionamiento de la Justicia",
     "La Carta reconoce quejas y sugerencias.", 1),
    ("Preámbulo", "Se defiende una Justicia:",
     ["Transparente, comprensible, atenta, responsable, ágil y avanzada", "Opaca y lenta", "Solo escrita y cerrada", "Ajena al ciudadano"],
     0, "una Justicia transparente, comprensible, atenta con el ciudadano, responsable ante él, ágil y tecnológicamente avanzada",
     "Esos son los rasgos que proclama el texto.", 1),
    ("Preámbulo", "La Justicia debe ser protectora de:",
     ["Los más débiles: víctimas, menores, discapacitados y extranjeros vulnerables", "Solo las grandes empresas", "Solo los profesionales", "Solo la Administración"],
     0, "protectora de los más débiles –víctimas del delito, menores, discapacitados, extranjeros que se hallen en situación de vulnerabilidad o riesgo de exclusión social",
     "La protección de los vulnerables es eje de la Carta.", 2),
    ("IV.8", "Quien formule una queja tiene derecho a respuesta, en todo caso, en el plazo máximo de:",
     ["Un mes", "Diez días", "Seis meses", "Un año"],
     0, "a recibir respuesta a ellas con la mayor celeridad, y en todo caso en el plazo máximo de un mes",
     "El Plan de Transparencia reitera el plazo de un mes.", 2),
    ("Apartado 2", "La denegación de acceso a información procesal debe ser:",
     ["Motivada por autoridades y funcionarios", "Verbal y sin razón", "Automática", "Secreta"],
     0, "la necesaria motivación por las autoridades y funcionarios de la denegación de acceso a una información de carácter procesal",
     "Denegar exige motivación.", 2),
    ("Título I", "La información debe incluir las características y requisitos genéricos de:",
     ["Los distintos procedimientos judiciales", "Solo el juicio verbal", "Solo el proceso penal", "Solo la jurisdicción voluntaria"],
     0, "sobre las características y requisitos genéricos de los distintos procedimientos judiciales",
     "La información es general sobre los procedimientos.", 1),
    ("Preámbulo", "El Pacto de Estado para la Reforma de la Justicia se suscribió el:",
     ["28 de mayo de 2001", "22 de abril de 2002", "6 de diciembre de 1978", "1 de enero de 2000"],
     0, "El Pacto de Estado para la Reforma de la Justicia suscrito el 28 de mayo de 2001",
     "El Pacto es el antecedente de la Carta.", 3),
    ("Apartado 2", "El ciudadano con interés legítimo tiene derecho a conocer:",
     ["El contenido y estado de los procesos", "Solo el nombre del juez", "Solo la sala", "Solo el número de registro"],
     0, "el derecho a conocer el contenido y estado de los procesos en los que tengan interés legítimo",
     "El interés legítimo abre el acceso al estado del proceso.", 2),
    ("Preámbulo", "La Carta se concibió en el marco del apartado 13 del:",
     ["Pacto de Estado para la Reforma de la Justicia", "Pacto de Toledo", "Pacto de Estabilidad", "Acuerdo de Schengen"],
     0, "contempló en su apartado 13 la preparación de una Carta de Derechos de los Ciudadanos ante la Justicia",
     "El apartado 13 del Pacto previó la Carta.", 3),
]
for i, row in enumerate(carta, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t09-r{i:02d}", ley="res-transparencia-judicial-2005", articulo=art, enunciado=enun,
                opciones=ops, correcta=corr, cita=cita, explicacion=expl, dificultad=dif,
                temas=JU(9, 9), fecha="2025-12-18"))

# Cuerpos T12 ambas
cuerpos = [
    ("475.a", "Son Cuerpos Generales cuando su cometido consiste esencialmente en:",
     ["Tareas de contenido procesal", "Funciones médicas", "Funciones de laboratorio", "Funciones notariales"],
     0, "Cuerpos Generales, cuando su cometido consista esencialmente en tareas de contenido procesal",
     "Los generales hacen tareas procesales.", 1),
    ("475.b", "Son Cuerpos Especiales cuando su cometido supone:",
     ["Funciones de una profesión o titulación específica", "Solo archivo", "Solo notificaciones", "Solo registro"],
     0, "Cuerpos Especiales, cuando su cometido suponga esencialmente el desempeño de funciones objeto de una profesión o titulación específica",
     "Los especiales exigen titulación específica.", 1),
    ("475.a", "Para acceder al Cuerpo de Tramitación Procesal se exige:",
     ["Bachiller o equivalente", "Graduado en ESO", "Diplomatura", "Licenciatura en Medicina"],
     0, "Para el acceso a este Cuerpo se exigirá estar en posesión del título de Bachiller o equivalente",
     "Tramitación pide Bachiller.", 1),
    ("475.a", "Para ingresar en Auxilio Judicial se exige:",
     ["Graduado en ESO o equivalente", "Bachiller", "Grado universitario", "Máster"],
     0, "Para cuyo ingreso se exigirá estar en posesión del título de graduado en E.S.O. o equivalente",
     "Auxilio pide ESO.", 1),
    ("475.a", "Para Gestión Procesal se exige:",
     ["Diplomado, ingeniero técnico, arquitecto técnico o equivalente", "Solo ESO", "Solo Bachiller", "Doctorado"],
     0, "La titulación exigida para el acceso a este Cuerpo es la de Diplomado Universitario, Ingeniero Técnico, Arquitecto Técnico o equivalente",
     "Gestión pide titulación universitaria de primer ciclo o equivalente.", 2),
    ("475.b", "Para Médicos Forenses se exige:",
     ["Licenciado o Graduado en Medicina y especialista en Medicina Forense", "Solo ESO", "Solo Enfermería", "Solo Psicología"],
     0, "los títulos oficiales de Licenciado o Graduado en Medicina y de especialista en Medicina Forense",
     "La especialidad forense es requisito.", 2),
    ("477", "Al Cuerpo de Tramitación le corresponde, con carácter general:",
     ["Actividades de apoyo a la gestión procesal", "Dictar sentencias", "Dirigir la oficina judicial", "Representar a las partes"],
     0, "la realización de cuantas actividades tengan carácter de apoyo a la gestión procesal",
     "Tramitación apoya la gestión procesal.", 1),
    ("478.a", "Al Cuerpo de Auxilio Judicial le corresponde, entre otras funciones:",
     ["Practicar notificaciones, citaciones, emplazamientos y requerimientos", "Dictar decretos", "Celebrar juicios", "Firmar sentencias"],
     0, "La práctica de los actos de comunicación que consistan en notificaciones, citaciones, emplazamientos y requerimientos",
     "Auxilio practica los actos de comunicación.", 1),
]
for i, row in enumerate(cuerpos, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t12-r{i:02d}", ley="lo-6-1985", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=JU(12, 12), fecha="2026-10-09"))

# Sindical y PRL T15
sind = [
    ("constitucion", "28.1", "2026-05-20", "Todos tienen derecho a:",
     ["Sindicarse libremente", "Afiliarse obligatoriamente", "Fundar partidos únicos", "Negarse a la ley"],
     0, "Todos tienen derecho a sindicarse libremente", "La libertad sindical es derecho fundamental.", 1),
    ("constitucion", "28.1", "2026-05-20", "Nadie podrá ser obligado a:",
     ["Afiliarse a un sindicato", "Trabajar", "Pagar impuestos", "Declarar"],
     0, "Nadie podrá ser obligado a afiliarse a un sindicato", "La libertad sindical incluye la no afiliación.", 1),
    ("constitucion", "28.2", "2026-05-20", "Se reconoce el derecho a la huelga para:",
     ["La defensa de los intereses de los trabajadores", "Cualquier fin político", "Paralizar servicios esenciales sin límite", "Sustituir al Parlamento"],
     0, "Se reconoce el derecho a la huelga de los trabajadores para la defensa de sus intereses",
     "La huelga tutela intereses de los trabajadores.", 1),
    ("constitucion", "7", "2026-05-20", "Los sindicatos contribuyen a la defensa de:",
     ["Los intereses económicos y sociales que les son propios", "Solo intereses empresariales", "Solo intereses del Estado", "Solo intereses locales"],
     0, "contribuyen a la defensa y promoción de los intereses económicos y sociales que les son propios",
     "El artículo 7 reconoce esa función.", 1),
    ("lo-11-1985", "1.1", "2025-12-16", "Todos los trabajadores tienen derecho a sindicarse para:",
     ["La promoción y defensa de sus intereses económicos y sociales", "La gestión de empresas", "La potestad legislativa", "La función jurisdiccional"],
     0, "Todos los trabajadores tienen derecho a sindicarse libremente para la promoción y defensa de sus intereses económicos y sociales",
     "La LOLS desarrolla el derecho.", 1),
    ("lo-11-1985", "2.1.a", "2025-12-16", "La libertad sindical comprende el derecho a:",
     ["Fundar sindicatos sin autorización previa", "Imponer un sindicato único", "Prohibir la afiliación", "Disolver sindicatos por decreto"],
     0, "El derecho a fundar sindicatos sin autorización previa", "No hace falta autorización previa.", 2),
    ("ley-31-1995", "14.1", "2026-11-06", "Los trabajadores tienen derecho a:",
     ["Una protección eficaz en seguridad y salud en el trabajo", "Trabajar sin medidas preventivas", "Renunciar siempre a la prevención", "Elegir no informar de riesgos"],
     0, "Los trabajadores tienen derecho a una protección eficaz en materia de seguridad y salud en el trabajo",
     "La protección eficaz es el derecho básico.", 1),
    ("ley-31-1995", "4.1", "2026-11-06", "La prevención es el conjunto de medidas para:",
     ["Evitar o disminuir los riesgos derivados del trabajo", "Aumentar la producción a cualquier coste", "Sancionar al trabajador", "Eliminar la formación"],
     0, "con el fin de evitar o disminuir los riesgos derivados del trabajo", "Prevenir es evitar o reducir el riesgo.", 1),
]
for i, row in enumerate(sind, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t15-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=JU(15, 15), fecha=fecha))

# Comunicaciones entre tribunales TP27 / AJ23
com = [
    ("ley-1-2000", "171.1", "2026-10-06", "El auxilio judicial se solicita mediante:",
     ["Exhorto dirigido a la Oficina judicial que deba prestarlo", "Demanda nueva", "Recurso de amparo", "Querella"],
     0, "El auxilio judicial se solicitará por el Tribunal que lo requiera mediante exhorto dirigido a la Oficina judicial del que deba prestarlo",
     "El exhorto es el instrumento del auxilio.", 1),
    ("ley-1-2000", "171.1", "2026-10-06", "La expedición y autorización de los exhortos corresponde:",
     ["Al Letrado de la Administración de Justicia", "Al procurador", "Al alguacil", "Al Ministerio Fiscal"],
     0, "La expedición y autorización de los exhortos corresponderá al Letrado de la Administración de Justicia",
     "El LAJ expide y autoriza el exhorto.", 2),
    ("ley-1-2000", "172.1", "2026-10-06", "Los exhortos se remiten, como regla:",
     ["Por el sistema informático judicial o medio telemático", "Solo por correo postal", "Solo en mano", "Solo por fax"],
     0, "Los exhortos se remitirán directamente al órgano exhortado por medio del sistema informático judicial o cualquier otro medio telemático o electrónico",
     "La remisión telemática es la regla.", 1),
    ("ley-1-2000", "172.1", "2026-10-06", "El sistema de remisión debe garantizar:",
     ["La constancia de la remisión y recepción", "El secreto frente al órgano exhortado", "La gratuidad para las partes", "La intervención notarial"],
     0, "el sistema utilizado deberá garantizar la constancia de la remisión y recepción del exhorto",
     "Debe quedar constancia.", 2),
    ("lecrim", "184", "2026-10-09", "Cuando una diligencia deba ejecutarla otro juez, se usa:",
     ["Suplicatorio, exhorto o mandamiento", "Solo una carta particular", "Solo un telegrama", "Solo un correo informal"],
     0, "éste encomendará su cumplimiento por medio de suplicatorio, exhorto o mandamiento",
     "La LECrim distingue tres formas.", 2),
    ("lecrim", "184", "2026-10-09", "Se usa exhorto cuando el destinatario es:",
     ["Un juez o tribunal de igual grado", "Un superior", "Un subordinado", "Un particular"],
     0, "la de exhorto, cuando se dirija a uno de igual grado", "El exhorto es entre órganos del mismo grado.", 2),
    ("lecrim", "184", "2026-10-09", "Se usa suplicatorio cuando se dirige a:",
     ["Un juez o tribunal superior en grado", "Un igual", "Un subordinado", "Un registrador"],
     0, "Empleará la forma del suplicatorio cuando se dirija a un Juez o Tribunal superior en grado",
     "El suplicatorio va al superior.", 2),
    ("lecrim", "184", "2026-10-09", "Se usa mandamiento o carta-orden cuando se dirige a:",
     ["Un subordinado", "Un superior", "Un igual", "Un tribunal extranjero"],
     0, "la de mandamiento o carta-orden, cuando se dirija a un subordinado suyo",
     "El mandamiento va al subordinado.", 2),
    ("lecrim", "187", "2026-10-09", "Para dirigirse a autoridades de otro orden se usan:",
     ["Oficios o exposiciones", "Sentencias", "Providencias", "Autos"],
     0, "usarán la forma de oficios o exposiciones, según el caso requiera",
     "Oficio y exposición son las formas hacia otro orden.", 2),
    ("lecrim", "193", "2026-10-09", "Los exhortos a tribunales extranjeros se dirigen:",
     ["Por la vía diplomática, según tratados o disposiciones del Gobierno", "Directamente por el procurador", "Por correo ordinario", "Por el ayuntamiento"],
     0, "Los exhortos a Tribunales extranjeros se dirigirán por la vía diplomática, en la forma establecida en los tratados",
     "La vía diplomática es la regla internacional.", 3),
    ("ley-1-2000", "149.1", "2026-10-06", "Las notificaciones tienen por objeto:",
     ["Dar noticia de una resolución o actuación", "Emplazar a personarse", "Citar a una vista", "Requerir una conducta"],
     0, "Notificaciones, cuando tengan por objeto dar noticia de una resolución o actuación",
     "Notificar es dar noticia.", 1),
    ("ley-1-2000", "149.5", "2026-10-06", "Los mandamientos sirven para ordenar, entre otras cosas:",
     ["El libramiento de certificaciones o testimonios", "La celebración del juicio", "La deliberación", "La votación"],
     0, "Mandamientos, para ordenar el libramiento de certificaciones o testimonios",
     "El mandamiento ordena actuaciones a funcionarios o fedatarios.", 2),
]
for i, row in enumerate(com, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t27-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=JU(27, 23),
                fecha="2026-04-09" if ley == "lecrim" else fecha))

# Actos de comunicación a partes TP28 / AJ24
partes = [
    ("149.2", "Los emplazamientos sirven para:",
     ["Personarse y actuar dentro de un plazo", "Dar solo noticia", "Fijar día y hora", "Ordenar una conducta"],
     0, "Emplazamientos, para personarse y para actuar dentro de un plazo", "El emplazamiento abre un plazo para actuar.", 1),
    ("149.3", "Las citaciones determinan:",
     ["Lugar, fecha y hora para comparecer y actuar", "Solo el plazo de personación", "Solo el objeto del pleito", "Solo la cuantía"],
     0, "Citaciones, cuando determinen lugar, fecha y hora para comparecer y actuar", "La citación fija comparecencia.", 1),
    ("149.4", "Los requerimientos sirven para:",
     ["Ordenar, conforme a la ley, una conducta o inactividad", "Dar noticia de una sentencia", "Emplazar a contestar", "Citar a juicio"],
     0, "Requerimientos para ordenar, conforme a la ley, una conducta o inactividad", "El requerimiento impone una conducta.", 1),
    ("149", "Los actos procesales de comunicación incluyen notificaciones, emplazamientos, citaciones, requerimientos y:",
     ["Mandamientos", "Sentencias", "Providencias", "Decretos"],
     0, "Los actos procesales de comunicación serán", "El artículo 149 enumera cinco clases.", 1),
    ("149.1", "Dar noticia de una resolución es propio de:",
     ["Las notificaciones", "Los emplazamientos", "Los requerimientos", "Los mandamientos"],
     0, "Notificaciones, cuando tengan por objeto dar noticia de una resolución o actuación",
     "La notificación comunica una resolución o actuación.", 1),
]
for i, row in enumerate(partes, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t28-r{i:02d}", ley="ley-1-2000", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=JU(28, 24), fecha="2026-10-06"))

# Jurisdicción voluntaria TP19
jv = [
    ("1.1", "La Ley 15/2015 regula:",
     ["Los expedientes de jurisdicción voluntaria ante órganos jurisdiccionales", "El proceso penal", "El recurso de amparo", "El procedimiento administrativo"],
     0, "La presente Ley tiene por objeto la regulación de los expedientes de jurisdicción voluntaria que se tramitan ante los órganos jurisdiccionales",
     "Ese es el objeto de la ley.", 1),
    ("1.2", "Hay jurisdicción voluntaria cuando se requiere intervención judicial:",
     ["Sin controversia que deba sustanciarse en un proceso contencioso", "Siempre que haya litigio", "Solo en materia penal", "Solo si hay demanda"],
     0, "sin que exista controversia que deba sustanciarse en un proceso contencioso",
     "La ausencia de controversia es nota esencial.", 2),
    ("2.1", "La competencia objetiva corresponde, según el caso, a:",
     ["Los Juzgados de Primera Instancia o de lo Mercantil", "Los Juzgados de lo Penal", "Los Juzgados de lo Social", "El Tribunal Constitucional"],
     0, "Los Juzgados de Primera Instancia o de lo Mercantil, según el caso, tendrán competencia objetiva",
     "Civil y mercantil se reparten la competencia. Tras la LO 1/2025, las referencias a juzgados se entienden hechas a las secciones de los Tribunales de Instancia.", 2),
    ("2.2", "La competencia territorial en jurisdicción voluntaria:",
     ["No puede modificarse por sumisión expresa o tácita", "Puede pactarse libremente", "La fija el solicitante", "La decide el notario"],
     0, "sin que quepa modificarla por sumisión expresa o tácita", "No cabe sumisión.", 3),
    ("3.1", "Pueden promover estos expedientes:",
     ["Quienes tengan derechos o intereses legítimos, o legitimación legal", "Cualquier persona sin interés", "Solo el Ministerio Fiscal", "Solo el juez de oficio"],
     0, "quienes sean titulares de derechos o intereses legítimos o cuya legitimación les venga conferida legalmente",
     "Hace falta legitimación.", 2),
    ("3.2", "Aunque la ley no lo exija, las partes pueden actuar:",
     ["Asistidas o representadas por abogado y procurador", "Solo personalmente", "Solo por gestor", "Solo por notario"],
     0, "las partes que lo deseen podrán actuar asistidas o representadas por Abogado y Procurador",
     "La asistencia es facultativa si la ley no la impone.", 1),
]
for i, row in enumerate(jv, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"tp-t19-r{i:02d}", ley="ley-15-2015", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=TP(19), fecha="2026-03-05"))

# Registro Civil inscripciones TP30
rc = [
    ("4.1", "Tiene acceso al Registro Civil el nacimiento.",
     ["Sí, es un hecho inscribible", "No, solo se anota en el padrón", "Solo si hay herencia", "Solo si lo pide un juez penal"],
     0, "1.º El nacimiento.", "El nacimiento es el primer hecho inscribible.", 1),
    ("4.2", "También es inscribible:",
     ["La filiación", "El contrato de trabajo", "La matrícula del coche", "El alta en Hacienda"],
     0, "2.º La filiación.", "La filiación se inscribe.", 1),
    ("4.3", "Se inscriben el nombre y los apellidos y:",
     ["Sus cambios", "Solo el nombre de pila", "Solo el primer apellido", "Nada más"],
     0, "3.º El nombre y los apellidos y sus cambios.", "Los cambios también se inscriben.", 1),
    ("4.7", "Es inscribible el matrimonio y también:",
     ["La separación, nulidad y divorcio", "Solo el matrimonio canónico", "Solo las capitulaciones", "Nada más"],
     0, "7.º El matrimonio. La separación, nulidad y divorcio.", "Las crisis matrimoniales se inscriben.", 1),
    ("4", "Acceden al Registro Civil los hechos y actos sobre:",
     ["Identidad, estado civil y demás circunstancias de la persona", "Solo el domicilio fiscal", "Solo la vecindad administrativa", "Solo el patrimonio"],
     0, "los hechos y actos que se refieren a la identidad, estado civil y demás circunstancias de la persona",
     "Ese es el ámbito material.", 1),
    ("4.5", "También se inscriben:",
     ["La nacionalidad y la vecindad civil", "Solo el DNI", "Solo el pasaporte", "Solo el NIE"],
     0, "5.º La nacionalidad y la vecindad civil.", "Nacionalidad y vecindad civil son inscribibles.", 2),
]
for i, row in enumerate(rc, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"tp-t30-r{i:02d}", ley="ley-20-2011", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=TP(30), fecha="2026-02-24"))

# Archivos TP31 / AJ26
arch = [
    ("1.1", "El RD 937/2003 regula los archivos judiciales y:",
     ["El procedimiento de expurgo de la documentación judicial", "El proceso civil", "El régimen de personal", "Las tasas judiciales"],
     0, "así como el procedimiento a través del cual se efectúe el expurgo de la documentación judicial",
     "Archivo y expurgo son el objeto.", 1),
    ("1.2", "Archivo judicial es tanto el conjunto de documentos como:",
     ["El lugar donde se custodian y clasifican", "Solo el edificio del juzgado", "Solo el servidor informático", "Solo el registro civil"],
     0, "como el lugar en el que quedan debidamente custodiados y clasificados los documentos judiciales",
     "El archivo es fondo y local.", 1),
    ("1.3", "El expurgo determina:",
     ["Si un documento pierde su utilidad o debe conservarse", "La cuantía de una multa", "La competencia territorial", "El turno de reparto"],
     0, "el procedimiento a través del cual se determina cuándo un documento pierde toda su utilidad o, por el contrario, ha de ser conservado",
     "Expurgar es decidir conservación o eliminación.", 2),
    ("1.4", "Son documentos judiciales las actuaciones procesales y:",
     ["Los aportados por las partes o terceros, en cualquier soporte", "Solo los escritos a mano", "Solo las sentencias", "Solo los oficios"],
     0, "aquellos que hayan sido aportados por las partes o por terceros al proceso por escrito o por medios electrónicos o telemáticos",
     "El soporte no limita el concepto.", 2),
    ("4", "Las clases de archivos judiciales son:",
     ["De gestión, territoriales y central", "Solo el central", "Solo los territoriales", "Municipales y provinciales"],
     0, "Existirán tres clases de archivos", "Hay tres clases.", 1),
    ("4.a", "Una clase es:",
     ["Archivos Judiciales de Gestión", "Archivos notariales", "Archivos municipales", "Archivos parroquiales"],
     0, "a) Archivos Judiciales de Gestión.", "El de gestión es la primera clase.", 1),
    ("5.1", "En el Archivo Judicial de Gestión se custodian documentos:",
     ["De procesos en tramitación", "Ya expurgados", "Solo históricos", "Solo del siglo XIX"],
     0, "correspondientes a cada proceso o actuación judicial que se encuentre en tramitación",
     "El de gestión guarda lo vivo.", 1),
]
for i, row in enumerate(arch, 1):
    art, enun, ops, corr, cita, expl, dif = row
    qs.append(P(id=f"ju-t31-r{i:02d}", ley="rd-937-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas=JU(31, 26), fecha="2025-12-18"))

dump("ju-refuerzo-01.json", "Justicia. Carta, cuerpos, sindical, comunicaciones y archivo. Lote 1.", qs[:30])
dump("ju-refuerzo-02.json", "Justicia. Refuerzo. Lote 2.", qs[30:60])
dump("ju-refuerzo-03.json", "Justicia. Refuerzo. Lote 3.", qs[60:])
print("justicia", len(qs))

# AEAT
aeat = []
t14 = [
    ("ley-31-1990", "103.Uno.1", "2025-12-17", "La AEAT se crea como:",
     ["Ente de Derecho Público con personalidad jurídica propia", "Organismo autónomo sin personalidad", "Sociedad mercantil privada", "Órgano sin personalidad"],
     0, "un Ente de Derecho Público de los previstos en el artículo 6.5 de la Ley General Presupuestaria, con personalidad jurídica propia y plena capacidad pública y privada",
     "La ley de 1990 crea la Agencia como ente de Derecho público.", 1),
    ("ley-31-1990", "103.Uno.2", "2025-12-17", "La AEAT aplica, en nombre del Estado:",
     ["El sistema tributario estatal y el aduanero", "Solo el IRPF", "Solo las tasas locales", "Solo las sanciones penales"],
     0, "la aplicación efectiva del sistema tributario estatal y del aduanero",
     "Su misión es aplicar el sistema tributario y aduanero.", 1),
    ("ley-31-1990", "103.Uno.3", "2025-12-17", "La Agencia actúa mediante procedimientos de:",
     ["Gestión, inspección y recaudación", "Solo inspección", "Solo recaudación ejecutiva", "Solo información"],
     0, "mediante los procedimientos de gestión, inspección y recaudación tanto formal como material",
     "Esos tres procedimientos son el núcleo de su actuación.", 1),
    ("ley-31-1990", "103.Tres.1", "2025-12-17", "Los órganos rectores de la Agencia son:",
     ["El Presidente y el Director General", "Solo el Ministro", "Solo el Consejo de Ministros", "Solo el Director de Informática"],
     0, "Los Organos rectores de la Agencia serán el Presidente y el Director General",
     "Presidente y Director General rigen la Agencia.", 1),
    ("ley-31-1990", "103.Tres.1", "2025-12-17", "El Presidente de la AEAT será:",
     ["El Secretario de Estado de Hacienda o quien designe el Gobierno", "El Director General", "El Gobernador del Banco de España", "El Interventor General"],
     0, "El Presidente será el Secretario de Estado de Hacienda o la persona que al efecto designe el Gobierno",
     "La presidencia recae en el Secretario de Estado de Hacienda, salvo designación.", 2),
    ("ley-31-1990", "103.Tres.1", "2025-12-17", "El Director General de la AEAT tiene rango de:",
     ["Subsecretario", "Ministro", "Secretario de Estado", "Director general ordinario"],
     0, "El Director General, que tendrá rango de Subsecretario",
     "El rango es de Subsecretario.", 2),
    ("orden-pre-3581-2007", "1.1.a", "2026-06-26", "Uno de los departamentos de la AEAT es:",
     ["Gestión Tributaria", "Carreteras", "Puertos", "Universidades"],
     0, "a) Departamento de Gestión Tributaria.", "Gestión es departamento central.", 1),
    ("orden-pre-3581-2007", "1.1.b", "2026-06-26", "Otro departamento es:",
     ["Inspección Financiera y Tributaria", "Obras Públicas", "Sanidad", "Educación"],
     0, "b) Departamento de Inspección Financiera y Tributaria.", "Inspección es departamento central.", 1),
    ("orden-pre-3581-2007", "1.1.c", "2026-06-26", "También existe el Departamento de:",
     ["Recaudación", "Justicia", "Defensa", "Cultura"],
     0, "c) Departamento de Recaudación.", "Recaudación es departamento central.", 1),
    ("orden-pre-3581-2007", "1.1.d", "2026-06-26", "La AEAT cuenta con el Departamento de:",
     ["Aduanas e Impuestos Especiales", "Agricultura", "Pesca", "Turismo"],
     0, "d) Departamento de Aduanas e Impuestos Especiales.", "Aduanas e IIEE forman un departamento.", 1),
    ("orden-pre-3581-2007", "1.1", "2026-06-26", "Los departamentos dependen directamente de:",
     ["La Dirección General de la Agencia", "Cada delegación provincial", "El Congreso", "El Tribunal de Cuentas"],
     0, "con dependencia directa de la Dirección General de la Agencia",
     "La dependencia es de la Dirección General.", 2),
]
for i, row in enumerate(t14, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = row
    aeat.append(P(id=f"ae-t14-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                  cita=cita, explicacion=expl, dificultad=dif, temas=AE(14), fecha=fecha))

t18 = [
    ("119.1", "Una declaración tributaria es todo documento donde se:",
     ["Reconozca o manifieste un hecho relevante para aplicar los tributos", "Pague siempre la deuda", "Recurra una sanción", "Solicite un aplazamiento"],
     0, "todo documento presentado ante la Administración tributaria donde se reconozca o manifieste la realización de cualquier hecho relevante para la aplicación de los tributos",
     "Declarar es manifestar hechos relevantes.", 1),
    ("119.1", "Presentar una declaración:",
     ["No implica aceptar la procedencia de la obligación tributaria", "Equivale a pagar", "Impide comprobar", "Cierra el expediente"],
     0, "La presentación de una declaración no implica aceptación o reconocimiento por el obligado tributario de la procedencia de la obligación tributaria",
     "Declarar no es allanarse.", 2),
    ("120.1", "En la autoliquidación el obligado, además de declarar datos:",
     ["Califica y cuantifica la deuda o la cantidad a devolver", "Solo informa sin calcular", "Delega el cálculo en un tercero siempre", "Espera la liquidación administrativa"],
     0, "realizan por sí mismos las operaciones de calificación y cuantificación necesarias para determinar e ingresar el importe de la deuda tributaria",
     "La autoliquidación incluye el cálculo del obligado.", 1),
    ("120.2", "Las autoliquidaciones pueden ser objeto de:",
     ["Verificación y comprobación por la Administración", "Ningún control", "Solo recurso del interesado", "Solo inspección penal"],
     0, "podrán ser objeto de verificación y comprobación por la Administración, que practicará, en su caso, la liquidación que proceda",
     "La Administración puede comprobarlas.", 1),
]
for i, row in enumerate(t18, 1):
    art, enun, ops, corr, cita, expl, dif = row
    aeat.append(P(id=f"ae-t18-r{i:02d}", ley="ley-58-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                  cita=cita, explicacion=expl, dificultad=dif, temas=AE(18), fecha="2026-10-09"))

t22 = [
    ("71.1", "Las deudas tributarias pueden extinguirse por compensación con:",
     ["Créditos reconocidos por acto administrativo a favor del mismo obligado", "Cualquier crédito privado", "Deudas de un tercero", "Sanciones penales"],
     0, "podrán extinguirse total o parcialmente por compensación con créditos reconocidos por acto administrativo a favor del mismo obligado",
     "La compensación exige crédito reconocido del mismo obligado.", 1),
    ("71.2", "La compensación se acordará:",
     ["De oficio o a instancia del obligado", "Solo de oficio", "Solo a instancia", "Solo por juez"],
     0, "La compensación se acordará de oficio o a instancia del obligado tributario",
     "Caben ambas vías.", 1),
    ("72.1", "El obligado puede pedir compensación de deudas en periodo:",
     ["Voluntario o ejecutivo", "Solo voluntario", "Solo ejecutivo", "Solo de apremio"],
     0, "tanto en período voluntario de pago como en período ejecutivo",
     "La solicitud cabe en ambos periodos.", 2),
    ("65.1", "El aplazamiento o fraccionamiento procede cuando la situación económico-financiera:",
     ["Impide de forma transitoria pagar en plazo", "Es holgada", "Es permanente e irreversible siempre", "No se acredita"],
     0, "cuando su situación económico-financiera le impida, de forma transitoria, efectuar el pago en los plazos establecidos",
     "La imposibilidad debe ser transitoria.", 2),
]
for i, row in enumerate(t22, 1):
    art, enun, ops, corr, cita, expl, dif = row
    aeat.append(P(id=f"ae-t22-r{i:02d}", ley="ley-58-2003", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                  cita=cita, explicacion=expl, dificultad=dif, temas=AE(22), fecha="2026-10-09"))

dump("aeat-refuerzo-01.json", "Agente de Hacienda. AEAT, declaraciones y extinción.", aeat)
print("aeat", len(aeat))
