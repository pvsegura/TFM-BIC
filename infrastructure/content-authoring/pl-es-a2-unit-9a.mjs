// Polish for Spanish speakers — A2 unit 9A (Plany na wakacje: future tense) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-9a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u9-plans.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(9, "pl-es-a2-unit-9-summer-plans", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u9a-listen-july",
  "perceive",
  "Diálogo: ¿adónde irá Javier en julio?",
  "W lipcu pojadę do Hiszpanii odwiedzić rodzinę.",
  ["A España, a ver a su familia.", "A los Tatras con su hermano.", "A Italia con Tomek."],
);
b.mc(
  "pl-es-a2-u9a-listen-august",
  "perceive",
  "Diálogo: ¿qué hará Javier en agosto?",
  "W sierpniu przejdę z bratem szlak w Tatrach.",
  [
    "Una ruta por los Tatras con su hermano.",
    "Trabajar en Varsovia.",
    "Ir al pueblo de su abuela.",
  ],
);
b.tf(
  "pl-es-a2-u9a-listen-hostel",
  "perceive",
  "Diálogo: Javier y su hermano todavía no han reservado el alojamiento.",
  "Już zarezerwowaliśmy schronisko.",
  false,
);
b.mc(
  "pl-es-a2-u9a-listen-news",
  "perceive",
  "Diálogo: ¿qué ha decidido Tomek?",
  "Postanowiłem nie jechać do Krakowa. Zamierzam zostać w Warszawie.",
  ["Quedarse en Varsovia.", "Mudarse a Cracovia.", "Volver con sus padres."],
);
b.mc(
  "pl-es-a2-u9a-listen-september",
  "perceive",
  "Diálogo: ¿cuándo tendrá Tomek días libres?",
  "We wrześniu będę miał dwa tygodnie wolnego.",
  ["Dos semanas en septiembre.", "Todo agosto.", "Un fin de semana en julio."],
);
b.mc(
  "pl-es-a2-u9a-listen-italy",
  "perceive",
  "Diálogo: ¿de qué depende el viaje de Tomek a Italia?",
  "Jeśli będę miał pieniądze, pojadę do Włoch.",
  ["Del dinero.", "Del tiempo.", "De sus padres."],
);
b.mc(
  "pl-es-a2-u9a-listen-kasia",
  "perceive",
  "Diálogo: ¿qué plan tiene Kasia?",
  "Pojadę na wieś do babci, jak zawsze.",
  ["Ir al pueblo de su abuela.", "Ir a la playa con Javier.", "Trabajar todo el verano."],
);
b.tf(
  "pl-es-a2-u9a-listen-photos",
  "perceive",
  "Diálogo: Javier mandará fotos de Madrid dentro de dos semanas.",
  "Za dwa tygodnie wyślę wam zdjęcia z Madrytu.",
  true,
);
// CONECTAR
b.match(
  "pl-es-a2-u9a-match-holidays",
  "connect",
  "Une cada expresión con su traducción.",
  "Vocabulario de vacaciones.",
  [
    ["spakować się", "hacer la maleta"],
    ["jechać nad morze", "ir a la playa"],
    ["jechać na wieś", "ir al pueblo"],
    ["zostać w domu", "quedarse en casa"],
    ["mieć wolne", "tener días libres"],
  ],
);
b.match(
  "pl-es-a2-u9a-match-time",
  "connect",
  "Une cada expresión de tiempo con su traducción.",
  "Expresiones para hablar del futuro.",
  [
    ["pojutrze", "pasado mañana"],
    ["za tydzień", "dentro de una semana"],
    ["w przyszłym roku", "el año que viene"],
    ["kiedyś", "algún día"],
  ],
);
b.mc(
  "pl-es-a2-u9a-mc-urlop",
  "connect",
  "¿Qué es el urlop?",
  "Las vacaciones del trabajo (del alemán Urlaub).",
  ["Las vacaciones laborales.", "Las vacaciones escolares.", "Un billete de tren."],
);
b.mc(
  "pl-es-a2-u9a-mc-schronisko",
  "connect",
  "¿Qué es un schronisko en las montañas?",
  "De schronić się, refugiarse.",
  ["Un refugio de montaña.", "Un hotel de lujo.", "Una tienda de deporte."],
);
b.ta(
  "pl-es-a2-u9a-ta-word-vacation",
  "connect",
  "Escribe en polaco: las vacaciones (de verano).",
  "Wakacje, siempre en plural.",
  ["wakacje"],
);
// ESTRUCTURAR
b.gap(
  "pl-es-a2-u9a-gap-bede",
  "structure",
  "Completa con la forma de być en futuro.",
  "Być: będę, będziesz, będzie, będziemy, będziecie, będą.",
  "Latem ___ (ja) dużo pracować. Co ___ (wy) robić? Jutro ___ upał.",
  [["będę"], ["będziecie"], ["będzie"]],
);
b.mc(
  "pl-es-a2-u9a-mc-perfective",
  "structure",
  "«En julio iré a España.» ¿Qué frase es correcta?",
  "Pojechać es perfectivo: su presente ya es futuro.",
  [
    "W lipcu pojadę do Hiszpanii.",
    "W lipcu będę pojechać do Hiszpanii.",
    "W lipcu będę pojadę do Hiszpanii.",
  ],
);
b.mc(
  "pl-es-a2-u9a-mc-imperfective",
  "structure",
  "«En verano estaré trabajando mucho.» ¿Qué eliges?",
  "Actividad que dura → będę + infinitivo imperfectivo.",
  ["Latem będę dużo pracować.", "Latem popracuję będę dużo.", "Latem będę dużo popracować."],
);
b.mc(
  "pl-es-a2-u9a-mc-aspect",
  "structure",
  "«Mañana haré la compra (y la terminaré).» ¿Qué eliges?",
  "Un hecho terminado → perfectivo zrobić: zrobię.",
  ["Jutro zrobię zakupy.", "Jutro będę zrobić zakupy.", "Jutro robię zakupy będę."],
);
b.gap(
  "pl-es-a2-u9a-gap-mial",
  "structure",
  "Completa con będę + pasado en -ł/-ła.",
  "Tomek: będę miał; Kasia: będę miała.",
  "Tomek: We wrześniu ___ ___ (mieć) dwa tygodnie wolnego. Kasia: W sierpniu ___ ___ (mieć) urlop.",
  [["będę"], ["miał"], ["będę"], ["miała"]],
);
b.mc(
  "pl-es-a2-u9a-mc-jesli",
  "structure",
  "«Si tengo dinero, iré a Italia.» ¿Qué eliges?",
  "Después de jeśli, con sentido de futuro, va el futuro.",
  [
    "Jeśli będę miał pieniądze, pojadę do Włoch.",
    "Jeśli będę miał pieniądze, będę pojechać do Włoch.",
    "Jeśli miałem pieniądze, pojadę do Włoch.",
  ],
);
b.gap(
  "pl-es-a2-u9a-gap-jesli",
  "structure",
  "Completa con el futuro.",
  "Jeśli + futuro, + futuro: będzie padać → będziemy grać.",
  "Jeśli ___ (padać), ___ (my, grać) w planszówki.",
  [["będzie padać"], ["będziemy grać"]],
);
b.mc(
  "pl-es-a2-u9a-mc-za",
  "structure",
  "«Dentro de dos semanas.» ¿Qué eliges?",
  "Za + acusativo para «dentro de».",
  ["za dwa tygodnie", "w dwa tygodnie", "po dwa tygodnie"],
);
b.mc(
  "pl-es-a2-u9a-mc-intend",
  "structure",
  "«Pienso quedarme en Varsovia.» ¿Qué eliges?",
  "Zamierzać + infinitivo para una intención.",
  [
    "Zamierzam zostać w Warszawie.",
    "Zamierzam zostanę w Warszawie.",
    "Zamierzam, że zostać w Warszawie.",
  ],
);
b.order(
  "pl-es-a2-u9a-order-if",
  "structure",
  "Ordena: Si no, iré a Masuria con mis padres.",
  "Jeśli nie + pojadę + na Mazury + z rodzicami.",
  ["Jeśli nie,", "pojadę", "na Mazury", "z rodzicami."],
);
b.order(
  "pl-es-a2-u9a-order-question",
  "structure",
  "Ordena: ¿Qué harás en septiembre?",
  "Co + będziesz robić + we wrześniu?",
  ["Co", "będziesz", "robić", "we wrześniu?"],
);
// SONAR
b.mc(
  "pl-es-a2-u9a-sound-bede",
  "sound",
  "¿Cómo suena aproximadamente będę?",
  "ę + d → en; la ę final casi pierde la nasal.",
  ["[bende]", "[będe]", "[bedę]"],
);
b.mc(
  "pl-es-a2-u9a-sound-bedzie",
  "sound",
  "¿Cómo suena aproximadamente będzie?",
  "ę ante dź → eń.",
  ["[beńdźe]", "[bende]", "[bendzie]"],
);
b.tf(
  "pl-es-a2-u9a-sound-pojade",
  "sound",
  "En pojadę, la ę final se pronuncia con una nasal fuerte, como en francés.",
  "No: al final de palabra la ę casi suena como e: [pojade].",
  false,
);
// CULTURA
b.mc(
  "pl-es-a2-u9a-culture-school",
  "culture",
  "Cultura: ¿cuándo terminan las vacaciones escolares en Polonia?",
  "El 31 de agosto; el curso empieza en septiembre.",
  ["El 31 de agosto.", "El 15 de septiembre.", "El 15 de julio."],
);
b.mc(
  "pl-es-a2-u9a-culture-majowka",
  "culture",
  "Cultura: ¿qué es la majówka?",
  "El puente del 1 y el 3 de mayo.",
  ["El puente de principios de mayo.", "Una fiesta de agosto.", "Un plato de verano."],
);
b.tf(
  "pl-es-a2-u9a-culture-august",
  "culture",
  "Cultura: el 15 de agosto es festivo en Polonia.",
  "Sí: la Asunción y el Día del Ejército Polaco.",
  true,
);
b.mc(
  "pl-es-a2-u9a-reading-masuria",
  "culture",
  "Lectura: ¿qué harán los amigos en Masuria si llueve?",
  "Jeśli będzie padać, będziemy grać w planszówki i jeść ryby.",
  ["Jugar a juegos de mesa.", "Ir en bicicleta.", "Volver a casa."],
);
b.tf(
  "pl-es-a2-u9a-reading-sea",
  "culture",
  "Lectura: en el pueblo de los abuelos hay mar.",
  "Nie będzie tam morza, ale będzie las.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u9a-translate-trip",
  "transform",
  "Escribe en polaco: En agosto iré a la playa.",
  "Perfectivo pojechać + nad morze.",
  ["W sierpniu pojadę nad morze.", "W sierpniu pojadę nad morze z rodziną."],
);
b.ta(
  "pl-es-a2-u9a-translate-rest",
  "transform",
  "Escribe en polaco: En verano descansaremos.",
  "Będziemy + infinitivo imperfectivo.",
  ["Latem będziemy odpoczywać.", "W lecie będziemy odpoczywać.", "Latem będziemy odpoczywali."],
);
b.ta(
  "pl-es-a2-u9a-translate-week",
  "transform",
  "Escribe en polaco: Dentro de una semana compraré los billetes.",
  "Za tydzień + kupię (perfectivo).",
  ["Za tydzień kupię bilety.", "Kupię bilety za tydzień."],
);
b.ta(
  "pl-es-a2-u9a-translate-weather",
  "transform",
  "Escribe en polaco: Si hace buen tiempo, iremos a la montaña.",
  "Jeśli + futuro (będzie), futuro perfectivo (pojedziemy).",
  [
    "Jeśli będzie ładna pogoda, pojedziemy w góry.",
    "Jeżeli będzie ładna pogoda, pojedziemy w góry.",
    "Jeśli będzie dobra pogoda, pojedziemy w góry.",
  ],
);
// EXPRESAR
b.write(
  "pl-es-a2-u9a-write-plans",
  "express",
  "Escribe tus planes para el verano: qué harás cada mes, qué piensas hacer y qué harás si cambia algo.",
  "W lipcu pojadę…, latem będę…, zamierzam…, jeśli będę miał / miała…, pojadę…",
  "W lipcu będę pracować w biurze. W sierpniu pojadę z siostrą nad morze, do Gdańska. Zamierzam dużo pływać i czytać. Jeśli będę miała pieniądze, we wrześniu pojadę do Włoch. Jeśli nie, zostanę w domu i będę odpoczywać.",
  ["futuro perfectivo", "będę + infinitivo", "jeśli + futuro"],
  30,
  100,
  8,
);
console.log("9A", b.save(), "unit 9 total", renumber(9, PL));
