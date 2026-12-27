// Cumulative review of B1 units 10–12 (Spanish for Polish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/b1-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const r = kit(12, "es-b1-unit-12-report", 1000, B1);
const R = "Powtórka 10–12. ";
// Unit 10: hace / desde hace / llevar, acabar de, periphrases of change
r.gap(
  "es-b1-r1012-time",
  "review",
  `${R}Uzupełnij: hace, desde hace, llevo.`,
  "Temu / od / llevar + gerundio.",
  "Llegué a España ___ tres años. Trabajo en la agencia ___ un año. ___ seis meses estudiando alemán.",
  [["hace"], ["desde hace"], ["Llevo"]],
);
r.mc(
  "es-b1-r1012-desde",
  "review",
  `${R}„Mieszkam tu od 2022 roku.” Co wybierasz?`,
  "Data: desde.",
  ["Vivo aquí desde 2022.", "Vivo aquí desde hace 2022.", "Vivo aquí hace 2022."],
);
r.mc(
  "es-b1-r1012-acabar",
  "review",
  `${R}„Właśnie skończyłam raport.” Co wybierasz?`,
  "Acabar de + bezokolicznik.",
  ["Acabo de terminar el informe.", "Acabo terminar el informe.", "Termino de acabar el informe."],
);
r.gap(
  "es-b1-r1012-periphrases",
  "review",
  `${R}Uzupełnij przyimkiem albo gerundio: dejar, volver, seguir (vivir).`,
  "De / a / gerundio.",
  "Dejé ___ fumar. He vuelto ___ tocar la guitarra. Sigo ___ en el mismo piso.",
  [["de"], ["a"], ["viviendo"]],
);
r.mc(
  "es-b1-r1012-seguir-sin",
  "review",
  `${R}„Nadal nie mam samochodu.” Co brzmi najnaturalniej?`,
  "Seguir sin + bezokolicznik.",
  ["Sigo sin tener coche.", "Sigo no teniendo nunca coche.", "Sigo sin teniendo coche."],
);
r.ta(
  "es-b1-r1012-ya-no",
  "review",
  `${R}Odpowiedz z ya no: ¿Todavía trabajas en el hotel?`,
  "No, ya no…",
  ["No, ya no trabajo en el hotel.", "No, ya no trabajo allí.", "No, ya no."],
);
// Unit 11: passive with ser, ser vs estar, lo que / donde / quien, percentages
r.gap(
  "es-b1-r1012-passive",
  "review",
  `${R}Uzupełnij stronę bierną: detener (los ladrones, indefinido), inaugurar (la línea, futuro).`,
  "Ser + imiesłów zgodny z podmiotem.",
  "Los ladrones ___ ___ ayer. La línea ___ ___ en mayo.",
  [["fueron"], ["detenidos"], ["será"], ["inaugurada"]],
);
r.mc(
  "es-b1-r1012-estar",
  "review",
  `${R}„Muzeum jest zamknięte w poniedziałki.” Co wybierasz?`,
  "Stan: estar.",
  [
    "El museo está cerrado los lunes.",
    "El museo es cerrado los lunes.",
    "El museo fue cerrado los lunes.",
  ],
);
r.match(
  "es-b1-r1012-participles",
  "review",
  `${R}Połącz bezokolicznik z imiesłowem.`,
  "Nieregularne imiesłowy.",
  [
    ["abrir", "abierto"],
    ["escribir", "escrito"],
    ["romper", "roto"],
    ["hacer", "hecho"],
  ],
);
r.ta(
  "es-b1-r1012-headline",
  "review",
  `${R}Zrób nagłówek bez ser: Un hombre ha sido detenido en Valencia.`,
  "Imiesłów na początku.",
  ["Detenido un hombre en Valencia."],
);
r.gap(
  "es-b1-r1012-relatives",
  "review",
  `${R}Uzupełnij: lo que, donde, quien.`,
  "Rzecz / miejsce / osoba po przyimku.",
  "___ me preocupa es el ruido. Es la plaza ___ nos conocimos. Es el amigo con ___ viajé.",
  [["Lo que"], ["donde"], ["quien"]],
);
r.mc(
  "es-b1-r1012-percent",
  "review",
  `${R}„70 procent mieszkańców woli park.” Co wybierasz?`,
  "Procent z rodzajnikiem.",
  [
    "El 70 % de los vecinos prefiere un parque.",
    "70 % de vecinos prefiere un parque.",
    "Los 70 % vecinos prefieren un parque.",
  ],
);
r.mc(
  "es-b1-r1012-preocupa",
  "review",
  `${R}„Martwi mnie, że nie ma drzew.” Co wybierasz?`,
  "Me preocupa que + subjuntivo.",
  [
    "Me preocupa que no haya árboles.",
    "Me preocupa que no hay árboles.",
    "Me preocupa no hay árboles.",
  ],
);
// Unit 12 and mixed B1
r.mc(
  "es-b1-r1012-recommend",
  "review",
  `${R}„Polecam ci, żebyś przyjechał w maju.” Co wybierasz?`,
  "Recomendar que + subjuntivo.",
  [
    "Te recomiendo que vengas en mayo.",
    "Te recomiendo que vienes en mayo.",
    "Te recomiendo que vendrás en mayo.",
  ],
);
r.mc(
  "es-b1-r1012-reported",
  "review",
  `${R}Wczoraj Marta powiedziała: „Volveré mañana”. Jak to opowiadasz dziś?`,
  "Futuro → condicional; mañana → al día siguiente.",
  [
    "Me dijo que volvería al día siguiente.",
    "Me dijo que volverá mañana ayer.",
    "Me dijo que vuelva al día siguiente.",
  ],
);
r.mc(
  "es-b1-r1012-relative-subj",
  "review",
  `${R}„Szukam przewodnika, który mówi po polsku” (nie wiem, czy taki istnieje). Co wybierasz?`,
  "Szukane: subjuntivo.",
  [
    "Busco un guía que hable polaco.",
    "Busco un guía que habla polaco.",
    "Busco un guía quien hable polaco.",
  ],
);
r.match(
  "es-b1-r1012-vocab",
  "review",
  `${R}Połącz słowa z tłumaczeniem.`,
  "Słownictwo jednostek 10–12.",
  [
    ["el puesto", "stanowisko"],
    ["jubilarse", "przejść na emeryturę"],
    ["el titular", "nagłówek"],
    ["la sequía", "susza"],
  ],
);
r.mc("es-b1-r1012-sound", "review", `${R}W którym słowie u po g wymawiasz?`, "Dwie kropki.", [
  "vergüenza",
  "seguimos",
  "guitarra",
]);
r.tf(
  "es-b1-r1012-telediario",
  "review",
  `${R}Główne wydania Telediario są o 15:00 i o 21:00.`,
  "Pora obiadu i kolacji.",
  true,
);
r.order(
  "es-b1-r1012-order",
  "review",
  `${R}Ułóż: Od dwóch lat nadal mieszkam w tej samej dzielnicy.`,
  "Llevar + gerundio.",
  ["Llevo dos años", "viviendo", "en el mismo", "barrio."],
);
r.ta(
  "es-b1-r1012-translate",
  "review",
  `${R}Powiedz po hiszpańsku stroną bierną: Zamek został zbudowany w XIV wieku.`,
  "Fue + imiesłów.",
  [
    "El castillo fue construido en el siglo XIV.",
    "El castillo fue construido en el siglo catorce.",
  ],
);
r.mc(
  "es-b1-r1012-ponerse",
  "review",
  `${R}„Kiedy to zobaczył, zaczął się śmiać.” Co brzmi najlepiej?`,
  "Nagły początek: ponerse a.",
  [
    "Cuando lo vio, se puso a reír.",
    "Cuando lo vio, se puso riendo.",
    "Cuando lo vio, puso de reír.",
  ],
);
r.write(
  "es-b1-r1012-write-life",
  "review",
  `${R}Opisz, jak zmieniła się twoja dzielnica albo miasto w ostatnich latach.`,
  "Sprawdź: desde hace, ya no / sigue, pasiva con ser, lo que, procent albo ułamek, me preocupa que.",
  "Vivo en el barrio de Nowa Huta desde hace quince años y ha cambiado mucho. La antigua fábrica ya no funciona como antes, pero el barrio sigue teniendo mucha vida. El año pasado fue inaugurado un parque nuevo y las calles fueron renovadas. Lo que más me gusta son los árboles: más de la mitad de las calles tienen sombra. Sin embargo, me preocupa que los pisos sean cada vez más caros. Muchos jóvenes han dejado de vivir aquí.",
  ["desde hace / sigue / ya no", "pasiva con ser", "lo que / la mitad", "me preocupa que"],
  60,
  130,
  10,
);
r.write(
  "es-b1-r1012-write-interview",
  "review",
  `${R}Rozmowa o pracę w biurze podróży: opowiedz o sobie i wyjaśnij, dlaczego jesteś dobrym kandydatem.`,
  "Sprawdź: hace… que / llevo + gerundio, acabo de, volver a / dejar de, lo que, condicional.",
  "Me llamo Piotr y soy de Wrocław. Hace tres años que vivo en Sevilla. Llevo dos años trabajando como recepcionista en un hotel, y antes trabajé un año en una agencia de viajes en Polonia. Acabo de terminar un curso de marketing digital. Dejé de trabajar en la agencia porque quería vivir en España, pero me gustaría volver a trabajar en turismo. Lo que más me gusta es ayudar a la gente a organizar sus viajes. Creo que podría atender muy bien a los clientes polacos.",
  ["hace… que / llevo + gerundio", "acabo de", "dejar de / volver a", "lo que / condicional"],
  60,
  130,
  10,
);
console.log("B1 review 10-12 saved", r.save(), "unit 12 total", renumber(12, B1));
