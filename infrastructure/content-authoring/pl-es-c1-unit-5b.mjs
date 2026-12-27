// Polish for Spanish speakers — C1 unit 5B (Punkt reklamacji: everyday conditions — na wszelki wypadek,
// w razie czego, w takim razie / w takim przypadku, zakładając, że, byle / byleby + past form, dopóki nie)
// exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-5b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u5-complaint-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(5, "pl-es-c1-unit-5-complaint", 400, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u5b-listen-problem",
  "perceive",
  "Diálogo: ¿qué le pasa al portátil de Lucía?",
  "Ładowanie.",
  ["Ha dejado de cargar.", "Tiene la pantalla rota.", "No tiene teclado polaco."],
);
b.mc(
  "pl-es-c1-u5b-listen-documents",
  "perceive",
  "Diálogo: ¿qué ha traído Lucía por si acaso?",
  "Na wszelki wypadek.",
  ["El justificante de pago impreso.", "La garantía ampliada.", "Una carta de su jefe."],
);
b.mc("pl-es-c1-u5b-listen-preference", "perceive", "Diálogo: ¿qué prefiere Lucía?", "Byleby…", [
  "El cambio; la reparación vale si no tarda un mes.",
  "La devolución del dinero.",
  "Arreglarlo ella misma.",
]);
b.mc(
  "pl-es-c1-u5b-listen-deadline",
  "perceive",
  "Diálogo: ¿cuánto tiempo tiene la tienda para responder?",
  "Termin.",
  ["Catorce días.", "Un mes.", "Tres días."],
);
b.tf(
  "pl-es-c1-u5b-listen-loan",
  "perceive",
  "Diálogo: la tienda le presta a Lucía un portátil de sustitución.",
  "Laptop zastępczy.",
  true,
);
b.mc(
  "pl-es-c1-u5b-listen-backup",
  "perceive",
  "Diálogo: ¿qué le recomienda hacer la señora Ewa?",
  "W razie czego.",
  ["Una copia de seguridad de los datos.", "Comprar un cargador nuevo.", "Llamar al fabricante."],
);
// CONECTAR
b.match(
  "pl-es-c1-u5b-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Vocabulario de la conversación.",
  [
    ["usterka", "avería"],
    ["wada fabryczna", "defecto de fábrica"],
    ["od ręki", "en el acto"],
    ["serwis", "servicio técnico"],
  ],
);
b.mc(
  "pl-es-c1-u5b-zlozyc",
  "connect",
  "¿Qué verbo se usa con reklamację, wniosek y podanie?",
  "Documentos.",
  ["złożyć", "zrobić", "postawić"],
);
b.mc("pl-es-c1-u5b-od-reki", "connect", "¿Qué significa Załatwili to od ręki?", "Od ręki.", [
  "Lo resolvieron en el acto.",
  "Lo hicieron a mano.",
  "Lo resolvieron con ayuda.",
]);
b.tf(
  "pl-es-c1-u5b-usterka",
  "connect",
  "Usterka suele ser una avería más pequeña que awaria.",
  "Grado.",
  true,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u5b-wszelki",
  "structure",
  "«Por si acaso me llevo el paraguas.» ¿Qué eliges?",
  "Expresión fija.",
  [
    "Na wszelki wypadek wezmę parasol.",
    "Na wszystkie wypadki wezmę parasol.",
    "W wszelkim wypadku wezmę parasol.",
  ],
);
b.mc("pl-es-c1-u5b-w-razie-czego", "structure", "¿Cuál es la forma correcta?", "W razie czego.", [
  "Zadzwoń, w razie czego.",
  "Zadzwoń, w razu czego.",
  "Zadzwoń, w razie czemu.",
]);
b.mc(
  "pl-es-c1-u5b-w-takim",
  "structure",
  "«En ese caso, me lo llevo.» ¿Qué eliges?",
  "W takim razie.",
  ["W takim razie biorę.", "W tym razie biorę.", "Takim razem biorę."],
);
b.mc(
  "pl-es-c1-u5b-byleby",
  "structure",
  "«Con tal de que no tarde mucho.» ¿Qué eliges?",
  "Byleby + pasado.",
  ["Byleby nie trwało długo.", "Byleby nie trwa długo.", "Byleby nie będzie trwało długo."],
);
b.mc(
  "pl-es-c1-u5b-byleby-person",
  "structure",
  "«Con tal de que lleguemos a tiempo.» ¿Qué eliges?",
  "Terminación de persona.",
  ["Bylebyśmy zdążyli.", "Byleby zdążymy.", "Byle zdążyliśmy."],
);
b.mc(
  "pl-es-c1-u5b-zakladajac",
  "structure",
  "«Suponiendo que llegue el lunes…» ¿Qué eliges?",
  "Zakładając, że + indicativo.",
  [
    "Zakładając, że przyjdzie w poniedziałek…",
    "Zakładając, żeby przyszedł w poniedziałek…",
    "Zakładając, że przyszedłby w poniedziałek…",
  ],
);
b.tf(
  "pl-es-c1-u5b-byle-do-piatku",
  "structure",
  "Byle do piątku significa «a aguantar hasta el viernes».",
  "Byle sin verbo.",
  true,
);
b.match(
  "pl-es-c1-u5b-match-meaning",
  "structure",
  "Une cada expresión con su significado.",
  "Condiciones del día a día.",
  [
    ["na wszelki wypadek", "por si acaso"],
    ["w takim przypadku", "en ese caso"],
    ["zakładając, że", "suponiendo que"],
    ["byleby", "con tal de que"],
  ],
);
b.gap(
  "pl-es-c1-u5b-gap-byleby",
  "structure",
  "Completa con la forma de pasado: trwać (naprawa), przyjść (on), być (on).",
  "Byleby + pasado.",
  "Zgadzam się na naprawę, byleby nie ___ długo. Może być późno, byleby ___. Może być drogi, byleby ___ dobry.",
  [["trwała"], ["przyszedł"], ["był"]],
);
b.gap(
  "pl-es-c1-u5b-gap-fixed",
  "structure",
  "Completa: wszelki, czego, takim.",
  "Expresiones fijas.",
  "Na ___ wypadek zrobiłam zdjęcia. W razie ___ dzwoń. W ___ razie spotkajmy się jutro.",
  [["wszelki"], ["czego"], ["takim"]],
);
b.order(
  "pl-es-c1-u5b-order-reklamacja",
  "structure",
  "Ordena: Quería poner una reclamación.",
  "Złożyć reklamację.",
  ["Chciałabym", "złożyć", "reklamację."],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u5b-to-wszelki",
  "transform",
  "Reescribe con na wszelki wypadek: Wzięłam paragon, bo może będzie potrzebny.",
  "Expresión fija.",
  ["Na wszelki wypadek wzięłam paragon.", "Wzięłam paragon na wszelki wypadek."],
);
b.ta(
  "pl-es-c1-u5b-to-byleby",
  "transform",
  "Reescribe con byleby: Mogę czekać, ale pod warunkiem, że to nie potrwa tydzień.",
  "Byleby + pasado.",
  ["Mogę czekać, byleby to nie trwało tydzień."],
);
b.ta(
  "pl-es-c1-u5b-to-zakladajac",
  "transform",
  "Reescribe con zakładając, że: Jeśli pociąg nie będzie opóźniony, będziemy o ósmej.",
  "Zakładając, że…",
  ["Zakładając, że pociąg nie będzie opóźniony, będziemy o ósmej."],
);
b.ta(
  "pl-es-c1-u5b-fix-w-takim",
  "transform",
  "Corrige el error: W tym razie zostaję w domu.",
  "W takim razie.",
  ["W takim razie zostaję w domu."],
);
b.ta(
  "pl-es-c1-u5b-fix-byleby",
  "transform",
  "Corrige el error: Kupię każdy, byleby jest tani.",
  "Pasado.",
  ["Kupię każdy, byleby był tani.", "Kupię jakikolwiek, byleby był tani."],
);
b.ta(
  "pl-es-c1-u5b-translate-reklamacja",
  "transform",
  "Di en polaco (mujer): Quería poner una reclamación; por si acaso he traído el tique.",
  "Złożyć + na wszelki wypadek.",
  [
    "Chciałabym złożyć reklamację. Na wszelki wypadek przyniosłam paragon.",
    "Chciałabym złożyć reklamację, na wszelki wypadek przyniosłam paragon.",
  ],
);
// SONAR
b.mc("pl-es-c1-u5b-sound-wszelki", "sound", "¿Cómo suena wsz en na wszelki wypadek?", "Sorda.", [
  "[fsh]",
  "[vsh]",
  "[sh]",
]);
b.mc("pl-es-c1-u5b-sound-byleby", "sound", "¿Dónde va el acento en byleby?", "Penúltima.", [
  "by-LE-by",
  "BY-le-by",
  "by-le-BY",
]);
b.tf("pl-es-c1-u5b-sound-takim", "sound", "En w takim razie, la w suena como f.", "Ante t.", true);
// CULTURA
b.tf(
  "pl-es-c1-u5b-culture-silence",
  "culture",
  "Texto: si la tienda no responde a la reclamación en catorce días, se considera aceptada.",
  "Plazo.",
  true,
);
b.mc(
  "pl-es-c1-u5b-culture-first",
  "culture",
  "Texto: ¿qué puede pedir primero el consumidor?",
  "Primero.",
  [
    "La reparación o el cambio del producto.",
    "Solo la devolución del dinero.",
    "Una indemnización.",
  ],
);
b.mc(
  "pl-es-c1-u5b-culture-help",
  "culture",
  "Texto: ¿quién ayuda gratis si la tienda rechaza la reclamación?",
  "Rzecznik.",
  ["El defensor municipal o comarcal del consumidor.", "La policía.", "El banco."],
);
// EXPRESAR
b.write(
  "pl-es-c1-u5b-write-email",
  "express",
  "Escribe en polaco un correo a una tienda: el producto que compraste no funciona. Describe el problema, elige la solución y pon condiciones. Usa na wszelki wypadek, byleby, zakładając, że y w takim przypadku.",
  "Comprueba: złożyć reklamację, byleby + pasado, zakładając, że + indicativo, w takim przypadku, registro formal (Szanowni Państwo, Z poważaniem).",
  "Szanowni Państwo, chciałabym złożyć reklamację ekspresu do kawy kupionego w Państwa sklepie internetowym 3 marca. Urządzenie przestało podgrzewać wodę. Na wszelki wypadek załączam zdjęcia i potwierdzenie płatności. Wolę wymianę na nowy egzemplarz, byleby nie trwała dłużej niż tydzień. Zakładając, że to wada fabryczna, proszę o odbiór kurierem. W takim przypadku przygotuję urządzenie w oryginalnym opakowaniu. Z poważaniem, Lucía García.",
  ["cuatro expresiones", "registro formal", "petición clara"],
  50,
  120,
  9,
);
b.write(
  "pl-es-c1-u5b-write-chat",
  "express",
  "Cuéntale a una amiga en un mensaje qué te pasó en la tienda cuando reclamaste algo. Usa w razie czego, w takim razie, dopóki nie y byle.",
  "Comprueba: w razie czego, w takim razie, dopóki nie + perfectivo, byle(by), tono coloquial.",
  "Kasia, byłam dziś z tym laptopem w sklepie. Pani była bardzo miła, dała mi zastępczy, ale dopóki nie sprawdzą usterki, nie wiem, czy dostanę nowy. Powiedziałam, że w takim razie poczekam, byle nie za długo. W razie czego zadzwonię do ciebie, bo ty znasz się na prawach konsumenta!",
  ["cuatro expresiones", "tono coloquial", "coherencia"],
  35,
  90,
  9,
);
planImages([
  {
    asset: "c1-u5-complaint-pl.webp",
    prompt:
      "A customer service counter in a large electronics store in Warsaw: a young dark-haired Spanish woman hands a laptop and a printed receipt across the counter to a friendly Polish woman employee in her forties with a ponytail and a store uniform, who is filling in a form, a shelf with repaired devices in plastic bags behind her, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 5B", b.save(), "unit 5 total", renumber(5, PL));
