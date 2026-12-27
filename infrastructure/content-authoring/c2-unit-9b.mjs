// Spanish for Polish speakers — C2 unit 9B (El libro que Carlos no leyó: book reviews, no tanto… como…, distar de,
// digno de, a caballo entre, quien + subjunctive, que + subjunctive) exercises.
//   node infrastructure/content-authoring/c2-unit-9b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u9-bookclub.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(9, "es-c2-unit-9-book-review", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u9b-listen-proof",
  "perceive",
  "Dialog: co zdradza, że Carlos nie czytał książki?",
  "Un relojero, un reloj.",
  ["Chwali tempo, choć książka jest bardzo powolna.", "Myli imię bohatera.", "Pyta, ile ma stron."],
);
b.mc("es-c2-u9b-listen-author", "perceive", "Dialog: kim jest A. Llop?", "Primo Eusebio.", [
  "To Amparo",
  "To Nuria",
  "To młoda studentka",
]);
b.mc(
  "es-c2-u9b-listen-end",
  "perceive",
  "Dialog: dlaczego zakończenie jest „nieoczekiwane”?",
  "Se me olvidó.",
  [
    "Ostatni rozdział nie został wydrukowany.",
    "Zegarmistrz okazuje się szpiegiem.",
    "Carlos zgubił ostatnie strony.",
  ],
);
b.mc(
  "es-c2-u9b-listen-good",
  "perceive",
  "Dialog: co Ola uważa za zaletę?",
  "Una colección de tardes.",
  ["Że to raczej zbiór popołudni niż powieść", "Że akcja pędzi", "Że jest dużo plotek"],
);
b.mc("es-c2-u9b-listen-advice", "perceive", "Dialog: co Ola radzi poprawić?", "Con la mitad…", [
  "Skrócić plotki i dodać zakończenie",
  "Usunąć zegarmistrza",
  "Zmienić tytuł",
]);
b.tf(
  "es-c2-u9b-listen-angry",
  "perceive",
  "Dialog: Amparo obraża się na Olę i wychodzi.",
  "Eso es una crítica.",
  false,
);
// CONECTAR
b.match("es-c2-u9b-match-words", "connect", "Połącz słowo z definicją.", "Stół krytyka.", [
  ["desenlace", "rozwiązanie akcji"],
  ["trama", "układ wydarzeń"],
  ["acierto", "trafny wybór"],
  ["prosa", "sposób pisania"],
]);
b.mc(
  "es-c2-u9b-tiron",
  "connect",
  "Me leí el libro de un tirón. Jak czytałem?",
  "Bez odkładania.",
  ["Za jednym razem", "Z trudem", "Od końca"],
);
b.mc(
  "es-c2-u9b-argumento",
  "connect",
  "El argumento de la película es sencillo. O czym mowa?",
  "Fałszywy przyjaciel.",
  ["O fabule", "O dowodzie w sporze", "O kłótni aktorów"],
);
b.mc("es-c2-u9b-sobran", "connect", "Sobran cien páginas. Co myśli krytyk?", "Para do faltar.", [
  "Książka jest za długa.",
  "Zostało mu sto stron.",
  "Brakuje stu stron.",
]);
// ESTRUCTURAR
b.mc("es-c2-u9b-tanto", "structure", "No es tanto un ensayo ___ una confesión.", "Para do tanto.", [
  "como",
  "que",
  "de",
]);
b.mc("es-c2-u9b-dista", "structure", "El resultado dista ___ satisfactorio.", "Odległość.", [
  "de ser",
  "que sea",
  "a ser",
]);
b.mc("es-c2-u9b-digno", "structure", "Fue un gesto digno ___ elogio.", "Stały przyimek.", [
  "de",
  "por",
  "a",
]);
b.mc(
  "es-c2-u9b-quien",
  "structure",
  "Quien ___ emociones fuertes, que no abra este libro.",
  "Ktokolwiek to jest.",
  ["quiera", "quiere", "querrá"],
);
b.mc("es-c2-u9b-que", "structure", "Quien tenga prisa, que ___ otro.", "Życzenie lub nakaz.", [
  "elija",
  "elige",
  "eligiera",
]);
b.mc(
  "es-c2-u9b-lejos",
  "structure",
  "Lejos de ___, el humor hace más triste la escena.",
  "Po przyimku.",
  ["aliviar", "alivie", "aliviando"],
);
b.mc(
  "es-c2-u9b-caballo",
  "structure",
  "Una obra a caballo entre el teatro y la danza. Jaka ona jest?",
  "Dwa światy.",
  ["Łączy dwa gatunki", "Opowiada o koniach", "Jest bardzo szybka"],
);
b.mc("es-c2-u9b-evidence", "structure", "Które zdanie podaje dowód?", "Nie przymiotnik.", [
  "Cierra cada capítulo con una puerta que alguien no abre.",
  "Es una obra maestra absoluta.",
  "Los personajes son increíblemente humanos.",
]);
b.match("es-c2-u9b-match-step", "structure", "Połącz zdanie z częścią recenzji.", "Cztery kroki.", [
  ["Ambientada en Cádiz en 1950, es su tercera novela.", "przedstawienie"],
  ["Una noche, Lola recibe una llave sin puerta.", "fabuła"],
  ["Los diálogos, brevísimos, dicen más que las descripciones.", "ocena"],
  ["Ideal para quien viaje en tren.", "polecenie"],
]);
b.gap(
  "es-c2-u9b-gap-scale",
  "structure",
  "Uzupełnij: dista, tanto, caballo.",
  "Waga aptekarska.",
  "No es ___ un manual como un diario. Está a ___ entre dos géneros y ___ de ser fácil.",
  [["tanto"], ["caballo"], ["dista"]],
);
b.gap(
  "es-c2-u9b-gap-flaw",
  "structure",
  "Uzupełnij: reprochar, huelga.",
  "Wada i oczywistość.",
  "Si algo se le puede ___ es el título. ___ decir que lo recomiendo.",
  [["reprochar"], ["Huelga"]],
);
b.tf(
  "es-c2-u9b-tense",
  "structure",
  "Fabułę w recenzji zwykle opowiada się w czasie teraźniejszym.",
  "Eusebio recibe…",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u9b-to-tanto",
  "transform",
  "Zapisz z No es tanto… como…: Es más un retrato que una novela.",
  "Kolejność się odwraca.",
  ["No es tanto una novela como un retrato."],
);
b.ta(
  "es-c2-u9b-to-dista",
  "transform",
  "Zapisz z distar mucho de: La traducción no es nada fiel.",
  "Bezokolicznik ser.",
  ["La traducción dista mucho de ser fiel."],
);
b.ta(
  "es-c2-u9b-to-quien",
  "transform",
  "Zapisz z Quien…, que… (dwa razy buscar): Si buscas acción, busca en otra parte.",
  "Dwa subjuntivo.",
  ["Quien busque acción, que busque en otra parte."],
);
b.ta(
  "es-c2-u9b-to-lejos",
  "transform",
  "Zacznij od Lejos de: La lentitud no aburre, hipnotiza.",
  "Bezokolicznik i przecinek.",
  ["Lejos de aburrir, la lentitud hipnotiza."],
);
b.ta(
  "es-c2-u9b-to-present",
  "transform",
  "Zapisz tak, jak w recenzji: Eusebio recibió un reloj y lo abrió.",
  "Czas streszczenia.",
  ["Eusebio recibe un reloj y lo abre."],
);
b.ta(
  "es-c2-u9b-fix-digno",
  "transform",
  "Popraw: Es una escena digna a recordar.",
  "Jeden przyimek.",
  ["Es una escena digna de recordar."],
);
// SONAR
b.mc("es-c2-u9b-sound-quote", "sound", "Jak dać usłyszeć cudzysłów?", "Bez słowa „cytuję”.", [
  "Zwolnić i zrobić pauzę przed cytatem i po nim",
  "Podnieść głos do krzyku",
  "Przeczytać cytat dwa razy szybciej",
]);
b.mc(
  "es-c2-u9b-sound-nouns",
  "sound",
  "Na co pada nacisk w No es tanto una novela como un retrato?",
  "To, co porównujesz.",
  ["Na novela i retrato", "Na es i un", "Na tanto i como"],
);
b.tf("es-c2-u9b-sound-h", "sound", "W huelga słychać h jak w polskim „hałas”.", "Nieme.", false);
// CULTURA
b.mc(
  "es-c2-u9b-culture-orange",
  "culture",
  "Recenzja: co mówi porównanie z obieraniem pomarańczy?",
  "Sin romper la piel.",
  [
    "Że autorka pisze cierpliwie i precyzyjnie",
    "Że książka pachnie owocami",
    "Że fabuła się rozpada",
  ],
);
b.mc(
  "es-c2-u9b-culture-reader",
  "culture",
  "Recenzja: komu Ola poleca książkę?",
  "Un tío que arreglaba cosas.",
  [
    "Temu, kto pamięta milczących, zaradnych krewnych",
    "Miłośnikom pościgów",
    "Kolekcjonerom zegarów",
  ],
);
b.tf(
  "es-c2-u9b-culture-friend",
  "culture",
  "Ola ujawniła czytelnikom, że zna autorkę.",
  "Ma klucze.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u9b-write-review",
  "express",
  "Napisz recenzję książki, którą przeczytałeś: przedstawienie, fabuła do połowy, ocena z jednym cytatem lub sceną (cytat własnymi słowami też się liczy), wada i polecenie. Użyj no es tanto… como… oraz quien…, que…",
  "Sprawdź: czas teraźniejszy, brak zakończenia, zero pustych przymiotników.",
  "En un pueblo sin estación, una mujer vende billetes de tren. Con esa mentira amable arranca una novela breve, ambientada en los años sesenta, que no es tanto una historia de amor como una historia de horarios. // Cada viajero compra un destino y cuenta por qué. La taquillera apunta las razones en una libreta y, una mañana, alguien pide un billete de vuelta. Hasta ahí puedo contar. // La autora confía en los silencios: nadie dice nunca «estoy solo», pero todos compran asiento de ventanilla. Si algo se le puede reprochar es un cura que filosofa más de la cuenta. Dista de ser redonda, y no le hace falta. // Quien busque un final feliz, que lleve pañuelos. Quien busque compañía, que suba.",
  ["budowa", "dowód", "polecenie"],
  80,
  200,
  14,
);
b.write(
  "es-c2-u9b-write-author",
  "express",
  "Znajoma dała ci swoją pierwszą powieść i czeka na opinię. Napisz do niej prywatnie: prawda bez okrucieństwa, jedna konkretna zaleta, jedna wada, którą da się poprawić, i pytanie.",
  "Sprawdź: żadnego obra imprescindible, przykład ze strony, ciepły koniec.",
  "Querida Amparo: la he leído dos veces, la segunda con lápiz. La escena del café con sal es la mejor: no explica nada y se entiende todo. Ahí Eusebio respira. En cambio, entre la página 120 y la 160 las vecinas hablan tanto que me olvidé del reloj, y creo que él también. ¿Y si se quedara solo la del tercero, que es la que hace gracia? Falta el último capítulo, pero eso ya lo sabe usted. Dígame una cosa: ¿el reloj existe? Si existe, me gustaría oírlo. Un abrazo de su lectora y vecina, Ola",
  ["szczerość", "konkret", "takt"],
  60,
  160,
  11,
);
planImages([
  {
    asset: "c2-u9-bookclub.webp",
    prompt:
      "Book club in a small old bakery in Valencia in the evening: a man in his late forties stands and praises a novel with a grand gesture, the book in his hand still wrapped in plastic, an energetic woman in her late sixties sits with crossed arms and an amused, dangerous smile, a baker in a white apron hides her face behind her copy, a young blonde woman holds a book full of coloured paper markers, an antique wall clock behind them, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 9B", b.save(), "unit 9 total", renumber(9, C2));
