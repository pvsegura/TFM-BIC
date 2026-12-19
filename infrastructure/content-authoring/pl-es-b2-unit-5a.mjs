// Polish for Spanish speakers — B2 unit 5A (Choćby padało: concessions; chociaż / mimo że + fact, nawet jeśli + future,
// nawet gdyby / choćby + past with person endings, mimo + genitive, mimo to, co prawda… ale) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-5a.mjs
// No image block: B2 photos are added at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(5, "pl-es-b2-unit-5-concessions", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u5a-listen-forecast",
  "perceive",
  "Diálogo: ¿qué dice la previsión para el sábado?",
  "Prognoza…",
  ["Lluvia por la mañana.", "Sol todo el día.", "Nieve por la tarde."],
);
b.mc("pl-es-b2-u5a-listen-kasia", "perceive", "Diálogo: ¿qué decide Kasia?", "Choćby padało…", [
  "Ir a Kazimierz aunque llueva todo el día.",
  "Quedarse en casa.",
  "Aplazar la escapada.",
]);
b.mc("pl-es-b2-u5a-listen-kogut", "perceive", "Diálogo: ¿qué es el kogut?", "Chleb w kształcie…", [
  "Un pan con forma de gallo.",
  "Un plato de pollo asado.",
  "Un dulce de chocolate.",
]);
b.mc(
  "pl-es-b2-u5a-listen-car",
  "perceive",
  "Diálogo: ¿qué problema tiene Ewa?",
  "Problem w tym, że…",
  ["Solo tiene coche hasta el sábado.", "Tiene que trabajar.", "No le gusta Kazimierz."],
);
b.tf(
  "pl-es-b2-u5a-listen-bus",
  "perceive",
  "Diálogo: Lucía dice que el autobús tarda, pero aun así se llega sin problema.",
  "Mimo to.",
  true,
);
b.tf(
  "pl-es-b2-u5a-listen-lucia",
  "perceive",
  "Diálogo: Lucía ya ha probado el kogut muchas veces.",
  "Jeszcze go nie jadłam.",
  false,
);
// CONECTAR
b.match(
  "pl-es-b2-u5a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["nocleg", "el alojamiento"],
    ["wąwóz", "el barranco"],
    ["błoto", "el barro"],
    ["majówka", "el puente de mayo"],
  ],
);
b.mc(
  "pl-es-b2-u5a-czas",
  "connect",
  "¿Qué significa Czas najwyższy, żebyś spróbowała?",
  "Czas najwyższy.",
  [
    "Ya va siendo hora de que lo pruebes.",
    "Tienes poco tiempo para probarlo.",
    "Es la hora más alta del día.",
  ],
);
b.mc("pl-es-b2-u5a-majowka", "connect", "¿Qué días de mayo son festivos en Polonia?", "Majówka.", [
  "El 1 y el 3.",
  "El 1 y el 2.",
  "Solo el 2.",
]);
b.tf(
  "pl-es-b2-u5a-problem",
  "connect",
  "Problem w tym, że… equivale a «Lo malo es que…».",
  "Mala noticia.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u5a-fact",
  "structure",
  "Sabes que hace frío. «Aunque hace frío, vamos a la playa.» ¿Qué eliges?",
  "Hecho.",
  [
    "Chociaż jest zimno, idziemy na plażę.",
    "Nawet gdyby było zimno, idziemy na plażę.",
    "Choćby jest zimno, idziemy na plażę.",
  ],
);
b.mc(
  "pl-es-b2-u5a-possible",
  "structure",
  "No sabes si lloverá mañana. «Aunque llueva, iremos.» ¿Qué eliges?",
  "Posibilidad: futuro.",
  [
    "Nawet jeśli będzie padać, pojedziemy.",
    "Chociaż pada, pojedziemy.",
    "Nawet gdyby będzie padać, pojedziemy.",
  ],
);
b.mc(
  "pl-es-b2-u5a-unreal",
  "structure",
  "«Aunque tuviera tiempo, no iría» (mujer). ¿Qué eliges?",
  "Irreal: gdyby + pasado.",
  [
    "Nawet gdybym miała czas, nie poszłabym.",
    "Nawet jeśli mam czas, nie poszłabym.",
    "Nawet gdybym mam czas, nie poszłabym.",
  ],
);
b.match(
  "pl-es-b2-u5a-match-meaning",
  "structure",
  "Une cada frase con su sentido.",
  "Hecho, posibilidad, irreal.",
  [
    ["Chociaż jest zmęczony, pracuje.", "Está cansado (lo sé), pero trabaja."],
    ["Nawet jeśli będzie zmęczony, będzie pracował.", "Quizá esté cansado; trabajará igual."],
    ["Nawet gdyby był zmęczony, nie powiedziałby.", "Aunque estuviera cansado, no lo diría."],
    ["Mimo zmęczenia pracuje.", "A pesar del cansancio, trabaja."],
  ],
);
b.gap(
  "pl-es-b2-u5a-gap-conj",
  "structure",
  "Completa con chociaż, nawet jeśli o nawet gdybym.",
  "Hecho, posibilidad, irreal.",
  "___ wieje, płyniemy łódką. ___ będzie drogo, kupię tę książkę. ___ była bogata, nie mieszkałabym w pałacu.",
  [["Chociaż", "Choć"], ["Nawet jeśli", "Nawet jeżeli"], ["Nawet gdybym"]],
);
b.mc(
  "pl-es-b2-u5a-mimo-gen",
  "structure",
  "«A pesar de la lluvia, fuimos a pasear.» ¿Qué eliges?",
  "Mimo + genitivo.",
  [
    "Mimo deszczu poszliśmy na spacer.",
    "Mimo deszcz poszliśmy na spacer.",
    "Mimo że deszczu poszliśmy na spacer.",
  ],
);
b.mc(
  "pl-es-b2-u5a-mimo-ze",
  "structure",
  "«Aunque vivo aquí, no conozco esta calle.» ¿Qué frase es correcta?",
  "Mimo że + frase.",
  [
    "Mimo że tu mieszkam, nie znam tej ulicy.",
    "Mimo tu mieszkam, nie znam tej ulicy.",
    "Mimo mieszkania tu, nie znam tej ulicy.",
  ],
);
b.mc(
  "pl-es-b2-u5a-chocby",
  "structure",
  "«Aunque tenga que ir andando, iré» (mujer). ¿Qué eliges?",
  "Choćby + pasado con terminación.",
  [
    "Choćbym miała iść pieszo, pójdę.",
    "Choćby mam iść pieszo, pójdę.",
    "Choćbym będę iść pieszo, pójdę.",
  ],
);
b.tf(
  "pl-es-b2-u5a-gdyby-future",
  "structure",
  "Nawet gdyby będzie padać es una frase correcta.",
  "Gdyby + pasado.",
  false,
);
b.tf(
  "pl-es-b2-u5a-co-prawda",
  "structure",
  "Co prawda jest drogo, ale warto significa «Es verdad que es caro, pero merece la pena».",
  "Co prawda… ale.",
  true,
);
b.order(
  "pl-es-b2-u5a-order-chocby",
  "structure",
  "Ordena: Aunque llueva todo el día, voy a Kazimierz.",
  "Choćby + pasado.",
  ["Choćby padało", "cały dzień,", "jadę", "do Kazimierza."],
);
b.order(
  "pl-es-b2-u5a-order-mimo",
  "structure",
  "Ordena: Aunque vivo en Polonia desde hace tres años, todavía no lo he probado (mujer).",
  "Mimo że…",
  ["Mimo że mieszkam", "w Polsce od trzech lat,", "jeszcze go", "nie jadłam."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u5a-to-chociaz",
  "transform",
  "Une con chociaż (mujer): Jestem zmęczona. Pójdę na imprezę.",
  "Chociaż + hecho.",
  [
    "Chociaż jestem zmęczona, pójdę na imprezę.",
    "Choć jestem zmęczona, pójdę na imprezę.",
    "Pójdę na imprezę, chociaż jestem zmęczona.",
  ],
);
b.ta(
  "pl-es-b2-u5a-to-nawet-jesli",
  "transform",
  "Une con nawet jeśli: Może będzie zimno. Pojedziemy nad morze.",
  "Nawet jeśli + futuro.",
  [
    "Nawet jeśli będzie zimno, pojedziemy nad morze.",
    "Pojedziemy nad morze, nawet jeśli będzie zimno.",
    "Nawet jeżeli będzie zimno, pojedziemy nad morze.",
  ],
);
b.ta(
  "pl-es-b2-u5a-to-mimo",
  "transform",
  "Transforma con mimo + genitivo: Chociaż był duży ruch, dojechaliśmy na czas.",
  "Ruch → ruchu.",
  [
    "Mimo dużego ruchu dojechaliśmy na czas.",
    "Mimo ruchu dojechaliśmy na czas.",
    "Pomimo dużego ruchu dojechaliśmy na czas.",
  ],
);
b.ta(
  "pl-es-b2-u5a-translate-unreal",
  "transform",
  "Dilo en polaco (mujer): Aunque me pagaran, no trabajaría el domingo.",
  "Nawet gdyby + pasado.",
  [
    "Nawet gdyby mi zapłacili, nie pracowałabym w niedzielę.",
    "Nawet gdyby mi płacili, nie pracowałabym w niedzielę.",
    "Nawet gdyby mi zapłacili, nie pracowałabym w niedziele.",
  ],
);
b.ta(
  "pl-es-b2-u5a-translate-mimo-to",
  "transform",
  "Dilo en polaco: El hotel era caro. Aun así, mereció la pena.",
  "Mimo to.",
  [
    "Hotel był drogi. Mimo to było warto.",
    "Hotel był drogi, ale mimo to było warto.",
    "Hotel był drogi. Mimo to warto było.",
  ],
);
b.ta(
  "pl-es-b2-u5a-fix-error",
  "transform",
  "Corrige el error: Mimo deszcz pojechaliśmy do Kazimierza.",
  "Mimo + genitivo.",
  ["Mimo deszczu pojechaliśmy do Kazimierza."],
);
// SONAR
b.mc(
  "pl-es-b2-u5a-sound-chociaz",
  "sound",
  "¿Dónde va el acento en chociaż?",
  "Penúltima sílaba.",
  ["CHO-ciaż", "cho-CIAŻ", "Igual en las dos sílabas"],
);
b.mc(
  "pl-es-b2-u5a-sound-melody",
  "sound",
  "¿Cómo es la melodía de Choćby padało, jadę?",
  "Dos partes.",
  [
    "La voz sube al final de la primera parte y baja al final de la segunda.",
    "La voz baja en las dos partes.",
    "La voz sube al final de la frase.",
  ],
);
b.tf("pl-es-b2-u5a-sound-gdybym", "sound", "En gdybym el acento va en GDY.", "Penúltima.", true);
// CULTURA
b.mc("pl-es-b2-u5a-culture-where", "culture", "Texto: ¿dónde está Kazimierz Dolny?", "Nad Wisłą.", [
  "A orillas del Vístula, en la región de Lublin.",
  "En la costa del Báltico.",
  "En los montes Tatra.",
]);
b.mc(
  "pl-es-b2-u5a-culture-wawozy",
  "culture",
  "Texto: ¿qué son los wąwozy de Kazimierz?",
  "Caminos hundidos…",
  [
    "Caminos hundidos entre paredes de tierra y raíces.",
    "Cuevas bajo el castillo.",
    "Canales del río.",
  ],
);
b.tf(
  "pl-es-b2-u5a-culture-2-maja",
  "culture",
  "El 2 de mayo es festivo oficial en Polonia.",
  "Majówka.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b2-u5a-write-plan",
  "express",
  "Planea en polaco una escapada a pesar de los obstáculos (tiempo, dinero, días libres): qué es un hecho, qué puede pasar y qué harás igual.",
  "Comprueba: chociaż / mimo że (hecho), nawet jeśli + futuro, nawet gdyby / choćby + pasado, mimo + genitivo, mimo to.",
  "Na majówkę chcemy pojechać do Krakowa. Chociaż bilety na pociąg są drogie, już je kupiliśmy. Prognoza mówi, że będzie zimno, ale nawet jeśli będzie padać, pójdę na Wawel. Mimo że mamy tylko trzy dni, chcemy zobaczyć też Kazimierz. Problem w tym, że wszystkie hotele są zajęte; mimo to znaleźliśmy małe mieszkanie. Nawet gdyby było droższe, nie zmieniłabym tego planu.",
  ["chociaż / mimo że", "nawet jeśli + futuro", "nawet gdyby", "mimo + genitivo / mimo to"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u5a-write-message",
  "express",
  "Escribe un mensaje a una amiga que no quiere ir a un concierto por el tiempo. Convéncela.",
  "Comprueba: nawet jeśli / choćby (aunque llueva), chociaż (hecho), mimo + genitivo, mimo to; tono informal.",
  "Cześć, Ewa! Wiem, że w piątek ma padać, ale nawet jeśli będzie lało, koncert jest w hali. Chociaż bilety są drogie, ja je mam, więc ty nic nie płacisz. Mimo odległości dojedziemy łatwo, bo metro staje przy samej hali. Jeśli naprawdę nie masz ochoty, powiedz. Ale nawet gdyby ktoś zaproponował mi wyjazd do Paryża, wolałabym iść z tobą. Choćby było zimno, będzie super! Lucía",
  ["nawet jeśli / choćby", "chociaż", "mimo + genitivo", "nawet gdyby"],
  50,
  110,
  9,
);
console.log("B2 5A", b.save(), "unit 5 total", renumber(5, PL));
