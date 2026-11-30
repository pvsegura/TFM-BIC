// Spanish for Polish speakers — A2 unit 8B (Lo mejor de España: superlatives) exercises.
//   node infrastructure/content-authoring/a2-unit-8b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u8-quiz.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(8, "es-a2-unit-8-records", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u8b-listen-mountain",
  "perceive",
  "Dialog: jaka jest najwyższa góra Hiszpanii według Sofíi?",
  "El más alto de España es el Teide, en Tenerife.",
  ["Teide na Teneryfie.", "Mulhacén w Sierra Nevada.", "Aneto w Pirenejach."],
);
b.tf(
  "es-a2-u8b-listen-mulhacen",
  "perceive",
  "Dialog: Mulhacén jest najwyższy na Półwyspie Iberyjskim.",
  "El Mulhacén es el más alto de la península.",
  true,
);
b.mc(
  "es-a2-u8b-listen-river",
  "perceive",
  "Dialog: dlaczego odpowiedź na pytanie o rzekę to Ebro, a nie Tag?",
  "El Tajo es el más largo, pero termina en Portugal.",
  ["Bo Tag kończy się w Portugalii.", "Bo Ebro jest dłuższe od Tagu.", "Bo Tag wysycha latem."],
);
b.mc(
  "es-a2-u8b-listen-botin",
  "perceive",
  "Dialog: z którego roku jest restauracja Botín?",
  "Es el Botín, de 1725.",
  ["Z 1725.", "Z 1825.", "Z 1625."],
);
b.mc(
  "es-a2-u8b-listen-cochinillo",
  "perceive",
  "Dialog: co Ola jadła w Botínie?",
  "El cochinillo estaba riquísimo.",
  ["Pieczone prosię.", "Paellę.", "Tortillę."],
);
b.mc(
  "es-a2-u8b-listen-dish",
  "perceive",
  "Dialog: jaka jest najsłynniejsza hiszpańska potrawa według Sofíi?",
  "La paella, claro. Es uno de los platos más conocidos de Europa.",
  ["Paella.", "Gazpacho.", "Tortilla."],
);
b.tf(
  "es-a2-u8b-listen-winner",
  "perceive",
  "Dialog: drużyna przyjaciół przegrała quiz.",
  "El equipo ganador de esta noche es… «Los Más Listos»! — ¡Somos nosotros!",
  false,
);
// CONECTAR
b.match(
  "es-a2-u8b-match-geo",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo geograficzne.",
  [
    ["la península", "półwysep"],
    ["la sierra", "pasmo górskie"],
    ["la isla", "wyspa"],
    ["el desierto", "pustynia"],
    ["la costa", "wybrzeże"],
  ],
);
b.match(
  "es-a2-u8b-match-opposites",
  "connect",
  "Połącz przymiotniki z ich przeciwieństwami.",
  "Pary przymiotników do rekordów.",
  [
    ["alto", "bajo"],
    ["largo", "corto"],
    ["antiguo", "moderno"],
    ["el mejor", "el peor"],
  ],
);
b.mc(
  "es-a2-u8b-mc-peninsula",
  "connect",
  "Co dosłownie znaczy península?",
  "Z łaciny paene insula — prawie wyspa.",
  ["Prawie wyspa.", "Mała wyspa.", "Długie wybrzeże."],
);
b.mc(
  "es-a2-u8b-mc-cochinillo",
  "connect",
  "Czym jest cochinillo?",
  "Pieczonym prosięciem, typowym dla Segowii i Madrytu.",
  ["Pieczonym prosięciem.", "Rodzajem sera.", "Zupą rybną."],
);
b.ta("es-a2-u8b-ta-word-wyspa", "connect", "Napisz po hiszpańsku: wyspa.", "La isla.", [
  "la isla",
  "isla",
]);
// ESTRUCTURAR
b.gap(
  "es-a2-u8b-gap-superlative",
  "structure",
  "Uzupełnij stopień najwyższy.",
  "Rodzajnik + (rzeczownik) + más + przymiotnik + de.",
  "El Teide es la montaña ___ alta ___ España. El Botín es el restaurante más antiguo ___ mundo.",
  [["más"], ["de"], ["del"]],
);
b.mc(
  "es-a2-u8b-mc-de",
  "structure",
  "Które zdanie jest poprawne?",
  "Po stopniu najwyższym: de (nie en).",
  [
    "Es la ciudad más grande de Polonia.",
    "Es la ciudad más grande en Polonia.",
    "Es la ciudad la más grande Polonia.",
  ],
);
b.gap(
  "es-a2-u8b-gap-mejor",
  "structure",
  "Uzupełnij mejor albo peor.",
  "El mejor = najlepszy; el peor = najgorszy.",
  "La ___ paella es la de Valencia. Ayer fue el ___ día del año: llovió y perdí el tren.",
  [["mejor"], ["peor"]],
);
b.mc(
  "es-a2-u8b-mc-mas-mejor",
  "structure",
  "Które zdanie jest poprawne?",
  "Mejor nie łączy się z más.",
  [
    "Es el mejor restaurante de la ciudad.",
    "Es el más mejor restaurante de la ciudad.",
    "Es el más bueno restaurante de la ciudad.",
  ],
);
b.gap(
  "es-a2-u8b-gap-uno-de",
  "structure",
  "Uzupełnij uno de los / una de las i liczbę mnogą.",
  "Uno de los + rzeczownik i przymiotnik w liczbie mnogiej.",
  "La paella es uno ___ ___ platos más ___ (znany) de Europa. Cádiz es una de las ciudades más ___ (stary) de Europa.",
  [["de"], ["los"], ["conocidos"], ["antiguas"]],
);
b.gap(
  "es-a2-u8b-gap-isimo",
  "structure",
  "Uzupełnij formy na -ísimo.",
  "Rico → riquísimo; largo → larguísimo; caro → carísimo.",
  "El cochinillo estaba ___ (rico), el viaje fue ___ (largo) y el hotel era ___ (caro).",
  [["riquísimo"], ["larguísimo"], ["carísimo"]],
);
b.mc(
  "es-a2-u8b-mc-muy",
  "structure",
  "Które zdanie jest poprawne?",
  "-ísimo już znaczy „bardzo”: bez muy.",
  [
    "La paella estaba riquísima.",
    "La paella estaba muy riquísima.",
    "La paella estaba más riquísima.",
  ],
);
b.mc(
  "es-a2-u8b-mc-lo",
  "structure",
  "„Najlepsze w podróży było morze.” Co wybierasz?",
  "Lo mejor + de + rzeczownik.",
  [
    "Lo mejor del viaje fue el mar.",
    "El mejor del viaje fue el mar.",
    "La mejor del viaje fue el mar.",
  ],
);
b.order(
  "es-a2-u8b-order-river",
  "structure",
  "Ułóż: Wisła jest najdłuższą rzeką Polski.",
  "El Vístula es + el río más largo + de Polonia.",
  ["El Vístula", "es el río", "más largo", "de Polonia."],
);
b.order(
  "es-a2-u8b-order-one-of",
  "structure",
  "Ułóż: To jedno z najpiękniejszych miast Hiszpanii.",
  "Es una de las ciudades + más bonitas + de España.",
  ["Es una de", "las ciudades", "más bonitas", "de España."],
);
// SONAR
b.mc(
  "es-a2-u8b-sound-riquisimo",
  "sound",
  "Gdzie pada akcent w riquísimo?",
  "Na QUÍ: ri-QUÍ-si-mo.",
  ["Na QUÍ.", "Na RI.", "Na SI."],
);
b.tf(
  "es-a2-u8b-sound-facilisimo",
  "sound",
  "W facilísimo akcent zostaje na pierwszej sylabie, tak jak w fácil.",
  "Nie: akcent przesuwa się na LÍ — fa-ci-LÍ-si-mo.",
  false,
);
b.mc(
  "es-a2-u8b-sound-spelling",
  "sound",
  "Jak zapisać formę na -ísimo od largo?",
  "G → gu przed i: larguísimo.",
  ["larguísimo", "largísimo", "larguisimo"],
);
// CULTURA
b.mc("es-a2-u8b-culture-teide", "culture", "Kultura: ile metrów ma Teide?", "3715 metrów.", [
  "3715 m.",
  "3479 m.",
  "2499 m.",
]);
b.tf(
  "es-a2-u8b-culture-mexico",
  "culture",
  "Kultura: krajem z największą liczbą osób mówiących po hiszpańsku jest Hiszpania.",
  "Nie: jest nim Meksyk.",
  false,
);
b.mc(
  "es-a2-u8b-culture-speakers",
  "culture",
  "Kultura: ilu rodzimych użytkowników ma hiszpański według Instituto Cervantes?",
  "Około pięciuset milionów.",
  ["Około 500 milionów.", "Około 50 milionów.", "Około 2 miliardów."],
);
b.mc(
  "es-a2-u8b-reading-tajo",
  "culture",
  "Lectura: gdzie kończy się Tag?",
  "Termina en Lisboa, en Portugal.",
  ["W Lizbonie.", "W Madrycie.", "W Walencji."],
);
b.tf(
  "es-a2-u8b-reading-oven",
  "culture",
  "Lectura: piec w Botínie działa od prawie trzystu lat.",
  "Su horno de leña lleva casi trescientos años funcionando.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u8b-translate-highest",
  "transform",
  "Napisz po hiszpańsku: To najwyższa góra w Polsce.",
  "Es la montaña más alta de Polonia.",
  ["Es la montaña más alta de Polonia."],
);
b.ta(
  "es-a2-u8b-translate-best",
  "transform",
  "Napisz po hiszpańsku: To najlepszy dzień tygodnia.",
  "Es el mejor día de la semana.",
  ["Es el mejor día de la semana."],
);
b.ta(
  "es-a2-u8b-translate-one-of",
  "transform",
  "Napisz po hiszpańsku: To jedna z najsłynniejszych potraw.",
  "Es uno de los platos más famosos.",
  [
    "Es uno de los platos más famosos.",
    "Es una de las comidas más famosas.",
    "Es uno de los platos más conocidos.",
  ],
);
b.ta(
  "es-a2-u8b-translate-delicious",
  "transform",
  "Napisz po hiszpańsku (z -ísimo): Zupa była przepyszna.",
  "La sopa estaba riquísima.",
  ["La sopa estaba riquísima."],
);
b.ta(
  "es-a2-u8b-translate-worst",
  "transform",
  "Napisz po hiszpańsku: Najgorszy był upał.",
  "Lo peor fue el calor.",
  ["Lo peor fue el calor."],
);
// EXPRESAR
b.write(
  "es-a2-u8b-write-quiz",
  "express",
  "Napisz pięć pytań quizowych o Polsce z odpowiedziami, używając stopnia najwyższego.",
  "Sprawdź: ¿Cuál es el / la… más… de Polonia? — El / la… es…; uno de los / una de las…",
  "¿Cuál es el río más largo de Polonia? — El Vístula. ¿Cuál es la montaña más alta? — El Rysy, en los Tatras. ¿Cuál es la universidad más antigua? — La Universidad Jagellónica de Cracovia. ¿Cuál es el lago más grande? — El Śniardwy, en Masuria. ¿Cuál es uno de los platos más famosos? — Los pierogi.",
  ["pięć pytań", "stopień najwyższy z de", "uno de los…"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u8b-write-city",
  "express",
  "Opisz swoje miasto: co jest w nim najlepsze, a co najgorsze, i jakie rzeczy są „-ísimo”.",
  "Lo mejor de mi ciudad es…, lo peor es…, el sitio más bonito es…, …es carísimo / riquísimo…",
  "Lo mejor de Lublin es el casco antiguo: es uno de los más bonitos del este de Polonia. Lo peor es el tráfico por la mañana. El sitio más bonito para mí es el castillo. Los pierogi de mi abuela están riquísimos y el invierno es larguísimo.",
  ["lo mejor / lo peor", "stopień najwyższy", "-ísimo"],
  30,
  100,
  8,
);
console.log("8B", b.save(), "unit 8 total", renumber(8, A2));

planImages([
  {
    asset: "a2-u8-quiz.png",
    prompt:
      "Four young friends at a table in a cosy bar during a pub quiz night, laughing and discussing their answers over a sheet of paper, drinks on the table, warm evening light, photorealistic colour photograph, no text, no letters, no numbers, no signs, no labels, no logos, blank paper",
  },
]);
