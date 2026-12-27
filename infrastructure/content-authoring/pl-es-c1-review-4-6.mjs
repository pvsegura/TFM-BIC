// Cumulative review of C1 units 4–6 (Polish for Spanish speakers), printed at the end of unit 6 in the
// workbook (phase "review") and available in the app with the unit 6B exercises.
//   node infrastructure/content-authoring/pl-es-c1-review-4-6.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const r = kit(6, "pl-es-c1-unit-6-letters", 9900, PL);
const R = "Repaso 4–6. ";
// Unit 4A: verbal nouns
r.match(
  "pl-es-c1-r46-match-nouns",
  "review",
  `${R}Une cada verbo con su sustantivo verbal.`,
  "-nie / -cie.",
  [
    ["pisać", "pisanie"],
    ["zamknąć", "zamknięcie"],
    ["prosić", "proszenie"],
    ["uczyć się", "uczenie się"],
  ],
);
r.mc(
  "pl-es-c1-r46-aspect",
  "review",
  `${R}«Después de leer el correo, contesté.» ¿Qué eliges?`,
  "Hecho único: perfectivo.",
  [
    "Po przeczytaniu maila odpisałam.",
    "Po czytaniu maila odpisałam.",
    "Po przeczytanie maila odpisałam.",
  ],
);
r.ta(
  "pl-es-c1-r46-object",
  "review",
  `${R}Convierte en sustantivo verbal con su complemento: oglądać filmy.`,
  "Objeto → genitivo.",
  ["oglądanie filmów"],
);
// Unit 4B: academic formulas
r.gap(
  "pl-es-c1-r46-gap-formulas",
  "review",
  `${R}Completa con el caso correcto: badania, brak, analiza.`,
  "Na podstawie y dokonać + genitivo; ze względu na + acusativo.",
  "Na podstawie ___ można stwierdzić, że… Zrezygnowała ze względu na ___ czasu. Dokonano ___ wyników.",
  [["badań", "badania"], ["brak"], ["analizy"]],
);
r.mc(
  "pl-es-c1-r46-celem",
  "review",
  `${R}Elige la frase adecuada para un texto académico.`,
  "Nominativo del sustantivo verbal.",
  [
    "Celem pracy jest opisanie zmian na rynku.",
    "Celem pracy jest opisać zmiany na rynku.",
    "Celem pracy jest opisania zmian na rynku.",
  ],
);
r.order(
  "pl-es-c1-r46-order-lecz",
  "review",
  `${R}Ordena: No se trata de criticar, sino de proponer soluciones.`,
  "Nie chodzi o…, lecz o…",
  ["Nie chodzi", "o krytykowanie,", "lecz o", "proponowanie rozwiązań."],
);
// Unit 5A: conditions without gdyby
r.mc(
  "pl-es-c1-r46-jak",
  "review",
  `${R}«Si llamas mañana, te lo digo.» ¿Qué eliges?`,
  "Futuro en las dos partes.",
  [
    "Jak zadzwonisz jutro, powiem ci.",
    "Jak dzwonisz jutro, powiem ci.",
    "Jak zadzwoniłeś jutro, powiem ci.",
  ],
);
r.ta(
  "pl-es-c1-r46-imperative",
  "review",
  `${R}Reescribe con imperativo + a: Jeśli kupisz dwa bilety, trzeci dostaniesz gratis.`,
  "Imperativo condicional.",
  ["Kup dwa bilety, a trzeci dostaniesz gratis."],
);
r.mc(
  "pl-es-c1-r46-participle",
  "review",
  `${R}¿Qué frase es correcta?`,
  "Mismo sujeto en las dos partes.",
  [
    "Kupując przez internet, oszczędzasz czas.",
    "Kupując przez internet, sklep daje ci zniżkę.",
    "Kupując przez internet, ceny są niższe.",
  ],
);
r.gap(
  "pl-es-c1-r46-gap-razie",
  "review",
  `${R}Completa en genitivo: awaria, pytania.`,
  "W razie + genitivo.",
  "W razie ___ dzwoń do serwisu. W razie ___ pisz do mnie.",
  [["awarii"], ["pytań"]],
);
// Unit 5B: everyday conditions
r.match(
  "pl-es-c1-r46-match-everyday",
  "review",
  `${R}Une cada expresión con su significado.`,
  "Expresiones fijas.",
  [
    ["na wszelki wypadek", "por si acaso"],
    ["w takim razie", "en ese caso"],
    ["byleby", "con tal de que"],
    ["dopóki nie", "mientras no"],
  ],
);
r.ta(
  "pl-es-c1-r46-fix-byleby",
  "review",
  `${R}Corrige el error: Możemy iść wszędzie, byleby jest ciepło.`,
  "Byleby + forma del pasado.",
  ["Możemy iść wszędzie, byleby było ciepło."],
);
r.tf(
  "pl-es-c1-r46-zakladajac",
  "review",
  `${R}Tras zakładając, że va el indicativo: Zakładając, że zdążymy…`,
  "Sin subjuntivo.",
  true,
);
// Unit 6A: verb government
r.match(
  "pl-es-c1-r46-match-case",
  "review",
  `${R}Une cada verbo con el caso que pide.`,
  "Régimen verbal.",
  [
    ["unikać", "genitivo"],
    ["wybaczyć (komuś)", "dativo"],
    ["przejmować się", "instrumental"],
    ["obrazić się na", "acusativo"],
  ],
);
r.mc(
  "pl-es-c1-r46-zalezy",
  "review",
  `${R}«Nos importa este proyecto.» ¿Qué eliges?`,
  "Dativo + na + locativo.",
  ["Zależy nam na tym projekcie.", "Zależymy na tym projekcie.", "Zależy nas na tym projekcie."],
);
r.ta(
  "pl-es-c1-r46-translate-regret",
  "review",
  `${R}Di en polaco: No me arrepiento de esa decisión.`,
  "Żałować + genitivo.",
  ["Nie żałuję tej decyzji."],
);
// Unit 6B: nouns and adjectives
r.gap(
  "pl-es-c1-r46-gap-prep",
  "review",
  `${R}Completa con la preposición.`,
  "Sustantivos y adjetivos con régimen.",
  "Mam zaufanie ___ lekarza. Czuję strach ___ egzaminem. Jest zakochany ___ Ani. Jestem dumna ___ córki.",
  [["do"], ["przed"], ["w"], ["z"]],
);
r.mc(
  "pl-es-c1-r46-jealous",
  "review",
  `${R}«Kuba tiene celos de Tomek.» ¿Qué eliges?`,
  "Celos, no envidia.",
  [
    "Kuba jest zazdrosny o Tomka.",
    "Kuba zazdrości Tomkowi roweru.",
    "Kuba jest zazdrosny z Tomka.",
  ],
);
r.ta(
  "pl-es-c1-r46-translate-thanks",
  "review",
  `${R}Di en polaco (mujer): Te estoy agradecida por la carta.`,
  "Wdzięczny komuś za coś.",
  ["Jestem ci wdzięczna za list.", "Jestem ci wdzięczna za ten list."],
);
// Integrated
r.write(
  "pl-es-c1-r46-write",
  "review",
  `${R}Tu ciudad quiere cerrar la biblioteca del barrio. Escribe en polaco una carta a la redacción de un periódico: presenta el problema, pon condiciones y expresa lo que sienten los vecinos.`,
  "Comprueba: dos sustantivos verbales, una preposición formal (w celu, w wyniku, ze względu na), dos condiciones sin gdyby, dos verbos o adjetivos de emoción con su régimen.",
  "Szanowna Redakcjo! Zamknięcie biblioteki przy ulicy Lipowej zaplanowano na wrzesień ze względu na brak pieniędzy. Mieszkańcy są źli na urzędników, ponieważ nikt ich nie zapytał o zdanie. Zależy nam na tym miejscu: dzieci odrabiają tu lekcje, a starsi czytają gazety. Zgodzimy się na krótsze godziny otwarcia, byleby biblioteka została na naszym osiedlu. W razie potrzeby pomożemy w remoncie. Wystarczy, że miasto zacznie z nami rozmawiać. W przeciwnym razie stracimy coś więcej niż książki. Z poważaniem, Lucía García",
  ["sustantivos verbales", "condiciones sin gdyby", "régimen"],
  60,
  140,
  10,
);
console.log("C1 review 4-6 saved", r.save(), "unit 6 total", renumber(6, PL));
