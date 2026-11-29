// Spanish for Polish speakers — A2 unit 4A (Cuando era pequeña) exercises.
//   node infrastructure/content-authoring/a2-unit-4a.mjs
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(4, "es-a2-unit-4-childhood", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u4a-listen-madrid",
  "perceive",
  "Dialog: co dziadek Javiera zawsze robił zimą?",
  "En invierno mi abuelo siempre nos compraba castañas en la calle.",
  ["Kupował im kasztany na ulicy.", "Zabierał ich na łyżwy.", "Piekł ciasto."],
);
b.mc(
  "es-a2-u4a-listen-ola",
  "perceive",
  "Dialog: gdzie Ola spędzała lato jako dziecko?",
  "Todos los veranos iba al campo, a casa de mi abuela.",
  ["Na wsi u babci.", "Nad morzem w Gdańsku.", "W Hiszpanii."],
);
b.mc(
  "es-a2-u4a-listen-morning",
  "perceive",
  "Dialog: co Ola robiła rano na wsi?",
  "Por la mañana ayudaba a mi abuela con las gallinas.",
  ["Pomagała babci przy kurach.", "Pływała w jeziorze.", "Oglądała telewizję."],
);
b.tf(
  "es-a2-u4a-listen-pierogi",
  "perceive",
  "Dialog: babcia Oli zwykle robiła pierogi w niedziele.",
  "Mi abuela solía hacer pierogi los domingos.",
  true,
);
b.tf(
  "es-a2-u4a-listen-internet",
  "perceive",
  "Dialog: u babci Oli był internet.",
  "Solo tenía dos canales. ¡Y no había internet!",
  false,
);
b.mc(
  "es-a2-u4a-listen-siesta",
  "perceive",
  "Dialog: co Javier myślał o sjeście?",
  "Mi madre nos obligaba a dormir la siesta. ¡Yo odiaba la siesta!",
  ["Nienawidził jej.", "Bardzo ją lubił.", "Nigdy jej nie miał."],
);
b.mc(
  "es-a2-u4a-listen-javier",
  "perceive",
  "Dialog: jaki był Javier jako dziecko?",
  "Era muy travieso y bastante tímido a la vez. Tenía el pelo rizado y llevaba gafas.",
  [
    "Psotny i nieśmiały, z kręconymi włosami i w okularach.",
    "Spokojny i gadatliwy.",
    "Zbuntowany, z prostymi włosami.",
  ],
);
// CONECTAR
b.match(
  "es-a2-u4a-match-childhood",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Veranear = spędzać lato; la merienda = podwieczorek.",
  [
    ["la infancia", "dzieciństwo"],
    ["veranear", "spędzać lato"],
    ["jugar al escondite", "bawić się w chowanego"],
    ["los dibujos animados", "kreskówki"],
    ["la merienda", "podwieczorek"],
  ],
);
b.match(
  "es-a2-u4a-match-character",
  "connect",
  "Połącz przymiotniki z tłumaczeniem.",
  "Opis charakteru dziecka.",
  [
    ["travieso", "psotny"],
    ["tímido", "nieśmiały"],
    ["hablador", "gadatliwy"],
    ["obediente", "posłuszny"],
  ],
);
b.mc(
  "es-a2-u4a-mc-gafas",
  "connect",
  "Jak powiesz „nosiłem okulary”?",
  "Okulary się „nosi” czasownikiem llevar: llevaba gafas.",
  ["Llevaba gafas.", "Tenía gafas puestas siempre.", "Portaba gafas."],
);
b.mc(
  "es-a2-u4a-mc-pueblo",
  "connect",
  "Co w tym kontekście znaczy el pueblo?",
  "Rodzinne miasteczko albo wieś, często dziadków.",
  ["Rodzinne miasteczko, wieś.", "Lud, naród.", "Stolica prowincji."],
);
b.ta(
  "es-a2-u4a-ta-word-curly",
  "connect",
  "Napisz po hiszpańsku: mieć kręcone włosy.",
  "Tener el pelo rizado.",
  ["tener el pelo rizado"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u4a-gap-ar",
  "structure",
  "Uzupełnij imperfecto czasowników na -ar.",
  "-aba, -abas, -aba, -ábamos, -abais, -aban.",
  "De pequeña ___ (yo, nadar) en el lago y mis primos ___ (jugar) al fútbol. Nosotros ___ (merendar) a las cinco.",
  [["nadaba"], ["jugaban"], ["merendábamos"]],
);
b.gap(
  "es-a2-u4a-gap-er-ir",
  "structure",
  "Uzupełnij imperfecto czasowników na -er i -ir.",
  "-ía, -ías, -ía, -íamos, -íais, -ían.",
  "Mi abuela ___ (vivir) en el campo y ___ (tener) gallinas. ¿Tú ___ (comer) mucho dulce de niño?",
  [["vivía"], ["tenía"], ["comías"]],
);
b.match(
  "es-a2-u4a-match-irregular",
  "structure",
  "Połącz bezokolicznik z formą yo w imperfecto.",
  "Tylko trzy czasowniki są nieregularne: ser, ir, ver.",
  [
    ["ser", "era"],
    ["ir", "iba"],
    ["ver", "veía"],
    ["tener", "tenía"],
  ],
);
b.gap(
  "es-a2-u4a-gap-irregular",
  "structure",
  "Uzupełnij formy ser, ir i ver.",
  "Ser → éramos; ir → íbamos; ver → veíamos.",
  "De niños ___ (ser) muy traviesos. Todos los veranos ___ (ir) al pueblo y por la noche ___ (ver) las estrellas.",
  [["éramos"], ["íbamos"], ["veíamos"]],
);
b.mc(
  "es-a2-u4a-mc-description",
  "structure",
  "„Jako dziecko byłam bardzo nieśmiała.” Co wybierasz?",
  "Opis charakteru w przeszłości → imperfecto: era.",
  ["De pequeña era muy tímida.", "De pequeña fui muy tímida.", "De pequeña he sido muy tímida."],
);
b.mc(
  "es-a2-u4a-mc-habia",
  "structure",
  "Które zdanie jest poprawne?",
  "Había się nie odmienia: había muchos niños.",
  [
    "Había muchos niños en la calle.",
    "Habían muchos niños en la calle.",
    "Hubían muchos niños en la calle.",
  ],
);
b.mc(
  "es-a2-u4a-mc-soler",
  "structure",
  "„Zwykle chodziliśmy na plażę.” Co wybierasz?",
  "Soler + bezokolicznik, bez przyimka: solíamos ir.",
  ["Solíamos ir a la playa.", "Solíamos a ir a la playa.", "Solimos ir a la playa."],
);
b.mc(
  "es-a2-u4a-mc-habit-event",
  "structure",
  "W którym zdaniu użyjesz imperfecto?",
  "Nawyk (todos los veranos) → imperfecto; jedno zdarzenie z datą → indefinido.",
  ["Todos los veranos … al pueblo.", "En 2010 … a Italia una vez.", "Ayer … al cine."],
);
b.order(
  "es-a2-u4a-order-child",
  "structure",
  "Ułóż: Kiedy byłem mały, mieszkałem w Madrycie.",
  "Cuando era pequeño + vivía en Madrid.",
  ["Cuando", "era pequeño,", "vivía", "en Madrid."],
);
b.order(
  "es-a2-u4a-order-age",
  "structure",
  "Ułóż: Miałam osiem lat i nosiłam okulary.",
  "Wiek i opis w przeszłości → imperfecto: tenía, llevaba.",
  ["Tenía", "ocho años", "y llevaba", "gafas."],
);
// SONAR
b.mc(
  "es-a2-u4a-sound-tenia",
  "sound",
  "Ile sylab ma tenía?",
  "Trzy: te-ní-a. Tilda rozdziela i oraz a.",
  ["Trzy.", "Dwie.", "Cztery."],
);
b.mc(
  "es-a2-u4a-sound-jugabamos",
  "sound",
  "Gdzie pada akcent w jugábamos?",
  "Na trzecią sylabę od końca: ju-GÁ-ba-mos.",
  ["Na GÁ.", "Na BA.", "Na MOS."],
);
b.tf(
  "es-a2-u4a-sound-ibamos",
  "sound",
  "W formie íbamos nie trzeba pisać tildy.",
  "Trzeba: akcent na trzecią sylabę od końca zawsze ma tildę — íbamos.",
  false,
);
// CULTURA
b.mc(
  "es-a2-u4a-culture-holidays",
  "culture",
  "Kultura: jak długo trwają hiszpańskie wakacje szkolne?",
  "Około dwóch i pół miesiąca: od drugiej połowy czerwca do września.",
  ["Około dwóch i pół miesiąca.", "Miesiąc.", "Cztery miesiące."],
);
b.mc(
  "es-a2-u4a-culture-castaneras",
  "culture",
  "Kultura: kim są castañeras?",
  "Sprzedawcy pieczonych kasztanów na ulicy zimą.",
  ["Sprzedawcy pieczonych kasztanów.", "Tancerki flamenco.", "Nauczycielki w przedszkolu."],
);
b.tf(
  "es-a2-u4a-reading-months",
  "culture",
  "Lectura: autorka spędzała w pueblo prawie trzy miesiące.",
  "Estábamos allí casi tres meses, desde el final del colegio hasta septiembre.",
  true,
);
b.mc(
  "es-a2-u4a-reading-merienda",
  "culture",
  "Lectura: co dzieci jadły na podwieczorek?",
  "A las cinco merendábamos pan con chocolate en casa de mi abuela.",
  ["Chleb z czekoladą.", "Owoce.", "Lody."],
);
b.mc(
  "es-a2-u4a-reading-night",
  "culture",
  "Lectura: co robili dorośli wieczorami?",
  "Los mayores sacaban las sillas a la calle y hablaban hasta muy tarde.",
  ["Wystawiali krzesła na ulicę i rozmawiali.", "Oglądali telewizję.", "Grali w karty w barze."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u4a-translate-lived",
  "transform",
  "Napisz po hiszpańsku: Jako dziecko mieszkałam w Krakowie.",
  "De pequeña vivía en Cracovia.",
  [
    "De pequeña vivía en Cracovia.",
    "De niña vivía en Cracovia.",
    "Cuando era pequeña vivía en Cracovia.",
    "Cuando era niña vivía en Cracovia.",
  ],
);
b.ta(
  "es-a2-u4a-translate-summers",
  "transform",
  "Napisz po hiszpańsku: Co roku latem jeździliśmy nad morze.",
  "Todos los veranos íbamos a la playa.",
  ["Todos los veranos íbamos a la playa.", "Todos los veranos íbamos al mar."],
);
b.ta(
  "es-a2-u4a-translate-internet",
  "transform",
  "Napisz po hiszpańsku: Nie było internetu.",
  "No había internet.",
  ["No había internet."],
);
b.ta(
  "es-a2-u4a-translate-shy",
  "transform",
  "Napisz po hiszpańsku: Byłem bardzo nieśmiały.",
  "Era muy tímido.",
  ["Era muy tímido.", "Yo era muy tímido."],
);
b.ta(
  "es-a2-u4a-translate-usually",
  "transform",
  "Napisz po hiszpańsku (soler): Zwykle grałem w piłkę.",
  "Solía jugar al fútbol.",
  ["Solía jugar al fútbol.", "Yo solía jugar al fútbol."],
);
// EXPRESAR
b.write(
  "es-a2-u4a-write-childhood",
  "express",
  "Opisz swoje dzieciństwo: gdzie mieszkałeś, jaki byłeś, co robiłeś zawsze w wakacje i w niedziele, czego wtedy nie było.",
  "Sprawdź: vivía…, era…, tenía…, siempre / todos los veranos + imperfecto, solía…, no había…",
  "De pequeño vivía en Wrocław con mis padres y mi hermana. Era un niño muy tranquilo y tenía el pelo rubio. Los domingos siempre comíamos en casa de mis abuelos. Todos los veranos íbamos al lago y yo solía pescar con mi abuelo. No teníamos ordenador, pero jugábamos mucho en la calle.",
  ["miejsce i dom", "charakter i wygląd", "trzy nawyki", "no había / no teníamos"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u4a-write-person",
  "express",
  "Opisz osobę ważną w twoim dzieciństwie (babcię, nauczyciela, przyjaciela): jaka była, jak wyglądała i co razem robiliście.",
  "Era…, tenía…, llevaba…, siempre…, solíamos…",
  "Mi abuela Zofia era muy alegre y muy trabajadora. Tenía el pelo blanco y siempre llevaba un delantal azul. Los sábados hacíamos pasteles juntas y por la tarde paseábamos por el bosque. Me contaba historias de su juventud.",
  ["opis charakteru i wyglądu", "co robiliście razem"],
  30,
  100,
  8,
);
console.log("4A", b.save(), "unit 4 total", renumber(4, A2));

planImages([
  {
    asset: "a2-u4-childhood.png",
    prompt:
      "children playing in the street of a small Spanish village with white houses on a summer evening, grandparents sitting on chairs in front of their doors chatting, a child on a bicycle, warm sunset light, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
