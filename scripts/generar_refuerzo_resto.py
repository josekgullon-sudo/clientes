#!/usr/bin/env python3
"""Refuerzo de Correos, Administrativo, Justicia y Agente de Hacienda."""
from lib_refuerzo import escribir, pregunta

def P(**kw):
    return pregunta(**kw)

def dump(nombre, desc, qs):
    escribir(nombre, desc, qs)
    print(nombre, len(qs))

# ---------- CORREOS ----------
co = []
# T6 herramientas
F_PDA = "https://www.correos.com/sala-prensa/correos-pone-en-funcionamiento-cerca-de-22-000-dispositivos-portatiles-con-mejoras-en-prestaciones-para-su-plantilla-de-reparto/"
for i, (enun, ops, corr, cita, expl, dif) in enumerate([
    ("Las PDA de Correos ayudan especialmente en:",
     ["Clasificación de paquetería y reparto", "Solo la venta de sellos", "Solo la atención telefónica", "Solo la contabilidad"],
     0, "Las nuevas PDAs ayudan en los procesos que se realizan en los centros de clasificación de paquetería y mejoran los servicios que se realizan durante el reparto de envíos",
     "La nota oficial vincula las PDA a clasificación y reparto.", 1),
    ("El peso aproximado de las nuevas PDA de Correos es:",
     ["260 gramos", "1 kilo", "500 gramos", "100 gramos"],
     0, "con tan solo 260 gramos de peso",
     "La nota indica 260 gramos.", 1),
    ("La pantalla de las nuevas PDA mide:",
     ["5,5 pulgadas", "3 pulgadas", "10 pulgadas", "7 pulgadas"],
     0, "Su pantalla más grande (5,5 pulgadas)",
     "La pantalla es de 5,5 pulgadas.", 1),
    ("La memoria interna de las nuevas PDA es de:",
     ["6 GB", "1 GB", "16 GB", "512 MB"],
     0, "dispone de una memoria interna de 6 GB",
     "La memoria pasa a 6 GB.", 2),
    ("Las nuevas PDA permiten a los carteros rurales ofrecer:",
     ["El pago con tarjeta desde el dispositivo", "Solo el cobro en efectivo", "Solo la firma en papel", "Solo el aviso de llegada"],
     0, "ofrecer a los clientes el pago de sus servicios con tarjeta bancaria desde el propio dispositivo portátil",
     "El pago con tarjeta se incorpora a la PDA.", 2),
    ("El uso de las PDA contribuye a extender los servicios:",
     ["Al entorno rural", "Solo a capitales de provincia", "Solo a aeropuertos", "Solo a oficinas centrales"],
     0, "su uso va a contribuir a extender los servicios al entorno rural",
     "La nota destaca el entorno rural.", 1),
], 1):
    co.append(P(id=f"co-t06-r{i:02d}", ley=None, fuente=F_PDA, articulo="PDA Correos", enunciado=enun,
                opciones=ops, correcta=corr, cita=cita, explicacion=expl, dificultad=dif,
                temas={"correos": 6}, fecha=None))

# T7 admisión
filas7 = [
    ("rd-437-2024", "16", "2025-12-20", "Los operadores admiten un envío si está debidamente acondicionado y:",
     ["Se satisface el precio correspondiente", "El destinatario es cliente habitual", "Pesa menos de 20 gramos", "Va sin dirección"],
     0, "siempre que se presenten debidamente acondicionados y se satisfaga el precio correspondiente",
     "Acondicionamiento y pago son requisitos de admisión.", 1),
    ("rd-437-2024", "16", "2025-12-20", "Un envío está debidamente acondicionado cuando se presenta:",
     ["En la forma definitiva para recogerlo, transportarlo y entregarlo, con dirección", "Abierto y sin embalaje", "Sin dirección", "Solo con el nombre del remitente"],
     0, "cuando se presente en la forma definitiva en la cual debe ser recogido, transportado y entregado, incluyendo la dirección a la que debe ser expedido",
     "La forma definitiva incluye la dirección.", 2),
    ("rd-437-2024", "14.1", "2025-12-20", "El franqueo acredita:",
     ["El pago de los servicios postales", "La identidad del destinatario", "El peso exacto", "La aduana de destino"],
     0, "El franqueo es la forma de acreditar el pago de los servicios postales",
     "Franquear es acreditar el pago.", 1),
    ("rd-437-2024", "14.2", "2025-12-20", "Los sellos de correo oficiales solo pueden usarlos:",
     ["El operador designado del servicio postal universal", "Cualquier operador privado", "Solo las empresas de mensajería", "Cualquier particular para reventa"],
     0, "únicamente podrán ser utilizados por el operador designado para la prestación del servicio postal universal",
     "Los signos oficiales son del operador designado.", 2),
    ("ley-43-2010", "3.12.b", "2025-12-19", "La admisión es el acto por el que el operador:",
     ["Recibe los envíos que le confía el remitente y se hace responsable del proceso", "Entrega el envío al destinatario", "Clasifica en el centro de destino", "Archiva la reclamación"],
     0, "La admisión por el operador postal de los envíos postales que le son confiados por el remitente para la realización del proceso postal integral y del que se hace responsable",
     "En la admisión el operador asume el proceso postal.", 1),
    ("ley-43-2010", "3.13", "2025-12-19", "Son puntos de acceso a la red postal, entre otros:",
     ["Oficinas, estafetas y buzones", "Solo los aeropuertos", "Solo los domicilios", "Solo los juzgados"],
     0, "tales como los centros de admisión masiva, las oficinas, estafetas y buzones a disposición del público",
     "La ley enumera esos puntos de acceso.", 1),
    ("ley-43-2010", "3.2", "2025-12-19", "Un envío postal es:",
     ["Todo objeto destinado a ser expedido a la dirección indicada por el remitente", "Solo una carta ordinaria", "Solo un paquete con valor comercial", "Solo un telegrama"],
     0, "todo objeto destinado a ser expedido a la dirección indicada por el remitente sobre el objeto mismo o sobre su envoltorio",
     "El concepto incluye correspondencia y paquetes.", 1),
    ("ley-43-2010", "3.4", "2025-12-19", "El envío certificado comporta:",
     ["Garantía fija contra pérdida, robo o deterioro y, en su caso, prueba de depósito o entrega", "Entrega sin identificación", "Ausencia de seguimiento", "Gratuidad total"],
     0, "comporta una garantía fija contra los riesgos de pérdida, robo o deterioro, y que facilita al remitente, en su caso y a petición de éste, una prueba de depósito del envío postal o de su entrega al destinatario",
     "El certificado añade garantía y prueba.", 2),
    ("ley-43-2010", "3.9", "2025-12-19", "El operador designado es aquel al que el Estado encomienda:",
     ["La prestación del servicio postal universal", "Solo la paquetería urgente", "Solo la filatelia", "Solo el correo interno de la AGE"],
     0, "el operador al que el Estado ha encomendado la prestación del servicio postal universal",
     "La designación recae en el prestador del SPU.", 1),
    ("rd-437-2024", "24", "2025-12-20", "No pueden circular como envío postal:",
     ["Los objetos prohibidos por el reglamento", "Cualquier libro", "Cualquier carta ordinaria", "Cualquier paquete nacional"],
     0, "sin perjuicio de lo establecido respecto a los objetos prohibidos para circular como envíos postales",
     "La admisión respeta la lista de objetos prohibidos.", 2),
    ("ley-43-2010", "3.1", "2025-12-19", "Los servicios postales consisten en:",
     ["Recogida, admisión, clasificación, transporte, distribución y entrega", "Solo la venta de sellos", "Solo el transporte aéreo", "Solo la atención telefónica"],
     0, "cualesquiera servicios consistentes en la recogida, la admisión, la clasificación, el transporte, la distribución y la entrega de envíos postales",
     "El proceso postal es integral.", 1),
    ("ley-43-2010", "3.15", "2025-12-19", "La dirección postal identifica a remitentes o destinatarios y:",
     ["Las señas de un domicilio", "Solo el número de cuenta", "Solo el DNI", "Solo el correo electrónico"],
     0, "así como las señas de un domicilio, que contendrá el nombre de la vía y el número de la finca",
     "La dirección incluye vía y número.", 1),
    ("rd-437-2024", "15", "2025-12-20", "Los envíos postales deben circular:",
     ["Conforme a las condiciones del reglamento", "Sin ningún requisito", "Solo si son certificados", "Solo en días laborables"],
     0, "Envíos postales",
     "El artículo 15 regula los envíos postales.", 3),
    ("ley-43-2010", "3.14", "2025-12-19", "El usuario del servicio postal puede ser:",
     ["Remitente o destinatario", "Solo el remitente", "Solo el operador", "Solo el cartero"],
     0, "beneficiaria de la prestación de un servicio postal como remitente o como destinatario",
     "Usuario es remitente o destinatario.", 1),
    ("rd-437-2024", "8", "2025-12-20", "Los operadores deben cumplir la obligación de:",
     ["Identificación", "Ocultar su nombre comercial", "No informar de precios", "Rechazar toda reclamación"],
     0, "Obligación de identificación de los operadores postales",
     "El artículo 8 impone identificarse.", 2),
    ("ley-43-2010", "23.c", "2025-12-19", "No se puede denegar la admisión si el envío reúne los requisitos y:",
     ["Se satisface el precio", "El remitente es famoso", "El destino es capital", "El envío es urgente"],
     0, "No denegar la admisión de los envíos cuando estos reúnan los requisitos reglamentarios y se satisfaga el precio correspondiente",
     "Requisitos y precio bastan para admitir.", 2),
]
for i, f in enumerate(filas7, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = f
    co.append(P(id=f"co-t07-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas={"correos": 7}, fecha=fecha))

# T8 tratamiento
filas8 = [
    ("ley-43-2010", "3.12.c", "La clasificación lleva los envíos desde el punto de acceso hasta:",
     ["El centro de distribución", "El domicilio del destinatario", "La aduana siempre", "El archivo"],
     0, "La clasificación de estos envíos desde el punto de acceso a la red postal hasta el centro de distribución",
     "Clasificar es ordenar hasta el centro de distribución.", 1),
    ("ley-43-2010", "3.12.d", "El transporte de los envíos se realiza:",
     ["Por cualquier tipo de medios hasta su distribución final", "Solo a pie", "Solo en avión", "Solo en tren"],
     0, "El transporte de los envíos postales efectuado por cualquier tipo de medios hasta su distribución final",
     "El medio de transporte no está tasado.", 1),
    ("ley-43-2010", "3.12.a", "La recogida se hace en:",
     ["Los puntos de acceso de todo el territorio nacional", "Solo en Madrid", "Solo en oficinas centrales", "Solo en domicilios rurales"],
     0, "La recogida de los envíos postales en los puntos de acceso de todo el territorio nacional",
     "La red cubre todo el territorio.", 1),
    ("rd-437-2024", "12", "Los servicios postales se prestan:",
     ["Según el reglamento de servicios postales", "Sin norma aplicable", "Solo por contrato verbal", "Solo en festivos"],
     0, "Servicios postales",
     "El artículo 12 define los servicios postales.", 2),
    ("rd-437-2024", "13", "Los servicios postales se clasifican:",
     ["Según el reglamento", "Libremente por cada cartero", "Solo en urgentes", "Solo en internacionales"],
     0, "Clasificación de los servicios postales",
     "El artículo 13 clasifica los servicios.", 2),
    ("ley-43-2010", "3.12", "La red postal permite, en particular, recogida, admisión, clasificación, transporte, distribución y:",
     ["Entrega", "Archivo judicial", "Inspección tributaria", "Matriculación"],
     0, "permiten, en particular",
     "La red cubre todo el proceso hasta la entrega.", 1),
]
for i, f in enumerate(filas8, 1):
    ley, art, enun, ops, corr, cita, expl, dif = f
    fecha = "2025-12-19" if ley.startswith("ley") else "2025-12-20"
    co.append(P(id=f"co-t08-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas={"correos": 8}, fecha=fecha))

# T9 distribución y entrega
filas9 = [
    ("17", "Con carácter general, los envíos se entregan:",
     ["Al destinatario o persona autorizada en la dirección de la cubierta", "A cualquier vecino sin identificar", "Solo en oficina central", "Solo al remitente"],
     0, "los envíos postales se entregarán al destinatario o persona autorizada en la dirección que figure en la cubierta del envío postal",
     "La entrega ordinaria es en la dirección del envío.", 1),
    ("18", "Salvo prohibición, puede recibir el envío:",
     ["Cualquier persona en esa dirección que se identifique y se haga cargo", "Solo el destinatario en persona", "Cualquier menor sin identificar", "Solo el portero sin DNI"],
     0, "cualquier persona que se encuentre en la dirección que figure en la cubierta del envío, haga constar su identidad y se haga cargo de ellos",
     "La autorización tácita exige identidad y hacerse cargo.", 2),
    ("18", "Quien recibe el envío debe identificarse con:",
     ["DNI, pasaporte, permiso de conducción o tarjeta de residencia", "Solo el carné de biblioteca", "Solo una tarjeta de visita", "Nada si es conocido del barrio"],
     0, "mediante la exhibición de su documento nacional de identidad, pasaporte, permiso de conducción o tarjeta de residencia",
     "El reglamento enumera los documentos válidos.", 1),
    ("19", "El domicilio, a efectos de entrega, incluye:",
     ["Vía, número, código postal y localidad, entre otros datos", "Solo el nombre del destinatario", "Solo el teléfono", "Solo el correo electrónico"],
     0, "Tipo y denominación de la vía pública",
     "El artículo 19 detalla los elementos del domicilio.", 2),
    ("20", "Los envíos certificados solo se entregan:",
     ["Previa firma, al destinatario o persona autorizada", "Sin firma en el buzón", "A cualquier transeúnte", "Solo al remitente"],
     0, "Los envíos certificados sólo podrán entregarse, previa firma, a los respectivos destinatarios o a otra persona autorizada por los mismos",
     "El certificado exige firma e identificación.", 1),
    ("21", "Los apartados postales son:",
     ["Una forma alternativa de entrega en casilleros de oficina", "Un tipo de multa", "Un sello oficial", "Un buzón de calle"],
     0, "como forma alternativa de entrega a las otras previstas en este reglamento",
     "El apartado es entrega alternativa en oficina.", 2),
    ("22", "Si no se pudo entregar en la dirección, el envío puede entregarse:",
     ["En oficina, dejando aviso de llegada", "Tirándolo al contenedor", "Devolviéndolo sin aviso", "Dejándolo en la acera"],
     0, "se procederá a dejar al destinatario un aviso de llegada en el correspondiente casillero",
     "El aviso de llegada permite retirar el envío en oficina.", 1),
    ("23", "El aviso de llegada se deposita:",
     ["En el casillero domiciliario en el intento fallido", "En el tablón del ayuntamiento", "Solo por correo electrónico", "Nunca"],
     0, "mediante un aviso de llegada que se depositará en el casillero domiciliario en el momento del intento de entrega fallida",
     "El aviso se deja en el casillero.", 1),
    ("23", "En el aviso de llegada debe constar, entre otros datos:",
     ["El remitente, la oficina, el horario y el plazo de retirada", "Solo el nombre del cartero", "Solo el peso", "Solo el precio"],
     0, "deberá constar, además del remitente del envío, la dirección de la oficina, el horario y el plazo de permanencia en la misma para su retirada",
     "El aviso informa de dónde y hasta cuándo retirar.", 2),
    ("19", "La entrega ordinaria no certificada puede hacerse:",
     ["En el casillero domiciliario si las dimensiones lo permiten", "Solo en mano siempre", "Solo en oficina central", "Solo con notario"],
     0, "se podrá realizar en los casilleros domiciliarios instalados al efecto cuando sus dimensiones lo permitan",
     "Los ordinarios caben en el casillero si el tamaño lo permite.", 2),
]
for i, f in enumerate(filas9, 1):
    art, enun, ops, corr, cita, expl, dif = f
    co.append(P(id=f"co-t09-r{i:02d}", ley="rd-437-2024", articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas={"correos": 9}, fecha="2025-12-20"))

# T10 cliente
filas10 = [
    ("rd-951-2005", "14", "2025-12-18", "La unidad de quejas y sugerencias debe:",
     ["Recoger la insatisfacción y las iniciativas de mejora, y responder al ciudadano", "Archivar las quejas sin respuesta", "Cobrar por cada queja", "Remitirlas solo a prensa"],
     0, "con objeto de recoger y tramitar tanto las manifestaciones de insatisfacción de los usuarios con los servicios como las iniciativas para mejorar su calidad",
     "Quejas y sugerencias son herramienta de calidad.", 1),
    ("rd-951-2005", "15.2", "2025-12-18", "Las quejas pueden presentarse:",
     ["Presencialmente, por correo postal y por medios telemáticos", "Solo en persona", "Solo por fax", "Solo ante notario"],
     0, "Los usuarios podrán formular sus quejas o sugerencias presencialmente, por correo postal y por medios telemáticos",
     "Hay varios canales de presentación.", 1),
    ("rd-951-2005", "15.4", "2025-12-18", "Tras presentar una queja, el usuario:",
     ["Recibe constancia de su presentación", "No recibe ningún justificante", "Debe esperar un año", "Pierde el derecho a reclamar"],
     0, "los usuarios recibirán constancia de su presentación a través del medio que indiquen",
     "Debe quedar constancia de la presentación.", 1),
    ("rd-437-2024", "9", "2025-12-20", "Los operadores deben informar a los usuarios:",
     ["Sobre los servicios postales", "Solo si lo pide un juez", "Nunca de los precios", "Solo en inglés"],
     0, "Obligación de información a los usuarios de los servicios postales",
     "El artículo 9 impone informar.", 1),
    ("rd-437-2024", "10", "2025-12-20", "Los operadores deben resolver:",
     ["Reclamaciones e indemnizaciones a los usuarios", "Solo las quejas internas", "Solo los recursos de alzada", "Nada relacionado con usuarios"],
     0, "Obligación de resolución de reclamaciones e indemnizaciones a los usuarios de los servicios postales",
     "Hay deber de resolver reclamaciones.", 2),
    ("ley-43-2010", "3.14", "2025-12-19", "El usuario es titular de los derechos del:",
     ["Título II de la Ley 43/2010", "Código Penal", "Estatuto de los Trabajadores", "Reglamento de armas"],
     0, "titular de los derechos a que se refiere el Título II de esta ley",
     "Los derechos de usuarios están en el título II.", 2),
]
for i, f in enumerate(filas10, 1):
    ley, art, fecha, enun, ops, corr, cita, expl, dif = f
    co.append(P(id=f"co-t10-r{i:02d}", ley=ley, articulo=art, enunciado=enun, opciones=ops, correcta=corr,
                cita=cita, explicacion=expl, dificultad=dif, temas={"correos": 10}, fecha=fecha))

dump("co-refuerzo-01.json", "Correos. Refuerzo de temas 6 a 10. Lote 1.", co[:30])
dump("co-refuerzo-02.json", "Correos. Refuerzo de temas 6 a 10. Lote 2.", co[30:])
