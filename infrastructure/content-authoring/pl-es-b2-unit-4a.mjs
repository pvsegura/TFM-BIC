// Polish for Spanish speakers — B2 unit 4A (Naszukałam się…: processes and prefixes with nuance; po-, prze-, wy- się,
// na- się, roz- się, za-, do-; od + genitive with the present) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-4a.mjs
// No image block until b2-u4-terrace.webp (shared with the es course) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(4, "pl-es-b2-unit-4-processes", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u4a-listen-search",
  "perceive",
  "Diálogo: ¿desde cuándo busca trabajo Kasia?",
  "Od czterech miesięcy.",
  ["Desde hace cuatro meses.", "Desde hace dos semanas.", "Desde hace un año."],
);
b.mc(
  "pl-es-b2-u4a-listen-cvs",
  "perceive",
  "Diálogo: ¿cuántas empresas la han llamado?",
  "Zadzwonili tylko…",
  ["Solo dos.", "Más de cincuenta.", "Ninguna."],
);
b.mc(
  "pl-es-b2-u4a-listen-interview",
  "perceive",
  "Diálogo: ¿qué pasó en la segunda entrevista?",
  "Rozgadaliśmy się…",
  [
    "Se pusieron a hablar de fútbol y pasaron media hora hablando.",
    "Le ofrecieron prácticas sin sueldo.",
    "No vino nadie.",
  ],
);
b.mc(
  "pl-es-b2-u4a-listen-cried",
  "perceive",
  "Diálogo: ¿qué le pasó a Kasia ayer?",
  "Rozpłakałam się.",
  ["Se echó a llorar.", "Se puso enferma.", "Se enamoró."],
);
b.tf(
  "pl-es-b2-u4a-listen-slept",
  "perceive",
  "Diálogo: Kasia ha dormido diez horas seguidas en el sofá de Lucía.",
  "Przespałam dziesięć godzin.",
  true,
);
b.mc(
  "pl-es-b2-u4a-listen-offer",
  "perceive",
  "Diálogo: ¿qué noticia tiene Lucía para Kasia?",
  "Moja firma od kilku tygodni…",
  [
    "Su empresa lleva semanas buscando traductores.",
    "Su empresa cierra.",
    "Un vecino alquila un piso.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b2-u4a-match-vocab",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["oferta pracy", "oferta de empleo"],
    ["rozmowa kwalifikacyjna", "entrevista de trabajo"],
    ["bezpłatny staż", "prácticas sin sueldo"],
    ["zaczynać od zera", "empezar de cero"],
  ],
);
b.mc("pl-es-b2-u4a-plecy", "connect", "¿Qué significa On ma plecy?", "Literalmente «espalda».", [
  "Tiene contactos que le ayudan (enchufe).",
  "Le duele la espalda.",
  "Es muy fuerte.",
]);
b.mc(
  "pl-es-b2-u4a-urzad",
  "connect",
  "¿Dónde se registra en Polonia alguien que busca trabajo?",
  "Urząd…",
  ["En el urząd pracy.", "En el urząd skarbowy.", "En el urząd stanu cywilnego."],
);
b.tf(
  "pl-es-b2-u4a-rodo",
  "connect",
  "En Polonia muchos CV terminan con una cláusula de consentimiento para el tratamiento de datos (klauzula RODO).",
  "RODO.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u4a-od",
  "structure",
  "«Llevo tres años aprendiendo español.» ¿Qué eliges?",
  "Od + genitivo + presente.",
  [
    "Uczę się hiszpańskiego od trzech lat.",
    "Uczyłem się hiszpańskiego od trzech lat.",
    "Uczę się hiszpańskiego przez trzy lata temu.",
  ],
);
b.mc("pl-es-b2-u4a-od-nie", "structure", "«Llevo un mes sin fumar.» ¿Qué eliges?", "Od… nie…", [
  "Od miesiąca nie palę.",
  "Od miesiąca bez palę.",
  "Miesiąc temu nie palę.",
]);
b.match(
  "pl-es-b2-u4a-match-prefixes",
  "structure",
  "Une cada prefijo con su matiz.",
  "Siete prefijos.",
  [
    ["po-", "un rato, un poco"],
    ["prze-", "todo un periodo"],
    ["na- się", "hasta hartarse"],
    ["do-", "hasta el final"],
  ],
);
b.match(
  "pl-es-b2-u4a-match-verbs",
  "structure",
  "Une cada verbo con su traducción.",
  "Verbos con prefijo.",
  [
    ["rozpłakać się", "echarse a llorar"],
    ["wyspać się", "dormir lo suficiente"],
    ["zakochać się", "enamorarse"],
    ["doczytać", "leer hasta el final"],
  ],
);
b.mc(
  "pl-es-b2-u4a-po",
  "structure",
  "«Voy a leer un rato antes de dormir.» ¿Qué eliges?",
  "Po-: un rato.",
  [
    "Poczytam trochę przed snem.",
    "Przeczytam trochę przed snem.",
    "Naczytam się trochę przed snem.",
  ],
);
b.mc(
  "pl-es-b2-u4a-prze",
  "structure",
  "«Trabajé cinco años en esa empresa» (mujer). ¿Qué eliges?",
  "Prze- + periodo en acusativo.",
  [
    "Przepracowałam w tej firmie pięć lat.",
    "Przepracowałam w tej firmie od pięciu lat.",
    "Popracowałam w tej firmie pięć lat.",
  ],
);
b.gap(
  "pl-es-b2-u4a-gap-sie",
  "structure",
  "Completa con la forma de pasado (mujer): wyspać się, naczekać się, rozgadać się.",
  "Con się.",
  "W sobotę w końcu się ___. ___ się na autobus pół godziny. Na imprezie tak się ___, że nie mogłam przestać.",
  [["wyspałam"], ["Naczekałam"], ["rozgadałam"]],
);
b.gap(
  "pl-es-b2-u4a-gap-choose",
  "structure",
  "Completa con el prefijo: po, prze, do.",
  "Un rato, todo un periodo, hasta el final.",
  "___spacerowaliśmy trochę po parku. ___spałam całą noc bez przerwy. Muszę ___czytać ten raport do jutra.",
  [["Po"], ["Prze"], ["do"]],
);
b.tf(
  "pl-es-b2-u4a-naszukac",
  "structure",
  "Naszukałam pracy es correcto, sin się.",
  "Na- + się.",
  false,
);
b.tf(
  "pl-es-b2-u4a-zachorowac",
  "structure",
  "Zachorować significa «caer enfermo, ponerse enfermo».",
  "Za-: empezar de golpe.",
  true,
);
b.order(
  "pl-es-b2-u4a-order-od",
  "structure",
  "Ordena: Llevo dos semanas sin dormir bien.",
  "Od… nie…",
  ["Od dwóch tygodni", "nie śpię", "dobrze."],
);
b.order(
  "pl-es-b2-u4a-order-na",
  "structure",
  "Ordena: He buscado ofertas en internet hasta hartarme (mujer).",
  "Naszukać się + genitivo.",
  ["Naszukałam się", "ofert", "w internecie."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u4a-to-od",
  "transform",
  "Transforma con od: Zacząłem pracować w tej firmie sześć lat temu i nadal tu pracuję.",
  "Od + genitivo + presente.",
  ["Pracuję w tej firmie od sześciu lat.", "Od sześciu lat pracuję w tej firmie."],
);
b.ta(
  "pl-es-b2-u4a-to-prze",
  "transform",
  "Transforma con prze-: Mieszkałam w Madrycie przez dziesięć lat (ya no vivo allí).",
  "Przemieszkać + periodo.",
  ["Przemieszkałam w Madrycie dziesięć lat.", "Przemieszkałam dziesięć lat w Madrycie."],
);
b.ta(
  "pl-es-b2-u4a-to-wy",
  "transform",
  "Dilo con un verbo con wy- się (hombre): Spałem tak długo, jak potrzebowałem.",
  "Wyspać się.",
  ["Wyspałem się."],
);
b.ta(
  "pl-es-b2-u4a-translate-burst",
  "transform",
  "Dilo en polaco (mujer): Cuando lo vi, me eché a reír.",
  "Roześmiać się.",
  [
    "Kiedy to zobaczyłam, roześmiałam się.",
    "Kiedy go zobaczyłam, roześmiałam się.",
    "Gdy to zobaczyłam, roześmiałam się.",
  ],
);
b.ta(
  "pl-es-b2-u4a-translate-finish",
  "transform",
  "Dilo en polaco: Termina de beber tu café y vamos.",
  "Do-.",
  ["Dopij kawę i chodźmy.", "Dopij swoją kawę i chodźmy.", "Dopij kawę i idziemy."],
);
b.ta(
  "pl-es-b2-u4a-fix-error",
  "transform",
  "Corrige el error: Przepracowałem w banku od trzech lat.",
  "Prze- sin od.",
  ["Przepracowałem w banku trzy lata.", "Pracuję w banku od trzech lat."],
);
// SONAR
b.mc(
  "pl-es-b2-u4a-sound-stress",
  "sound",
  "¿Dónde va el acento en przepracowałam?",
  "El prefijo no se acentúa.",
  ["prze-pra-co-WA-łam", "PRZE-pra-co-wa-łam", "prze-PRA-co-wa-łam"],
);
b.mc(
  "pl-es-b2-u4a-sound-roz",
  "sound",
  "¿Cómo suena el principio de rozpłakać?",
  "Z antes de consonante sorda.",
  ["[ros-], la z se ensordece", "[roz-], con z sonora", "[rosh-], como sh"],
);
b.tf(
  "pl-es-b2-u4a-sound-sie",
  "sound",
  "Się es átono y se apoya en la palabra anterior.",
  "Átono.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u4a-culture-first",
  "culture",
  "Texto: ¿cómo consiguió Kasia su primera entrevista?",
  "Dzięki…",
  [
    "Gracias a un compañero de su antiguo trabajo.",
    "Por la oficina de empleo.",
    "Por un anuncio en el periódico.",
  ],
);
b.mc(
  "pl-es-b2-u4a-culture-mother",
  "culture",
  "Texto: ¿qué dice la madre de Kasia?",
  "Się zamęczę.",
  ["Que va a acabar agotada.", "Que debería volver a casa.", "Que tiene mucha suerte."],
);
b.tf(
  "pl-es-b2-u4a-culture-znajomosci",
  "culture",
  "Dostać pracę po znajomości es una expresión neutra, sin tono crítico.",
  "Enchufe.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b2-u4a-write-process",
  "express",
  "Cuenta en polaco un proceso de tu vida (aprender algo, buscar trabajo, entrenar): desde cuándo, qué has hecho y qué matices tiene.",
  "Comprueba: od + genitivo + presente, od… nie…, prze- con un periodo, po- (un rato), na- się, wy- się o roz- się.",
  "Od dwóch lat uczę się grać na pianinie. Zaczęło się przypadkiem: chciałam kupić siostrze lekcje i w końcu sama się zapisałam. Na początku naćwiczyłam się prostych piosenek, aż bolały mnie palce. Przećwiczyłam całe wakacje i teraz czytam nuty dużo lepiej. Od trzech tygodni nie ćwiczę przez pracę, ale w ten weekend na pewno pogram trochę i w końcu się wyluzuję.",
  ["od + presente", "od… nie…", "prze- / po-", "na- się / wy- się"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u4a-write-cover",
  "express",
  "Escribe un breve correo formal solicitando un trabajo: desde cuándo trabajas en el sector, qué has conseguido y por qué quieres cambiar.",
  "Comprueba: pracuję od…, przepracowałem / przepracowałam…, tono formal: Szanowni Państwo, Z poważaniem.",
  "Szanowni Państwo, piszę w sprawie oferty pracy na stanowisku tłumacza. Od sześciu lat pracuję jako tłumaczka języka polskiego i hiszpańskiego. Przepracowałam cztery lata w kancelarii prawnej i przetłumaczyłam ponad sto dokumentów. Szukam nowego wyzwania w międzynarodowej firmie. Mogę zacząć od zaraz. W załączniku przesyłam CV. Z poważaniem, Katarzyna Nowak",
  ["pracuję od…", "przepracowałam…", "przetłumaczyłam…", "registro formal"],
  40,
  110,
  9,
);
console.log("B2 4A", b.save(), "unit 4 total", renumber(4, PL));
