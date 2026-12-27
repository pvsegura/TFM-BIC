// Spanish for Polish speakers — C1 unit 6A (Una noticia de Cracovia: one-word change verbs — entristecerse,
// envejecer, enloquecer, enmudecer, adelgazar, enriquecerse — and prepositions of emotion verbs: enamorarse de,
// soñar con, preocuparse por, enfadarse con / por, arrepentirse de, empeñarse en, ilusionarse con) exercises.
//   node infrastructure/content-authoring/c1-unit-6a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u6-market.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const a = kit(6, "es-c1-unit-6-erasmus", 0, C1);
// PERCIBIR
a.mc("es-c1-u6a-listen-news", "perceive", "Dialog: jaką wiadomość przekazał Pablo?", "Cracovia.", [
  "Zakochał się w dziewczynie z Krakowa.",
  "Skończył studia przed czasem.",
  "Wraca do Walencji na stałe.",
]);
a.mc(
  "es-c1-u6a-listen-carlos",
  "perceive",
  "Dialog: jak zareagował Carlos na początku?",
  "Enmudeció.",
  ["Oniemiał, a potem zadawał pytania jak policjant.", "Od razu się ucieszył.", "Rozłączył się."],
);
a.tf(
  "es-c1-u6a-listen-weight",
  "perceive",
  "Dialog: Pablo przytył w Krakowie.",
  "Ha adelgazado.",
  false,
);
a.mc("es-c1-u6a-listen-polish", "perceive", "Dialog: na co uparł się Pablo?", "Se ha empeñado.", [
  "Na naukę polskiego.",
  "Na kupno samochodu.",
  "Na powrót do domu.",
]);
a.mc(
  "es-c1-u6a-listen-angry",
  "perceive",
  "Dialog: dlaczego Carlos gniewa się na syna?",
  "Un año más.",
  [
    "Bo Pablo chce zostać w Krakowie jeszcze rok.",
    "Bo Pablo nie dzwoni.",
    "Bo Pablo wydaje za dużo pieniędzy.",
  ],
);
a.mc(
  "es-c1-u6a-listen-rosa",
  "perceive",
  "Dialog: do czego zapaliła się Rosa?",
  "Ilusionarse con.",
  [
    "Do pomysłu, żeby latem odwiedzić syna.",
    "Do nauki gotowania polskich dań.",
    "Do przeprowadzki do Polski.",
  ],
);
// CONECTAR
a.match(
  "es-c1-u6a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["enmudecer", "oniemieć"],
    ["envejecer", "postarzeć się"],
    ["la suegra", "teściowa"],
    ["empeñarse en", "uprzeć się"],
  ],
);
a.mc(
  "es-c1-u6a-se-le-pasara",
  "connect",
  "Przyjaciel jest zły na brata. Jak go pocieszysz?",
  "Pociecha.",
  ["Tranquilo, se le pasará.", "Tranquilo, se le pasó el tren.", "Tranquilo, pásalo bien."],
);
a.mc("es-c1-u6a-ilusion", "connect", "Co znaczy Me hace mucha ilusión el viaje?", "Ilusión.", [
  "Bardzo się cieszę na tę podróż.",
  "Ta podróż to iluzja.",
  "Boję się tej podróży.",
]);
a.tf(
  "es-c1-u6a-no-es-de-los",
  "connect",
  "W zdaniu Carlos no es de los que se enfadan czasownik stoi w liczbie mnogiej.",
  "De los que…",
  true,
);
// ESTRUCTURAR
a.match(
  "es-c1-u6a-match-change",
  "structure",
  "Połącz wyrażenie opisowe z jednym czasownikiem.",
  "Czasowniki zmiany.",
  [
    ["ponerse triste", "entristecerse"],
    ["hacerse viejo", "envejecer"],
    ["quedarse mudo", "enmudecer"],
    ["hacerse rico", "enriquecerse"],
  ],
);
a.mc("es-c1-u6a-no-se", "structure", "Które zdanie jest poprawne?", "Bez se.", [
  "Mi abuela ha adelgazado mucho.",
  "Mi abuela se ha adelgazado mucho.",
  "Mi abuela ha adelgazada mucho.",
]);
a.mc("es-c1-u6a-with-se", "structure", "Które zdanie jest poprawne?", "Z se.", [
  "Se entristeció al ver la casa vacía.",
  "Entristeció al ver la casa vacía.",
  "Se puso entristecido al ver la casa vacía.",
]);
a.mc(
  "es-c1-u6a-enamorarse",
  "structure",
  "„Zakochała się w swoim nauczycielu.” Co wybierasz?",
  "Enamorarse de.",
  ["Se enamoró de su profesor.", "Se enamoró en su profesor.", "Se enamoró con su profesor."],
);
a.mc("es-c1-u6a-sonar", "structure", "„Marzę o domu nad morzem.” Co wybierasz?", "Soñar con.", [
  "Sueño con una casa en la playa.",
  "Sueño de una casa en la playa.",
  "Sueño sobre una casa en la playa.",
]);
a.mc(
  "es-c1-u6a-enfadarse",
  "structure",
  "„Gniewa się na mnie o głupstwo.” Co wybierasz?",
  "Con + por.",
  [
    "Se ha enfadado conmigo por una tontería.",
    "Se ha enfadado a mí por una tontería.",
    "Se ha enfadado por mí con una tontería.",
  ],
);
a.mc("es-c1-u6a-arrepentirse", "structure", "Które zdanie jest poprawne?", "Arrepentirse de.", [
  "No me arrepiento de nada.",
  "No me arrepiento nada.",
  "No me arrepiento en nada.",
]);
a.tf(
  "es-c1-u6a-empenarse",
  "structure",
  "Po empeñarse stoi przyimek en: se empeñó en pagar.",
  "Empeñarse en.",
  true,
);
a.gap(
  "es-c1-u6a-gap-prep",
  "structure",
  "Uzupełnij przyimkami: de, con, por.",
  "Rekcja czasowników uczuć.",
  "Mi madre se preocupa ___ mí. Yo sueño ___ viajar a Japón. Mi hermano se ha enamorado ___ una italiana.",
  [["por"], ["con"], ["de"]],
);
a.gap(
  "es-c1-u6a-gap-verbs",
  "structure",
  "Uzupełnij w pretérito perfecto: envejecer, engordar, enriquecerse (ellos).",
  "Uważaj na se.",
  "Mi padre ha ___ mucho este año. Con tanto turrón, yo he ___ tres kilos. Los dueños de la empresa se han ___.",
  [["envejecido"], ["engordado"], ["enriquecido"]],
);
a.order(
  "es-c1-u6a-order-fijate",
  "structure",
  "Ułóż: Zwróć uwagę, jak szczęśliwy jest twój syn.",
  "Fijarse en.",
  ["Fíjate en", "lo feliz", "que está", "tu hijo."],
);
// TRANSFORMAR
a.ta(
  "es-c1-u6a-to-one-verb-1",
  "transform",
  "Zamień na jeden czasownik: Se puso triste cuando se fue su amiga.",
  "Entristecerse.",
  ["Se entristeció cuando se fue su amiga."],
);
a.ta(
  "es-c1-u6a-to-one-verb-2",
  "transform",
  "Zamień na jeden czasownik: Cuando oyó la noticia, se quedó mudo.",
  "Enmudecer.",
  ["Cuando oyó la noticia, enmudeció."],
);
a.ta(
  "es-c1-u6a-fix-enamorarse",
  "transform",
  "Popraw błąd (chodzi o miasto): Me enamoré en Cracovia a primera vista.",
  "Enamorarse de.",
  ["Me enamoré de Cracovia a primera vista."],
);
a.ta(
  "es-c1-u6a-fix-sonar",
  "transform",
  "Popraw błąd: Siempre he soñado de tener un perro.",
  "Soñar con.",
  ["Siempre he soñado con tener un perro."],
);
a.ta(
  "es-c1-u6a-translate-empenarse",
  "transform",
  "Powiedz po hiszpańsku: Uparła się, żeby zapłacić za wszystkich.",
  "Empeñarse en + bezokolicznik.",
  [
    "Se empeñó en pagar por todos.",
    "Se ha empeñado en pagar por todos.",
    "Se empeñó en invitar a todos.",
  ],
);
a.ta(
  "es-c1-u6a-translate-envejezco",
  "transform",
  "Powiedz po hiszpańsku (żartem): Z tobą starzeję się szybciej.",
  "Envejezco.",
  ["Contigo envejezco más rápido.", "Contigo envejezco más deprisa."],
);
// SONAR
a.mc("es-c1-u6a-sound-envejezco", "sound", "Jak wymawiasz envejezco?", "zc = [θk].", [
  "[em-be-HEθ-ko]",
  "[en-ve-HES-ko]",
  "[en-be-HE-so]",
]);
a.mc(
  "es-c1-u6a-sound-arrepentirse",
  "sound",
  "Gdzie pada akcent w arrepentirse?",
  "Bezokolicznik + se.",
  ["a-rre-pen-TIR-se", "a-RRE-pen-tir-se", "a-rre-PEN-tir-se"],
);
a.tf(
  "es-c1-u6a-sound-nv",
  "sound",
  "W envejecer połączenie nv brzmi jak [mb].",
  "Asymilacja.",
  true,
);
// CULTURA
a.mc(
  "es-c1-u6a-culture-erasmus",
  "culture",
  "Tekst: jaką rolę odgrywa Hiszpania w programie Erasmus?",
  "Envía y recibe.",
  [
    "Jest jednym z krajów, które najwięcej studentów wysyłają i przyjmują.",
    "Nie uczestniczy w programie.",
    "Tylko przyjmuje studentów.",
  ],
);
a.mc(
  "es-c1-u6a-culture-krakow",
  "culture",
  "Tekst: co cenią studenci w Krakowie?",
  "Destino popular.",
  [
    "Atmosferę uniwersytecką, kulturę i niższe koszty życia.",
    "Tylko plaże.",
    "Wyłącznie zajęcia po angielsku.",
  ],
);
a.tf(
  "es-c1-u6a-culture-home",
  "culture",
  "Młodzi Hiszpanie wyprowadzają się z domu rodzinnego średnio później niż Polacy.",
  "Co warto wiedzieć.",
  true,
);
// EXPRESAR
a.write(
  "es-c1-u6a-write-change",
  "express",
  "Napisz maila do przyjaciółki o kimś z rodziny albo znajomych, kto bardzo się zmienił. Użyj co najmniej trzech czasowników zmiany jednym słowem i trzech czasowników uczuć z przyimkiem.",
  "Sprawdź: envejecer / adelgazar / entristecerse… (z se albo bez), enamorarse de, soñar con, preocuparse por, enfadarse con, empeñarse en.",
  "¡Hola, Marta! No te vas a creer lo de mi primo Kuba. Desde que se fue a Lisboa ha adelgazado diez kilos y se ha empeñado en correr una maratón. Antes se entristecía con cualquier cosa, pero ahora está feliz: se ha enamorado de una chica portuguesa y sueña con abrir un bar con ella. Su madre se preocupa por él y al principio se enfadó con él porque dejó el trabajo, pero ya se le ha pasado. ¡Quién lo diría! Un beso, Ola.",
  ["seis formas", "przyimki", "ton nieformalny"],
  50,
  120,
  9,
);
a.write(
  "es-c1-u6a-write-regret",
  "express",
  "Opisz decyzję, której żałujesz albo nie żałujesz. Użyj arrepentirse de, soñar con, ilusionarse con i jednego czasownika zmiany.",
  "Sprawdź: arrepentirse de + bezokolicznik złożony albo rzeczownik, soñar con, ilusionarse con, czasownik zmiany bez ponerse.",
  "Hace cinco años me mudé a Valencia y no me arrepiento de nada. Desde pequeña soñaba con vivir junto al mar. Al principio me entristecía a veces porque echaba de menos a mi familia, pero luego me ilusioné con el trabajo y con mis nuevos amigos. Solo me arrepiento de no haber aprendido español antes.",
  ["cuatro formas", "spójność", "przyimki"],
  40,
  100,
  9,
);
planImages([
  {
    asset: "c1-u6-market.webp",
    prompt:
      "Valencia's Central Market in the morning: a young blonde woman and a cheerful Spanish woman in her late forties with short dark hair and a shopping basket full of vegetables talk excitedly next to a fruit stall, the older woman shows a photo on her phone (screen not readable), colourful produce and the market's ironwork and stained glass in the background, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 6A", a.save(), "unit 6 total", renumber(6, C1));
