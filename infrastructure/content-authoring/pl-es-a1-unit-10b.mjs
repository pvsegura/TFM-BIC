// Polish for Spanish speakers — A1 unit 10B (Dwa bilety do Warszawy) exercises, explained in Spanish.
//   node infrastructure/content-authoring/pl-es-a1-unit-10b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const COURSE = { language: "pl", instruction: "es" };
const k = kit(10, "pl-es-unit-10-train", 10500, COURSE);
// PERCIBIR
k.mc(
  "pl-es-u10b-listen-tickets",
  "perceive",
  "Diálogo: ¿qué billetes compra Javier?",
  "Dwa normalne — do Warszawy, na jutro.",
  [
    "Dos normales para Varsovia, para mañana.",
    "Dos reducidos para hoy.",
    "Uno normal y uno reducido.",
  ],
);
k.mc(
  "pl-es-u10b-listen-departure",
  "perceive",
  "Diálogo: ¿a qué hora sale el Pendolino?",
  "Jest Pendolino o ósmej zero pięć.",
  ["A las 8:05.", "A las 8:50.", "A las 10:25."],
);
k.mc(
  "pl-es-u10b-listen-duration",
  "perceive",
  "Diálogo: ¿cuánto dura el viaje?",
  "Dwie godziny i dwadzieścia minut.",
  ["Dos horas y veinte minutos.", "Dos horas y media.", "Una hora y veinte minutos."],
);
k.mc(
  "pl-es-u10b-listen-seats",
  "perceive",
  "Diálogo: ¿qué asientos les dan?",
  "Wagon szósty, miejsca czterdzieści jeden i czterdzieści dwa.",
  ["Vagón 6, asientos 41 y 42.", "Vagón 4, asientos 61 y 62.", "Vagón 3, asientos 5 y 6."],
);
k.tf(
  "pl-es-u10b-listen-delay",
  "perceive",
  "Anuncio: el tren sale puntual.",
  "Pociąg jest opóźniony o dziesięć minut.",
  false,
);
k.mc(
  "pl-es-u10b-listen-track",
  "perceive",
  "Anuncio: ¿de dónde sale el tren?",
  "Odjedzie z toru piątego przy peronie trzecim.",
  ["De la vía 5, andén 3.", "De la vía 3, andén 5.", "Del andén 6."],
);
// CONECTAR
k.match(
  "pl-es-u10b-match-station",
  "connect",
  "Une cada palabra con su traducción.",
  "Peron = andén; tor = vía; odjazd (od-, alejarse) = salida; przyjazd (przy-, acercarse) = llegada.",
  [
    ["peron", "el andén"],
    ["tor", "la vía"],
    ["odjazd", "la salida"],
    ["przyjazd", "la llegada"],
    ["opóźnienie", "el retraso"],
    ["kasa biletowa", "la taquilla"],
  ],
);
k.match(
  "pl-es-u10b-match-train",
  "connect",
  "Une cada expresión con su traducción.",
  "Miejscówka sale de miejsce (sitio); korek es el «corcho» que tapa la calle.",
  [
    ["przy oknie", "de ventanilla"],
    ["przy przejściu", "de pasillo"],
    ["miejscówka", "la reserva de asiento"],
    ["konduktor", "el revisor"],
    ["korek", "el atasco"],
  ],
);
k.mc(
  "pl-es-u10b-peron-tor",
  "connect",
  "En el panel pone «peron 2, tor 4». ¿Qué significa?",
  "Peron es el andén; tor, la vía. Cada andén suele tener dos vías.",
  ["Andén 2, vía 4.", "Vía 2, andén 4.", "Vagón 2, asiento 4."],
);
// ESTRUCTURAR
k.mc(
  "pl-es-u10b-time-read",
  "structure",
  "¿Cómo se dice en un horario «a las 8:05»?",
  "La hora en locativo femenino y los minutos con zero delante.",
  ["o ósmej zero pięć", "o osiem zero pięć", "o ósma pięć"],
);
k.match(
  "pl-es-u10b-match-times",
  "structure",
  "Une cada hora con su forma polaca (a las…).",
  "O + locativo femenino del ordinal: o trzynastej, o siedemnastej…",
  [
    ["13:40", "o trzynastej czterdzieści"],
    ["17:30", "o siedemnastej trzydzieści"],
    ["21:15", "o dwudziestej pierwszej piętnaście"],
    ["10:25", "o dziesiątej dwadzieścia pięć"],
  ],
);
k.gap(
  "pl-es-u10b-gap-z-do",
  "structure",
  "Completa con la preposición correcta.",
  "Odjeżdżać z + genitivo; przyjeżdżać do + genitivo; przy + locativo.",
  "Pociąg odjeżdża ___ Krakowa, przyjeżdża ___ Gdańska i staje ___ peronie drugim.",
  [["z"], ["do"], ["przy"]],
);
k.mc(
  "pl-es-u10b-z-peronu",
  "structure",
  "Completa: Pociąg odjeżdża z peronu ___.",
  "Z + genitivo, y el ordinal concuerda: z peronu trzeciego.",
  ["trzeciego", "trzy", "trzecim"],
);
k.mc(
  "pl-es-u10b-przy-peronie",
  "structure",
  "Completa el anuncio: …z toru piątego przy peronie ___.",
  "Przy + locativo: przy peronie pierwszym.",
  ["pierwszym", "pierwszego", "pierwszy"],
);
k.mc(
  "pl-es-u10b-opozniony",
  "structure",
  "¿Qué frase es correcta?",
  "El retraso lleva o + acusativo.",
  [
    "Pociąg jest opóźniony o pół godziny.",
    "Pociąg jest opóźniony pół godziny.",
    "Pociąg jest opóźniony na pół godziny.",
  ],
);
k.gap(
  "pl-es-u10b-gap-numbers",
  "structure",
  "Completa con la forma correcta de godzina, minuta y bilet.",
  "2–4: godziny, minuty, bilety; 5 o más: godzin, minut, biletów.",
  "Podróż trwa trzy ___ i dwadzieścia ___. Kupujemy pięć ___.",
  [["godziny"], ["minut"], ["biletów"]],
);
k.mc("pl-es-u10b-trwa", "structure", "¿Cómo preguntas cuánto dura el viaje?", "Durar = trwać.", [
  "Ile trwa podróż?",
  "Ile kosztuje podróż?",
  "Jak długo jest podróż?",
]);
k.mc(
  "pl-es-u10b-dwa-normalne",
  "structure",
  "En la taquilla quieres dos billetes normales y uno reducido. ¿Qué dices?",
  "El tipo concuerda con bilet: dwa normalne, jeden ulgowy.",
  ["Dwa normalne i jeden ulgowy.", "Dwie normalne i jedna ulgowa.", "Dwa normalny i jeden ulgowe."],
);
k.mc(
  "pl-es-u10b-taxi",
  "structure",
  "¿Qué frase es natural en polaco?",
  "El taxi sí se «coge»: wziąć taksówkę; el tren no: jechać pociągiem.",
  ["Wezmę taksówkę z dworca.", "Wezmę pociąg do Gdańska.", "Biorę tramwaj do pracy."],
);
k.mc(
  "pl-es-u10b-za",
  "structure",
  "¿Qué significa «Pociąg odjeżdża za dziesięć minut»?",
  "Za + tiempo = dentro de: za dziesięć minut, za godzinę.",
  ["Sale dentro de diez minutos.", "Salió hace diez minutos.", "Lleva diez minutos de retraso."],
);
k.order(
  "pl-es-u10b-order-question",
  "structure",
  "Ordena: ¿A qué hora llega el tren a Varsovia?",
  "O której + przyjeżdża + pociąg + do + genitivo.",
  ["O której", "przyjeżdża", "pociąg", "do Warszawy?"],
);
k.order(
  "pl-es-u10b-order-announcement",
  "structure",
  "Ordena el anuncio: El tren saldrá de la vía dos, andén uno.",
  "Odjedzie + z toru drugiego + przy peronie pierwszym.",
  ["Pociąg", "odjedzie", "z toru drugiego", "przy peronie pierwszym."],
);
// SONAR
k.mc(
  "pl-es-u10b-sound-trzeci",
  "sound",
  "¿Cómo suena aproximadamente trzeci?",
  "Detrás de t, la rz se ensordece: tsz.",
  ["[tszeći]", "[tżeći]", "[treći]"],
);
k.mc(
  "pl-es-u10b-sound-przyjazd",
  "sound",
  "¿Cómo suena aproximadamente przyjazd?",
  "P + rz → psz; y zd al final se ensordece → st.",
  ["[pszyjast]", "[pżyjazd]", "[prijazd]"],
);
k.tf(
  "pl-es-u10b-sound-rzeka",
  "sound",
  "En rzeka (río) la rz suena sz porque va al principio de la palabra.",
  "Al principio, sin consonante sorda delante, suena ż: [żeka].",
  false,
);
// CULTURA
k.mc(
  "pl-es-u10b-reading-time",
  "culture",
  "Lectura: ¿cuánto se tarda en tren rápido de Cracovia a Varsovia?",
  "Szybki pociąg jedzie około dwóch i pół godziny.",
  ["Unas dos horas y media.", "Unas cinco horas.", "Una hora."],
);
k.tf(
  "pl-es-u10b-reading-seat",
  "culture",
  "Lectura: en los trenes de larga distancia el billete suele llevar el número de vagón y de asiento.",
  "W pociągach dalekobieżnych bilet zwykle ma miejscówkę.",
  true,
);
k.mc(
  "pl-es-u10b-reading-tracks",
  "culture",
  "Lectura: ¿por qué hay que escuchar los anuncios?",
  "Czasem pociąg odjeżdża z innego toru.",
  [
    "Porque a veces el tren sale de otra vía.",
    "Porque no hay paneles.",
    "Porque el revisor no habla.",
  ],
);
k.mc(
  "pl-es-u10b-culture-wars",
  "culture",
  "Cultura: ¿qué es tradicionalmente WARS en un tren polaco?",
  "Es el nombre tradicional del vagón restaurante.",
  ["El vagón restaurante.", "El tren nocturno.", "La primera clase."],
);
k.mc(
  "pl-es-u10b-culture-paragon",
  "culture",
  "Cultura: al bajar del taxi quieres el tique. ¿Qué dices?",
  "Paragon = el tique de caja.",
  ["Poproszę paragon.", "Poproszę bilet.", "Poproszę miejscówkę."],
);
// TRANSFORMAR
k.ta(
  "pl-es-u10b-translate-tickets",
  "transform",
  "Escribe en polaco: Dos billetes para Cracovia para mañana, por favor.",
  "Poproszę dwa bilety do Krakowa na jutro.",
  ["Poproszę dwa bilety do Krakowa na jutro.", "Dwa bilety do Krakowa na jutro, proszę."],
);
k.ta(
  "pl-es-u10b-translate-platform",
  "transform",
  "Escribe en polaco: ¿De qué andén sale el tren?",
  "Z którego peronu odjeżdża pociąg?",
  ["Z którego peronu odjeżdża pociąg?"],
);
k.ta(
  "pl-es-u10b-translate-delay",
  "transform",
  "Escribe en polaco: El tren lleva veinte minutos de retraso.",
  "Pociąg jest opóźniony o dwadzieścia minut.",
  ["Pociąg jest opóźniony o dwadzieścia minut.", "Pociąg ma dwadzieścia minut opóźnienia."],
);
k.ta(
  "pl-es-u10b-translate-window",
  "transform",
  "Escribe en polaco (eres una mujer): Me gustaría ventanilla.",
  "Chciałabym przy oknie.",
  ["Chciałabym przy oknie.", "Chciałabym miejsce przy oknie."],
);
k.ta(
  "pl-es-u10b-translate-taxi",
  "transform",
  "Escribe en polaco (al taxista): A la estación, por favor.",
  "Na dworzec, proszę.",
  ["Na dworzec, proszę.", "Na dworzec poproszę.", "Proszę na dworzec."],
);
// EXPRESAR
k.write(
  "pl-es-u10b-write-trip",
  "express",
  "Escribe en polaco un mensaje a un amigo sobre tu viaje en tren del sábado: adónde vas, a qué hora sale y llega el tren (formato de horario), cuánto dura, en qué vagón y asiento vas y cómo llegarás de la estación al hotel.",
  "Revisa: odjeżdża o…, przyjeżdża do… o…, podróż trwa…, wagon…, miejsce przy oknie, wezmę taksówkę.",
  "Cześć, Tomek! W sobotę jadę pociągiem do Gdańska. Pociąg odjeżdża z Warszawy o siódmej trzydzieści, a przyjeżdża do Gdańska o dziesiątej dwadzieścia. Podróż trwa prawie trzy godziny. Mam miejsce przy oknie w wagonie czwartym. Z dworca wezmę taksówkę do hotelu. Zadzwonię, jak dojadę!",
  ["destino", "horas de salida y llegada", "duración", "asiento", "taxi o llegada al hotel"],
  30,
  100,
  8,
);
k.write(
  "pl-es-u10b-write-ticket-office",
  "express",
  "Escribe un diálogo corto en la taquilla (6–8 réplicas): compras billetes, preguntas la hora, la duración y el andén, y eliges asiento.",
  "Poproszę…, normalne czy ulgowe?, o której…?, ile trwa…?, z którego peronu…?, przy oknie…",
  "—Dzień dobry, poproszę bilet do Poznania na dziś. —Normalny czy ulgowy? —Ulgowy, jestem studentką. —Proszę bardzo. Pociąg odjeżdża o piętnastej dziesięć. —Ile trwa podróż? —Trzy godziny. —Z którego peronu? —Z peronu drugiego. —Czy mogę mieć miejsce przy oknie? —Tak, miejsce dwadzieścia trzy.",
  ["compra", "hora y duración", "andén", "asiento"],
  30,
  100,
  8,
);
console.log("10B", k.save(), "unit 10 total", renumber(10, COURSE));

planImages([
  {
    asset: "a1-pl-u10-train.webp",
    prompt:
      "a young man and a young woman with backpacks wait on a railway station platform while a sleek modern high-speed train arrives, a roofed platform with benches, winter morning light, no text, no letters, no numbers, no signs, no maps, no logos",
  },
]);
