// Polish for Spanish speakers — C2 unit 11B (Z braku lepszego słowa: translating untranslatable words, verbs with
// do-… się, zmarzluch, kombinować, letter formulas) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-11b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u11-letter-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(11, "pl-es-c2-unit-11-untranslatable", 400, PL);
// PERCIBIR
b.mc("pl-es-c2-u11b-listen-what", "perceive", "Diálogo: ¿qué hacen en la cocina?", "Czytaj!", [
  "Traducir la carta del padre",
  "Escribir una receta",
  "Preparar una maleta",
]);
b.mc(
  "pl-es-c2-u11b-listen-sobremesa",
  "perceive",
  "Diálogo: ¿por qué rechaza Lucía la propuesta de Asia para «sobremesa»?",
  "Jak kara.",
  ["Suena a castigo", "Es demasiado corta", "Es una palabra española"],
);
b.mc(
  "pl-es-c2-u11b-listen-scarf",
  "perceive",
  "Diálogo: ¿qué le falta a «pierwszy raz»?",
  "A gdzie…?",
  ["El orgullo", "La fecha", "El color"],
);
b.mc(
  "pl-es-c2-u11b-listen-word",
  "perceive",
  "Diálogo: ¿quién encuentra la palabra exacta para «friolero»?",
  "Dziecko…",
  ["La abuela", "Asia", "Un diccionario"],
);
b.mc("pl-es-c2-u11b-listen-ps", "perceive", "Diálogo: ¿qué dice la posdata?", "Dopisek.", [
  "Que está deseando comer más pierogi",
  "Que ha perdido la bufanda",
  "Que no volverá",
]);
b.tf(
  "pl-es-c2-u11b-listen-late",
  "perceive",
  "Diálogo: Zofia entiende la «sobremesa» porque la vivió con él.",
  "Do jedenastej.",
  true,
);
// CONECTAR
b.match(
  "pl-es-c2-u11b-match-words",
  "connect",
  "Une cada expresión con su idea.",
  "Sin pasaporte.",
  [
    ["zmarzluch", "siempre tiene frío"],
    ["jakoś to będzie", "optimismo sin plan"],
    ["odpowiednik", "palabra equivalente"],
    ["ściskam mocno", "despedida cariñosa"],
  ],
);
b.mc(
  "pl-es-c2-u11b-kombinujesz",
  "connect",
  "Una madre ve al niño demasiado callado: „Co ty kombinujesz?” ¿Qué pregunta?",
  "Tono.",
  ["Qué está tramando", "Qué está calculando", "Qué quiere cenar"],
);
b.mc("pl-es-c2-u11b-ogarnij", "connect", "Ogarnij pokój! ¿Qué te piden?", "Coloquial.", [
  "Que lo ordenes",
  "Que lo pintes",
  "Que lo alquiles",
]);
b.mc(
  "pl-es-c2-u11b-oddac",
  "connect",
  "Oddać sens. ¿Qué se hace con el sentido?",
  "Dar de nuevo.",
  ["Transmitirlo", "Perderlo", "Discutirlo"],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u11b-doczekac", "structure", "Nie mogę się doczekać ___.", "Régimen.", [
  "wakacji",
  "wakacje",
  "wakacjami",
]);
b.mc(
  "pl-es-c2-u11b-dodzwonic",
  "structure",
  "Wreszcie dodzwoniłam się ___.",
  "Preposición y caso.",
  ["do urzędu", "urząd", "na urzędzie"],
);
b.mc("pl-es-c2-u11b-dogadac", "structure", "Trudno się ___ dogadać.", "Con quién.", [
  "z szefem",
  "do szefa",
  "szefa",
]);
b.mc("pl-es-c2-u11b-doprosic", "structure", "Nie mogę się doprosić ___.", "Pido y pido.", [
  "odpowiedzi",
  "odpowiedź",
  "odpowiedzią",
]);
b.mc(
  "pl-es-c2-u11b-doczekal",
  "structure",
  "Dziadek doczekał się wnuków. ¿Qué significa?",
  "Espera cumplida.",
  ["Vivió para verlos llegar", "Los esperó en vano", "Se cansó de ellos"],
);
b.mc("pl-es-c2-u11b-blizej", "structure", "Najbliżej temu do ___.", "Tras do.", [
  "rosołu",
  "rosół",
  "rosołem",
]);
b.mc(
  "pl-es-c2-u11b-gloss",
  "structure",
  "¿Qué frase explica mejor la palabra en una carta?",
  "Sin asterisco.",
  [
    "Zrobiłem gazpacho, czyli zimną zupę z pomidorów.",
    "Zrobiłem gazpacho (przyp. tłum.: potrawa hiszpańska).",
    "Zrobiłem coś, czego się nie da opisać.",
  ],
);
b.mc("pl-es-c2-u11b-first", "structure", "¿Qué se pregunta primero quien traduce?", "Función.", [
  "Qué hace la palabra en ese lugar",
  "Cuántas letras tiene",
  "De qué siglo es",
]);
b.match(
  "pl-es-c2-u11b-match-exit",
  "structure",
  "Une la traducción con la salida.",
  "Cinco salidas.",
  [
    ["paella", "préstamo"],
    ["ktoś, kto lubi wcześnie wstawać", "descripción"],
    ["«Un abrazo» → „Pozdrawiam serdecznie”", "costumbre del lector"],
    ["«Estrené el piso» → „Mieszkanie pachniało jeszcze farbą”", "cambio de mirada"],
  ],
);
b.gap(
  "pl-es-c2-u11b-gap-tools",
  "structure",
  "Completa: braku, sens.",
  "Dudas de traductora.",
  "To, z ___ lepszego słowa, nostalgia. Nie oddaje to wszystkiego, ale oddaje ___.",
  [["braku"], ["sens"]],
);
b.gap(
  "pl-es-c2-u11b-gap-do",
  "structure",
  "Completa en pasado (kobieta): dodzwonić, doczekać.",
  "Insistencia y resultado.",
  "Dzwoniłam cały dzień i się nie ___. Na odpowiedź też czekałam i się nie ___.",
  [["dodzwoniłam"], ["doczekałam"]],
);
b.tf(
  "pl-es-c2-u11b-one",
  "structure",
  "Una palabra debe traducirse siempre igual dentro del mismo texto.",
  "Según lo que haga.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u11b-to-dodzwonic",
  "transform",
  "Traduce con dodzwonić się: No consigo hablar con Kasia por teléfono.",
  "Nie mogę…",
  ["Nie mogę się dodzwonić do Kasi."],
);
b.ta(
  "pl-es-c2-u11b-to-doczekac",
  "transform",
  "Traduce con doczekać się (wiosna): No veo la hora de que llegue la primavera.",
  "Genitivo.",
  ["Nie mogę się doczekać wiosny."],
);
b.ta(
  "pl-es-c2-u11b-to-dogadac",
  "transform",
  "Traduce con una sola forma verbal y się (nosotros, un grupo mixto): Al final nos entendimos.",
  "Masculino personal.",
  ["Dogadaliśmy się."],
);
b.ta(
  "pl-es-c2-u11b-to-zmarzluch",
  "transform",
  "Dilo con ze mnie y straszny: Zawsze mi zimno.",
  "Una palabra que sí existe.",
  ["Straszny ze mnie zmarzluch."],
);
b.ta(
  "pl-es-c2-u11b-to-bye",
  "transform",
  "Traduce la despedida de una carta cariñosa (primera persona, mocno): Un fuerte abrazo.",
  "Un verbo, no un sustantivo.",
  ["Ściskam mocno.", "Mocno ściskam."],
);
b.ta(
  "pl-es-c2-u11b-fix-case",
  "transform",
  "Corrige: Babcia doczekała się prawnuki.",
  "Plural en genitivo (son niños y niñas).",
  ["Babcia doczekała się prawnuków."],
);
// SONAR
b.mc("pl-es-c2-u11b-sound-zmarzluch", "sound", "¿Cómo se leen r y z en zmarzluch?", "Excepción.", [
  "Por separado",
  "Como ż",
  "Como sz",
]);
b.mc(
  "pl-es-c2-u11b-sound-gloss",
  "sound",
  "¿Cómo se dice la glosa que empieza por czyli?",
  "En carrera.",
  ["Más baja y más rápida", "Más alta y más lenta", "Con risa"],
);
b.tf(
  "pl-es-c2-u11b-sound-short",
  "sound",
  "Una frase corta del original pide una frase corta.",
  "Ritmo.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u11b-culture-faithful",
  "culture",
  "Carta: ¿cuál es, según el padre, la traducción más fiel?",
  "Nie wstaje.",
  ["Quedarse un rato en la mesa en silencio", "La del diccionario", "La que hizo su hija"],
);
b.mc("pl-es-c2-u11b-culture-wife", "culture", "Carta: ¿qué delató al padre?", "Cztery kilo.", [
  "Un botón",
  "El médico",
  "Lucía",
]);
b.tf(
  "pl-es-c2-u11b-culture-jakos",
  "culture",
  "Jakoś to będzie se traduce siempre igual, sea cual sea el tono.",
  "Anima o tiembla.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u11b-write-translate",
  "express",
  "Traduce al polaco sin notas y sin ir palabra por palabra: «Queridos: no hubo manera de llamaros, y mira que insistí. Ayer estrenamos la mesa y la sobremesa duró hasta las siete. El flan de Marta, rico, pero empalagaba un poco. ¡Qué ganas de veros! Un abrazo.»",
  "Comprueba: dodzwonić się, doczekać się, sobremesa sin castigo, despedida polaca.",
  "Kochani! Dzwoniłam i dzwoniłam, ale nie mogłam się do Was dodzwonić. Nasz nowy stół ma już za sobą premierę: zjedliśmy o drugiej, a wstaliśmy o siódmej, bo nikomu się nie chciało. Flan Marty był pyszny, choć po trzeciej łyżce prosiło się o ogórka. Nie mogę się doczekać, kiedy Was zobaczę. Ściskam mocno!",
  ["sentido", "do-… się", "tono"],
  30,
  90,
  8,
);
b.write(
  "pl-es-c2-u11b-write-word",
  "express",
  "Elige una palabra española que te falte en polaco y escribe sobre ella para el boletín de la escuela, en polaco: tres situaciones, tres traducciones distintas y qué se pierde. Usa z braku lepszego słowa y najbliżej temu do.",
  "Comprueba: escenas concretas, nada de definición de diccionario, un buen final.",
  "Po hiszpańsku mamy słowo „aprovechar” i nie umiem bez niego żyć. Kiedy mama mówi, żeby „aprovechar” resztę kurczaka, znaczy to: nie wyrzucaj, zrób z tego zupę. Kiedy świeci słońce, a ja siedzę w domu, znaczy: wyjdź, bo szkoda dnia. A kiedy wchodzę do restauracji i życzę „que aproveche”, to po prostu „smacznego”. Najbliżej temu do „skorzystać”, ale skorzystać można z okazji albo z telefonu. „Aprovechar” to, z braku lepszego słowa, moralność: świat jest pełen resztek i żadnej nie wolno zmarnować.",
  ["situaciones", "salidas", "estilo"],
  55,
  150,
  12,
);
planImages([
  {
    asset: "c2-u11-letter-pl.webp",
    prompt:
      "Kitchen of an old Warsaw flat on a winter evening: an elegant woman of about eighty sits at the table with a hand on her heart and an impatient smile, a young dark-haired woman reads a handwritten letter with a pencil in her hair and searches the air for a word, another young woman raises a finger with an idea, empty plates and tea glasses that nobody has cleared, a knitted scarf in a small photo leaning on the sugar bowl, warm lamp, tender mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 11B", b.save(), "unit 11 total", renumber(11, PL));
