// Polish for Spanish speakers — B1 unit 6B (Gdzie on może być?: pewnie, chyba, może, musi for deduction, ze + number) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-6b.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u6-station.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(6, "pl-es-b1-unit-6-guesses", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u6b-listen-problem",
  "perceive",
  "Diálogo: ¿qué problema tienen los amigos?",
  "Jest za dwadzieścia siódma, a Javiera nie ma.",
  [
    "Javier no llega y el tren sale pronto.",
    "El tren está cancelado.",
    "Han perdido los billetes.",
  ],
);
b.mc(
  "pl-es-b1-u6b-listen-tomek",
  "perceive",
  "Diálogo: ¿qué supone Tomek al principio?",
  "Pewnie jest w tramwaju.",
  ["Que Javier está en el tranvía.", "Que Javier está enfermo.", "Que Javier ya está en el tren."],
);
b.mc(
  "pl-es-b1-u6b-listen-magda",
  "perceive",
  "Diálogo: según Magda, ¿por qué no contesta Javier?",
  "Może rozładował mu się telefon.",
  ["Quizás se ha quedado sin batería.", "Está enfadado.", "Está en el cine."],
);
b.tf(
  "pl-es-b1-u6b-listen-cafe",
  "perceive",
  "Diálogo: Kasia encuentra a Javier en la cafetería.",
  "W kawiarni go nie ma.",
  false,
);
b.mc(
  "pl-es-b1-u6b-listen-where",
  "perceive",
  "Diálogo: ¿dónde está Javier de verdad?",
  "Na dworcu, przy busach do Zakopanego!",
  ["Junto a los autobuses a Zakopane.", "En su casa, en la cama.", "Ya en Zakopane."],
);
b.mc(
  "pl-es-b1-u6b-listen-end",
  "perceive",
  "Diálogo: ¿cómo acaba la historia?",
  "Jest! Ale chyba zgubił po drodze czapkę.",
  ["Javier llega, pero sin gorro.", "Javier pierde el tren.", "Todos se van en autobús."],
);
// CONECTAR
b.match(
  "pl-es-b1-u6b-match-certainty",
  "connect",
  "Une cada frase con su significado.",
  "De la certeza a la duda.",
  [
    ["Na pewno jest w domu.", "Seguro que está en casa."],
    ["Musi być w domu.", "Debe de estar en casa."],
    ["Pewnie jest w domu.", "Estará en casa."],
    ["Może jest w domu.", "A lo mejor está en casa."],
  ],
);
b.match(
  "pl-es-b1-u6b-match-station",
  "connect",
  "Une cada palabra con su traducción.",
  "En la estación.",
  [
    ["peron", "andén"],
    ["tor", "vía"],
    ["dworzec", "estación"],
    ["zdążyć", "llegar a tiempo"],
  ],
);
b.mc(
  "pl-es-b1-u6b-pewnie-alone",
  "connect",
  "Un amigo pregunta: Idziesz z nami? Contestas Pewnie! ¿Qué significa?",
  "Sola, en respuesta, pewnie es otra cosa.",
  ["¡Claro!", "Probablemente no.", "No lo sé."],
);
b.mc(
  "pl-es-b1-u6b-chyba-joke",
  "connect",
  "¿Qué significa Chyba żartujesz?",
  "Chyba + duda irónica.",
  ["Estarás de broma.", "Seguro que es verdad.", "Cuéntame un chiste."],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u6b-estara",
  "structure",
  "«Estará en el tranvía» (ahora). ¿Qué eliges?",
  "El polaco no cambia el tiempo: añade una palabra.",
  ["Pewnie jest w tramwaju.", "Będzie w tramwaju.", "Pewnie był w tramwaju."],
);
b.gap(
  "pl-es-b1-u6b-gap-degree",
  "structure",
  "Completa con na pewno, pewnie, chyba.",
  "100 %, probable, creo que sí.",
  "Widziałem go przed chwilą, ___ jest w domu. Zwykle o tej porze śpi, więc ___ śpi. Nie jestem pewna, ale ___ wyszedł.",
  [["na pewno"], ["pewnie"], ["chyba"]],
);
b.mc(
  "pl-es-b1-u6b-musi-deduction",
  "structure",
  "¿En qué frase musieć es una deducción?",
  "Musi być = debe de estar.",
  ["Musi być gdzieś blisko.", "Musisz być na dworcu o siódmej.", "Musimy kupić bilety."],
);
b.gap(
  "pl-es-b1-u6b-gap-musial",
  "structure",
  "Completa la deducción sobre el pasado: musieć (on), musieć (ona), zapomnieć, zaspać.",
  "Musiał / musiała + infinitivo.",
  "Nie przyszedł. ___ ___. Nie zadzwoniła. ___ ___.",
  [["Musiał", "musiał"], ["zaspać"], ["Musiała", "musiała"], ["zapomnieć"]],
);
b.mc(
  "pl-es-b1-u6b-musial-inf",
  "structure",
  "«Se le habrá olvidado, seguro» (a él). ¿Qué eliges?",
  "El pasado lo lleva musieć; el otro verbo, en infinitivo.",
  ["Musiał zapomnieć.", "Musi zapomniał.", "Musiał zapomniał."],
);
b.gap(
  "pl-es-b1-u6b-gap-approx",
  "structure",
  "Completa con z o ze.",
  "Ze delante de grupos difíciles de consonantes.",
  "Ma ___ trzydzieści lat. Do dworca jest ___ trzysta metrów. Jedziemy tam ___ godzinę.",
  [["ze"], ["ze"], ["z"]],
);
b.mc(
  "pl-es-b1-u6b-age",
  "structure",
  "«Tendrá unos cuarenta años.» ¿Qué eliges?",
  "Może mieć + ze + cifra.",
  [
    "Może mieć ze czterdzieści lat.",
    "Będzie miał czterdzieści lata.",
    "Ma ze czterdziestu lat pewnie na pewno.",
  ],
);
b.tf(
  "pl-es-b1-u6b-chyba-na-pewno",
  "structure",
  "Chyba na pewno jest w domu es una buena frase en polaco.",
  "Chyba y na pewno dicen cosas opuestas.",
  false,
);
b.mc(
  "pl-es-b1-u6b-raczej",
  "structure",
  "«Me parece que no va a venir.» ¿Qué eliges?",
  "Raczej nie: más bien no.",
  ["Raczej nie przyjdzie.", "Na pewno przyjdzie.", "Raczej przyjdzie na pewno."],
);
b.order(
  "pl-es-b1-u6b-order-guess",
  "structure",
  "Ordena: Debe de estar cerca de la estación.",
  "Musi + być + dónde.",
  ["Musi", "być", "gdzieś", "blisko dworca."],
);
b.order(
  "pl-es-b1-u6b-order-question",
  "structure",
  "Ordena: ¿Dónde estará?",
  "Gdzie + on + może + być.",
  ["Gdzie", "on", "może", "być?"],
);
b.mc(
  "pl-es-b1-u6b-bus",
  "connect",
  "En el diálogo, ¿qué es un bus?",
  "No es el autobús de la ciudad.",
  ["Un microbús que une ciudades y pueblos.", "El tranvía de Cracovia.", "Un tren rápido."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u6b-to-guess",
  "transform",
  "Convierte en suposición con pewnie: Jest w pracy.",
  "Pewnie delante; el verbo no cambia.",
  ["Pewnie jest w pracy."],
);
b.ta(
  "pl-es-b1-u6b-to-deduction",
  "transform",
  "Convierte en deducción con musiał: Zaspał.",
  "Musiał + infinitivo.",
  ["Musiał zaspać."],
);
b.ta(
  "pl-es-b1-u6b-translate-age",
  "transform",
  "Escribe en polaco: Tendrá unos treinta años. (empieza por Może)",
  "Może mieć ze…",
  ["Może mieć ze trzydzieści lat."],
);
b.ta(
  "pl-es-b1-u6b-translate-maybe",
  "transform",
  "Escribe en polaco con może: A lo mejor está enferma.",
  "Może + presente.",
  ["Może jest chora."],
);
b.ta(
  "pl-es-b1-u6b-translate-sure",
  "transform",
  "Escribe en polaco: Seguro que tiene hambre. (él)",
  "Na pewno.",
  ["Na pewno jest głodny."],
);
b.ta(
  "pl-es-b1-u6b-translate-in-time",
  "transform",
  "Escribe en polaco: Seguramente llegará a tiempo. (él, empieza por Pewnie)",
  "Zdążyć en futuro perfectivo.",
  ["Pewnie zdąży."],
);
// SONAR
b.mc("pl-es-b1-u6b-sound-chyba", "sound", "¿Cómo suena la ch de chyba?", "Como la j de jamón.", [
  "Como la j española.",
  "Como la ch española.",
  "Como la k.",
]);
b.mc("pl-es-b1-u6b-sound-pewnie", "sound", "¿Cómo suena pewnie, más o menos?", "Ni = ñ; w = v.", [
  "[PEV-ñe]",
  "[PEU-nie]",
  "[pe-UÍ-ne]",
]);
b.tf(
  "pl-es-b1-u6b-sound-raczej",
  "sound",
  "En raczej, el acento cae en la última sílaba: ra-CZEJ.",
  "Penúltima, como casi siempre: RA-czej.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u6b-culture-kwadrans",
  "culture",
  "¿Qué es el kwadrans akademicki?",
  "Una tradición universitaria.",
  [
    "Los quince minutos que se espera al profesor antes de irse.",
    "La pausa del café entre clases.",
    "Un examen de un cuarto de hora.",
  ],
);
b.mc(
  "pl-es-b1-u6b-culture-zaraz",
  "culture",
  "Un amigo escribe Zaraz będę. ¿Qué puede significar en la práctica?",
  "Llego enseguida… o todavía estoy en casa.",
  ["Que aún tardará un poco.", "Que ya está en la puerta.", "Que no va a venir."],
);
b.tf(
  "pl-es-b1-u6b-read-pilot",
  "culture",
  "Texto Tajemnica sąsiada z piątego piętra: el vecino resulta ser panadero.",
  "Jestem pilotem.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u6b-write-mystery",
  "express",
  "Tu compañera no ha venido hoy a clase y no contesta. Escribe un mensaje al grupo con tus suposiciones.",
  "Comprueba: pewnie, chyba, może, musiała + infinitivo y na pewno.",
  "Czy ktoś wie coś o Kasi? Nie przyszła dziś na zajęcia i nie odbiera telefonu. Pewnie jest chora, bo wczoraj bardzo kaszlała. Albo musiała zaspać, bo uczyła się do trzeciej w nocy. Może rozładował jej się telefon, jak zawsze. Chyba miała dziś też wizytę u lekarza. Na pewno to nic poważnego, ale jeśli ktoś mieszka blisko, mógłby do niej zajrzeć?",
  ["pewnie / chyba / może", "musiała + infinitivo", "na pewno", "petición final"],
  45,
  110,
  9,
);
b.write(
  "pl-es-b1-u6b-write-photo",
  "express",
  "Describe la foto de una desconocida en un tren: adivina quién es, cuántos años tiene, adónde va y qué ha hecho antes.",
  "Comprueba: może mieć ze… lat, pewnie, chyba, musi / musiała + infinitivo y może.",
  "Kobieta na zdjęciu może mieć ze sześćdziesiąt lat. Ma elegancki kostium i teczkę, więc pewnie jest prawniczką albo nauczycielką. Chyba jedzie do Warszawy, bo czyta warszawską gazetę. Musi być bardzo zmęczona, bo ma prawie zamknięte oczy. Musiała pracować całą noc. Może jedzie do córki albo do wnuków. A może po prostu chce spać trzy godziny bez telefonu.",
  ["ze + cifra", "pewnie / chyba", "musi / musiała", "może"],
  45,
  110,
  9,
);
console.log("B1 6B", b.save(), "unit 6 total", renumber(6, PL));
