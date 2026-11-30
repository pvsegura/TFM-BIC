// Spanish for Polish speakers — A2 unit 9A (Planes para el verano: futuro simple) exercises.
//   node infrastructure/content-authoring/a2-unit-9a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u9-plans.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(9, "es-a2-unit-9-summer-plans", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u9a-listen-july",
  "perceive",
  "Dialog: co Ola zrobi w lipcu?",
  "En julio iré a Polonia a ver a mi familia.",
  ["Pojedzie do Polski do rodziny.", "Przejdzie Camino.", "Będzie pracować w Walencji."],
);
b.mc(
  "es-a2-u9a-listen-august",
  "perceive",
  "Dialog: z kim Ola przejdzie Camino del Norte?",
  "En agosto voy a hacer el Camino del Norte con mi hermana.",
  ["Z siostrą.", "Z Martą.", "Z rodzicami."],
);
b.tf(
  "es-a2-u9a-listen-tickets",
  "perceive",
  "Dialog: Ola i jej siostra już kupiły bilety.",
  "Ya hemos comprado los billetes.",
  true,
);
b.mc(
  "es-a2-u9a-listen-piotr",
  "perceive",
  "Dialog: co postanowił Piotr?",
  "He decidido no ir a Madrid. Pienso quedarme en Valencia.",
  ["Zostaje w Walencji.", "Przeprowadza się do Madrytu.", "Wraca do Krakowa."],
);
b.mc(
  "es-a2-u9a-listen-september",
  "perceive",
  "Dialog: kiedy Piotr będzie miał wolne?",
  "En septiembre tendré dos semanas libres.",
  ["We wrześniu, dwa tygodnie.", "W sierpniu, miesiąc.", "W lipcu, tydzień."],
);
b.mc(
  "es-a2-u9a-listen-italy",
  "perceive",
  "Dialog: kiedy Piotr pojedzie do Włoch?",
  "Si tengo dinero, viajaré a Italia.",
  ["Jeśli będzie miał pieniądze.", "Jeśli będzie ładna pogoda.", "Na pewno w sierpniu."],
);
b.tf(
  "es-a2-u9a-listen-marta",
  "perceive",
  "Dialog: Marta planuje bardzo aktywne wakacje.",
  "Dormiré la siesta, comeré bien y no haré nada.",
  false,
);
// CONECTAR
b.match(
  "es-a2-u9a-match-holidays",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Irse de vacaciones = wyjechać na wakacje.",
  [
    ["irse de vacaciones", "wyjechać na wakacje"],
    ["hacer la maleta", "spakować się"],
    ["quedarse en casa", "zostać w domu"],
    ["el alojamiento", "nocleg"],
    ["tener días libres", "mieć wolne dni"],
  ],
);
b.match(
  "es-a2-u9a-match-time",
  "connect",
  "Połącz określenia czasu z tłumaczeniem.",
  "Określenia czasu przyszłego.",
  [
    ["pasado mañana", "pojutrze"],
    ["la semana que viene", "w przyszłym tygodniu"],
    ["dentro de dos semanas", "za dwa tygodnie"],
    ["algún día", "kiedyś (w przyszłości)"],
  ],
);
b.mc(
  "es-a2-u9a-mc-vacaciones",
  "connect",
  "Dlaczego vacaciones jest zawsze w liczbie mnogiej?",
  "Od łacińskiego vacare (być wolnym) — to okres wolnych dni.",
  ["Bo to okres wielu wolnych dni.", "Bo to błąd.", "Bo to słowo angielskie."],
);
b.mc(
  "es-a2-u9a-mc-pueblo",
  "connect",
  "Marta mówi: Me iré al pueblo. Co ma na myśli?",
  "Pojedzie do rodzinnego miasteczka, tu: babci.",
  ["Pojedzie do rodzinnego miasteczka.", "Pojedzie nad morze.", "Zostanie w mieście."],
);
b.ta(
  "es-a2-u9a-ta-word-after-tomorrow",
  "connect",
  "Napisz po hiszpańsku: pojutrze.",
  "Pasado mañana.",
  ["pasado mañana"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u9a-gap-regular",
  "structure",
  "Uzupełnij futuro simple.",
  "Bezokolicznik + -é, -ás, -á, -emos, -éis, -án.",
  "En julio yo ___ (viajar) a Polonia. ¿Tú ___ (trabajar) en verano? Nosotros ___ (ir) al Báltico.",
  [["viajaré"], ["trabajarás"], ["iremos"]],
);
b.match(
  "es-a2-u9a-match-irregular",
  "structure",
  "Połącz bezokolicznik z formą yo w futuro.",
  "Nieregularne rdzenie z tymi samymi końcówkami.",
  [
    ["tener", "tendré"],
    ["hacer", "haré"],
    ["poder", "podré"],
    ["salir", "saldré"],
    ["decir", "diré"],
  ],
);
b.gap(
  "es-a2-u9a-gap-irregular",
  "structure",
  "Uzupełnij formy nieregularne.",
  "Tener → tendrá; hacer → harás; venir → vendrán; hay → habrá.",
  "Piotr ___ (tener) vacaciones en septiembre. ¿Qué ___ (hacer, tú)? Mis padres ___ (venir) en agosto. ___ (hay) fiestas en el pueblo.",
  [["tendrá"], ["harás"], ["vendrán"], ["Habrá"]],
);
b.mc("es-a2-u9a-mc-tener", "structure", "Które zdanie jest poprawne?", "Tener → tendré.", [
  "Tendré dos semanas libres.",
  "Teneré dos semanas libres.",
  "Tenré dos semanas libres.",
]);
b.mc(
  "es-a2-u9a-mc-si",
  "structure",
  "„Jeśli będzie ładna pogoda, pójdziemy na plażę.” Co wybierasz?",
  "Po si — czas teraźniejszy; futuro w drugiej części.",
  [
    "Si hace buen tiempo, iremos a la playa.",
    "Si hará buen tiempo, iremos a la playa.",
    "Si hace buen tiempo, vamos a ir a la playa ayer.",
  ],
);
b.gap(
  "es-a2-u9a-gap-si",
  "structure",
  "Uzupełnij zdania warunkowe.",
  "Si + teraźniejszy, futuro.",
  "Si ___ (llover), ___ (ir, nosotros) al museo. Si ___ (tener, yo) tiempo, te ___ (llamar).",
  [["llueve"], ["iremos"], ["tengo"], ["llamaré"]],
);
b.mc(
  "es-a2-u9a-mc-ir-a",
  "structure",
  "Już kupiłeś bilety na Camino. Które zdanie najlepiej to wyraża?",
  "Plan już podjęty → ir a + bezokolicznik.",
  [
    "Voy a hacer el Camino en agosto.",
    "Si hago el Camino, iré en agosto.",
    "Haría el Camino en agosto.",
  ],
);
b.mc(
  "es-a2-u9a-mc-dentro",
  "structure",
  "„Za dwa tygodnie wyślę ci zdjęcia.” Co wybierasz?",
  "Za + czas od teraz = dentro de.",
  [
    "Dentro de dos semanas te mando fotos.",
    "Después de dos semanas te mando fotos.",
    "En dos semanas antes te mando fotos.",
  ],
);
b.order(
  "es-a2-u9a-order-intend",
  "structure",
  "Ułóż: Zamierzam zostać w Walencji.",
  "Pienso + quedarme + en Valencia.",
  ["Pienso", "quedarme", "en Valencia."],
);
b.order(
  "es-a2-u9a-order-if",
  "structure",
  "Ułóż: Jeśli będę miał pieniądze, pojadę do Włoch.",
  "Si tengo dinero, + viajaré a Italia.",
  ["Si tengo", "dinero,", "viajaré", "a Italia."],
);
// SONAR
b.mc(
  "es-a2-u9a-sound-viajare",
  "sound",
  "Gdzie pada akcent w viajaré?",
  "Na końcówce: via-ja-RÉ.",
  ["Na RÉ.", "Na JA.", "Na VIA."],
);
b.tf(
  "es-a2-u9a-sound-iremos",
  "sound",
  "Forma iremos ma tildę na końcu.",
  "Nie: nosotros nie ma tildy, akcent na RE — i-RE-mos.",
  false,
);
b.mc(
  "es-a2-u9a-sound-pair",
  "sound",
  "Słyszysz ha-bla-RÁ. Co to znaczy?",
  "Hablará — będzie mówił (futuro).",
  ["Będzie mówił.", "Mówi.", "Mówił."],
);
// CULTURA
b.mc(
  "es-a2-u9a-culture-august",
  "culture",
  "Kultura: który miesiąc jest w Hiszpanii najpopularniejszy na urlop?",
  "Sierpień: wiele firm się wtedy zamyka.",
  ["Sierpień.", "Czerwiec.", "Październik."],
);
b.mc(
  "es-a2-u9a-culture-salida",
  "culture",
  "Kultura: co to jest operación salida?",
  "Akcja drogówki na początku lipca i sierpnia, gdy miliony osób wyjeżdżają na wakacje.",
  [
    "Akcja drogówki w czasie wakacyjnych wyjazdów.",
    "Wyprzedaż biletów lotniczych.",
    "Ewakuacja plaży.",
  ],
);
b.tf(
  "es-a2-u9a-culture-norte",
  "culture",
  "Kultura: Camino del Norte biegnie wzdłuż północnego wybrzeża Hiszpanii.",
  "Tak: przez Kraj Basków, Kantabrię, Asturię i Galicję.",
  true,
);
b.mc(
  "es-a2-u9a-reading-asturias",
  "culture",
  "Lectura: co autor będzie robił w Asturii, jeśli będzie padać?",
  "Si llueve, iremos a los museos de Oviedo… y a las sidrerías.",
  ["Pójdzie do muzeów i do sidrerías.", "Zostanie w domu.", "Wróci do Madrytu."],
);
b.tf(
  "es-a2-u9a-reading-cuenca",
  "culture",
  "Lectura: w miasteczku rodziców w Cuence będzie plaża.",
  "Allí no habrá playa, pero habrá fiestas, verbenas y muchísimos primos.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u9a-translate-go",
  "transform",
  "Napisz po hiszpańsku (futuro): W sierpniu pojadę nad morze.",
  "En agosto iré a la playa.",
  ["En agosto iré a la playa.", "En agosto iré al mar."],
);
b.ta(
  "es-a2-u9a-translate-have",
  "transform",
  "Napisz po hiszpańsku: Będę miała dwa tygodnie wolnego.",
  "Tendré dos semanas libres.",
  ["Tendré dos semanas libres.", "Tendré dos semanas de vacaciones."],
);
b.ta(
  "es-a2-u9a-translate-if",
  "transform",
  "Napisz po hiszpańsku: Jeśli będzie padać, zostaniemy w domu.",
  "Si llueve, nos quedaremos en casa.",
  ["Si llueve, nos quedaremos en casa.", "Si llueve, nos vamos a quedar en casa."],
);
b.ta(
  "es-a2-u9a-translate-intend",
  "transform",
  "Napisz po hiszpańsku (pensar): Zamierzam nauczyć się pływać.",
  "Pienso aprender a nadar.",
  ["Pienso aprender a nadar."],
);
b.ta(
  "es-a2-u9a-translate-in",
  "transform",
  "Napisz po hiszpańsku: Za tydzień wracam do Polski.",
  "Dentro de una semana vuelvo a Polonia.",
  ["Dentro de una semana vuelvo a Polonia.", "Dentro de una semana volveré a Polonia."],
);
// EXPRESAR
b.write(
  "es-a2-u9a-write-plans",
  "express",
  "Opisz swoje plany na najbliższe lato: co zrobisz w lipcu i w sierpniu, z kim, i co zrobisz w zależności od pogody lub pieniędzy.",
  "Sprawdź: futuro (iré, viajaré, tendré, haré), voy a…, pienso…, si + teraźniejszy…, dentro de…",
  "Este verano trabajaré en julio, pero en agosto tendré tres semanas libres. Voy a ir a Croacia con mi novia: ya hemos reservado el apartamento. Pienso aprender a hacer surf. Si hace mal tiempo, visitaremos las ciudades de la costa. En septiembre volveré a Varsovia y empezaré un curso de cocina.",
  ["futuro regularny i nieregularny", "ir a albo pensar", "zdanie z si"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u9a-write-future",
  "express",
  "Jak będzie wyglądało twoje życie za dziesięć lat? Napisz pięć przepowiedni o sobie.",
  "Dentro de diez años viviré…, tendré…, trabajaré…, hablaré…, podré…",
  "Dentro de diez años viviré en una casa con jardín cerca del mar. Tendré dos hijos y un perro. Trabajaré desde casa y hablaré español perfectamente. Podré viajar a América Latina todos los años.",
  ["pięć przepowiedni", "dentro de diez años", "futuro nieregularny"],
  25,
  90,
  6,
);
console.log("9A", b.save(), "unit 9 total", renumber(9, A2));

planImages([
  {
    asset: "a2-u9-plans.png",
    prompt:
      "Three young friends, two women and a man, sitting on a sofa in a sunny living room planning their summer holidays with a laptop, sunglasses and a small suitcase next to them, cheerful mood, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no signs, no labels, no logos, blank laptop screen",
  },
]);
