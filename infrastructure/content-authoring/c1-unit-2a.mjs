// Spanish for Polish speakers — C1 unit 2A (Yo diría que…: softening opinions and criticism — yo diría que, me da la
// impresión de que, un pelín, igual / a lo mejor + indicativo, tampoco es que + subjuntivo, condicional proposals;
// hidden refusals: ya veremos, ya te diré) exercises.
//   node infrastructure/content-authoring/c1-unit-2a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u2-logo.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const a = kit(2, "es-c1-unit-2-softening", 0, C1);
// PERCIBIR
a.mc(
  "es-c1-u2a-listen-what",
  "perceive",
  "Dialog: co Nuria pokazuje przyjaciołom?",
  "La panadería.",
  ["Logo swojej nowej piekarni.", "Projekt swojego mieszkania.", "Nowy przepis na chleb."],
);
a.mc(
  "es-c1-u2a-listen-colour",
  "perceive",
  "Dialog: co Carlosowi nie pasuje w logo?",
  "Un pelín…",
  ["Kolor jest trochę za ciemny jak na piekarnię.", "Logo jest za małe.", "Na logo nie ma nazwy."],
);
a.mc("es-c1-u2a-listen-ola", "perceive", "Dialog: jakie wrażenie ma Ola?", "De lejos…", [
  "Że z daleka nazwa jest mało czytelna.",
  "Że logo jest za drogie.",
  "Że brązowy jest piękny.",
]);
a.tf(
  "es-c1-u2a-listen-letter",
  "perceive",
  "Dialog: Carlos uważa, że czcionka jest brzydka.",
  "Tampoco es que sea fea.",
  false,
);
a.mc("es-c1-u2a-listen-proposal", "perceive", "Dialog: co proponuje Carlos?", "Yo probaría…", [
  "Jaśniejszy brąz i prostszą czcionkę.",
  "Zmienić nazwę piekarni.",
  "Poszukać innego projektanta.",
]);
a.mc(
  "es-c1-u2a-listen-end",
  "perceive",
  "Dialog: dlaczego Nuria wspomina o trzystu euro?",
  "No es por nada…",
  [
    "Bo tyle zapłaciła projektantowi i nie chce tego wyrzucić.",
    "Bo tyle kosztuje szyld.",
    "Bo chce, żeby Carlos jej zapłacił.",
  ],
);
// CONECTAR
a.match(
  "es-c1-u2a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["un pelín", "odrobinkę"],
    ["la letra", "czcionka"],
    ["una espiga", "kłos"],
    ["cobrar", "wziąć pieniądze"],
  ],
);
a.mc("es-c1-u2a-igual", "connect", "Co znaczy Igual me equivoco?", "Igual na początku zdania.", [
  "Może się mylę.",
  "Tak samo się mylę.",
  "Zawsze się mylę.",
]);
a.mc(
  "es-c1-u2a-no-es-por-nada",
  "connect",
  "Co zapowiada no es por nada, pero…?",
  "Skromny wstęp.",
  ["Coś ważnego, często pretensję.", "Że nic się nie stało.", "Że mówiący nie ma zdania."],
);
a.tf(
  "es-c1-u2a-eso-si",
  "connect",
  "W Está muy bien, eso sí, un poco caro wyrażenie eso sí wprowadza zastrzeżenie.",
  "Tylko że…",
  true,
);
// ESTRUCTURAR
a.match(
  "es-c1-u2a-match-strategies",
  "structure",
  "Połącz wyrażenie ze strategią.",
  "Narzędzia łagodzenia.",
  [
    ["me da la impresión de que", "moje wrażenie, nie fakt"],
    ["un pelín", "zmniejszenie problemu"],
    ["a lo mejor", "niepewność"],
    ["yo probaría", "propozycja w condicional"],
  ],
);
a.mc(
  "es-c1-u2a-mood-alomejor",
  "structure",
  "Które zdanie jest poprawne?",
  "A lo mejor + indicativo.",
  [
    "A lo mejor es demasiado oscuro.",
    "A lo mejor sea demasiado oscuro.",
    "A lo mejor fuera demasiado oscuro.",
  ],
);
a.mc(
  "es-c1-u2a-mood-tampoco",
  "structure",
  "Które zdanie jest poprawne?",
  "Tampoco es que + subjuntivo.",
  ["Tampoco es que esté mal.", "Tampoco es que está mal.", "Tampoco es que estar mal."],
);
a.mc(
  "es-c1-u2a-mood-quizas",
  "structure",
  "Które zdanie wyraża NAJWIĘCEJ wątpliwości?",
  "Quizás + subjuntivo.",
  ["Quizás sea mejor esperar.", "Quizás es mejor esperar.", "Es mejor esperar."],
);
a.mc(
  "es-c1-u2a-softest",
  "structure",
  "Które zdanie najłagodniej krytykuje prezentację kolegi?",
  "Kilka strategii naraz.",
  [
    "Está muy bien. Yo diría, eso sí, que es un pelín larga.",
    "Es demasiado larga.",
    "La presentación está mal.",
  ],
);
a.mc("es-c1-u2a-proposal", "structure", "Jak uprzejmie zaproponować zmianę?", "Condicional.", [
  "¿No sería mejor poner menos texto?",
  "Pon menos texto.",
  "Tienes que poner menos texto.",
]);
a.tf(
  "es-c1-u2a-igual-mood",
  "structure",
  "Po igual w znaczeniu „może” używa się subjuntivo: igual sea mejor.",
  "Jak a lo mejor.",
  false,
);
a.gap(
  "es-c1-u2a-gap-mood",
  "structure",
  "Uzupełnij odpowiednią formą ser: indicativo po a lo mejor, subjuntivo po tampoco es que.",
  "Es / sea.",
  "A lo mejor ___ algo complicado, pero tampoco es que ___ imposible.",
  [["es"], ["sea"]],
);
a.gap(
  "es-c1-u2a-gap-conditional",
  "structure",
  "Uzupełnij w condicional: decir (yo), probar (yo), haber.",
  "Diría, probaría, habría.",
  "Yo ___ que el título es largo. Yo ___ con algo más corto. ___ que preguntar al cliente.",
  [["diría"], ["probaría"], ["Habría"]],
);
a.order(
  "es-c1-u2a-order-impression",
  "structure",
  "Ułóż: Może się mylę, ale mam wrażenie, że jest za drogie.",
  "Igual…, pero me da la impresión de que…",
  ["Igual me equivoco,", "pero me da la impresión", "de que es", "demasiado caro."],
);
a.order(
  "es-c1-u2a-order-vamos",
  "structure",
  "Ułóż: Ale w sumie to bardzo dobry pomysł.",
  "Pero vamos, que…",
  ["Pero vamos,", "que es", "muy buena idea."],
);
a.tf(
  "es-c1-u2a-impersonal",
  "structure",
  "No se lee bien brzmi łagodniej niż No lo has escrito bien, bo nie wskazuje winnego.",
  "Bezosobowo.",
  true,
);
// TRANSFORMAR
a.ta(
  "es-c1-u2a-soften-1",
  "transform",
  "Złagodź z yo diría que i un pelín: El texto es largo.",
  "Yo diría que…",
  ["Yo diría que el texto es un pelín largo.", "Yo diría que el texto es un pelín extenso."],
);
a.ta(
  "es-c1-u2a-soften-2",
  "transform",
  "Złagodź z me da la impresión de que: Los clientes no lo van a entender.",
  "Me da la impresión de que…",
  [
    "Me da la impresión de que los clientes no lo van a entender.",
    "Me da la impresión de que los clientes no van a entenderlo.",
  ],
);
a.ta(
  "es-c1-u2a-soften-3",
  "transform",
  "Złagodź z tampoco es que: Es caro, pero no muchísimo.",
  "Tampoco es que + subjuntivo.",
  ["Tampoco es que sea carísimo.", "Tampoco es que sea muy caro.", "Tampoco es que sea tan caro."],
);
a.ta(
  "es-c1-u2a-propose",
  "transform",
  "Zamień polecenie na propozycję z yo + condicional: Cambia el color.",
  "Yo cambiaría…",
  ["Yo cambiaría el color.", "Yo cambiaría el color, la verdad."],
);
a.ta(
  "es-c1-u2a-fix-mood",
  "transform",
  "Popraw błąd: A lo mejor tenga razón el diseñador.",
  "A lo mejor + indicativo.",
  ["A lo mejor tiene razón el diseñador.", "A lo mejor el diseñador tiene razón."],
);
a.ta(
  "es-c1-u2a-translate",
  "transform",
  "Powiedz po hiszpańsku: Może się mylę, ale trzeba by poprosić o drugą wersję.",
  "Igual…, pero habría que…",
  [
    "Igual me equivoco, pero habría que pedir otra versión.",
    "A lo mejor me equivoco, pero habría que pedir otra versión.",
    "Igual me equivoco, pero habría que pedirle otra versión.",
  ],
);
// SONAR
a.mc("es-c1-u2a-sound-aver", "sound", "Jak mówi się A ver…, kiedy się zastanawiasz?", "Namysł.", [
  "Przeciągając ostatnią sylabę: [a BEEER]",
  "Krótko i głośno: [a BER!]",
  "Szeptem, bez akcentu",
]);
a.mc(
  "es-c1-u2a-sound-eh",
  "sound",
  "Jak brzmi ¿eh? w tampoco es que sea fea, ¿eh??",
  "Szuka zgody.",
  ["Wznosząco, jak pytanie.", "Opadająco, jak rozkaz.", "Nie wymawia się go."],
);
a.tf(
  "es-c1-u2a-sound-praise",
  "sound",
  "Pochwałę mówi się wyraźnie, a zastrzeżenie zwykle trochę ciszej i szybciej.",
  "Melodia ostrożności.",
  true,
);
// CULTURA
a.mc(
  "es-c1-u2a-culture-veremos",
  "culture",
  "Tekst: co zwykle znaczy Ya veremos?",
  "Diccionario.",
  ["Raczej nie.", "Na pewno tak.", "Odpowiem jutro rano."],
);
a.mc("es-c1-u2a-culture-real-yes", "culture", "Tekst: po czym poznać prawdziwe „tak”?", "Detale.", [
  "Pojawia się dzień, godzina albo praktyczne pytanie.",
  "Ktoś powtarza sí, sí.",
  "Ktoś mówi a ver si quedamos.",
]);
a.tf(
  "es-c1-u2a-culture-pensare",
  "culture",
  "Tekst: me lo pensaré powiedziane przez klienta często jest uprzejmym „nie”.",
  "Ukryte „nie”.",
  true,
);
// EXPRESAR
a.write(
  "es-c1-u2a-write-feedback",
  "express",
  "Przyjaciel przysłał ci tekst swojej strony internetowej i prosi o szczerą opinię. Napisz odpowiedź: pochwała, dwa zastrzeżenia i propozycje zmian.",
  "Sprawdź: pochwała na początku, yo diría que / me da la impresión de que, un pelín / algo, igual / a lo mejor + indicativo, tampoco es que + subjuntivo, propozycje w condicional, pero vamos, que… na końcu.",
  "¡Me encanta la web! Las fotos son preciosas y se nota el trabajo. Yo diría, eso sí, que el texto de inicio es un pelín largo: igual la gente no llega al final. También me da la impresión de que el botón de contacto está algo escondido. Tampoco es que sea grave, ¿eh? Yo probaría con un texto más corto y pondría el botón arriba. Pero vamos, que está genial y seguro que te va a ir muy bien.",
  ["pochwała", "dwa zastrzeżenia złagodzone", "propozycje w condicional", "zakończenie"],
  50,
  120,
  9,
);
a.write(
  "es-c1-u2a-write-decode",
  "express",
  "Kolega z pracy odpowiedział na twoje zaproszenie: «Sí, sí, a ver si quedamos un día. Ya te diré». Napisz, co to według ciebie znaczy, i zaproponuj konkretną odpowiedź, która pozwoli sprawdzić, czy to prawdziwe „tak”.",
  "Sprawdź: interpretacja (raczej nie / niezobowiązująco), konkretna propozycja z dniem i godziną, uprzejmy ton bez nacisku.",
  "Creo que no es un sí de verdad: «a ver si quedamos» y «ya te diré» suelen significar que no hay plan. Para saberlo, le escribiría algo concreto pero sin presionar: «¡Genial! ¿Te viene bien el jueves a las siete en el bar de abajo? Si no puedes, no pasa nada». Si contesta con una hora, es un sí; si vuelve a decir «ya veremos», lo dejo estar.",
  ["interpretacja", "konkretna propozycja", "uprzejmy ton"],
  40,
  110,
  9,
);
planImages([
  {
    asset: "c1-u2-logo.webp",
    prompt:
      "A small new bakery in Valencia before opening: a friendly baker in her late fifties proudly holds up a printed logo design on paper while two friends, a man in his forties and a young blonde woman, look at it with polite, slightly hesitant smiles, bread shelves and a wooden counter behind them, warm morning light, photorealistic colour photograph, the paper seen from behind so no design is visible, no text, no letters, no logos",
  },
]);
console.log("C1 2A", a.save(), "unit 2 total", renumber(2, C1));
