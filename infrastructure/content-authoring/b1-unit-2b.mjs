// Spanish for Polish speakers — B1 unit 2B (Cuando sea mayor… time clauses with the subjunctive) exercises.
//   node infrastructure/content-authoring/b1-unit-2b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u2-letter.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(2, "es-b1-unit-2-dreams", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u2b-listen-letter",
  "perceive",
  "Dialog: do kogo był adresowany list?",
  "A mí misma. «Querida Marta del futuro…»",
  ["Do Marty z przyszłości.", "Do babci Marty.", "Do Świętego Mikołaja."],
);
b.mc(
  "es-b1-u2b-listen-job",
  "perceive",
  "Dialog: kim chciała zostać mała Marta?",
  "Cuando sea mayor, seré veterinaria de dinosaurios.",
  ["Weterynarzem dinozaurów.", "Archeolożką.", "Treserką psów."],
);
b.mc(
  "es-b1-u2b-listen-dog",
  "perceive",
  "Dialog: kiedy Marta adoptuje psa?",
  "En cuanto me mude, adoptaré uno.",
  ["Gdy tylko zmieni mieszkanie.", "Gdy tylko kupi dom z basenem.", "Za dziesięć lat."],
);
b.mc(
  "es-b1-u2b-listen-grandma",
  "perceive",
  "Dialog: jaki warunek stawia babcia?",
  "Vendrá a vivir conmigo cuando haya piscina.",
  ["Musi być basen.", "Nie może być psów.", "Dom musi być blisko morza."],
);
b.tf(
  "es-b1-u2b-listen-paella",
  "perceive",
  "Dialog: Piotrowi paella już zawsze wychodzi.",
  "Seguiré cocinando paellas hasta que una me salga bien.",
  false,
);
b.mc(
  "es-b1-u2b-listen-keep",
  "perceive",
  "Dialog: dlaczego Marta myśli, że nadaje się do przechowania listu?",
  "Siempre aparece cuando pasan veinte años.",
  ["To, co zgubi, i tak po latach się znajduje.", "Nigdy niczego nie gubi.", "Ma w domu sejf."],
);
// CONECTAR
b.match(
  "es-b1-u2b-match-life",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "To etapy życia i plany.",
  [
    ["jubilarse", "przejść na emeryturę"],
    ["mudarse", "przeprowadzić się"],
    ["ahorrar", "oszczędzać"],
    ["independizarse", "wyprowadzić się od rodziców"],
    ["cumplir un sueño", "spełnić marzenie"],
  ],
);
b.mc(
  "es-b1-u2b-frogs",
  "connect",
  "— ¿Cuándo va a limpiar Pablo su cuarto? — Cuando las ranas críen pelo. Kiedy Pablo posprząta?",
  "Żaby nie mają włosów i mieć nie będą.",
  ["Nigdy.", "Wiosną.", "Bardzo szybko."],
);
b.mc(
  "es-b1-u2b-sueno",
  "connect",
  "Tengo un sueño: dar la vuelta al mundo. Co tu znaczy sueño?",
  "Z rodzajnikiem un i celem na przyszłość to nie potrzeba snu.",
  ["Marzenie.", "Senność.", "Sen w nocy."],
);
b.gap(
  "es-b1-u2b-gap-vocab",
  "connect",
  "Uzupełnij: carrera, ahorro, jubiló, negocio.",
  "Studia, oszczędzanie, emerytura i firma.",
  "Cada mes ___ cien euros. Mi abuelo se ___ a los sesenta y cinco. Cuando termine la ___, buscaré trabajo. Mi hermana quiere montar un ___ de flores.",
  [["ahorro"], ["jubiló"], ["carrera"], ["negocio"]],
);
// ESTRUCTURAR
b.match(
  "es-b1-u2b-match-time",
  "structure",
  "Połącz zdanie z tym, o czym mówi.",
  "Decyduje czasownik po cuando.",
  [
    ["Cuando llego a casa, me ducho.", "zwyczaj"],
    ["Cuando llegué a casa, me duché.", "jeden raz w przeszłości"],
    ["Cuando llegue a casa, me ducharé.", "przyszłość"],
    ["¿Cuándo llegas a casa?", "pytanie"],
  ],
);
b.mc(
  "es-b1-u2b-money",
  "structure",
  "„Kiedy będę miał pieniądze, kupię samochód.” Co wybierasz?",
  "Futuro tylko w głównej części zdania.",
  [
    "Cuando tenga dinero, compraré un coche.",
    "Cuando tendré dinero, compraré un coche.",
    "Cuando tenga dinero, compre un coche.",
  ],
);
b.gap(
  "es-b1-u2b-gap-future",
  "structure",
  "Uzupełnij subjuntivo: ser (yo), terminar (tú), llegar (ellos), hacer (el tiempo).",
  "Wszystko to jeszcze się nie wydarzyło.",
  "Cuando ___ mayor, seré médica. Avísame cuando ___. En cuanto ___ los invitados, cenaremos. Iremos a la playa cuando ___ calor.",
  [["sea"], ["termines"], ["lleguen"], ["haga"]],
);
b.gap(
  "es-b1-u2b-gap-three-times",
  "structure",
  "Uzupełnij czasownikiem salir (yo): teraźniejszy, indefinido albo subjuntivo.",
  "Szukaj wskazówek: siempre, ayer, mañana.",
  "Siempre que ___ del trabajo tarde, ceno fuera. Ayer, cuando ___ del trabajo, llovía. Mañana, cuando ___ del trabajo, te llamaré.",
  [["salgo"], ["salí"], ["salga"]],
);
b.mc(
  "es-b1-u2b-until",
  "structure",
  "„Poczekam, aż wrócisz.” Co wybierasz?",
  "Powrót jest w przyszłości; hasta que nie potrzebuje tu przeczenia.",
  ["Esperaré hasta que vuelvas.", "Esperaré hasta que volverás.", "Esperaré hasta vuelves."],
);
b.gap(
  "es-b1-u2b-gap-linkers",
  "structure",
  "Uzupełnij: en cuanto, hasta que, mientras, cada vez que.",
  "Pierwsza chwila, granica końcowa, „tak długo jak” i powtarzanie.",
  "No saldrás ___ termines los deberes. ___ sepa algo, te lo digo. ___ viva en España, comeré fruta todos los días. ___ voy a Cracovia, visito a mi tía.",
  [["hasta que"], ["En cuanto", "Cuando"], ["Mientras"], ["Cada vez que"]],
);
b.mc(
  "es-b1-u2b-if-when",
  "structure",
  "„Jeśli będę miała czas, przyjdę.” (nie jestem pewna) Co wybierasz?",
  "Si nigdy nie łączy się z subjuntivo presente.",
  ["Si tengo tiempo, iré.", "Si tenga tiempo, iré.", "Si tendré tiempo, iré."],
);
b.mc(
  "es-b1-u2b-indirect",
  "structure",
  "„Nie wiem, kiedy przyjedzie pociąg.” Co wybierasz?",
  "To ukryte pytanie, a nie zdanie czasowe.",
  ["No sé cuándo llegará el tren.", "No sé cuando llegue el tren.", "No sé cuando llegar el tren."],
);
b.mc(
  "es-b1-u2b-imperative",
  "structure",
  "„Zadzwoń do mnie, jak dojedziesz.” Co wybierasz?",
  "W głównej części stoi tryb rozkazujący, a dojazd jest przyszły.",
  ["Llámame cuando llegues.", "Llámame cuando llegas.", "Llámame cuando llegarás."],
);
b.gap(
  "es-b1-u2b-gap-stems",
  "structure",
  "Uzupełnij subjuntivo: poder (yo), dormir (nosotros), pedir (tú), sentirse (él).",
  "Czasowniki na -ir zmieniają samogłoskę także w nosotros.",
  "Iré a verte en cuanto ___. Cuando ___ ocho horas, estaremos de mejor humor. Cuando ___ la cuenta, avísame. Volverá al trabajo cuando se ___ mejor.",
  [["pueda"], ["durmamos"], ["pidas"], ["sienta"]],
);
b.order(
  "es-b1-u2b-order-retire",
  "structure",
  "Ułóż: Kiedy przejdę na emeryturę, objadę świat.",
  "Część z cuando na początku, potem przecinek.",
  ["Cuando", "me jubile,", "daré", "la vuelta", "al mundo."],
);
b.mc(
  "es-b1-u2b-habit",
  "structure",
  "„Kiedy wracam z pracy, jestem zmęczona.” (codziennie) Co wybierasz?",
  "Zwyczaj to fakt, więc indicativo.",
  [
    "Cuando vuelvo del trabajo, estoy cansada.",
    "Cuando vuelva del trabajo, estoy cansada.",
    "Cuando volveré del trabajo, estaré cansada.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u2b-to-past",
  "transform",
  "Przenieś w przeszłość (wczoraj, jeden raz): Cuando llegue Ana, cenaremos.",
  "Dwa razy indefinido.",
  ["Cuando llegó Ana, cenamos.", "Cuando Ana llegó, cenamos."],
);
b.ta(
  "es-b1-u2b-to-future",
  "transform",
  "Przenieś w przyszłość: Cuando vengo a Madrid, visito a Ana. (zacznij od Cuando)",
  "Subjuntivo po cuando, futuro w głównej części.",
  ["Cuando venga a Madrid, visitaré a Ana.", "Cuando venga a Madrid, voy a visitar a Ana."],
);
b.ta(
  "es-b1-u2b-join-soon",
  "transform",
  "Połącz, zacznij od En cuanto: Sabré el resultado. Te escribiré enseguida.",
  "Saber ma nieregularny subjuntivo.",
  ["En cuanto sepa el resultado, te escribiré.", "En cuanto sepa el resultado te escribiré."],
);
b.ta(
  "es-b1-u2b-translate-rain",
  "transform",
  "Napisz po hiszpańsku: Wyjdziemy, gdy przestanie padać. (dejar de llover, cuando w środku)",
  "Futuro + cuando + subjuntivo czasownika dejar.",
  ["Saldremos cuando deje de llover.", "Vamos a salir cuando deje de llover."],
);
b.ta(
  "es-b1-u2b-translate-live",
  "transform",
  "Napisz po hiszpańsku: Kiedy będę mieszkać w Hiszpanii, kupię rower.",
  "Vivir w subjuntivo; po przecinku futuro.",
  [
    "Cuando viva en España, compraré una bicicleta.",
    "Cuando viva en España, compraré una bici.",
    "Cuando viva en España, me compraré una bicicleta.",
    "Cuando viva en España, me compraré una bici.",
  ],
);
b.ta(
  "es-b1-u2b-translate-be",
  "transform",
  "Napisz po hiszpańsku pytanie do dziecka: Kim chcesz zostać, jak dorośniesz?",
  "Ser bez rodzajnika i de mayor.",
  ["¿Qué quieres ser de mayor?", "¿Qué quieres ser cuando seas mayor?"],
);
// SONAR
b.gap(
  "es-b1-u2b-sound-tilde",
  "sound",
  "Wpisz cuando albo cuándo.",
  "Akcent mają pytania, także ukryte.",
  "¿___ es tu cumpleaños? Te lo diré ___ lo sepa. Nadie sabe ___ empieza la película. Siempre canto ___ cocino.",
  [["Cuándo"], ["cuando"], ["cuándo"], ["cuando"]],
);
b.tf(
  "es-b1-u2b-sound-stress",
  "sound",
  "W Llámame cuando llegues słowo cuando wymawia się z mocnym akcentem.",
  "Łącznik przykleja się do czasownika i jest nieakcentowany.",
  false,
);
b.mc(
  "es-b1-u2b-sound-pair",
  "sound",
  "W którym zdaniu que wymawia się z akcentem?",
  "Akcent zapisany tyldą słychać.",
  ["¿Qué quieres comer?", "Quiero que comas.", "Dice que come mucho."],
);
// CULTURA
b.mc(
  "es-b1-u2b-culture-lottery",
  "culture",
  "Kto śpiewa numery podczas losowania 22 grudnia?",
  "To tradycja szkoły San Ildefonso.",
  ["Dzieci.", "Znani piosenkarze.", "Zwycięzcy z poprzedniego roku."],
);
b.mc(
  "es-b1-u2b-read-return",
  "culture",
  "List Oli: kiedy Ola wróci do Polski na stałe?",
  "Volveré cuando me canse del sol. Y eso va a pasar cuando las ranas críen pelo.",
  ["Pewnie nigdy.", "Za dziesięć lat.", "Gdy tylko zaoszczędzi trochę pieniędzy."],
);
b.tf(
  "es-b1-u2b-read-tree",
  "culture",
  "List Oli: Ola posadzi jabłoń, gdy będzie miała dom z ogrodem.",
  "Cuando tenga una casa con jardín, plantaré un manzano.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u2b-write-letter",
  "express",
  "Napisz list do siebie za dziesięć lat.",
  "Sprawdź: Cuando leas esta carta…; jeden zwyczaj w teraźniejszym; trzy plany z cuando, en cuanto albo hasta que + subjuntivo; życzenie na koniec.",
  "Querido Marek: cuando leas esta carta, tendrás cuarenta y dos años. Espero que todavía tengas pelo. Hoy vives en Poznań y, cada vez que llueve, sueñas con el sur. Tengo tres planes para ti. En cuanto termine el curso de español, iré a Cádiz un mes. Cuando ahorre lo suficiente, montaré un pequeño café. Y no pararé hasta que el café tenga música en directo los viernes. Si no lo has hecho todavía, empieza mañana. ¡Ojalá seas feliz! Un abrazo, tu yo de hoy.",
  ["początek listu", "zwyczaj", "trzy plany z subjuntivo", "życzenie"],
  60,
  150,
  11,
);
b.write(
  "es-b1-u2b-write-messages",
  "express",
  "Wyjeżdżasz na tydzień, a w twoim mieszkaniu zostaje kolega. Napisz mu pięć krótkich instrukcji z cuando, en cuanto, hasta que albo si.",
  "Sprawdź: tryb rozkazujący w głównej części, subjuntivo po cuando i en cuanto, teraźniejszy po si.",
  "¡Hola, Luis! Cuando llegues, abre las ventanas. En cuanto puedas, riega las plantas del salón. Si llama mi vecina, dile que vuelvo el domingo. Cuando salgas, cierra con dos vueltas. Y espera en casa el martes hasta que venga el técnico de internet, por favor. ¡Gracias por todo! Cuando vuelva, te invito a cenar.",
  ["pięć instrukcji", "subjuntivo po cuando i en cuanto", "si + teraźniejszy"],
  35,
  100,
  8,
);
console.log("B1 2B", b.save(), "unit 2 total", renumber(2, B1));

planImages([
  {
    asset: "b1-u2-letter.webp",
    prompt:
      "Three young friends, two women and one man, sitting on the floor of a childhood bedroom around an open old tin box full of small toys, plastic dinosaurs and a child's colourful drawings of dogs, one woman laughing while she reads an old folded letter seen from the back, the others leaning in and smiling, cardboard moving boxes, soft afternoon light, photorealistic colour photograph, no text, no letters, no numbers, no readable writing, no logos",
  },
]);
