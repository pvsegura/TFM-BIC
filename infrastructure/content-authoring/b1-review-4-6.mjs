// Cumulative review of B1 units 4–6 (Spanish for Polish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/b1-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const r = kit(6, "es-b1-unit-6-guesses", 1000, B1);
const R = "Powtórka 4–6. ";
// Unit 4: emotions with the subjunctive, character, relationships
r.gap(
  "es-b1-r46-emotions",
  "review",
  `${R}Uzupełnij subjuntivo: estar (tú), llegar (ellos), hacer (él).`,
  "Emocja wobec cudzej czynności: que + subjuntivo.",
  "Me alegro de que ___ aquí. Me molesta que ___ tarde. Me da pena que ___ tanto frío.",
  [["estés"], ["lleguen"], ["haga"]],
);
r.mc(
  "es-b1-r46-same-subject",
  "review",
  `${R}„Cieszę się, że cię widzę.” Co wybierasz?`,
  "Ta sama osoba: bezokolicznik.",
  ["Me alegro de verte.", "Me alegro de que te vea.", "Me alegro que veo a ti."],
);
r.mc(
  "es-b1-r46-caer",
  "review",
  `${R}„Bardzo lubię twojego brata.” (sympatia) Co wybierasz?`,
  "Caer bien: jak gustar.",
  [
    "Tu hermano me cae muy bien.",
    "Yo caigo muy bien a tu hermano.",
    "Tu hermano me lleva muy bien.",
  ],
);
r.gap(
  "es-b1-r46-ser-estar",
  "review",
  `${R}Uzupełnij ser albo estar (on).`,
  "Charakter czy stan?",
  "Javier ___ muy simpático, pero hoy ___ de mal humor. ___ una persona tranquila, aunque ahora ___ nervioso por el examen.",
  [["es"], ["está"], ["Es", "es"], ["está"]],
);
r.mc(
  "es-b1-r46-reciprocal",
  "review",
  `${R}„Znamy się od dziecka.” Co wybierasz?`,
  "Wzajemność: nos.",
  ["Nos conocemos desde niños.", "Conocemos a nosotros desde niños.", "Se conocemos desde niños."],
);
r.mc(
  "es-b1-r46-llevarse",
  "review",
  `${R}„Świetnie się dogadujemy.” Co wybierasz?`,
  "Llevarse bien.",
  ["Nos llevamos genial.", "Nos llevamos genialmente con.", "Llevamos bien nosotros."],
);
// Unit 5: opinions, debate
r.gap(
  "es-b1-r46-opinion",
  "review",
  `${R}Uzupełnij: indicativo czy subjuntivo? ser, tener (tú), haber.`,
  "Twierdzenie, przeczenie, ocena.",
  "Creo que ___ una buena idea. No creo que ___ razón. Me parece absurdo que no ___ ascensor.",
  [["es"], ["tengas"], ["haya"]],
);
r.mc(
  "es-b1-r46-verdad",
  "review",
  `${R}„To nieprawda, że mało śpimy.” Co wybierasz?`,
  "Zaprzeczony fakt: subjuntivo.",
  [
    "No es verdad que durmamos poco.",
    "No es verdad que dormimos poco.",
    "Es verdad que no durmamos poco.",
  ],
);
r.gap(
  "es-b1-r46-connectors",
  "review",
  `${R}Uzupełnij: sin embargo, en cambio, por eso, además.`,
  "Przeciwstawienie, zestawienie, skutek, dodanie.",
  "Es caro. ___, lo necesitamos. Tú vives en el cuarto; yo, ___, en el bajo. No hay ascensor; ___ no salgo. ___, el piso vale más.",
  [["Sin embargo", "sin embargo"], ["en cambio"], ["por eso"], ["Además", "además"]],
);
r.mc(
  "es-b1-r46-lo-bueno",
  "review",
  `${R}„Najgorszy jest hałas.” Co wybierasz?`,
  "Lo + przymiotnik.",
  ["Lo peor es el ruido.", "El peor es el ruido.", "La peor es el ruido."],
);
r.mc(
  "es-b1-r46-two-sides",
  "review",
  `${R}„Z jednej strony…, z drugiej strony…” Co wybierasz?`,
  "Obie strony z por.",
  ["Por un lado…, por otro…", "De un lado…, de otro…", "En una mano…, en otra…"],
);
r.mc(
  "es-b1-r46-acuerdo",
  "review",
  `${R}„Zgadzam się z tobą.” Co wybierasz?`,
  "Estar de acuerdo con.",
  ["Estoy de acuerdo contigo.", "Soy de acuerdo contigo.", "Estoy de acuerdo en ti."],
);
// Unit 6: conditional, guesses
r.gap(
  "es-b1-r46-conditional",
  "review",
  `${R}Uzupełnij condicional: hacer (tú), tener (nosotros), poder (vosotros), decir (yo).`,
  "Nieregularne tematy jak w czasie przyszłym.",
  "¿Qué ___ con un millón? ___ menos dinero. ___ venir. Yo en tu lugar no ___ nada.",
  [["harías"], ["Tendríamos", "tendríamos"], ["Podríais", "podríais"], ["diría"]],
);
r.mc(
  "es-b1-r46-yo-que-tu",
  "review",
  `${R}„Na twoim miejscu zadzwoniłbym do niej.” Co wybierasz?`,
  "Rada: condicional.",
  ["Yo que tú, la llamaría.", "Yo que tú, la llamaba.", "Yo que tú, la llamaré."],
);
r.mc(
  "es-b1-r46-comeria",
  "review",
  `${R}„Zjadłbym coś.” Co wybierasz?`,
  "Condicional ma r przed -ía.",
  ["Comería algo.", "Comía algo.", "Comeré algo."],
);
r.gap(
  "es-b1-r46-guess",
  "review",
  `${R}Zamień fakty na przypuszczenia: estar, ser, dormirse (habrá + imiesłów).`,
  "Futuro i futuro compuesto przypuszczenia.",
  "¿Dónde ___ Javier? ___ las diez. Se ___ dormido.",
  [["estará"], ["Serán", "serán"], ["habrá"]],
);
r.gap(
  "es-b1-r46-maybe",
  "review",
  `${R}Uzupełnij estar: a lo mejor, puede que, seguro que.`,
  "Tylko puede que wymaga subjuntivo.",
  "A lo mejor ___ en casa. Puede que ___ en casa. Seguro que ___ en casa.",
  [["está"], ["esté"], ["está"]],
);
r.mc(
  "es-b1-r46-deber-de",
  "review",
  `${R}Zgadujesz: „Musi być zmęczona.” Co wybierasz?`,
  "Przypuszczenie: deber de.",
  ["Debe de estar cansada.", "Tiene que estar cansada.", "Debe que estar cansada."],
);
// Transform
r.ta(
  "es-b1-r46-to-negative",
  "review",
  `${R}Zaprzecz opinii: Creo que Javier llega a tiempo.`,
  "No creo que + subjuntivo.",
  ["No creo que Javier llegue a tiempo."],
);
r.ta(
  "es-b1-r46-to-advice",
  "review",
  `${R}Zamień na radę z Yo en tu lugar: Tienes que aceptar el trabajo.`,
  "Yo en tu lugar + condicional, osoba yo.",
  ["Yo en tu lugar, aceptaría el trabajo.", "Yo en tu lugar aceptaría el trabajo."],
);
r.ta(
  "es-b1-r46-to-guess",
  "review",
  `${R}Zamień na przypuszczenie: Ha perdido el tren.`,
  "Ha → habrá.",
  ["Habrá perdido el tren."],
);
r.ta(
  "es-b1-r46-translate-glad",
  "review",
  `${R}Napisz po hiszpańsku: Cieszę się, że przyszłaś. (venir, presente de subjuntivo)`,
  "Me alegro de que + subjuntivo.",
  ["Me alegro de que vengas.", "Me alegra que vengas."],
);
r.ta(
  "es-b1-r46-translate-maybe",
  "review",
  `${R}Napisz po hiszpańsku z puede que: Możliwe, że pada. (llover)`,
  "Puede que + subjuntivo.",
  ["Puede que llueva."],
);
r.write(
  "es-b1-r46-write",
  "review",
  `${R}Przyjaciel pyta cię na czacie: „Mam propozycję pracy w Barcelonie, ale tutaj są moi przyjaciele. Co byś zrobił?”. Odpowiedz.`,
  "Sprawdź: emocja z subjuntivo, opinia i jej przeczenie, por un lado / por otro, condicional i jedno przypuszczenie.",
  "¡Me alegro mucho de que tengas esta oportunidad! Por un lado, es verdad que aquí tienes a tus amigos. Por otro lado, no creo que encuentres otra oportunidad igual. Yo que tú, lo aceptaría. Podrías volver muchos fines de semana. Además, en Barcelona hará más calor. Seguro que tus amigos te visitan. Y a lo mejor yo soy el primero.",
  ["emocja z subjuntivo", "opinia i przeczenie", "dwie strony", "condicional i przypuszczenie"],
  50,
  130,
  10,
);
console.log("B1 review 4-6 saved", r.save(), "unit 6 total", renumber(6, B1));
