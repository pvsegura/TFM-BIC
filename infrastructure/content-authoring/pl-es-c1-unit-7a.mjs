// Polish for Spanish speakers — C1 unit 7A (Dzika widziano o świcie: -no / -to in depth — imperfective szukano /
// krzyczano, the verb keeps its case, genitive under negation, się is kept, human agent only, no przez;
// choice between active, został + participle, -no / -to and się) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-7a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u7-boar-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(7, "pl-es-c1-unit-7-boar", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u7a-listen-where",
  "perceive",
  "Diálogo: ¿dónde estaba el jabalí?",
  "Pod moim balkonem.",
  [
    "En el parque infantil, debajo del balcón de Lucía.",
    "En el aparcamiento de la oficina.",
    "En el bosque, lejos de las casas.",
  ],
);
b.mc(
  "pl-es-c1-u7a-listen-call",
  "perceive",
  "Diálogo: ¿quién avisó a la policía municipal?",
  "To byłaś ty!",
  ["Lucía", "El señor Zbyszek", "Tomek"],
);
b.mc(
  "pl-es-c1-u7a-listen-word",
  "perceive",
  "Diálogo: ¿cómo describió Lucía al animal por teléfono?",
  "No sabía la palabra dzik.",
  ["Como un cerdo grande y malo.", "Como un perro perdido.", "Como un oso pequeño."],
);
b.mc(
  "pl-es-c1-u7a-listen-zbyszek",
  "perceive",
  "Diálogo: ¿qué hacía el señor Zbyszek?",
  "W piżamie.",
  [
    "Buscaba al jabalí con una escoba.",
    "Hacía fotos desde la ventana.",
    "Daba de comer al jabalí.",
  ],
);
b.tf(
  "pl-es-c1-u7a-listen-found",
  "perceive",
  "Diálogo: según la noticia, al final encontraron al jabalí.",
  "Última frase que lee Tomek.",
  false,
);
b.mc(
  "pl-es-c1-u7a-listen-sandwich",
  "perceive",
  "Diálogo: ¿qué sospecha Ewa?",
  "To nie była twoja kanapka?",
  [
    "Que la comida junto a los columpios era de Lucía.",
    "Que Lucía se ha inventado la historia.",
    "Que el jabalí volverá mañana.",
  ],
);
// CONECTAR
b.match(
  "pl-es-c1-u7a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["dzik", "jabalí"],
    ["huśtawka", "columpio"],
    ["miotła", "escoba"],
    ["sprawca", "autor de un hecho"],
  ],
);
b.mc(
  "pl-es-c1-u7a-wezwac",
  "connect",
  "Alguien se ha desmayado. ¿Qué eliges?",
  "Llamar para que vengan.",
  ["Trzeba wezwać pogotowie.", "Trzeba zaprosić pogotowie.", "Trzeba ustalić pogotowie."],
);
b.mc(
  "pl-es-c1-u7a-ustalic",
  "connect",
  "¿Qué significa Policja ustaliła przyczynę wypadku?",
  "Ustalić en las noticias.",
  [
    "La policía averiguó la causa del accidente.",
    "La policía provocó el accidente.",
    "La policía acordó una cita por el accidente.",
  ],
);
b.tf(
  "pl-es-c1-u7a-mieszkaniec",
  "connect",
  "Mieszkaniec Warszawy es una persona que vive en Varsovia.",
  "Mieszkać → mieszkaniec.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u7a-aspect",
  "structure",
  "«Estuvieron buscando las llaves toda la tarde.» ¿Qué eliges?",
  "Proceso: imperfectivo.",
  [
    "Kluczy szukano całe popołudnie.",
    "Klucze znaleziono całe popołudnie.",
    "Klucze szukano całe popołudnie.",
  ],
);
b.mc(
  "pl-es-c1-u7a-genitive",
  "structure",
  "¿Qué frase es correcta?",
  "Szukać pide genitivo también aquí.",
  ["Szukano świadków wypadku.", "Szukano świadkowie wypadku.", "Szukano świadkom wypadku."],
);
b.mc(
  "pl-es-c1-u7a-negation",
  "structure",
  "Znaleziono portfel. → En negativo:",
  "¿Qué hace la negación con el acusativo?",
  ["Nie znaleziono portfela.", "Nie znaleziono portfel.", "Nie znaleziono portfelowi."],
);
b.mc(
  "pl-es-c1-u7a-sie",
  "structure",
  "«La gente se reía mucho.» ¿Qué eliges?",
  "El pronombre se conserva.",
  ["Dużo się śmiano.", "Dużo śmiano.", "Dużo się śmiane."],
);
b.mc(
  "pl-es-c1-u7a-human",
  "structure",
  "¿Qué frase NO es posible en polaco?",
  "El autor oculto tiene que ser una persona.",
  ["Całą noc padano.", "Całą noc tańczono.", "Całą noc rozmawiano."],
);
b.mc(
  "pl-es-c1-u7a-agent",
  "structure",
  "Quieres nombrar al autor. ¿Qué frase es correcta?",
  "Con przez, zostać.",
  [
    "Most został zbudowany przez wojsko.",
    "Most zbudowano przez wojsko.",
    "Most jest zbudowano przez wojsko.",
  ],
);
b.mc(
  "pl-es-c1-u7a-one-letter",
  "structure",
  "Elige la frase completa y correcta.",
  "Verbo o adjetivo: una letra.",
  [
    "Obraz namalowano w 1890 roku.",
    "Obraz namalowane w 1890 roku.",
    "Obrazu namalowany w 1890 roku.",
  ],
);
b.match(
  "pl-es-c1-u7a-match-pairs",
  "structure",
  "Une la forma personal con la impersonal.",
  "Mismo verbo, sin autor.",
  [
    ["widzieli", "widziano"],
    ["zamknęli", "zamknięto"],
    ["poprosili", "poproszono"],
    ["krzyczeli", "krzyczano"],
  ],
);
b.gap(
  "pl-es-c1-u7a-gap-forms",
  "structure",
  "Completa con la forma en -no / -to: otworzyć, robić, wezwać.",
  "Uno en -to, dos en -no.",
  "O szóstej ___ bramę. Przez cały czas ___ zdjęcia. Potem ___ policję.",
  [["otwarto"], ["robiono"], ["wezwano"]],
);
b.gap(
  "pl-es-c1-u7a-gap-cases",
  "structure",
  "Completa con el caso correcto: mieszkańcy (dativo), pies (genitivo), szkoła (acusativo).",
  "El verbo manda.",
  "Pomożono ___. Szukano zaginionego ___. Zamknięto ___.",
  [["mieszkańcom"], ["psa"], ["szkołę"]],
);
b.tf(
  "pl-es-c1-u7a-past-only",
  "structure",
  "Las formas en -no / -to se refieren siempre al pasado; para el presente se usa się: Tu się nie pali.",
  "Reparto de tiempos.",
  true,
);
b.order(
  "pl-es-c1-u7a-order-search",
  "structure",
  "Ordena: Se buscó al animal durante dos horas en los patios vecinos.",
  "Primero, el complemento en genitivo.",
  ["Zwierzęcia", "szukano", "przez dwie godziny", "na sąsiednich podwórkach."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u7a-to-no-window",
  "transform",
  "Borra al autor: Ktoś wybił szybę.",
  "Wybić → participio wybity.",
  ["Wybito szybę.", "Szybę wybito."],
);
b.ta(
  "pl-es-c1-u7a-to-no-wonder",
  "transform",
  "Borra al autor: Ludzie zastanawiali się, co się stało.",
  "El primer się también se queda.",
  ["Zastanawiano się, co się stało."],
);
b.ta(
  "pl-es-c1-u7a-to-negative",
  "transform",
  "Ponlo en negativo: Podano przyczynę.",
  "Acusativo → genitivo.",
  ["Nie podano przyczyny."],
);
b.ta(
  "pl-es-c1-u7a-to-active",
  "transform",
  "Di quién lo hizo, en voz activa (sujeto: Lucía): Wezwano straż miejską.",
  "Pasado femenino.",
  ["Lucía wezwała straż miejską."],
);
b.ta(
  "pl-es-c1-u7a-fix-agent",
  "transform",
  "Corrige con zostać: Dzika złapano przez leśników.",
  "Sujeto en nominativo.",
  ["Dzik został złapany przez leśników."],
);
b.ta(
  "pl-es-c1-u7a-translate-built",
  "transform",
  "Di en polaco con -no: La casa se construyó en 1912. (escribe el año en cifras)",
  "Como en las placas de los edificios.",
  ["Dom zbudowano w 1912 roku.", "Dom zbudowano w 1912 r.", "Ten dom zbudowano w 1912 roku."],
);
// SONAR
b.mc(
  "pl-es-c1-u7a-sound-stress",
  "sound",
  "¿Dónde va el acento en zastanawiano się?",
  "Się no cuenta.",
  ["za-sta-na-WIA-no się", "za-sta-na-wia-NO się", "za-sta-NA-wia-no się"],
);
b.mc(
  "pl-es-c1-u7a-sound-vowel",
  "sound",
  "¿Qué distingue al oído znaleziono de znalezione?",
  "Escucha el final.",
  ["Solo la última vocal.", "El lugar del acento.", "La consonante inicial."],
);
b.tf(
  "pl-es-c1-u7a-sound-straz",
  "sound",
  "En straż, la ż final se pronuncia sorda, como sz.",
  "Ensordecimiento a final de palabra.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u7a-culture-damage",
  "culture",
  "Texto: ¿qué consecuencias tuvo la visita?",
  "Nikomu nic się nie stało.",
  ["Ninguna: ni heridos ni daños.", "Un vecino herido leve.", "Dos columpios rotos."],
);
b.mc(
  "pl-es-c1-u7a-culture-sign",
  "culture",
  "Texto: ¿qué pide el cartel del parque?",
  "Dokarmiać.",
  [
    "No dar de comer a los jabalíes ni al señor Zbyszek.",
    "No hacer ruido por la noche.",
    "Llamar al bosque si aparece un animal.",
  ],
);
b.tf(
  "pl-es-c1-u7a-culture-straz",
  "culture",
  "La straż miejska y la policja son el mismo cuerpo.",
  "Una es municipal; la otra, estatal.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c1-u7a-write-news",
  "express",
  "Escribe en polaco una noticia breve sobre un suceso divertido en tu barrio. Usa al menos cinco formas en -no / -to, una de ellas negativa y otra con się.",
  "Comprueba: ningún autor con przez, el caso que pide cada verbo, genitivo tras la negación, się conservado, imperfectivo para el ambiente.",
  "Papuga w szkole. Wczoraj rano w szkole podstawowej na Mokotowie znaleziono zieloną papugę. Siedziała na mapie Europy i głośno mówiła „dzień dobry”. Lekcję przerwano, a dyrektorkę wezwano do klasy. Śmiano się tak głośno, że słychać było na ulicy. Właściciela szukano przez cały dzień, ale go nie znaleziono. Papudze dano wodę i jabłko. Zastanawiano się nawet, czy nie zapisać jej na lekcje polskiego.",
  ["cinco formas", "casos correctos", "estilo de noticia"],
  45,
  110,
  9,
);
b.write(
  "pl-es-c1-u7a-write-history",
  "express",
  "Escribe en polaco un texto para una placa o una guía sobre la historia de un edificio que conozcas: cuándo se construyó, para qué se usaba, qué se cambió.",
  "Comprueba: perfectivo para hechos con fecha (zbudowano, otwarto), imperfectivo para costumbres (mieszkano, sprzedawano), años con w … roku.",
  "Dom zbudowano w 1912 roku. Na parterze otwarto wtedy małą piekarnię, w której przez trzydzieści lat sprzedawano chleb i ciastka. Na piętrze mieszkano, a na strychu suszono pranie. Po wojnie budynek odnowiono i zmieniono okna. W 1998 roku piekarnię zamknięto. Dziś jest tu biblioteka, ale starego pieca nie usunięto.",
  ["aspecto", "casos", "claridad"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u7-boar-pl.webp",
    prompt:
      "Early morning light in the courtyard of a Warsaw housing estate next to a forest: a wild boar calmly eats a sandwich beside the swings of a playground, at a safe distance an older man in striped pyjamas and slippers holds a broom, neighbours on the balconies look down and take photos with their phones, a young dark-haired Spanish woman on the first-floor balcony talks on the phone in amazement, humorous and peaceful mood, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 7A", b.save(), "unit 7 total", renumber(7, PL));
