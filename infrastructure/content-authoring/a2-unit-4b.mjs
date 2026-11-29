// Spanish for Polish speakers — A2 unit 4B (Antes y ahora) exercises.
//   node infrastructure/content-authoring/a2-unit-4b.mjs
// Images are supplied by the owner (no paid API): the prompt below only goes to content/images/plan.json.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(4, "es-a2-unit-4-then-now", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u4b-listen-river",
  "perceive",
  "Dialog: co było kiedyś w miejscu parku?",
  "Aquí antes había un río… esto era un cauce seco, lleno de piedras.",
  ["Rzeka, a potem suche koryto.", "Fabryka.", "Plac targowy."],
);
b.mc(
  "es-a2-u4b-listen-flood",
  "perceive",
  "Dialog: dlaczego rzekę skierowano gdzie indziej?",
  "Después de la gran riada de 1957, lo desviaron al sur de la ciudad.",
  ["Z powodu wielkiej powodzi w 1957 roku.", "Bo budowano metro.", "Bo rzeka wyschła."],
);
b.tf(
  "es-a2-u4b-listen-ola-runs",
  "perceive",
  "Dialog: Ola biega w parku dwa razy w tygodniu.",
  "Yo corro aquí dos veces por semana.",
  true,
);
b.mc(
  "es-a2-u4b-listen-cars",
  "perceive",
  "Dialog: jak ludzie poruszali się po mieście dawniej?",
  "Antes casi nadie tenía coche: íbamos a todas partes andando o en autobús.",
  ["Pieszo albo autobusem.", "Samochodem.", "Metrem."],
);
b.mc(
  "es-a2-u4b-listen-carmen-now",
  "perceive",
  "Dialog: co Carmen robi teraz?",
  "Ya no trabajo: estoy jubilada y voy a clases de baile.",
  [
    "Jest na emeryturze i chodzi na lekcje tańca.",
    "Nadal pracuje w sklepie.",
    "Codziennie biega w parku.",
  ],
);
b.tf(
  "es-a2-u4b-listen-same",
  "perceive",
  "Dialog: Carmen przeprowadziła się do innej dzielnicy.",
  "Sigo viviendo en el mismo barrio.",
  false,
);
b.mc(
  "es-a2-u4b-listen-poland",
  "perceive",
  "Dialog: co zmieniło się w Polsce według Oli?",
  "Cuando yo era pequeña, las tiendas abrían los domingos. Ahora casi todos los domingos están cerradas.",
  ["Sklepy w niedziele są teraz zamknięte.", "Nie ma już zimy.", "Wszyscy jeżdżą na rowerze."],
);
// CONECTAR
b.match(
  "es-a2-u4b-match-city",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "El barrio = dzielnica; el carril bici = ścieżka rowerowa.",
  [
    ["el barrio", "dzielnica"],
    ["el carril bici", "ścieżka rowerowa"],
    ["el centro comercial", "centrum handlowe"],
    ["desaparecer", "zniknąć"],
    ["el tráfico", "ruch uliczny"],
  ],
);
b.match(
  "es-a2-u4b-match-time",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słowa do porównywania przeszłości i teraźniejszości.",
  [
    ["antes", "kiedyś"],
    ["hoy en día", "obecnie"],
    ["en aquella época", "w tamtych czasach"],
    ["ya no", "już nie"],
  ],
);
b.mc(
  "es-a2-u4b-mc-echar",
  "connect",
  "Co znaczy Echo de menos a mi familia?",
  "Echar de menos = tęsknić za kimś lub czymś.",
  ["Tęsknię za rodziną.", "Widuję rodzinę rzadziej.", "Mam mniejszą rodzinę."],
);
b.mc("es-a2-u4b-mc-riada", "connect", "Co to jest la riada?", "Powódź — od río (rzeka).", [
  "Powódź.",
  "Suche koryto.",
  "Most.",
]);
b.ta(
  "es-a2-u4b-ta-word-miss",
  "connect",
  "Napisz po hiszpańsku (bezokolicznik): tęsknić za.",
  "Echar de menos.",
  ["echar de menos"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u4b-gap-antes-ahora",
  "structure",
  "Uzupełnij: antes + imperfecto, ahora + czas teraźniejszy.",
  "Antes había / vivía; ahora hay / vivo.",
  "Antes aquí ___ (haber) un río; ahora ___ (haber) un parque. Antes ___ (yo, vivir) en Poznań; ahora ___ (yo, vivir) en Valencia.",
  [["había"], ["hay"], ["vivía"], ["vivo"]],
);
b.mc(
  "es-a2-u4b-mc-antes",
  "structure",
  "Które zdanie jest poprawne?",
  "Antes → imperfecto: trabajaba.",
  [
    "Antes trabajaba diez horas al día.",
    "Antes trabajo diez horas al día.",
    "Antes he trabajado diez horas al día.",
  ],
);
b.mc(
  "es-a2-u4b-mc-ya-no",
  "structure",
  "Rzuciłeś palenie. Co mówisz?",
  "Ya no = już nie (coś się skończyło).",
  ["Ya no fumo.", "Todavía no fumo.", "No fumo todavía."],
);
b.gap(
  "es-a2-u4b-gap-ya-todavia",
  "structure",
  "Uzupełnij ya no albo todavía.",
  "Ya no = już nie; todavía = wciąż.",
  "Carmen ___ ___ trabaja, pero ___ compra en el mismo mercado.",
  [["ya"], ["no"], ["todavía", "aún"]],
);
b.match(
  "es-a2-u4b-match-gerund",
  "structure",
  "Połącz bezokolicznik z gerundio.",
  "-ar → -ando; -er / -ir → -iendo; leer → leyendo.",
  [
    ["trabajar", "trabajando"],
    ["vivir", "viviendo"],
    ["comer", "comiendo"],
    ["leer", "leyendo"],
  ],
);
b.gap(
  "es-a2-u4b-gap-seguir",
  "structure",
  "Uzupełnij seguir + gerundio.",
  "Seguir: sigo, sigues, sigue… + gerundio.",
  "Yo ___ ___ (vivir) en el mismo barrio y mi abuelo ___ ___ (tomar) el café en el mismo bar.",
  [["sigo"], ["viviendo"], ["sigue"], ["tomando"]],
);
b.mc(
  "es-a2-u4b-mc-seguir",
  "structure",
  "Które zdanie jest poprawne?",
  "Seguir + gerundio, bez przyimka.",
  ["Sigo estudiando español.", "Sigo estudiar español.", "Sigo a estudiar español."],
);
b.gap(
  "es-a2-u4b-gap-three-tenses",
  "structure",
  "Uzupełnij historię zmiany trzema czasami.",
  "Nawyk → imperfecto; moment zmiany → indefinido; teraz → teraźniejszy.",
  "Antes ___ (yo, fumar) mucho. En 2010 ___ (yo, dejar) de fumar. Ahora ___ (yo, correr) todos los días.",
  [["fumaba"], ["dejé"], ["corro"]],
);
b.order(
  "es-a2-u4b-order-before",
  "structure",
  "Ułóż: Kiedyś prawie nikt nie miał samochodu.",
  "Antes + casi nadie + tenía + coche.",
  ["Antes", "casi nadie", "tenía", "coche."],
);
b.order(
  "es-a2-u4b-order-still",
  "structure",
  "Ułóż: Nadal mieszkam w tej samej dzielnicy.",
  "Sigo + viviendo + en el mismo barrio.",
  ["Sigo", "viviendo", "en el mismo", "barrio."],
);
// SONAR
b.mc(
  "es-a2-u4b-sound-viviendo",
  "sound",
  "Ile sylab ma viviendo?",
  "Trzy: vi-vien-do (ie w jednej sylabie).",
  ["Trzy.", "Cztery.", "Dwie."],
);
b.mc("es-a2-u4b-sound-siguiendo", "sound", "Jak brzmi siguiendo?", "U jest nieme: [siGIENdo].", [
  "[siGIENdo]",
  "[siGUIENdo] z wyraźnym u",
  "[siJENdo]",
]);
b.tf(
  "es-a2-u4b-sound-leyendo",
  "sound",
  "Gerundio od leer pisze się leiendo.",
  "Nie: i między samogłoskami zmienia się w y — leyendo.",
  false,
);
// CULTURA
b.mc(
  "es-a2-u4b-culture-turia",
  "culture",
  "Kultura: kiedy otwarto Jardín del Turia?",
  "W 1986 roku, w dawnym korycie rzeki.",
  ["W 1986 roku.", "W 1957 roku.", "W 2002 roku."],
);
b.mc(
  "es-a2-u4b-culture-euro",
  "culture",
  "Kultura: kiedy w Hiszpanii pesetę zastąpiło euro?",
  "Euro zastąpiło pesetę w 2002 roku.",
  ["W 2002 roku.", "W 1986 roku.", "W 1992 roku."],
);
b.tf(
  "es-a2-u4b-culture-madrid",
  "culture",
  "Kultura: w Madrycie sklepy mogą być otwarte także w niedziele.",
  "Tak, od 2012 roku godziny otwarcia są tam wolne.",
  true,
);
b.mc(
  "es-a2-u4b-reading-phone",
  "culture",
  "Lectura: jak Paco dzwonił, kiedy był dzieckiem?",
  "Para llamar, íbamos al bar de la plaza.",
  ["Chodził do baru na placu.", "Z domu, z telefonu stacjonarnego.", "Z budki na dworcu."],
);
b.tf(
  "es-a2-u4b-reading-shop",
  "culture",
  "Lectura: sklepik na rogu nadal istnieje.",
  "Ahora la tienda ya no existe: en su lugar hay un supermercado.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u4b-translate-before",
  "transform",
  "Napisz po hiszpańsku: Kiedyś mieszkałam w Krakowie, teraz mieszkam w Madrycie.",
  "Antes vivía en Cracovia, ahora vivo en Madrid.",
  [
    "Antes vivía en Cracovia, ahora vivo en Madrid.",
    "Antes vivía en Cracovia y ahora vivo en Madrid.",
  ],
);
b.ta(
  "es-a2-u4b-translate-no-longer",
  "transform",
  "Napisz po hiszpańsku: Już nie palę.",
  "Ya no fumo.",
  ["Ya no fumo."],
);
b.ta(
  "es-a2-u4b-translate-still",
  "transform",
  "Napisz po hiszpańsku (seguir): Nadal pracuję w tej samej firmie.",
  "Sigo trabajando en la misma empresa.",
  ["Sigo trabajando en la misma empresa."],
);
b.ta(
  "es-a2-u4b-translate-there-was",
  "transform",
  "Napisz po hiszpańsku: Kiedyś była tu rzeka.",
  "Antes aquí había un río.",
  ["Antes aquí había un río.", "Antes había un río aquí."],
);
b.ta(
  "es-a2-u4b-translate-miss",
  "transform",
  "Napisz po hiszpańsku: Tęsknię za moją rodziną.",
  "Echo de menos a mi familia.",
  ["Echo de menos a mi familia."],
);
// EXPRESAR
b.write(
  "es-a2-u4b-write-city",
  "express",
  "Opisz, jak zmieniło się twoje miasto lub twoja dzielnica: co było kiedyś, co jest teraz, co zniknęło i co zostało.",
  "Sprawdź: antes había / era…, ahora hay / es…, ya no…, todavía… / sigue + gerundio, hoy en día…",
  "Cuando era pequeño, mi barrio en Gdańsk era muy tranquilo. Antes había muchas tiendas pequeñas y un mercado. Ahora hay un centro comercial enorme y mucho tráfico. La panadería de mi infancia ya no existe, pero el parque sigue siendo precioso y todavía hay niños jugando allí. Hoy en día hay más carriles bici que antes.",
  ["antes + imperfecto", "ahora + teraźniejszy", "ya no", "todavía / seguir"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u4b-write-life",
  "express",
  "Napisz, jak zmieniło się twoje życie w ostatnich latach: jeden dawny nawyk, moment zmiany i jak jest teraz. Dodaj, za czym tęsknisz.",
  "Antes…, en 20… dejé de / empecé a…, ahora…, echo de menos…",
  "Antes trabajaba en una oficina en Varsovia y pasaba dos horas al día en el coche. En 2021 empecé a trabajar desde casa y me mudé a un pueblo cerca del lago. Ahora ya no conduzco tanto y salgo a pasear todos los días. Echo de menos a mis compañeros, pero estoy mucho más tranquilo.",
  ["dawny nawyk", "moment zmiany w indefinido", "teraz", "echar de menos"],
  35,
  110,
  8,
);
console.log("4B", b.save(), "unit 4 total", renumber(4, A2));

planImages([
  {
    asset: "a2-u4-then-now.png",
    prompt:
      "An elderly Spanish woman and a young woman walking arm in arm along a path in Valencia's green Turia park, under a stone bridge, joggers and cyclists around, palm trees and lawns in the old riverbed, sunny morning, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
