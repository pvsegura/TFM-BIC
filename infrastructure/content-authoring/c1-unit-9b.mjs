// Spanish for Polish speakers — C1 unit 9B (Multado por haber usado el móvil: appealing a fine — por haber +
// participle, causal al + infinitive, conforme a, en virtud de, mediante, ante) exercises.
//   node infrastructure/content-authoring/c1-unit-9b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u9-fine.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(9, "es-c1-unit-9-fine", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u9b-listen-why",
  "perceive",
  "Dialog: za co Carlos dostał mandat?",
  "Por haber utilizado…",
  [
    "Za korzystanie z telefonu podczas jazdy.",
    "Za parkowanie przed windą.",
    "Za przekroczenie prędkości.",
  ],
);
b.mc(
  "es-c1-u9b-listen-alibi",
  "perceive",
  "Dialog: gdzie naprawdę był wtedy Carlos?",
  "El día del apagón.",
  ["W zepsutej windzie.", "Na avenida del Puerto.", "W piekarni Nurii."],
);
b.mc(
  "es-c1-u9b-listen-discount",
  "perceive",
  "Dialog: co Carlos straci, jeśli wniesie zastrzeżenia?",
  "La mitad.",
  ["Zniżkę za szybką zapłatę.", "Prawo jazdy.", "Samochód."],
);
b.mc(
  "es-c1-u9b-listen-photo",
  "perceive",
  "Dialog: co widać na zdjęciu?",
  "Zwróć uwagę na cyfrę i kolor.",
  [
    "Czerwony samochód z rejestracją na 8.",
    "Czerwony samochód z rejestracją na 3.",
    "Samochód Carlosa bez tablic.",
  ],
);
b.tf(
  "es-c1-u9b-listen-pay",
  "perceive",
  "Dialog: zdaniem Oli zapłata oznacza przyznanie się.",
  "Reconocer que fuiste tú.",
  true,
);
b.mc(
  "es-c1-u9b-listen-cake",
  "perceive",
  "Dialog: o czym Ola radzi nie pisać?",
  "Ostatnia kwestia.",
  ["O torcie", "O sąsiadach", "O artykule"],
);
// CONECTAR
b.match(
  "es-c1-u9b-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["la multa", "mandat"],
    ["la coartada", "alibi"],
    ["la prueba", "dowód"],
    ["la matrícula", "numer rejestracyjny"],
  ],
);
b.mc(
  "es-c1-u9b-desestimar",
  "connect",
  "El ayuntamiento ha desestimado las alegaciones. Co to znaczy?",
  "Des- odwraca sens.",
  ["Urząd oddalił zastrzeżenia.", "Urząd przyznał rację.", "Urząd jeszcze nie odpowiedział."],
);
b.mc(
  "es-c1-u9b-recurrir",
  "connect",
  "„Odwołam się od tej decyzji.” Co wybierasz?",
  "Czasownik + dopełnienie.",
  [
    "Voy a recurrir esta decisión.",
    "Voy a recurrirme de esta decisión.",
    "Voy a recorrer esta decisión.",
  ],
);
b.tf(
  "es-c1-u9b-matricula",
  "connect",
  "La matrícula może oznaczać także zapis na studia.",
  "Dwa znaczenia.",
  true,
);
// ESTRUCTURAR
b.mc("es-c1-u9b-por-haber", "structure", "Które zdanie jest poprawne?", "Participio po haber.", [
  "Las multaron por haber cruzado en rojo.",
  "Las multaron por haber cruzadas en rojo.",
  "Las multaron por han cruzado en rojo.",
]);
b.mc(
  "es-c1-u9b-perdon",
  "structure",
  "„Przepraszam, że nie zadzwoniłem wczoraj.” Co wybierasz?",
  "Wcześniejszy czyn.",
  [
    "Perdona por no haberte llamado ayer.",
    "Perdona por no te haber llamado ayer.",
    "Perdona para no haberte llamado ayer.",
  ],
);
b.mc(
  "es-c1-u9b-al-cause",
  "structure",
  "Al no tener coche, voy en metro. Jaką rolę pełni al?",
  "Gdy czy ponieważ?",
  ["Podaje przyczynę.", "Podaje cel.", "Podaje warunek."],
);
b.mc("es-c1-u9b-al-order", "structure", "Które zdanie jest poprawne?", "Miejsce podmiotu.", [
  "Al estar cerrada la oficina, envié el escrito por internet.",
  "Al la oficina estar cerrada, envié el escrito por internet.",
  "Al está cerrada la oficina, envié el escrito por internet.",
]);
b.mc(
  "es-c1-u9b-al-haber",
  "structure",
  "„Ponieważ nie otrzymałam odpowiedzi, piszę ponownie.”",
  "Przyczyna wcześniejsza.",
  [
    "Al no haber recibido respuesta, escribo de nuevo.",
    "Al no había recibido respuesta, escribo de nuevo.",
    "Al haber no recibido respuesta, escribo de nuevo.",
  ],
);
b.mc(
  "es-c1-u9b-conforme",
  "structure",
  "„zgodnie z regulaminem” Co wybierasz?",
  "Reglamento, rodzaj męski.",
  ["conforme al reglamento", "conforme del reglamento", "conforme el al reglamento"],
);
b.mc("es-c1-u9b-mediante", "structure", "El pago se hará ___ transferencia.", "W drodze czego?", [
  "mediante",
  "mediante de",
  "en virtud",
]);
b.match(
  "es-c1-u9b-match-prep",
  "structure",
  "Połącz początek z zakończeniem.",
  "Przyimki urzędowe.",
  [
    ["en virtud", "del contrato"],
    ["conforme", "a la ley"],
    ["presentar un recurso ante", "el ayuntamiento"],
    ["de acuerdo", "con el artículo 5"],
  ],
);
b.gap(
  "es-c1-u9b-gap-haber",
  "structure",
  "Uzupełnij jednym imiesłowem: aparcar, romper, decir.",
  "Dwa są nieregularne.",
  "Lo multaron por haber ___ en la acera. Pidió perdón por haber ___ el cristal. La felicitaron por haber ___ la verdad.",
  [["aparcado"], ["roto"], ["dicho"]],
);
b.gap(
  "es-c1-u9b-gap-prep",
  "structure",
  "Uzupełnij: ante, mediante, por.",
  "Przed kim, jak, za co.",
  "Fue sancionado ___ haber tirado basura. Presentó alegaciones ___ el ayuntamiento ___ un escrito de dos páginas.",
  [["por"], ["ante"], ["mediante"]],
);
b.tf(
  "es-c1-u9b-al-time",
  "structure",
  "W zdaniu Al salir de casa, vi a Nuria wyrażenie al salir oznacza chwilę, a nie przyczynę.",
  "Decyduje sens.",
  true,
);
b.order(
  "es-c1-u9b-order-request",
  "structure",
  "Ułóż: Ponieważ numer się nie zgadza, wnoszę o anulowanie kary.",
  "Przyczyna, prośba, subjuntivo.",
  ["Al no coincidir", "la matrícula,", "solicito", "que se anule la sanción."],
);
// TRANSFORMAR
b.ta(
  "es-c1-u9b-to-por-haber",
  "transform",
  "Połącz z por haber: La multaron. Condujo sin cinturón.",
  "Conducir → conducido.",
  ["La multaron por haber conducido sin cinturón."],
);
b.ta(
  "es-c1-u9b-to-al",
  "transform",
  "Zamień como na al + bezokolicznik: Como no tengo pruebas, no puedo recurrir.",
  "Ta sama osoba.",
  ["Al no tener pruebas, no puedo recurrir."],
);
b.ta(
  "es-c1-u9b-to-al-subject",
  "transform",
  "Zamień como na al + bezokolicznik: Como el ascensor estaba roto, subí a pie.",
  "Podmiot po czasowniku.",
  ["Al estar roto el ascensor, subí a pie.", "Al estar el ascensor roto, subí a pie."],
);
b.ta(
  "es-c1-u9b-thanks",
  "transform",
  "Podziękuj po hiszpańsku (tú, por haber): Dziękuję, że mi pomogłeś.",
  "Me po haber, razem.",
  ["Gracias por haberme ayudado."],
);
b.ta(
  "es-c1-u9b-fix-mediante",
  "transform",
  "Popraw błąd: Presentó las pruebas mediante de un escrito.",
  "Zbędne słowo.",
  ["Presentó las pruebas mediante un escrito."],
);
b.ta(
  "es-c1-u9b-request",
  "transform",
  "Napisz po hiszpańsku (solicitar que): Wnoszę o anulowanie kary.",
  "Se + subjuntivo.",
  [
    "Solicito que se anule la sanción.",
    "Solicito que se anule la multa.",
    "Solicito que anulen la multa.",
  ],
);
// SONAR
b.mc(
  "es-c1-u9b-sound-por-haber",
  "sound",
  "Jak brzmi por haber w płynnej mowie?",
  "H jest nieme.",
  ["[po-ra-BER]", "[por-cha-BER]", "[por | a | ber]"],
);
b.mc(
  "es-c1-u9b-sound-time",
  "sound",
  "Jak czytasz 21:47 w oficjalnym komunikacie?",
  "Zegar 24-godzinny.",
  [
    "las veintiuna cuarenta y siete",
    "las veintiuno cuarenta y siete",
    "la veintiuna cuarenta y siete",
  ],
);
b.tf(
  "es-c1-u9b-sound-matricula",
  "sound",
  "W matrícula akcent pada na -trí-.",
  "Pokazuje go znak.",
  true,
);
// CULTURA
b.mc(
  "es-c1-u9b-culture-proof",
  "culture",
  "Tekst: jak Carlos udowadnia, że był w windzie?",
  "Mediante…",
  [
    "Artykułem z gazety i oświadczeniem sąsiadów.",
    "Zdjęciem tortu i psa.",
    "Rachunkiem za naprawę windy.",
  ],
);
b.mc(
  "es-c1-u9b-culture-choice",
  "culture",
  "Mandat DGT: co oznacza zapłata ze zniżką 50%?",
  "Jedno albo drugie.",
  ["Rezygnację z zastrzeżeń.", "Uznanie zastrzeżeń.", "Dodatkowe 20 dni na odwołanie."],
);
b.tf(
  "es-c1-u9b-culture-office",
  "culture",
  "Mandat wystawiony przez gminę zaskarża się zawsze w DGT.",
  "Ten urząd, który nałożył karę.",
  false,
);
// EXPRESAR
b.write(
  "es-c1-u9b-write-appeal",
  "express",
  "Dostałeś mandat za parkowanie w dniu, gdy twój samochód był u mechanika. Napisz odwołanie z częściami EXPONE i SOLICITA. Użyj por haber + participio, al + bezokolicznik, mediante i dicho.",
  "Sprawdź: fakty z datą, dowód, subjuntivo po solicito que, styl formalny bez emocji.",
  "EXPONE: Primero. Que ha recibido una multa por haber aparcado en doble fila el día 12 de octubre. Segundo. Que en dicha fecha su vehículo se encontraba en un taller, como demuestra mediante la factura adjunta. SOLICITA: Que, al no estar el vehículo en la calle indicada, se admitan estas alegaciones y se anule la sanción. Valencia, 15 de noviembre. Aleksandra Nowak",
  ["struktura pisma", "przyczyna", "poprawność"],
  40,
  110,
  9,
);
b.write(
  "es-c1-u9b-write-message",
  "express",
  "Przyjaciel dostał niesłuszny mandat i chce zapłacić dla świętego spokoju. Napisz mu wiadomość: przekonaj go, żeby się odwołał, i wyjaśnij, co straci, a co zyska.",
  "Sprawdź: styl swobodny, zniżka kontra odwołanie, jeden dowód, propozycja pomocy.",
  "¡Ni se te ocurra pagar todavía! Si pagas con descuento, renuncias a reclamar. Es verdad que, si recurres y pierdes, pagarás la multa entera, pero tú tienes el recibo del aparcamiento y la hora está clarísima. Mira bien el plazo en la carta y escribe solo los hechos, sin insultar a nadie. Si quieres, quedamos mañana y te ayudo con el escrito. Tú pones el café.",
  ["argumenty", "jasność", "rejestr"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u9-fine.webp",
    prompt:
      "A sunny Valencia café table in November: a man in his late forties holds an official letter (text not readable) in one hand and a small printed photo of a red car in the other with a triumphant amazed expression, a young blonde woman beside him laughs and points at the photo, an old newspaper and coffee cups on the table, a grey car parked behind them, photorealistic colour photograph, no readable text, no readable licence plates, no logos",
  },
]);
console.log("C1 9B", b.save(), "unit 9 total", renumber(9, C1));
