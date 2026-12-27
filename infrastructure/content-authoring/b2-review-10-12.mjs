// Cumulative review of B2 units 10–12 (Spanish for Polish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/b2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const r = kit(12, "es-b2-unit-12-article", 1000, B2);
const R = "Powtórka 10–12. ";
// Unit 10: politeness, probability
r.mc("es-b2-r1012-quisiera", "review", `${R}Która prośba jest najuprzejmiejsza?`, "Negocjacje.", [
  "Quisiera proponerle otro plazo.",
  "Quiero otro plazo.",
  "Dame otro plazo.",
]);
r.mc(
  "es-b2-r1012-agradeceria",
  "review",
  `${R}Le agradecería que me ___ el presupuesto.`,
  "Imperfecto de subjuntivo.",
  ["enviara", "envía", "enviará"],
);
r.mc("es-b2-r1012-siempre-que", "review", `${R}Aceptamos, siempre que ___ el plazo.`, "Warunek.", [
  "cumplan",
  "cumplen",
  "cumplirán",
]);
r.mc("es-b2-r1012-habra", "review", `${R}„Pewnie już wyszli.” Co wybierasz?`, "Przypuszczenie.", [
  "Ya habrán salido.",
  "Ya saldrían ayer seguro.",
  "Ya hayan salido.",
]);
r.mc("es-b2-r1012-habria", "review", `${R}„Technik mógł przyjść wczoraj.”`, "Niezrealizowane.", [
  "El técnico habría podido venir ayer.",
  "El técnico habrá poder venir ayer.",
  "El técnico podrá venir ayer.",
]);
r.gap(
  "es-b2-r1012-gap-prob",
  "review",
  `${R}Uzupełnij: serían, habrá.`,
  "Przypuszczenia.",
  "___ las diez cuando llamó. No contesta: se ___ dormido.",
  [["Serían"], ["habrá"]],
);
r.mc(
  "es-b2-r1012-friend",
  "review",
  `${R}Które zdanie o słowie „firma” jest prawdziwe?`,
  "Fałszywy przyjaciel.",
  [
    "Po hiszpańsku „firma” to podpis.",
    "Po hiszpańsku „firma” to tylko przedsiębiorstwo.",
    "Po hiszpańsku „firma” to promocja.",
  ],
);
r.ta(
  "es-b2-r1012-translate-complaint",
  "review",
  `${R}Powiedz po hiszpańsku: Od trzech dni nie mam internetu.`,
  "Llevar.",
  ["Llevo tres días sin internet."],
);
// Unit 11: nuance and debate
r.mc(
  "es-b2-r1012-no-es-que",
  "review",
  `${R}No es que no ___ ir, es que no puedo.`,
  "Subjuntivo.",
  ["quiera", "quiero", "querré"],
);
r.mc("es-b2-r1012-sino", "review", `${R}No es que sea feo, ___ es caro.`, "Przeciwstawienie.", [
  "sino que",
  "pero sino",
  "aunque que",
]);
r.mc("es-b2-r1012-lo-de", "review", `${R}„Ta sprawa z kolacją” to…`, "Skrót sprawy.", [
  "lo de la cena",
  "la de cena",
  "el que cena",
]);
r.gap(
  "es-b2-r1012-gap-cuanto",
  "review",
  `${R}Uzupełnij: Cuanto, Cuantas.`,
  "Zgoda.",
  "___ más leo, menos me fío. ___ más fuentes, mejor.",
  [["Cuanto"], ["Cuantas"]],
);
r.ta(
  "es-b2-r1012-join-cuanto",
  "review",
  `${R}Połącz z „cuanto más”: Practico mucho. Me atrevo más.`,
  "Cuanto más… más.",
  ["Cuanto más practico, más me atrevo."],
);
r.match(
  "es-b2-r1012-match-connectors",
  "review",
  `${R}Połącz zwrot z funkcją.`,
  "Tekst argumentacyjny.",
  [
    ["en primer lugar", "pierwszy argument"],
    ["por otro lado", "druga strona"],
    ["en definitiva", "wniosek"],
    ["a mi juicio", "opinia"],
  ],
);
r.order(
  "es-b2-r1012-order-nuance",
  "review",
  `${R}Ułóż: To nie tak, że się gniewam.`,
  "No es que.",
  ["No es", "que", "esté", "enfadada."],
);
// Unit 12: integration
r.mc("es-b2-r1012-cierto", "review", `${R}Es cierto que ___ cómodo.`, "Es cierto que.", [
  "es",
  "sea",
  "fuera",
]);
r.mc("es-b2-r1012-aunque", "review", `${R}Aunque ___ lo creas, funciona.`, "Zaprzeczenie.", [
  "no",
  "nunca no",
  "sin",
]);
r.mc("es-b2-r1012-si", "review", `${R}Si ___ más tiempo, estudiaría japonés.`, "Hipoteza.", [
  "tuviera",
  "tengo",
  "tendría",
]);
r.tf(
  "es-b2-r1012-aunque-pero",
  "review",
  `${R}Po zdaniu z „aunque” dodajemy „pero”.`,
  "Aunque.",
  false,
);
r.tf(
  "es-b2-r1012-hojas",
  "review",
  `${R}Na „hojas de reclamaciones” spisuje się skargę.`,
  "Sklep.",
  true,
);
r.ta("es-b2-r1012-fix-participle", "review", `${R}Popraw: Habrá llegada tarde.`, "Participio.", [
  "Habrá llegado tarde.",
]);
r.ta(
  "es-b2-r1012-translate-nuance",
  "review",
  `${R}Powiedz po hiszpańsku: To nic wielkiego.`,
  "Tanto.",
  ["Tampoco es para tanto.", "No es para tanto."],
);
r.gap(
  "es-b2-r1012-gap-article",
  "review",
  `${R}Uzupełnij: juicio, definitiva.`,
  "Artykuł.",
  "A mi ___, merece la pena. En ___, hay que probarlo.",
  [["juicio"], ["definitiva"]],
);
r.write(
  "es-b2-r1012-write-mix",
  "review",
  `${R}Napisz krótką wiadomość: poprawiasz nieporozumienie i uprzejmie o coś prosisz.`,
  "Sprawdź: no es que + subj., le agradecería que, habrá / habría.",
  "Hola, Sr. Ferrer: no es que no quiera aceptar la fecha, es que el texto es más largo de lo previsto. Habrá habido algún error al contar las páginas. Le agradecería que me concediera una semana más. Un saludo, Marta",
  ["no es que + subjuntivo", "habrá / habría", "le agradecería que", "formuła końcowa"],
  30,
  90,
  9,
);
console.log("review", r.save(), "unit 12 total", renumber(12, B2));
