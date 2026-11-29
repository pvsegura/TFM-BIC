// Spanish for Polish speakers — A2 unit 2B (Una vida en pocas líneas) exercises.
//   node infrastructure/content-authoring/a2-unit-2b.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(2, "es-a2-unit-2-biography", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u2b-listen-born",
  "perceive",
  "Dialog: gdzie i kiedy urodziła się Carmen?",
  "Nací en un pueblo de Teruel, en 1950.",
  [
    "Na wsi w prowincji Teruel, w 1950 roku.",
    "W Walencji, w 1968 roku.",
    "W Madrycie, w 1950 roku.",
  ],
);
b.mc(
  "es-a2-u2b-listen-age",
  "perceive",
  "Dialog: ile lat miała Carmen, kiedy przyjechała do Walencji?",
  "A los dieciocho años vine a Valencia a trabajar.",
  ["Osiemnaście.", "Dwadzieścia osiem.", "Piętnaście."],
);
b.tf(
  "es-a2-u2b-listen-shop",
  "perceive",
  "Dialog: Carmen pracowała w sklepie z odzieżą przez trzydzieści lat.",
  "Trabajé en una tienda de ropa durante treinta años.",
  true,
);
b.mc(
  "es-a2-u2b-listen-met",
  "perceive",
  "Dialog: gdzie Carmen poznała męża?",
  "En un baile, en las fiestas del barrio, en 1972.",
  ["Na zabawie, w czasie festynu dzielnicy.", "W fabryce mebli.", "W sklepie z odzieżą."],
);
b.tf(
  "es-a2-u2b-listen-yes",
  "perceive",
  "Dialog: za pierwszym razem Carmen zgodziła się zatańczyć.",
  "Me pidió un baile… y le dije que no.",
  false,
);
b.mc(
  "es-a2-u2b-listen-wedding",
  "perceive",
  "Dialog: kiedy Carmen wzięła ślub?",
  "Dos años después, en 1974.",
  ["W 1974 roku.", "W 1972 roku.", "W 1978 roku."],
);
b.mc(
  "es-a2-u2b-listen-retired",
  "perceive",
  "Dialog: co robi Carmen od przejścia na emeryturę?",
  "Desde entonces cuido a mis nietos… ¡y voy a clases de baile!",
  [
    "Zajmuje się wnukami i chodzi na lekcje tańca.",
    "Pracuje w sklepie.",
    "Mieszka znowu w Teruel.",
  ],
);
// CONECTAR
b.match(
  "es-a2-u2b-match-life",
  "connect",
  "Połącz etapy życia z tłumaczeniem.",
  "Mudarse = przeprowadzić się; jubilarse = przejść na emeryturę.",
  [
    ["nacer", "urodzić się"],
    ["crecer", "dorastać"],
    ["mudarse", "przeprowadzić się"],
    ["jubilarse", "przejść na emeryturę"],
    ["divorciarse", "rozwieść się"],
  ],
);
b.match(
  "es-a2-u2b-match-connectors",
  "connect",
  "Połącz łączniki z tłumaczeniem.",
  "Łączniki porządkują opowieść w czasie.",
  [
    ["dos años después", "dwa lata później"],
    ["al año siguiente", "w następnym roku"],
    ["desde entonces", "od tamtej pory"],
    ["al final", "w końcu"],
  ],
);
b.mc(
  "es-a2-u2b-mc-jubilarse",
  "connect",
  "Z jakim polskim słowem łączy się jubilarse?",
  "Z „jubileuszem” — od łacińskiego iubilare, cieszyć się.",
  ["Z jubileuszem.", "Z biżuterią.", "Z jabłkiem."],
);
b.mc("es-a2-u2b-mc-nieto", "connect", "Kim jest la nieta?", "Wnuczka: córka twojego dziecka.", [
  "Wnuczką.",
  "Siostrzenicą.",
  "Synową.",
]);
b.ta(
  "es-a2-u2b-ta-word-job",
  "connect",
  "Napisz po hiszpańsku: znaleźć pracę.",
  "Encontrar trabajo.",
  ["encontrar trabajo", "encontrar un trabajo"],
);
// ESTRUCTURAR
b.match(
  "es-a2-u2b-match-stems",
  "structure",
  "Połącz bezokolicznik z formą yo w indefinido.",
  "Nowy rdzeń i końcówka -e bez tildy.",
  [
    ["poder", "pude"],
    ["poner", "puse"],
    ["venir", "vine"],
    ["querer", "quise"],
    ["decir", "dije"],
    ["traer", "traje"],
  ],
);
b.gap(
  "es-a2-u2b-gap-irregular",
  "structure",
  "Uzupełnij formy nieregularne indefinido.",
  "Venir → vino; poder → pude; decir → dijeron; querer → quiso.",
  "El abuelo ___ (venir) otra vez el domingo. Yo no ___ (poder) decir que no. Mis padres ___ (decir) que sí. Carmen nunca ___ (querer) volver.",
  [["vino"], ["pude"], ["dijeron"], ["quiso"]],
);
b.gap(
  "es-a2-u2b-gap-third",
  "structure",
  "Uzupełnij formy w trzeciej osobie (e → i, o → u).",
  "Pedir → pidió; dormir → durmió; morir → murió.",
  "El abuelo me ___ (pedir) un baile. El niño ___ (dormir) diez horas. Mi bisabuelo ___ (morir) en 1990.",
  [["pidió"], ["durmió"], ["murió"]],
);
b.mc(
  "es-a2-u2b-mc-dijeron",
  "structure",
  "Które zdanie jest poprawne?",
  "Po j nie ma i: dijeron, trajeron.",
  ["Mis amigos dijeron que no.", "Mis amigos dijieron que no.", "Mis amigos decieron que no."],
);
b.mc(
  "es-a2-u2b-mc-casarse",
  "structure",
  "„Carmen wyszła za mąż za Manola.” Co wybierasz?",
  "Casarse con — jeden czasownik dla kobiety i mężczyzny.",
  ["Carmen se casó con Manolo.", "Carmen se casó a Manolo.", "Carmen se casó de Manolo."],
);
b.gap(
  "es-a2-u2b-gap-prepositions",
  "structure",
  "Uzupełnij przyimki.",
  "Casarse con, enamorarse de, a los… años, en + rok.",
  "Se enamoró ___ él ___ los veinte años y se casó ___ él ___ 1974.",
  [["de"], ["a"], ["con"], ["en"]],
);
b.mc(
  "es-a2-u2b-mc-durante",
  "structure",
  "„Pracowała w sklepie przez trzydzieści lat” (już nie pracuje). Co wybierasz?",
  "Zamknięty okres → durante. Desde = od kiedy do dziś.",
  [
    "Trabajó en la tienda durante treinta años.",
    "Trabajó en la tienda desde treinta años.",
    "Trabajó en la tienda hace treinta años durante.",
  ],
);
b.order(
  "es-a2-u2b-order-age",
  "structure",
  "Ułóż: W wieku osiemnastu lat przyjechała do Walencji.",
  "A los dieciocho años + vino + a Valencia.",
  ["A los", "dieciocho años", "vino", "a Valencia."],
);
b.order(
  "es-a2-u2b-order-since",
  "structure",
  "Ułóż: Od tamtej pory zajmuję się wnukami.",
  "Desde entonces + cuido (teraźniejszy) + a mis nietos.",
  ["Desde entonces", "cuido", "a mis nietos."],
);
// SONAR
b.mc(
  "es-a2-u2b-sound-1950",
  "sound",
  "Jak przeczytać rok 1950?",
  "Jak liczbę: mil novecientos cincuenta.",
  ["mil novecientos cincuenta", "diecinueve cincuenta", "mil nuevecientos cincuenta"],
);
b.ta("es-a2-u2b-sound-year", "sound", "Napisz słowami rok 2015.", "Dos mil quince — bez y.", [
  "dos mil quince",
]);
b.tf(
  "es-a2-u2b-sound-quinientos",
  "sound",
  "500 to po hiszpańsku cincocientos.",
  "Nie: quinientos. Nieregularne są też setecientos i novecientos.",
  false,
);
// CULTURA
b.mc(
  "es-a2-u2b-culture-vaciada",
  "culture",
  "Kultura: co oznacza la España vaciada?",
  "Wsie, które opustoszały po wyjeździe mieszkańców do miast.",
  ["Opustoszałe wsie po migracji do miast.", "Puste plaże zimą.", "Zamknięte fabryki w Madrycie."],
);
b.tf(
  "es-a2-u2b-culture-grandparents",
  "culture",
  "Kultura: hiszpańscy dziadkowie często opiekują się wnukami.",
  "Odbierają je ze szkoły, gotują obiad, zabierają do parku.",
  true,
);
b.mc(
  "es-a2-u2b-reading-jobs",
  "culture",
  "Lectura: jakie prace wykonywała Clara Campoamor jako młoda dziewczyna?",
  "Fue costurera, dependienta y telefonista.",
  [
    "Była krawcową, sprzedawczynią i telefonistką.",
    "Była nauczycielką i lekarką.",
    "Była aktorką.",
  ],
);
b.mc(
  "es-a2-u2b-reading-law",
  "culture",
  "Lectura: kiedy Clara skończyła prawo?",
  "En 1924, a los treinta y seis años, terminó la carrera de Derecho.",
  ["W 1924 roku, mając 36 lat.", "W 1931 roku, mając 43 lata.", "W 1906 roku, mając 18 lat."],
);
b.tf(
  "es-a2-u2b-reading-vote",
  "culture",
  "Lectura: Hiszpanki po raz pierwszy głosowały w wyborach powszechnych w 1933 roku.",
  "En 1933 las españolas votaron por primera vez en unas elecciones generales.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u2b-translate-born",
  "transform",
  "Napisz po hiszpańsku: Urodziłem się w Krakowie w 1990 roku.",
  "Nací en Cracovia en 1990.",
  ["Nací en Cracovia en 1990.", "Nací en 1990 en Cracovia."],
);
b.ta(
  "es-a2-u2b-translate-moved",
  "transform",
  "Napisz po hiszpańsku: W wieku dwudziestu lat przeprowadziła się do Madrytu.",
  "A los veinte años se mudó a Madrid.",
  ["A los veinte años se mudó a Madrid.", "Se mudó a Madrid a los veinte años."],
);
b.ta(
  "es-a2-u2b-translate-married",
  "transform",
  "Napisz po hiszpańsku: Wzięli ślub dwa lata później.",
  "Se casaron dos años después.",
  ["Se casaron dos años después.", "Se casaron dos años más tarde."],
);
b.ta(
  "es-a2-u2b-translate-said",
  "transform",
  "Napisz po hiszpańsku: Powiedziała, że nie.",
  "Dijo que no.",
  ["Dijo que no."],
);
b.ta(
  "es-a2-u2b-translate-died",
  "transform",
  "Napisz po hiszpańsku: Mój dziadek zmarł pięć lat temu.",
  "Mi abuelo murió hace cinco años.",
  ["Mi abuelo murió hace cinco años."],
);
// EXPRESAR
b.write(
  "es-a2-u2b-write-biography",
  "express",
  "Napisz życiorys kogoś z twojej rodziny albo sławnej polskiej osoby w co najmniej ośmiu zdaniach: urodzenie, nauka, praca, rodzina, ważne wydarzenia.",
  "Sprawdź: nació en…, a los… años…, estudió…, se casó con…, tuvo…, dos años después…, durante…, murió / se jubiló…",
  "Mi abuela Irena nació en un pueblo cerca de Lublin en 1948. A los dieciocho años se mudó a Varsovia y estudió para ser enfermera. Trabajó en un hospital durante treinta y cinco años. En 1970 conoció a mi abuelo en un baile y se casaron dos años después. Tuvieron dos hijos. Se jubiló en 2003 y desde entonces vive en el campo. Siempre dice que fue una vida difícil, pero feliz.",
  ["co najmniej osiem zdań", "daty i wiek", "łączniki czasu", "formy nieregularne"],
  50,
  140,
  10,
);
b.write(
  "es-a2-u2b-write-me",
  "express",
  "Napisz krótko swój własny życiorys: gdzie się urodziłeś, gdzie chodziłeś do szkoły, co studiowałeś, gdzie pracowałeś i od kiedy robisz to, co robisz teraz.",
  "Nací en…, fui al colegio en…, estudié…, trabajé… durante…, desde… vivo / trabajo…",
  "Nací en Gdańsk en 1995. Fui al colegio en mi ciudad y a los diecinueve años me mudé a Poznań para estudiar Economía. Terminé la carrera en 2019. Primero trabajé dos años en un banco y después encontré trabajo en una empresa internacional. Desde 2023 vivo en Wrocław.",
  ["urodzenie i nauka", "praca z durante", "desde + teraźniejszy"],
  35,
  110,
  8,
);
console.log("2B", b.save(), "unit 2 total", renumber(2, A2));

planImages([
  {
    asset: "a2-u2-biography.png",
    prompt:
      "a smiling elderly woman at a dining table shows an old photo album to two young women sitting next to her, coffee cups and small dessert plates on the table, cosy family home after Sunday lunch, warm light, the photos in the album show only blurry small figures, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
