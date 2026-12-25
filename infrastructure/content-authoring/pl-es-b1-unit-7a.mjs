// Polish for Spanish speakers — B1 unit 7A (Mówi, że…: reported speech, czy, żeby + past, kazać) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-7a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u7-messages.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(7, "pl-es-b1-unit-7-messages", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u7a-listen-why",
  "perceive",
  "Diálogo: ¿por qué todos han llamado a Kasia?",
  "Znowu bez baterii? Wszyscy do ciebie dzwonili.",
  [
    "Porque Magda se ha quedado sin batería.",
    "Porque es el cumpleaños de Kasia.",
    "Porque se ha roto la caldera.",
  ],
);
b.mc(
  "pl-es-b1-u7a-listen-mother",
  "perceive",
  "Diálogo: ¿qué pide la madre de Magda?",
  "Prosi, żebyś zadzwoniła jeszcze dziś.",
  ["Que la llame hoy mismo.", "Que vaya a verla.", "Que cargue el móvil."],
);
b.mc(
  "pl-es-b1-u7a-listen-landlady",
  "perceive",
  "Diálogo: ¿qué dice la casera?",
  "Jutro o dziewiątej przyjdzie hydraulik.",
  ["Que mañana a las nueve viene el fontanero.", "Que sube el alquiler.", "Que vende el piso."],
);
b.tf(
  "pl-es-b1-u7a-listen-boss",
  "perceive",
  "Diálogo: la jefa dice que Magda tiene que ir mañana a la oficina.",
  "Mówi, że jutro nie musisz przychodzić.",
  false,
);
b.mc(
  "pl-es-b1-u7a-listen-javier",
  "perceive",
  "Diálogo: ¿qué pregunta Javier?",
  "Pyta, czy przyjdziesz w sobotę na jego urodziny i co chcesz na kolację.",
  [
    "Si irá a su cumpleaños y qué quiere cenar.",
    "Dónde está Magda.",
    "Si le ha devuelto el libro.",
  ],
);
b.mc(
  "pl-es-b1-u7a-listen-tomek",
  "perceive",
  "Diálogo: ¿qué pregunta Tomek de verdad?",
  "Czy wyjdziesz z jego psem w sobotę rano.",
  ["Si Magda puede sacar a su perro.", "Si Magda se casa con él.", "Si Magda va a su cumpleaños."],
);
// CONECTAR
b.match(
  "pl-es-b1-u7a-match-verbs",
  "connect",
  "Une cada verbo con su traducción.",
  "Verbos para transmitir mensajes.",
  [
    ["mówić", "decir"],
    ["pytać", "preguntar"],
    ["prosić", "pedir"],
    ["kazać", "mandar"],
    ["przypominać", "recordar"],
  ],
);
b.match(
  "pl-es-b1-u7a-match-home",
  "connect",
  "Une cada palabra con su traducción.",
  "En casa y al teléfono.",
  [
    ["właścicielka mieszkania", "casera"],
    ["współlokatorka", "compañera de piso"],
    ["hydraulik", "fontanero"],
    ["naładować", "cargar"],
  ],
);
b.mc("pl-es-b1-u7a-wyjsc-za", "connect", "¿Qué significa Wyszła za Tomka?", "Wyjść za kogoś.", [
  "Se casó con Tomek.",
  "Salió detrás de Tomek.",
  "Sacó al perro de Tomek.",
]);
b.mc(
  "pl-es-b1-u7a-regards",
  "connect",
  "Te dicen Pozdrów rodziców! ¿Qué contestas?",
  "«Gracias, se lo diré.»",
  ["Dziękuję, przekażę.", "Dziękuję, pozdrawiam.", "Proszę bardzo, pozdrów."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u7a-gap-statement",
  "structure",
  "Transmite lo que dice Tomek: „Jestem zmęczony.” „Nie mogę przyjść.” „Mój samochód jest zepsuty.”",
  "El tiempo no cambia; cambian la persona y el posesivo.",
  "Tomek mówi, że ___ zmęczony. Mówi, że nie ___ przyjść. Mówi, że ___ samochód jest zepsuty.",
  [["jest"], ["może"], ["jego"]],
);
b.gap(
  "pl-es-b1-u7a-gap-questions",
  "structure",
  "Transmite las preguntas de Javier: „Przyjdziesz?” „Co chcesz?” „Gdzie jesteś?”",
  "Sí o no: czy; con co / gdzie: sin czy.",
  "Javier pyta, ___ przyjdziesz. Pyta, ___ chcesz. Pyta, ___ jesteś.",
  [["czy"], ["co"], ["gdzie"]],
);
b.mc(
  "pl-es-b1-u7a-czy",
  "structure",
  "«Pregunta si vienes.» ¿Qué eliges?",
  "El «si» de las preguntas: czy.",
  ["Pyta, czy przyjdziesz.", "Pyta, że przyjdziesz.", "Pyta, jeśli przyjdziesz."],
);
b.gap(
  "pl-es-b1-u7a-gap-requests",
  "structure",
  "Transmite las peticiones de la madre a Magda: „Zadzwoń!” „Jedz dobrze!” „Nie wychodź!”",
  "Żebyś + pasado en femenino.",
  "Prosi, żebyś ___. Prosi, żebyś dobrze ___. Prosi, żebyś nie ___.",
  [["zadzwoniła"], ["jadła"], ["wychodziła"]],
);
b.mc(
  "pl-es-b1-u7a-zeby-form",
  "structure",
  "«Pide que la llames» (a un hombre). ¿Qué eliges?",
  "Żebyś + pasado masculino.",
  [
    "Prosi, żebyś do niej zadzwonił.",
    "Prosi, żebyś do niej zadzwonisz.",
    "Prosi, że do niej zadzwonił.",
  ],
);
b.match("pl-es-b1-u7a-match-info-request", "structure", "¿Información o petición?", "Że o żeby.", [
  ["Mówi, że dużo wychodzisz.", "dice que sales mucho"],
  ["Mówi, żebyś więcej wychodziła.", "dice que salgas más"],
  ["Mówi, że rzadko do niej dzwonisz.", "dice que la llamas poco"],
  ["Mówi, żebyś do niej dziś zadzwoniła.", "dice que la llames hoy"],
]);
b.mc(
  "pl-es-b1-u7a-pronoun",
  "structure",
  "La madre dijo a Magda: „Zadzwoń do mnie”. Kasia se lo transmite a Magda. ¿Qué dice?",
  "Do mnie (a mí, la madre) → do niej.",
  [
    "Mama prosi, żebyś do niej zadzwoniła.",
    "Mama prosi, żebyś do mnie zadzwoniła.",
    "Mama prosi, żebym do niej zadzwoniła.",
  ],
);
b.mc(
  "pl-es-b1-u7a-kazac",
  "structure",
  "«Me ha mandado que te pregunte.» ¿Qué eliges?",
  "Kazać + dativo + infinitivo, sin żeby.",
  ["Kazał mi cię zapytać.", "Kazał mi, że cię zapytam.", "Kazał mnie cię pytać żeby."],
);
b.tf(
  "pl-es-b1-u7a-future-stays",
  "structure",
  "En Pyta, czy przyjdziesz el polaco mantiene el futuro, aunque el español diga «si vienes».",
  "Czy przyjdziesz = si vienes.",
  true,
);
b.order(
  "pl-es-b1-u7a-order-question",
  "structure",
  "Ordena: Pregunta si estarás en casa por la tarde.",
  "Pyta + czy + frase.",
  ["Pyta,", "czy", "będziesz w domu", "po południu."],
);
b.gap(
  "pl-es-b1-u7a-gap-possessive",
  "structure",
  "Transmite las palabras de la madre: „Moja córka do mnie nie dzwoni.”",
  "Moja → jej; do mnie → do niej.",
  "Mówi, że ___ córka nie dzwoni do ___.",
  [["jej"], ["niej"]],
);
b.mc(
  "pl-es-b1-u7a-przypomina",
  "structure",
  "«Te recuerda que mañana hay clase.» ¿Qué eliges?",
  "Información: przypomina, że…",
  [
    "Przypomina ci, że jutro są zajęcia.",
    "Przypomina ci, czy jutro są zajęcia.",
    "Przypomina ci, żeby jutro są zajęcia.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u7a-report-statement",
  "transform",
  "Transmite, empezando por Mówi, że: „Spóźnię się.” (habla Javier)",
  "Spóźnię → spóźni.",
  ["Mówi, że się spóźni."],
);
b.ta(
  "pl-es-b1-u7a-report-yesno",
  "transform",
  "Transmite la pregunta de Javier, empezando por Pyta: „Jesteś głodna?”",
  "Pyta, czy…",
  ["Pyta, czy jesteś głodna."],
);
b.ta(
  "pl-es-b1-u7a-report-wh",
  "transform",
  "Transmite la pregunta de Javier, empezando por Pyta: „Kiedy wrócisz?”",
  "La palabra interrogativa se queda.",
  ["Pyta, kiedy wrócisz."],
);
b.ta(
  "pl-es-b1-u7a-report-request",
  "transform",
  "Transmite la petición de la casera a Magda, empezando por Prosi: „Nie słuchaj głośno muzyki.”",
  "Żebyś nie + pasado femenino.",
  ["Prosi, żebyś nie słuchała głośno muzyki."],
);
b.ta(
  "pl-es-b1-u7a-to-kazac",
  "transform",
  "Di lo mismo con kazał: Szef prosi, żebyś przyszedł wcześniej.",
  "Kazał ci + infinitivo.",
  ["Szef kazał ci przyjść wcześniej."],
);
b.ta(
  "pl-es-b1-u7a-translate-tell-him",
  "transform",
  "Escribe en polaco: Dile que sí.",
  "Przekaż mu, że…",
  ["Przekaż mu, że tak.", "Powiedz mu, że tak."],
);
// SONAR
b.mc("pl-es-b1-u7a-sound-ze", "sound", "¿Cómo suena la ż de że?", "Como la j francesa de «jour».", [
  "[zhe]",
  "[se]",
  "[che]",
]);
b.mc(
  "pl-es-b1-u7a-sound-czy",
  "sound",
  "¿Cómo suena czy, más o menos?",
  "Cz = ch fuerte; y = vocal polaca intermedia.",
  ["[chy]", "[tsi]", "[ki]"],
);
b.tf(
  "pl-es-b1-u7a-sound-zebys",
  "sound",
  "En żebyś el acento cae en la última sílaba: że-BYŚ.",
  "Penúltima: ŻE-byś.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u7a-culture-game",
  "culture",
  "¿Cómo se llama en polaco el juego del teléfono escacharrado?",
  "Literalmente «teléfono sordo».",
  ["Głuchy telefon.", "Zepsuty telefon.", "Cichy telefon."],
);
b.mc(
  "pl-es-b1-u7a-culture-pani",
  "culture",
  "En el colegio, un alumno dice Pani mówi, że… ¿A quién se refiere?",
  "Pani: la profe.",
  ["A la profesora.", "A su madre.", "A la directora de un banco."],
);
b.tf(
  "pl-es-b1-u7a-read-end",
  "culture",
  "Texto Głuchy telefon: al final el mensaje llega sin cambios.",
  "Pani mówi, żeby jutro nikt nie przychodził.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u7a-write-note",
  "express",
  "Deja una nota a tu compañero de piso con los mensajes de tres personas que llamaron mientras no estaba.",
  "Comprueba: mówi, że…, pyta, czy…, pyta, kiedy / co…, prosi, żebyś… y saludos.",
  "Cześć, Paweł! Dzwonił twój brat. Mówi, że przyjeżdża w piątek pociągiem o szóstej, i pyta, czy możesz po niego wyjść na dworzec. Dzwoniła też właścicielka mieszkania. Mówi, że jutro przyjdzie hydraulik, i prosi, żebyś nie zamykał drzwi na klucz. A babcia pyta, kiedy ją odwiedzisz. Mówi, że tęskni, i prosi, żebyś zadzwonił w weekend. Pozdrawia cię. Na razie!",
  ["mówi, że", "pyta, czy / kiedy", "prosi, żebyś", "saludos"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u7a-write-audio",
  "express",
  "Tu amiga no puede escuchar un audio larguísimo de un amigo común. Resúmeselo en un chat corto.",
  "Comprueba: mówi, że…, pyta, czy / co / gdzie…, prosi, żebyśmy… y cambio de pronombres.",
  "Streszczam ci wiadomość głosową od Kuby, bo trwa pięć minut. Mówi, że w sobotę robi kolację u siebie i że jesteśmy zaproszone. Pyta, czy możemy przynieść deser i co pijemy, wino czy piwo. Prosi, żebyśmy nie przychodziły przed dziewiątą, bo pracuje do ósmej. Pyta też, gdzie kupiłyśmy ten tort czekoladowy. Aha, i prosi, żebyś oddała mu parasol.",
  ["mówi, że", "pyta, czy / co / gdzie", "prosi, żebyśmy", "pronombres"],
  45,
  110,
  9,
);
console.log("B1 7A", b.save(), "unit 7 total", renumber(7, PL));
