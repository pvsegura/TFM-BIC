// Spanish for Polish speakers — C1 unit 10A (Un robot al que nadie entiende: complex relatives — tres de los
// cuales, long preposition + el cual, motivo por el cual, defining and non-defining commas) exercises.
//   node infrastructure/content-authoring/c1-unit-10a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u10-robot.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(10, "es-c1-unit-10-robot", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u10a-listen-recipe",
  "perceive",
  "Dialog: co zrobił robot, gdy Amparo poprosiła o przepis?",
  "Una canción…",
  ["Puścił smutną piosenkę.", "Podał przepis na inne danie.", "Wyłączył kuchenkę."],
);
b.mc(
  "es-c1-u10a-listen-score",
  "perceive",
  "Dialog: na ile pytań z tysiąca system odpowiedział dobrze?",
  "Acertó…",
  ["Na sześćset", "Na dwieście", "Na dziewięćset"],
);
b.mc(
  "es-c1-u10a-listen-cousin",
  "perceive",
  "Dialog: dlaczego kuzynka Amparo zrezygnowała?",
  "A las seis.",
  [
    "Robot budził ją, żeby pogratulować jej snu.",
    "Robot zepsuł jej telewizor.",
    "Robot kłócił się z nią o politykę.",
  ],
);
b.mc(
  "es-c1-u10a-listen-name",
  "perceive",
  "Dialog: jak robot nazywa Amparo?",
  "Rozpoznawanie twarzy, w teorii.",
  ["Lampą", "Paellą", "Kuzynką"],
);
b.tf(
  "es-c1-u10a-listen-return",
  "perceive",
  "Dialog: Amparo nie może się doczekać, żeby oddać robota.",
  "¿Devolverlo?",
  false,
);
b.mc(
  "es-c1-u10a-listen-why",
  "perceive",
  "Dialog: za co Amparo ceni robota?",
  "Discutir de política.",
  ["Że nie wstaje od stołu podczas kłótni.", "Że świetnie gotuje.", "Że zna wszystkie imiona."],
);
// CONECTAR
b.match(
  "es-c1-u10a-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el informe", "raport"],
    ["la pantalla", "ekran"],
    ["acertar", "odpowiedzieć poprawnie"],
    ["devolver", "oddać"],
  ],
);
b.mc(
  "es-c1-u10a-dato",
  "connect",
  "„Jaka jest data egzaminu?” Co wybierasz?",
  "Fałszywy przyjaciel.",
  ["¿Cuál es la fecha del examen?", "¿Cuál es el dato del examen?", "¿Cuál es la data del examen?"],
);
b.mc(
  "es-c1-u10a-prueba",
  "connect",
  "Abandonó la prueba el primer día. O czym mowa w raporcie?",
  "Kontekst naukowy.",
  ["O rezygnacji z testu", "O zgubieniu dowodu", "O opuszczeniu miasta"],
);
b.tf(
  "es-c1-u10a-acertar",
  "connect",
  "Przeciwieństwem acertar jest fallar.",
  "Trafić i chybić.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-c1-u10a-part",
  "structure",
  "„Kupiłem pięć książek, z których dwie są po polsku.”",
  "Liczba na początku.",
  [
    "Compré cinco libros, dos de los cuales están en polaco.",
    "Compré cinco libros, dos de los que cuales están en polaco.",
    "Compré cinco libros, dos de cuales están en polaco.",
  ],
);
b.mc(
  "es-c1-u10a-gender",
  "structure",
  "Hizo diez preguntas, ninguna de ___ tenía respuesta.",
  "Zgoda z preguntas.",
  ["las cuales", "los cuales", "la cual"],
);
b.mc(
  "es-c1-u10a-contraction",
  "structure",
  "El método gracias ___ curaron a miles de personas fue casual.",
  "Zlewka.",
  ["al cual", "a el cual", "a la cual"],
);
b.mc(
  "es-c1-u10a-long-prep",
  "structure",
  "La ventana a través de ___ se veía el mar era muy pequeña.",
  "Rodzaj żeński.",
  ["la cual", "el cual", "que"],
);
b.mc(
  "es-c1-u10a-cause",
  "structure",
  "Które zdanie znaczy: „Padał śnieg, z tego powodu odwołano lot”?",
  "Formalny skutek.",
  [
    "Nevaba, motivo por el cual cancelaron el vuelo.",
    "Nevaba, motivo para el cual cancelaron el vuelo.",
    "Nevaba, motivo el cual cancelaron el vuelo.",
  ],
);
b.mc(
  "es-c1-u10a-comma",
  "structure",
  "Los alumnos, que estudiaron, aprobaron. Ilu uczniów się uczyło?",
  "Zdanie z przecinkami.",
  ["Wszyscy", "Tylko niektórzy", "Żaden"],
);
b.mc(
  "es-c1-u10a-only-que",
  "structure",
  "Które zdanie jest poprawne?",
  "Bez przecinka i bez przyimka.",
  [
    "El móvil que me regalaste no funciona.",
    "El móvil el cual me regalaste no funciona.",
    "El móvil lo cual me regalaste no funciona.",
  ],
);
b.match(
  "es-c1-u10a-match-antecedent",
  "structure",
  "Połącz początek z zakończeniem.",
  "Rodzaj i liczba.",
  [
    ["Vinieron treinta mujeres,", "la mitad de las cuales eran médicas."],
    ["Probaron dos sistemas,", "ninguno de los cuales funcionó."],
    ["Es una idea", "gracias a la cual ahorramos agua."],
    ["Es un túnel", "a través del cual pasan los trenes."],
  ],
);
b.gap(
  "es-c1-u10a-gap-cual",
  "structure",
  "Uzupełnij: al cual, a la cual, de los cuales.",
  "Znajdź rzeczownik, do którego się odnosi.",
  "Tengo cuatro primos, tres ___ viven fuera. Es una máquina gracias ___ trabajamos menos. Inventó un aparato gracias ___ se hizo rico.",
  [["de los cuales"], ["a la cual"], ["al cual"]],
);
b.gap(
  "es-c1-u10a-gap-le",
  "structure",
  "Uzupełnij zaimkiem: le albo les.",
  "Powtórzony celownik.",
  "Es una vecina a la que ___ cuento todo. Son unos niños a los que ___ encantan los robots.",
  [["le"], ["les"]],
);
b.tf(
  "es-c1-u10a-brother",
  "structure",
  "Zdanie Mi hermana, que vive en Roma, es bióloga sugeruje, że mam tylko jedną siostrę.",
  "Przecinki dodają informację.",
  true,
);
b.order(
  "es-c1-u10a-order-part",
  "structure",
  "Ułóż: Przebadano sto telefonów, z których większość była stara.",
  "Ilość + de los cuales.",
  ["Se analizaron cien móviles,", "la mayoría", "de los cuales", "eran viejos."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u10a-join-part",
  "transform",
  "Połącz z de los cuales: Vinieron diez turistas. Cuatro eran polacos.",
  "Liczba po przecinku.",
  [
    "Vinieron diez turistas, cuatro de los cuales eran polacos.",
    "Vinieron diez turistas, de los cuales cuatro eran polacos.",
  ],
);
b.ta(
  "es-c1-u10a-join-thanks",
  "transform",
  "Połącz z gracias a + cual: Es una beca. Gracias a ella pude estudiar.",
  "Beca, rodzaj żeński.",
  ["Es una beca gracias a la cual pude estudiar."],
);
b.ta(
  "es-c1-u10a-join-reason",
  "transform",
  "Połącz z motivo por el cual: El tren se averió. Llegamos tarde.",
  "Przecinek przed motivo.",
  ["El tren se averió, motivo por el cual llegamos tarde."],
);
b.ta(
  "es-c1-u10a-join-ask",
  "transform",
  "Połącz z al que: Es un robot. Le pedí ayuda.",
  "Le zostaje.",
  ["Es un robot al que le pedí ayuda.", "Es un robot al que pedí ayuda."],
);
b.ta(
  "es-c1-u10a-fix-ellos",
  "transform",
  "Popraw błąd: Hay seis pisos, dos de los cuales de ellos están vacíos.",
  "Dwa razy to samo.",
  ["Hay seis pisos, dos de los cuales están vacíos."],
);
b.ta(
  "es-c1-u10a-to-spoken",
  "transform",
  "Powiedz prościej, dwoma zdaniami połączonymi przez y: Había ocho sillas, tres de las cuales estaban rotas.",
  "Tak mówi się przy stole.",
  ["Había ocho sillas y tres estaban rotas.", "Había ocho sillas, y tres estaban rotas."],
);
// SONAR
b.mc(
  "es-c1-u10a-sound-pause",
  "sound",
  "Los robots, que fallaron, volvieron. Jak to przeczytasz?",
  "Wtrącenie.",
  [
    "Z dwiema pauzami i niższym głosem w środku.",
    "Jednym tchem, bez pauz.",
    "Z jedną pauzą na samym końcu.",
  ],
);
b.mc(
  "es-c1-u10a-sound-cual",
  "sound",
  "Które słowo jest akcentowane w gracias a la cual, poza gracias?",
  "Inaczej niż que.",
  ["cual", "la", "a"],
);
b.tf(
  "es-c1-u10a-sound-por-el",
  "sound",
  "W motivo por el cual r z por łączy się z el w jedną sylabę.",
  "Płynna mowa.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u10a-culture-errors",
  "culture",
  "Raport: skąd brała się większość błędów?",
  "La mayoría de los cuales…",
  ["Z hałasu telewizora", "Z wieku uczestników", "Z braku prądu"],
);
b.mc("es-c1-u10a-culture-note", "culture", "Kim jest uczestniczka numer 14?", "Zobacz podpis.", [
  "To Amparo.",
  "To kuzynka Amparo.",
  "To Ola.",
]);
b.tf(
  "es-c1-u10a-culture-spoken",
  "culture",
  "W codziennej rozmowie Hiszpanie używają el cual równie często jak w raportach.",
  "Styl pisany.",
  false,
);
// EXPRESAR
b.write(
  "es-c1-u10a-write-report",
  "express",
  "Napisz krótki raport z badania, w którym dwadzieścia osób przez tydzień żyło bez telefonu. Użyj ilości + de los / las cuales, gracias al cual albo a la cual i motivo por el cual.",
  "Sprawdź: zgodę rodzaju i liczby, przecinki, bezosobowy styl, jeden zaskakujący wynik.",
  "En el estudio participaron veinte personas, cinco de las cuales abandonaron la prueba el primer día. Las demás recibieron un reloj, gracias al cual pudieron llegar puntuales al trabajo. Durante la semana leyeron más y durmieron una hora más por noche. La mayoría, sin embargo, se perdió al menos una vez en su propia ciudad, motivo por el cual se recomienda repetir el estudio con un mapa. Diez voluntarios no quisieron recuperar el móvil.",
  ["zdania względne", "styl raportu", "zgoda"],
  45,
  120,
  9,
);
b.write(
  "es-c1-u10a-write-robot",
  "express",
  "Wyobraź sobie robota, który z tobą mieszka. Opisz go przyjacielowi: co robi dobrze, co źle i czy byś go oddał. Użyj co najmniej trzech zdań względnych z przyimkiem.",
  "Sprawdź: con el que, al que le…, del que…, styl swobodny, konkretny przykład.",
  "Vivo con Manolo, un robot al que le encanta limpiar cuando duermo. Es el único compañero de piso con el que no discuto por los platos. Eso sí, tiene una manía de la que ya me he quejado: guarda mis zapatos en la nevera. El otro día le pedí un café y me trajo una maceta. ¿Que si lo devolvería? Jamás. Cuando llego triste, pone una canción que no había pedido nadie y siempre acierta.",
  ["zdania względne", "obrazowość", "poprawność"],
  45,
  120,
  9,
);
planImages([
  {
    asset: "c1-u10-robot.webp",
    prompt:
      "A cosy Valencia living room in December: an energetic woman in her late sixties argues cheerfully across a dining table with a small white friendly household robot with a round blank screen, a young blonde woman reads a printed report (text not readable) and laughs, a young man bends down to look at the robot with curiosity, a table lamp next to the older woman, warm light, comic and tender mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 10A", b.save(), "unit 10 total", renumber(10, C1));
