// Polish for Spanish speakers — A2 unit 8B (Najlepsze w Polsce: superlatives) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-8b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u8-quiz.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(8, "pl-es-a2-unit-8-records", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u8b-listen-river",
  "perceive",
  "Diálogo: ¿cuál es el río más largo de Polonia?",
  "Tak, Wisła. Ma ponad tysiąc kilometrów.",
  ["El Vístula.", "El Oder.", "El Warta."],
);
b.mc(
  "pl-es-a2-u8b-listen-lake",
  "perceive",
  "Diálogo: ¿cuál es el lago más grande de Polonia?",
  "Najdłuższy jest Jeziorak, ale największe są Śniardwy.",
  ["El Śniardwy.", "El Jeziorak.", "El Morskie Oko."],
);
b.tf(
  "pl-es-a2-u8b-listen-trap",
  "perceive",
  "Diálogo: según Tomek, el Jeziorak es el lago más largo.",
  "Najdłuższy jest Jeziorak.",
  true,
);
b.mc(
  "pl-es-a2-u8b-listen-university",
  "perceive",
  "Diálogo: ¿de qué año es la Universidad Jagellónica?",
  "Uniwersytet Jagielloński w Krakowie, z 1364 roku.",
  ["De 1364.", "De 1564.", "De 1946."],
);
b.mc(
  "pl-es-a2-u8b-listen-copernicus",
  "perceive",
  "Diálogo: ¿quién estudió en la Universidad Jagellónica según Lucía?",
  "Studiował tam Kopernik!",
  ["Copérnico.", "Chopin.", "Skłodowska-Curie."],
);
b.mc(
  "pl-es-a2-u8b-listen-dish",
  "perceive",
  "Diálogo: ¿qué pierogi le gustan más a Kasia?",
  "Najbardziej lubię ruskie, z ziemniakami i serem.",
  ["Los ruskie, con patata y queso.", "Los de carne.", "Los de fresa."],
);
b.tf(
  "pl-es-a2-u8b-listen-winner",
  "perceive",
  "Diálogo: el equipo de los amigos perdió el concurso.",
  "A zwycięska drużyna to… „Najmądrzejsi”! — To my!",
  false,
);
// CONECTAR
b.match(
  "pl-es-a2-u8b-match-geo",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario geográfico.",
  [
    ["półwysep", "la península"],
    ["jezioro", "el lago"],
    ["wyspa", "la isla"],
    ["puszcza", "el bosque primario"],
    ["wybrzeże", "la costa"],
  ],
);
b.match(
  "pl-es-a2-u8b-match-opposites",
  "connect",
  "Une cada adjetivo con su contrario.",
  "Parejas para hablar de récords.",
  [
    ["wysoki", "niski"],
    ["długi", "krótki"],
    ["stary", "nowoczesny"],
    ["najlepszy", "najgorszy"],
  ],
);
b.mc(
  "pl-es-a2-u8b-mc-polwysep",
  "connect",
  "¿Qué significa literalmente półwysep?",
  "Pół (medio) + wysep (isla): «media isla».",
  ["Media isla.", "Isla pequeña.", "Costa larga."],
);
b.mc(
  "pl-es-a2-u8b-mc-ruskie",
  "connect",
  "¿Qué llevan los pierogi ruskie?",
  "Patata, queso fresco y cebolla.",
  ["Patata y queso.", "Carne y repollo.", "Fruta y nata."],
);
b.ta("pl-es-a2-u8b-ta-word-lake", "connect", "Escribe en polaco: el lago.", "Jezioro.", [
  "jezioro",
]);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u8b-gap-naj",
  "structure",
  "Completa con el superlativo.",
  "Naj- + comparativo: najdłuższa, największe, najstarszy.",
  "Wisła to ___ (długi) rzeka w Polsce. Śniardwy to ___ (duży) jezioro. UJ to ___ (stary) uniwersytet.",
  [["najdłuższa"], ["największe"], ["najstarszy"]],
);
b.mc(
  "pl-es-a2-u8b-mc-najlepszy",
  "structure",
  "¿Qué frase es correcta?",
  "Dobry → najlepszy (irregular).",
  [
    "To najlepsza restauracja w mieście.",
    "To najbardziej dobra restauracja w mieście.",
    "To najdobrzejsza restauracja w mieście.",
  ],
);
b.mc(
  "pl-es-a2-u8b-mc-najbardziej",
  "structure",
  "«El plato más conocido.» ¿Qué eliges?",
  "Adjetivo de comparativo con bardziej → najbardziej.",
  ["najbardziej znane danie", "najznańsze danie", "bardziej znane danie najbardziej"],
);
b.gap(
  "pl-es-a2-u8b-gap-w-na",
  "structure",
  "Completa con w o na.",
  "W Polsce, w Europie; na świecie.",
  "Najwyższa góra ___ Polsce to Rysy. Najstarsza restauracja ___ świecie jest w Madrycie.",
  [["w"], ["na"]],
);
b.gap(
  "pl-es-a2-u8b-gap-jeden-z",
  "structure",
  "Completa con jedno z + genitivo plural.",
  "Jedno z najpiękniejszych miast (genitivo plural).",
  "Kraków to jedno ___ ___ (najpiękniejsze) ___ (miasta) w Europie.",
  [["z"], ["najpiękniejszych"], ["miast"]],
);
b.mc(
  "pl-es-a2-u8b-mc-jeden-z",
  "structure",
  "«Es uno de los polacos más famosos.» ¿Qué eliges?",
  "Jeden z + genitivo plural: najsławniejszych Polaków.",
  [
    "To jeden z najsławniejszych Polaków.",
    "To jeden z najsławniejsi Polacy.",
    "To jeden najsławniejszy Polak.",
  ],
);
b.mc(
  "pl-es-a2-u8b-mc-group",
  "structure",
  "«Es el más joven de nosotros.» ¿Qué eliges?",
  "Grupo: z + genitivo (z nas).",
  ["Jest najmłodszy z nas.", "Jest najmłodszy w nas.", "Jest najmłodszy od nas."],
);
b.gap(
  "pl-es-a2-u8b-gap-adverb",
  "structure",
  "Completa con najbardziej, najczęściej o najlepiej.",
  "Gustos → najbardziej; frecuencia → najczęściej; calidad → najlepiej.",
  "___ lubię pierogi ruskie. ___ jeżdżę do pracy rowerem. Kto ___ gotuje w twojej rodzinie?",
  [["Najbardziej"], ["Najczęściej"], ["najlepiej"]],
);
b.order(
  "pl-es-a2-u8b-order-river",
  "structure",
  "Ordena: El Tajo es el río más largo de la península.",
  "Tag to + najdłuższa rzeka + na półwyspie.",
  ["Tag to", "najdłuższa", "rzeka", "na półwyspie."],
);
b.order(
  "pl-es-a2-u8b-order-like",
  "structure",
  "Ordena: Lo que más me gusta es el mar.",
  "Najbardziej + lubię + morze.",
  ["Najbardziej", "lubię", "morze."],
);
// SONAR
b.mc(
  "pl-es-a2-u8b-sound-wiekszy",
  "sound",
  "¿Dónde cae el acento en największy?",
  "En la penúltima: naj-WIĘK-szy.",
  ["En WIĘK.", "En NAJ.", "En SZY."],
);
b.tf(
  "pl-es-a2-u8b-sound-naj",
  "sound",
  "El prefijo naj- siempre lleva el acento.",
  "No: el acento sigue en la penúltima sílaba de la palabra entera.",
  false,
);
b.mc(
  "pl-es-a2-u8b-sound-piekniejszy",
  "sound",
  "¿Dónde cae el acento en najpiękniejszy?",
  "naj-pięk-NIEJ-szy.",
  ["En NIEJ.", "En PIĘK.", "En NAJ."],
);
// CULTURA
b.mc(
  "pl-es-a2-u8b-culture-rysy",
  "culture",
  "Cultura: ¿cuántos metros tiene la cumbre polaca de los Rysy?",
  "2499 metros.",
  ["2499 m.", "3715 m.", "1603 m."],
);
b.mc(
  "pl-es-a2-u8b-culture-vistula",
  "culture",
  "Cultura: ¿dónde desemboca el Vístula?",
  "En el mar Báltico, cerca de Gdańsk.",
  ["En el Báltico, cerca de Gdańsk.", "En el Oder.", "En el mar Negro."],
);
b.tf(
  "pl-es-a2-u8b-culture-copernicus",
  "culture",
  "Cultura: Copérnico estudió en la Universidad Jagellónica.",
  "Sí, en Cracovia.",
  true,
);
b.mc(
  "pl-es-a2-u8b-reading-start",
  "culture",
  "Lectura: ¿dónde nace el Vístula?",
  "Zaczyna się w Beskidach.",
  ["En los Beskides.", "En los Tatras.", "En Masuria."],
);
b.tf(
  "pl-es-a2-u8b-reading-masuria",
  "culture",
  "Lectura: Masuria es un buen lugar para la vela y el kayak.",
  "Mazury to jedno z najpiękniejszych miejsc na żagle i kajaki w Europie.",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u8b-translate-highest",
  "transform",
  "Escribe en polaco: Es la montaña más alta de España.",
  "To najwyższa góra w Hiszpanii.",
  ["To najwyższa góra w Hiszpanii.", "To jest najwyższa góra w Hiszpanii."],
);
b.ta(
  "pl-es-a2-u8b-translate-best",
  "transform",
  "Escribe en polaco: Es el mejor día de la semana.",
  "To najlepszy dzień tygodnia.",
  [
    "To najlepszy dzień tygodnia.",
    "To jest najlepszy dzień tygodnia.",
    "To najlepszy dzień w tygodniu.",
  ],
);
b.ta(
  "pl-es-a2-u8b-translate-one-of",
  "transform",
  "Escribe en polaco: Es una de las ciudades más bonitas de Europa.",
  "To jedno z najpiękniejszych miast w Europie.",
  ["To jedno z najpiękniejszych miast w Europie.", "To jedno z najpiękniejszych miast Europy."],
);
b.ta(
  "pl-es-a2-u8b-translate-known",
  "transform",
  "Escribe en polaco: el plato más conocido.",
  "najbardziej znane danie",
  ["najbardziej znane danie", "najbardziej znana potrawa"],
);
b.ta(
  "pl-es-a2-u8b-translate-like",
  "transform",
  "Escribe en polaco: Lo que más me gusta es la playa.",
  "Najbardziej lubię plażę.",
  ["Najbardziej lubię plażę."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u8b-write-quiz",
  "express",
  "Escribe cinco preguntas de concurso sobre España con sus respuestas, usando superlativos.",
  "Comprueba: Jaka jest najdłuższa / najwyższa…? Jaki jest najstarszy…? To… w Hiszpanii; jeden z…",
  "Jaka jest najwyższa góra w Hiszpanii? — Teide na Teneryfie. Jaka jest najdłuższa rzeka na półwyspie? — Tag. Jaka jest najstarsza restauracja na świecie? — Botín w Madrycie. Jakie jest największe miasto w Hiszpanii? — Madryt. Jaka jest jedna z najbardziej znanych potraw? — Paella.",
  ["cinco preguntas", "superlativos con w / na", "jeden z…"],
  35,
  110,
  8,
);
b.write(
  "pl-es-a2-u8b-write-city",
  "express",
  "Describe tu ciudad: qué es lo mejor y lo peor, cuál es el lugar más bonito y qué es lo que más te gusta hacer allí.",
  "Najlepsze w moim mieście jest…, najgorszy jest…, najpiękniejsze miejsce to…, najbardziej lubię…",
  "Najlepsze w Sewilli jest jedzenie i słońce. Najgorszy jest upał w sierpniu. Najpiękniejsze miejsce to Plac Hiszpański. Najbardziej lubię spacerować wieczorem nad rzeką. Sewilla to jedno z najpiękniejszych miast w Hiszpanii.",
  ["lo mejor y lo peor", "superlativo", "najbardziej lubię"],
  30,
  100,
  8,
);
console.log("8B", b.save(), "unit 8 total", renumber(8, PL));
