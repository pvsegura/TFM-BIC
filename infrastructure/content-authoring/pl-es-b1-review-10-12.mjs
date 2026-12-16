// Cumulative review of B1 units 10–12 (Polish for Spanish speakers), printed at the end of unit 12 in the
// workbook (phase "review") and available in the app with the unit 12A exercises.
//   node infrastructure/content-authoring/pl-es-b1-review-10-12.mjs
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const r = kit(12, "pl-es-b1-unit-12-report", 9900, PL);
const R = "Repaso 10–12. ";
// Unit 10: od / temu / przez, aspect, właśnie, przestać / zacząć, nadal / znowu / już nie, -ąc
r.gap(
  "pl-es-b1-r1012-time",
  "review",
  `${R}Completa con od, temu o przez.`,
  "Sigue / hace / periodo cerrado.",
  "Przyjechałam do Polski trzy lata ___. Pracuję w firmie ___ roku. ___ dwa lata mieszkałam w Gdańsku.",
  [["temu"], ["od"], ["Przez"]],
);
r.mc(
  "pl-es-b1-r1012-od",
  "review",
  `${R}«Llevo cinco años estudiando polaco.» ¿Qué eliges?`,
  "Od + genitivo + presente.",
  [
    "Od pięciu lat uczę się polskiego.",
    "Przez pięć lat uczę się polskiego.",
    "Pięć lat temu uczę się polskiego.",
  ],
);
r.mc(
  "pl-es-b1-r1012-wlasnie",
  "review",
  `${R}«Acabo de terminar el informe» (mujer). ¿Qué eliges?`,
  "Właśnie + perfectivo.",
  ["Właśnie skończyłam raport.", "Właśnie kończyłam raport.", "Właśnie skończę raport."],
);
r.gap(
  "pl-es-b1-r1012-zaczac",
  "review",
  `${R}Completa con el infinitivo imperfectivo: palić, malować.`,
  "Tras przestać y zacząć: imperfectivo.",
  "Tata przestał ___ i zaczął ___.",
  [["palić"], ["malować"]],
);
r.mc(
  "pl-es-b1-r1012-nadal-nie",
  "review",
  `${R}«Sigo sin tener coche.» ¿Qué eliges?`,
  "Nadal nie…",
  ["Nadal nie mam samochodu.", "Dalej bez samochodu mam.", "Już mam nie samochodu."],
);
r.mc(
  "pl-es-b1-r1012-participle",
  "review",
  `${R}«Trabajando en el hotel, aprendí mucho español.» ¿Qué eliges?`,
  "Mismo sujeto: -ąc.",
  [
    "Pracując w hotelu, nauczyłem się dużo hiszpańskiego.",
    "Pracując w hotelu, hiszpański był łatwy.",
    "Pracować w hotelu, nauczyłem się dużo hiszpańskiego.",
  ],
);
// Unit 11: passive, -no / -to, to, co, numerals
r.gap(
  "pl-es-b1-r1012-passive",
  "review",
  `${R}Completa con zostać: złodzieje (pasado), linia (futuro).`,
  "Concordancia; personas masculinas: zostali.",
  "Złodzieje ___ zatrzymani. Linia ___ otwarta w maju.",
  [["zostali"], ["zostanie"]],
);
r.mc(
  "pl-es-b1-r1012-state",
  "review",
  `${R}«El museo está cerrado los lunes.» ¿Qué eliges?`,
  "Estado: być.",
  [
    "Muzeum jest zamknięte w poniedziałki.",
    "Muzeum zostało zamknięte w poniedziałki.",
    "Muzeum zamknięto w poniedziałki zawsze.",
  ],
);
r.mc(
  "pl-es-b1-r1012-no-to",
  "review",
  `${R}«Detuvieron al sospechoso.» ¿Qué eliges?`,
  "-no / -to + acusativo.",
  ["Zatrzymano podejrzanego.", "Zatrzymano podejrzany.", "Zatrzymane podejrzanego."],
);
r.match(
  "pl-es-b1-r1012-participles",
  "review",
  `${R}Une cada infinitivo con su participio.`,
  "-any, -ony, -ty.",
  [
    ["zbudować", "zbudowany"],
    ["znaleźć", "znaleziony"],
    ["otworzyć", "otwarty"],
    ["wybrać", "wybrany"],
  ],
);
r.gap(
  "pl-es-b1-r1012-to-co",
  "review",
  `${R}Completa con la forma de co: co, czego, o czym.`,
  "El caso que pide el verbo.",
  "To, ___ mnie martwi, to hałas. To, ___ potrzebuję, to spokój. To, ___ marzę, to ogród.",
  [["co"], ["czego"], ["o czym"]],
);
r.mc(
  "pl-es-b1-r1012-percent",
  "review",
  `${R}«El 70 % de los vecinos prefiere un parque.» ¿Qué eliges?`,
  "Verbo en singular.",
  [
    "Siedemdziesiąt procent mieszkańców woli park.",
    "Siedemdziesiąt procent mieszkańców wolą park.",
    "Siedemdziesiąt procentów mieszkańcy wolą park.",
  ],
);
r.mc(
  "pl-es-b1-r1012-kto-ten",
  "review",
  `${R}«Quien llega primero, elige sitio.» ¿Qué eliges?`,
  "Kto…, ten…",
  [
    "Kto pierwszy przyjdzie, ten wybiera miejsce.",
    "Który pierwszy przyjdzie, wybiera miejsce.",
    "Co pierwszy przyjdzie, ten wybiera miejsce.",
  ],
);
// Unit 12 and mixed B1
r.mc(
  "pl-es-b1-r1012-polecam",
  "review",
  `${R}«Te recomiendo que vengas en mayo.» ¿Qué eliges?`,
  "Polecam, żebyś + pasado.",
  [
    "Polecam, żebyś przyjechał w maju.",
    "Polecam, że przyjedziesz w maju.",
    "Polecam, żebyś przyjedziesz w maju.",
  ],
);
r.mc(
  "pl-es-b1-r1012-reported",
  "review",
  `${R}Ayer Marta dijo: «Wrócę jutro». ¿Cómo lo cuentas hoy?`,
  "Mismo tiempo; jutro → dziś.",
  [
    "Powiedziała, że wróci dziś.",
    "Powiedziała, że wróciłaby wczoraj.",
    "Powiedziała, że wraca jutro wczoraj.",
  ],
);
r.mc(
  "pl-es-b1-r1012-ktorego",
  "review",
  `${R}«El piso que busco tiene balcón.» ¿Qué eliges?`,
  "Szukać + genitivo → którego.",
  [
    "Mieszkanie, którego szukam, ma balkon.",
    "Mieszkanie, które szukam, ma balkon.",
    "Mieszkanie, który szukam, ma balkon.",
  ],
);
r.match(
  "pl-es-b1-r1012-vocab",
  "review",
  `${R}Une cada palabra con su traducción.`,
  "Vocabulario de las unidades 10–12.",
  [
    ["stanowisko", "puesto"],
    ["emerytura", "jubilación"],
    ["nagłówek", "titular"],
    ["susza", "sequía"],
  ],
);
r.mc("pl-es-b1-r1012-sound", "review", `${R}¿Cómo suena el final de malując?`, "Ą delante de c.", [
  "[-yonts]",
  "[-yak]",
  "[-yą]",
]);
r.tf(
  "pl-es-b1-r1012-islands",
  "review",
  `${R}Se dice na Majorce y na Teneryfie, pero w Walencji.`,
  "Islas: na.",
  true,
);
r.order(
  "pl-es-b1-r1012-order",
  "review",
  `${R}Ordena: El castillo fue construido en el siglo XIV.`,
  "Zostać + participio.",
  ["Zamek", "został zbudowany", "w czternastym", "wieku."],
);
r.ta(
  "pl-es-b1-r1012-translate",
  "review",
  `${R}Dilo en polaco con znowu: He vuelto a tocar la guitarra (hombre).`,
  "Znowu + presente.",
  ["Znów gram na gitarze.", "Znowu gram na gitarze."],
);
r.ta(
  "pl-es-b1-r1012-warto",
  "review",
  `${R}Dilo con warto: Merece la pena visitar el museo.`,
  "Warto + infinitivo.",
  ["Warto zwiedzić muzeum.", "Warto odwiedzić muzeum."],
);
r.write(
  "pl-es-b1-r1012-write-city",
  "review",
  `${R}Describe cómo ha cambiado tu barrio o tu ciudad en los últimos años.`,
  "Comprueba: od + genitivo, już nie / nadal, zostać + participio, to, co…, porcentaje o fracción, martwi mnie, że…",
  "Od piętnastu lat mieszkam w dzielnicy Russafa w Walencji i bardzo się zmieniła. Stary targ już nie jest taki jak kiedyś, ale dzielnica nadal jest pełna życia. W zeszłym roku został otwarty nowy park, a ulice zostały wyremontowane. To, co lubię najbardziej, to drzewa: ponad połowa ulic ma cień. Martwi mnie jednak, że mieszkania są coraz droższe. Wielu młodych ludzi przestało tu mieszkać.",
  ["od + genitivo / nadal / już nie", "zostać + participio", "to, co / połowa", "martwi mnie, że"],
  60,
  130,
  10,
);
r.write(
  "pl-es-b1-r1012-write-interview",
  "review",
  `${R}Entrevista de trabajo en una agencia de viajes: preséntate y explica por qué eres un buen candidato.`,
  "Comprueba: od + genitivo, temu, przez, właśnie + perfectivo, przestać / znowu, to, co…, condicional.",
  "Nazywam się Pablo i jestem z Sewilli. Od trzech lat mieszkam w Poznaniu. Przez dwa lata pracowałem w recepcji hotelu, a rok temu zacząłem pracować w biurze podróży. Właśnie skończyłem kurs marketingu internetowego. Przestałem pracować w hotelu, bo chciałem znowu pracować w turystyce. To, co lubię najbardziej, to pomaganie ludziom w planowaniu podróży. Myślę, że mógłbym bardzo dobrze obsługiwać klientów z Hiszpanii.",
  ["od / temu / przez", "właśnie skończyłem", "przestać / znowu", "to, co / mógłbym"],
  60,
  130,
  10,
);
console.log("B1 review 10-12 saved", r.save(), "unit 12 total", renumber(12, PL));
