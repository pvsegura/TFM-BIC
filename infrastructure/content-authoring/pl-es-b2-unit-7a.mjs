// Polish for Spanish speakers — B2 unit 7A (Siema, co tam?: colloquial Polish; spoko, kasa, padnięty, harować, masakra,
// czad, ochrzan; muletillas no, wiesz, w sensie, generalnie, jakby, kurczę; expressive diminutives; ty / Pan) exercises.
//   node infrastructure/content-authoring/pl-es-b2-unit-7a.mjs
// No image block until b2-u7-piwko.webp (prompt in b2-unit-7a.mjs) arrives at the end of B2.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b2", status: "published" };
const b = kit(7, "pl-es-b2-unit-7-colloquial", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b2-u7a-listen-invite",
  "perceive",
  "Diálogo: ¿por qué invita Kuba?",
  "Wpadła wypłata.",
  ["Porque hoy ha cobrado.", "Porque es su cumpleaños.", "Porque ha terminado las prácticas."],
);
b.mc(
  "pl-es-b2-u7a-listen-tired",
  "perceive",
  "Diálogo: ¿por qué Kasia quiere tomar solo una cerveza?",
  "Jestem padnięta.",
  [
    "Porque está muy cansada tras la semana.",
    "Porque mañana trabaja.",
    "Porque no le gusta la cerveza.",
  ],
);
b.mc(
  "pl-es-b2-u7a-listen-report",
  "perceive",
  "Diálogo: ¿qué le pareció el informe a Andrzej?",
  "Był w szoku.",
  ["Se quedó muy impresionado.", "Se enfadó.", "Todavía no lo ha leído."],
);
b.mc(
  "pl-es-b2-u7a-listen-formal",
  "perceive",
  "Diálogo: ¿qué dice Kuba del polaco de Lucía?",
  "Strasznie oficjalnie.",
  [
    "Que habla muy bien, pero demasiado formal.",
    "Que tiene mucho acento.",
    "Que habla demasiado rápido.",
  ],
);
b.tf(
  "pl-es-b2-u7a-listen-basia",
  "perceive",
  "Diálogo: en la oficina tratan de tú a la señora Basia de la portería.",
  "Mówimy „pani”.",
  false,
);
b.tf("pl-es-b2-u7a-listen-free", "perceive", "Diálogo: el concierto es gratis.", "Za darmo.", true);
// CONECTAR
b.match(
  "pl-es-b2-u7a-match-vocab",
  "connect",
  "Une cada palabra coloquial con su equivalente neutro.",
  "Coloquial → neutro.",
  [
    ["kasa", "pieniądze"],
    ["harować", "ciężko pracować"],
    ["ochrzan", "nagana"],
    ["siema", "cześć"],
  ],
);
b.mc("pl-es-b2-u7a-padniety", "connect", "¿Qué significa Jestem padnięty?", "Paść.", [
  "Estoy hecho polvo.",
  "Me he caído.",
  "Estoy enfermo.",
]);
b.mc(
  "pl-es-b2-u7a-wchodze",
  "connect",
  "Un amigo propone salir el sábado y quieres ir. ¿Qué dices?",
  "Apuntarse.",
  ["Spoko, wchodzę!", "Spoko, wychodzę!", "Spoko, schodzę!"],
);
b.tf(
  "pl-es-b2-u7a-masakra",
  "connect",
  "Masakra suele significar algo horrible, pero entre jóvenes también puede ser algo impresionante.",
  "Tono.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-b2-u7a-no-yes",
  "structure",
  "— Idziesz z nami? — No pewnie! ¿Qué significa la respuesta?",
  "No ≠ nie.",
  ["¡Pues claro que sí!", "Claro que no.", "No lo sé."],
);
b.mc("pl-es-b2-u7a-bo", "structure", "Llegas tarde y te disculpas. ¿Qué dices?", "Es que…", [
  "Sorry, bo były straszne korki.",
  "Sorry, w sensie były straszne korki?",
  "Sorry, no były straszne korki, wiesz?",
]);
b.match(
  "pl-es-b2-u7a-match-muletillas",
  "structure",
  "Une cada muletilla con su función.",
  "Muletillas.",
  [
    ["wiesz", "buscar acuerdo"],
    ["w sensie", "explicar"],
    ["kurczę", "fastidio suave"],
    ["generalnie", "aproximar"],
  ],
);
b.gap(
  "pl-es-b2-u7a-gap-diminutive",
  "structure",
  "Completa con el diminutivo: kawa, piwo, chwila.",
  "Kawka, piwko, chwileczka.",
  "Wpadniesz na ___? Idziemy na ___ po pracy? Proszę poczekać ___.",
  [["kawkę"], ["piwko"], ["chwileczkę"]],
);
b.mc(
  "pl-es-b2-u7a-diminutive-meaning",
  "structure",
  "¿Qué expresa el diminutivo en Może bułeczkę? (en una panadería)",
  "No es tamaño.",
  ["Amabilidad y cortesía.", "Que el panecillo es diminuto.", "Que el panecillo es barato."],
);
b.mc(
  "pl-es-b2-u7a-pan",
  "structure",
  "Vas por primera vez a un médico mayor. ¿Cómo empiezas?",
  "Registro.",
  [
    "Dzień dobry, panie doktorze. Czy mogę o coś zapytać?",
    "Siema, doktor! Mogę o coś zapytać?",
    "Cześć, wiesz, mam pytanie, spoko?",
  ],
);
b.mc("pl-es-b2-u7a-na-ty", "structure", "¿Cómo dices «nos tratamos de tú»?", "Być na ty.", [
  "Jesteśmy na ty.",
  "Mówimy na ty.",
  "Jesteśmy po ty.",
]);
b.gap(
  "pl-es-b2-u7a-gap-colloquial",
  "structure",
  "Completa con una palabra coloquial: kasa, padnięta, czad.",
  "Vocabulario de la unidad.",
  "Nie mam ___ na koncert. Po dwunastu godzinach w pracy jestem ___. Ten koncert był ___!",
  [["kasy"], ["padnięta"], ["czad"]],
);
b.tf(
  "pl-es-b2-u7a-registro",
  "structure",
  "Siema, potrzebuję meldunek es un buen saludo en el ayuntamiento.",
  "Registro.",
  false,
);
b.tf(
  "pl-es-b2-u7a-default-pan",
  "structure",
  "Con desconocidos en Polonia, por defecto se usa Pan / Pani.",
  "Por defecto.",
  true,
);
b.order(
  "pl-es-b2-u7a-order-padnieta",
  "structure",
  "Ordena: ¡Pues claro! Pero solo una, que estoy hecha polvo.",
  "No, bo.",
  ["No pewnie!", "Ale tylko jedno,", "bo jestem", "padnięta."],
);
b.order(
  "pl-es-b2-u7a-order-plan",
  "structure",
  "Ordena: Oíd, ¿os apuntáis? ¡Va a ser una pasada!",
  "Wchodzić w coś.",
  ["Słuchajcie,", "wchodzicie w to?", "Będzie", "czad!"],
);
// TRANSFORMAR
b.ta(
  "pl-es-b2-u7a-to-neutral-1",
  "transform",
  "Dilo en registro neutro: W tym tygodniu harowałam jak wół.",
  "Ciężko pracować.",
  [
    "W tym tygodniu bardzo ciężko pracowałam.",
    "W tym tygodniu ciężko pracowałam.",
    "W tym tygodniu bardzo dużo pracowałam.",
  ],
);
b.ta(
  "pl-es-b2-u7a-to-neutral-2",
  "transform",
  "Dilo en registro neutro: Nie mam kasy na wakacje.",
  "Pieniądze.",
  ["Nie mam pieniędzy na wakacje."],
);
b.ta(
  "pl-es-b2-u7a-to-colloquial",
  "transform",
  "Dilo en registro coloquial: Jestem bardzo zmęczony.",
  "Paść.",
  ["Jestem padnięty.", "Jestem totalnie padnięty."],
);
b.ta(
  "pl-es-b2-u7a-translate-cool",
  "transform",
  "Dilo en polaco coloquial: ¡Este concierto va a ser una pasada!",
  "Czad.",
  ["Ten koncert będzie czad!", "Ten koncert to będzie czad!", "Ale będzie czad na tym koncercie!"],
);
b.ta(
  "pl-es-b2-u7a-translate-pop-in",
  "transform",
  "Dilo en polaco coloquial: Pásate por casa a tomar un café.",
  "Wpaść na kawkę.",
  ["Wpadnij do mnie na kawkę.", "Wpadnij na kawkę.", "Wpadnij do mnie na kawę."],
);
b.ta(
  "pl-es-b2-u7a-fix-error",
  "transform",
  "Corrige el error (habla una mujer): Jestem padnięty, idę spać.",
  "Concordancia.",
  ["Jestem padnięta, idę spać."],
);
// SONAR
b.mc(
  "pl-es-b2-u7a-sound-no-yes",
  "sound",
  "¿Qué significa No! dicho corto y bajando?",
  "Entonación.",
  ["¡Sí, claro!", "¿Verdad?", "Bueno, no sé…"],
);
b.mc("pl-es-b2-u7a-sound-no-question", "sound", "¿Qué significa No? subiendo?", "Pregunta.", [
  "¿Verdad?, ¿a que sí?",
  "¡No!",
  "¡Pues claro!",
]);
b.tf(
  "pl-es-b2-u7a-sound-ogole",
  "sound",
  "En el habla rápida, w ogóle suena más o menos [vo-GU-le].",
  "Reducción.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b2-u7a-culture-dictionary",
  "culture",
  "Texto: ¿qué hizo Kuba por Lucía?",
  "Na serwetce.",
  [
    "Le escribió un diccionario en una servilleta.",
    "Le compró un diccionario.",
    "Le mandó una lista de palabras por correo.",
  ],
);
b.mc(
  "pl-es-b2-u7a-culture-alcohol",
  "culture",
  "¿Dónde se puede tomar una cerveza en Polonia?",
  "Prohibido en la calle.",
  [
    "En bares y terrazas con licencia, o en lugares que señala el ayuntamiento.",
    "En cualquier parque o playa.",
    "Solo en casa.",
  ],
);
b.tf(
  "pl-es-b2-u7a-culture-sorki",
  "culture",
  "Sorki es una forma coloquial de pedir perdón que viene del inglés.",
  "Sorry.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b2-u7a-write-message",
  "express",
  "Escribe en polaco un mensaje coloquial a un amigo sobre tu semana y proponle un plan.",
  "Comprueba: padnięty, harować, masakra, czad, kasa, un diminutivo (piwko, kawka), dos muletillas (no, wiesz, w sensie).",
  "Siema, Kasia! Co tam? Ja jestem padnięta. W tym tygodniu harowałam jak wół, wiesz? Spotkanie we wtorek to była masakra, ale szef mnie pochwalił i byłam w szoku. W sensie, jestem zadowolona. Wpadniesz w sobotę na kawkę? Albo idziemy na koncert nad Wisłą, jest za darmo, więc nie potrzebujesz kasy. Będzie czad! No to daj znać. Buziaki, Lucía",
  ["padnięta / harować", "masakra / czad", "diminutivo", "no / wiesz / w sensie"],
  50,
  110,
  9,
);
b.write(
  "pl-es-b2-u7a-write-two-versions",
  "express",
  "Cuenta en polaco el mismo problema dos veces: primero a un amigo (coloquial) y luego a tu jefe (neutro).",
  "Comprueba: en la primera versión, palabras coloquiales y muletillas; en la segunda, formas completas, sin coloquialismos y con Pan / Pani si hace falta.",
  "Do kumpla: „Kurczę, jestem padnięty. Komputer znowu padł i harowałem do dziesiątej. Masakra!”. Do szefa: „Dzień dobry, panie Andrzeju. Piszę, ponieważ komputer znowu się zepsuł i wczoraj musiałem pracować do dziesiątej, żeby skończyć raport. Czy moglibyśmy zamówić nowy? Dziękuję”.",
  ["versión coloquial", "muletillas", "versión neutra", "Pan / Pani"],
  30,
  110,
  9,
);
console.log("B2 7A", b.save(), "unit 7 total", renumber(7, PL));
