// Cumulative review of C1 units 10–12 (Polish for Spanish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12B exercises.
//   node infrastructure/content-authoring/pl-es-c1-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const r = kit(12, "pl-es-c1-unit-12-exam", 9900, PL);
const R = "Repaso 10–12. ";
// Unit 10A: participles
r.mc(
  "pl-es-c1-r1012-same-time",
  "review",
  `${R}___ do pracy, słucham radia. (a la vez)`,
  "Simultaneidad.",
  ["Jadąc", "Pojechawszy", "Jechany"],
);
r.ta(
  "pl-es-c1-r1012-before",
  "review",
  `${R}Reformula con el participio en -wszy: Kiedy zamknęła drzwi, zgasiła światło.`,
  "Zamknąć: acción terminada.",
  ["Zamknąwszy drzwi, zgasiła światło."],
);
r.tf(
  "pl-es-c1-r1012-subject",
  "review",
  `${R}Gotując obiad, zadzwonił telefon es una frase correcta.`,
  "El teléfono no cocina.",
  false,
);
// Unit 10B: fixed phrases
r.mc(
  "pl-es-c1-r1012-counting",
  "review",
  `${R}Przyszło dziesięć osób, nie licząc ___.`,
  "Verbo negado.",
  ["dzieci i psa", "dziećmi i psem", "dzieciom i psu"],
);
r.gap(
  "pl-es-c1-r1012-gap-bridge",
  "review",
  `${R}Completa con el pronombre puente: tego, tym.`,
  "Declina to.",
  "W zależności od ___, czy zdążę, przyjdę albo zadzwonię. Sądząc po ___, co widzę, było wesoło.",
  [["tego"], ["tym"]],
);
r.ta(
  "pl-es-c1-r1012-given",
  "review",
  `${R}Di en polaco: teniendo en cuenta la hora`,
  "Pod uwagę + acusativo.",
  ["biorąc pod uwagę godzinę", "biorąc pod uwagę porę"],
);
// Unit 11A: building
r.order(
  "pl-es-c1-r1012-order-bowiem",
  "review",
  `${R}Ordena: Me quedo en casa, pues tengo fiebre.`,
  "Bowiem no abre la frase.",
  ["Zostaję w domu,", "mam", "bowiem", "gorączkę."],
);
r.mc(
  "pl-es-c1-r1012-since",
  "review",
  `${R}___ już wiesz, nie będę tłumaczyć.`,
  "Un hecho conocido.",
  ["Skoro", "Gdyby", "Oby"],
);
r.ta(
  "pl-es-c1-r1012-totez",
  "review",
  `${R}Une con toteż: Zepsuła się winda. Szliśmy schodami.`,
  "Consecuencia tras coma.",
  ["Zepsuła się winda, toteż szliśmy schodami."],
);
r.match(
  "pl-es-c1-r1012-match-build",
  "review",
  `${R}Une cada conector con su equivalente.`,
  "Presentar, sumar, concluir.",
  [
    ["mianowicie", "a saber"],
    ["co więcej", "es más"],
    ["zatem", "por tanto"],
    ["innymi słowy", "en otras palabras"],
  ],
);
r.gap(
  "pl-es-c1-r1012-gap-vote",
  "review",
  `${R}Completa: ogród, parking (a favor y en contra).`,
  "Instrumental y dativo.",
  "Głosuję za ___, bo lubię zieleń. Jestem przeciwko ___, bo nie mam samochodu.",
  [["ogrodem"], ["parkingowi"]],
);
// Unit 11B: rebutting
r.mc(
  "pl-es-c1-r1012-contrary",
  "review",
  `${R}—Przeszkadzam? —___, zapraszam!`,
  "Todo lo contrario.",
  ["Wręcz przeciwnie", "Owszem", "Wprawdzie"],
);
r.ta(
  "pl-es-c1-r1012-impossible",
  "review",
  `${R}Pasa a pasado: Nie sposób zasnąć.`,
  "Con el verbo być en neutro.",
  ["Nie sposób było zasnąć."],
);
r.gap(
  "pl-es-c1-r1012-gap-rebut",
  "review",
  `${R}Completa: podczas, wprawdzie, ale.`,
  "Contraste y concesión.",
  "On śpi, ___ gdy my sprzątamy. Zupa jest ___ zimna, ___ smaczna.",
  [["podczas"], ["wprawdzie"], ["ale"]],
);
r.ta(
  "pl-es-c1-r1012-nuance",
  "review",
  `${R}Corrige el error: Jest nie tyle drogo, jak nudno.`,
  "La pareja correcta.",
  ["Jest nie tyle drogo, ile nudno.", "Jest nie tyle drogo, co nudno."],
);
// Unit 12A: essay
r.mc(
  "pl-es-c1-r1012-thesis",
  "review",
  `${R}¿Qué frase sirve como tesis de un ensayo?`,
  "Se puede discutir.",
  ["Miasta bez hałasu też męczą.", "Istnieją duże i małe miasta.", "Napiszę o miastach."],
);
r.ta(
  "pl-es-c1-r1012-co",
  "review",
  `${R}Une con co: Zapomniał o moich urodzinach. To mnie zabolało.`,
  "Recoge toda la frase.",
  ["Zapomniał o moich urodzinach, co mnie zabolało."],
);
r.mc(
  "pl-es-c1-r1012-aspect",
  "review",
  `${R}Pod względem ___ to najlepsza restauracja.`,
  "Pide genitivo.",
  ["smaku", "smak", "smakiem"],
);
r.mc(
  "pl-es-c1-r1012-silence",
  "review",
  `${R}Los dos dejaron de hablar y se miraron. ¿Qué hubo?`,
  "Alguien calla.",
  ["milczenie", "głośność", "cichość"],
);
// Integrated
r.write(
  "pl-es-c1-r1012-write",
  "review",
  `${R}Tu aspiradora robot pide vacaciones. Escribe en polaco su discurso, breve y muy serio.`,
  "Comprueba: una tesis, un participio con el mismo sujeto, skoro o bowiem en su sitio, owszem…, ale…, una frase con co y un final contundente.",
  "Szanowni Domownicy! Pracuję tu od dwóch lat bez jednego dnia wolnego, co uważam za skandal. Wnoszę zatem o tydzień urlopu. Owszem, codziennie ładują Państwo moją baterię, ale jedzenie to nie odpoczynek. Wczoraj, sprzątając pod łóżkiem, znalazłem kanapkę z września. Nikt mi nie podziękował. Przeciwnie, nagrali mnie Państwo telefonem. Skoro film ma już tysiąc wyświetleń, należy mi się udział w zyskach. Jutro nie sprzątam, jestem bowiem nie tyle zepsuty, ile zmęczony. Z poważaniem, Franek",
  ["argumentación", "estructuras", "humor"],
  50,
  130,
  10,
);
console.log("C1 review 10-12 saved", r.save(), "unit 12 total", renumber(12, PL));
