// Spanish for Polish speakers — A2 unit 7B (¿Me lo puede cambiar? exchanges and returns) exercises.
//   node infrastructure/content-authoring/a2-unit-7b.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u7-exchange.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(7, "es-a2-unit-7-exchange", 400, A2);
// PERCIBIR
b.mc(
  "es-a2-u7b-listen-why",
  "perceive",
  "Dialog: dlaczego Marta chce wymienić książkę?",
  "Mi hermano me ha regalado el mismo.",
  ["Brat dał jej tę samą książkę.", "Książka jest uszkodzona.", "Nie lubi gotować."],
);
b.mc(
  "es-a2-u7b-listen-novel",
  "perceive",
  "Dialog: na co Marta wymienia książkę?",
  "¿Puedo cambiarlo por esta novela?",
  ["Na powieść.", "Na szalik.", "Na bon."],
);
b.tf(
  "es-a2-u7b-listen-pay",
  "perceive",
  "Dialog: Marta musi dopłacić do powieści.",
  "Cuesta lo mismo, así que no tiene que pagar nada más.",
  false,
);
b.mc(
  "es-a2-u7b-listen-boots",
  "perceive",
  "Dialog: jaki problem mają botki Oli?",
  "Me quedan pequeñas.",
  ["Są za małe.", "Są za duże.", "Mają wadę."],
);
b.mc(
  "es-a2-u7b-listen-size",
  "perceive",
  "Dialog: jaki rozmiar ma Ola i jaki chce?",
  "Son un 38. ¿Las tiene en un 39?",
  ["Ma 38, chce 39.", "Ma 39, chce 40.", "Ma 37, chce 38."],
);
b.tf(
  "es-a2-u7b-listen-brown",
  "perceive",
  "Dialog: Ola bierze botki w kolorze brązowym.",
  "No, gracias, prefiero negras.",
  false,
);
b.mc(
  "es-a2-u7b-listen-vale",
  "perceive",
  "Dialog: co Ola dostaje, bo nie ma paragonu?",
  "Le puedo dar un vale para comprar otra cosa en la tienda.",
  ["Bon na zakupy w sklepie.", "Zwrot pieniędzy.", "Nic."],
);
// CONECTAR
b.match(
  "es-a2-u7b-match-shop",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Devolver = zwrócić; el vale = bon.",
  [
    ["devolver", "zwrócić"],
    ["el vale", "bon"],
    ["las rebajas", "wyprzedaż"],
    ["el probador", "przymierzalnia"],
    ["la garantía", "gwarancja"],
  ],
);
b.match(
  "es-a2-u7b-match-fit",
  "connect",
  "Połącz zdania z tłumaczeniem.",
  "Quedar — jak coś leży.",
  [
    ["Me queda pequeño.", "Jest na mnie za mały."],
    ["Me quedan grandes.", "Są na mnie za duże."],
    ["Te queda genial.", "Świetnie w tym wyglądasz."],
    ["¿Qué número calza?", "Jaki rozmiar butów pan nosi?"],
  ],
);
b.mc(
  "es-a2-u7b-mc-talla",
  "connect",
  "Pytasz o rozmiar butów. Jakiego słowa użyjesz?",
  "Przy butach mówi się número, przy ubraniach — talla.",
  ["número", "talla", "medida"],
);
b.mc(
  "es-a2-u7b-mc-rebajas",
  "connect",
  "Od czego pochodzi słowo rebajas?",
  "Od bajar — obniżać: ceny schodzą w dół.",
  ["Od bajar (obniżać).", "Od baja (niski wzrost).", "Od rebaño (stado)."],
);
b.ta(
  "es-a2-u7b-ta-word-return",
  "connect",
  "Napisz po hiszpańsku (bezokolicznik): zwrócić (coś do sklepu).",
  "Devolver.",
  ["devolver"],
);
// ESTRUCTURAR
b.mc("es-a2-u7b-mc-otro", "structure", "Które zdanie jest poprawne?", "Otro bez un.", [
  "Quiero otro libro.",
  "Quiero un otro libro.",
  "Quiero uno otro libro.",
]);
b.gap(
  "es-a2-u7b-gap-otro",
  "structure",
  "Uzupełnij otro, otra, otros albo otras.",
  "Otro zgadza się z rzeczownikiem; bez un.",
  "¿Quiere probarse ___ número? ¿Lo tiene en ___ talla? Me compro ___ botas y ___ zapatos.",
  [["otro"], ["otra"], ["otras"], ["otros"]],
);
b.gap(
  "es-a2-u7b-gap-mismo",
  "structure",
  "Uzupełnij el mismo, la misma albo lo mismo.",
  "El mismo libro, la misma bufanda; lo mismo = to samo, tyle samo.",
  "Mi hermano me ha regalado ___ ___ libro. Cuesta ___ ___, no tiene que pagar más.",
  [["el"], ["mismo"], ["lo"], ["mismo"]],
);
b.mc(
  "es-a2-u7b-mc-por",
  "structure",
  "„Wymienię książkę na powieść.” Co wybierasz?",
  "Cambiar algo por algo.",
  [
    "Cambio el libro por una novela.",
    "Cambio el libro en una novela.",
    "Cambio el libro a una novela.",
  ],
);
b.gap(
  "es-a2-u7b-gap-quedar",
  "structure",
  "Uzupełnij quedar (queda / quedan) i przymiotnik.",
  "Czasownik i przymiotnik zgadzają się z ubraniem.",
  "Las botas me ___ ___ (mały). El abrigo me ___ ___ (duży).",
  [["quedan"], ["pequeñas"], ["queda"], ["grande"]],
);
b.mc(
  "es-a2-u7b-mc-quedar",
  "structure",
  "„Ta spódnica świetnie na tobie leży.” Co wybierasz?",
  "Quedar jak gustar: la falda te queda…",
  ["La falda te queda genial.", "Tú quedas genial la falda.", "La falda te quedas genial."],
);
b.gap(
  "es-a2-u7b-gap-attached",
  "structure",
  "Przepisz z zaimkiem doklejonym do bezokolicznika.",
  "Me lo puede cambiar = puede cambiármelo; las quiere probar = quiere probarlas.",
  "¿Me lo puede cambiar? = ¿Puede ___? ¿Las quiere probar? = ¿Quiere ___?",
  [["cambiármelo"], ["probarlas"]],
);
b.mc(
  "es-a2-u7b-mc-position",
  "structure",
  "Które zdanie jest NIEpoprawne?",
  "Zaimek przed odmienionym czasownikiem albo doklejony do bezokolicznika — nie pomiędzy.",
  [
    "No puedo le devolver el dinero.",
    "No le puedo devolver el dinero.",
    "No puedo devolverle el dinero.",
  ],
);
b.order(
  "es-a2-u7b-order-change",
  "structure",
  "Ułóż: Może mi to pan wymienić na coś innego?",
  "¿Me lo puede cambiar + por otro?",
  ["¿Me lo", "puede", "cambiar", "por otro?"],
);
b.order(
  "es-a2-u7b-order-fit",
  "structure",
  "Ułóż: Te spodnie są na mnie za duże.",
  "Los pantalones + me quedan + grandes.",
  ["Los pantalones", "me quedan", "grandes."],
);
// SONAR
b.mc(
  "es-a2-u7b-sound-sinalefa",
  "sound",
  "Jak brzmi la otra?",
  "Samogłoski łączą się w jedną sylabę: [laótra].",
  ["[laótra] — płynnie.", "[la-jótra] z „j”.", "[la | ótra] z pauzą."],
);
b.tf(
  "es-a2-u7b-sound-same",
  "sound",
  "W tengo otro dwa o zlewają się w jedno dłuższe.",
  "Tak: [téngotro].",
  true,
);
b.mc(
  "es-a2-u7b-sound-ha",
  "sound",
  "Jak brzmi me lo ha dado?",
  "H jest nieme, samogłoski się łączą: [meloadádo].",
  ["[meloadádo]", "[me lo ha dado] z wyraźnym h", "[melojadado]"],
);
// CULTURA
b.tf(
  "es-a2-u7b-culture-law",
  "culture",
  "Kultura: w Hiszpanii każdy sklep stacjonarny musi przyjąć zwrot rzeczy bez wad.",
  "Nie: prawo tego nie wymaga, ale wiele sklepów pozwala na zwrot w ciągu 15–30 dni.",
  false,
);
b.mc(
  "es-a2-u7b-culture-online",
  "culture",
  "Kultura: ile dni masz na odstąpienie od zakupu przez internet w UE?",
  "Czternaście dni.",
  ["14 dni.", "3 dni.", "60 dni."],
);
b.mc(
  "es-a2-u7b-culture-hoja",
  "culture",
  "Kultura: co musi mieć każdy sklep w Hiszpanii?",
  "Urzędowe formularze reklamacji: hojas de reclamaciones.",
  ["Formularze reklamacji.", "Przymierzalnię.", "Bankomat."],
);
b.mc(
  "es-a2-u7b-reading-date",
  "culture",
  "Lectura: kiedy tradycyjnie zaczynają się zimowe wyprzedaże w Hiszpanii?",
  "Las rebajas de invierno empiezan tradicionalmente el 7 de enero.",
  ["7 stycznia.", "1 grudnia.", "1 lutego."],
);
b.tf(
  "es-a2-u7b-reading-tique",
  "culture",
  "Lectura: na tique de regalo jest data, ale nie ma ceny.",
  "Tiene la fecha, pero no el precio.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u7b-translate-change",
  "transform",
  "Napisz po hiszpańsku (do ekspedienta): Może mi pan to wymienić na coś innego?",
  "¿Me lo puede cambiar por otro?",
  [
    "¿Me lo puede cambiar por otro?",
    "¿Puede cambiármelo por otro?",
    "¿Me lo puede cambiar por otra cosa?",
  ],
);
b.ta(
  "es-a2-u7b-translate-return",
  "transform",
  "Napisz po hiszpańsku (grzecznie): Chciałbym zwrócić tę kurtkę.",
  "Quería devolver esta chaqueta.",
  ["Quería devolver esta chaqueta.", "Quería devolver esta cazadora."],
);
b.ta(
  "es-a2-u7b-translate-small",
  "transform",
  "Napisz po hiszpańsku: Te buty są na mnie za małe.",
  "Estos zapatos me quedan pequeños.",
  ["Estos zapatos me quedan pequeños.", "Los zapatos me quedan pequeños."],
);
b.ta(
  "es-a2-u7b-translate-another",
  "transform",
  "Napisz po hiszpańsku: Ma pan to w innym kolorze?",
  "¿Lo tiene en otro color?",
  ["¿Lo tiene en otro color?", "¿Lo tienen en otro color?"],
);
b.ta(
  "es-a2-u7b-translate-same",
  "transform",
  "Napisz po hiszpańsku: Kosztuje tyle samo.",
  "Cuesta lo mismo.",
  ["Cuesta lo mismo."],
);
// EXPRESAR
b.write(
  "es-a2-u7b-write-dialogue",
  "express",
  "Napisz dialog w sklepie: zwracasz albo wymieniasz rzecz, która źle leży lub ma wadę. Użyj otro, quedar i co najmniej dwóch zaimków.",
  "Sprawdź: Quería devolver / cambiar…, me queda(n)…, ¿Lo / la tiene en otra talla?, ¿Me lo puede cambiar por…?, el tique / el vale.",
  "—Buenos días. Quería cambiar esta camisa. Me la regalaron, pero me queda grande. —¿Tiene el tique de regalo? —Sí, aquí lo tengo. —¿Qué talla quiere? —Una M. ¿La tiene en otro color? —Sí, en azul y en blanco. —Pues me la cambia por una azul, por favor. —Claro, cuesta lo mismo.",
  ["otro bez un", "quedar", "dwa zaimki", "paragon / bon"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u7b-write-complaint",
  "express",
  "Kupiłeś przez internet słuchawki, które nie działają. Napisz krótki mail do sklepu: co kupiłeś, kiedy, jaki jest problem i czego chcesz (wymiany albo zwrotu pieniędzy).",
  "Estimados señores: El día… compré…, no funciona(n)…, quería devolverlos / cambiarlos por otros…, Un saludo.",
  "Estimados señores: El 3 de diciembre compré unos auriculares en su tienda online. Desde el primer día el auricular izquierdo no funciona. Quería cambiarlos por otros iguales o, si no es posible, que me devuelvan el dinero. Les envío adjunta la factura. Un saludo, Tomasz Lis.",
  ["co i kiedy", "problem", "wymiana albo zwrot", "formalny mail"],
  30,
  100,
  8,
);
console.log("7B", b.save(), "unit 7 total", renumber(7, A2));

planImages([
  {
    asset: "a2-u7-exchange.png",
    prompt:
      "Two young women at the counter of a bright clothes and book shop return a shoebox and a book, a friendly shop assistant smiles while checking a receipt, shelves with clothes and books in the background, photorealistic colour photograph, natural light, no text, no letters, no numbers, no signs, no labels, no logos, blank receipt",
  },
]);
