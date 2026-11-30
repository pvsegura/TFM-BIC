// Spanish for Polish speakers — A2 unit 8A (¿Dónde se vive mejor? comparatives) exercises.
//   node infrastructure/content-authoring/a2-unit-8a.mjs
// Images are supplied by the owner (no paid API); both courses share a2-u8-compare.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(8, "es-a2-unit-8-compare", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u8a-listen-offer",
  "perceive",
  "Dialog: dlaczego Piotr prosi Olę o radę?",
  "Me han ofrecido un trabajo en un hotel de Madrid.",
  [
    "Dostał propozycję pracy w Madrycie.",
    "Szuka mieszkania w Walencji.",
    "Chce wrócić do Krakowa.",
  ],
);
b.mc(
  "es-a2-u8a-listen-size",
  "perceive",
  "Dialog: ilu mieszkańców ma Madryt według Oli?",
  "Tiene más de tres millones de habitantes.",
  ["Ponad trzy miliony.", "Około miliona.", "Mniej niż milion."],
);
b.mc(
  "es-a2-u8a-listen-cousin",
  "perceive",
  "Dialog: ile płaci kuzynka Oli za mieszkanie w Madrycie?",
  "Mi prima paga el doble que yo por un piso más pequeño.",
  ["Dwa razy więcej niż Ola, za mniejsze mieszkanie.", "Tyle samo co Ola.", "Połowę tego, co Ola."],
);
b.tf(
  "es-a2-u8a-listen-salary",
  "perceive",
  "Dialog: Piotr uważa, że w Madrycie pensja jest lepsza.",
  "Bueno, el sueldo también es mejor que aquí.",
  true,
);
b.mc(
  "es-a2-u8a-listen-climate",
  "perceive",
  "Dialog: jaki jest klimat w Madrycie według Oli?",
  "En verano hace más calor y en invierno hace más frío.",
  ["Latem goręcej, zimą zimniej.", "Łagodniejszy niż w Walencji.", "Taki sam jak w Walencji."],
);
b.mc(
  "es-a2-u8a-listen-beach",
  "perceive",
  "Dialog: jak daleko jest plaża w Walencji?",
  "Aquí tienes la playa a veinte minutos en bici.",
  ["Dwadzieścia minut rowerem.", "Godzinę metrem.", "Pięć minut pieszo."],
);
b.tf(
  "es-a2-u8a-listen-people",
  "perceive",
  "Dialog: według Oli ludzie w Walencji są sympatyczniejsi niż w Madrycie.",
  "La gente es igual de simpática en las dos ciudades.",
  false,
);
// CONECTAR
b.match(
  "es-a2-u8a-match-city",
  "connect",
  "Połącz przymiotniki z ich przeciwieństwami.",
  "Pary przymiotników do opisu miasta.",
  [
    ["caro", "barato"],
    ["tranquilo", "ruidoso"],
    ["seguro", "peligroso"],
    ["limpio", "sucio"],
    ["moderno", "antiguo"],
  ],
);
b.match(
  "es-a2-u8a-match-amounts",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Ilości w porównaniach.",
  [
    ["el doble", "dwa razy więcej"],
    ["la mitad", "połowa"],
    ["mucho más", "dużo więcej"],
    ["un poco más", "trochę więcej"],
  ],
);
b.mc(
  "es-a2-u8a-mc-alquiler",
  "connect",
  "Co to jest el alquiler?",
  "Czynsz za wynajem mieszkania.",
  ["Czynsz za wynajem.", "Kupno mieszkania.", "Opłata za prąd."],
);
b.mc(
  "es-a2-u8a-mc-compartir",
  "connect",
  "Co znaczy compartir piso?",
  "Mieszkać z innymi osobami we wspólnym mieszkaniu.",
  ["Dzielić mieszkanie z innymi.", "Kupić mieszkanie na spółkę.", "Sprzedać mieszkanie."],
);
b.ta(
  "es-a2-u8a-ta-word-inhabitants",
  "connect",
  "Napisz po hiszpańsku: mieszkańcy (miasta).",
  "Los habitantes.",
  ["los habitantes", "habitantes"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u8a-gap-mas-que",
  "structure",
  "Uzupełnij porównania (más / menos… que).",
  "Más + przymiotnik + que; przymiotnik zgadza się z rzeczownikiem.",
  "Madrid es ___ grande ___ Valencia. Los pisos son más ___ (drogi). Valencia es ___ estresante que Madrid.",
  [["más"], ["que"], ["caros"], ["menos"]],
);
b.mc(
  "es-a2-u8a-mc-que",
  "structure",
  "„Madryt jest większy od Walencji.” Co wybierasz?",
  "W porównaniu zawsze que.",
  [
    "Madrid es más grande que Valencia.",
    "Madrid es más grande de Valencia.",
    "Madrid es más grande como Valencia.",
  ],
);
b.gap(
  "es-a2-u8a-gap-irregular",
  "structure",
  "Uzupełnij mejor, peor, mayor albo menor.",
  "Bueno → mejor; malo → peor; wiek: mayor, menor.",
  "El sueldo es ___ (lepszy). El clima es ___ (gorszy). Mi hermana tiene 30 años y yo 25: ella es ___ que yo y yo soy ___ que ella.",
  [["mejor"], ["peor"], ["mayor"], ["menor"]],
);
b.mc("es-a2-u8a-mc-mejor", "structure", "Które zdanie jest poprawne?", "Bueno → mejor, bez más.", [
  "Este restaurante es mejor que el otro.",
  "Este restaurante es más bueno que el otro.",
  "Este restaurante es más mejor que el otro.",
]);
b.gap(
  "es-a2-u8a-gap-tan-tanto",
  "structure",
  "Uzupełnij tan, tanto, tanta, tantos albo tantas.",
  "Tan + przymiotnik; tanto/a/os/as + rzeczownik (zgodny).",
  "Valencia es ___ bonita como Madrid. Aquí hay ___ parques como allí, ___ gente como en Cracovia y ___ playas como en Alicante.",
  [["tan"], ["tantos"], ["tanta"], ["tantas"]],
);
b.mc(
  "es-a2-u8a-mc-como",
  "structure",
  "Które zdanie jest poprawne?",
  "W porównaniu równości: tan… como.",
  ["Es tan caro como Barcelona.", "Es tan caro que Barcelona.", "Es tanto caro como Barcelona."],
);
b.gap(
  "es-a2-u8a-gap-de",
  "structure",
  "Uzupełnij de albo que.",
  "Przed liczbą → de; porównanie dwóch rzeczy → que.",
  "Madrid tiene más ___ tres millones de habitantes y es más grande ___ Valencia. Tardo menos ___ una hora.",
  [["de"], ["que"], ["de"]],
);
b.mc(
  "es-a2-u8a-mc-doble",
  "structure",
  "„Płaci dwa razy więcej niż ja.” Co wybierasz?",
  "El doble que.",
  ["Paga el doble que yo.", "Paga dos veces más de mí.", "Paga el doble de yo."],
);
b.order(
  "es-a2-u8a-order-compare",
  "structure",
  "Ułóż: Walencja jest spokojniejsza niż Madryt.",
  "Valencia es + más tranquila + que Madrid.",
  ["Valencia", "es más", "tranquila", "que Madrid."],
);
b.order(
  "es-a2-u8a-order-equal",
  "structure",
  "Ułóż: Pracuję tyle samo co ty.",
  "Trabajo + tanto + como tú.",
  ["Trabajo", "tanto", "como tú."],
);
// SONAR
b.tf(
  "es-a2-u8a-sound-contrast",
  "sound",
  "W zdaniu Madrid es más grande, pero Valencia es más tranquila mocniej akcentujesz grande i tranquila.",
  "Tak: akcentujesz słowa, które się różnią.",
  true,
);
b.mc(
  "es-a2-u8a-sound-choice",
  "sound",
  "Jaka jest melodia pytania ¿Madrid o Valencia??",
  "Wznosząca na pierwszej opcji, opadająca na drugiej.",
  ["W górę na Madrid, w dół na Valencia.", "W górę na obu.", "Płaska."],
);
b.mc(
  "es-a2-u8a-sound-e",
  "sound",
  "Dlaczego estresante zaczyna się od e?",
  "Żadne hiszpańskie słowo nie zaczyna się od st-, więc dodaje się e: estrés, España.",
  [
    "Bo hiszpańskie słowa nie zaczynają się od st-.",
    "Bo to inne słowo niż stres.",
    "Przez przypadek.",
  ],
);
// CULTURA
b.mc(
  "es-a2-u8a-culture-largest",
  "culture",
  "Kultura: które miasto jest trzecie co do wielkości w Hiszpanii?",
  "Walencja, po Madrycie i Barcelonie.",
  ["Walencja.", "Sewilla.", "Bilbao."],
);
b.tf(
  "es-a2-u8a-culture-pisos",
  "culture",
  "Kultura: w hiszpańskich miastach większość ludzi mieszka w domach jednorodzinnych.",
  "Nie: większość mieszka w mieszkaniach (pisos).",
  false,
);
b.mc(
  "es-a2-u8a-culture-altitude",
  "culture",
  "Kultura: dlaczego zimy w Madrycie są chłodniejsze niż w Walencji?",
  "Madryt leży na płaskowyżu, około 650 m nad morzem, z dala od wybrzeża.",
  ["Bo leży wysoko, z dala od morza.", "Bo leży nad oceanem.", "Bo jest na północy kraju."],
);
b.mc(
  "es-a2-u8a-reading-choice",
  "culture",
  "Lectura: co w końcu wybrała para?",
  "Al final elegimos la casa.",
  ["Dom na przedmieściach.", "Mieszkanie w centrum.", "Mieszkanie dzielone z przyjaciółmi."],
);
b.tf(
  "es-a2-u8a-reading-friends",
  "culture",
  "Lectura: teraz częściej widują przyjaciół.",
  "Pasamos más tiempo en el coche y vemos menos a nuestros amigos.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-a2-u8a-translate-bigger",
  "transform",
  "Napisz po hiszpańsku: Kraków jest mniejszy niż Warszawa.",
  "Cracovia es más pequeña que Varsovia.",
  ["Cracovia es más pequeña que Varsovia.", "Cracovia es menos grande que Varsovia."],
);
b.ta(
  "es-a2-u8a-translate-better",
  "transform",
  "Napisz po hiszpańsku: Tutaj żyje się lepiej.",
  "Aquí se vive mejor.",
  ["Aquí se vive mejor."],
);
b.ta(
  "es-a2-u8a-translate-equal",
  "transform",
  "Napisz po hiszpańsku: Moje mieszkanie jest tak samo duże jak twoje.",
  "Mi piso es tan grande como el tuyo.",
  ["Mi piso es tan grande como el tuyo.", "Mi piso es igual de grande que el tuyo."],
);
b.ta(
  "es-a2-u8a-translate-more-than",
  "transform",
  "Napisz po hiszpańsku: Warszawa ma ponad milion mieszkańców.",
  "Varsovia tiene más de un millón de habitantes.",
  ["Varsovia tiene más de un millón de habitantes."],
);
b.ta(
  "es-a2-u8a-translate-older",
  "transform",
  "Napisz po hiszpańsku: Mój brat jest starszy ode mnie.",
  "Mi hermano es mayor que yo.",
  ["Mi hermano es mayor que yo."],
);
// EXPRESAR
b.write(
  "es-a2-u8a-write-cities",
  "express",
  "Porównaj swoje miasto w Polsce z miastem w Hiszpanii (wielkość, ceny, klimat, życie kulturalne) i powiedz, gdzie wolałbyś mieszkać.",
  "Sprawdź: más / menos… que, mejor / peor, tan… como, tanto(s)… como, más de…, prefiero vivir en… porque…",
  "Poznań es más pequeño que Sevilla, pero es igual de bonito. Sevilla tiene casi setecientos mil habitantes y Poznań tiene más de quinientos mil. En Sevilla hace mucho más calor y el clima es mejor en invierno, pero en verano es peor. Los pisos son un poco más caros en Sevilla. Prefiero vivir en Sevilla porque me gusta el sol.",
  [
    "co najmniej cztery porównania",
    "mejor / peor",
    "tan… como albo tanto… como",
    "decyzja z porque",
  ],
  40,
  120,
  9,
);
b.write(
  "es-a2-u8a-write-advice",
  "express",
  "Przyjaciel waha się między mieszkaniem w centrum a domem na przedmieściach. Napisz mu radę z porównaniami.",
  "El piso del centro es más…, la casa es más…, pero…, no es tan… como…, en tu caso, es mejor…",
  "El piso del centro es más pequeño y más caro, pero está más cerca de tu trabajo. La casa es mucho más grande y tiene jardín, pero no está tan bien comunicada como el piso. Como no tienes coche, creo que para ti es mejor el piso del centro.",
  ["porównania", "tan… como", "rada (es mejor…)"],
  30,
  100,
  8,
);
console.log("8A", b.save(), "unit 8 total", renumber(8, A2));

planImages([
  {
    asset: "a2-u8-compare.png",
    prompt:
      "Two young friends, a woman and a man, talking over coffee at a café terrace in a big Spanish city, the man showing something on his phone, sunny day, elegant buildings in the background, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no signs, no labels, no logos, blank phone screen",
  },
]);
