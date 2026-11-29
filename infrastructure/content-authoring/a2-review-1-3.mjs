// Cumulative review of A2 units 1–3 (Spanish for Polish speakers), printed at the end of unit 3 in
// the workbook (phase "review") and available in the app with the unit 3B exercises.
//   node infrastructure/content-authoring/a2-review-1-3.mjs
import { kit, renumber } from "./ex-kit.mjs";

const A2 = { level: "a2", status: "draft" };
const r = kit(3, "es-a2-unit-3-trip", 1000, A2);
const R = "Powtórka 1–3. ";
r.gap(
  "es-a2-r13-participles",
  "review",
  `${R}Uzupełnij imiesłowy.`,
  "Hacer → hecho, ver → visto, escribir → escrito, volver → vuelto.",
  "¿Qué has ___ (hacer) hoy? He ___ (ver) una película, he ___ (escribir) dos correos y he ___ (volver) a casa temprano.",
  [["hecho"], ["visto"], ["escrito"], ["vuelto"]],
);
r.mc(
  "es-a2-r13-agreement",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Imiesłów po haber się nie zmienia: han estado.",
  [
    "Mis hermanas nunca han estado en Polonia.",
    "Mis hermanas nunca han estadas en Polonia.",
    "Mis hermanas han nunca estado en Polonia.",
  ],
);
r.mc(
  "es-a2-r13-ya",
  "review",
  `${R}„Jeszcze nie wysłałem raportu.” Co wybierasz?`,
  "Todavía no / aún no = jeszcze nie. Ya no = już nie.",
  [
    "Todavía no he enviado el informe.",
    "Ya no he enviado el informe.",
    "No todavía he enviado el informe.",
  ],
);
r.ta(
  "es-a2-r13-acabar",
  "review",
  `${R}Napisz po hiszpańsku: Właśnie przyszedłem.`,
  "Acabar de w czasie teraźniejszym: acabo de llegar.",
  ["Acabo de llegar."],
);
r.gap(
  "es-a2-r13-reflexive",
  "review",
  `${R}Uzupełnij w pretérito perfecto.`,
  "Zaimek przed haber: me he levantado, se ha duchado.",
  "Hoy ___ (yo, levantarse) a las seis y mi hermano ___ (ducharse) a las siete.",
  [["me he levantado"], ["se ha duchado"]],
);
r.gap(
  "es-a2-r13-regular",
  "review",
  `${R}Uzupełnij indefinido.`,
  "-ar: -é, -ó, -aron; -er/-ir: -í, -ió, -ieron.",
  "Ayer ___ (yo, trabajar) mucho, Ana ___ (salir) tarde y mis padres ___ (comer) en casa.",
  [["trabajé"], ["salió"], ["comieron"]],
);
r.match(
  "es-a2-r13-irregular",
  "review",
  `${R}Połącz bezokolicznik z formą él / ella w indefinido.`,
  "Nieregularne bez tildy: fue, hizo, tuvo, vino, dijo, pudo.",
  [
    ["ir / ser", "fue"],
    ["hacer", "hizo"],
    ["tener", "tuvo"],
    ["venir", "vino"],
    ["decir", "dijo"],
    ["poder", "pudo"],
  ],
);
r.gap(
  "es-a2-r13-stem",
  "review",
  `${R}Uzupełnij formy w trzeciej osobie.`,
  "E → i, o → u w él / ellos: pidió, durmieron.",
  "El cliente ___ (pedir) la cuenta y los niños ___ (dormir) en el coche.",
  [["pidió"], ["durmieron"]],
);
r.mc(
  "es-a2-r13-frame-1",
  "review",
  `${R}Który czas? „Esta semana ___ mucho.”`,
  "Esta semana → ramka trwa → perfecto.",
  ["he trabajado", "trabajé", "trabajo ayer"],
);
r.mc(
  "es-a2-r13-frame-2",
  "review",
  `${R}Który czas? „En 2019 ___ a México.”`,
  "Rok → ramka zamknięta → indefinido.",
  ["fui", "he ido", "voy"],
);
r.gap(
  "es-a2-r13-contrast",
  "review",
  `${R}Uzupełnij: perfecto albo indefinido.`,
  "Doświadczenie bez daty → perfecto; konkretny raz → indefinido.",
  "—¿___ (tú, estar) alguna vez en Sevilla? —Sí, ___ (yo, estar) hace dos años, en Semana Santa.",
  [["Has estado"], ["estuve"]],
);
r.mc(
  "es-a2-r13-hace",
  "review",
  `${R}„Trzy lata temu przeprowadziłam się do Walencji.” Co wybierasz?`,
  "Hace + czas na początku, indefinido.",
  [
    "Hace tres años me mudé a Valencia.",
    "Tres años hace me he mudado a Valencia.",
    "Hace tres años antes me mudé a Valencia.",
  ],
);
r.mc(
  "es-a2-r13-casarse",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Casarse con, enamorarse de.",
  [
    "Se casó con un chico de Bilbao.",
    "Se casó a un chico de Bilbao.",
    "Se casó de un chico de Bilbao.",
  ],
);
r.gap(
  "es-a2-r13-dates",
  "review",
  `${R}Uzupełnij przyimki.`,
  "Rok: en; wiek: a los… años; trwanie: durante.",
  "Nació ___ 1988, ___ los veinte años se mudó a Madrid y trabajó allí ___ diez años.",
  [["en"], ["a"], ["durante"]],
);
r.mc(
  "es-a2-r13-year",
  "review",
  `${R}Jak przeczytać rok 1975?`,
  "Mil novecientos setenta y cinco.",
  [
    "mil novecientos setenta y cinco",
    "diecinueve setenta y cinco",
    "mil nuevecientos setenta y cinco",
  ],
);
r.mc(
  "es-a2-r13-despues",
  "review",
  `${R}Które zdanie jest poprawne?`,
  "Después de + bezokolicznik.",
  [
    "Después de cenar, vimos una película.",
    "Después de cenamos, vimos una película.",
    "Después cenar, vimos una película.",
  ],
);
r.gap(
  "es-a2-r13-gustar",
  "review",
  `${R}Uzupełnij gustó albo gustaron.`,
  "Jedna rzecz → gustó; wiele → gustaron.",
  "Me ___ mucho el hotel, pero no me ___ las habitaciones.",
  [["gustó"], ["gustaron"]],
);
r.mc(
  "es-a2-r13-pasar",
  "review",
  `${R}Kolega przychodzi do biura z zabandażowaną ręką. Co pytasz?`,
  "Dziś → ¿Qué te ha pasado?",
  ["¿Qué te ha pasado?", "¿Qué has pasado?", "¿Qué te pasaste?"],
);
r.mc(
  "es-a2-r13-reaction",
  "review",
  `${R}Koleżanka opowiada, że zgubiła paszport na lotnisku. Jak reagujesz?`,
  "Na pecha: ¡Qué mala suerte! / ¡Vaya!",
  ["¡Vaya, qué mala suerte!", "¡Qué envidia!", "¡Enhorabuena!"],
);
r.order(
  "es-a2-r13-order",
  "review",
  `${R}Ułóż: Nigdy nie widziałem Alhambry.`,
  "Nunca + he visto + la Alhambra.",
  ["Nunca", "he visto", "la Alhambra."],
);
r.ta(
  "es-a2-r13-translate-1",
  "review",
  `${R}Napisz po hiszpańsku: W zeszły weekend byłam w kinie.`,
  "El fin de semana pasado fui al cine.",
  ["El fin de semana pasado fui al cine."],
);
r.ta(
  "es-a2-r13-translate-2",
  "review",
  `${R}Napisz po hiszpańsku: Dziś rano spóźniłem się na pociąg.`,
  "Esta mañana he perdido el tren.",
  ["Esta mañana he perdido el tren.", "He perdido el tren esta mañana."],
);
r.ta(
  "es-a2-r13-translate-3",
  "review",
  `${R}Napisz po hiszpańsku: Urodziła się w 1950 roku.`,
  "Nació en 1950.",
  ["Nació en 1950."],
);
r.write(
  "es-a2-r13-write",
  "review",
  `${R}Napisz tekst o sobie w trzech częściach: jedno doświadczenie z życia (perfecto), co robiłeś w zeszły weekend (indefinido) i co zrobiłeś dziś (perfecto).`,
  "Sprawdź: he estado / nunca he…; el sábado fui…, hice…; hoy he…, ya he… / todavía no he…",
  "He estado en México dos veces y nunca he probado un chile tan picante como allí. El fin de semana pasado fui a la montaña con unos amigos: caminamos mucho y por la noche hicimos una barbacoa. Hoy me he levantado tarde, he trabajado desde casa y todavía no he hecho la compra.",
  ["doświadczenie w perfecto", "weekend w indefinido", "dziś w perfecto"],
  40,
  120,
  9,
);
console.log("review 1-3 saved", r.save(), "unit 3 total", renumber(3, A2));
