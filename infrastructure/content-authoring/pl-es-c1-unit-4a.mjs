// Polish for Spanish speakers — C1 unit 4A (Uczenie się języka: verbal nouns in -nie / -cie — formation from the
// participle, aspect (rozumienie / zrozumienie), keeping się, object in genitive, prepositions, nie- written together)
// exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-4a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u4-tutor-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const a = kit(4, "pl-es-c1-unit-4-verbal-nouns", 0, PL);
// PERCIBIR
a.mc(
  "pl-es-c1-u4a-listen-topic",
  "perceive",
  "Diálogo: ¿de qué trata la redacción de Lucía?",
  "Hiszpanie i polski.",
  [
    "De por qué los españoles aprenden polaco.",
    "De la historia de la Universidad de Varsovia.",
    "De la gramática del español.",
  ],
);
a.mc(
  "pl-es-c1-u4a-listen-problem",
  "perceive",
  "Diálogo: ¿qué problema tiene el texto?",
  "Za potoczny.",
  [
    "El estilo es demasiado coloquial.",
    "Tiene muchas faltas de ortografía.",
    "Es demasiado corto.",
  ],
);
a.mc(
  "pl-es-c1-u4a-listen-aspect",
  "perceive",
  "Diálogo: ¿qué diferencia hay entre rozumienie y zrozumienie?",
  "Proces i efekt.",
  [
    "Rozumienie es el proceso y zrozumienie, el resultado.",
    "Rozumienie es formal y zrozumienie, coloquial.",
    "No hay ninguna diferencia.",
  ],
);
a.tf(
  "pl-es-c1-u4a-listen-abuse",
  "perceive",
  "Diálogo: la profesora recomienda usar sustantivos verbales en todas las frases.",
  "Proszę nie przesadzać.",
  false,
);
a.mc(
  "pl-es-c1-u4a-listen-sign",
  "perceive",
  "Diálogo: ¿con qué compara Lucía el estilo excesivamente nominal?",
  "Zakaz…",
  [
    "Con el cartel «Zakaz palenia i parkowania».",
    "Con una canción infantil.",
    "Con un mensaje de móvil.",
  ],
);
a.mc(
  "pl-es-c1-u4a-listen-title",
  "perceive",
  "Diálogo: ¿qué título propone la profesora?",
  "Motywacje…",
  [
    "Motywacje Hiszpanów do uczenia się języka polskiego",
    "Dlaczego Hiszpanie uczą się polskiego?",
    "Polski jest trudny",
  ],
);
// CONECTAR
a.match(
  "pl-es-c1-u4a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["wypracowanie", "redacción"],
    ["cierpliwość", "paciencia"],
    ["końcówka", "terminación"],
    ["wnioski", "conclusiones"],
  ],
);
a.mc("pl-es-c1-u4a-wymagac", "connect", "Elige la frase correcta.", "Wymagać + genitivo.", [
  "To wymaga czasu.",
  "To wymaga czas.",
  "To wymaga czasem.",
]);
a.mc("pl-es-c1-u4a-utrudniac", "connect", "¿Qué significa Hałas utrudnia naukę?", "Utrudniać.", [
  "El ruido dificulta el estudio.",
  "El ruido facilita el estudio.",
  "El ruido es parte del estudio.",
]);
a.tf(
  "pl-es-c1-u4a-wypracowanie",
  "connect",
  "Wypracowanie es también un sustantivo verbal, formado de wypracować.",
  "-nie.",
  true,
);
// ESTRUCTURAR
a.match(
  "pl-es-c1-u4a-match-forms",
  "structure",
  "Une cada verbo con su sustantivo verbal.",
  "-nie / -cie.",
  [
    ["czytać", "czytanie"],
    ["zamknąć", "zamknięcie"],
    ["prosić", "proszenie"],
    ["płacić", "płacenie"],
  ],
);
a.mc(
  "pl-es-c1-u4a-sie",
  "structure",
  "«Aprender idiomas es divertido.» ¿Qué eliges?",
  "Się se queda.",
  [
    "Uczenie się języków jest przyjemne.",
    "Uczenie języków jest przyjemne.",
    "Uczyć języków jest przyjemne.",
  ],
);
a.mc("pl-es-c1-u4a-uczenie", "structure", "¿Qué significa uczenie dzieci?", "Sin się.", [
  "La enseñanza a niños.",
  "El aprendizaje de los niños.",
  "Los niños que estudian.",
]);
a.mc(
  "pl-es-c1-u4a-aspect",
  "structure",
  "«Después de leer la carta, la llamé.» ¿Qué eliges?",
  "Hecho único terminado.",
  [
    "Po przeczytaniu listu zadzwoniłam do niej.",
    "Po czytaniu listu zadzwoniłam do niej.",
    "Po przeczytać list zadzwoniłam do niej.",
  ],
);
a.mc("pl-es-c1-u4a-genitive", "structure", "Czytać książki → ¿qué eliges?", "Objeto → genitivo.", [
  "czytanie książek",
  "czytanie książkach",
  "czytanie książkami",
]);
a.mc("pl-es-c1-u4a-nie", "structure", "¿Cómo se escribe «el no fumar»?", "Nie- junto.", [
  "niepalenie",
  "nie palenie",
  "nie-palenie",
]);
a.mc(
  "pl-es-c1-u4a-przed",
  "structure",
  "«Antes de dormir leo un poco.» ¿Qué eliges?",
  "Przed + instrumental.",
  ["Przed spaniem trochę czytam.", "Przed spać trochę czytam.", "Przed spania trochę czytam."],
);
a.tf(
  "pl-es-c1-u4a-zakaz",
  "structure",
  "Zakaz nie palenia significa «prohibido fumar».",
  "Sin doble negación.",
  false,
);
a.gap(
  "pl-es-c1-u4a-gap-forms",
  "structure",
  "Completa con sustantivos verbales de: pisać, pytać, zamknąć.",
  "Pisanie, pytanie, zamknięcie.",
  "Mam dużo do ___. Wszedł bez ___. Po ___ biura poszliśmy na kawę.",
  [["pisania"], ["pytania"], ["zamknięciu"]],
);
a.gap(
  "pl-es-c1-u4a-gap-aspect",
  "structure",
  "Completa: rozumienie o zrozumienie.",
  "Proceso o resultado.",
  "Ćwiczymy ___ ze słuchu na każdych zajęciach. Po jednym przeczytaniu ___ tekstu było niemożliwe.",
  [["rozumienie"], ["zrozumienie"]],
);
a.order(
  "pl-es-c1-u4a-order-thesis",
  "structure",
  "Ordena: El aprendizaje del polaco requiere paciencia.",
  "Uczenie się + genitivo.",
  ["Uczenie się", "języka polskiego", "wymaga", "cierpliwości."],
);
a.order(
  "pl-es-c1-u4a-order-hinders",
  "structure",
  "Ordena: La flexión de las palabras dificulta su comprensión.",
  "Utrudniać + acusativo.",
  ["Odmiana wyrazów", "utrudnia", "ich zrozumienie."],
);
// TRANSFORMAR
a.ta(
  "pl-es-c1-u4a-nominalize-1",
  "transform",
  "Convierte en sustantivo verbal con su complemento: czytać gazety.",
  "Objeto → genitivo.",
  ["czytanie gazet"],
);
a.ta(
  "pl-es-c1-u4a-nominalize-2",
  "transform",
  "Reescribe en estilo académico: Kiedy ktoś uczy się języka, musi dużo czytać.",
  "Uczenie się… wymaga…",
  [
    "Uczenie się języka wymaga dużo czytania.",
    "Uczenie się języka wymaga czytania.",
    "Uczenie się języka wymaga wiele czytania.",
  ],
);
a.ta(
  "pl-es-c1-u4a-nominalize-3",
  "transform",
  "Reescribe con un sustantivo verbal: Gdy zamknięto fabrykę, wielu ludzi straciło pracę.",
  "Po + locativo.",
  [
    "Po zamknięciu fabryki wielu ludzi straciło pracę.",
    "Po zamknięciu fabryki wiele osób straciło pracę.",
    "Zamknięcie fabryki spowodowało, że wielu ludzi straciło pracę.",
  ],
);
a.ta(
  "pl-es-c1-u4a-fix-sie",
  "transform",
  "Corrige el error (queremos decir «aprender»): Uczenie polskiego jest trudne, ale ciekawe.",
  "Się.",
  [
    "Uczenie się polskiego jest trudne, ale ciekawe.",
    "Uczenie się języka polskiego jest trudne, ale ciekawe.",
  ],
);
a.ta(
  "pl-es-c1-u4a-translate-sign",
  "transform",
  "Di en polaco como en un cartel: Prohibido aparcar.",
  "Zakaz + genitivo.",
  ["Zakaz parkowania"],
);
a.ta(
  "pl-es-c1-u4a-translate-todo",
  "transform",
  "Di en polaco: Tengo mucho que leer antes del examen.",
  "Do + genitivo.",
  ["Mam dużo do czytania przed egzaminem.", "Przed egzaminem mam dużo do czytania."],
);
// SONAR
a.mc("pl-es-c1-u4a-sound-czytanie", "sound", "¿Dónde va el acento en czytanie?", "Penúltima.", [
  "czy-TA-nie",
  "CZY-ta-nie",
  "czy-ta-NIE",
]);
a.mc("pl-es-c1-u4a-sound-rozumienie", "sound", "¿Dónde va el acento en rozumienie?", "Penúltima.", [
  "ro-zu-MIE-nie",
  "ro-ZU-mie-nie",
  "RO-zu-mie-nie",
]);
a.tf(
  "pl-es-c1-u4a-sound-sie",
  "sound",
  "En uczenie się, się va sin fuerza y el acento sigue en u-CZE-nie.",
  "Się átono.",
  true,
);
// CULTURA
a.mc(
  "pl-es-c1-u4a-culture-oldest",
  "culture",
  "Texto: ¿cuál es la universidad más antigua de Polonia?",
  "1364.",
  [
    "La Universidad Jagellónica de Cracovia.",
    "La Universidad de Varsovia.",
    "La Universidad de Gdańsk.",
  ],
);
a.mc(
  "pl-es-c1-u4a-culture-grades",
  "culture",
  "Texto: ¿qué significa un 2 en la universidad polaca?",
  "Skala 2–5.",
  ["Suspenso.", "Aprobado justo.", "Notable."],
);
a.tf(
  "pl-es-c1-u4a-culture-licencjat",
  "culture",
  "Texto: el licencjat se obtiene normalmente después de tres años de estudios.",
  "Pierwszy stopień.",
  true,
);
// EXPRESAR
a.write(
  "pl-es-c1-u4a-write-abstract",
  "express",
  "Escribe en polaco un breve resumen académico sobre una ventaja o dificultad de aprender idiomas. Usa al menos seis sustantivos verbales y un título nominal.",
  "Comprueba: -nie / -cie bien formados, się conservado, objeto en genitivo, aspecto adecuado (proceso / resultado), preposiciones (do, po, przed, bez), al menos un verbo conjugado por frase.",
  "Tytuł: Rola czytania w uczeniu się języków obcych. Celem pracy jest pokazanie, jak czytanie wpływa na uczenie się języka. Regularne czytanie tekstów ułatwia zapamiętywanie słownictwa i rozumienie gramatyki w kontekście. Po przeczytaniu krótkiego artykułu uczniowie lepiej radzą sobie z pisaniem. Natomiast tłumaczenie każdego słowa utrudnia zrozumienie całości. We wnioskach proponuję łączenie czytania z mówieniem.",
  ["seis sustantivos verbales", "título nominal", "estilo académico"],
  45,
  110,
  9,
);
a.write(
  "pl-es-c1-u4a-write-rewrite",
  "express",
  "Reescribe en estilo académico este texto coloquial: «Coraz więcej ludzi pracuje z domu. Dzięki temu nie muszą dojeżdżać, ale często czują się samotni i trudno im oddzielić pracę od życia prywatnego».",
  "Comprueba: praca zdalna / pracowanie, dojeżdżanie, oddzielenie, poczucie samotności, utrudniać / ułatwiać, se mantiene el contenido.",
  "Rosnąca popularność pracy z domu eliminuje konieczność codziennego dojeżdżania do biura. Jednocześnie brak kontaktu z innymi często prowadzi do poczucia samotności, a oddzielenie pracy od życia prywatnego staje się coraz trudniejsze.",
  ["estilo nominal", "contenido mantenido", "legibilidad"],
  25,
  80,
  9,
);
planImages([
  {
    asset: "c1-u4-tutor-pl.webp",
    prompt:
      "A classroom at the University of Warsaw in winter: a Polish woman teacher in her fifties with short grey hair and glasses sits next to a young dark-haired Spanish woman, pointing at a handwritten essay full of red corrections (text not readable), an old wooden desk, a tall window with snowy trees and a historic university building outside, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 4A", a.save(), "unit 4 total", renumber(4, PL));
