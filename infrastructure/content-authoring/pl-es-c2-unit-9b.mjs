// Polish for Spanish speakers — C2 unit 9B (To ogrodnik!: book reviews, czyta mi się + adverb, zasługiwać na, godny /
// wart + genitive, daleko do, raczej… niż…, kto…, ten…) exercises.
//   node infrastructure/content-authoring/pl-es-c2-unit-9b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u9-library-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c2", status: "published" };
const b = kit(9, "pl-es-c2-unit-9-book-review", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c2-u9b-listen-note",
  "perceive",
  "Diálogo: ¿qué encontró Lucía en la página doce?",
  "Ołówkiem.",
  ["El supuesto nombre del asesino", "Una mancha de té", "Una dedicatoria de la autora"],
);
b.mc(
  "pl-es-c2-u9b-listen-roses",
  "perceive",
  "Diálogo: ¿por qué le parecía sospechoso el jardinero?",
  "W grudniu!",
  ["Regaba las rosas en pleno invierno", "Llevaba guantes distintos", "Se apellidaba Jaworski"],
);
b.mc(
  "pl-es-c2-u9b-listen-truth",
  "perceive",
  "Diálogo: ¿decía la verdad la nota?",
  "Ktoś nakłamał!",
  ["No, era falsa", "Sí, era verdad", "Lucía aún no lo sabe"],
);
b.mc(
  "pl-es-c2-u9b-listen-why",
  "perceive",
  "Diálogo: ¿cómo justifica Zbyszek su costumbre?",
  "Napięcie.",
  ["Dice que así hay suspense", "Dice que tiene mala memoria", "Dice que fue un accidente"],
);
b.mc(
  "pl-es-c2-u9b-listen-kuba",
  "perceive",
  "Diálogo: ¿por qué protesta Kuba al final?",
  "Jestem na jedenastej!",
  ["Le han descartado a un sospechoso", "No encuentra su libro", "Quería escribir él la reseña"],
);
b.tf(
  "pl-es-c2-u9b-listen-start",
  "perceive",
  "Diálogo: a Lucía el principio de la novela le resultó fácil.",
  "Same nazwiska na -ski.",
  false,
);
// CONECTAR
b.match(
  "pl-es-c2-u9b-match-words",
  "connect",
  "Une cada palabra con su definición.",
  "Półka recenzenta.",
  [
    ["fabuła", "lo que ocurre en la obra"],
    ["zwrot akcji", "cambio inesperado"],
    ["podejrzany", "posible culpable"],
    ["arcydzieło", "obra perfecta en su género"],
  ],
);
b.mc(
  "pl-es-c2-u9b-zarwac",
  "connect",
  "Zarwałam noc przez tę książkę. ¿Qué me pasó?",
  "Un trozo menos.",
  ["No dormí por leerla", "Tuve pesadillas", "Se me rompió"],
);
b.mc(
  "pl-es-c2-u9b-fabula",
  "connect",
  "¿Cómo se llama en polaco una fábula de animales?",
  "Falso amigo.",
  ["bajka", "fabuła", "akcja"],
);
b.mc(
  "pl-es-c2-u9b-zdradzic",
  "connect",
  "Nie zdradź mnie! ¿Qué puede significar, según el contexto?",
  "Dos sentidos.",
  [
    "No me traiciones o no me delates",
    "No me leas o no me escribas",
    "No me compres o no me vendas",
  ],
);
// ESTRUCTURAR
b.mc("pl-es-c2-u9b-dative", "structure", "Świetnie ___ się to czytało.", "El lector.", [
  "nam",
  "nas",
  "my",
]);
b.mc("pl-es-c2-u9b-neuter", "structure", "Źle mi się dzisiaj ___.", "También lo dice una mujer.", [
  "spało",
  "spałam",
  "spała",
]);
b.mc(
  "pl-es-c2-u9b-zaslugiwac",
  "structure",
  "Ten film zasługuje ___.",
  "Preposición y acusativo.",
  ["na nagrodę", "nagrody", "o nagrodę"],
);
b.mc("pl-es-c2-u9b-godny", "structure", "To przykład godny ___.", "Sin preposición.", [
  "naśladowania",
  "naśladowanie",
  "na naśladowanie",
]);
b.mc("pl-es-c2-u9b-wart", "structure", "Ten widok jest wart ___.", "Genitivo.", [
  "wysiłku",
  "wysiłek",
  "wysiłkowi",
]);
b.mc("pl-es-c2-u9b-daleko", "structure", "Daleko mu do ___.", "Tras do.", [
  "ideału",
  "ideał",
  "ideałem",
]);
b.mc("pl-es-c2-u9b-raczej", "structure", "To raczej esej ___ reportaż.", "Contrapeso de raczej.", [
  "niż",
  "jak",
  "ile",
]);
b.mc("pl-es-c2-u9b-evidence", "structure", "¿Qué frase aporta una prueba?", "Nada de adjetivos.", [
  "Każdy rozdział kończy się pukaniem do drzwi.",
  "To absolutne arcydzieło.",
  "Bohaterowie są niesamowicie prawdziwi.",
]);
b.match(
  "pl-es-c2-u9b-match-step",
  "structure",
  "Une la frase con la parte de la reseña.",
  "Cuatro pasos.",
  [
    ["To druga powieść autorki, osadzona w Łodzi.", "presentación"],
    ["Pewnej nocy Lena dostaje klucz bez adresu.", "trama"],
    ["Dialogi są krótkie i mówią więcej niż opisy.", "juicio"],
    ["Polecam każdemu, kto dużo podróżuje.", "recomendación"],
  ],
);
b.gap(
  "pl-es-c2-u9b-gap-cases",
  "structure",
  "Declina: uwaga (dos veces) y arcydzieło.",
  "Cada fórmula, su caso.",
  "Zasługuje na ___, jest godna ___, ale daleko jej do ___.",
  [["uwagę"], ["uwagi"], ["arcydzieła"]],
);
b.gap(
  "pl-es-c2-u9b-gap-flaw",
  "structure",
  "Completa: zarzucić, ten.",
  "Defecto y recomendación.",
  "Jedyne, co można jej ___, to długość. Kto szuka akcji, ___ się znudzi.",
  [["zarzucić"], ["ten"]],
);
b.tf(
  "pl-es-c2-u9b-tense",
  "structure",
  "En una reseña polaca, la trama suele contarse en presente.",
  "Przyjeżdża listonosz…",
  true,
);
// TRANSFORMAR
b.ta(
  "pl-es-c2-u9b-to-dative",
  "transform",
  "Dilo con się y dativo (ja, pasado, dobrze): Leí a gusto.",
  "Neutro.",
  ["Dobrze mi się czytało."],
);
b.ta(
  "pl-es-c2-u9b-to-wart",
  "transform",
  "Dilo con wart: Ta książka zasługuje na uwagę.",
  "Femenino y genitivo.",
  ["Ta książka jest warta uwagi."],
);
b.ta(
  "pl-es-c2-u9b-to-raczej",
  "transform",
  "Dilo con To raczej… niż…: Es más un cuento que una novela. (opowiadanie, powieść)",
  "Dos nominativos.",
  ["To raczej opowiadanie niż powieść."],
);
b.ta(
  "pl-es-c2-u9b-to-ten",
  "transform",
  "Dilo con Kto…, ten…: Jeśli ktoś lubi śnieg, będzie zachwycony.",
  "Dos mitades y una coma.",
  ["Kto lubi śnieg, ten będzie zachwycony."],
);
b.ta(
  "pl-es-c2-u9b-to-present",
  "transform",
  "Cuéntalo como en una reseña: Listonosz przyjechał i zniknął.",
  "Presente e imperfectivo.",
  ["Listonosz przyjeżdża i znika."],
);
b.ta("pl-es-c2-u9b-fix-na", "transform", "Corrige: Autorka zasługuje nagrodę.", "Falta algo.", [
  "Autorka zasługuje na nagrodę.",
]);
// SONAR
b.mc(
  "pl-es-c2-u9b-sound-clitic",
  "sound",
  "En Dobrze mi się czytało, ¿qué palabras no llevan fuerza?",
  "Se pegan.",
  ["mi się", "dobrze", "czytało"],
);
b.mc(
  "pl-es-c2-u9b-sound-tchem",
  "sound",
  "¿Cómo se pronuncia el inicio de tchem?",
  "Un solo aliento.",
  ["t + j, sin vocal en medio", "te-che", "ch española"],
);
b.tf(
  "pl-es-c2-u9b-sound-quote",
  "sound",
  "Una pausa antes y otra después hacen audibles las comillas.",
  "Otra voz.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c2-u9b-culture-fear",
  "culture",
  "Reseña: según Lucía, ¿dónde hay más miedo?",
  "Rękawiczki.",
  ["En lo que nadie dice", "En las persecuciones", "En los apellidos"],
);
b.mc(
  "pl-es-c2-u9b-culture-fridge",
  "culture",
  "Reseña: ¿qué hizo Lucía para no perderse?",
  "Jaworski, Jaworowski…",
  [
    "Una lista de personajes en la nevera",
    "Saltarse los capítulos largos",
    "Leer antes la traducción",
  ],
);
b.tf(
  "pl-es-c2-u9b-culture-night",
  "culture",
  "Que un polaco diga zarwałem przez to noc es una queja sobre el libro.",
  "No hay premio mayor.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-c2-u9b-write-review",
  "express",
  "Reseña en polaco un libro que hayas leído: presentación, trama en presente hasta la mitad, juicio con una prueba, un defecto y recomendación con kto…, ten… Incluye czytało mi się y dos fórmulas con caso (zasługuje na, wart, godny, daleko do).",
  "Comprueba: sin final, sin adjetivos vacíos, casos correctos.",
  "W miasteczku bez dworca pewna kobieta sprzedaje bilety na pociąg. Każdy podróżny kupuje cel i opowiada, dlaczego jedzie. Pewnego ranka ktoś prosi o bilet powrotny. Więcej nie zdradzę. // To raczej książka o czekaniu niż o miłości. Autorka ufa ciszy: nikt nie mówi „jestem sam”, za to wszyscy proszą o miejsce przy oknie. Początek czytało mi się powoli, potem jednym tchem. Jedyne, co można jej zarzucić, to ksiądz, który filozofuje przez cały rozdział. Daleko jej do arcydzieła, ale zasługuje na długi wieczór. // Kto szuka szczęśliwego zakończenia, ten niech weźmie chusteczki.",
  ["estructura", "pruebas", "casos"],
  60,
  170,
  13,
);
b.write(
  "pl-es-c2-u9b-write-zbyszek",
  "express",
  "Escribe en polaco, como bibliotecaria, una nota amable pero firme a pan Zbyszek sobre sus anotaciones a lápiz. Que se ría, que deje de hacerlo y que tenga una alternativa.",
  "Comprueba: Szanowny Panie Zbigniewie, un ejemplo cómico, propuesta concreta.",
  "Szanowny Panie Zbigniewie! Dziękujemy za wieloletnią współpracę przy naszych kryminałach. Niestety, w ostatnim miesiącu ogrodnik zabił również w atlasie grzybów i w podręczniku do matematyki. Czytelnicy zaczynają się bać parków. Uprzejmie prosimy, by odłożył Pan ołówek. W zamian proponujemy Panu własną tablicę przy wejściu: raz w tygodniu może Pan na niej wskazać podejrzanego, a my nagrodzimy każdego, kto udowodni, że nie miał Pan racji. Gumka do ścierania czeka na Pana przy ladzie. Z poważaniem, Biblioteka. PS Na stronie dwunastej tego listu nic nie ma. Sprawdziliśmy.",
  ["tono", "humor", "propuesta"],
  45,
  140,
  11,
);
planImages([
  {
    asset: "c2-u9-library-pl.webp",
    prompt:
      "Small neighbourhood library in Warsaw in winter: a young dark-haired Spanish woman indignantly shows an open crime novel with a pencil note in the margin (not readable), a young woman beside her covers her mouth, a young man blocks his ears with a book under his arm, behind a shelf an elderly man with a moustache guiltily hides a pencil behind his ear while an elegant woman of about eighty points at him, snow outside the window, warm comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 9B", b.save(), "unit 9 total", renumber(9, PL));
