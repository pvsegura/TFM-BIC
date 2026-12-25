// Polish for Spanish speakers — B1 unit 12A (final task: reportaż o twoim mieście; integrates B1: zostać passive, -no / -to,
// reported speech without tense change, polecam, żeby + past / warto, to, co, który / gdzie, od + genitive, nadal) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-12a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u12-valencia.webp arrives (a missing image fails content:validate and every deploy).
// Facts checked 2026-12-16: Turia diverted after the 1957 flood, riverbed park about 9 km; Lonja de la Seda 15th c.,
// UNESCO 1996; Tribunal de las Aguas meets on Thursdays at noon at the cathedral (UNESCO 2009); Fallas UNESCO 2016.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(12, "pl-es-b1-unit-12-report", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u12a-listen-task",
  "perceive",
  "Diálogo: ¿qué quiere la señora Nowicka?",
  "Żeby to nie był nudny przewodnik.",
  [
    "Un reportaje que dé ganas de ir a Valencia.",
    "Una guía con la lista de monumentos.",
    "Una traducción del blog al español.",
  ],
);
b.mc(
  "pl-es-b1-u12a-listen-start",
  "perceive",
  "Diálogo: ¿por dónde empezaría Lucía el reportaje?",
  "Od rzeki, której nie ma.",
  ["Por el antiguo cauce del río, hoy un parque.", "Por la playa.", "Por la catedral."],
);
b.mc(
  "pl-es-b1-u12a-listen-tomek",
  "perceive",
  "Diálogo: ¿qué recuerda Tomek de Valencia?",
  "Jechałem tym parkiem rowerem…",
  [
    "Que fue en bici por el parque casi hasta el mar.",
    "Que se perdió en las Fallas.",
    "Que comió paella de marisco.",
  ],
);
b.mc(
  "pl-es-b1-u12a-listen-thursday",
  "perceive",
  "Diálogo: ¿qué pasa los jueves a mediodía delante de la catedral?",
  "Trybunał Wodny…",
  ["Se reúne el Tribunal de las Aguas.", "Empiezan las Fallas.", "Hay un mercado de flores."],
);
b.tf(
  "pl-es-b1-u12a-listen-paella",
  "perceive",
  "Diálogo: según la abuela de Lucía, la auténtica paella valenciana lleva marisco.",
  "Z kurczakiem, królikiem i fasolą.",
  false,
);
b.mc(
  "pl-es-b1-u12a-listen-photos",
  "perceive",
  "Diálogo: ¿cuándo hará Lucía las fotos?",
  "W marcu lecę do Walencji…",
  ["En marzo, en las Fallas.", "Este fin de semana, en Cracovia.", "Nunca: las busca en internet."],
);
// CONECTAR
b.match(
  "pl-es-b1-u12a-match-report",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario del reportaje.",
  [
    ["zabytek", "monumento"],
    ["stare miasto", "casco antiguo"],
    ["lead", "entradilla"],
    ["atmosfera", "ambiente"],
  ],
);
b.mc(
  "pl-es-b1-u12a-warto",
  "connect",
  "¿Qué significa Warto wejść na wieżę?",
  "Warto + infinitivo.",
  [
    "Merece la pena subir a la torre.",
    "Es peligroso subir a la torre.",
    "No se puede subir a la torre.",
  ],
);
b.match(
  "pl-es-b1-u12a-match-places",
  "connect",
  "Une el nombre polaco con el español.",
  "España en polaco.",
  [
    ["Walencja", "Valencia"],
    ["Sewilla", "Sevilla"],
    ["Saragossa", "Zaragoza"],
    ["Majorka", "Mallorca"],
  ],
);
b.mc(
  "pl-es-b1-u12a-punkt-programu",
  "connect",
  "¿Qué significa obowiązkowy punkt programu en un reportaje?",
  "Obowiązkowy.",
  ["Una visita imprescindible.", "Un horario obligatorio.", "Una entrada de pago."],
);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u12a-gap-passive",
  "structure",
  "Completa la pasiva con zostać en pasado: zbudować (giełda), przenieść (rzeka → przeniesiona).",
  "Zostać y participio concuerdan.",
  "Giełda ___ ___ w XV wieku. Rzeka ___ przeniesiona poza miasto.",
  [["została"], ["zbudowana"], ["została"]],
);
b.mc(
  "pl-es-b1-u12a-no-to",
  "structure",
  "«En el antiguo cauce hicieron un parque» en estilo de reportaje. ¿Qué eliges?",
  "-no / -to + acusativo.",
  [
    "W starym korycie zrobiono park.",
    "W starym korycie zrobiono parku.",
    "W starym korycie zrobiony park.",
  ],
);
b.mc(
  "pl-es-b1-u12a-reported",
  "structure",
  "La abuela dice: «Paella jest z królikiem». ¿Cómo lo cuentas?",
  "El tiempo no cambia.",
  [
    "Babcia mówi, że paella jest z królikiem.",
    "Babcia mówi, że paella była z królikiem.",
    "Babcia mówi, czy paella jest z królikiem.",
  ],
);
b.mc(
  "pl-es-b1-u12a-polecam",
  "structure",
  "«Os recomiendo que vengáis en marzo.» ¿Qué eliges?",
  "Polecam, żebyście + pasado.",
  [
    "Polecam, żebyście przyjechali w marcu.",
    "Polecam, że przyjedziecie w marcu.",
    "Polecam, żebyście przyjeżdżacie w marcu.",
  ],
);
b.gap(
  "pl-es-b1-u12a-gap-imperative",
  "structure",
  "Completa con el imperativo de wy: usiąść → usiądźcie, zamówić, spróbować.",
  "Consejos al lector.",
  "Usiądźcie w kawiarni, ___ horchatę i ___ fartonów.",
  [["zamówcie"], ["spróbujcie"]],
);
b.mc(
  "pl-es-b1-u12a-to-co",
  "structure",
  "«Lo que más me gusta son las tradiciones.» ¿Qué eliges?",
  "To, co…, to…",
  [
    "To, co lubię najbardziej, to tradycje.",
    "Co lubię najbardziej, są tradycje.",
    "To, czego lubię najbardziej, to tradycje.",
  ],
);
b.mc(
  "pl-es-b1-u12a-ktory",
  "structure",
  "«La ciudad en la que nací.» ¿Qué eliges?",
  "W + locativo de który.",
  [
    "Miasto, w którym się urodziłam.",
    "Miasto, w który się urodziłam.",
    "Miasto, które się urodziłam.",
  ],
);
b.gap(
  "pl-es-b1-u12a-gap-time",
  "structure",
  "Completa: od, nadal, od wieków.",
  "Unidad 10.",
  "___ dwóch lat mieszkam w Krakowie, ale ___ czuję, że Walencja to mój dom. Trybunał zbiera się tam ___.",
  [["Od"], ["nadal", "dalej", "wciąż"], ["od wieków"]],
);
b.mc(
  "pl-es-b1-u12a-superlative",
  "structure",
  "«Una de las ciudades más bonitas de España.» ¿Qué eliges?",
  "Jedno z + genitivo plural.",
  [
    "Jedno z najpiękniejszych miast Hiszpanii.",
    "Jedno najpiękniejsze miasto z Hiszpanii.",
    "Jedno z najpiękniejsze miasta Hiszpanii.",
  ],
);
b.tf(
  "pl-es-b1-u12a-islands",
  "structure",
  "Con las islas se usa na: na Majorce, na Teneryfie.",
  "Wyspy: na.",
  true,
);
b.tf(
  "pl-es-b1-u12a-warto-form",
  "structure",
  "Warto cambia de forma según la persona: ja wartam, ty wartasz.",
  "Invariable.",
  false,
);
b.order(
  "pl-es-b1-u12a-order-passive",
  "structure",
  "Ordena: El parque fue diseñado después de la riada.",
  "Zostać + participio.",
  ["Park", "został zaprojektowany", "po", "powodzi."],
);
b.order(
  "pl-es-b1-u12a-order-polecam",
  "structure",
  "Ordena: Os recomiendo que vayáis a la catedral el jueves.",
  "Polecam, żebyście…",
  ["Polecam,", "żebyście poszli", "w czwartek", "pod katedrę."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u12a-to-passive",
  "transform",
  "Pásalo a pasiva con zostać: Mieszkańcy odbudowali kościół w 1950 roku.",
  "Kościół został…",
  [
    "Kościół został odbudowany przez mieszkańców w 1950 roku.",
    "Kościół został odbudowany w 1950 roku przez mieszkańców.",
  ],
);
b.ta(
  "pl-es-b1-u12a-to-reported",
  "transform",
  "Cuenta lo que dijo el guía, empezando por Przewodnik mówił, że: „Park ma dziewięć kilometrów”.",
  "Sin cambio de tiempo.",
  ["Przewodnik mówił, że park ma dziewięć kilometrów."],
);
b.ta(
  "pl-es-b1-u12a-to-polecam",
  "transform",
  "Transforma el consejo con Polecam, żebyście: Przyjedźcie na Fallas.",
  "Żebyście + pasado.",
  ["Polecam, żebyście przyjechali na Fallas."],
);
b.ta(
  "pl-es-b1-u12a-to-warto",
  "transform",
  "Dilo con warto: Merece la pena ver el casco antiguo.",
  "Warto + infinitivo.",
  ["Warto zobaczyć stare miasto.", "Warto zobaczyć starówkę."],
);
b.ta(
  "pl-es-b1-u12a-translate-islands",
  "transform",
  "Dilo en polaco: El verano pasado estuve en Mallorca (mujer).",
  "Na + locativo.",
  ["W zeszłe lato byłam na Majorce.", "Zeszłego lata byłam na Majorce.", "Latem byłam na Majorce."],
);
b.ta(
  "pl-es-b1-u12a-translate-dont-leave",
  "transform",
  "Dilo a los lectores (wy): No os vayáis sin probar la horchata.",
  "Nie wyjeżdżajcie, zanim nie…",
  [
    "Nie wyjeżdżajcie, zanim nie spróbujecie horchaty.",
    "Nie wyjeżdżajcie bez spróbowania horchaty.",
  ],
);
// SONAR
b.mc("pl-es-b1-u12a-sound-walencja", "sound", "¿Cómo suena w Walencji?", "W + W: una w larga.", [
  "[v va-LEN-tsyi]",
  "[ba-LEN-thia]",
  "[va-len-TSI-i]",
]);
b.mc(
  "pl-es-b1-u12a-sound-sewilla",
  "sound",
  "¿Cómo se pronuncia la doble l de Sewilla?",
  "No es la ll española.",
  ["Como una l larga: [se-VIL-la].", "Como la ll española: [se-VI-ya].", "Como ł: [se-VI-wa]."],
);
b.tf(
  "pl-es-b1-u12a-sound-lead",
  "sound",
  "La palabra lead, entradilla, se pronuncia en polaco [lid], como en inglés.",
  "Préstamo del inglés.",
  true,
);
// CULTURA
b.mc(
  "pl-es-b1-u12a-culture-turia",
  "culture",
  "Texto: ¿por qué hay un parque en el antiguo cauce del Turia?",
  "Po wielkiej powodzi…",
  [
    "Porque tras la riada de 1957 el río fue desviado.",
    "Porque el río se secó por el calor.",
    "Porque el río nunca pasó por la ciudad.",
  ],
);
b.mc(
  "pl-es-b1-u12a-culture-tribunal",
  "culture",
  "Texto: ¿cómo funciona el Tribunal de las Aguas?",
  "Wszystko odbywa się ustnie.",
  [
    "Todo es oral, sin documentos escritos.",
    "Por correo electrónico.",
    "Con abogados y jueces profesionales.",
  ],
);
b.tf(
  "pl-es-b1-u12a-culture-fallas",
  "culture",
  "Las Fallas son Patrimonio Cultural Inmaterial de la UNESCO desde 2016.",
  "UNESCO.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b1-u12a-write-report",
  "express",
  "Tarea final: escribe en polaco un reportaje sobre tu ciudad para lectores polacos (título, lead, tres párrafos).",
  "Comprueba: zostać + participio y -no / -to, estilo indirecto, to, co / który / gdzie, polecam, żebyście… / warto, conectores.",
  "SEWILLA: MIASTO, GDZIE NAWET ZIMĄ JEST CIEPŁO. Pomarańcze na ulicach, flamenco i najstarsze tradycje Andaluzji. Katedra w Sewilli została zbudowana na miejscu meczetu, a jej wieża, Giralda, była kiedyś minaretem. Dziadek mówi, że jako dziecko wchodził na nią co niedzielę. To, co lubię najbardziej, to jednak dzielnica Triana, gdzie mieszkają artyści i gdzie wieczorem słychać gitary. Poza tym w Sewilli je się bardzo dobrze. Polecam, żebyście przyjechali wiosną, a nie latem, bo w sierpniu jest za gorąco. Warto.",
  ["tytuł + lead", "zostać + participio", "mówi, że…", "polecam, żebyście / warto"],
  60,
  180,
  12,
);
b.write(
  "pl-es-b1-u12a-write-email",
  "express",
  "Escribe un correo a tu jefa para enviarle el reportaje y contarle cómo has trabajado en él.",
  "Comprueba: registro formal (Pani), właśnie + perfectivo, od + genitivo, mówił, że…, jak tylko + futuro.",
  "Szanowna Pani, w załączniku przesyłam reportaż o Walencji, o który Pani prosiła. Właśnie go skończyłam: pracowałam nad nim od dwóch tygodni. W marcu byłam w Walencji i sama zrobiłam zdjęcia. Rozmawiałam z przewodnikiem, który mówił, że Trybunał Wodny zbiera się od wieków, i z babcią, która opowiedziała mi kilka historii. Jak tylko dostanę Pani uwagi, wprowadzę poprawki. Z poważaniem, Lucía Martínez",
  ["Szanowna Pani,", "właśnie skończyłam", "mówił, że…", "jak tylko"],
  50,
  120,
  9,
);
console.log("B1 12A", b.save(), "unit 12 total", renumber(12, PL));
