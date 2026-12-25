// Polish for Spanish speakers — B2 unit 8B (Nie ma tego złego: proverbs and their Spanish equivalents) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-8b.mjs
// No image block until b2-u8-patio-pl.webp (prompt in b2-unit-8b.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(8, "pl-es-b2-unit-8-proverbs", 400, PL);
// PERCIBIR
b.mc("pl-es-b2-u8b-listen-problem", "perceive", "Diálogo: ¿qué le ha pasado a Lucía?", "Kraków.", [
  "Le han cancelado el viaje a Cracovia.",
  "Ha perdido el trabajo.",
  "Ha perdido el tren.",
]);
b.mc(
  "pl-es-b2-u8b-listen-when",
  "perceive",
  "Diálogo: ¿cuándo presentará el proyecto?",
  "Styczeń.",
  ["En enero.", "Mañana.", "Dentro de un año."],
);
b.mc(
  "pl-es-b2-u8b-listen-course",
  "perceive",
  "Diálogo: ¿qué problema tiene el curso que le ofrecen?",
  "Płacą.",
  ["Pagan poco.", "Está muy lejos.", "No conoce el tema."],
);
b.mc(
  "pl-es-b2-u8b-listen-boss",
  "perceive",
  "Diálogo: ¿qué dice Kasia sobre Andrzej?",
  "Zachód słońca.",
  ["Que quizá aún cambie de opinión.", "Que Lucía se queje ya.", "Que no le diga nunca nada."],
);
b.tf(
  "pl-es-b2-u8b-listen-material",
  "perceive",
  "Diálogo: el material del curso es nuevo.",
  "Stare.",
  false,
);
b.tf(
  "pl-es-b2-u8b-listen-grandma",
  "perceive",
  "Diálogo: la abuela de Kasia conocía más refranes.",
  "Babcia.",
  true,
);
// CONECTAR
b.match(
  "pl-es-b2-u8b-match-spanish",
  "connect",
  "Une cada refrán con su equivalente español.",
  "El sentido, no las palabras.",
  [
    ["Lepiej późno niż wcale.", "Más vale tarde que nunca."],
    ["Szewc bez butów chodzi.", "En casa del herrero, cuchillo de palo."],
    ["Co dwie głowy, to nie jedna.", "Cuatro ojos ven más que dos."],
    ["Kto rano wstaje, temu Pan Bóg daje.", "A quien madruga, Dios le ayuda."],
  ],
);
b.mc(
  "pl-es-b2-u8b-consolation",
  "connect",
  "Un amigo no ha conseguido un trabajo y busca uno mejor. ¿Qué dices?",
  "Consuelo.",
  [
    "Nie ma tego złego, co by na dobre nie wyszło.",
    "Szewc bez butów chodzi.",
    "Apetyt rośnie w miarę jedzenia.",
  ],
);
b.mc(
  "pl-es-b2-u8b-gift",
  "connect",
  "Alguien se queja de una bicicleta vieja que le han regalado. ¿Qué refrán?",
  "Regalo.",
  [
    "Darowanemu koniowi w zęby się nie zagląda.",
    "Z kim przestajesz, takim się stajesz.",
    "Nie chwal dnia przed zachodem słońca.",
  ],
);
b.tf(
  "pl-es-b2-u8b-formal",
  "connect",
  "Los refranes encajan bien en un escrito a la administración.",
  "Rejestr.",
  false,
);
// ESTRUCTURAR
b.match("pl-es-b2-u8b-match-halves", "structure", "Une el principio con el final.", "Mitades.", [
  ["Z kim przestajesz,", "takim się stajesz."],
  ["Nie taki diabeł straszny,", "jak go malują."],
  ["Apetyt rośnie", "w miarę jedzenia."],
  ["Lepszy wróbel w garści", "niż gołąb na dachu."],
]);
b.mc("pl-es-b2-u8b-niz", "structure", "Completa: Lepiej późno ___ wcale.", "Comparación.", [
  "niż",
  "jak",
  "od",
]);
b.mc(
  "pl-es-b2-u8b-dative",
  "structure",
  "Completa: ___ koniowi w zęby się nie zagląda.",
  "Dativo.",
  ["Darowanemu", "Darowany", "Darowanego"],
);
b.gap(
  "pl-es-b2-u8b-gap-morning",
  "structure",
  "Completa: wstaje, temu, daje.",
  "Rima.",
  "Kto rano ___, ___ Pan Bóg ___.",
  [["wstaje"], ["temu"], ["daje"]],
);
b.gap(
  "pl-es-b2-u8b-gap-shoemaker",
  "structure",
  "Completa: Szewc, butów, głowy.",
  "Zawody i głowy.",
  "___ bez ___ chodzi. Co dwie ___, to nie jedna.",
  [["Szewc"], ["butów"], ["głowy"]],
);
b.mc(
  "pl-es-b2-u8b-shoes",
  "structure",
  "Un informático tiene el ordenador de casa roto. ¿Qué refrán?",
  "Rzemieślnik.",
  ["Szewc bez butów chodzi.", "Kto rano wstaje, temu Pan Bóg daje.", "Lepiej późno niż wcale."],
);
b.mc(
  "pl-es-b2-u8b-bird",
  "structure",
  "Tienes una oferta segura pero modesta y una promesa vaga de otra mejor. ¿Qué dices?",
  "Seguro.",
  [
    "Lepszy wróbel w garści niż gołąb na dachu.",
    "Nie taki diabeł straszny, jak go malują.",
    "Z kim przestajesz, takim się stajesz.",
  ],
);
b.mc(
  "pl-es-b2-u8b-devil",
  "structure",
  "Un compañero teme un examen que al final es fácil. ¿Qué refrán?",
  "Diabeł.",
  [
    "Nie taki diabeł straszny, jak go malują.",
    "Darowanemu koniowi w zęby się nie zagląda.",
    "Apetyt rośnie w miarę jedzenia.",
  ],
);
b.tf(
  "pl-es-b2-u8b-half",
  "structure",
  "A menudo se dice solo la primera mitad del refrán.",
  "Mitad.",
  true,
);
b.tf(
  "pl-es-b2-u8b-rhyme",
  "structure",
  "En «Kto rano wstaje, temu Pan Bóg daje» hay rima.",
  "Wstaje, daje.",
  true,
);
b.order(
  "pl-es-b2-u8b-order-bird",
  "structure",
  "Ordena el refrán sobre lo seguro y lo incierto.",
  "Ptak.",
  ["Lepszy wróbel", "w garści", "niż gołąb", "na dachu."],
);
b.order(
  "pl-es-b2-u8b-order-day",
  "structure",
  "Ordena el refrán sobre cantar victoria.",
  "Słońce.",
  ["Nie chwal", "dnia przed", "zachodem", "słońca."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u8b-to-proverb-1",
  "transform",
  "Di el refrán polaco: Más vale tarde que nunca.",
  "Lepiej…",
  ["Lepiej późno niż wcale."],
);
b.ta(
  "pl-es-b2-u8b-to-proverb-2",
  "transform",
  "Di el refrán polaco: Cuatro ojos ven más que dos.",
  "Cabezas.",
  ["Co dwie głowy, to nie jedna.", "Co dwie głowy to nie jedna."],
);
b.ta(
  "pl-es-b2-u8b-translate-shoemaker",
  "transform",
  "Di el refrán polaco: En casa del herrero, cuchillo de palo.",
  "Zapatero.",
  ["Szewc bez butów chodzi."],
);
b.ta(
  "pl-es-b2-u8b-translate-horse",
  "transform",
  "Di el refrán polaco: A caballo regalado no le mires el diente.",
  "Koń.",
  ["Darowanemu koniowi w zęby się nie zagląda.", "Darowanemu koniowi w zęby się nie patrzy."],
);
b.ta("pl-es-b2-u8b-fix-error", "transform", "Corrige el error: Lepiej późno jak nigdy.", "Niż.", [
  "Lepiej późno niż wcale.",
]);
b.ta(
  "pl-es-b2-u8b-fix-dative",
  "transform",
  "Corrige el error: Darowany koń w zęby się nie zagląda.",
  "Dativo.",
  ["Darowanemu koniowi w zęby się nie zagląda."],
);
// SONAR
b.mc(
  "pl-es-b2-u8b-sound-pause",
  "sound",
  "¿Dónde haces la pausa en «Kto rano wstaje, temu Pan Bóg daje»?",
  "Coma.",
  ["Después de «wstaje».", "Después de «rano».", "Después de «Pan»."],
);
b.mc("pl-es-b2-u8b-sound-rz", "sound", "¿Qué dos grafías suenan igual?", "Zhurnal.", [
  "ż y rz",
  "z y ź",
  "s y ś",
]);
b.tf(
  "pl-es-b2-u8b-sound-stress",
  "sound",
  "El acento polaco cae normalmente en la penúltima sílaba.",
  "Penúltima.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u8b-culture-grandma",
  "culture",
  "Texto: ¿dónde vivía la abuela de Kasia?",
  "Wieś.",
  ["En un pueblo de Podlasie.", "En el centro de Varsovia.", "En Gdańsk."],
);
b.mc("pl-es-b2-u8b-culture-march", "culture", "¿Qué significa «W marcu jak w garncu»?", "Garnek.", [
  "Que en marzo el tiempo cambia mucho.",
  "Que en marzo hace calor.",
  "Que en marzo se cocina más.",
]);
b.tf(
  "pl-es-b2-u8b-culture-everywhere",
  "culture",
  "Conviene meter un refrán en cada frase para sonar natural.",
  "Umiar.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b2-u8b-write-console",
  "express",
  "Un amigo no ha conseguido el piso que quería. Escríbele en polaco un mensaje de consuelo con dos refranes.",
  "Comprueba: reacción, dos refranes, un consejo, registro coloquial.",
  "Ojej, szkoda tego mieszkania! Ale wiesz, nie ma tego złego, co by na dobre nie wyszło. Na pewno znajdziesz lepsze i tańsze. A jeśli to potrwa miesiąc, trudno: lepiej późno niż wcale. Jeśli chcesz, w sobotę poszukamy razem. Co dwie głowy, to nie jedna! Trzymaj się.",
  ["reacción", "nie ma tego złego", "segundo refrán", "propuesta"],
  30,
  100,
  9,
);
b.write(
  "pl-es-b2-u8b-write-story",
  "express",
  "Escribe en polaco una pequeña historia cuya moraleja sea un refrán.",
  "Comprueba: pasado, un refrán al final con explicación, forma correcta del refrán.",
  "W zeszłym roku zapisałem się na kurs gotowania. Na początku bałem się, że nic nie umiem i że inni będą lepsi. Po dwóch zajęciach okazało się, że wcale nie jest tak trudno, a nauczycielka jest bardzo miła. Teraz gotuję co weekend. Babcia miała rację: nie taki diabeł straszny, jak go malują.",
  ["czas przeszły", "przysłowie na końcu", "wyjaśnienie", "spójniki"],
  40,
  100,
  9,
);
console.log("B2 8B", b.save(), "unit 8 total", renumber(8, PL));
