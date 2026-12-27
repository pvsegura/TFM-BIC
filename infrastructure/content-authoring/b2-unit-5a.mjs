// Spanish for Polish speakers — B2 unit 5A (Aunque llueva: concessions; aunque + indicativo / presente / imperfecto de
// subjuntivo, a pesar de (que), aun así vs aún) exercises.
//   node infrastructure/content-authoring/b2-unit-5a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u5-albufera.webp arrives
// (b2-u5-kazimierz.webp is the pl-es 5A photo, kept here so all B2 prompts live in plan.json).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(5, "es-b2-unit-5-concessions", 0, B2);
// PERCIBIR
b.mc(
  "es-b2-u5a-listen-forecast",
  "perceive",
  "Dialog: jaka jest prognoza na sobotę?",
  "La previsión…",
  ["Deszcz rano.", "Słońce przez cały dzień.", "Silny wiatr wieczorem."],
);
b.mc("es-b2-u5a-listen-marta", "perceive", "Dialog: co postanawia Marta?", "Aunque llueva…", [
  "Pojechać nad Albuferę nawet w deszczu.",
  "Zostać w domu.",
  "Przełożyć wycieczkę.",
]);
b.mc(
  "es-b2-u5a-listen-paella",
  "perceive",
  "Dialog: co według Nurii jest w prawdziwej paelli?",
  "Pollo, conejo…",
  ["Kurczak, królik i zielona fasolka.", "Chorizo i krewetki.", "Ryba i małże."],
);
b.mc("es-b2-u5a-listen-car", "perceive", "Dialog: jaki problem ma Nuria?", "Lo malo es que…", [
  "Ma samochód tylko do szóstej.",
  "Nie lubi paelli.",
  "Musi pracować w sobotę.",
]);
b.tf(
  "es-b2-u5a-listen-bus",
  "perceive",
  "Dialog: Ola mówi, że autobus jest wolny, ale mimo to dojedzie się bez problemu.",
  "Aun así.",
  true,
);
b.mc(
  "es-b2-u5a-listen-plan-b",
  "perceive",
  "Dialog: co zrobią, jeśli będzie padać cały dzień?",
  "Nos quedamos…",
  ["Zostaną w restauracji.", "Wrócą do Walencji.", "Pójdą do muzeum."],
);
// CONECTAR
b.match(
  "es-b2-u5a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["la previsión", "prognoza"],
    ["el puente", "długi weekend"],
    ["atreverse a", "odważyć się"],
    ["el paseo en barca", "przejażdżka łodzią"],
  ],
);
b.mc("es-b2-u5a-ojo", "connect", "Ostrzegasz kolegę przed kieszonkowcami. Co mówisz?", "Oko.", [
  "¡Ojo con la cartera!",
  "¡Menos mal la cartera!",
  "¡Anda la cartera!",
]);
b.mc(
  "es-b2-u5a-puente",
  "connect",
  "Święto wypada w czwartek. Co znaczy Hacemos puente?",
  "Most.",
  ["Bierzemy wolny piątek i mamy długi weekend.", "Budujemy most.", "Pracujemy w czwartek."],
);
b.tf(
  "es-b2-u5a-lo-malo",
  "connect",
  "Lo malo es que… wprowadza złą stronę sprawy.",
  "Lo bueno / lo malo.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u5a-fact",
  "structure",
  "Wiesz, że jest zimno, i to jest nowa informacja. „Chociaż jest zimno, idziemy na plażę.” Co wybierasz?",
  "Fakt: indicativo.",
  [
    "Aunque hace frío, vamos a la playa.",
    "Aunque haga frío, vamos a la playa.",
    "Aunque hiciera frío, vamos a la playa.",
  ],
);
b.mc(
  "es-b2-u5a-possible",
  "structure",
  "Nie wiesz, czy jutro będzie padać. „Nawet jeśli będzie padać, pojedziemy.” Co wybierasz?",
  "Możliwość: presente de subjuntivo.",
  ["Aunque llueva, iremos.", "Aunque lloverá, iremos.", "Aunque llueve, iremos."],
);
b.mc(
  "es-b2-u5a-unreal",
  "structure",
  "„Nawet gdybym miała czas, nie poszłabym tam.” Co wybierasz?",
  "Nierealne: imperfecto de subjuntivo.",
  [
    "Aunque tuviera tiempo, no iría.",
    "Aunque tenga tiempo, no iría.",
    "Aunque tendría tiempo, no iría.",
  ],
);
b.match(
  "es-b2-u5a-match-meaning",
  "structure",
  "Połącz zdanie z jego znaczeniem.",
  "Fakt, możliwość, nierealne.",
  [
    ["Aunque está cansado, trabaja.", "Jest zmęczony (wiem to), ale pracuje."],
    ["Aunque esté cansado, trabajará.", "Może będzie zmęczony, i tak będzie pracował."],
    ["Aunque estuviera cansado, no lo diría.", "Nawet gdyby był zmęczony, nie powiedziałby."],
    ["A pesar del cansancio, trabaja.", "Mimo zmęczenia pracuje."],
  ],
);
b.gap(
  "es-b2-u5a-gap-aunque",
  "structure",
  "Uzupełnij: hacer (fakt: wiesz, że wieje), costar (nieważne, ile), ser (nierealne: ja = rico).",
  "Indicativo, presente de subjuntivo, imperfecto de subjuntivo.",
  "Aunque ___ viento, salimos en barca. Aunque ___ mucho, quiero ese libro. Aunque ___ rico, no viviría en un palacio.",
  [["hace"], ["cueste"], ["fuera", "fuese"]],
);
b.mc(
  "es-b2-u5a-a-pesar-de",
  "structure",
  "„Mimo deszczu poszliśmy na spacer.” Co wybierasz?",
  "A pesar de + rzeczownik.",
  [
    "A pesar de la lluvia, fuimos a pasear.",
    "A pesar la lluvia, fuimos a pasear.",
    "A pesar de que la lluvia, fuimos a pasear.",
  ],
);
b.mc(
  "es-b2-u5a-a-pesar-inf",
  "structure",
  "„Mimo że tu mieszkam (ja), nie znam tej ulicy.” Która forma jest poprawna?",
  "A pesar de + bezokolicznik (ten sam podmiot).",
  [
    "A pesar de vivir aquí, no conozco esta calle.",
    "A pesar de vivo aquí, no conozco esta calle.",
    "A pesar que viva aquí, no conozco esta calle.",
  ],
);
b.mc("es-b2-u5a-aun-asi", "structure", "Które zdanie jest poprawnie zapisane?", "Mimo to.", [
  "Es caro; aun así, lo compro.",
  "Es caro; aún así, lo compro.",
  "Es caro; aún asi, lo compro.",
]);
b.tf(
  "es-b2-u5a-future",
  "structure",
  "Aunque lloverá mañana, iremos to poprawny sposób mówienia o niepewnej przyszłości.",
  "Presente de subjuntivo.",
  false,
);
b.tf(
  "es-b2-u5a-known-fact",
  "structure",
  "Aunque sea cara może dotyczyć znanego faktu, gdy mówiący uważa go za nieważny.",
  "„Nieważne, że…”.",
  true,
);
b.order(
  "es-b2-u5a-order-llueva",
  "structure",
  "Ułóż: Nawet jeśli będzie padać, ja jadę nad Albuferę.",
  "Aunque + subjuntivo.",
  ["Aunque llueva,", "yo voy", "a la Albufera."],
);
b.order(
  "es-b2-u5a-order-pesar",
  "structure",
  "Ułóż: Mimo że tu mieszkam, nie mam odwagi wypowiadać się o paelli.",
  "A pesar de que + indicativo.",
  ["A pesar de que", "vivo aquí,", "no me atrevo", "a opinar sobre la paella."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u5a-to-aunque-fact",
  "transform",
  "Połącz z aunque (fakt): Estoy cansada. Voy a ir a la fiesta.",
  "Aunque + indicativo.",
  ["Aunque estoy cansada, voy a ir a la fiesta.", "Voy a ir a la fiesta aunque estoy cansada."],
);
b.ta(
  "es-b2-u5a-to-aunque-possible",
  "transform",
  "Połącz z aunque (możliwość): Quizás hará frío. Iremos a la playa.",
  "Aunque + presente de subjuntivo.",
  ["Aunque haga frío, iremos a la playa.", "Iremos a la playa aunque haga frío."],
);
b.ta(
  "es-b2-u5a-to-pesar",
  "transform",
  "Zamień na a pesar de + rzeczownik: Aunque había mucho tráfico, llegamos a tiempo.",
  "A pesar de + el tráfico.",
  ["A pesar del tráfico, llegamos a tiempo.", "A pesar de todo el tráfico, llegamos a tiempo."],
);
b.ta(
  "es-b2-u5a-translate-unreal",
  "transform",
  "Powiedz po hiszpańsku: Nawet gdyby mi zapłacili, nie pracowałabym w niedzielę.",
  "Aunque + imperfecto de subjuntivo.",
  [
    "Aunque me pagaran, no trabajaría el domingo.",
    "Aunque me pagaran, no trabajaría los domingos.",
    "Aunque me pagasen, no trabajaría el domingo.",
  ],
);
b.ta(
  "es-b2-u5a-translate-aun-asi",
  "transform",
  "Powiedz po hiszpańsku: Hotel był drogi. Mimo to był tego wart.",
  "Aun así.",
  [
    "El hotel era caro. Aun así, mereció la pena.",
    "El hotel era caro; aun así, mereció la pena.",
    "El hotel era caro. Aun así, valió la pena.",
  ],
);
b.ta(
  "es-b2-u5a-fix-error",
  "transform",
  "Popraw błąd: Aunque no vendrá nadie, haremos la fiesta.",
  "Niepewna przyszłość.",
  ["Aunque no venga nadie, haremos la fiesta."],
);
// SONAR
b.mc("es-b2-u5a-sound-aunque", "sound", "Jak brzmi aunque?", "Au to dyftong.", [
  "[AUN-ke]",
  "[a-UN-ke]",
  "[aun-KE]",
]);
b.mc(
  "es-b2-u5a-sound-melody",
  "sound",
  "Jak brzmi melodia w Aunque llueva, yo voy?",
  "Dwie części.",
  [
    "Głos wznosi się na końcu pierwszej części i opada na końcu drugiej.",
    "Głos opada w obu częściach.",
    "Głos wznosi się na końcu zdania.",
  ],
);
b.tf("es-b2-u5a-sound-aun-asi", "sound", "W aun así mocna sylaba to SI.", "[a-un-a-SI].", true);
// CULTURA
b.mc("es-b2-u5a-culture-albufera", "culture", "Tekst: czym jest Albufera?", "Un gran lago…", [
  "Dużym jeziorem słodkowodnym otoczonym polami ryżowymi.",
  "Plażą w centrum Walencji.",
  "Górą na północy regionu.",
]);
b.mc("es-b2-u5a-culture-garrofo", "culture", "Tekst: czym jest garrofó?", "Una alubia…", [
  "Dużą białą fasolą do paelli.",
  "Rodzajem ryżu.",
  "Sosem z czosnkiem.",
]);
b.tf(
  "es-b2-u5a-culture-sunset",
  "culture",
  "Według tekstu po południu wyszło słońce i popłynęli łodzią.",
  "Por la tarde…",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u5a-write-plan",
  "express",
  "Zaplanuj wycieczkę mimo przeszkód (pogoda, pieniądze, czas): co jest faktem, co może się stać i co zrobisz mimo wszystko.",
  "Sprawdź: aunque + indicativo (fakt), aunque + presente de subjuntivo (możliwość), aunque + imperfecto de subjuntivo (nierealne), a pesar de, aun así.",
  "Este puente queremos ir a Granada. Aunque los billetes de tren son caros, ya los hemos comprado. La previsión dice que hará frío, pero aunque llueva, pienso subir a la Alhambra. A pesar de que solo tenemos tres días, queremos ver también el Albaicín. Lo malo es que todos los hoteles están llenos; aun así, hemos encontrado un piso pequeño. Aunque fuera más caro, no cambiaría este viaje por nada.",
  [
    "aunque + indicativo",
    "aunque + presente de subjuntivo",
    "aunque + imperfecto",
    "a pesar de / aun así",
  ],
  50,
  110,
  9,
);
b.write(
  "es-b2-u5a-write-message",
  "express",
  "Napisz wiadomość do przyjaciółki, która nie chce iść na koncert z powodu pogody. Przekonaj ją.",
  "Sprawdź: aunque + subjuntivo (nawet jeśli), aunque + indicativo (fakt), a pesar de, aun así; ton nieformalny.",
  "¡Hola, Nuria! Ya sé que dicen que va a llover el viernes, pero aunque llueva, el concierto es en un pabellón cubierto. Aunque las entradas son caras, las tengo yo, así que tú no pagas nada. A pesar de que el pabellón está un poco lejos, hay metro hasta la puerta. Aun así, si no te apetece, dímelo. Pero aunque me ofrecieran un viaje a París, yo preferiría ir contigo. ¡Anímate! Ola",
  ["aunque + subjuntivo", "aunque + indicativo", "a pesar de que", "aun así"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u5-albufera.webp",
    prompt:
      "Late afternoon at the Albufera lagoon near Valencia after the rain, three young women in light raincoats sit in a traditional flat wooden boat on calm water, laughing, while the sun breaks through dramatic clouds and reflects golden light on the lagoon; reeds and distant rice fields, a small white fisherman's cottage with a steep thatched roof on the shore, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u5-kazimierz.webp",
    prompt:
      "The Renaissance market square of Kazimierz Dolny in Poland on a rainy May day, three young women under umbrellas laughing at a small café table, one holding a bread roll shaped like a rooster; old wooden-roofed well in the square, historic tenement houses with ornate facades and a hill with castle ruins in the background, wet cobblestones reflecting light, photorealistic colour photograph, no text, no letters, no readable signs, no logos",
  },
]);
console.log("B2 5A", b.save(), "unit 5 total", renumber(5, B2));
