#!/usr/bin/env python3
"""Refuerzo de Policía Nacional, temas 28, 29 y 34."""
from pla_lote import item, volcar

IMF = "https://www.imf.org/external/np/exr/ib/2000/041200to.htm"
FSM = "https://www.pressenza.com/wp-content/uploads/2021/01/FSM-Carta-es.pdf"
ACT = "https://es.wikipedia.org/wiki/Actitud"
EST = "https://es.wikipedia.org/wiki/Estereotipo"
GRU = "https://es.wikipedia.org/wiki/Grupo_social"
OMS = "https://www.who.int/health-topics/drugs-psychoactive"
TOL = "https://en.wikipedia.org/wiki/Drug_tolerance"
PSI = "https://en.wikipedia.org/wiki/Psychoactive_drug"


def Q(rows, temas):
    out = []
    for i, r in enumerate(rows):
        id_, ley, art, enun, ok, m1, m2, m3, cita, expl, dif, fuente = r
        out.append(
            item(
                id=id_,
                ley=ley,
                articulo=art,
                enunciado=enun,
                ok=ok,
                malas=[m1, m2, m3],
                cita=cita,
                expl=expl,
                dificultad=dif,
                tema=temas[i],
                pos=i % 4,
                fuente=fuente,
                oposicion="policia-nacional",
            )
        )
    return out


filas = [
("pn-t28-r01", None, "I. Introduction", "Según el FMI, la globalización ofrece:",
 "Amplias oportunidades de desarrollo mundial, aunque no avanza de manera uniforme",
 "Solo riesgos, sin ninguna ventaja", "Un avance idéntico en todos los países", "La desaparición inmediata de la pobreza",
 "Globalization offers extensive opportunities for truly worldwide development but it is not progressing evenly",
 "El FMI ve oportunidades reales, con un avance desigual.", 1, IMF),
("pn-t28-r02", None, "I. Introduction", "Según el FMI, los países que han logrado integrarse en la economía global:",
 "Crecen más rápido y reducen la pobreza",
 "Ven estancar siempre sus economías", "Pierden todo el comercio exterior", "Dejan de crecer por definición",
 "Countries that have been able to integrate are seeing faster growth and reduced poverty",
 "La integración se asocia a más crecimiento y menos pobreza.", 1, IMF),
("pn-t28-r03", None, "I. Introduction", "El FMI señala que las oportunidades de la globalización:",
 "No llegan sin riesgos, como los movimientos volátiles de capital",
 "Carecen de cualquier riesgo", "Solo afectan al comercio de bienes", "Eliminan toda inestabilidad financiera",
 "the opportunities of globalization do not come without risks",
 "Hay riesgos, entre ellos la volatilidad de capitales.", 2, IMF),
("pn-t28-r04", None, "II. What is Globalization?", "El FMI describe la globalización económica como:",
 "Un proceso histórico, resultado de la innovación humana y del progreso tecnológico",
 "Un fenómeno solo cultural", "Una decisión de un único Estado", "Un proceso ajeno a la tecnología",
 "Economic \"globalization\" is a historical process, the result of human innovation and technological progress",
 "La globalización económica es un proceso histórico y tecnológico.", 1, IMF),
("pn-t28-r05", None, "II. What is Globalization?", "El término globalización se usa comúnmente desde:",
 "La década de 1980",
 "El siglo XIX", "El año 2008", "La posguerra inmediata",
 "The term has come into common usage since the 1980s",
 "El uso común del término arranca en los años ochenta.", 2, IMF),
("pn-t28-r06", None, "II. What is Globalization?", "Según el FMI, los mercados promueven la eficiencia mediante:",
 "La competencia y la división del trabajo",
 "El aislamiento comercial", "La fijación estatal de todos los precios", "La prohibición de especializarse",
 "Markets promote efficiency through competition and the division of labor",
 "Competencia y especialización son el mecanismo de eficiencia.", 2, IMF),
("pn-t28-r07", None, "Principio 1", "Según su Carta, el Foro Social Mundial es:",
 "Un espacio abierto de encuentro para reflexionar, debatir y articular acciones",
 "Un partido político internacional", "Un organismo de la ONU", "Una cumbre exclusiva de Gobiernos",
 "El Foro Social Mundial es un espacio abierto de encuentro para: intensificar la reflexión, realizar un debate democrático de ideas, elaborar propuestas",
 "El Foro se define como espacio abierto de la sociedad civil.", 1, FSM),
("pn-t28-r08", None, "Principio 2", "La Carta del Foro Social Mundial recoge la proclamación de que:",
 "Otro mundo es posible",
 "El mercado se basta solo", "Los Estados deben desaparecer", "La globalización es irreversible",
 "otro mundo es posible",
 "Esa proclamación orienta la continuidad del Foro.", 1, FSM),
("pn-t29-r01", None, "Definición", "Según Eiser, una actitud es:",
 "Una predisposición aprendida a responder de un modo consistente a un objeto social",
 "Un reflejo innato e inmutable", "Una conducta solo motora", "Un rasgo exclusivamente genético",
 "predisposición aprendida a responder de un modo consistente a un objeto social",
 "Eiser define la actitud como predisposición aprendida.", 1, ACT),
("pn-t29-r02", None, "Definición", "Las actitudes se consideran variables intercurrentes porque:",
 "No son observables directamente, pero se infieren de conductas observables",
 "Se miden siempre de forma directa", "Son innatas y visibles", "No influyen en la conducta",
 "Las actitudes son consideradas variables intercurrentes, al no ser observables directamente pero sujetas a inferencias observables",
 "La actitud se infiere; no se observa de forma directa.", 2, ACT),
("pn-t29-r03", None, "Otras definiciones", "Allport define la actitud como:",
 "Una disposición mental y neurológica organizada a partir de la experiencia",
 "Un instinto hereditario", "Una emoción momentánea", "Una norma jurídica",
 "Una actitud es una disposición mental y neurológica, que se organiza a partir de la experiencia",
 "Allport subraya la disposición organizada por la experiencia.", 2, ACT),
("pn-t29-r04", None, "Estereotipo", "Un estereotipo es:",
 "Una percepción o creencia generalizada sobre un grupo o categoría de personas",
 "Una conducta de ayuda", "Una norma legal", "Un rasgo solo individual",
 "la percepción o creencias generalizadas, que se tiene sobre un determinado grupo o categoría de personas",
 "El estereotipo generaliza atributos de un grupo.", 1, EST),
("pn-t29-r05", None, "Estereotipo", "Representar a alguien con ciertas características remite a un estereotipo; llevar adelante acciones sobre la base de prejuicios supone:",
 "Una discriminación",
 "Una actitud neutra", "Un grupo de referencia", "Una norma de cortesía",
 "llevar adelante acciones sobre la base de esos prejuicios supone una discriminación",
 "La discriminación es la conducta basada en el prejuicio.", 2, EST),
("pn-t29-r06", None, "Definición", "Un grupo social es:",
 "Un conjunto de individuos que desempeñan un rol social dentro de una sociedad",
 "Cualquier reunión casual en una parada", "Solo una familia nuclear", "Únicamente un partido político",
 "Un grupo social es un conjunto de individuos (dos o más personas) que desempeñan un rol social dentro de una sociedad",
 "El grupo social implica roles y pertenencia.", 1, GRU),
("pn-t34-r01", None, "Overview", "Según la OMS, el uso de drogas psicoactivas sin supervisión médica:",
 "Se asocia a riesgos importantes para la salud y puede llevar a trastornos por consumo",
 "Carece de cualquier riesgo", "Solo afecta al sueño", "Es siempre terapéutico",
 "The use of psychoactive drugs without medical supervision is associated with significant health risks and can lead to the development of drug use disorders",
 "El uso no supervisado entraña riesgos y posibles trastornos.", 1, OMS),
("pn-t34-r02", None, "Overview", "La OMS indica que la producción, distribución, venta o uso no médico de muchas drogas psicoactivas:",
 "Está controlada o prohibida fuera de los cauces legales",
 "Es libre en todos los países", "Solo depende del precio", "Carece de regulación internacional",
 "Production, distribution, sale or non-medical use of many psychoactive drugs is either controlled or prohibited outside legally sanctioned channels by law",
 "Muchas de esas sustancias están sometidas a control legal.", 2, OMS),
("pn-t34-r03", None, "Glosario", "La sensibilización a una droga, o tolerancia inversa, es:",
 "El efecto creciente de una droga tras su administración repetida a una dosis dada",
 "La disminución del efecto tras el uso repetido", "La ausencia total de efecto", "Un síndrome de abstinencia",
 "drug sensitization or reverse tolerance – the escalating effect of a drug resulting from repeated administration at a given dose",
 "La tolerancia inversa aumenta el efecto con la repetición.", 2, TOL),
("pn-t34-r04", None, "Glosario", "El síndrome de abstinencia son los síntomas que aparecen:",
 "Al cesar el consumo repetido de una droga",
 "Solo en la primera dosis", "Únicamente durante el consumo", "Exclusivamente por tolerancia",
 "drug withdrawal – symptoms that occur upon cessation of repeated drug use",
 "La abstinencia aparece al interrumpir el consumo repetido.", 1, TOL),
("pn-t34-r05", None, "Clasificación", "Una droga psicoactiva es una sustancia química que:",
 "Altera el funcionamiento del cerebro",
 "Solo actúa sobre el aparato digestivo", "Carece de efecto mental", "Solo modifica la temperatura corporal",
 "Chemical substance that alters brain function",
 "La definición parte de la alteración de la función cerebral.", 1, PSI),
("pn-t34-r06", None, "Glosario", "Un trastorno por consumo de sustancias es una condición en la que el uso:",
 "Produce un deterioro o malestar clínicamente significativo",
 "Carece de consecuencias", "Mejora siempre el rendimiento", "Solo afecta al apetito",
 "substance use disorder – a condition in which the use of substances leads to clinically and functionally significant impairment or distress",
 "El trastorno implica deterioro o malestar significativo.", 2, TOL),
]

temas = [28] * 8 + [29] * 6 + [34] * 6
volcar(
    "pn-refuerzo-temas-28-29-34.json",
    "Refuerzo de Policía Nacional, temas 28, 29 y 34.",
    Q(filas, temas),
)
