#!/usr/bin/env python3
"""Guardia Civil: temas 18, 19, 20, 21 y 24."""
from lib_refuerzo import escribir, pregunta

GC = lambda n: {"guardia-civil": n}
F_ONU = "https://www.ohchr.org/es/instruments-mechanisms/instruments/basic-principles-use-force-and-firearms-law-enforcement"

def lote(pref, ley, fecha, tema, filas, fuente=None):
    out = []
    for i, fila in enumerate(filas, 1):
        art, enun, ops, corr, cita, expl, dif = fila
        kw = dict(id=f"{pref}-{i:03d}", ley=ley, articulo=art, enunciado=enun, opciones=ops,
                  correcta=corr, cita=cita, explicacion=expl, dificultad=dif, temas=GC(tema), fecha=fecha)
        if fuente:
            kw["fuente"] = fuente
        out.append(pregunta(**kw))
    return out

t18 = lote("gc-t18", "rd-1071-2007", "2025-12-19", 18, [
    ("3", "El sistema de referencia geodésico oficial en la Península y Baleares es:",
     ["ETRS89", "ED50", "REGCAN95", "WGS72"], 0,
     "Se adopta el sistema ETRS89 (European Terrestrial Reference System 1989) como sistema de referencia geodésico oficial en España",
     "El RD 1071/2007 adopta ETRS89 para Península y Baleares.", 1),
    ("3", "En las Islas Canarias el sistema geodésico oficial es:",
     ["REGCAN95", "ETRS89 exclusivamente", "ED50", "NAD27"], 0,
     "En el caso de las Islas Canarias, se adopta el sistema REGCAN95",
     "Canarias usa REGCAN95, compatible con ETRS89.", 1),
    ("3", "ETRS89 y REGCAN95 tienen asociado el elipsoide:",
     ["GRS80", "Hayford 1924", "Struve", "Clarke 1866"], 0,
     "Ambos sistemas tienen asociado el elipsoide GRS80",
     "Ambos sistemas se apoyan en el elipsoide GRS80.", 2),
    ("3", "ETRS89 y REGCAN95 están materializados por la red:",
     ["REGENTE", "REDNAP", "ROI antigua", "ED50"], 0,
     "están materializados por el marco que define la Red Geodésica Nacional por Técnicas Espaciales, REGENTE",
     "La materialización es REGENTE y sus densificaciones.", 2),
    ("4.1", "En la Península, la referencia de altitudes se toma de:",
     ["El nivel medio del mar en Alicante", "El nivel medio del mar en Cádiz", "El mareógrafo de Santander", "El cero del puerto de Valencia"], 0,
     "Se tomará como referencia de altitudes los registros del nivel medio del mar en Alicante para la Península",
     "El origen altimétrico peninsular es Alicante.", 1),
    ("4.2", "El sistema altimétrico está materializado por:",
     ["Las líneas de la Red de Nivelación de Alta Precisión", "Solo los vértices REGENTE", "La red de mareógrafos de Canarias", "Los puntos ED50"], 0,
     "El sistema está materializado por las líneas de la Red de Nivelación de Alta Precisión",
     "La altimetría se materializa en la REDNAP.", 2),
    ("5.1", "Para cartografía terrestre a escala igual o menor de 1:500.000 se adopta:",
     ["ETRS-Cónica Conforme de Lambert", "ETRS-Transversa de Mercator", "La proyección Mercator náutica", "La proyección poliédrica"], 0,
     "a escala igual o menor de 1:500.000, se adopta el sistema de referencia de coordenadas ETRS-Cónica Conforme de Lambert",
     "Las escalas pequeñas usan Lambert.", 2),
    ("5.2", "Para cartografía terrestre a escalas mayores de 1:500.000 se adopta:",
     ["ETRS-Transversa de Mercator", "ETRS-Cónica Conforme de Lambert", "La proyección Mercator náutica", "La proyección UTM del Decreto 2303/1970"], 0,
     "a escalas mayores de 1:500.000, se adopta el sistema de referencia de coordenadas ETRS-Transversa de Mercator",
     "Las escalas grandes usan Transversa de Mercator.", 2),
    ("5.3", "Para la cartografía náutica se adopta la proyección:",
     ["Mercator", "Cónica de Lambert", "Polar estereográfica", "Sinusoidal"], 0,
     "Para cartografía náutica se adopta la proyección Mercator",
     "La náutica usa Mercator.", 1),
    ("6.1", "La serie fundamental de división de hojas de la cartografía oficial es:",
     ["El Mapa Topográfico Nacional a escala 1:50.000", "El mapa 1:25.000", "El mapa 1:200.000", "El mapa 1:10.000"], 0,
     "el Mapa Topográfico Nacional a escala 1:50.000 (MTN50) es la serie fundamental en lo que a división de hojas se refiere",
     "El MTN50 es la serie fundamental.", 1),
    ("6.2", "Las hojas del MTN50 tienen un tamaño de:",
     ["10' en latitud y 20' en longitud", "5' en latitud y 10' en longitud", "1° en latitud y 1° en longitud", "20' en latitud y 10' en longitud"], 0,
     "Las hojas del MTN50 tendrán un tamaño de 10' en latitud y 20' en longitud",
     "Cada hoja MTN50 mide 10 por 20 minutos.", 2),
    ("6.3", "Una hoja 1:25.000 resulta de dividir la hoja MTN50 en:",
     ["Cuatro cuartos", "Dieciséis partes", "Sesenta y cuatro partes", "Dos mitades"], 0,
     "Las hojas a escala 1:25.000 tendrán un tamaño de 5' x 10' que resultará de dividir la correspondiente hoja del MTN50 en cuatro cuartos",
     "El 1:25.000 parte el MTN50 en cuatro.", 2),
    ("1", "El RD 1071/2007 regula el sistema de referencia sobre el que se debe compilar:",
     ["Toda la información geográfica y cartografía oficial", "Solo la cartografía militar", "Solo los planos catastrales urbanos", "Solo las cartas náuticas"], 0,
     "Este real decreto regula el sistema de referencia geodésico sobre el que se debe compilar toda la información geográfica y cartografía oficial",
     "El ámbito es toda la cartografía oficial.", 1),
    ("DT2", "Desde el 1 de enero de 2015, la cartografía oficial de las Administraciones debe compilarse:",
     ["Conforme al RD 1071/2007", "Solo en ED50", "Solo en coordenadas locales municipales", "Sin sistema de referencia obligatorio"], 0,
     "deberá compilarse y publicarse conforme a lo que se dispone en este real decreto a partir del 1 de enero de 2015",
     "Desde 2015 rige el nuevo sistema.", 2),
])

t18b = lote("gc-t18b", "rd-1545-2007", "2025-12-19", 18, [
    ("2.1", "El Sistema Cartográfico Nacional es un modelo de actuación constituido en desarrollo de:",
     ["La Ley 7/1986, de Ordenación de la Cartografía", "La Ley 17/2015 de Protección Civil", "La Ley 39/2015", "El Código Civil"], 0,
     "El Sistema Cartográfico Nacional es un modelo de actuación, constituido en desarrollo de la Ley 7/1986, de 24 de enero, de Ordenación de la Cartografía",
     "El SCN desarrolla la Ley de Ordenación de la Cartografía.", 2),
    ("2.3.a", "Entre los instrumentos del Sistema Cartográfico Nacional figura:",
     ["El Equipamiento Geográfico de Referencia Nacional", "El Consejo de Seguridad Nuclear", "La Agencia Tributaria", "El Consejo General del Poder Judicial"], 0,
     "El Equipamiento Geográfico de Referencia Nacional",
     "El EGRN es uno de los instrumentos del Sistema.", 2),
    ("2.3.c", "Otro instrumento del Sistema Cartográfico Nacional es:",
     ["El Registro Central de Cartografía", "El Registro Civil Central", "El Registro Mercantil", "El Catastro de rústica únicamente"], 0,
     "El Registro Central de Cartografía",
     "El Registro Central de Cartografía forma parte del Sistema.", 1),
    ("2.3.e", "El órgano de coordinación del Sistema Cartográfico Nacional es:",
     ["El Consejo Superior Geográfico", "El Consejo de Ministros en pleno", "El Instituto Nacional de Estadística", "La Comisión Nacional de Energía"], 0,
     "El Consejo Superior Geográfico",
     "El Consejo Superior Geográfico es instrumento del Sistema.", 2),
    ("5", "La cartografía oficial se clasifica, entre otras, en cartografía:",
     ["Topográfica y temática", "Solo militar secreta", "Solo catastral urbana", "Solo náutica deportiva"], 0,
     "cartografía oficial",
     "El artículo 5 clasifica la cartografía oficial.", 3),
    ("1", "El RD 1545/2007 regula la recogida, almacenamiento, tratamiento y difusión de:",
     ["Información geográfica sobre el territorio nacional", "Solo datos tributarios", "Solo padrones municipales", "Solo historiales clínicos"], 0,
     "regula las actividades de recogida, almacenamiento, tratamiento y difusión de información geográfica sobre el territorio nacional",
     "El objeto es la información geográfica oficial.", 1),
    ("2.2.a", "Un objetivo del Sistema Cartográfico Nacional es garantizar:",
     ["La homogeneidad de la información producida por los organismos públicos", "La competencia exclusiva de un único ministerio", "La prohibición de difundir mapas", "La eliminación de las escalas"], 0,
     "Garantizar la homogeneidad de la información producida por la multiplicidad de organismos públicos",
     "El Sistema busca coherencia e interoperabilidad.", 2),
    ("2.2.c", "También es objetivo del Sistema asegurar:",
     ["La disponibilidad pública y actualización de los datos cartográficos de referencia", "El secreto de toda la cartografía", "La venta exclusiva a empresas", "La supresión del IGN"], 0,
     "Asegurar la disponibilidad pública y actualización de los datos cartográficos de referencia",
     "Los datos de referencia deben estar disponibles y actualizados.", 2),
])
t18b.append(pregunta(id="gc-t18b-009", ley="rd-1071-2007", articulo="4.1",
    enunciado="En cada una de las islas, la referencia de altitudes se toma de:",
    opciones=["Las referencias mareográficas locales", "El nivel medio del mar en Alicante", "El cero de Cádiz", "Un vértice REGENTE elegido al azar"],
    correcta=0, cita="las referencias mareográficas locales para cada una de las islas",
    explicacion="Las islas no usan el origen de Alicante.", dificultad=2, temas=GC(18), fecha="2025-12-19"))
t18b.append(pregunta(id="gc-t18b-010", ley="rd-1071-2007", articulo="6.3",
    enunciado="Las hojas a escala 1:10.000 resultan de dividir la hoja MTN50 en:",
    opciones=["Dieciséis partes", "Cuatro partes", "Sesenta y cuatro partes", "Ocho partes"],
    correcta=0, cita="Las hojas a escala 1:10.000 tendrán un tamaño de 2' 30'' x 5' que resultará de dividir la correspondiente hoja del MTN50 en dieciséis partes",
    explicacion="El 1:10.000 parte el MTN50 en dieciséis.", dificultad=3, temas=GC(18), fecha="2025-12-19"))
t18b.append(pregunta(id="gc-t18b-011", ley="rd-1071-2007", articulo="6.3",
    enunciado="Las hojas a escala 1:5.000 resultan de dividir la hoja MTN50 en:",
    opciones=["Sesenta y cuatro partes", "Dieciséis partes", "Cuatro partes", "Treinta y dos partes"],
    correcta=0, cita="Las hojas a escala 1:5.000 tendrán un tamaño de 1' 15'' x 2' 30'' que resultará de dividir la correspondiente hoja del MTN50 en sesenta y cuatro partes",
    explicacion="El 1:5.000 parte el MTN50 en sesenta y cuatro.", dificultad=3, temas=GC(18), fecha="2025-12-19"))
t18b.append(pregunta(id="gc-t18b-012", ley="rd-1545-2007", articulo="2.3.d",
    enunciado="Entre los instrumentos del Sistema Cartográfico Nacional está:",
    opciones=["La Infraestructura Nacional de Información Geográfica", "La Seguridad Social", "El Banco de España", "El Consejo de Estado"],
    correcta=0, cita="La Infraestructura Nacional de Información Geográfica",
    explicacion="La IDE nacional es instrumento del Sistema.", dificultad=2, temas=GC(18), fecha="2025-12-19"))
t18b.append(pregunta(id="gc-t18b-013", ley="rd-1545-2007", articulo="2.2.d",
    enunciado="El Sistema Cartográfico Nacional debe asegurar la calidad de:",
    opciones=["La producción cartográfica oficial y su utilidad como servicio público", "Solo los mapas turísticos privados", "Solo la cartografía militar clasificada", "Solo los planos de obra menor"],
    correcta=0, cita="Asegurar la calidad de la producción cartográfica oficial y su utilidad como servicio público",
    explicacion="La calidad y el servicio público son objetivos del Sistema.", dificultad=2, temas=GC(18), fecha="2025-12-19"))
t18b.append(pregunta(id="gc-t18b-014", ley="rd-1071-2007", articulo="4.3",
    enunciado="El cero hidrográfico, datum de las sondas, lo define y publica:",
    opciones=["El Instituto Hidrográfico de la Marina", "El Instituto Geográfico Nacional", "Cada ayuntamiento costero", "Puertos del Estado en exclusiva"],
    correcta=0, cita="será definido y publicado por el Instituto Hidrográfico de la Marina",
    explicacion="La altimetría náutica corresponde al Instituto Hidrográfico de la Marina.", dificultad=3, temas=GC(18), fecha="2025-12-19"))

# Fix t18 count: 14 + 8 + 6 = 28. t18 has 14, t18b originally 8 minus 1 plus 6 = 13, total 27. Add one more.
t18b.append(pregunta(id="gc-t18b-015", ley="rd-1545-2007", articulo="2.3.b",
    enunciado="Otro instrumento del Sistema Cartográfico Nacional son:",
    opciones=["Los Planes de producción de la cartografía oficial", "Los planes de igualdad de empresa", "Los planes de pensiones", "Los planes urbanísticos municipales aislados"],
    correcta=0, cita="Los Planes de producción de la cartografía oficial",
    explicacion="Los planes de producción forman parte de los instrumentos del Sistema.", dificultad=2, temas=GC(18), fecha="2025-12-19"))

escribir("gc-t18-01.json", "Guardia Civil, tema 18. Topografía, geodesia y cartografía oficial. Lote 1.", t18)
escribir("gc-t18-02.json", "Guardia Civil, tema 18. Sistema Cartográfico Nacional y escalas. Lote 2.", t18b)
print("t18", len(t18)+len(t18b))
