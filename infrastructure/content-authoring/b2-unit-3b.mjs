// Spanish for Polish speakers — B2 unit 3B (Como si nada: appearances; como si + imperfecto / pluscuamperfecto de
// subjuntivo, parece que / no parece que, da la impresión de que, se nota que, de + haber + participio) exercises.
//   node infrastructure/content-authoring/b2-unit-3b.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u3-esmorzaret.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(3, "es-b2-unit-3-appearances", 400, B2);
// PERCIBIR
b.mc(
  "es-b2-u3b-listen-carlos",
  "perceive",
  "Dialog: kim naprawdę jest Carlos?",
  "Lleva aquí dos años más…",
  ["Kolegą, który pracuje tu dwa lata dłużej niż Ola.", "Dyrektorem biura.", "Nowym praktykantem."],
);
b.mc(
  "es-b2-u3b-listen-printer",
  "perceive",
  "Dialog: co zirytowało Olę wczoraj?",
  "La impresora…",
  [
    "Carlos tłumaczył jej drukarkę, jakby nigdy jej nie widziała.",
    "Drukarka się zepsuła.",
    "Nikt nie chciał jej pomóc.",
  ],
);
b.mc(
  "es-b2-u3b-listen-file",
  "perceive",
  "Dialog: co zrobił Carlos w poniedziałek?",
  "Como si nada.",
  [
    "Skasował ważny plik i pracował dalej, jak gdyby nigdy nic.",
    "Przyszedł spóźniony.",
    "Przyniósł wszystkim kawę.",
  ],
);
b.mc(
  "es-b2-u3b-listen-amparo",
  "perceive",
  "Dialog: dlaczego Amparo wydaje się zła?",
  "Lo que pasa es que…",
  ["Bo jest bardzo nieśmiała.", "Bo nie lubi Oli.", "Bo ma dużo pracy."],
);
b.tf(
  "es-b2-u3b-listen-almuerzo",
  "perceive",
  "Dialog: Ola od początku wiedziała o almuerzo o wpół do jedenastej.",
  "Nadie me había dicho…",
  false,
);
b.mc(
  "es-b2-u3b-listen-plan",
  "perceive",
  "Dialog: co Ola postanawia na koniec?",
  "Me traigo el bocadillo…",
  ["Od jutra przynosić kanapkę na almuerzo.", "Porozmawiać z szefem o Carlosie.", "Zmienić biuro."],
);
// CONECTAR
b.match(
  "es-b2-u3b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["hacerse a algo", "przyzwyczaić się"],
    ["en el fondo", "w gruncie rzeczy"],
    ["seguro de sí mismo", "pewny siebie"],
    ["de toda la vida", "od zawsze"],
  ],
);
b.mc(
  "es-b2-u3b-que-va",
  "connect",
  "—¿Carlos es el jefe? Jak mocno i potocznie zaprzeczysz?",
  "Gdzie tam!",
  ["¡Qué va!", "¡Qué bien!", "¡Qué más da!"],
);
b.mc(
  "es-b2-u3b-buena-gente",
  "connect",
  "Które zdanie jest poprawne?",
  "Buena gente się nie zmienia.",
  ["Amparo es buena gente.", "Amparo es buena genta.", "Amparo es una buena gente."],
);
b.tf(
  "es-b2-u3b-ya-decia",
  "connect",
  "Ya decía yo znaczy „tak właśnie myślałem, coś mi się wydawało”.",
  "Potwierdzenie podejrzeń.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u3b-como-si-same",
  "structure",
  "„Mówi, jakby był dyrektorem.” Co wybierasz?",
  "Como si + imperfecto de subjuntivo.",
  [
    "Habla como si fuera el director.",
    "Habla como si es el director.",
    "Habla como si sea el director.",
  ],
);
b.mc(
  "es-b2-u3b-como-si-before",
  "structure",
  "„Ciągnął dalej, jakby nic się nie stało.” Co wybierasz?",
  "Coś wcześniejszego: pluscuamperfecto.",
  [
    "Siguió como si no hubiera pasado nada.",
    "Siguió como si no pasa nada.",
    "Siguió como si no habría pasado nada.",
  ],
);
b.gap(
  "es-b2-u3b-gap-como-si",
  "structure",
  "Uzupełnij imperfecto de subjuntivo: mandar (él), tener (ella), saber (yo).",
  "Como si + imperfecto de subjuntivo.",
  "Da órdenes como si ___ él. Gasta como si ___ millones. Me lo explica como si no lo ___.",
  [
    ["mandara", "mandase"],
    ["tuviera", "tuviese"],
    ["supiera", "supiese"],
  ],
);
b.gap(
  "es-b2-u3b-gap-como-si-past",
  "structure",
  "Uzupełnij pluscuamperfecto de subjuntivo: ver (yo), ocurrir (nada), dormir (ella).",
  "Como si + hubiera + imiesłów.",
  "Me habló como si no me ___ nunca. Sonrió como si no ___ nada. Estaba cansada, como si no ___ en tres días.",
  [
    ["hubiera visto", "hubiese visto"],
    ["hubiera ocurrido", "hubiese ocurrido"],
    ["hubiera dormido", "hubiese dormido"],
  ],
);
b.match(
  "es-b2-u3b-match-appearance",
  "structure",
  "Połącz początek z poprawnym końcem.",
  "Indicativo czy subjuntivo?",
  [
    ["Parece que", "está enfadada."],
    ["No parece que", "esté enfadada."],
    ["Se nota que", "eres nueva."],
    ["Actúa como si", "fuera nueva."],
  ],
);
b.mc(
  "es-b2-u3b-no-parece",
  "structure",
  "„Nie wygląda na to, żeby był zmęczony.” Co wybierasz?",
  "No parece que + subjuntivo.",
  [
    "No parece que esté cansado.",
    "No parece que está cansado.",
    "No parece que estuviera cansado ahora.",
  ],
);
b.mc(
  "es-b2-u3b-se-nota",
  "structure",
  "„Widać, że jesteś nowa.” Co wybierasz?",
  "Se nota que + indicativo.",
  ["Se nota que eres nueva.", "Se nota que seas nueva.", "Se nota como si fueras nueva."],
);
b.mc(
  "es-b2-u3b-de-haber",
  "structure",
  "Która forma znaczy to samo co Si lo hubiera sabido, te lo habría dicho?",
  "De + haber + imiesłów.",
  [
    "De haberlo sabido, te lo habría dicho.",
    "De saberlo, te lo diría.",
    "Para haberlo sabido, te lo habría dicho.",
  ],
);
b.tf(
  "es-b2-u3b-como-si-present",
  "structure",
  "Po como si może stać presente de subjuntivo, jeśli mówimy o teraźniejszości.",
  "Tylko dwa czasy.",
  false,
);
b.tf(
  "es-b2-u3b-parece-que-no",
  "structure",
  "Parece que no está enfadada to poprawne zdanie: przeczenie po que nie zmienia trybu.",
  "Parece que + indicativo.",
  true,
);
b.order(
  "es-b2-u3b-order-impression",
  "structure",
  "Ułóż: Sprawia wrażenie, że ciągle jest zła.",
  "Da la impresión de que…",
  ["Da la impresión", "de que", "está siempre", "enfadada."],
);
b.order(
  "es-b2-u3b-order-printer",
  "structure",
  "Ułóż: Tłumaczył mi, jakbym nigdy nie widziała drukarki.",
  "Como si + pluscuamperfecto.",
  ["Me lo explicó", "como si", "nunca hubiera visto", "una impresora."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u3b-to-como-si",
  "transform",
  "Połącz z como si: Pedro no es el dueño. Pero se comporta así. → Pedro se comporta…",
  "Como si + imperfecto de subjuntivo.",
  ["Pedro se comporta como si fuera el dueño.", "Pedro se comporta como si fuese el dueño."],
);
b.ta(
  "es-b2-u3b-to-como-si-past",
  "transform",
  "Połącz z como si: Ana entró sonriendo. Parecía que había ganado la lotería, pero no. → Ana entró sonriendo…",
  "Como si + pluscuamperfecto.",
  [
    "Ana entró sonriendo como si hubiera ganado la lotería.",
    "Ana entró sonriendo como si hubiese ganado la lotería.",
  ],
);
b.ta(
  "es-b2-u3b-to-de-haber",
  "transform",
  "Zamień na de + haber: Si lo hubiera sabido, no habría venido.",
  "De haberlo…",
  ["De haberlo sabido, no habría venido.", "De haberlo sabido, no hubiera venido."],
);
b.ta(
  "es-b2-u3b-translate-irony",
  "transform",
  "Powiedz po hiszpańsku, z ironią: Jakby to było takie proste!",
  "¡Como si…!",
  ["¡Como si fuera tan fácil!", "¡Como si fuera tan sencillo!", "Como si fuera tan fácil."],
);
b.ta(
  "es-b2-u3b-translate-nada",
  "transform",
  "Powiedz po hiszpańsku: Spóźnił się godzinę i wszedł, jak gdyby nigdy nic.",
  "Como si nada.",
  [
    "Llegó una hora tarde y entró como si nada.",
    "Llegó con una hora de retraso y entró como si nada.",
  ],
);
b.ta(
  "es-b2-u3b-fix-error",
  "transform",
  "Popraw błąd: Me mira como si no me conoce.",
  "Como si + imperfecto de subjuntivo.",
  ["Me mira como si no me conociera.", "Me mira como si no me conociese."],
);
// SONAR
b.mc(
  "es-b2-u3b-sound-irony",
  "sound",
  "Jak brzmi ironiczne ¡Como si fuera tan fácil!?",
  "Wysoko na początku.",
  [
    "Głos wznosi się na como si i opada do końca.",
    "Głos wznosi się na końcu, jak w pytaniu.",
    "Cały czas na jednym poziomie.",
  ],
);
b.mc("es-b2-u3b-sound-linking", "sound", "Jak płynnie wymawiasz como si fuera?", "Jednym tchem.", [
  "[ko-mo-si-FUE-ra]",
  "[KO-mo SI FU-e-ra]",
  "[ko-MO-si-fu-E-ra]",
]);
b.tf(
  "es-b2-u3b-sound-haberlo",
  "sound",
  "W de haberlo sabido h się nie wymawia.",
  "H nieme.",
  true,
);
// CULTURA
b.mc(
  "es-b2-u3b-culture-amparo",
  "culture",
  "Tekst: co dziś zrobiła Amparo?",
  "Un bocadillo de tortilla.",
  ["Przyniosła Oli kanapkę z tortillą.", "Pokłóciła się z Carlosem.", "Zaprosiła Olę na kolację."],
);
b.mc(
  "es-b2-u3b-culture-cold",
  "culture",
  "Tekst: dlaczego koledzy uważali Olę za chłodną?",
  "No daba dos besos…",
  [
    "Bo nie dawała dwóch pocałunków i mało mówiła.",
    "Bo nie jadła z nimi.",
    "Bo mówiła tylko po angielsku.",
  ],
);
b.tf(
  "es-b2-u3b-culture-esmorzaret",
  "culture",
  "Esmorzaret to w Walencji późne śniadanie w połowie poranka.",
  "Almuerzo.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u3b-write-impression",
  "express",
  "Opisz osobę, o której miałeś mylne pierwsze wrażenie: jak się zachowywała, jakie sprawiała wrażenie i co odkryłeś później.",
  "Sprawdź: como si + imperfecto / pluscuamperfecto de subjuntivo, parecía que / daba la impresión de que, se notaba que, de haberlo sabido.",
  "Cuando conocí a mi vecino Andrés, me pareció muy antipático. Nunca saludaba y me miraba como si yo le hubiera hecho algo. Daba la impresión de que no quería hablar con nadie. Un día se me rompió la cerradura y él me ayudó durante dos horas. Se notaba que le gustaba arreglar cosas. Ahora sé que solo es tímido. De haberlo sabido, lo habría invitado a un café mucho antes.",
  ["como si + subjuntivo", "parecía / daba la impresión", "se notaba que", "de haberlo sabido"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u3b-write-colleague",
  "express",
  "Napisz wiadomość do przyjaciela o nowym koledze z pracy, który zachowuje się, jakby był szefem. Dodaj jedno ironiczne zdanie z ¡como si…!",
  "Sprawdź: como si + imperfecto de subjuntivo, como si nada, parece que, ironiczne ¡como si…!",
  "¡Hola, Marta! Tengo un compañero nuevo, Raúl, que habla como si fuera el director. Ayer nos explicó cómo organizar las reuniones como si lleváramos un día en la empresa. Luego se olvidó de enviar un informe y siguió como si nada. Dice que vamos a terminar el proyecto en una semana. ¡Como si fuera tan fácil! Aun así, parece que en el fondo quiere ayudar. Ya te contaré. Besos, Ola",
  ["como si + subjuntivo", "como si nada", "¡como si…!", "parece que"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u3-esmorzaret.webp",
    prompt:
      "Mid-morning break in a bright modern office in Valencia, three colleagues sit at a small table by a sunny window sharing a traditional almuerzo: big baguette sandwiches wrapped in foil, a bowl of olives, peanuts in their shells and small coffees; a young blonde woman laughs with a dark-haired Spanish woman, while a confident young man in a shirt gestures as if explaining something, Mediterranean light, photorealistic colour photograph, no text, no letters, no readable screens, no logos",
  },
]);
console.log("B2 3B", b.save(), "unit 3 total", renumber(3, B2));
