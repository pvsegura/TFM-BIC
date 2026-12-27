// Spanish for Polish speakers — B1 unit 12A (final task: un reportaje sobre tu ciudad; integrates B1: passive with ser,
// reported speech, recomendar que + subjunctive, lo que / donde, desde hace / seguir, connectors) exercises.
//   node infrastructure/content-authoring/b1-unit-12a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u12-krakow.webp arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(12, "es-b1-unit-12-report", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u12a-listen-task",
  "perceive",
  "Dialog: czego chce pani Moreno?",
  "Que no sea una guía aburrida.",
  [
    "Reportażu o Krakowie, który zachęci do wyjazdu.",
    "Nudnego przewodnika z listą zabytków.",
    "Tłumaczenia strony na polski.",
  ],
);
b.mc(
  "es-b1-u12a-listen-start",
  "perceive",
  "Dialog: od czego Ola zaczęłaby reportaż?",
  "Por la plaza del Mercado.",
  ["Od Rynku Głównego.", "Od Wawelu.", "Od Kazimierza."],
);
b.mc(
  "es-b1-u12a-listen-hejnal",
  "perceive",
  "Dialog: dlaczego hejnał urywa się w połowie?",
  "Cuenta la leyenda que…",
  [
    "Według legendy trębacza trafiła strzała.",
    "Bo trębacz jest zmęczony.",
    "Bo tak zdecydował ratusz w XX wieku.",
  ],
);
b.mc(
  "es-b1-u12a-listen-three-days",
  "perceive",
  "Dialog: co Ola poleca komuś, kto jedzie na trzy dni?",
  "Le recomiendo que suba…",
  ["Rano Wawel, po południu Kazimierz.", "Cały dzień w muzeach.", "Wycieczkę w Tatry."],
);
b.tf(
  "es-b1-u12a-listen-obwarzanek",
  "perceive",
  "Dialog: obwarzanek sprzedaje się tylko w jednej piekarni na Rynku.",
  "Se vende en carritos por toda la ciudad.",
  false,
);
b.mc(
  "es-b1-u12a-listen-photos",
  "perceive",
  "Dialog: skąd Ola weźmie zdjęcia?",
  "Las hago yo misma.",
  ["Zrobi je sama w Krakowie w weekend.", "Znajdzie je w internecie.", "Dostanie je od babci."],
);
// CONECTAR
b.match(
  "es-b1-u12a-match-report",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "Słownictwo reportażu.",
  [
    ["la entradilla", "lead, wstęp"],
    ["el casco antiguo", "stare miasto"],
    ["la lonja", "hala targowa"],
    ["el ambiente", "atmosfera"],
  ],
);
b.mc(
  "es-b1-u12a-merece",
  "connect",
  "Co znaczy Merece la pena subir a la torre?",
  "Merecer la pena.",
  ["Warto wejść na wieżę.", "Szkoda wchodzić na wieżę.", "Na wieżę nie wolno wchodzić."],
);
b.mc(
  "es-b1-u12a-imprescindible",
  "connect",
  "„Obowiązkowy punkt programu.” Co wybierasz?",
  "Coś, czego nie wolno pominąć.",
  ["una visita imprescindible", "una visita prescindible", "una visita impresionista"],
);
b.match(
  "es-b1-u12a-match-cities",
  "connect",
  "Połącz hiszpańską nazwę z polską.",
  "Polskie miasta po hiszpańsku.",
  [
    ["Cracovia", "Kraków"],
    ["Varsovia", "Warszawa"],
    ["el Vístula", "Wisła"],
    ["los Cárpatos", "Karpaty"],
  ],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u12a-gap-passive",
  "structure",
  "Uzupełnij stronę bierną z ser w indefinido: reconstruir (la lonja), construir (los puentes).",
  "Imiesłów zgadza się z podmiotem.",
  "La lonja ___ ___ en el siglo XVI. Los puentes ___ ___ en el siglo XIX.",
  [["fue"], ["reconstruida"], ["fueron"], ["construidos"]],
);
b.mc(
  "es-b1-u12a-reported",
  "structure",
  "Babcia powiedziała: „Es el desayuno de los estudiantes”. Jak to opowiadasz?",
  "Me contó que + imperfecto.",
  [
    "Mi abuela me contó que era el desayuno de los estudiantes.",
    "Mi abuela me contó que sea el desayuno de los estudiantes.",
    "Mi abuela me contó si era el desayuno de los estudiantes.",
  ],
);
b.mc(
  "es-b1-u12a-recommend",
  "structure",
  "„Polecam wam, żebyście pojechali we wrześniu.” Co wybierasz?",
  "Recomendar que + subjuntivo.",
  [
    "Os recomiendo que vayáis en septiembre.",
    "Os recomiendo que vais en septiembre.",
    "Os recomiendo que iréis en septiembre.",
  ],
);
b.gap(
  "es-b1-u12a-gap-subj",
  "structure",
  "Uzupełnij subjuntivo (vosotros): probar, cruzar, perder.",
  "Rady i zakazy w reportażu.",
  "Os recomiendo que ___ una zapiekanka y que ___ el río. No os ___ el mercado de Navidad.",
  [["probéis"], ["crucéis"], ["perdáis"]],
);
b.mc(
  "es-b1-u12a-lo-que",
  "structure",
  "„To, co najbardziej mi się podoba, to atmosfera.” Co wybierasz?",
  "Lo que más me gusta es…",
  [
    "Lo que más me gusta es el ambiente.",
    "Que más me gusta es el ambiente.",
    "El que más me gusta son el ambiente.",
  ],
);
b.mc(
  "es-b1-u12a-donde",
  "structure",
  "„Dzielnica, w której się urodziłam.” Co wybierasz?",
  "Miejsce: donde.",
  ["El barrio donde nací.", "El barrio quien nací.", "El barrio lo que nací."],
);
b.gap(
  "es-b1-u12a-gap-time",
  "structure",
  "Uzupełnij: desde hace, sigue, vuelvo.",
  "Jednostka 10.",
  "Vivo en Madrid ___ dos años, pero Cracovia ___ siendo mi casa. Este fin de semana ___ a Cracovia.",
  [["desde hace"], ["sigue"], ["vuelvo"]],
);
b.mc(
  "es-b1-u12a-superlative",
  "structure",
  "„Jeden z największych placów w Europie.” Co wybierasz?",
  "Una de las + más + przymiotnik.",
  [
    "Una de las plazas más grandes de Europa.",
    "Una de las más plazas grandes de Europa.",
    "Una plaza la más grande en Europa de las.",
  ],
);
b.mc(
  "es-b1-u12a-connector",
  "structure",
  "„W grudniu jest zimno, ___ jarmark świąteczny jest wart zachodu.” Co pasuje?",
  "Kontrast.",
  ["pero", "por eso", "además"],
);
b.tf(
  "es-b1-u12a-vosotros",
  "structure",
  "Hiszpańskie reportaże podróżnicze często zwracają się do czytelnika na vosotros: os recomiendo, probad.",
  "Bezpośredni, przyjazny styl.",
  true,
);
b.tf(
  "es-b1-u12a-infinitive",
  "structure",
  "Os recomiendo ir en mayo jest poprawne, mimo że nie ma que i subjuntivo.",
  "Recomendar + bezokolicznik.",
  true,
);
b.order(
  "es-b1-u12a-order-legend",
  "structure",
  "Ułóż: Legenda mówi, że trębacz został trafiony strzałą.",
  "Cuenta la leyenda que + pasiva.",
  ["Cuenta la leyenda", "que el trompetista", "fue alcanzado", "por una flecha."],
);
b.order(
  "es-b1-u12a-order-recommend",
  "structure",
  "Ułóż: Polecam wam, żebyście usiedli w kawiarni.",
  "Os recomiendo que + subjuntivo.",
  ["Os recomiendo", "que os sentéis", "en un", "café."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u12a-to-passive",
  "transform",
  "Zamień na stronę bierną: Los habitantes reconstruyeron la iglesia en 1950.",
  "La iglesia fue… por…",
  [
    "La iglesia fue reconstruida por los habitantes en 1950.",
    "La iglesia fue reconstruida en 1950 por los habitantes.",
  ],
);
b.ta(
  "es-b1-u12a-to-reported",
  "transform",
  "Przekaż słowa przewodnika, zaczynając od El guía me dijo que: „La melodía se toca cada hora”.",
  "Presente → imperfecto.",
  ["El guía me dijo que la melodía se tocaba cada hora."],
);
b.ta(
  "es-b1-u12a-to-recommend",
  "transform",
  "Zamień radę na zdanie z Os recomiendo que: Id a Kazimierz por la tarde.",
  "Subjuntivo: vayáis.",
  ["Os recomiendo que vayáis a Kazimierz por la tarde."],
);
b.ta(
  "es-b1-u12a-to-lo-que",
  "transform",
  "Podkreśl z lo que: Me encantan los cafés del barrio judío.",
  "Lo que más me encanta son…",
  [
    "Lo que más me encanta son los cafés del barrio judío.",
    "Lo que me encanta son los cafés del barrio judío.",
  ],
);
b.ta(
  "es-b1-u12a-translate-worth",
  "transform",
  "Powiedz po hiszpańsku: Warto zobaczyć stare miasto.",
  "Merece la pena + bezokolicznik.",
  ["Merece la pena ver el casco antiguo.", "Vale la pena ver el casco antiguo."],
);
b.ta(
  "es-b1-u12a-translate-dont-leave",
  "transform",
  "Powiedz czytelnikom (vosotros): Nie wyjeżdżajcie bez spróbowania obwarzanka.",
  "No os vayáis sin + bezokolicznik.",
  ["No os vayáis sin probar un obwarzanek.", "No os vayáis sin probar el obwarzanek."],
);
// SONAR
b.mc(
  "es-b1-u12a-sound-cracovia",
  "sound",
  "Jak brzmi Cracovia?",
  "V jak b, akcent na przedostatniej sylabie.",
  ["[kra-KO-bia]", "[kra-ko-WI-a]", "[KRA-ko-via]"],
);
b.mc(
  "es-b1-u12a-sound-varsovia",
  "sound",
  "Na którą sylabę pada akcent w Varsovia?",
  "-ia to jedna sylaba.",
  ["bar-SO-bia", "BAR-so-bia", "bar-so-BI-a"],
);
b.tf(
  "es-b1-u12a-sound-vistula",
  "sound",
  "Vístula ma akcent na pierwszej sylabie i dlatego pisze się z tildą.",
  "Esdrújula.",
  true,
);
// CULTURA
b.mc(
  "es-b1-u12a-culture-lonja",
  "culture",
  "Tekst: co sprzedaje się dziś na parterze Sukiennic?",
  "En la planta baja se venden…",
  ["Pamiątki, bursztyn i ceramikę.", "Ryby i mięso.", "Bilety na tramwaj."],
);
b.mc(
  "es-b1-u12a-culture-when",
  "culture",
  "Tekst: kiedy według Oli najlepiej jechać do Krakowa?",
  "Buen tiempo y no tanta gente.",
  ["W maju i we wrześniu.", "W lipcu i sierpniu.", "Tylko w grudniu."],
);
b.tf(
  "es-b1-u12a-culture-igp",
  "culture",
  "Obwarzanek krakowski ma unijne chronione oznaczenie geograficzne.",
  "Od 2010 roku.",
  true,
);
// EXPRESAR
b.write(
  "es-b1-u12a-write-report",
  "express",
  "Zadanie końcowe: napisz reportaż o swoim mieście dla hiszpańskich czytelników (tytuł, wstęp, trzy akapity).",
  "Sprawdź: pasywa z ser w historii, mowa zależna, lo que / donde, os recomiendo que + subjuntivo, spójniki.",
  "GDAŃSK: LA CIUDAD DONDE EMPEZÓ TODO. Una ciudad de mar, de ámbar y de historia. Gdańsk fue destruido casi por completo en 1945, pero el centro fue reconstruido después de la guerra con mucho cuidado. Mi abuelo me contó que de niño ayudaba a limpiar los ladrillos. Lo que más me gusta es la calle Larga, donde las casas de colores parecen de cuento. Sin embargo, la ciudad no es solo un museo: en los antiguos astilleros hay hoy bares y conciertos. Os recomiendo que vayáis en verano y que no os perdáis la playa de Jelitkowo. Merece la pena.",
  ["titular + entradilla", "pasiva con ser", "me contó que", "os recomiendo que"],
  80,
  180,
  12,
);
b.write(
  "es-b1-u12a-write-email",
  "express",
  "Napisz e-mail do szefa/szefowej, w którym wysyłasz reportaż i opowiadasz, jak nad nim pracowałeś(-aś).",
  "Sprawdź: registro formal, acabo de, llevo… + gerundio, me dijeron que, en cuanto + subjuntivo.",
  "Estimada señora Moreno: Le envío el reportaje sobre Cracovia que me pidió. Acabo de terminarlo: llevo dos semanas trabajando en él. El fin de semana estuve en Cracovia e hice las fotos yo misma. Hablé con un guía, que me dijo que el hejnał se toca desde hace siglos, y con mi abuela, que me contó varias historias de la plaza. En cuanto tenga su opinión, haré los cambios necesarios. Un saludo cordial, Aleksandra Nowak",
  ["Estimada…:", "acabo de / llevo + gerundio", "me dijo que", "en cuanto + subjuntivo"],
  50,
  120,
  9,
);
console.log("B1 12A", b.save(), "unit 12 total", renumber(12, B1));

planImages([
  {
    asset: "b1-u12-krakow.webp",
    prompt:
      "A young woman with long brown hair photographing the main market square of Krakow with a camera at golden hour, the Renaissance Cloth Hall and the two towers of St Mary's Basilica in the background, a young man beside her eating a ring-shaped bread from a street cart, pigeons and passers-by, warm light, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
