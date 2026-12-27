// Cumulative review of C1 units 7–9 (Polish for Spanish speakers), printed at the end of unit 9 in the
// workbook (phase "review") and available in the app with the unit 9B exercises.
//   node infrastructure/content-authoring/pl-es-c1-review-7-9.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const r = kit(9, "pl-es-c1-unit-9-ticket", 9900, PL);
const R = "Repaso 7–9. ";
// Unit 7A: -no / -to
r.ta(
  "pl-es-c1-r79-no-to",
  "review",
  `${R}Pasa a la forma en -no / -to: Ludzie szukali psa całą noc.`,
  "Sin sujeto; szukać + genitivo.",
  ["Szukano psa całą noc.", "Psa szukano całą noc.", "Całą noc szukano psa."],
);
r.gap(
  "pl-es-c1-r79-gap-no-to",
  "review",
  `${R}Completa con la forma impersonal del pasado: znaleźć, wezwać.`,
  "-ono y -ano.",
  "W parku ___ stary zegarek. Natychmiast ___ policję.",
  [["znaleziono"], ["wezwano"]],
);
r.mc("pl-es-c1-r79-negation", "review", `${R}¿Qué frase es correcta?`, "Con negación, genitivo.", [
  "Sprawcy nie znaleziono.",
  "Sprawcę nie znaleziono.",
  "Sprawca nie znaleziono.",
]);
// Unit 7B: participles before the noun
r.order(
  "pl-es-c1-r79-order-participle",
  "review",
  `${R}Ordena al estilo de la prensa: el bolso olvidado en el taxi volvió a su dueña`,
  "Participio + complemento + nombre.",
  ["Zostawiona", "w taksówce", "torebka", "wróciła do właścicielki."],
);
r.ta(
  "pl-es-c1-r79-participle",
  "review",
  `${R}Convierte en grupo nominal de prensa: list, który napisały dzieci`,
  "Participio + przez + nombre.",
  ["napisany przez dzieci list"],
);
r.mc(
  "pl-es-c1-r79-przybyly",
  "review",
  `${R}Przybyli na miejsce strażacy ugasili ogień. ¿Quiénes apagaron el fuego?`,
  "Busca el nombre.",
  ["Los bomberos que llegaron", "Los vecinos del lugar", "Los que avisaron a los bomberos"],
);
// Unit 8A: wordplay
r.mc(
  "pl-es-c1-r79-zamek",
  "review",
  `${R}Klucz do zamka. ¿Qué abre esa llave?`,
  "Genitivo en -a.",
  ["Una cerradura", "Un castillo", "Una cremallera de tela"],
);
r.gap(
  "pl-es-c1-r79-gap-difference",
  "review",
  `${R}Completa con las preposiciones: od, między, a.`,
  "Czym się różni…, różnica…",
  "Czym się różni kawa ___ herbaty? Jaka jest różnica ___ kawą ___ herbatą?",
  [["od"], ["między"], ["a"]],
);
r.mc("pl-es-c1-r79-pobrac", "review", `${R}Pobrali się w sobotę. ¿Qué hicieron?`, "Con się.", [
  "Se casaron.",
  "Descargaron un archivo.",
  "Se pelearon.",
]);
// Unit 8B: irony
r.mc(
  "pl-es-c1-r79-tez-mi",
  "review",
  `${R}«¡Menuda ayuda!» (irónico) ¿Qué eliges?`,
  "Mi + nominativo.",
  ["Też mi pomoc!", "Też mi pomocy!", "Też mnie pomoc!"],
);
r.ta(
  "pl-es-c1-r79-grzeszyc",
  "review",
  `${R}Critica con nie grzeszyć: Ten kelner jest nieuprzejmy. (usa uprzejmość)`,
  "Instrumental.",
  ["Ten kelner nie grzeszy uprzejmością."],
);
r.match(
  "pl-es-c1-r79-match-irony",
  "review",
  `${R}Une cada frase con lo que significa de verdad.`,
  "Lee entre líneas.",
  [
    ["No pięknie!", "Qué desastre."],
    ["Raczył zadzwonić.", "Ya era hora."],
    ["Niczego sobie!", "Está muy bien."],
    ["Wielka mi sprawa!", "No es para tanto."],
  ],
);
// Unit 9A: official letters
r.ta(
  "pl-es-c1-r79-wzywa",
  "review",
  `${R}Pasa a estilo oficial con wzywa się (a un hombre): Proszę zapłacić. (usa zapłata)`,
  "Do + genitivo.",
  ["Wzywa się Pana do zapłaty."],
);
r.gap(
  "pl-es-c1-r79-gap-dative",
  "review",
  `${R}Completa en dativo: pasażerowie, zmiana, opłata.`,
  "Przysługiwać, ulec, podlegać.",
  "___ przysługuje zwrot pieniędzy. Rozkład jazdy uległ ___. Rezerwacja miejsca podlega ___.",
  [["Pasażerom"], ["zmianie"], ["opłacie"]],
);
r.mc(
  "pl-es-c1-r79-rygor",
  "review",
  `${R}…pod rygorem odrzucenia wniosku. ¿Qué advierte la carta?`,
  "Consecuencia.",
  [
    "Que, si no cumples, rechazarán la solicitud.",
    "Que la solicitud ya ha sido rechazada.",
    "Que debes rechazar la solicitud.",
  ],
);
// Unit 9B: causes and appeals
r.gap(
  "pl-es-c1-r79-gap-cause",
  "review",
  `${R}Completa con przez, dzięki, powodu.`,
  "Culpa, agradecimiento, causa neutra.",
  "Zdążyliśmy ___ taksówkarzowi. Lot odwołano z ___ mgły. Zapomniałem o wszystkim ___ ciebie!",
  [["dzięki"], ["powodu"], ["przez"]],
);
r.ta(
  "pl-es-c1-r79-wnosze",
  "review",
  `${R}Pide formalmente con wnosić o: Proszę zmienić decyzję. (primera persona)`,
  "Zmienić → zmiana.",
  ["Wnoszę o zmianę decyzji."],
);
r.mc("pl-es-c1-r79-odwolac", "review", `${R}¿Quién puede decir Odwołuję spotkanie?`, "Sin się.", [
  "Quien lo cancela",
  "Quien lo recurre",
  "Quien llega tarde",
]);
// Integrated
r.mc(
  "pl-es-c1-r79-register",
  "review",
  `${R}¿Qué frase encaja en un escrito oficial?`,
  "Estilo formal.",
  [
    "Wskutek pomyłki nie dołączono dokumentu.",
    "No pięknie, zapomniałem o papierku!",
    "Też mi urząd, nikt nie odbiera!",
  ],
);
r.write(
  "pl-es-c1-r79-write",
  "review",
  `${R}Tu gato ha entrado de noche en la oficina de correos. Cuéntalo en polaco dos veces: como noticia breve y como mensaje irónico a una amiga.`,
  "Comprueba: en la noticia, dos formas en -no / -to y un participio ante el nombre; en el mensaje, też mi o wielki mi, dla odmiany y una causa con przez o dzięki.",
  "KOT NA POCZCIE. Dziś w nocy na poczcie znaleziono śpiącego w paczce kota. Zwierzęcia szukano od wczoraj. Zaskoczony hałasem ochroniarz wezwał policję. Szkód nie stwierdzono. // No pięknie! Mój kot włamał się na pocztę. Dzwonili o piątej rano, a ja spałam, dla odmiany. Też mi włamywacz: zasnął w pierwszej paczce! Przez niego musiałam przepraszać całą pocztę. Ale dzięki niemu dostałam wreszcie paczkę, na którą czekałam trzy tygodnie.",
  ["estilo de prensa", "ironía", "casos"],
  50,
  130,
  10,
);
console.log("C1 review 7-9 saved", r.save(), "unit 9 total", renumber(9, PL));
