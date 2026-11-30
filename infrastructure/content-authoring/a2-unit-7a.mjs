// Spanish for Polish speakers — A2 unit 7A (Un regalo para Marta: object pronouns) exercises.
//   node infrastructure/content-authoring/a2-unit-7a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u7-gift.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(7, "es-a2-unit-7-gift", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u7a-listen-why",
  "perceive",
  "Dialog: dlaczego Ola proponuje szalik?",
  "Es preciosa y Marta siempre tiene frío.",
  ["Bo jest śliczny, a Marcie zawsze jest zimno.", "Bo jest tani.", "Bo Marta zgubiła swój."],
);
b.mc(
  "es-a2-u7a-listen-colour",
  "perceive",
  "Dialog: w jakim kolorze kupują szalik?",
  "¿La tienen en azul? — Sí, aquí la tienen.",
  ["W niebieskim.", "W czerwonym.", "W zielonym."],
);
b.mc(
  "es-a2-u7a-listen-price",
  "perceive",
  "Dialog: ile kosztuje szalik?",
  "Cuesta treinta y cinco euros.",
  ["35 euro.", "25 euro.", "53 euro."],
);
b.tf(
  "es-a2-u7a-listen-book",
  "perceive",
  "Dialog: Marta od miesięcy chce książkę kucharską.",
  "Marta lo quiere desde hace meses.",
  true,
);
b.mc(
  "es-a2-u7a-listen-change",
  "perceive",
  "Dialog: w jakim czasie można wymienić prezent?",
  "Con el tique la puede cambiar en un mes.",
  ["W ciągu miesiąca, z paragonem.", "W ciągu tygodnia.", "Nie można wymienić."],
);
b.mc(
  "es-a2-u7a-listen-knew",
  "perceive",
  "Dialog: skąd przyjaciółki wiedziały, czego chce Marta?",
  "Porque nos lo has dicho veinte veces.",
  [
    "Marta powiedziała im to dwadzieścia razy.",
    "Zapytały jej mamę.",
    "Zobaczyły listę w internecie.",
  ],
);
b.tf(
  "es-a2-u7a-listen-brother",
  "perceive",
  "Dialog: Marta zna już brata Javiera.",
  "No, no lo conozco. ¡Encantada!",
  false,
);
// CONECTAR
b.match(
  "es-a2-u7a-match-gifts",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Envolver = zapakować; el tique = paragon.",
  [
    ["envolver", "zapakować"],
    ["el tique", "paragon"],
    ["la bufanda", "szalik"],
    ["la tarjeta regalo", "karta podarunkowa"],
    ["devolver", "zwrócić"],
  ],
);
b.match(
  "es-a2-u7a-match-wishes",
  "connect",
  "Połącz życzenia z tłumaczeniem.",
  "Życzenia i reakcje na prezent.",
  [
    ["¡Feliz cumpleaños!", "Wszystkiego najlepszego!"],
    ["¡Qué detalle!", "Jak miło!"],
    ["No hacía falta.", "Nie trzeba było."],
    ["de parte de…", "od…"],
  ],
);
b.mc(
  "es-a2-u7a-mc-detalle",
  "connect",
  "Koleżanka daje ci mały prezent bez okazji. Jak zareagujesz?",
  "¡Qué detalle! — ktoś pomyślał o szczególe.",
  ["¡Qué detalle!", "¡Qué susto!", "¡Qué pena!"],
);
b.mc(
  "es-a2-u7a-mc-regalar",
  "connect",
  "Co znaczy regalar algo a alguien?",
  "Dać komuś coś jako prezent.",
  ["Dać komuś coś w prezencie.", "Pożyczyć coś komuś.", "Sprzedać coś komuś."],
);
b.ta(
  "es-a2-u7a-ta-word-wrap",
  "connect",
  "Napisz po hiszpańsku (bezokolicznik): zapakować (prezent).",
  "Envolver.",
  ["envolver"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u7a-gap-od",
  "structure",
  "Uzupełnij lo, la, los albo las.",
  "Zaimek zgadza się z hiszpańskim rzeczownikiem: la bufanda, el libro, los zapatos, las flores.",
  "¿La bufanda? ___ compramos. ¿El libro? Marta ___ quiere. ¿Los zapatos? ___ pruebo. ¿Las flores? ___ pongo en agua.",
  [["La"], ["lo"], ["Los"], ["Las"]],
);
b.mc(
  "es-a2-u7a-mc-gender",
  "structure",
  "„Ten szalik? Kupuję go.” Co wybierasz?",
  "La bufanda jest rodzaju żeńskiego → la.",
  ["¿La bufanda? La compro.", "¿La bufanda? Lo compro.", "¿La bufanda? Compro la."],
);
b.gap(
  "es-a2-u7a-gap-oi",
  "structure",
  "Uzupełnij le albo les.",
  "Komu? Jednej osobie → le; kilku → les.",
  "¿Qué ___ regalamos a Marta? Y a mis padres ___ compro flores.",
  [["le"], ["les"]],
);
b.mc(
  "es-a2-u7a-mc-se-lo",
  "structure",
  "Ekspedientka pyta, czy zapakować prezent. Co mówi?",
  "Le + lo → se lo.",
  ["¿Se lo envuelvo?", "¿Le lo envuelvo?", "¿Lo le envuelvo?"],
);
b.gap(
  "es-a2-u7a-gap-double",
  "structure",
  "Uzupełnij dwa zaimki (najpierw „komu”, potem „co”).",
  "Me lo, te la, se lo (le + lo).",
  "—¿Quién te ha regalado la bufanda? —___ ___ ha regalado Ola. —¿Y el libro a Marta? —Sofía ___ ___ ha comprado.",
  [["Me"], ["la"], ["se"], ["lo"]],
);
b.mc(
  "es-a2-u7a-mc-position",
  "structure",
  "Które zdanie jest NIEpoprawne?",
  "Zaimek nie może stać po odmienionym czasowniku: lo voy a comprar / voy a comprarlo.",
  ["Voy lo a comprar.", "Lo voy a comprar.", "Voy a comprarlo."],
);
b.mc(
  "es-a2-u7a-mc-a-personal",
  "structure",
  "Które zdanie jest poprawne?",
  "Osoba jako dopełnienie bliższe → a.",
  ["¿Conoces a mi hermano?", "¿Conoces mi hermano?", "¿Conoces a la película?"],
);
b.gap(
  "es-a2-u7a-gap-a",
  "structure",
  "Wstaw a tam, gdzie trzeba (jeśli nie trzeba, wpisz -).",
  "A przed osobą; przed rzeczą nie.",
  "Los domingos veo ___ mis padres y por la noche veo ___ la tele.",
  [["a"], ["-"]],
);
b.order(
  "es-a2-u7a-order-give",
  "structure",
  "Ułóż: Dajemy jej go w prezencie (szalik).",
  "Se + la + regalamos.",
  ["Se", "la", "regalamos."],
);
b.order(
  "es-a2-u7a-order-infinitive",
  "structure",
  "Ułóż: Może go wymienić w ciągu miesiąca (szalik).",
  "Puede + cambiarla + en un mes.",
  ["Puede", "cambiarla", "en un mes."],
);
// SONAR
b.mc(
  "es-a2-u7a-sound-clitic",
  "sound",
  "Jak brzmi lo compro?",
  "Jak jedno słowo z akcentem na COM: [lokómpro].",
  ["Jak jedno słowo: [lokómpro].", "Z akcentem na LO.", "Z pauzą między lo i compro."],
);
b.mc(
  "es-a2-u7a-sound-comprarlo",
  "sound",
  "Gdzie pada akcent w comprarlo?",
  "Akcent czasownika zostaje: com-PRAR-lo.",
  ["Na PRAR.", "Na LO.", "Na COM."],
);
b.tf(
  "es-a2-u7a-sound-tilde",
  "sound",
  "W envolviéndoselo tilda zachowuje akcent na VIÉN.",
  "Tak: po doklejeniu zaimków akcent musi zostać na swoim miejscu.",
  true,
);
// CULTURA
b.tf(
  "es-a2-u7a-culture-open",
  "culture",
  "Kultura: w Hiszpanii prezent zwykle otwiera się od razu przy osobie, która go dała.",
  "Tak, i głośno się cieszy.",
  true,
);
b.mc(
  "es-a2-u7a-culture-reyes",
  "culture",
  "Kultura: kiedy hiszpańskie dzieci tradycyjnie dostają prezenty?",
  "6 stycznia, w święto Trzech Króli.",
  ["6 stycznia.", "6 grudnia.", "1 listopada."],
);
b.mc(
  "es-a2-u7a-culture-orejas",
  "culture",
  "Kultura: co to jest el tirón de orejas?",
  "Ciągnięcie dziecka za uszy na urodzinach, tyle razy, ile kończy lat.",
  ["Ciągnięcie za uszy na urodzinach.", "Prezent na Trzech Króli.", "Rodzaj ciastka."],
);
b.mc(
  "es-a2-u7a-reading-price",
  "culture",
  "Lectura: jaka jest maksymalna cena prezentu w amigo invisible?",
  "El precio máximo es de veinte euros.",
  ["20 euro.", "50 euro.", "10 euro."],
);
b.mc(
  "es-a2-u7a-reading-gift",
  "culture",
  "Lectura: co autor kupił szefowi?",
  "Le he comprado una taza con un dibujo de su equipo de fútbol.",
  ["Kubek z rysunkiem jego drużyny.", "Szalik.", "Książkę kucharską."],
);
// TRANSFORMAR
b.ta(
  "es-a2-u7a-translate-what",
  "transform",
  "Napisz po hiszpańsku: Co mu podarujemy?",
  "¿Qué le regalamos?",
  ["¿Qué le regalamos?", "¿Qué le vamos a regalar?"],
);
b.ta(
  "es-a2-u7a-translate-buy",
  "transform",
  "Napisz po hiszpańsku: Te kwiaty? Kupuję je.",
  "¿Las flores? Las compro.",
  ["¿Las flores? Las compro.", "¿Estas flores? Las compro."],
);
b.ta(
  "es-a2-u7a-translate-wrap",
  "transform",
  "Napisz po hiszpańsku (do ekspedientki): Zapakuje mi to pani?",
  "¿Me lo envuelve?",
  ["¿Me lo envuelve?", "¿Me lo envuelve, por favor?", "¿Me lo puede envolver?"],
);
b.ta(
  "es-a2-u7a-translate-gave",
  "transform",
  "Napisz po hiszpańsku: Kto ci to dał (podarował)?",
  "¿Quién te lo ha regalado?",
  ["¿Quién te lo regaló?", "¿Quién te lo ha regalado?"],
);
b.ta(
  "es-a2-u7a-translate-know",
  "transform",
  "Napisz po hiszpańsku: Nie znam twojej siostry.",
  "No conozco a tu hermana.",
  ["No conozco a tu hermana."],
);
// EXPRESAR
b.write(
  "es-a2-u7a-write-shop",
  "express",
  "Napisz dialog w sklepie: kupujesz prezent dla przyjaciółki, pytasz o kolor i cenę, decydujesz się i prosisz o zapakowanie. Użyj co najmniej czterech zaimków.",
  "Sprawdź: ¿Lo / la tienen en…?, lo / la compro, ¿Se lo / me lo envuelve?, ¿Le gusta…? / ¿Lo puede cambiar?",
  "—Buenos días. Busco un regalo para mi amiga. ¿Tienen este bolso en negro? —Sí, aquí lo tiene. —¿Cuánto cuesta? —Cuarenta euros. —Vale, lo compro. ¿Me lo envuelve, por favor? —Claro. ¿Se lo pongo con una tarjeta? —Sí, gracias. ¿Y si no le gusta, lo puede cambiar? —Sí, con el tique.",
  ["co najmniej cztery zaimki", "kolor i cena", "zapakowanie"],
  35,
  110,
  8,
);
b.write(
  "es-a2-u7a-write-gift",
  "express",
  "Opisz najlepszy prezent, jaki dostałeś: co to było, kto ci to dał, kiedy i co z tym zrobiłeś.",
  "Mi mejor regalo fue…, me lo / la regaló…, lo / la uso…, ¡me encantó!",
  "Mi mejor regalo fue una bicicleta roja. Me la regalaron mis abuelos cuando cumplí diez años. La usaba todos los días para ir al colegio. Todavía la tengo en el garaje de mis padres y no la quiero vender.",
  ["co to było", "kto ci to dał (zaimki)", "co z tym robisz"],
  25,
  90,
  6,
);
console.log("7A", b.save(), "unit 7 total", renumber(7, A2));

planImages([
  {
    asset: "a2-u7-gift.png",
    prompt:
      "A young woman at a cosy birthday party at home opens a wrapped present with a blue wool scarf inside, her friends around her smiling and clapping, a birthday cake with candles on the table, warm evening light, photorealistic colour photograph, no text, no letters, no numbers, no signs, no labels, no logos",
  },
]);
