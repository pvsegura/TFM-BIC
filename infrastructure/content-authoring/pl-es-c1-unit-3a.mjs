// Polish for Spanish speakers — C1 unit 3A (Pięć osób przyszło: numerals and agreement — the three groups 1 / 2–4 /
// 5+, masculine-personal dwaj / dwóch / pięciu / ilu, procent, połowa, półtora / półtorej, tysiące, około / ponad)
// exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-3a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u3-meeting-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const a = kit(3, "pl-es-c1-unit-3-numbers", 0, PL);
// PERCIBIR
a.mc(
  "pl-es-c1-u3a-listen-sales",
  "perceive",
  "Diálogo: ¿cuánto han subido las ventas?",
  "Piętnaście procent.",
  ["Un quince por ciento.", "Un cinco por ciento.", "Un cincuenta por ciento."],
);
a.mc(
  "pl-es-c1-u3a-listen-churn",
  "perceive",
  "Diálogo: ¿cuántos clientes se han dado de baja?",
  "Około dwustu.",
  ["Unos doscientos, menos del cinco por ciento.", "Más de dos mil.", "Ninguno."],
);
a.mc(
  "pl-es-c1-u3a-listen-training",
  "perceive",
  "Diálogo: ¿cuántas personas se han apuntado a la formación?",
  "Dwanaście osób.",
  ["Doce: dos del equipo y el resto de Cracovia.", "Veinte, todas de Varsovia.", "Dos."],
);
a.tf(
  "pl-es-c1-u3a-listen-mistake",
  "perceive",
  "Diálogo: Lucía se equivoca con la concordancia y Marek la corrige.",
  "Zapisało, racja.",
  true,
);
a.mc("pl-es-c1-u3a-listen-new", "perceive", "Diálogo: ¿quién llega en marzo?", "Trzech… i dwie…", [
  "Tres programadores y dos diseñadoras.",
  "Cinco programadores.",
  "Dos programadores y tres diseñadoras.",
]);
a.mc(
  "pl-es-c1-u3a-listen-budget",
  "perceive",
  "Diálogo: ¿cuánto hay por persona para la fiesta?",
  "Sto złotych.",
  ["Cien złotys.", "Doce mil złotys.", "Ciento veinte złotys."],
);
// CONECTAR
a.match(
  "pl-es-c1-u3a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["kwartał", "trimestre"],
    ["szkolenie", "formación"],
    ["budżet", "presupuesto"],
    ["zrezygnować", "darse de baja"],
  ],
);
a.mc(
  "pl-es-c1-u3a-wzrosla-o",
  "connect",
  "¿Qué significa Sprzedaż spadła o dwa procent?",
  "O + acusativo.",
  [
    "Las ventas han bajado un dos por ciento.",
    "Las ventas han bajado hasta el dos por ciento.",
    "Las ventas son del dos por ciento.",
  ],
);
a.mc("pl-es-c1-u3a-byle", "connect", "¿Qué significa Byle nie padało?", "Byle.", [
  "Con tal de que no llueva.",
  "Seguro que no llueve.",
  "Ojalá llueva.",
]);
a.tf(
  "pl-es-c1-u3a-zapisac",
  "connect",
  "«Apuntarse a un curso» es zapisać się na kurs.",
  "Na + acusativo.",
  true,
);
// ESTRUCTURAR
a.match(
  "pl-es-c1-u3a-match-groups",
  "structure",
  "Une cada número con la forma correcta.",
  "Tres grupos.",
  [
    ["jedna", "osoba przyszła"],
    ["dwie", "osoby przyszły"],
    ["pięć", "osób przyszło"],
    ["trzy", "projekty są gotowe"],
  ],
);
a.mc("pl-es-c1-u3a-five", "structure", "Elige la frase correcta.", "5 o más.", [
  "Na zebranie przyszło siedem osób.",
  "Na zebranie przyszły siedem osób.",
  "Na zebranie przyszli siedem osoby.",
]);
a.mc("pl-es-c1-u3a-four", "structure", "Elige la frase correcta.", "2–4.", [
  "Cztery projekty są gotowe.",
  "Cztery projektów jest gotowych.",
  "Cztery projekty jest gotowe.",
]);
a.mc(
  "pl-es-c1-u3a-masc",
  "structure",
  "«Han venido tres compañeros.» ¿Qué frase NO es correcta?",
  "Masculino personal.",
  ["Przyszły trzy koledzy.", "Przyszło trzech kolegów.", "Przyszli trzej koledzy."],
);
a.mc("pl-es-c1-u3a-five-men", "structure", "«Cinco programadores.» ¿Qué eliges?", "-u.", [
  "pięciu programistów",
  "pięć programistów",
  "pięciu programiści",
]);
a.mc(
  "pl-es-c1-u3a-ilu",
  "structure",
  "«¿Cuántos clientes se han quejado?» ¿Qué eliges?",
  "Ilu + genitivo.",
  ["Ilu klientów się poskarżyło?", "Ile klientów się poskarżyli?", "Ilu klienci się poskarżyło?"],
);
a.mc("pl-es-c1-u3a-dwie", "structure", "¿Qué forma es correcta?", "Femenino.", [
  "dwie koleżanki",
  "dwa koleżanki",
  "dwóch koleżanki",
]);
a.tf(
  "pl-es-c1-u3a-21",
  "structure",
  "Dwadzieścia jeden osób es correcto: jeden no cambia y el sustantivo va en genitivo plural.",
  "Compuestos con 1.",
  true,
);
a.mc("pl-es-c1-u3a-poltora", "structure", "«Hora y media.» ¿Qué eliges?", "Godzina es femenino.", [
  "półtorej godziny",
  "półtora godziny",
  "półtorej godzin",
]);
a.gap(
  "pl-es-c1-u3a-gap-verbs",
  "structure",
  "Completa con el verbo przyjść en pasado.",
  "Przyszła, przyszły, przyszło.",
  "Najpierw ___ jedna klientka, potem ___ dwie osoby z Krakowa, a na końcu ___ dziesięć osób z zarządu.",
  [["przyszła"], ["przyszły"], ["przyszło"]],
);
a.gap(
  "pl-es-c1-u3a-gap-thousands",
  "structure",
  "Completa con la forma correcta de tysiąc.",
  "Tysiąc, tysiące, tysięcy.",
  "Bilet kosztuje tysiąc złotych, wycieczka dwa ___ złotych, a cały wyjazd dla zespołu pięć ___ złotych.",
  [["tysiące"], ["tysięcy"]],
);
a.order(
  "pl-es-c1-u3a-order-polowa",
  "structure",
  "Ordena: Los viernes la mitad de las mesas está libre.",
  "Połowa + femenino singular.",
  ["W piątki", "połowa biurek", "jest wolna."],
);
a.order(
  "pl-es-c1-u3a-order-sales",
  "structure",
  "Ordena: Las ventas han subido un quince por ciento.",
  "Wzrosnąć o…",
  ["Sprzedaż", "wzrosła", "o piętnaście", "procent."],
);
// TRANSFORMAR
a.ta(
  "pl-es-c1-u3a-change-number",
  "transform",
  "Cambia dwie por sześć y ajusta la frase: Dwie osoby się zapisały.",
  "5 o más.",
  ["Sześć osób się zapisało.", "Zapisało się sześć osób."],
);
a.ta(
  "pl-es-c1-u3a-change-masc",
  "transform",
  "Di lo mismo con dwóch: Dwaj klienci zrezygnowali.",
  "Dwóch + genitivo + neutro.",
  ["Dwóch klientów zrezygnowało.", "Zrezygnowało dwóch klientów."],
);
a.ta(
  "pl-es-c1-u3a-translate-approx",
  "transform",
  "Di en polaco: Han venido unas doscientas personas.",
  "Około + genitivo.",
  ["Przyszło około dwustu osób.", "Około dwustu osób przyszło."],
);
a.ta(
  "pl-es-c1-u3a-translate-men",
  "transform",
  "Di en polaco: En el equipo trabajan cinco programadores.",
  "Pięciu.",
  [
    "W zespole pracuje pięciu programistów.",
    "W naszym zespole pracuje pięciu programistów.",
    "Pięciu programistów pracuje w zespole.",
  ],
);
a.ta(
  "pl-es-c1-u3a-fix-error",
  "transform",
  "Corrige el error: Na szkolenie zapisały się dwadzieścia jeden osoby.",
  "Compuestos con 1.",
  ["Na szkolenie zapisało się dwadzieścia jeden osób."],
);
a.ta(
  "pl-es-c1-u3a-translate-percent",
  "transform",
  "Di en polaco: Más de dos mil clientes, o sea, el tres por ciento.",
  "Ponad + acusativo; procent.",
  [
    "Ponad dwa tysiące klientów, czyli trzy procent.",
    "Ponad dwa tysiące klientów, to znaczy trzy procent.",
  ],
);
// SONAR
a.mc("pl-es-c1-u3a-sound-dwanascie", "sound", "¿Dónde va el acento en dwanaście?", "Penúltima.", [
  "dwa-NAŚ-cie",
  "DWA-naś-cie",
  "dwa-naś-CIE",
]);
a.mc("pl-es-c1-u3a-sound-tysiecy", "sound", "¿Cómo suena la ę de tysięcy?", "Ę antes de c.", [
  "Como «en»: [ti-SHEN-tsi]",
  "Como una e normal: [ti-SHE-tsi]",
  "Como «on»: [ti-SHON-tsi]",
]);
a.tf(
  "pl-es-c1-u3a-sound-pause",
  "sound",
  "Una pequeña pausa antes del sustantivo (dwanaście… osób) ayuda a elegir la forma correcta.",
  "Números largos.",
  true,
);
// CULTURA
a.mc(
  "pl-es-c1-u3a-culture-hours",
  "culture",
  "Texto: ¿cuál es el horario estándar en Polonia?",
  "Osiem godzin.",
  [
    "Ocho horas al día y cuarenta a la semana.",
    "Siete horas al día y treinta y cinco a la semana.",
    "Diez horas al día y cincuenta a la semana.",
  ],
);
a.mc(
  "pl-es-c1-u3a-culture-leave",
  "culture",
  "Texto: ¿quién tiene derecho a 26 días de vacaciones?",
  "Dziesięć lat.",
  [
    "Quien tiene al menos diez años de antigüedad, contando los estudios.",
    "Todos los trabajadores desde el primer año.",
    "Solo los jefes.",
  ],
);
a.tf(
  "pl-es-c1-u3a-culture-wigilia",
  "culture",
  "Texto: en diciembre muchas empresas organizan una cena de Nochebuena con los compañeros.",
  "Wigilia firmowa.",
  true,
);
// EXPRESAR
a.write(
  "pl-es-c1-u3a-write-report",
  "express",
  "Escribe en polaco un breve informe para la reunión de los lunes sobre un evento que habéis organizado (asistentes, porcentajes, presupuesto). Usa los tres grupos de números y una forma masculino-personal.",
  "Comprueba: 2–4 + plural, 5+ + genitivo y verbo en -ło, dwóch / pięciu + genitivo, procent sin cambios, około / ponad, tysiące / tysięcy.",
  "W piątek odbyły się nasze warsztaty. Zapisało się czterdzieści osób, ale przyszły trzydzieści dwie, czyli osiemdziesiąt procent. Wśród uczestników było pięciu programistów z Gdańska i dwie projektantki z Wrocławia. Wykład trwał półtorej godziny, a potem połowa grupy została na kolacji. Wydaliśmy około pięciu tysięcy złotych, czyli tysiąc mniej, niż planowaliśmy.",
  ["tres grupos de números", "masculino personal", "porcentaje y presupuesto"],
  45,
  110,
  9,
);
a.write(
  "pl-es-c1-u3a-write-team",
  "express",
  "Describe en polaco tu equipo de trabajo o tu clase con cifras: cuántas personas hay, cuántos hombres y mujeres, qué parte trabaja desde casa, cuántos años lleváis juntos.",
  "Comprueba: jest / są / pracuje según el número, dwie / dwa, pięciu / dwóch para hombres, połowa + femenino, ile / ilu.",
  "W moim zespole pracuje jedenaście osób: siedem kobiet i czterech mężczyzn. Dwie koleżanki są z Ukrainy, a trzech kolegów z Krakowa. Połowa zespołu pracuje z domu dwa dni w tygodniu. Znamy się od półtora roku, a w zeszłym miesiącu dołączyło do nas dwóch nowych stażystów.",
  ["cifras de personas", "masculino personal", "połowa o półtora"],
  35,
  100,
  9,
);
planImages([
  {
    asset: "c1-u3-meeting-pl.webp",
    prompt:
      "A Monday morning team meeting in a modern Warsaw office in January: a Polish man in his thirties points at a bar chart on a large screen (no readable text or numbers), a Polish woman with short dark hair takes notes on a laptop, a young dark-haired Spanish woman holds a coffee mug and asks a question, snowy city view through the window, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 3A", a.save(), "unit 3 total", renumber(3, PL));
