// Spanish for Polish speakers — A2 unit 9B (¿Cómo será el futuro?: predictions, certainty) exercises.
//   node infrastructure/content-authoring/a2-unit-9b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u9-san-juan.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(9, "es-a2-unit-9-future", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u9b-listen-paper",
  "perceive",
  "Dialog: co trzeba napisać na kartce?",
  "Cómo será tu vida dentro de diez años.",
  ["Jakie będzie twoje życie za dziesięć lat.", "Co robiłeś w tym roku.", "Czego się boisz."],
);
b.mc(
  "es-a2-u9b-listen-piotr",
  "perceive",
  "Dialog: co przepowiada sobie Piotr?",
  "Dentro de diez años tendré mi propio restaurante.",
  ["Własną restaurację.", "Pracę w hotelu w Madrycie.", "Dom w Polsce."],
);
b.tf(
  "es-a2-u9b-listen-sure",
  "perceive",
  "Dialog: Piotr nie jest pewien swojej przepowiedni.",
  "Lo tengo clarísimo… Seguro.",
  false,
);
b.mc(
  "es-a2-u9b-listen-menu",
  "perceive",
  "Dialog: co Piotr wpisze do karty?",
  "Y pondré pierogi en la carta, claro.",
  ["Pierogi.", "Tortillę.", "Paellę."],
);
b.mc(
  "es-a2-u9b-listen-marta",
  "perceive",
  "Dialog: gdzie prawdopodobnie zamieszka Marta?",
  "Probablemente en Londres… o a lo mejor en Varsovia.",
  ["W Londynie.", "W Walencji.", "W Madrycie."],
);
b.mc(
  "es-a2-u9b-listen-ola",
  "perceive",
  "Dialog: czego Ola NIE napisała na kartce?",
  "Que hablaré español sin acento, que trabajaré con idiomas y que viviré cerca del mar.",
  ["Że wróci do Polski.", "Że będzie mówić bez akcentu.", "Że będzie mieszkać blisko morza."],
);
b.tf(
  "es-a2-u9b-listen-know",
  "perceive",
  "Dialog: Ola już wie, czy zostanie w Hiszpanii.",
  "Quizás aquí, quizás allí. Eso no lo sabré hasta dentro de unos años.",
  false,
);
b.mc(
  "es-a2-u9b-listen-waves",
  "perceive",
  "Dialog: ile fal zamierza przeskoczyć Piotr?",
  "Yo creo que saltaré dos y me iré a dormir.",
  ["Dwie.", "Siedem.", "Ani jednej."],
);
// CONECTAR
b.match(
  "es-a2-u9b-match-life",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo o przyszłości.",
  [
    ["casarse", "wziąć ślub"],
    ["jubilarse", "przejść na emeryturę"],
    ["montar un negocio", "założyć firmę"],
    ["vivir fuera", "mieszkać za granicą"],
    ["cumplirse", "spełnić się"],
  ],
);
b.match(
  "es-a2-u9b-match-certainty",
  "connect",
  "Połącz wyrażenie z jego polskim odpowiednikiem.",
  "Od największej pewności do najmniejszej.",
  [
    ["seguro que", "na pewno"],
    ["creo que", "myślę, że"],
    ["probablemente", "prawdopodobnie"],
    ["a lo mejor", "może"],
  ],
);
b.mc(
  "es-a2-u9b-mc-least-sure",
  "connect",
  "Które wyrażenie oznacza NAJMNIEJSZĄ pewność?",
  "Seguro > creo > probablemente > a lo mejor.",
  ["A lo mejor vivo en Londres.", "Seguro que vivo en Londres.", "Creo que viviré en Londres."],
);
b.mc(
  "es-a2-u9b-mc-hoguera",
  "connect",
  "Co to jest la hoguera?",
  "Od łacińskiego focus — palenisko.",
  ["Ognisko.", "Fala.", "Plaża."],
);
b.ta(
  "es-a2-u9b-ta-word-future",
  "connect",
  "Napisz po hiszpańsku: przyszłość.",
  "Z rodzajnikiem: el…",
  ["el futuro", "futuro"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u9b-gap-predict",
  "structure",
  "Uzupełnij futuro.",
  "Tener → tendré; vivir → vivirás; haber → habrá.",
  "Dentro de diez años ___ (yo, tener) un restaurante, tú ___ (vivir) en Londres y ___ (haber) pierogi en la carta.",
  [["tendré"], ["vivirás"], ["habrá"]],
);
b.gap(
  "es-a2-u9b-gap-irregular",
  "structure",
  "Uzupełnij nieregularne futuro.",
  "Saber → sabr-, poner → pondr-, querer → querr-.",
  "Eso no lo ___ (yo, saber) hasta el año que viene. ___ (yo, poner) pierogi en la carta. ¿Qué ___ (tú, querer) hacer?",
  [["sabré"], ["Pondré"], ["querrás"]],
);
b.mc(
  "es-a2-u9b-mc-saber",
  "structure",
  "Które zdanie jest poprawne?",
  "Saber → sabré (rdzeń sabr-).",
  ["Mañana sabré el resultado.", "Mañana saberé el resultado.", "Mañana sabiré el resultado."],
);
b.mc(
  "es-a2-u9b-mc-querer",
  "structure",
  "„Za rok będziecie chcieli zostać.” Co wybierasz?",
  "Querer → querr- + -éis.",
  [
    "Dentro de un año querréis quedaros.",
    "Dentro de un año queréis quedaros.",
    "Dentro de un año quereréis quedaros.",
  ],
);
b.mc(
  "es-a2-u9b-mc-creo-no",
  "structure",
  "„Nie sądzę, żebym miał samochód.” Jak powiesz to na poziomie A2?",
  "Przesuń przeczenie: creo que no + futuro.",
  ["Creo que no tendré coche.", "No creo que tendré coche.", "Creo no que tendré coche."],
);
b.mc(
  "es-a2-u9b-mc-cuando",
  "structure",
  "„Kiedy będę miał czterdzieści lat, będę mieszkał nad morzem.” Co wybierasz?",
  "Po cuando nie stawiamy futuro: zamiast tego a los… años.",
  [
    "A los cuarenta años viviré cerca del mar.",
    "Cuando tendré cuarenta años, viviré cerca del mar.",
    "Cuando cuarenta años, viviré cerca del mar.",
  ],
);
b.mc(
  "es-a2-u9b-mc-esperar",
  "structure",
  "„Mam nadzieję, że zdam egzamin.” Co wybierasz?",
  "Ten sam podmiot: esperar + bezokolicznik.",
  ["Espero aprobar el examen.", "Espero que aprobaré el examen.", "Espero a aprobar el examen."],
);
b.mc(
  "es-a2-u9b-mc-a-lo-mejor",
  "structure",
  "Które zdanie jest poprawne?",
  "A lo mejor + tryb oznajmujący (teraźniejszy albo futuro).",
  [
    "A lo mejor vivo en Varsovia.",
    "A lo mejor a vivir en Varsovia.",
    "A lo mejor de vivir en Varsovia.",
  ],
);
b.gap(
  "es-a2-u9b-gap-certainty",
  "structure",
  "Uzupełnij: seguro, creo albo a lo mejor.",
  "100% → seguro que; duża pewność → creo que; mała → a lo mejor.",
  "___ que mañana saldrá el sol. ___ que aprobaré, he estudiado mucho. No lo sé, ___ voy a la fiesta.",
  [["Seguro"], ["Creo"], ["a lo mejor"]],
);
b.order(
  "es-a2-u9b-order-predict",
  "structure",
  "Ułóż: Na pewno nauczysz się polskiego.",
  "Seguro que + futuro.",
  ["Seguro que", "aprenderás", "polaco."],
);
b.order(
  "es-a2-u9b-order-hope",
  "structure",
  "Ułóż: Mam nadzieję, że będę mieszkać blisko morza.",
  "Espero + bezokolicznik.",
  ["Espero", "vivir", "cerca", "del mar."],
);
// SONAR
b.mc(
  "es-a2-u9b-sound-querre",
  "sound",
  "Która forma ma mocne, wibrujące rr i akcent na końcu?",
  "Que-RRÉ: futuro od querer.",
  ["querré", "quería", "quiere"],
);
b.tf(
  "es-a2-u9b-sound-tendre",
  "sound",
  "W tendré r po d jest krótkie, wymawiane jednym uderzeniem języka.",
  "Tak: grupa dr ma krótkie r, jak w „drabina”.",
  true,
);
b.mc(
  "es-a2-u9b-sound-tense",
  "sound",
  "Słyszysz: que-RÍ-a, z krótkim r. Jaki to czas?",
  "Akcent na RÍ i krótkie r: imperfecto.",
  ["Imperfecto: chciałem.", "Futuro: będę chciał.", "Teraźniejszy: chcę."],
);
// CULTURA
b.mc(
  "es-a2-u9b-culture-date",
  "culture",
  "Kultura: kiedy jest noc świętojańska?",
  "Najkrótsza noc w roku, w wigilię świętego Jana (24 czerwca).",
  ["Z 23 na 24 czerwca.", "31 grudnia.", "15 sierpnia."],
);
b.mc(
  "es-a2-u9b-culture-paper",
  "culture",
  "Kultura: co według zwyczaju robi się z kartką z życzeniami?",
  "O północy wrzuca się ją do ogniska.",
  ["Wrzuca się ją do ogniska.", "Wrzuca się ją do morza.", "Zakopuje się ją w piasku."],
);
b.tf(
  "es-a2-u9b-culture-alicante",
  "culture",
  "Kultura: w Alicante Hogueras de San Juan to najważniejsze święto miasta.",
  "Tak: wielkie figury pali się w noc 24 czerwca.",
  true,
);
b.mc(
  "es-a2-u9b-reading-car",
  "culture",
  "Lektura: jak Marta będzie się poruszać po mieście?",
  "Creo que no tendrás coche: irás en bici a todas partes.",
  ["Rowerem.", "Samochodem.", "Metrem."],
);
b.tf(
  "es-a2-u9b-reading-worth",
  "culture",
  "Lektura: Marta uważa, że mimo trudności będzie warto.",
  "Habrá cosas difíciles, claro, pero valdrá la pena.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u9b-translate-sure",
  "transform",
  "Napisz po hiszpańsku: Na pewno będziesz mieszkać za granicą.",
  "Seguro que + futuro (vivir → vivirás).",
  [
    "Seguro que vivirás fuera.",
    "Seguro que vivirás en el extranjero.",
    "Seguro que vivirás fuera de España.",
  ],
);
b.ta(
  "es-a2-u9b-translate-no",
  "transform",
  "Napisz po hiszpańsku: Chyba nie będę miał dzieci.",
  "Creo que no + futuro.",
  ["Creo que no tendré hijos."],
);
b.ta(
  "es-a2-u9b-translate-age",
  "transform",
  "Napisz po hiszpańsku: W wieku pięćdziesięciu lat przejdę na emeryturę.",
  "A los… años + futuro (bez cuando).",
  ["A los cincuenta años me jubilaré.", "Me jubilaré a los cincuenta años."],
);
b.ta(
  "es-a2-u9b-translate-hope",
  "transform",
  "Napisz po hiszpańsku: Mam nadzieję, że będę mówić po hiszpańsku bez akcentu.",
  "Espero + bezokolicznik.",
  ["Espero hablar español sin acento."],
);
// EXPRESAR
b.write(
  "es-a2-u9b-write-letter",
  "express",
  "Napisz krótki list do siebie za dziesięć lat: gdzie będziesz mieszkać, co będziesz robić, czego na pewno nie będzie, na co masz nadzieję.",
  "Dentro de diez años…, seguro que…, creo que…, a lo mejor…, creo que no…, espero…",
  "Querido yo del futuro: dentro de diez años vivirás en Valencia, creo. Seguro que hablarás español muy bien. A lo mejor tendrás un perro y una casa con jardín. Creo que no trabajarás en una oficina: espero tener mi propia empresa. Habrá problemas, pero valdrá la pena.",
  ["futuro", "stopnie pewności", "creo que no", "esperar + bezokolicznik"],
  35,
  110,
  8,
);
console.log("9B", b.save(), "unit 9 total", renumber(9, A2));

planImages([
  {
    asset: "a2-u9-san-juan.png",
    prompt:
      "Three young friends, two women and a man, sitting on the sand by a small bonfire near the water at dusk, writing wishes on small blank pieces of paper, warm firelight on their faces, relaxed and happy mood, photorealistic colour photograph, no text, no letters, no numbers, no signs, no labels, no logos, the papers are blank",
  },
]);
