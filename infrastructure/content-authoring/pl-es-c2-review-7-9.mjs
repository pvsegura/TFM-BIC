// Cumulative review of C2 units 7–9 (Polish for Spanish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/pl-es-c2-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const r = kit(9, "pl-es-c2-unit-9-book-review", 9900, PL);
const R = "Repaso 7–9. ";
// Unit 7A: a speech
r.mc(
  "pl-es-c2-r79-pozwola",
  "review",
  `${R}Pozwolą Państwo, że ___ od pytania.`,
  "Fórmula y futuro.",
  ["zacznę", "zaczynałam", "zacząć"],
);
r.mc(
  "pl-es-c2-r79-focus",
  "review",
  `${R}¿Qué frase destaca que fue el vecino?`,
  "Lo nuevo, al final.",
  ["Klucze oddał mi sąsiad.", "Sąsiad oddał mi klucze.", "Sąsiad klucze mi oddał."],
);
// Unit 7B: persuasion
r.mc("pl-es-c2-r79-kto", "review", `${R}Kto z nas nie szukał kiedyś ___?`, "Szukać y negación.", [
  "okularów",
  "okulary",
  "okularom",
]);
r.ta(
  "pl-es-c2-r79-copo",
  "review",
  `${R}Dilo con Co mi po: Parasol jest mi niepotrzebny.`,
  "Locativo.",
  ["Co mi po parasolu?"],
);
r.mc(
  "pl-es-c2-r79-aspect",
  "review",
  `${R}Trzy godziny go ___, a on dalej mówi „nie”.`,
  "Intento sin éxito.",
  ["namawialiśmy", "namówiliśmy", "namówimy"],
);
r.match(
  "pl-es-c2-r79-figures",
  "review",
  `${R}Une el ejemplo con la figura.`,
  "El oído recuerda.",
  [
    ["Tu śpię, tu jem, tu płaczę.", "anafora"],
    ["Dużo hałasu, mało treści.", "antyteza"],
    ["Nie wspomnę o twoich długach.", "preterycja"],
    ["Kropla, kałuża, morze.", "gradacja"],
  ],
);
// Unit 8A: debate
r.mc("pl-es-c2-r79-zakazac", "review", `${R}Należy zakazać ___ w windzie.`, "Régimen del verbo.", [
  "śpiewania",
  "śpiewanie",
  "śpiewaniem",
]);
r.ta(
  "pl-es-c2-r79-inne",
  "review",
  `${R}Dilo con Co innego…, a co innego…: Słyszeć to nie to samo co słuchać.`,
  "Contraste.",
  ["Co innego słyszeć, a co innego słuchać."],
);
r.gap(
  "pl-es-c2-r79-turn",
  "review",
  `${R}Completa: głos, pytanie, odrzucenie.`,
  "Protocolo del debate.",
  "Proszę o ___. Czy mówca przyjmie ___? Proszę o ___ tezy.",
  [["głos"], ["pytanie"], ["odrzucenie"]],
);
// Unit 8B: fallacies
r.match("pl-es-c2-r79-fallacies", "review", `${R}Une la frase con el truco.`, "Detector.", [
  ["Albo podpisujesz, albo nie kochasz tej ulicy.", "fałszywa alternatywa"],
  ["Co ty możesz wiedzieć, nie masz dzieci.", "atak osobisty"],
  ["Dziś ławka, jutro cały park, pojutrze miasto.", "równia pochyła"],
  ["Wziąłem parasol i nie padało. Działa!", "po tym, więc przez to"],
]);
r.ta(
  "pl-es-c2-r79-jakoby",
  "review",
  `${R}Toma distancia con jakoby: Twierdzi, że zna premiera.`,
  "By escondido.",
  ["Twierdzi, jakoby znał premiera.", "Twierdzi, jakoby znała premiera."],
);
r.ta(
  "pl-es-c2-r79-toze",
  "review",
  `${R}Dilo con To, że…, nie znaczy, że…: On milczy, ale nie musi się zgadzać.`,
  "Sujeto en forma de frase.",
  ["To, że on milczy, nie znaczy, że się zgadza.", "To, że milczy, nie znaczy, że się zgadza."],
);
// Unit 9A: reports
r.mc("pl-es-c2-r79-agree", "review", `${R}22 osoby ___ ankietę.`, "Acaba en dos.", [
  "wypełniły",
  "wypełniło",
  "wypełnili",
]);
r.mc(
  "pl-es-c2-r79-points",
  "review",
  `${R}De 30% a 45%. ¿Qué escribes?`,
  "Dos medidas distintas.",
  ["wzrost o 15 punktów procentowych", "wzrost o 15%", "wzrost do 15 punktów procentowych"],
);
r.gap(
  "pl-es-c2-r79-report",
  "review",
  `${R}Completa: wynosi, wynika, zaleca się.`,
  "Dato, conclusión, consejo.",
  "Średnia ___ osiem osób. Z tego ___, że sala jest za duża. ___ zmianę sali.",
  [["wynosi"], ["wynika"], ["Zaleca się"]],
);
// Unit 9B: book reviews
r.mc("pl-es-c2-r79-dative", "review", `${R}Dobrze ___ się tu mieszkało.`, "Dativo.", [
  "im",
  "ich",
  "oni",
]);
r.ta(
  "pl-es-c2-r79-godny",
  "review",
  `${R}Dilo con godny: Ten pomysł zasługuje na pochwałę.`,
  "Genitivo.",
  ["Ten pomysł jest godny pochwały."],
);
r.tf(
  "pl-es-c2-r79-fabula",
  "review",
  `${R}Fabuła powieści es la moraleja de una fábula.`,
  "Falso amigo.",
  false,
);
r.write(
  "pl-es-c2-r79-write",
  "review",
  `${R}Quieren cerrar la biblioteca del barrio. Escribe en polaco tres textos breves: arranque de discurso (anáfora y pregunta con kto z nas nie), refutación de „nikt już nie czyta” y recomendación de informe.`,
  "Comprueba: tres registros, genitivos, cifras concordadas, plazo.",
  "Szanowni Państwo! Tu nauczyłam się czytać. Tu czekałam na mamę. Tu zimą było cieplej niż w domu. Kto z nas nie wszedł tam kiedyś tylko po to, żeby posiedzieć? // Usłyszeliśmy, że nikt już nie czyta. Załóżmy, że wypożyczeń jest mniej. Co innego jednak mniej wypożyczać, a co innego nie przychodzić. Wczoraj o szóstej nie było ani jednego wolnego krzesła. Z tego, że biblioteka się zmienia, nie wynika, że jest zbędna. // W marcu bibliotekę odwiedzały średnio 72 osoby dziennie. Zaleca się utrzymanie placówki do 31 grudnia oraz wydłużenie godzin otwarcia przed końcem maja.",
  ["tres registros", "gramática", "argumentación"],
  60,
  160,
  13,
);
console.log("C2 review 7–9", r.save(), "unit 9 total", renumber(9, PL));
