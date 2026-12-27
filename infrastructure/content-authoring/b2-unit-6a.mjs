// Spanish for Polish speakers — B2 unit 6A (Te has vuelto muy valenciana: verbs of change; ponerse, volverse, hacerse,
// quedarse, convertirse en, llegar a ser) exercises.
//   node infrastructure/content-authoring/b2-unit-6a.mjs
// Images are supplied by the owner at the end of B2 (no paid API); no image block until b2-u6-san-juan.webp arrives
// (b2-u6-wianki.webp is the pl-es 6A photo, kept here so all B2 prompts live in plan.json).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B2 = { level: "b2", status: "published" };
const b = kit(6, "es-b2-unit-6-changes", 0, B2);
// PERCIBIR
b.mc("es-b2-u6a-listen-lucas", "perceive", "Dialog: kim został Lucas?", "Me hice…", [
  "Pediatrą.",
  "Nauczycielem fizyki.",
  "Dyrektorem banku.",
]);
b.mc(
  "es-b2-u6a-listen-needle",
  "perceive",
  "Dialog: co działo się z Lucasem w liceum na widok igły?",
  "Me ponía…",
  ["Blednął.", "Śmiał się.", "Uciekał z klasy."],
);
b.mc(
  "es-b2-u6a-listen-paula",
  "perceive",
  "Dialog: co stało się z Paulą?",
  "Se ha convertido en…",
  ["Stała się influencerką kulinarną.", "Została kucharką w restauracji.", "Wyjechała za granicę."],
);
b.mc(
  "es-b2-u6a-listen-teacher",
  "perceive",
  "Dialog: co stało się z nauczycielem fizyki?",
  "Se quedó calvo…",
  [
    "Wyłysiał, został buddystą i uczy medytacji.",
    "Został dyrektorem szkoły.",
    "Przeszedł na emeryturę.",
  ],
);
b.tf(
  "es-b2-u6a-listen-javi",
  "perceive",
  "Dialog: Javi zrobił się bardzo zabawny i spontaniczny.",
  "Se volvió…",
  false,
);
b.tf(
  "es-b2-u6a-listen-red",
  "perceive",
  "Dialog: Marta czerwieni się, kiedy Ola pyta o Javiego.",
  "Se pone roja.",
  true,
);
// CONECTAR
b.match(
  "es-b2-u6a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["el instituto", "liceum"],
    ["la aguja", "igła"],
    ["quedarse calvo", "wyłysieć"],
    ["el seguidor", "obserwujący"],
  ],
);
b.mc(
  "es-b2-u6a-que-fue",
  "connect",
  "Spotykasz dawną koleżankę i pytasz o wspólnego znajomego, Pabla. Co mówisz?",
  "Co się z nim stało?",
  ["¿Qué fue de Pablo?", "¿Qué era Pablo?", "¿Qué ha hecho Pablo de?"],
);
b.mc("es-b2-u6a-piedra", "connect", "Co znaczy Me quedé de piedra?", "Kamień.", [
  "Zamurowało mnie, osłupiałem.",
  "Zostałem w domu.",
  "Zrobiłem się twardy.",
]);
b.tf(
  "es-b2-u6a-nervios",
  "connect",
  "Me pone de los nervios znaczy „działa mi na nerwy”.",
  "Ponerse / poner.",
  true,
);
// ESTRUCTURAR
b.mc(
  "es-b2-u6a-ponerse",
  "structure",
  "„Zaczerwieniła się, kiedy ją zobaczył.” Co wybierasz?",
  "Szybka zmiana.",
  ["Se puso roja cuando la vio.", "Se volvió roja cuando la vio.", "Se hizo roja cuando la vio."],
);
b.mc(
  "es-b2-u6a-volverse",
  "structure",
  "„Od kiedy jest szefem, zrobił się bardzo arogancki.” Co wybierasz?",
  "Charakter.",
  [
    "Desde que es jefe, se ha vuelto muy arrogante.",
    "Desde que es jefe, se ha puesto muy arrogante.",
    "Desde que es jefe, se ha quedado muy arrogante.",
  ],
);
b.mc(
  "es-b2-u6a-hacerse",
  "structure",
  "„Dwa lata temu została wegetarianką.” Co wybierasz?",
  "Wybór.",
  [
    "Hace dos años se hizo vegetariana.",
    "Hace dos años se quedó vegetariana.",
    "Hace dos años se puso vegetariana.",
  ],
);
b.mc(
  "es-b2-u6a-quedarse",
  "structure",
  "„Fabryka się zamknęła i mój wujek stracił pracę.” Co wybierasz?",
  "Skutek wydarzenia.",
  [
    "Cerraron la fábrica y mi tío se quedó sin trabajo.",
    "Cerraron la fábrica y mi tío se hizo sin trabajo.",
    "Cerraron la fábrica y mi tío se volvió sin trabajo.",
  ],
);
b.match(
  "es-b2-u6a-match-verbs",
  "structure",
  "Połącz czasownik z rodzajem zmiany.",
  "Czasowniki zmiany.",
  [
    ["ponerse", "szybka, chwilowa zmiana"],
    ["volverse", "zmiana charakteru"],
    ["hacerse", "zmiana z wyboru lub przez wysiłek"],
    ["quedarse", "skutek jakiegoś wydarzenia"],
  ],
);
b.gap(
  "es-b2-u6a-gap-change",
  "structure",
  "Uzupełnij w pretérito indefinido (él / ella): ponerse, hacerse, quedarse.",
  "Puso, hizo, quedó.",
  "Al oír la noticia, se ___ pálido. Estudió mucho y se ___ abogada. Cuando vio el precio, se ___ con la boca abierta.",
  [["puso"], ["hizo"], ["quedó"]],
);
b.mc(
  "es-b2-u6a-convertirse",
  "structure",
  "„Mała wioska stała się popularnym kurortem.” Co wybierasz?",
  "Convertirse + en + rzeczownik.",
  [
    "El pequeño pueblo se convirtió en un destino turístico.",
    "El pequeño pueblo se convirtió un destino turístico.",
    "El pequeño pueblo se volvió en un destino turístico.",
  ],
);
b.mc(
  "es-b2-u6a-llegar",
  "structure",
  "„Zaczynał jako kelner, a w końcu został właścicielem restauracji.” Co wybierasz?",
  "Długa droga.",
  [
    "Empezó de camarero y llegó a ser dueño del restaurante.",
    "Empezó de camarero y se puso dueño del restaurante.",
    "Empezó de camarero y se quedó dueño del restaurante.",
  ],
);
b.gap(
  "es-b2-u6a-gap-perfect",
  "structure",
  "Uzupełnij w pretérito perfecto: volverse (tú), convertirse (ella), quedarse (yo).",
  "Has / ha / he + participio.",
  "Te has ___ muy valenciana. Se ha ___ en una estrella. Me he ___ de piedra.",
  [["vuelto"], ["convertido"], ["quedado"]],
);
b.tf(
  "es-b2-u6a-medico",
  "structure",
  "Se quedó médico to poprawny sposób powiedzenia „został lekarzem”.",
  "Zawód.",
  false,
);
b.order(
  "es-b2-u6a-order-vuelto",
  "structure",
  "Ułóż: Zrobił się bardzo poważny i bardzo nudny.",
  "Volverse.",
  ["Se volvió", "muy serio", "y muy aburrido."],
);
b.order(
  "es-b2-u6a-order-convertido",
  "structure",
  "Ułóż: Paula stała się influencerką kulinarną.",
  "Convertirse en.",
  ["Paula", "se ha convertido en", "una influencer", "de cocina."],
);
// TRANSFORMAR
b.ta(
  "es-b2-u6a-translate-pale",
  "transform",
  "Powiedz po hiszpańsku: Zbladłam, kiedy zobaczyłam rachunek.",
  "Ponerse + przymiotnik.",
  [
    "Me puse pálida cuando vi la factura.",
    "Me puse blanca cuando vi la factura.",
    "Me puse pálida al ver la factura.",
    "Me puse pálida cuando vi la cuenta.",
  ],
);
b.ta(
  "es-b2-u6a-translate-rich",
  "transform",
  "Powiedz po hiszpańsku: Wzbogacił się na sprzedaży mieszkań.",
  "Hacerse rico.",
  ["Se hizo rico vendiendo pisos.", "Se hizo rico con la venta de pisos."],
);
b.ta(
  "es-b2-u6a-translate-blank",
  "transform",
  "Powiedz po hiszpańsku: Na egzaminie miałam pustkę w głowie.",
  "Quedarse en blanco.",
  ["Me quedé en blanco en el examen.", "En el examen me quedé en blanco."],
);
b.ta(
  "es-b2-u6a-translate-shy",
  "transform",
  "Powiedz po hiszpańsku: Od czasu przeprowadzki moja siostra zrobiła się bardzo nieśmiała.",
  "Volverse + przymiotnik.",
  [
    "Desde la mudanza, mi hermana se ha vuelto muy tímida.",
    "Desde la mudanza mi hermana se ha vuelto muy tímida.",
    "Mi hermana se ha vuelto muy tímida desde la mudanza.",
  ],
);
b.ta(
  "es-b2-u6a-translate-director",
  "transform",
  "Powiedz po hiszpańsku: Po wielu latach w końcu została dyrektorką szkoły.",
  "Llegar a ser.",
  [
    "Después de muchos años llegó a ser directora del colegio.",
    "Después de muchos años, llegó a ser directora del colegio.",
    "Tras muchos años llegó a ser directora del colegio.",
    "Después de muchos años llegó a ser directora de la escuela.",
  ],
);
b.ta(
  "es-b2-u6a-fix-error",
  "transform",
  "Popraw błąd: Se convirtió famosa en pocos meses.",
  "Famoso idzie z hacerse.",
  ["Se hizo famosa en pocos meses."],
);
// SONAR
b.mc("es-b2-u6a-sound-puso", "sound", "Gdzie jest akcent w puso?", "Bez tyldy.", [
  "[PU-so]",
  "[pu-SO]",
  "Na obu sylabach",
]);
b.mc("es-b2-u6a-sound-hizo", "sound", "Jak brzmi hizo w Hiszpanii?", "H nieme.", [
  "[I-θo], z h niemym i z jak angielskie th",
  "[HI-zo], z polskim h",
  "[i-ZO], z akcentem na końcu",
]);
b.tf(
  "es-b2-u6a-sound-volvio",
  "sound",
  "W volvió v brzmi jak b, a akcent pada na ostatnią sylabę.",
  "[bol-BIO].",
  true,
);
// CULTURA
b.mc(
  "es-b2-u6a-culture-when",
  "culture",
  "Tekst: kiedy obchodzi się noc świętojańską w Walencji?",
  "Junio.",
  ["W nocy z 23 na 24 czerwca.", "31 grudnia.", "W pierwszy weekend sierpnia."],
);
b.mc(
  "es-b2-u6a-culture-waves",
  "culture",
  "Tekst: ile fal trzeba przeskoczyć, żeby przyciągnąć szczęście?",
  "Según la tradición…",
  ["Siedem.", "Trzy.", "Dwanaście."],
);
b.tf(
  "es-b2-u6a-culture-paper",
  "culture",
  "Według tekstu na kartce pisze się to, co chce się zostawić za sobą, i pali się ją w ognisku.",
  "Quemar el papel.",
  true,
);
// EXPRESAR
b.write(
  "es-b2-u6a-write-reunion",
  "express",
  "Opowiedz o spotkaniu z dawnymi znajomymi po latach: kim zostali, jak zmienił się ich charakter i jak reagowałeś.",
  "Sprawdź: hacerse / llegar a ser (zawód), volverse (charakter), quedarse (skutek), ponerse (reakcja), convertirse en.",
  "El mes pasado fui a la cena de antiguos alumnos de mi instituto. Muchos habían cambiado. Ana se hizo abogada y llegó a ser jueza. Mi mejor amigo se ha vuelto muy tranquilo desde que es padre. El chico más tímido de la clase se ha convertido en actor. Cuando lo vi en el escenario, me quedé de piedra. Y cuando alguien sacó las fotos del viaje de fin de curso, me puse rojísima.",
  ["hacerse / llegar a ser", "volverse", "quedarse", "ponerse / convertirse en"],
  50,
  110,
  9,
);
b.write(
  "es-b2-u6a-write-myself",
  "express",
  "Opisz, jak ty się zmieniłeś w ostatnich latach: charakter, zwyczaje, reakcje.",
  "Sprawdź: me he vuelto…, me he hecho…, me pongo / me ponía…, me quedé…, ¿Qué fue de…?",
  "En los últimos cinco años he cambiado mucho. Antes me ponía nerviosa por cualquier cosa; ahora me he vuelto más tranquila. Me hice vegetariana hace tres años y empecé a correr. Cuando me quedé sin trabajo, pensé que era el fin, pero me convertí en traductora autónoma y estoy más contenta. Eso sí, todavía me pongo roja cuando hablo en público.",
  ["me he vuelto", "me hice", "me ponía / me pongo", "me quedé / me convertí en"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "b2-u6-san-juan.webp",
    prompt:
      "Night of San Juan on the Malvarrosa beach in Valencia: three friends in their late twenties (a dark-haired Spanish woman, a blonde woman and a tall man with glasses) laughing as they jump a small wave at the water's edge, trousers rolled up; small bonfires glowing along the sand behind them and groups of people in silhouette, warm firelight and dark blue sky, photorealistic colour photograph, no text, no letters, no logos",
  },
  {
    asset: "b2-u6-wianki.webp",
    prompt:
      "Wianki midsummer evening on the Vistula riverbank in Warsaw: three friends in their late twenties (a dark-haired Spanish woman, a blonde Polish woman and a bearded man in a hiking jacket) sit on the riverside steps laughing, one holding a wreath of wild flowers with a small candle; colourful fireworks bursting over the river and a bridge in the dusk sky, other wreaths with candles floating on the water, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("B2 6A", b.save(), "unit 6 total", renumber(6, B2));
