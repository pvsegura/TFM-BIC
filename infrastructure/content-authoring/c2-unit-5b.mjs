// Spanish for Polish speakers — C2 unit 5B (Papá, no digas «bro»: slang of three generations, clipping, -ata, -ear,
// invariable loan adjectives, intensifiers) exercises.
//   node infrastructure/content-authoring/c2-unit-5b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u5-toast.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(5, "es-c2-unit-5-slang", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u5b-listen-crush",
  "perceive",
  "Dialog: jaki błąd popełnia Carlos ze słowem crush?",
  "Algo muy raro.",
  ["Myśli, że to ogólny komplement.", "Źle je wymawia.", "Uważa je za obelgę."],
);
b.mc(
  "es-c2-u5b-listen-literal",
  "perceive",
  "Dialog: co według Oli znaczy literal w ustach młodych?",
  "Nie „dosłownie”.",
  ["Zgodę albo przesadę", "Wierność tekstowi", "Znudzenie"],
);
b.mc(
  "es-c2-u5b-listen-carroza",
  "perceive",
  "Dialog: o kim mówiono carroza w młodości Amparo?",
  "Qué risa.",
  ["O trzydziestolatkach", "O dziewięćdziesięciolatkach", "O bogaczach"],
);
b.mc(
  "es-c2-u5b-listen-complaint",
  "perceive",
  "Dialog: co naprawdę przeszkadza Pablowi?",
  "Como si no lo fueras.",
  ["Że ojciec udaje młodszego", "Że ojciec się starzeje", "Że ojciec gotuje"],
);
b.mc(
  "es-c2-u5b-listen-advice",
  "perceive",
  "Dialog: co Pablo radzi powiedzieć?",
  "Lo de siempre.",
  ["Coś prostego i własnego", "Coś jeszcze nowszego", "Nic"],
);
b.tf(
  "es-c2-u5b-listen-cinderella",
  "perceive",
  "Dialog: Pablo zna stare znaczenie słowa carroza.",
  "Cenicienta.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u5b-match-generations",
  "connect",
  "Połącz słowo młodych z odpowiednikiem dla wszystkich.",
  "Tłumacz pokoleń.",
  [
    ["me renta", "me conviene"],
    ["me da cringe", "me da vergüenza ajena"],
    ["me ghosteó", "desapareció sin explicaciones"],
    ["mi crush", "la persona que me gusta"],
  ],
);
b.mc(
  "es-c2-u5b-carroza-gender",
  "connect",
  "La reina llegó en una carroza. Kim lub czym przyjechała?",
  "Rodzaj żeński.",
  ["Karocą", "Z wapniakiem", "Autobusem"],
);
b.mc(
  "es-c2-u5b-calo",
  "connect",
  "Z jakim źródłem wiąże się słowa molar i chachi?",
  "Na długo przed angielskim.",
  ["Z caló, mową hiszpańskich Romów", "Z angielskim", "Z włoskim"],
);
b.mc("es-c2-u5b-funar", "connect", "Lo han funado en redes. Co go spotkało?", "Słowo z Chile.", [
  "Publiczne napiętnowanie",
  "Wielka popularność",
  "Blokada konta",
]);
// ESTRUCTURAR
b.mc(
  "es-c2-u5b-clip-gender",
  "structure",
  "¿Has visto ___ peli que te dije?",
  "Rodzaj pełnego słowa.",
  ["la", "el", "lo"],
);
b.mc("es-c2-u5b-ata-gender", "structure", "Me he comido ___ de calamares.", "Bocadillo.", [
  "un bocata",
  "una bocata",
  "unas bocata",
]);
b.mc(
  "es-c2-u5b-invariable",
  "structure",
  "Vinieron unas personas súper ___.",
  "Obcy przymiotnik.",
  ["random", "randomas", "randoms"],
);
b.mc(
  "es-c2-u5b-ear",
  "structure",
  "No me ___, que ves mis fotos a las dos de la mañana. (stalkear, tú)",
  "Rozkaz przeczący.",
  ["stalkees", "stalkeas", "stalkea"],
);
b.mc("es-c2-u5b-renta", "structure", "A nosotros no ___ ir en coche.", "Jak gustar.", [
  "nos renta",
  "rentamos",
  "nos rentamos",
]);
b.mc("es-c2-u5b-flipas", "structure", "Tengo un sueño ___.", "Wzmocnienie na końcu.", [
  "que flipas",
  "flipando",
  "de flipas",
]);
b.mc(
  "es-c2-u5b-office",
  "structure",
  "Jak zwrócisz się do rówieśnika w okienku banku?",
  "Nie ta sama paczka.",
  ["Perdona, ¿me puedes ayudar?", "Bro, ayúdame.", "Tronco, una cosa."],
);
b.mc(
  "es-c2-u5b-literal-reply",
  "structure",
  "—Este ascensor es una tumba. —Literal. Co robi rozmówczyni?",
  "Płasko, nisko.",
  ["Przytakuje", "Prostuje porównanie", "Pyta o znaczenie"],
);
b.match("es-c2-u5b-match-clips", "structure", "Połącz skrót z pełną formą.", "Nożyczki w ruchu.", [
  ["el finde", "el fin de semana"],
  ["el bocata", "el bocadillo"],
  ["la depre", "la depresión"],
  ["el cubata", "el cubalibre"],
]);
b.gap(
  "es-c2-u5b-gap-verbs",
  "structure",
  "Wstaw ghostear (él, indefinido), rentar (a mí, teraźniejszy, z zaimkiem).",
  "Regularna odmiana.",
  "Me ___ después de la segunda cita. Mejor: no ___ salir con gente así.",
  [["ghosteó"], ["me renta"]],
);
b.gap(
  "es-c2-u5b-gap-plural",
  "structure",
  "Wstaw liczbę mnogą: finde, peli, situación cringe.",
  "Które słowo się nie zmienia?",
  "Los ___ vemos ___ malas y buscamos situaciones ___.",
  [["findes"], ["pelis"], ["cringe"]],
);
b.tf(
  "es-c2-u5b-mix",
  "structure",
  "Im więcej slangu w jednym zdaniu, tym naturalniej brzmi pięćdziesięciolatek.",
  "Przebranie.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c2-u5b-to-all-1",
  "transform",
  "Przepisz dla wszystkich, z convenir: No me renta.",
  "Jak gustar.",
  ["No me conviene."],
);
b.ta(
  "es-c2-u5b-to-all-2",
  "transform",
  "Przepisz pełnymi słowami: El profe canceló la peli del finde. (nauczyciel)",
  "Trzy skróty.",
  ["El profesor canceló la película del fin de semana."],
);
b.ta(
  "es-c2-u5b-to-young",
  "transform",
  "Powiedz jak Pablo, z cringe: Me da vergüenza ajena.",
  "Jedno słowo zamiast dwóch.",
  ["Me da cringe."],
);
b.ta(
  "es-c2-u5b-to-intense",
  "transform",
  "Wzmocnij na końcu, z que flipas: Hace mucho calor. (un calor)",
  "Rzeczownik z un.",
  ["Hace un calor que flipas."],
);
b.ta("es-c2-u5b-fix-adj", "transform", "Popraw: Fue una noche muy randoma.", "Bez zmian.", [
  "Fue una noche muy random.",
]);
b.ta("es-c2-u5b-fix-verb", "transform", "Popraw: Ayer mi crush me ghostió.", "Czasownik na -ear.", [
  "Ayer mi crush me ghosteó.",
]);
// SONAR
b.mc(
  "es-c2-u5b-sound-bro",
  "sound",
  "Co zwykle robi przeciągnięte Brooo… na początku?",
  "Zanim padnie nowina.",
  ["Prosi o uwagę", "Kończy rozmowę", "Odmawia"],
);
b.mc(
  "es-c2-u5b-sound-accent",
  "sound",
  "Na którą sylabę pada akcent w ghosteó?",
  "Czas przeszły.",
  ["ostatnią", "pierwszą", "środkową"],
);
b.tf(
  "es-c2-u5b-sound-english",
  "sound",
  "Idealna brytyjska wymowa crush w hiszpańskim zdaniu brzmi najbardziej naturalnie.",
  "Pretensja.",
  false,
);
// CULTURA
b.mc(
  "es-c2-u5b-culture-bus",
  "culture",
  "Toast: co oznacza obraz przystanku?",
  "Basta con estar en la parada.",
  [
    "Że wystarczy być obok, gdy syn wraca",
    "Że trzeba gonić za modą",
    "Że Pablo spóźnia się na autobus",
  ],
);
b.mc(
  "es-c2-u5b-culture-polish",
  "culture",
  "Toast: jakie „no” Pablo przywiózł z Krakowa?",
  "Para decir que sí.",
  ["Polskie potwierdzenie", "Zwyczaj odmawiania", "Nazwę lokalu"],
);
b.tf(
  "es-c2-u5b-culture-molar",
  "culture",
  "Molar to słowo wymyślone przez pokolenie Pabla.",
  "Przeżyło kilka pokoleń.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u5b-write-double",
  "express",
  "Opowiedz tę samą nieudaną imprezę dwa razy: w wiadomości do rówieśnika i w liście do osoby w wieku Amparo. Fakty muszą się zgadzać.",
  "Sprawdź: te same fakty, slang tylko w pierwszej wersji, drugi tekst ciepły i zrozumiały.",
  "Tía, la fiesta del finde, un cuadro. Vino gente random, se fue la luz y Hugo se puso a cantar. Me dio un cringe que flipas. Encima mi crush se piró a las diez. No me renta salir más. // Querida Amparo: El sábado estuve en una fiesta que salió regular. Había muchas personas que no conocíamos, nos quedamos a oscuras y a un amigo le dio por cantar, con más valor que oído. Pasé bastante vergüenza. Además, el chico que me gusta se marchó pronto. Creo que el próximo sábado iré a verla a usted. Allí por lo menos hay luz y rosquillas.",
  ["zgodność faktów", "rejestr", "słownictwo"],
  60,
  170,
  11,
);
b.write(
  "es-c2-u5b-write-word",
  "express",
  "Napisz krótki portret jednego słowa ze slangu, hiszpańskiego lub polskiego: kto go używa, co wyraża, czego nie da się nim powiedzieć i czy przetrwa.",
  "Sprawdź: definicja, przykład, własna prognoza z uzasadnieniem.",
  "«Literal» es una palabra pequeña con mucho morro. Nació para decir que algo es exactamente así y hoy sirve para lo contrario: «Estoy muerta, literal». Quien la usa tiene menos de treinta años o un hijo de esa edad. No informa de nada; acompaña, como quien asiente con la cabeza sin levantar la vista del móvil. Tampoco sirve para discutir, porque nadie ha perdido nunca una discusión con un «literal». ¿Durará? Creo que sí, pero cambiará de dueños. Dentro de veinte años la diremos nosotros y nuestros hijos se morirán de vergüenza. Literal.",
  ["definicja", "obserwacja", "styl"],
  50,
  160,
  10,
);
planImages([
  {
    asset: "c2-u5-toast.webp",
    prompt:
      "Birthday evening in a flat in Valencia: a man in his late forties in an apron reads a toast from a crumpled paper with solemn pride, a tall young man of about 21 hides his face in his hands with a smile, several friends in their twenties laugh around a table with two potato omelettes and candles, an elderly lady in her late sixties wipes a tear, a young blonde woman films with a phone, warm light, tender comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 5B", b.save(), "unit 5 total", renumber(5, C2));
