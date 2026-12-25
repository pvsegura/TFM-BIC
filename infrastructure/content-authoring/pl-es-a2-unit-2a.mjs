// Polish for Spanish speakers — A2 unit 2A (Co robiłeś w weekend?) exercises.
//   node infrastructure/content-authoring/pl-es-a2-unit-2a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "a2" };
const b = kit(2, "pl-es-a2-unit-2-weekend", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-a2-u2a-listen-kasia",
  "perceive",
  "Diálogo: ¿qué hizo Kasia el sábado?",
  "W sobotę jeździłam z Javierem na rowerze nad Wisłą.",
  ["Montó en bici con Javier por el Vístula.", "Fue a una boda en Cracovia.", "Se quedó en casa."],
);
b.mc(
  "pl-es-a2-u2a-listen-wilanow",
  "perceive",
  "Diálogo: ¿hasta dónde llegaron Kasia y Javier?",
  "Dojechaliśmy aż do Wilanowa.",
  ["Hasta Wilanów.", "Hasta Cracovia.", "Hasta el Báltico."],
);
b.tf(
  "pl-es-a2-u2a-listen-park",
  "perceive",
  "Diálogo: visitaron el parque del palacio.",
  "Zjedliśmy obiad w małej restauracji i zwiedziliśmy park przy pałacu.",
  true,
);
b.mc(
  "pl-es-a2-u2a-listen-wedding",
  "perceive",
  "Diálogo: ¿dónde fue la ceremonia de la boda de la prima de Tomek?",
  "Ślub był w kościele, potem pojechaliśmy na salę.",
  ["En una iglesia.", "En la playa.", "En un castillo."],
);
b.mc(
  "pl-es-a2-u2a-listen-dance",
  "perceive",
  "Diálogo: ¿hasta qué hora bailaron en la boda?",
  "Tańczyliśmy do piątej rano.",
  ["Hasta las cinco de la mañana.", "Hasta medianoche.", "Hasta las dos."],
);
b.tf(
  "pl-es-a2-u2a-listen-sunday",
  "perceive",
  "Diálogo: Tomek volvió a Varsovia el domingo por la mañana.",
  "W niedzielę były poprawiny! Wróciłem do Warszawy dopiero wieczorem.",
  false,
);
b.mc(
  "pl-es-a2-u2a-listen-javier",
  "perceive",
  "Diálogo: ¿qué hizo Javier el domingo?",
  "Odpoczywałem w domu: gotowałem, czytałem książkę i obejrzałem trzy odcinki serialu.",
  [
    "Descansó en casa, cocinó, leyó y vio una serie.",
    "Fue a una boda.",
    "Montó en bici hasta Wilanów.",
  ],
);
// CONECTAR
b.match(
  "pl-es-a2-u2a-match-weekend",
  "connect",
  "Une cada expresión con su traducción.",
  "Zostać = quedarse; pójść na spacer = dar un paseo.",
  [
    ["zostać w domu", "quedarse en casa"],
    ["pójść na spacer", "dar un paseo"],
    ["pojechać na wycieczkę", "ir de excursión"],
    ["sprzątać mieszkanie", "limpiar la casa"],
    ["dobrze się bawić", "pasarlo bien"],
  ],
);
b.match(
  "pl-es-a2-u2a-match-time",
  "connect",
  "Une cada expresión de tiempo con su traducción.",
  "Temu va detrás: dwa dni temu.",
  [
    ["wczoraj wieczorem", "anoche"],
    ["przedwczoraj", "anteayer"],
    ["w zeszłym tygodniu", "la semana pasada"],
    ["rok temu", "hace un año"],
    ["niedawno", "hace poco"],
  ],
);
b.mc(
  "pl-es-a2-u2a-mc-wesele",
  "connect",
  "¿Qué diferencia hay entre ślub y wesele?",
  "Ślub es la ceremonia; wesele, la fiesta.",
  ["Ślub es la ceremonia y wesele, la fiesta.", "Son sinónimos exactos.", "Wesele es el anillo."],
);
b.mc(
  "pl-es-a2-u2a-mc-poprawiny",
  "connect",
  "¿Qué son las poprawiny?",
  "La segunda fiesta de la boda, al día siguiente.",
  [
    "La segunda fiesta, al día siguiente de la boda.",
    "Los regalos de boda.",
    "La despedida de soltero.",
  ],
);
b.ta(
  "pl-es-a2-u2a-ta-word-ago",
  "connect",
  "Escribe en polaco: hace tres días.",
  "Trzy dni temu.",
  ["trzy dni temu"],
);
// ESTRUCTURAR
b.match(
  "pl-es-a2-u2a-match-pairs",
  "structure",
  "Une cada imperfectivo con su perfectivo.",
  "Algunas parejas son verbos distintos: brać / wziąć, oglądać / obejrzeć.",
  [
    ["jeść", "zjeść"],
    ["wracać", "wrócić"],
    ["oglądać", "obejrzeć"],
    ["brać", "wziąć"],
    ["zwiedzać", "zwiedzić"],
  ],
);
b.mc(
  "pl-es-a2-u2a-mc-duration",
  "structure",
  "«Bailamos hasta las cinco de la mañana.» ¿Qué forma va?",
  "Duración (do piątej) → imperfectivo: tańczyliśmy.",
  ["Tańczyliśmy do piątej rano.", "Zatańczyliśmy do piątej rano.", "Tańczymy do piątej rano."],
);
b.mc(
  "pl-es-a2-u2a-mc-result",
  "structure",
  "«Vi tres capítulos de la serie.» ¿Qué forma va?",
  "Cantidad terminada (trzy odcinki) → perfectivo: obejrzałem.",
  [
    "Obejrzałem trzy odcinki serialu.",
    "Oglądałem trzy odcinki serialu cały dzień.",
    "Oglądam trzy odcinki serialu.",
  ],
);
b.gap(
  "pl-es-a2-u2a-gap-aspect",
  "structure",
  "Completa con el verbo adecuado (habla un hombre).",
  "Actividad/duración → imperfectivo; secuencia/resultado → perfectivo.",
  "Cały wieczór ___ (czytać / przeczytać) książkę. W końcu ___ (czytać / przeczytać) ją całą i ___ (iść spać: poszedłem / chodziłem) spać.",
  [["czytałem"], ["przeczytałem"], ["poszedłem"]],
);
b.gap(
  "pl-es-a2-u2a-gap-sequence",
  "structure",
  "Completa la secuencia con perfectivos (hablan Kasia y Javier: grupo con un hombre).",
  "Secuencia de hechos → perfectivo: zjedliśmy, zwiedziliśmy, wróciliśmy.",
  "Najpierw ___ (zjeść) obiad, potem ___ (zwiedzić) park, a wieczorem ___ (wrócić) do domu.",
  [["zjedliśmy"], ["zwiedziliśmy"], ["wróciliśmy"]],
);
b.mc(
  "pl-es-a2-u2a-mc-question",
  "structure",
  "Quieres saber qué actividades hizo tu amiga el fin de semana. ¿Qué preguntas?",
  "Por las actividades se pregunta con el imperfectivo: Co robiłaś?",
  [
    "Co robiłaś w weekend?",
    "Co zrobiłaś w weekend przez dwie godziny?",
    "Co robisz w weekend wczoraj?",
  ],
);
b.gap(
  "pl-es-a2-u2a-gap-time",
  "structure",
  "Completa las expresiones de tiempo.",
  "W + acusativo (días); w zeszłym + locativo (semana, mes, año); temu detrás.",
  "W ___ (sobota) byłem w kinie, w ___ tygodniu na koncercie, a dwa dni ___ na weselu.",
  [["sobotę"], ["zeszłym"], ["temu"]],
);
b.mc(
  "pl-es-a2-u2a-mc-event",
  "structure",
  "¿Cómo se dice «La semana pasada fui a una boda» (hombre)?",
  "W zeszłym tygodniu (locativo) y na weselu (na + locativo para eventos).",
  [
    "W zeszłym tygodniu byłem na weselu.",
    "W zeszły tydzień byłem na wesele.",
    "W zeszłym tygodniu byłem w weselu.",
  ],
);
b.order(
  "pl-es-a2-u2a-order-ago",
  "structure",
  "Ordena: Hace dos semanas estuvimos en Cracovia.",
  "Dwa tygodnie temu + byliśmy + w Krakowie.",
  ["Dwa tygodnie", "temu", "byliśmy", "w Krakowie."],
);
b.order(
  "pl-es-a2-u2a-order-sequence",
  "structure",
  "Ordena (habla una mujer): Comí y fui a dar un paseo.",
  "Zjadłam obiad + i + poszłam na spacer: dos hechos seguidos, perfectivo.",
  ["Zjadłam obiad", "i", "poszłam", "na spacer."],
);
// SONAR
b.mc(
  "pl-es-a2-u2a-sound-zjadl",
  "sound",
  "¿Cómo suena normalmente zjadł?",
  "La ł final tras consonante casi desaparece y la d se ensordece: [zjat].",
  ["[zjat]", "[zjadu]", "[zjadł] con l española"],
);
b.tf(
  "pl-es-a2-u2a-sound-wrocil",
  "sound",
  "En wrócił la ł final también desaparece.",
  "No: tras vocal la ł suena clara, [vruciu].",
  false,
);
b.mc(
  "pl-es-a2-u2a-sound-mogl",
  "sound",
  "Oyes [on muk]. ¿Qué palabra es?",
  "Mógł (pudo): ł muda y g → k al final.",
  ["mógł", "muk", "mógłby"],
);
// CULTURA
b.mc(
  "pl-es-a2-u2a-culture-oczepiny",
  "culture",
  "Cultura: ¿qué son las oczepiny?",
  "Juegos y bromas para los novios hacia medianoche, durante la boda.",
  [
    "Juegos para los novios hacia medianoche.",
    "La comida del día siguiente.",
    "La ceremonia en la iglesia.",
  ],
);
b.tf(
  "pl-es-a2-u2a-culture-wilanow",
  "culture",
  "Cultura: Wilanów fue la residencia de verano del rey Jan III Sobieski.",
  "Sí, a finales del siglo XVII; hoy es un museo con jardines.",
  true,
);
b.mc(
  "pl-es-a2-u2a-culture-chopin",
  "culture",
  "Cultura: ¿qué hay los domingos de verano en Łazienki?",
  "Conciertos gratuitos de piano junto al monumento a Chopin.",
  ["Conciertos de piano gratuitos.", "Un mercado de antigüedades.", "Carreras de bicis."],
);
b.mc(
  "pl-es-a2-u2a-reading-concert",
  "culture",
  "Lectura: ¿cuánto tiempo tocó el pianista?",
  "Pianista grał prawie godzinę.",
  ["Casi una hora.", "Diez minutos.", "Toda la tarde."],
);
b.tf(
  "pl-es-a2-u2a-reading-cake",
  "culture",
  "Lectura: Ania pidió dos pączki.",
  "Ania zamówiła szarlotkę z lodami, a brat zjadł dwa pączki.",
  false,
);
// TRANSFORMAR
b.ta(
  "pl-es-a2-u2a-translate-what",
  "transform",
  "Escribe en polaco (a una amiga): ¿Qué hiciste el fin de semana?",
  "Co robiłaś w weekend?",
  ["Co robiłaś w weekend?", "Co robiłaś w ten weekend?"],
);
b.ta(
  "pl-es-a2-u2a-translate-cinema",
  "transform",
  "Escribe en polaco (habla un hombre): Anoche fui al cine.",
  "Wczoraj wieczorem byłem w kinie.",
  ["Wczoraj wieczorem byłem w kinie.", "Wczoraj wieczorem poszedłem do kina."],
);
b.ta(
  "pl-es-a2-u2a-translate-stayed",
  "transform",
  "Escribe en polaco (habla una mujer): El domingo me quedé en casa.",
  "W niedzielę zostałam w domu.",
  ["W niedzielę zostałam w domu."],
);
b.ta(
  "pl-es-a2-u2a-translate-ago",
  "transform",
  "Escribe en polaco (grupo con hombres): Hace un año estuvimos en Gdańsk.",
  "Rok temu byliśmy w Gdańsku.",
  ["Rok temu byliśmy w Gdańsku.", "Byliśmy w Gdańsku rok temu."],
);
b.ta(
  "pl-es-a2-u2a-translate-episodes",
  "transform",
  "Escribe en polaco (habla un hombre): Vi dos capítulos de la serie.",
  "Obejrzałem dwa odcinki serialu.",
  ["Obejrzałem dwa odcinki serialu."],
);
// EXPRESAR
b.write(
  "pl-es-a2-u2a-write-weekend",
  "express",
  "Describe tu fin de semana pasado: dónde estuviste, qué hiciste el sábado y el domingo, con quién y qué tal fue. Usa los dos aspectos.",
  "Comprueba: w sobotę…, w niedzielę…, imperfectivo para actividad y duración, perfectivo para hechos seguidos; byłem / byłam na…, w…",
  "W zeszły weekend byłam w górach z chłopakiem. W sobotę wstaliśmy bardzo wcześnie i chodziliśmy po górach pięć godzin. Zjedliśmy obiad w małej wsi, a wieczorem wróciliśmy do pensjonatu. W niedzielę nic nie robiłam: długo spałam i czytałam książkę. To był świetny weekend.",
  ["sábado y domingo", "imperfectivos y perfectivos", "qué tal fue"],
  30,
  100,
  8,
);
b.write(
  "pl-es-a2-u2a-write-message",
  "express",
  "Un amigo te escribe: Jak weekend? Contesta brevemente y pregúntale por el suyo.",
  "Jak weekend? → Super / Tak sobie… + dos o tres frases en pasado + pytanie: A ty? Co robiłeś?",
  "Super! W sobotę byłam z rodziną w Toruniu i zwiedziliśmy Stare Miasto. Wieczorem zjedliśmy kolację w dobrej restauracji. W niedzielę zostałam w domu i sprzątałam mieszkanie. A ty? Co robiłeś? Gdzieś wychodziłeś?",
  ["al menos tres verbos en pasado", "pregunta al amigo"],
  20,
  80,
  6,
);
console.log("2A", b.save(), "unit 2 total", renumber(2, PL));

planImages([
  {
    asset: "a2-pl-u2-weekend.webp",
    prompt:
      "elegant wedding guests dancing happily in a decorated reception hall with flowers and string lights, a long table with plates in the background, a bride in a white dress dancing with the groom in the middle, festive warm atmosphere, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
