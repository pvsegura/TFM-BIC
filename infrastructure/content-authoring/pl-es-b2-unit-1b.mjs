// Polish for Spanish speakers — B2 unit 1B (Gdyby tylko…: impossible wishes; oby for possible wishes, szkoda, że, gdyby tylko /
// gdyby tak, chciałbym, żeby, marzy mi się + nominative) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-1b.mjs
// Draft until pl B2 has at least four lessons (shipped-content.test.ts). No image block until b2-u1-monday.png
// (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "draft" };
const b = kit(1, "pl-es-b2-unit-1-wishes", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u1b-listen-tomek",
  "perceive",
  "Diálogo: ¿qué desea Tomek al principio?",
  "Co za poniedziałek!",
  ["Que fuera viernes.", "Que dejara de llover.", "Un aumento de sueldo."],
);
b.mc("pl-es-b2-u1b-listen-office", "perceive", "Diálogo: ¿con qué sueña Tomek?", "Marzy mi się…", [
  "Con una oficina en la playa.",
  "Con trabajar desde casa.",
  "Con mudarse a Valencia.",
]);
b.mc(
  "pl-es-b2-u1b-listen-answer",
  "perceive",
  "Diálogo: ¿cuándo tendrá Lucía noticias de Varsovia?",
  "Odezwą się…",
  ["Esta semana.", "Mañana.", "Dentro de un mes."],
);
b.mc(
  "pl-es-b2-u1b-listen-parents",
  "perceive",
  "Diálogo: ¿por qué le gustaría a Lucía que sus padres hablaran polaco?",
  "Żeby mogli mnie sami odwiedzać…",
  [
    "Para que pudieran visitarla solos sin perderse.",
    "Para hablar con Tomek.",
    "Para trabajar en Polonia.",
  ],
);
b.tf(
  "pl-es-b2-u1b-listen-boss",
  "perceive",
  "Diálogo: la señora Nowicka les da el viernes libre.",
  "Sama bym chciała…",
  false,
);
b.mc(
  "pl-es-b2-u1b-listen-churros",
  "perceive",
  "Diálogo: ¿qué le promete Lucía a Tomek si se va?",
  "Nauczyłabym cię…",
  ["Enseñarle a hacer churros.", "Volver cada semana.", "Dejarle su mesa."],
);
// CONECTAR
b.match(
  "pl-es-b2-u1b-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["marzyć na jawie", "soñar despierto"],
    ["wolny dzień", "día libre"],
    ["odezwać się", "dar señales"],
    ["Kto by nie chciał!", "¡Quién pudiera!"],
  ],
);
b.mc(
  "pl-es-b2-u1b-udac-sie",
  "connect",
  "«¡Ojalá te salga bien!» ¿Qué eliges?",
  "Udać się + dativo.",
  ["Oby ci się udało!", "Obyś się udał!", "Oby ty się udało!"],
);
b.mc("pl-es-b2-u1b-sciety", "connect", "¿Qué significa marzenie ściętej głowy?", "Un sueño que…", [
  "Un sueño imposible.",
  "Una pesadilla.",
  "Un sueño muy bonito.",
]);
b.mc("pl-es-b2-u1b-sama", "connect", "¿Qué expresa Sama bym chciała?", "Ironía.", [
  "«Ya me gustaría a mí».",
  "«Lo quiero hacer sola».",
  "«No quiero nada».",
]);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u1b-impossible",
  "structure",
  "Es lunes. «Ojalá fuera viernes.» ¿Qué eliges?",
  "Imposible: szkoda, że.",
  ["Szkoda, że to nie piątek.", "Oby był piątek.", "Szkoda, że to nie byłby piątek."],
);
b.mc(
  "pl-es-b2-u1b-possible",
  "structure",
  "«Ojalá me llamen esta semana.» (es posible) ¿Qué eliges?",
  "Posible: oby + pasado.",
  [
    "Oby zadzwonili w tym tygodniu.",
    "Oby zadzwonią w tym tygodniu.",
    "Szkoda, że nie dzwonią w tym tygodniu.",
  ],
);
b.mc(
  "pl-es-b2-u1b-which-impossible",
  "structure",
  "¿Qué deseo es imposible para quien lo dice?",
  "Szkoda, że…",
  [
    "Szkoda, że moi rodzice nie mówią po polsku.",
    "Oby rodzice przyjechali w maju.",
    "Oby była ładna pogoda w sobotę.",
  ],
);
b.gap(
  "pl-es-b2-u1b-gap-szkoda",
  "structure",
  "Completa con el indicativo: być (ty, presente), mieć (yo, presente), mieszkać (nosotros, presente).",
  "Szkoda, że + indicativo.",
  "Szkoda, że cię tu nie ___. Szkoda, że nie ___ więcej urlopu. Szkoda, że nie ___ nad morzem.",
  [["ma"], ["mam"], ["mieszkamy"]],
);
b.mc(
  "pl-es-b2-u1b-gdyby-tylko",
  "structure",
  "«¡Ojalá no lloviera!» ¿Qué eliges?",
  "Gdyby tylko + pasado.",
  ["Gdyby tylko nie padało!", "Gdyby tylko nie pada!", "Gdyby tylko nie padałoby!"],
);
b.mc(
  "pl-es-b2-u1b-zeby",
  "structure",
  "«Me gustaría que mis padres vivieran más cerca» (mujer). ¿Qué eliges?",
  "Chciałabym, żeby + pasado.",
  [
    "Chciałabym, żeby rodzice mieszkali bliżej.",
    "Chciałabym, że rodzice mieszkają bliżej.",
    "Chciałabym, żeby rodzice mieszkają bliżej.",
  ],
);
b.gap(
  "pl-es-b2-u1b-gap-oby",
  "structure",
  "Completa oby con la persona: tú (hombre), vosotros, ellos.",
  "La terminación va en oby.",
  "___ zdał ten egzamin! ___ wrócili szczęśliwie! ___ zadzwonili jutro!",
  [["Obyś"], ["Obyście"], ["Oby"]],
);
b.mc(
  "pl-es-b2-u1b-marzy-mi-sie",
  "structure",
  "«Sueño con unas vacaciones.» ¿Qué eliges?",
  "Marzy mi się + nominativo.",
  ["Marzy mi się urlop.", "Marzę mi się urlop.", "Marzy mi się o urlopie."],
);
b.gap(
  "pl-es-b2-u1b-gap-marzy",
  "structure",
  "Completa con la forma correcta: marzy, marzę, marzyła.",
  "Dos construcciones.",
  "___ o domu nad morzem. ___ mi się dom w górach. Kiedyś ___ mi się podróż do Japonii.",
  [["Marzę"], ["Marzy"], ["marzyła"]],
);
b.tf(
  "pl-es-b2-u1b-szkoda-indicative",
  "structure",
  "Detrás de szkoda, że el verbo va en condicional: Szkoda, że nie byłbyś tutaj.",
  "Indicativo.",
  false,
);
b.order("pl-es-b2-u1b-order-szkoda", "structure", "Ordena: Ojalá estuvieras aquí.", "Szkoda, że…", [
  "Szkoda,",
  "że cię",
  "tu nie ma.",
]);
b.order(
  "pl-es-b2-u1b-order-gdyby-tak",
  "structure",
  "Ordena: Si usted nos diera el viernes libre…",
  "Gdyby tak…",
  ["Gdyby tak", "dała nam pani", "wolny piątek…"],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u1b-to-impossible",
  "transform",
  "Sabes que no tienes tiempo. Transforma con szkoda, że: Oby miał czas.",
  "Szkoda, że nie…",
  ["Szkoda, że nie mam czasu."],
);
b.ta(
  "pl-es-b2-u1b-to-zeby",
  "transform",
  "Transforma para que se refiera a tu hermano (hombre que habla): Chciałbym studiować w Madrycie. (mój brat)",
  "Chciałbym, żeby…",
  ["Chciałbym, żeby mój brat studiował w Madrycie."],
);
b.ta(
  "pl-es-b2-u1b-translate-here",
  "transform",
  "Dilo en polaco con szkoda, że: Ojalá estuvieras aquí.",
  "Szkoda, że cię…",
  ["Szkoda, że cię tu nie ma.", "Szkoda, że cię tutaj nie ma.", "Szkoda, że nie ma cię tutaj."],
);
b.ta(
  "pl-es-b2-u1b-translate-luck",
  "transform",
  "Dilo en polaco a un amigo antes de un examen: ¡Ojalá apruebes!",
  "Obyś…",
  ["Obyś zdał!", "Obyś zdał egzamin!", "Oby ci się udało!"],
);
b.ta(
  "pl-es-b2-u1b-fix-error",
  "transform",
  "Corrige el error: Oby jutro będzie ładna pogoda.",
  "Oby + pasado.",
  ["Oby jutro była ładna pogoda."],
);
b.ta(
  "pl-es-b2-u1b-translate-dream",
  "transform",
  "Dilo en polaco con marzy mi się: Sueño con una casa con jardín.",
  "Marzy mi się + nominativo.",
  ["Marzy mi się dom z ogrodem."],
);
// SONAR
b.mc("pl-es-b2-u1b-sound-oby", "sound", "¿Dónde va el acento en oby y obyś?", "Primera sílaba.", [
  "[O-by], [O-byś]",
  "[o-BY], [o-BYŚ]",
  "[O-by], [o-BYŚ]",
]);
b.mc("pl-es-b2-u1b-sound-szkoda", "sound", "¿Cómo suena el principio de szkoda?", "Sz.", [
  "[shk-], como la sh inglesa.",
  "[sk-], como en «escoba».",
  "[ch-], como en «chocolate».",
]);
b.tf(
  "pl-es-b2-u1b-sound-sigh",
  "sound",
  "Las frases con gdyby tylko… a menudo quedan sin terminar y la voz baja despacio.",
  "Un suspiro.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u1b-culture-sunday",
  "culture",
  "Texto: ¿qué le pasa a Carmen los domingos por la mañana?",
  "Gdyby tylko sklepy były otwarte…",
  ["Se encuentra las tiendas cerradas.", "Se pierde en Gdansk.", "Trabaja en una tienda."],
);
b.mc(
  "pl-es-b2-u1b-culture-reverse",
  "culture",
  "Texto: ¿qué lista escribiría Carmen si viviera en Málaga?",
  "Odwrotną listę.",
  [
    "La contraria: nieve en enero, pierogi en cada esquina.",
    "La misma lista.",
    "Ninguna, sería feliz.",
  ],
);
b.tf(
  "pl-es-b2-u1b-culture-gdansk",
  "culture",
  "En Gdansk, en diciembre, el sol se pone hacia las tres y media de la tarde.",
  "El invierno del Báltico.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u1b-write-list",
  "express",
  "Escribe en polaco tu lista de deseos: tres posibles este año y tres imposibles. Añade un deseo sobre otra persona.",
  "Comprueba: oby + pasado para los posibles, szkoda, że / gdyby tylko para los imposibles, chciałbym / chciałabym, żeby + pasado.",
  "W tym roku: oby udało mi się zdać egzamin B2, obym znalazła mieszkanie z balkonem i oby siostra przyjechała do mnie latem. Mam też niemożliwe marzenia: szkoda, że doba ma tylko dwadzieścia cztery godziny, gdyby tylko morze było pięć minut od domu, i szkoda, że babci nie ma już z nami. I chciałabym, żeby moi przyjaciele z Hiszpanii odwiedzali mnie częściej.",
  ["oby + pasado", "szkoda, że / gdyby tylko", "chciałbym, żeby", "seis deseos"],
  50,
  100,
  9,
);
b.write(
  "pl-es-b2-u1b-write-message",
  "express",
  "Escribe un mensaje a un amigo que vive lejos: dile que lo echas de menos, qué te gustaría y qué plan posible tenéis.",
  "Comprueba: szkoda, że cię tu nie ma, chciałbym / chciałabym, żeby…, marzy mi się…, oby + pasado para el plan real.",
  "Cześć, Kasiu! Dziś przechodziłam obok naszej ulubionej kawiarni i pomyślałam o tobie. Szkoda, że cię tu nie ma: chciałabym, żebyśmy znowu piły razem kawę jak kiedyś. Marzy mi się wspólny weekend w górach, ale to chyba marzenie ściętej głowy. Dobra wiadomość: w kwietniu mam urlop. Oby udało mi się znaleźć tani lot do Krakowa! Tęsknię! Lucía",
  ["szkoda, że cię tu nie ma", "chciałabym, żeby", "marzy mi się", "oby + pasado"],
  50,
  100,
  9,
);
console.log("B2 1B", b.save(), "unit 1 total", renumber(1, PL));
