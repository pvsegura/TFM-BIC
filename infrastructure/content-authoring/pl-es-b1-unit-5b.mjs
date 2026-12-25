// Polish for Spanish speakers — B1 unit 5B (Z jednej strony…: debating, connectors, mimo, za/przeciw, -li/-ły past) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-5b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u5-meeting.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(5, "pl-es-b1-unit-5-debate", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u5b-listen-topic",
  "perceive",
  "Diálogo: ¿de qué hablan los vecinos?",
  "Punkt pierwszy: winda. Mamy wreszcie kosztorys.",
  ["De poner un ascensor.", "Del ruido en la escalera.", "De elegir un nuevo presidente."],
);
b.mc(
  "pl-es-b1-u5b-listen-cost",
  "perceive",
  "Diálogo: ¿cuánto tiene que pagar cada piso?",
  "Jest nas dziesięć mieszkań, więc wychodzi trzydzieści tysięcy na mieszkanie.",
  ["Treinta mil esloti.", "Trescientos mil esloti.", "Tres mil esloti."],
);
b.mc(
  "pl-es-b1-u5b-listen-zbigniew",
  "perceive",
  "Diálogo: ¿por qué el señor Zbigniew no quiere pagar?",
  "Ja mieszkam na parterze. Po co mi winda?",
  [
    "Porque vive en la planta baja.",
    "Porque se muda pronto.",
    "Porque le dan miedo los ascensores.",
  ],
);
b.tf(
  "pl-es-b1-u5b-listen-investment",
  "perceive",
  "Diálogo: Javier cree que el ascensor es solo un gasto.",
  "To znaczy, że to nie wydatek, tylko inwestycja.",
  false,
);
b.mc(
  "pl-es-b1-u5b-listen-vote",
  "perceive",
  "Diálogo: ¿quién votó en contra?",
  "Wszystkie panie głosowały za, a panowie z parteru byli przeciw.",
  ["Los señores de la planta baja.", "Todas las señoras.", "Nadie."],
);
b.mc(
  "pl-es-b1-u5b-listen-wish",
  "perceive",
  "Diálogo: ¿qué pide el señor Zbigniew al final?",
  "To przynajmniej niech zatrzymuje się na parterze.",
  [
    "Que el ascensor pare en la planta baja.",
    "Pagar menos que los demás.",
    "Hacer las obras en verano.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u5b-match-connectors",
  "connect",
  "Une cada conector con su traducción.",
  "Son palabras que unen argumentos.",
  [
    ["poza tym", "además"],
    ["jednak", "sin embargo"],
    ["natomiast", "en cambio"],
    ["dlatego", "por eso"],
    ["to znaczy", "es decir"],
  ],
);
b.match(
  "pl-es-b1-u5b-match-function",
  "connect",
  "Une cada conector con su función.",
  "¿Ordenas, añades, sacas una consecuencia o resumes?",
  [
    ["po pierwsze", "ordenar"],
    ["w dodatku", "añadir"],
    ["więc", "consecuencia"],
    ["podsumowując", "resumir"],
  ],
);
b.match(
  "pl-es-b1-u5b-match-meeting",
  "connect",
  "Une las palabras de la junta con su traducción.",
  "Vocabulario de la comunidad de vecinos.",
  [
    ["kosztorys", "presupuesto"],
    ["remont", "obras"],
    ["parter", "planta baja"],
    ["zebranie", "junta"],
  ],
);
b.mc(
  "pl-es-b1-u5b-glos",
  "connect",
  "Siedem głosów za. ¿Qué significa aquí głos?",
  "Głos es también «voz».",
  ["Voto.", "Grito.", "Vecino."],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u5b-two-sides",
  "structure",
  "«Por un lado es caro; por otro, muy necesario.» ¿Qué eliges?",
  "Las dos caras: z jednej… z drugiej…",
  [
    "Z jednej strony jest drogo, z drugiej strony bardzo potrzebne.",
    "Po jednej stronie jest drogo, po drugiej bardzo potrzebne.",
    "Na jednej ręce jest drogo, na drugiej bardzo potrzebne.",
  ],
);
b.gap(
  "pl-es-b1-u5b-gap-contrast",
  "structure",
  "Completa con ale, jednak, natomiast.",
  "Una frase, una frase nueva, dos personas contrapuestas.",
  "Jest drogo, ___ warto. Rozumiem. ___ to dużo pieniędzy. Ty mieszkasz na czwartym, ja ___ na parterze.",
  [["ale"], ["Jednak", "jednak"], ["natomiast"]],
);
b.mc(
  "pl-es-b1-u5b-natomiast",
  "structure",
  "«Javier quiere el ascensor; el señor Zbigniew, en cambio, no.» ¿Qué eliges?",
  "En cambio, entre dos personas distintas.",
  [
    "Javier chce windy, pan Zbigniew natomiast nie.",
    "Javier chce windy, pan Zbigniew to znaczy nie.",
    "Javier chce windy, pan Zbigniew poza tym nie.",
  ],
);
b.gap(
  "pl-es-b1-u5b-gap-mimo",
  "structure",
  "Completa con mimo o mimo że.",
  "¿Sustantivo en genitivo o frase con verbo?",
  "___ deszczu poszliśmy na spacer. ___ padał deszcz, poszliśmy na spacer. ___ kosztów zrobimy remont.",
  [
    ["Mimo", "mimo"],
    ["Mimo że", "mimo że"],
    ["Mimo", "mimo"],
  ],
);
b.mc(
  "pl-es-b1-u5b-mimo-gen",
  "structure",
  "«A pesar del ruido, duermo bien.» ¿Qué eliges?",
  "Mimo + genitivo.",
  ["Mimo hałasu dobrze śpię.", "Mimo hałas dobrze śpię.", "Mimo że hałasu dobrze śpię."],
);
b.gap(
  "pl-es-b1-u5b-gap-za-przeciw",
  "structure",
  "Completa con la forma correcta de winda, kamery y remont.",
  "Za + instrumental; przeciw + dativo.",
  "Jestem za ___ (winda). Jestem przeciw ___ (kamery). Kto jest za ___ (remont)?",
  [["windą"], ["kamerom"], ["remontem"]],
);
b.mc(
  "pl-es-b1-u5b-przeciw",
  "structure",
  "«Estoy en contra del ascensor.» ¿Qué eliges?",
  "Przeciw + dativo.",
  ["Jestem przeciw windzie.", "Jestem przeciw windę.", "Jestem przeciw windą."],
);
b.gap(
  "pl-es-b1-u5b-gap-past",
  "structure",
  "Completa con głosować o być en pasado: ¿-li o -ły?",
  "Basta un hombre en el grupo para -li.",
  "Sąsiedzi ___ za. Sąsiadki ___ za. Halina i Javier ___ za. Panie z trzeciego piętra ___ przeciw.",
  [["głosowali"], ["głosowały"], ["byli"], ["były"]],
);
b.mc(
  "pl-es-b1-u5b-mieli",
  "structure",
  "«Las vecinas tenían razón.» ¿Qué eliges?",
  "Verbos en -eć: delante de -ły la e pasa a a.",
  ["Sąsiadki miały rację.", "Sąsiadki mieły rację.", "Sąsiadki mieli rację."],
);
b.tf(
  "pl-es-b1-u5b-mixed",
  "structure",
  "Kasia, Magda y Tomek: el pasado correcto es były.",
  "Con un hombre en el grupo: byli.",
  false,
);
b.order(
  "pl-es-b1-u5b-order-list",
  "structure",
  "Ordena la enumeración de argumentos.",
  "En primer lugar, en segundo lugar, por último.",
  ["Po pierwsze, jest drogo;", "po drugie, remont trwa długo;", "na koniec, mieszkam na parterze."],
);
b.order(
  "pl-es-b1-u5b-order-sides",
  "structure",
  "Ordena: Por un lado, es mucho dinero; por otro, la señora Halina tiene 82 años.",
  "Primero z jednej strony, luego z drugiej strony.",
  ["Z jednej strony", "to dużo pieniędzy,", "z drugiej strony", "pani Halina ma 82 lata."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u5b-translate-however",
  "transform",
  "Escribe en polaco: Lo entiendo. Sin embargo, es mucho dinero.",
  "Jednak puede abrir la frase.",
  ["Rozumiem. Jednak to dużo pieniędzy.", "Rozumiem. To jednak dużo pieniędzy."],
);
b.ta(
  "pl-es-b1-u5b-join-although",
  "transform",
  "Une en una frase empezando por Chociaż: Jest drogo. Zrobimy to.",
  "Chociaż + frase, coma, frase principal.",
  ["Chociaż jest drogo, zrobimy to."],
);
b.ta(
  "pl-es-b1-u5b-join-consequence",
  "transform",
  "Une en una frase con więc: Nie ma windy. Pani Halina nie wychodzi z domu.",
  "Więc va en medio, tras una coma.",
  ["Nie ma windy, więc pani Halina nie wychodzi z domu."],
);
b.ta(
  "pl-es-b1-u5b-translate-favour",
  "transform",
  "Escribe en polaco: Estoy a favor del ascensor.",
  "Za + instrumental.",
  ["Jestem za windą."],
);
b.ta(
  "pl-es-b1-u5b-to-masculine",
  "transform",
  "Pasa al plural masculino personal: Sąsiadki zdecydowały.",
  "Sąsiadka → sąsiad; -ły → -li.",
  ["Sąsiedzi zdecydowali."],
);
b.ta(
  "pl-es-b1-u5b-translate-summary",
  "transform",
  "Escribe en polaco: En resumen: es una buena inversión.",
  "Podsumowując.",
  ["Podsumowując: to dobra inwestycja.", "Podsumowując, to dobra inwestycja."],
);
// SONAR
b.mc(
  "pl-es-b1-u5b-sound-natomiast",
  "sound",
  "¿Dónde cae el acento en natomiast?",
  "Ia es una sola sílaba: na-to-miast.",
  ["na-TO-miast", "na-to-MIAST", "NA-to-miast"],
);
b.mc(
  "pl-es-b1-u5b-sound-dlatego",
  "sound",
  "¿Dónde cae el acento en dlatego?",
  "Penúltima sílaba, como casi siempre.",
  ["dla-TE-go", "DLA-te-go", "dla-te-GO"],
);
b.tf(
  "pl-es-b1-u5b-sound-syllables",
  "sound",
  "Natomiast tiene cuatro sílabas: na-to-mi-ast.",
  "La i solo ablanda la m: na-to-miast.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u5b-culture-votes",
  "culture",
  "En una wspólnota mieszkaniowa, ¿cómo se cuentan por ley los votos?",
  "Quien tiene un piso más grande pesa más.",
  [
    "Según la cuota de cada propietario.",
    "Un voto por persona que vive en el edificio.",
    "Decide solo el presidente.",
  ],
);
b.mc(
  "pl-es-b1-u5b-culture-address",
  "culture",
  "¿Cómo se dirige Javier al señor Zbigniew?",
  "Pan + nombre en vocativo, a menudo en diminutivo.",
  ["Panie Zbyszku.", "Zbigniew, ty.", "Kolego Zbigniewie."],
);
b.tf(
  "pl-es-b1-u5b-read-listen",
  "culture",
  "Texto Jak wygrać dyskusję: el primer consejo es hablar más alto que los demás.",
  "Po pierwsze, słuchaj.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u5b-write-forum",
  "express",
  "Escribe un mensaje al grupo de vecinos: ¿se pueden dejar las bicis en el portal?",
  "Comprueba: z jednej / z drugiej strony, una enumeración, jednak o natomiast, dlatego y podsumowując.",
  "Dzień dobry, sąsiedzi. W sprawie rowerów na klatce schodowej widzę to tak. Z jednej strony to prawda, że przeszkadzają: korytarz jest wąski i pani Halina prawie nie może przejść. Z drugiej strony wielu z nas nie ma miejsca w mieszkaniu. Na podwórku jest wolne miejsce, jednak nie ma tam dachu. Dach nie jest drogi, dlatego proponuję dwie rzeczy: po pierwsze, wynieść rowery z klatki; po drugie, zrobić daszek na podwórku. Podsumowując: wszyscy będą zadowoleni.",
  ["dos caras", "enumeración", "oposición", "conclusión y resumen"],
  55,
  130,
  9,
);
b.write(
  "pl-es-b1-u5b-write-vote",
  "express",
  "Cuéntale a un amigo cómo fue la votación de las cámaras en tu edificio.",
  "Comprueba: quién estaba za y przeciw (con el caso correcto), pasado en -li / -ły, mimo że, natomiast y una conclusión.",
  "Wczoraj mieliśmy zebranie wspólnoty. Głosowaliśmy w sprawie kamer na klatce schodowej. Starsze panie były za kamerami, bo w zeszłym miesiącu ktoś ukradł dwa rowery. Studenci z trzeciego piętra natomiast byli przeciw kamerom. Mówili, że nie chcą, żeby ktoś ich oglądał. Mimo że dyskusja trwała dwie godziny, wszyscy zostali do końca. W końcu sąsiedzi zdecydowali: kamery będą tylko przy wejściu.",
  ["za i przeciw", "pasado -li / -ły", "mimo że i natomiast", "conclusión"],
  50,
  120,
  9,
);
console.log("B1 5B", b.save(), "unit 5 total", renumber(5, PL));
