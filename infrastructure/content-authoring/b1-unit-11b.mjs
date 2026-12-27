// Spanish for Polish speakers — B1 unit 11B (Lo que me preocupa: lo que, donde, quien; percentages and fractions;
// me preocupa que + subjunctive; environment and the neighbourhood) exercises.
//   node infrastructure/content-authoring/b1-unit-11b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u11-meeting.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(11, "es-b1-unit-11-worries", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u11b-listen-survey",
  "perceive",
  "Dialog: ilu mieszkańców woli park według ankiety?",
  "El sesenta por ciento…",
  ["60 %.", "40 %.", "Połowa."],
);
b.mc(
  "es-b1-u11b-listen-ramon",
  "perceive",
  "Dialog: czego chce don Ramón?",
  "Lo que necesita este barrio es…",
  ["Parkingu.", "Parku.", "Ławek w cieniu."],
);
b.mc(
  "es-b1-u11b-listen-ola",
  "perceive",
  "Dialog: co martwi Olę najbardziej?",
  "Lo que me preocupa a mí…",
  ["Upał.", "Hałas.", "Ceny mieszkań."],
);
b.tf(
  "es-b1-u11b-listen-cars",
  "perceive",
  "Dialog: według Javiera wszystkie parkujące samochody są z dzielnicy.",
  "La mitad de los coches…",
  false,
);
b.mc(
  "es-b1-u11b-listen-pilar",
  "perceive",
  "Dialog: czego chce doña Pilar?",
  "Lo que yo quiero es…",
  ["Ławki w cieniu, żeby czytać gazetę.", "Parkingu pod parkiem.", "Basenu dla dzieci."],
);
b.mc("es-b1-u11b-listen-vote", "perceive", "Dialog: jak kończy się głosowanie?", "La mayoría.", [
  "Większość wybiera park.",
  "Większość wybiera parking.",
  "Nikt nie głosuje.",
]);
// CONECTAR
b.match("es-b1-u11b-match-env", "connect", "Połącz słowa z tłumaczeniem.", "Środowisko.", [
  ["la sequía", "susza"],
  ["la ola de calor", "fala upałów"],
  ["la contaminación", "zanieczyszczenie"],
  ["la encuesta", "ankieta"],
]);
b.match(
  "es-b1-u11b-match-bins",
  "connect",
  "Połącz pojemnik z tym, co do niego wrzucasz.",
  "Kolory pojemników w Hiszpanii.",
  [
    ["el contenedor amarillo", "plastik i puszki"],
    ["el contenedor azul", "papier i karton"],
    ["el contenedor verde", "szkło"],
    ["el contenedor gris", "odpady zmieszane"],
  ],
);
b.mc(
  "es-b1-u11b-ecologista",
  "connect",
  "Jak powiesz „ekolog” w znaczeniu aktywisty?",
  "Ecólogo to naukowiec.",
  ["ecologista", "ecólogo", "ecológico"],
);
b.mc(
  "es-b1-u11b-medioambiental",
  "connect",
  "„Problem ekologiczny, środowiskowy.” Co wybierasz?",
  "Przymiotnik od medio ambiente.",
  ["un problema medioambiental", "un problema medio ambiente", "un problema del medioambiental"],
);
// ESTRUCTURAR
b.mc(
  "es-b1-u11b-lo-que",
  "structure",
  "„To, co mnie martwi, to hałas.” Co wybierasz?",
  "Lo que + czasownik + es…",
  [
    "Lo que me preocupa es el ruido.",
    "Que me preocupa es el ruido.",
    "El que me preocupa es el ruido.",
  ],
);
b.gap(
  "es-b1-u11b-gap-relatives",
  "structure",
  "Uzupełnij: lo que, donde, quien.",
  "Rzecz bez nazwy / miejsce / osoba po przyimku.",
  "No entiendo ___ dices. Es el parque ___ jugaba de niño. Es la vecina con ___ hablé ayer.",
  [["lo que"], ["donde"], ["quien"]],
);
b.mc(
  "es-b1-u11b-donde",
  "structure",
  "„Miasto, w którym mieszkam, jest bardzo gorące.” Co wybierasz?",
  "Miejsce: donde.",
  [
    "La ciudad donde vivo es muy calurosa.",
    "La ciudad quien vivo es muy calurosa.",
    "La ciudad lo que vivo es muy calurosa.",
  ],
);
b.mc(
  "es-b1-u11b-quien-que",
  "structure",
  "„Sąsiadka, która mieszka na górze.” Co wybierasz?",
  "Bez przyimka: que.",
  ["La vecina que vive arriba.", "La vecina quien vive arriba.", "La vecina lo que vive arriba."],
);
b.mc(
  "es-b1-u11b-quien-proverb",
  "structure",
  "„Kto segreguje śmieci, pomaga wszystkim.” Co wybierasz?",
  "Quien = ten, kto.",
  ["Quien recicla ayuda a todos.", "Lo que recicla ayuda a todos.", "Donde recicla ayuda a todos."],
);
b.gap(
  "es-b1-u11b-gap-percent",
  "structure",
  "Uzupełnij rodzajnikiem albo ułamkiem.",
  "Procent z rodzajnikiem; połowa, jedna trzecia.",
  "___ 40 % de los vecinos tiene más de 65 años. La ___ de los coches no es del barrio. Un ___ de las familias no tiene coche.",
  [["El", "Un"], ["mitad"], ["tercio"]],
);
b.mc(
  "es-b1-u11b-percent",
  "structure",
  "„30 procent Hiszpanów…” Co wybierasz?",
  "Procent z rodzajnikiem.",
  ["El 30 % de los españoles…", "30 % de los españoles…", "Los 30 % españoles…"],
);
b.mc(
  "es-b1-u11b-preocupa-que",
  "structure",
  "„Martwi mnie, że nie ma drzew.” Co wybierasz?",
  "Me preocupa que + subjuntivo.",
  [
    "Me preocupa que no haya árboles.",
    "Me preocupa que no hay árboles.",
    "Me preocupa de que no hay árboles.",
  ],
);
b.tf(
  "es-b1-u11b-mayoria",
  "structure",
  "La mayoría de los vecinos quiere un parque i La mayoría de los vecinos quieren un parque to dwie poprawne formy.",
  "Zgoda z mayoría albo z vecinos.",
  true,
);
b.tf(
  "es-b1-u11b-donde-en-que",
  "structure",
  "La calle donde vivo znaczy to samo co La calle en la que vivo.",
  "Donde = en el que / en la que.",
  true,
);
b.order(
  "es-b1-u11b-order-lo-que",
  "structure",
  "Ułóż: Potrzebuję tylko ławki w cieniu.",
  "Lo que + es…",
  ["Lo que", "necesito", "es un banco", "a la sombra."],
);
b.order(
  "es-b1-u11b-order-percent",
  "structure",
  "Ułóż: Sześćdziesiąt procent mieszkańców woli park.",
  "El + procent + de…",
  ["El sesenta por ciento", "de los vecinos", "prefiere", "un parque."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u11b-to-lo-que",
  "transform",
  "Podkreśl z lo que: Me preocupa la contaminación.",
  "Lo que… es…",
  ["Lo que me preocupa es la contaminación."],
);
b.ta(
  "es-b1-u11b-to-donde",
  "transform",
  "Połącz w jedno zdanie z donde: Este es el parque. Jugaba aquí de niño.",
  "Este es el parque donde…",
  ["Este es el parque donde jugaba de niño.", "Este es el parque donde jugaba de niña."],
);
b.ta(
  "es-b1-u11b-to-quien",
  "transform",
  "Połącz z con quien: Es mi vecino. Hablo con él todos los días.",
  "Es mi vecino con quien…",
  ["Es mi vecino con quien hablo todos los días.", "Es el vecino con quien hablo todos los días."],
);
b.ta(
  "es-b1-u11b-to-subj",
  "transform",
  "Zacznij od Me preocupa que: Los niños juegan en la calle.",
  "Subjuntivo: jueguen.",
  ["Me preocupa que los niños jueguen en la calle."],
);
b.ta(
  "es-b1-u11b-translate-half",
  "transform",
  "Powiedz po hiszpańsku: Połowa mieszkańców nie ma samochodu.",
  "La mitad de…",
  [
    "La mitad de los vecinos no tiene coche.",
    "La mitad de los vecinos no tienen coche.",
    "La mitad de los habitantes no tiene coche.",
  ],
);
b.ta(
  "es-b1-u11b-translate-favour",
  "transform",
  "Zapytaj na zebraniu po hiszpańsku: Kto jest za parkiem?",
  "¿Quién está a favor…?",
  ["¿Quién está a favor del parque?"],
);
// SONAR
b.mc(
  "es-b1-u11b-sound-ciento",
  "sound",
  "Jak brzmi ciento w centrum i na północy Hiszpanii?",
  "C przed e, i.",
  ["[THIEN-to], jak angielskie th", "[SIEN-to], jak polskie s", "[CHIEN-to], jak polskie cz"],
);
b.mc("es-b1-u11b-sound-sesenta", "sound", "W którym słowie nie ma dźwięku th?", "S zawsze jak s.", [
  "sesenta",
  "cincuenta",
  "cien",
]);
b.tf(
  "es-b1-u11b-sound-seseo",
  "sound",
  "W Ameryce Łacińskiej i na Kanarach cien brzmi zwykle [SIEN].",
  "Seseo.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u11b-culture-refugios",
  "culture",
  "Czym są refugios climáticos?",
  "Bibliotecas, museos…",
  [
    "Klimatyzowane miejsca publiczne, gdzie można odpocząć od upału.",
    "Schroniska w górach.",
    "Parkingi podziemne.",
  ],
);
b.mc(
  "es-b1-u11b-culture-toldos",
  "culture",
  "Co to są toldos nad ulicami Andaluzji?",
  "Tradycyjny sposób na upał.",
  ["Płócienne zadaszenia dające cień.", "Lampy uliczne.", "Fontanny z wodą pitną."],
);
b.tf(
  "es-b1-u11b-read-politics",
  "culture",
  "Tekst Refugios contra el calor: cień stał się tematem politycznym na zebraniach mieszkańców.",
  "La sombra se ha convertido…",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u11b-write-letter",
  "express",
  "Napisz krótką wypowiedź na zebranie mieszkańców o problemie twojej dzielnicy.",
  "Sprawdź: lo que… es…, donde, quien, procent albo ułamek z rodzajnikiem, me preocupa que + subjuntivo.",
  "Buenas tardes a todos. Vivo en la calle Mayor, donde hay tres bares que cierran a las tres de la mañana. Lo que me preocupa no son los bares, sino el ruido en la calle. Según una encuesta de la asociación, el 70 % de los vecinos duerme mal en verano. La mitad tiene hijos pequeños. Me preocupa que los niños no puedan descansar. He hablado con el dueño de un bar, con quien tengo buena relación, y está dispuesto a ayudar. Lo que propongo es cerrar las terrazas a la una.",
  ["lo que… es…", "donde / con quien", "el 70 % / la mitad", "me preocupa que + subjuntivo"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u11b-write-environment",
  "express",
  "Co robisz dla środowiska w codziennym życiu? A co cię martwi?",
  "Sprawdź: lo que, quien (= ten, kto), me preocupa que + subjuntivo, słownictwo środowiska.",
  "Lo que hago cada día es separar la basura: el plástico al contenedor amarillo, el papel al azul y el vidrio al verde. Intento ahorrar agua y casi nunca uso el coche. En la ciudad donde vivo hay muchas bicicletas públicas, y quien las usa llega antes al trabajo. Lo que más me preocupa es el calor: cada verano es peor. También me preocupa que la gente no recicle porque piensa que no sirve para nada.",
  ["lo que", "donde / quien", "me preocupa que", "słownictwo środowiska"],
  50,
  120,
  9,
);
console.log("B1 11B", b.save(), "unit 11 total", renumber(11, B1));

planImages([
  {
    asset: "b1-u11-meeting.webp",
    prompt:
      "A lively neighbourhood residents' meeting in a simple Spanish community hall: a woman in her fifties presiding at a table with papers, an older man with a cap gesturing in protest, an elderly lady with a fan, a young woman with long brown hair and a young man raising their hands to vote, folding chairs and a window showing a sunny empty square, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
