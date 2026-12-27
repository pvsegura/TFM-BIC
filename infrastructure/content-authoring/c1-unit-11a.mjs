// Spanish for Polish speakers — C1 unit 11A (De ahí que…: building an argument — de ahí que + subjunctive, así pues,
// tanto es así que, de hecho, es más, máxime cuando, dicho de otro modo, en todo caso) exercises.
//   node infrastructure/content-authoring/c1-unit-11a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u11-assembly.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(11, "es-c1-unit-11-assembly", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u11a-listen-topic",
  "perceive",
  "Dialog: o czym decydują sąsiedzi?",
  "La pregunta es sencilla.",
  ["Czy zamknąć ulicę dla samochodów", "Czy zamknąć piekarnię", "Czy kupić nową windę"],
);
b.mc(
  "es-c1-u11a-listen-nuria",
  "perceive",
  "Dialog: czego obawia się Nuria?",
  "La harina no llega volando.",
  ["Że dostawa mąki nie dojedzie", "Że zabraknie klientów", "Że podrożeje chleb"],
);
b.mc(
  "es-c1-u11a-listen-carlos",
  "perceive",
  "Dialog: dlaczego Carlos nie nastawia budzika?",
  "El camión de la basura.",
  ["Budzi go śmieciarka.", "Budzi go Rosa.", "Nie musi rano wstawać."],
);
b.mc(
  "es-c1-u11a-listen-deal",
  "perceive",
  "Dialog: jaki kompromis proponuje Amparo?",
  "De siete a nueve.",
  [
    "Furgonetki tylko od siódmej do dziewiątej",
    "Furgonetki tylko w nocy",
    "Zakaz wjazdu bez wyjątków",
  ],
);
b.tf(
  "es-c1-u11a-listen-fine",
  "perceive",
  "Dialog: Carlos nadal musi zapłacić mandat.",
  "Te la anularon.",
  false,
);
b.mc("es-c1-u11a-listen-vote", "perceive", "Dialog: jak kończy się głosowanie?", "Aprobado…", [
  "Wszyscy są za.",
  "Carlos jest przeciw.",
  "Jest remis.",
]);
// CONECTAR
b.match(
  "es-c1-u11a-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z zebrania.",
  [
    ["a favor", "za"],
    ["en contra", "przeciw"],
    ["por unanimidad", "jednogłośnie"],
    ["el reparto", "dostawa"],
  ],
);
b.mc("es-c1-u11a-palabra", "connect", "Pido la palabra. Co robisz?", "Prawo głosu.", [
  "Proszę o głos.",
  "Proszę o słownik.",
  "Proszę o ciszę.",
]);
b.mc(
  "es-c1-u11a-voto",
  "connect",
  "„Każdy ma jeden głos.” (w głosowaniu) Co wybierasz?",
  "Nie ten, którym mówisz.",
  ["Cada uno tiene un voto.", "Cada uno tiene una voz.", "Cada uno tiene una palabra."],
);
b.tf(
  "es-c1-u11a-aprobar",
  "connect",
  "La propuesta ha sido aprobada znaczy, że propozycja została przyjęta.",
  "Nie tylko egzaminy.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u11a-de-ahi",
  "structure",
  "Perdió el tren, de ahí que ___ tarde.",
  "Tryb po de ahí que.",
  ["llegara", "llegó", "llegaba"],
);
b.mc("es-c1-u11a-asi-pues", "structure", "Które zdanie jest poprawne?", "Wniosek w indicativo.", [
  "No hay quórum; así pues, no podemos votar.",
  "No hay quórum; así pues, no podamos votar.",
  "No hay quórum; así pues que no podemos votar.",
]);
b.mc(
  "es-c1-u11a-tanto",
  "structure",
  "Le gusta mucho el café, ___ tiene tres cafeteras.",
  "Dowód, że to nie przesada.",
  ["tanto es así que", "de ahí que", "en todo caso"],
);
b.mc(
  "es-c1-u11a-es-mas",
  "structure",
  "No me molesta el ruido. ___, me ayuda a dormir.",
  "Mocniejszy argument.",
  ["Es más", "Es más que", "Máxime"],
);
b.mc(
  "es-c1-u11a-de-hecho",
  "structure",
  "Po czym dobrze pasuje De hecho, ayer lo vi en el mercado?",
  "Fakt jako dowód.",
  [
    "Marcos ya ha vuelto de viaje.",
    "Marcos vive en otro planeta.",
    "Marcos quizá venga algún día.",
  ],
);
b.mc(
  "es-c1-u11a-maxime",
  "structure",
  "„Nie wychodź, tym bardziej że masz gorączkę.”",
  "Podkreślona okoliczność.",
  [
    "No salgas, máxime cuando tienes fiebre.",
    "No salgas, es más cuando tienes fiebre.",
    "No salgas, así pues tienes fiebre.",
  ],
);
b.mc(
  "es-c1-u11a-reformulate",
  "structure",
  "Czemu służy dicho de otro modo?",
  "Funkcja w tekście.",
  ["Powtarza myśl innymi słowami.", "Wprowadza przeciwny argument.", "Kończy rozmowę."],
);
b.match(
  "es-c1-u11a-match-function",
  "structure",
  "Połącz wyrażenie z funkcją.",
  "Co robi w argumencie?",
  [
    ["de ahí que", "skutek z subjuntivo"],
    ["de hecho", "dowód"],
    ["es más", "mocniejszy argument"],
    ["en todo caso", "zamknięcie wątku"],
  ],
);
b.gap(
  "es-c1-u11a-gap-mood",
  "structure",
  "Uzupełnij: haber, ser, dormir (czas teraźniejszy, właściwy tryb).",
  "Tylko jeden spójnik wymaga subjuntivo.",
  "Es festivo, de ahí que no ___ autobuses. Es menor de edad; por tanto, no ___ responsable. Hay ruido; tanto es así que el bebé no ___.",
  [["haya"], ["es"], ["duerme"]],
);
b.gap(
  "es-c1-u11a-gap-connectors",
  "structure",
  "Uzupełnij: es más, así pues, de hecho.",
  "Dowód, wzmocnienie, wniosek.",
  "El local es barato. ___, cuesta la mitad que los otros. Está bien situado; ___, tiene el metro en la puerta. ___, propongo que lo alquilemos.",
  [["De hecho"], ["es más"], ["Así pues"]],
);
b.tf(
  "es-c1-u11a-fact",
  "structure",
  "De ahí que wymaga subjuntivo nawet wtedy, gdy skutek jest faktem.",
  "Tak działa ten spójnik.",
  true,
);
b.order(
  "es-c1-u11a-order-hence",
  "structure",
  "Ułóż: Mąka jest ciężka, stąd potrzebuję furgonetki.",
  "Przyczyna, spójnik, skutek.",
  ["La harina pesa,", "de ahí que", "necesite", "una furgoneta."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u11a-to-de-ahi",
  "transform",
  "Zamień por eso na de ahí que: Está enfermo, por eso no viene.",
  "Venir w subjuntivo.",
  ["Está enfermo, de ahí que no venga."],
);
b.ta(
  "es-c1-u11a-to-de-ahi-past",
  "transform",
  "Zamień por eso na de ahí que: Nevaba, por eso cerraron el puerto.",
  "Imperfecto de subjuntivo.",
  ["Nevaba, de ahí que cerraran el puerto.", "Nevaba, de ahí que cerrasen el puerto."],
);
b.ta(
  "es-c1-u11a-to-spoken",
  "transform",
  "Powiedz potocznie z así que: Es tarde; por tanto, me voy.",
  "Bez średnika.",
  ["Es tarde, así que me voy."],
);
b.ta(
  "es-c1-u11a-fix-mood",
  "transform",
  "Popraw błąd: Vive lejos, de ahí que siempre llega tarde.",
  "Tryb.",
  ["Vive lejos, de ahí que siempre llegue tarde."],
);
b.ta(
  "es-c1-u11a-join-tanto",
  "transform",
  "Połącz z tanto es así que (średnik przed spójnikiem): Le encanta el mar. Nada en enero.",
  "Indicativo.",
  [
    "Le encanta el mar; tanto es así que nada en enero.",
    "Le encanta el mar, tanto es así que nada en enero.",
  ],
);
b.ta(
  "es-c1-u11a-translate-floor",
  "transform",
  "Powiedz po hiszpańsku do koleżanki: Masz głos. (na zebraniu)",
  "Tener la…",
  ["Tienes la palabra."],
);
// SONAR
b.mc("es-c1-u11a-sound-ahi", "sound", "Gdzie pada akcent w ahí?", "Pokazuje go znak.", [
  "na í",
  "na a",
  "na h",
]);
b.mc(
  "es-c1-u11a-sound-pause",
  "sound",
  "Po którym spójniku robisz wyraźną pauzę?",
  "Przecinek w piśmie.",
  ["Es más, …", "de ahí que …", "tanto es así que …"],
);
b.tf(
  "es-c1-u11a-sound-maxime",
  "sound",
  "W máxime akcent pada na ostatnią sylabę.",
  "Spójrz na znak.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u11a-culture-sunday",
  "culture",
  "List: co stało się, gdy ulica była zamknięta przez trzy godziny?",
  "Los niños, las sillas, una guitarra.",
  [
    "Mieszkańcy wyszli i spędzili czas razem.",
    "Sklepy straciły klientów.",
    "Nikt nie wyszedł z domu.",
  ],
);
b.mc(
  "es-c1-u11a-culture-turn",
  "culture",
  "Ktoś ci przerywa. Co możesz powiedzieć?",
  "Na zebraniu wspólnoty.",
  ["Déjame terminar.", "Aprobado por unanimidad.", "No soy de piedra."],
);
b.tf(
  "es-c1-u11a-culture-register",
  "culture",
  "W rozmowie przy stole de ahí que jest częstsze niż por eso.",
  "Styl pisany.",
  false,
);
// EXPRESAR
b.write(
  "es-c1-u11a-write-letter",
  "express",
  "Napisz list do urzędu miasta z prośbą o jedną zmianę w twojej okolicy. Użyj tanto es así que, de ahí que + subjuntivo, es más i así pues.",
  "Sprawdź: problem → dowód → skutek → wniosek, tryb po de ahí que, uprzejme zakończenie.",
  "Señores del Ayuntamiento: En nuestra plaza no hay ni un solo banco. Muchos vecinos son mayores; tanto es así que la farmacia les presta sillas. De ahí que les pidamos cuatro bancos a la sombra. No sería un gasto inútil; es más, la gente se quedaría más tiempo y los comercios lo notarían. Así pues, les invitamos a visitar la plaza un domingo. Traigan, eso sí, su propia silla. Atentamente, los vecinos",
  ["ciąg argumentów", "tryb", "rejestr"],
  45,
  120,
  9,
);
b.write(
  "es-c1-u11a-write-family",
  "express",
  "Przekonaj rodzinę do psa, kota albo żółwia. Napisz krótką, zabawną mowę w stylu poważnej debaty z co najmniej czterema wyrażeniami z lekcji.",
  "Sprawdź: poważny ton, śmieszna treść, pauzy zaznaczone przecinkami, jasny wniosek.",
  "Querida familia, pido la palabra. Esta casa está demasiado limpia. De hecho, ayer nadie encontró nada debajo del sofá. Necesitamos un perro. Un perro despierta a los niños, saluda a la abuela y se come lo que cocina papá; es más, lo hace sin protestar. Papá trabaja en casa y está solo, de ahí que hable con la nevera. Así pues, propongo que votemos. En todo caso, el perro ya está en la cocina.",
  ["humor", "spójniki", "poprawność"],
  45,
  120,
  9,
);
planImages([
  {
    asset: "c1-u11-assembly.webp",
    prompt:
      "Evening neighbours' meeting inside a small old bakery in Valencia: a friendly baker in her late fifties in a white apron behind the counter, an energetic woman in her late sixties standing and gesturing, a man in his late forties raising his hand reluctantly with a piece of bread in the other, a young blonde woman counting raised hands with a notebook, folding chairs, bread shelves, warm light, lively comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 11A", b.save(), "unit 11 total", renumber(11, C1));
