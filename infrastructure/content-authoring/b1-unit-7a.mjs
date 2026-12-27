// Spanish for Polish speakers — B1 unit 7A (Me ha dicho que…: reported speech in the present, questions, requests) exercises.
//   node infrastructure/content-authoring/b1-unit-7a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u7-messages.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(7, "es-b1-unit-7-messages", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u7a-listen-why",
  "perceive",
  "Dialog: dlaczego wszyscy dzwonili do Marty?",
  "¿Otra vez sin batería? Te ha llamado todo el mundo.",
  ["Bo Oli rozładował się telefon.", "Bo Marta ma urodziny.", "Bo zepsuł się piec."],
);
b.mc(
  "es-b1-u7a-listen-mother",
  "perceive",
  "Dialog: o co prosi mama Oli?",
  "Dice que está preocupada y que la llames hoy mismo.",
  [
    "Żeby Ola zadzwoniła jeszcze dziś.",
    "Żeby Ola przyjechała do domu.",
    "Żeby Ola naładowała telefon.",
  ],
);
b.mc(
  "es-b1-u7a-listen-landlady",
  "perceive",
  "Dialog: co przekazuje właścicielka mieszkania?",
  "Mañana viene el técnico de la caldera a las nueve.",
  ["Że jutro o dziewiątej przyjdzie technik.", "Że podnosi czynsz.", "Że sprzedaje mieszkanie."],
);
b.tf(
  "es-b1-u7a-listen-boss",
  "perceive",
  "Dialog: szefowa mówi, że Ola musi jutro przyjść do biura.",
  "Mañana no hace falta que vayas, que la reunión es el martes.",
  false,
);
b.mc(
  "es-b1-u7a-listen-javier",
  "perceive",
  "Dialog: o co pyta Javier?",
  "Pregunta si vas el sábado a su cumpleaños y qué quieres cenar.",
  [
    "Czy Ola przyjdzie na urodziny i co chce na kolację.",
    "Gdzie jest Ola.",
    "Czy Ola oddała mu książkę.",
  ],
);
b.mc(
  "es-b1-u7a-listen-piotr",
  "perceive",
  "Dialog: co naprawdę przekazuje Piotr?",
  "Que te quiere devolver el libro mañana.",
  ["Że chce oddać Oli książkę.", "Że kocha Olę.", "Że nie przyjdzie na urodziny."],
);
// CONECTAR
b.match(
  "es-b1-u7a-match-verbs",
  "connect",
  "Połącz czasownik z tłumaczeniem.",
  "Czasowniki do przekazywania wiadomości.",
  [
    ["decir", "mówić"],
    ["preguntar", "pytać"],
    ["pedir", "prosić"],
    ["recordar", "przypominać"],
    ["avisar", "uprzedzać"],
  ],
);
b.match(
  "es-b1-u7a-match-home",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "W domu i przy telefonie.",
  [
    ["la casera", "właścicielka mieszkania"],
    ["la caldera", "piec"],
    ["devolver", "oddać"],
    ["un audio", "wiadomość głosowa"],
  ],
);
b.mc(
  "es-b1-u7a-regards",
  "connect",
  "„Mama cię pozdrawia.” Co wybierasz?",
  "Pozdrowienia to recuerdos.",
  [
    "Tu madre te manda recuerdos.",
    "Tu madre te manda memorias.",
    "Tu madre te saluda los recuerdos.",
  ],
);
b.mc(
  "es-b1-u7a-de-tu-parte",
  "connect",
  "Ktoś mówi: Dale recuerdos a tu madre. Co odpowiadasz?",
  "„Przekażę od ciebie.”",
  ["De tu parte.", "De mi parte.", "Por tu parte."],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u7a-gap-statement",
  "structure",
  "Przekaż: „Estoy cansado.” „No puedo ir.” „Mi coche está roto.” (mówi Piotr)",
  "Czas się nie zmienia; zmienia się osoba i dzierżawczy.",
  "Piotr dice que ___ cansado. Dice que no ___ ir. Dice que ___ coche está roto.",
  [["está"], ["puede"], ["su"]],
);
b.gap(
  "es-b1-u7a-gap-questions",
  "structure",
  "Przekaż pytania Javiera: „¿Vienes?” „¿Qué quieres cenar?” „¿Dónde estás?”",
  "Tak/nie: si; z qué / dónde: bez si.",
  "Javier pregunta ___ vienes. Pregunta ___ quieres cenar. Pregunta ___ estás.",
  [["si"], ["qué"], ["dónde"]],
);
b.mc("es-b1-u7a-si", "structure", "„Pyta, czy przyjdziesz.” Co wybierasz?", "„Czy” = si.", [
  "Pregunta si vienes.",
  "Pregunta que vienes.",
  "Pregunta si qué vienes.",
]);
b.gap(
  "es-b1-u7a-gap-requests",
  "structure",
  "Przekaż prośby mamy: „¡Llámame!” „¡Come bien!” „¡No salgas!”",
  "Prośba: que + subjuntivo; me → la.",
  "Dice que la ___. Dice que ___ bien. Dice que no ___.",
  [["llames"], ["comas"], ["salgas"]],
);
b.mc(
  "es-b1-u7a-request-mood",
  "structure",
  "„Mówi, żebyś dobrze jadła.” Co wybierasz?",
  "„Żeby” = que + subjuntivo.",
  ["Dice que comas bien.", "Dice que comes bien.", "Dice comer bien."],
);
b.match(
  "es-b1-u7a-match-info-request",
  "structure",
  "Informacja czy prośba?",
  "Tryb pokazuje różnicę.",
  [
    ["Dice que sales mucho.", "mówi, że dużo wychodzisz"],
    ["Dice que salgas más.", "mówi, żebyś więcej wychodziła"],
    ["Dice que la llamas poco.", "mówi, że rzadko do niej dzwonisz"],
    ["Dice que la llames hoy.", "mówi, żebyś do niej dziś zadzwoniła"],
  ],
);
b.mc(
  "es-b1-u7a-pronoun",
  "structure",
  "Mama powiedziała do Oli: „Llámame”. Marta przekazuje to Oli. Co wybiera?",
  "Mama to „ona”: la.",
  [
    "Tu madre dice que la llames.",
    "Tu madre dice que me llames.",
    "Tu madre dice que le llames tú a mí.",
  ],
);
b.mc(
  "es-b1-u7a-pedir",
  "structure",
  "„Poprosił, żebym ci coś przekazała.” Co wybierasz?",
  "Pedir que + subjuntivo.",
  [
    "Me ha pedido que te diga una cosa.",
    "Me ha pedido que te digo una cosa.",
    "Me ha preguntado que te diga una cosa.",
  ],
);
b.tf(
  "es-b1-u7a-tense",
  "structure",
  "Kiedy przekazujesz aktualną wiadomość z dice que, czas się nie zmienia.",
  "„Estoy preocupada” → Dice que está preocupada.",
  true,
);
b.order(
  "es-b1-u7a-order-question",
  "structure",
  "Ułóż: Pyta, czy będziesz w domu po południu.",
  "Pregunta + si + zdanie.",
  ["Pregunta", "si", "estás en casa", "por la tarde."],
);
b.gap(
  "es-b1-u7a-gap-possessive",
  "structure",
  "Przekaż słowa mamy Oli: „Mi hija no me llama.” „Te espero en mi casa.”",
  "Mi → su; me → la; te zostaje, bo mówisz do Oli.",
  "Dice que ___ hija no ___ llama. Dice que te espera en ___ casa.",
  [["su"], ["la"], ["su"]],
);
b.mc(
  "es-b1-u7a-recordar",
  "structure",
  "„Przypomina ci, że jutro są zajęcia.” Co wybierasz?",
  "Recordar que + indicativo przy informacji.",
  [
    "Te recuerda que mañana hay clase.",
    "Te recuerda que mañana haya clase.",
    "Te recuerda si mañana hay clase.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u7a-report-statement",
  "transform",
  "Przekaż słowa Javiera, zacznij od Dice que: „Llego tarde.”",
  "Llego → llega.",
  ["Dice que llega tarde."],
);
b.ta(
  "es-b1-u7a-report-yesno",
  "transform",
  "Przekaż pytanie Javiera: „¿Tienes hambre?”",
  "Pregunta si…",
  ["Pregunta si tienes hambre."],
);
b.ta(
  "es-b1-u7a-report-wh",
  "transform",
  "Przekaż pytanie Javiera: „¿Cuándo vuelves?”",
  "Słowo pytające zostaje, z akcentem.",
  ["Pregunta cuándo vuelves."],
);
b.ta(
  "es-b1-u7a-report-request",
  "transform",
  "Przekaż prośbę właścicielki: „No pongas la música alta.”",
  "Que + subjuntivo; przeczenie zostaje.",
  ["Dice que no pongas la música alta."],
);
b.ta(
  "es-b1-u7a-report-imperative",
  "transform",
  "Przekaż prośbę Piotra: „Tráeme el libro.” (Piotr = on)",
  "Tráeme → que le traigas.",
  ["Dice que le traigas el libro.", "Pide que le traigas el libro."],
);
b.ta(
  "es-b1-u7a-translate-tell-him",
  "transform",
  "Napisz po hiszpańsku: Powiedz mu, że tak.",
  "Dile que…",
  ["Dile que sí."],
);
// SONAR
b.mc("es-b1-u7a-sound-si", "sound", "W którym zdaniu si jest akcentowane (sí)?", "Sí = tak.", [
  "Dice que sí.",
  "Pregunta si vienes.",
  "Si puedes, llama.",
]);
b.mc("es-b1-u7a-sound-que", "sound", "W którym zdaniu słychać mocne qué?", "Qué = co.", [
  "Pregunta qué quieres.",
  "Dice que vienes.",
  "Dice que comas bien.",
]);
b.tf(
  "es-b1-u7a-sound-linking",
  "sound",
  "W pregunta si vienes słowo si wymawiasz mocno i osobno.",
  "Si jest słabe i zlewa się z vienes.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u7a-culture-game",
  "culture",
  "Jak w Hiszpanii nazywa się zabawa „głuchy telefon”?",
  "Escacharrado znaczy „zepsuty”.",
  ["El teléfono escacharrado.", "El teléfono sordo.", "El móvil mudo."],
);
b.mc(
  "es-b1-u7a-culture-audio",
  "culture",
  "Co znaczy Te he mandado un audio?",
  "Hiszpanie często nagrywają zamiast pisać.",
  ["Wysłałem ci wiadomość głosową.", "Wysłałem ci piosenkę.", "Zadzwoniłem do ciebie."],
);
b.tf(
  "es-b1-u7a-read-end",
  "culture",
  "Tekst El teléfono escacharrado: na końcu wiadomość dociera bez zmian.",
  "Dice la profe que mañana no venga nadie.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u7a-write-note",
  "express",
  "Zostaw współlokatorowi kartkę z wiadomościami od trzech osób, które dzwoniły, kiedy go nie było.",
  "Sprawdź: dice que + indicativo, pregunta si…, pregunta qué / cuándo…, dice que / pide que + subjuntivo i pozdrowienia.",
  "Hola, Pablo: Ha llamado tu hermano. Dice que llega el viernes en el tren de las seis y pregunta si puedes ir a buscarlo a la estación. También ha llamado el casero: dice que mañana viene el técnico y pide que no cierres la puerta con llave. Y tu abuela pregunta cuándo vas a visitarla. Dice que te echa de menos y que la llames este fin de semana. Te manda recuerdos. ¡Hasta luego!",
  ["dice que + indicativo", "pregunta si / qué", "prośba z subjuntivo", "pozdrowienia"],
  50,
  120,
  9,
);
b.write(
  "es-b1-u7a-write-audio",
  "express",
  "Twoja przyjaciółka nie może odsłuchać długiej wiadomości głosowej od wspólnego znajomego. Streść ją w krótkim czacie.",
  "Sprawdź: dice que, pregunta si / dónde / qué, que + subjuntivo przy prośbach i zmiana zaimków.",
  "Te resumo el audio de Diego, que dura cinco minutos. Dice que el sábado hace una cena en su casa y que estamos invitadas. Pregunta si podemos llevar postre y qué bebemos, vino o cerveza. Dice que no lleguemos antes de las nueve, porque trabaja hasta las ocho. También pregunta dónde compramos aquella tarta de chocolate. Ah, y dice que le devuelvas el paraguas.",
  ["dice que", "pregunta si / qué / dónde", "prośba z subjuntivo", "zaimki"],
  45,
  110,
  9,
);
console.log("B1 7A", b.save(), "unit 7 total", renumber(7, B1));

planImages([
  {
    asset: "b1-u7-messages.webp",
    prompt:
      "Two young women in the hallway of a cosy shared flat, one just arriving with a weekend bag and a phone with a black screen in her hand, looking guilty, the other holding a long handwritten list on a sheet of paper and pointing at it with an amused, slightly annoyed face, keys on a small table, warm evening light, photorealistic colour photograph, no text, no letters, no readable writing on the paper, no logos",
  },
]);
