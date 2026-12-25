// Spanish for Polish speakers — A1 unit 10A (¿Cómo llego en metro?) exercises.
//   node infrastructure/content-authoring/a1-unit-10a.mjs
import fs from "node:fs";

import { kit, planImages, renumber } from "./ex-kit.mjs";

// Older unit-10 exercises: put the vocabulary ones in the connect phase.
const EX = "c:/Users/usuario/TFM-BIC/content/languages/es/levels/a1/exercises/";
for (const [id, phase] of [
  ["es-u10-a-pie", "connect"],
  ["es-u10-recto", "connect"],
  ["es-u10-cruza", "connect"],
  ["es-u10-final", "connect"],
  ["es-u10-llego", "connect"],
  ["es-u10-ida-vuelta", "connect"],
  ["es-u10-sencillo", "connect"],
]) {
  const file = `${EX}${id}.json`;
  fs.writeFileSync(
    file,
    fs.readFileSync(file, "utf8").replace(/"phase": "\w+"/, `"phase": "${phase}"`),
  );
}

const a = kit(10, "es-unit-10-getting-around", 300);
// PERCIBIR
a.mc(
  "es-u10a-listen-ticket",
  "perceive",
  "Dialog: jaki bilet kupuje Marek?",
  "Marek mówi: Diez viajes, entonces.",
  ["Dziesięć przejazdów.", "Bilet jednorazowy.", "Bilet miesięczny."],
);
a.mc(
  "es-u10a-listen-line",
  "perceive",
  "Dialog: którą linią jedzie Marek?",
  "Coja la línea uno, la azul clara, dirección Pinar de Chamartín.",
  ["Linią 1, jasnoniebieską.", "Linią 10, ciemnoniebieską.", "Linią 2, czerwoną."],
);
a.tf(
  "es-u10a-listen-transfer",
  "perceive",
  "Dialog: Marek musi się przesiadać.",
  "Pani mówi: No, es directo.",
  false,
);
a.mc(
  "es-u10a-listen-time",
  "perceive",
  "Dialog: ile jedzie się z Sol do Plaza de Castilla?",
  "Se tarda unos veinte minutos.",
  ["Około dwudziestu minut.", "Pięć minut.", "Prawie godzinę."],
);
a.mc(
  "es-u10a-listen-meeting",
  "perceive",
  "Dialog: o której zaczyna się spotkanie?",
  "La reunión empieza a las diez y cuarto; a las diez menos cuarto Marek jest jeszcze na Sol.",
  ["Kwadrans po dziesiątej.", "Punktualnie o dziesiątej.", "Za kwadrans dziesiąta."],
);
// CONECTAR
a.match(
  "es-u10a-match-transport",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Andén kojarz z andar: po peronie się chodzi.",
  [
    ["el andén", "peron"],
    ["la parada", "przystanek"],
    ["el transbordo", "przesiadka"],
    ["la taquilla", "kasa biletowa"],
    ["la salida", "wyjście"],
    ["la hora punta", "godzina szczytu"],
  ],
);
a.match(
  "es-u10a-match-verbs",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Subir a = wsiąść do; bajar(se) en = wysiąść na; perder el tren = nie zdążyć na pociąg.",
  [
    ["subir al autobús", "wsiąść do autobusu"],
    ["bajarse en Sol", "wysiąść na Sol"],
    ["hacer transbordo", "przesiąść się"],
    ["perder el tren", "spóźnić się na pociąg"],
    ["tardar media hora", "jechać pół godziny"],
  ],
);
a.mc(
  "es-u10a-abono",
  "connect",
  "Przez cały miesiąc codziennie jeździsz metrem do pracy. Co kupujesz?",
  "Abono mensual = bilet miesięczny; wychodzi taniej niż pojedyncze bilety.",
  ["Un abono mensual.", "Un billete sencillo.", "Un billete de ida y vuelta."],
);
// ESTRUCTURAR
a.gap(
  "es-u10a-gap-tu",
  "structure",
  "Uzupełnij formą trybu rozkazującego dla tú.",
  "Tú = 3. osoba czasu teraźniejszego: coge, sube, sigue (zmiana e → i zostaje).",
  "___ (coger) la línea dos, ___ (subir) al primer tren y ___ (seguir) hasta Sol.",
  [["coge"], ["sube"], ["sigue"]],
);
a.gap(
  "es-u10a-gap-usted",
  "structure",
  "Uzupełnij formą trybu rozkazującego dla usted.",
  "-ar → -e: tome, baje; cruzar → cruce (z przed e pisze się c).",
  "___ (tomar) el autobús 27, ___ (bajar) en la tercera parada y ___ (cruzar) la calle.",
  [["tome"], ["baje"], ["cruce"]],
);
a.mc(
  "es-u10a-coja",
  "structure",
  "Jaka jest forma usted od coger?",
  "Yo cojo → coja: litera j zachowuje dźwięk [x].",
  ["coja", "coge", "coje"],
);
a.match(
  "es-u10a-match-irregular",
  "structure",
  "Połącz bezokolicznik z nieregularną formą dla tú.",
  "Te krótkie formy trzeba znać na pamięć: ven, sal, haz, pon, di, ten.",
  [
    ["venir", "ven"],
    ["salir", "sal"],
    ["hacer", "haz"],
    ["poner", "pon"],
    ["decir", "di"],
    ["tener", "ten"],
  ],
);
a.mc(
  "es-u10a-ven",
  "structure",
  "Powiedz koledze: Przyjdź jutro o dziewiątej.",
  "Do kolegi forma tú, a venir ma formę nieregularną: ven.",
  ["Ven mañana a las nueve.", "Viene mañana a las nueve.", "Venga mañana a las nueve."],
);
a.mc(
  "es-u10a-sal",
  "structure",
  "Lucía mówi do Marka: „___ por la salida de la plaza.”",
  "Lucía i Marek mówią sobie tú: salir → sal.",
  ["Sal", "Sale", "Salga"],
);
a.mc(
  "es-u10a-vaya",
  "structure",
  "Policjant mówi do turysty per usted: „___ todo recto y gire a la izquierda.”",
  "Ir: tú → ve, usted → vaya.",
  ["Vaya", "Ve", "Va"],
);
a.mc(
  "es-u10a-llamame",
  "structure",
  "Jak powiesz koledze: Zadzwoń do mnie?",
  "W rozkazie zaimek doklejasz na końcu: llama + me, z tildą.",
  ["Llámame.", "Me llama.", "Me llamas."],
);
a.mc(
  "es-u10a-formal",
  "structure",
  "Mówisz do starszej pani na stacji. Które zdanie jest spójne?",
  "Per usted od początku do końca: perdone + me dice.",
  [
    "Perdone, señora, ¿me dice dónde está la salida?",
    "Perdona, señora, ¿me dice dónde está la salida?",
    "Perdone, señora, ¿me dices dónde está la salida?",
  ],
);
a.gap(
  "es-u10a-gap-prepositions",
  "structure",
  "Uzupełnij przyimki (pamiętaj o a + el = al).",
  "Subir a (do pojazdu), bajar en (na stacji), ir a pie (pieszo).",
  "Subo ___ autobús en la plaza, bajo ___ la estación de tren y después voy ___ pie.",
  [["al"], ["en"], ["a"]],
);
a.mc(
  "es-u10a-tardar",
  "structure",
  "Jak zapytasz, ile się jedzie na lotnisko?",
  "Ile to zajmuje = tardar; bezosobowo: se tarda.",
  [
    "¿Cuánto se tarda en llegar al aeropuerto?",
    "¿Cuánto tiempo toma al aeropuerto?",
    "¿Cuánto es al aeropuerto?",
  ],
);
a.order(
  "es-u10a-order-tu",
  "structure",
  "Ułóż: Wsiądź do linii jeden i wysiądź na Sol.",
  "Coge (tú) + la línea uno + baja en + stacja.",
  ["Coge", "la línea uno", "y", "baja", "en Sol."],
);
a.order(
  "es-u10a-order-usted",
  "structure",
  "Ułóż: Proszę przejść przez plac i skręcić w lewo.",
  "Forma usted: cruce, gire.",
  ["Cruce", "la plaza", "y", "gire", "a la izquierda."],
);
// SONAR
a.mc(
  "es-u10a-sound-tilde",
  "sound",
  "Która forma jest zapisana poprawnie?",
  "Akcent zostaje na LLA, czyli na trzeciej sylabie od końca: trzeba tildy.",
  ["llámame", "llamame", "llamáme"],
);
a.tf(
  "es-u10a-sound-dime",
  "sound",
  "Słowo dime (powiedz mi) pisze się z tildą: díme.",
  "Dwie sylaby, akcent na przedostatniej, na końcu samogłoska: bez tildy.",
  false,
);
a.mc(
  "es-u10a-sound-intonation",
  "sound",
  "Gira a la derecha wymówione z intonacją opadającą na końcu to…",
  "Rozkaz opada, pytanie (¿Giras a la derecha?) idzie w górę.",
  ["polecenie: skręć w prawo.", "pytanie: skręcasz w prawo?", "zdziwienie: skręca w prawo!"],
);
// CULTURA
a.mc(
  "es-u10a-reading-card",
  "culture",
  "Lectura: do czego służy karta miejska w Madrycie?",
  "Sirve para el metro y para el autobús.",
  ["Do metra i do autobusu.", "Tylko do metra.", "Do pociągów dalekobieżnych."],
);
a.mc(
  "es-u10a-reading-direction",
  "culture",
  "Lectura: co oznacza „dirección” na linii metra?",
  "Es el nombre de la última estación.",
  ["Nazwę ostatniej stacji.", "Numer linii.", "Wyjście ze stacji."],
);
a.tf(
  "es-u10a-reading-escalator",
  "culture",
  "Lectura: na schodach ruchomych w Madrycie stoi się po lewej stronie.",
  "Ponte a la derecha: la izquierda es para la gente con prisa.",
  false,
);
a.mc(
  "es-u10a-reading-buho",
  "culture",
  "Lectura: czym jest „búho” w Madrycie?",
  "Po zamknięciu metra jeżdżą nocne autobusy, nazywane búhos (sowy).",
  ["Nocnym autobusem.", "Rowerem miejskim.", "Biletem miesięcznym."],
);
a.mc(
  "es-u10a-culture-coger",
  "culture",
  "Kultura: jak bezpiecznie powiedzieć w Meksyku „wsiąść do autobusu”?",
  "W Meksyku i w Argentynie coger jest wulgarne; tomar rozumieją wszędzie.",
  ["Tomar el autobús.", "Coger el autobús.", "Bajar el autobús."],
);
// TRANSFORMAR
a.ta(
  "es-u10a-translate-ticket",
  "transform",
  "Napisz po hiszpańsku: Poproszę bilet w obie strony.",
  "Un billete de ida y vuelta, por favor.",
  [
    "Un billete de ida y vuelta, por favor.",
    "Me da un billete de ida y vuelta, por favor.",
    "Quería un billete de ida y vuelta, por favor.",
  ],
);
a.ta(
  "es-u10a-translate-transfer",
  "transform",
  "Napisz po hiszpańsku: Muszę się przesiadać?",
  "¿Tengo que hacer transbordo?",
  ["¿Tengo que hacer transbordo?", "¿Tengo que cambiar de línea?"],
);
a.ta(
  "es-u10a-translate-how-long",
  "transform",
  "Napisz po hiszpańsku (bezosobowo): Ile się jedzie do centrum?",
  "¿Cuánto se tarda en llegar al centro?",
  ["¿Cuánto se tarda en llegar al centro?", "¿Cuánto se tarda al centro?"],
);
a.ta(
  "es-u10a-translate-get-off",
  "transform",
  "Napisz po hiszpańsku (do nieznajomego, per usted): Proszę wysiąść na następnej stacji.",
  "Baje en la próxima estación.",
  [
    "Baje en la próxima estación.",
    "Bájese en la próxima estación.",
    "Baje en la siguiente estación.",
    "Bájese en la siguiente estación.",
  ],
);
a.ta(
  "es-u10a-translate-come",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Przyjdź bez pośpiechu i uważaj.",
  "Ven sin prisa y ten cuidado.",
  ["Ven sin prisa y ten cuidado."],
);
a.ta(
  "es-u10a-translate-wait",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Poczekaj na mnie przy wyjściu.",
  "Espérame en la salida.",
  ["Espérame en la salida.", "Espérame a la salida."],
);
// EXPRESAR
a.write(
  "es-u10a-write-route",
  "express",
  "Kolega z Hiszpanii przyjeżdża do twojego miasta. Napisz mu wiadomość (per tú): jaki bilet kupić, czym i którą linią jechać od dworca, gdzie wysiąść, ile się jedzie i jak dojść pieszo do twojego biura albo domu.",
  "Sprawdź: compra, coge, baja(te) en, haz transbordo, se tarda, sal, cruza, sigue, gira.",
  "¡Hola, Diego! Cuando llegas a la estación, compra un billete sencillo en la máquina. Coge el tranvía número 52 y bájate en la parada Plac Wszystkich Świętych. Se tarda unos quince minutos. Sal de la parada, cruza la plaza y sigue todo recto. Gira la segunda a la izquierda: mi oficina está al final de la calle. Llámame al llegar.",
  ["bilet", "linia i przystanek", "czas przejazdu", "droga pieszo", "co najmniej 4 formy tú"],
  40,
  120,
  8,
);
a.write(
  "es-u10a-write-usted",
  "express",
  "Starsza pani pyta cię na ulicy, jak dojechać do dworca. Napisz, co jej odpowiesz per usted: autobus albo metro, gdzie wsiąść i wysiąść, ile się jedzie.",
  "Forma usted: tome / coja, suba, baje, cruce, siga, gire; se tarda…",
  "Mire, señora, es fácil. Cruce la calle y tome el autobús 15 en esa parada. Baje en la cuarta parada, en la plaza grande. Se tarda unos diez minutos. Después siga todo recto: la estación está enfrente.",
  ["forma usted", "gdzie wsiąść i wysiąść", "czas"],
  25,
  80,
  6,
);
console.log("10A", a.save(), "unit 10 total", renumber(10));

planImages([
  {
    asset: "a1-u10-metro.webp",
    prompt:
      "a young man with a backpack stands at a ticket machine in a modern metro station, a friendly elderly woman points at the machine screen to help him, commuters walking in the background, warm light, no text, no letters, no signs, no maps, no logos",
  },
]);
