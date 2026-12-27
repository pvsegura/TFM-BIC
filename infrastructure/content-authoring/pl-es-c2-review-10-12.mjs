// Cumulative review of C2 units 10–12 (Polish for Spanish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12B exercises.
//   node infrastructure/content-authoring/pl-es-c2-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const r = kit(12, "pl-es-c2-unit-12-exam", 9900, PL);
const R = "Repaso 10–12. ";
// Unit 10A: the column
r.mc(
  "pl-es-c2-r1012-czlowiek",
  "review",
  `${R}Escribe una mujer: Człowiek ___ rano i już jest zmęczony.`,
  "Concuerda con la palabra, no con la autora.",
  ["wstał", "wstała", "wstało"],
);
r.match(
  "pl-es-c2-r1012-asides",
  "review",
  `${R}Une cada inciso con su función.`,
  "Voz al margen.",
  [
    ["nawiasem mówiąc", "comentario de pasada"],
    ["na domiar złego", "la última desgracia"],
    ["słowem", "resumen de un golpe"],
    ["ba", "subir la apuesta"],
  ],
);
r.order(
  "pl-es-c2-r1012-skeleton",
  "review",
  `${R}Ordena las partes del felieton.`,
  "De lo que pasa a la imagen final.",
  ["scena", "myśl", "zwrot", "pointa"],
);
r.mc("pl-es-c2-r1012-mniejsza", "review", `${R}Mniejsza o ___, ważne, że jesteś.`, "Acusativo.", [
  "godzinę",
  "godziny",
  "godzinie",
]);
// Unit 10B: registers
r.match(
  "pl-es-c2-r1012-registers",
  "review",
  `${R}Une cada frase con su género.`,
  "Un robo, cuatro voces.",
  [
    ["Słuchaj, zwinęli mi rower!", "charla con un amigo"],
    ["Zgłaszający oświadczył, że skradziono mu rower.", "nota oficial"],
    ["Dawno, dawno temu był sobie rower, który chciał zobaczyć świat.", "cuento"],
    ["O 12% wzrosła liczba kradzieży rowerów.", "noticia"],
  ],
);
r.gap(
  "pl-es-c2-r1012-official",
  "review",
  `${R}Completa en genitivo: kradzież, zakup.`,
  "Doszło do; dokonano.",
  "Doszło do ___ roweru. Dokonano ___ zamka.",
  [["kradzieży"], ["zakupu"]],
);
r.mc(
  "pl-es-c2-r1012-aten",
  "review",
  `${R}Mówię mu, żeby nic nie ruszał, a ten ___!`,
  "Presente vivo.",
  ["rusza", "ruszyć", "ruszając"],
);
r.tf(
  "pl-es-c2-r1012-apology",
  "review",
  `${R}«Zbito wazon» es la mejor disculpa si lo has roto tú.`,
  "¿Dónde está el responsable?",
  false,
);
// Unit 11A: mediation
r.mc(
  "pl-es-c2-r1012-chodzi",
  "review",
  `${R}Papá no quiere que mamá lo sepa: Chodzi mu o to, ___ mama nie wiedziała.`,
  "Deseo, no dato.",
  ["żeby", "że", "czy"],
);
r.ta(
  "pl-es-c2-r1012-tense",
  "review",
  `${R}Pasa al polaco: Dijo que le dolía la rodilla. (él; Powiedział, że boli)`,
  "El tiempo no retrocede y la persona va en acusativo.",
  ["Powiedział, że boli go kolano.", "Powiedział, że go boli kolano."],
);
r.mc(
  "pl-es-c2-r1012-faithful",
  "review",
  `${R}Tu padre dice al médico que es alérgico a la penicilina. ¿Cómo lo transmites?`,
  "Aquí no se suaviza.",
  ["Jest uczulony na penicylinę.", "Nie przepada za penicyliną.", "W skrócie: woli zioła."],
);
r.gap(
  "pl-es-c2-r1012-glosses",
  "review",
  `${R}Completa: rodzaju, skrócie, znaczy.`,
  "Tres herramientas de intérprete.",
  "To coś w ___ zimnej zupy. W ___: smakowało mu. To ___, że wróci.",
  [["rodzaju"], ["skrócie"], ["znaczy"]],
);
// Unit 11B: the untranslatable
r.ta(
  "pl-es-c2-r1012-doczekac",
  "review",
  `${R}Traduce con doczekać się: No veo la hora de que lleguen las vacaciones. (wakacje; empieza por Nie mogę się)`,
  "Rige genitivo.",
  ["Nie mogę się doczekać wakacji."],
);
r.mc("pl-es-c2-r1012-dogadac", "review", `${R}W końcu dogadałem się ___ sąsiadem.`, "Compañía.", [
  "z",
  "do",
  "na",
]);
r.match(
  "pl-es-c2-r1012-words",
  "review",
  `${R}Une cada palabra con su glosa.`,
  "Sin nota al pie.",
  [
    ["zmarzluch", "quien siempre tiene frío"],
    ["kombinować", "buscar la vuelta, con más o menos legalidad"],
    ["jakoś to będzie", "ya saldrá de alguna manera"],
    ["ściskam mocno", "un abrazo fuerte, al final de una carta"],
  ],
);
// Unit 12A: the project
r.mc("pl-es-c2-r1012-miare", "review", `${R}W miarę ___ czasu dom ucichł.`, "Sin verbo.", [
  "upływu",
  "jak upływu",
  "upływ",
]);
r.ta(
  "pl-es-c2-r1012-participle",
  "review",
  `${R}Une con el participio en -ąc: Mówi to i patrzy w okno.`,
  "Coma antes del gesto.",
  ["Mówi to, patrząc w okno."],
);
r.gap(
  "pl-es-c2-r1012-verbs",
  "review",
  `${R}Completa: ucina, przyznaje, żartuje.`,
  "¿Cómo se dijo?",
  "— To ja — ___ cicho. — Koniec dyskusji — ___ matka. — No to dostanę awans — ___ on.",
  [["przyznaje"], ["ucina"], ["żartuje"]],
);
r.write(
  "pl-es-c2-r1012-write",
  "review",
  `${R}En una boda, la tarta se cae de la mesa encima de un perro. Cuéntalo en polaco tres veces: a un amigo, en el parte del restaurante y como cierre de un felieton.`,
  "Comprueba: los mismos hechos, tres escalas de verbos, pointa sin moraleja.",
  "Słuchaj, masakra. Stoimy wszyscy z kieliszkami, a tort zjeżdża ze stołu! Trzy piętra! A pod stołem pies ciotki, najszczęśliwszy na świecie. Nie został nawet pan młody z cukru. // O godz. 17.40 doszło do upadku trzypiętrowego tortu na psa znajdującego się pod stołem. Osób poszkodowanych nie stwierdzono. Psa umyto, a gościom podano lody. // Podobno małżeństwo polega na dzieleniu się. Człowiek ogląda zdjęcia i widzi dziewięćdziesięciu gości z minami jak na pogrzebie i jedną istotę, białą od kremu po uszy, która zrozumiała, o co chodzi w weselu. Od tamtej pory w każdą rocznicę dostaje kawałek. A młodzi, nawiasem mówiąc, do dziś nie wiedzą, jak smakował.",
  ["tres registros", "hechos coherentes", "pointa"],
  65,
  180,
  14,
);
console.log("C2 review 10–12", r.save(), "unit 12 total", renumber(12, PL));
