// Spanish for Polish speakers — B1 unit 3B (¡No se lo digas! rules, warnings, negative imperative) exercises.
//   node infrastructure/content-authoring/b1-unit-3b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u3-parrot.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(3, "es-b1-unit-3-rules", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u3b-listen-food",
  "perceive",
  "Dialog: czego nie wolno dawać papudze?",
  "No le deis chocolate ni aguacate.",
  ["Czekolady i awokado.", "Chleba i sera.", "Owoców i orzechów."],
);
b.mc(
  "es-b1-u3b-listen-earrings",
  "perceive",
  "Dialog: dlaczego Ola ma nie zakładać kolczyków?",
  "Ten cuidado con los pendientes: le encantan.",
  [
    "Bo Pepe je uwielbia.",
    "Bo można je zgubić na balkonie.",
    "Bo Pepe boi się błyszczących rzeczy.",
  ],
);
b.mc(
  "es-b1-u3b-listen-secrets",
  "perceive",
  "Dialog: która zasada jest najważniejsza?",
  "No contéis secretos delante de él. Lo repite todo.",
  [
    "Nie zdradzać sekretów przy papudze.",
    "Nie stawiać klatki na słońcu.",
    "Nie zostawiać otwartego okna.",
  ],
);
b.mc(
  "es-b1-u3b-listen-antonio",
  "perceive",
  "Dialog: kim jest Antonio?",
  "El presidente de la comunidad.",
  ["Przewodniczącym wspólnoty mieszkańców.", "Listonoszem.", "Mężem Carmen."],
);
b.mc(
  "es-b1-u3b-listen-pot",
  "perceive",
  "Dialog: kto naprawdę stłukł doniczkę?",
  "¡Carmen rompió la maceta!",
  ["Sąsiadka.", "Listonosz.", "Pepe."],
);
b.tf(
  "es-b1-u3b-listen-door",
  "perceive",
  "Dialog: Carmen prosi, żeby wpuścić Antonia, jeśli przyjdzie.",
  "Si viene Antonio, no abráis la puerta.",
  false,
);
// CONECTAR
b.match(
  "es-b1-u3b-match-signs",
  "connect",
  "Połącz znak z miejscem.",
  "Pomyśl, gdzie taki zakaz ma sens.",
  [
    ["No tocar", "muzeum"],
    ["No molestar", "pokój hotelowy"],
    ["Cuidado con el perro", "brama domu"],
    ["Prohibido el paso", "budowa"],
  ],
);
b.match(
  "es-b1-u3b-match-vocab",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "To słowa z mieszkania Carmen.",
  [
    ["el loro", "papuga"],
    ["la jaula", "klatka"],
    ["la maceta", "doniczka"],
    ["los pendientes", "kolczyki"],
    ["la norma", "zasada"],
  ],
);
b.mc(
  "es-b1-u3b-hacer-caso",
  "connect",
  "Ktoś ci dokucza, a przyjaciółka mówi: No le hagas caso. Co radzi?",
  "Hacer caso to zwracać na kogoś uwagę.",
  ["Nie przejmuj się nim.", "Nie rób mu krzywdy.", "Nie wnoś sprawy do sądu."],
);
b.gap(
  "es-b1-u3b-gap-vocab",
  "connect",
  "Uzupełnij: cuidado, caso, prohibido, normas.",
  "Uwaga, posłuch, zakaz i zasady.",
  "Ten ___ con la sopa, está muy caliente. Mi hijo nunca me hace ___. Está ___ aparcar aquí. En este edificio hay tres ___ muy claras.",
  [["cuidado"], ["caso"], ["prohibido"], ["normas"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u3b-gap-tu",
  "structure",
  "Uzupełnij zakaz dla jednej osoby (tú): hablar, comer, abrir, correr.",
  "Po no stoi subjuntivo.",
  "¡No ___ tan alto! No ___ tan deprisa. No ___ la ventana, hace frío. ¡No ___, el suelo está mojado!",
  [["hables"], ["comas"], ["abras"], ["corras"]],
);
b.gap(
  "es-b1-u3b-gap-vosotros",
  "structure",
  "Uzupełnij zakaz dla kilku osób (vosotros): tocar, beber, escribir, llegar.",
  "Końcówki -éis i -áis; uważaj na qu i gu.",
  "No ___ los cuadros. No ___ esa agua. No ___ en la pared. No ___ tarde mañana.",
  [["toquéis"], ["bebáis"], ["escribáis"], ["lleguéis"]],
);
b.gap(
  "es-b1-u3b-gap-irregular",
  "structure",
  "Uzupełnij zakaz (tú): hacer, decir, ir, ser.",
  "To formy subjuntivo z jednostki 2.",
  "No ___ ruido, el niño duerme. No ___ mentiras. No te ___ todavía, es pronto. ¡No ___ tan pesimista!",
  [["hagas"], ["digas"], ["vayas"], ["seas"]],
);
b.mc(
  "es-b1-u3b-dont-do",
  "structure",
  "„Nie rób tego!” (do kolegi) Co wybierasz?",
  "Rytm zakazu: no, zaimek, subjuntivo.",
  ["¡No lo hagas!", "¡No hazlo!", "¡No hagaslo!"],
);
b.mc(
  "es-b1-u3b-tell-him",
  "structure",
  "„Nie mów mu tego.” Co wybierasz?",
  "Le + lo → se lo, oba przed czasownikiem.",
  ["No se lo digas.", "No díselo.", "No le lo digas."],
);
b.match(
  "es-b1-u3b-match-opposites",
  "structure",
  "Połącz rozkaz z zakazem.",
  "Zaimek przechodzi z końca przed czasownik.",
  [
    ["Siéntate.", "No te sientes."],
    ["Dímelo.", "No me lo digas."],
    ["Ponlo aquí.", "No lo pongas aquí."],
    ["Cómpralos.", "No los compres."],
    ["Idos.", "No os vayáis."],
  ],
);
b.mc(
  "es-b1-u3b-usted",
  "structure",
  "Uspokajasz sąsiadkę (usted): „Proszę się nie martwić”. Co wybierasz?",
  "Zaimek trzeciej osoby i forma usted.",
  ["No se preocupe.", "No te preocupes.", "No preocúpese."],
);
b.gap(
  "es-b1-u3b-gap-pronouns",
  "structure",
  "Zabroń tego samego (tú), wpisz zaimek i czasownik: Ábrela. Dáselo. Cómelas.",
  "No + zaimek + subjuntivo.",
  "No ___. No ___. No ___.",
  [["la abras"], ["se lo des"], ["las comas", "te las comas"]],
);
b.mc(
  "es-b1-u3b-sign-or-person",
  "structure",
  "Dziecko biegnie po mokrej podłodze. Co do niego wołasz?",
  "Bezokolicznik jest na znaki, a nie do osoby.",
  ["¡No corras!", "¡No correr!", "¡No corre!"],
);
b.mc(
  "es-b1-u3b-warning",
  "structure",
  "„Uważaj na stopień!” Co wybierasz?",
  "Tener cuidado łączy się z con.",
  ["¡Ten cuidado con el escalón!", "¡Ten cuidado de escalón!", "¡No cuidado el escalón!"],
);
b.order(
  "es-b1-u3b-order-nobody",
  "structure",
  "Ułóż: Nie mów tego nikomu.",
  "No, dwa zaimki, czasownik, a nadie.",
  ["No", "se", "lo", "digas", "a nadie."],
);
b.mc(
  "es-b1-u3b-never",
  "structure",
  "„Nigdy nie pij tej wody!” Co wybierasz?",
  "Nunca na początku zastępuje no, a tryb zostaje ten sam.",
  ["¡Nunca bebas esa agua!", "¡Nunca no bebas esa agua!", "¡Nunca bebe esa agua!"],
);
// TRANSFORMAR
b.ta(
  "es-b1-u3b-to-vosotros",
  "transform",
  "Skieruj zakaz do kilku osób (vosotros): No lo pierdas.",
  "Perder: w vosotros e się nie zmienia.",
  ["No lo perdáis."],
);
b.ta(
  "es-b1-u3b-to-negative-door",
  "transform",
  "Zamień rozkaz na zakaz: Cierra la puerta.",
  "Cerrar zmienia e w ie także w subjuntivo.",
  ["No cierres la puerta."],
);
b.ta(
  "es-b1-u3b-to-negative-pron",
  "transform",
  "Zamień rozkaz na zakaz: Ponte el abrigo.",
  "Te wraca przed czasownik.",
  ["No te pongas el abrigo."],
);
b.ta(
  "es-b1-u3b-to-affirmative",
  "transform",
  "Zamień zakaz na rozkaz: No me lo cuentes.",
  "Zaimki idą na koniec, a nad akcentowaną samogłoską pojawia się tylda.",
  ["Cuéntamelo."],
);
b.ta(
  "es-b1-u3b-translate-forget",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Nie zapomnij paszportu. (olvidarse de)",
  "No te… de; de + el → del.",
  ["No te olvides del pasaporte.", "No te olvides de tu pasaporte.", "No te olvides el pasaporte."],
);
b.ta(
  "es-b1-u3b-translate-touch",
  "transform",
  "Napisz po hiszpańsku (do kilku osób, vosotros): Nie dotykajcie niczego!",
  "Tocar → toqu-; nada na końcu.",
  ["¡No toquéis nada!", "No toquéis nada."],
);
// SONAR
b.mc(
  "es-b1-u3b-sound-stress",
  "sound",
  "Gdzie pada akcent w no habléis?",
  "Tylda pokazuje sylabę.",
  ["Na ostatnią sylabę.", "Na pierwszą sylabę.", "Na no."],
);
b.mc(
  "es-b1-u3b-sound-syllables",
  "sound",
  "Ile sylab ma comáis?",
  "Á oraz i stoją razem, jak w polskim „daj”.",
  ["Dwie.", "Trzy.", "Cztery."],
);
b.match(
  "es-b1-u3b-sound-who",
  "sound",
  "Do ilu osób mówisz? Przeczytaj na głos i połącz.",
  "Akcent na końcu zdradza vosotros.",
  [
    ["No toques eso.", "do jednej osoby, na ty"],
    ["No toquéis eso.", "do kilku osób, na wy"],
    ["No toque eso.", "do jednej osoby, na usted"],
    ["No toquen eso.", "do kilku osób, na ustedes"],
  ],
);
// CULTURA
b.match(
  "es-b1-u3b-culture-proverbs",
  "culture",
  "Połącz przysłowie z polskim odpowiednikiem.",
  "Wszystkie trzy są zakazami.",
  [
    [
      "No dejes para mañana lo que puedas hacer hoy.",
      "Nie odkładaj na jutro tego, co możesz zrobić dziś.",
    ],
    ["A caballo regalado, no le mires el diente.", "Darowanemu koniowi w zęby się nie zagląda."],
    ["Nunca digas de esta agua no beberé.", "Nigdy nie mów „nigdy”."],
  ],
);
b.mc(
  "es-b1-u3b-read-dishes",
  "culture",
  "Tekst Diario de una semana con Pepe: czego papuga nauczyła się od Oli?",
  "«¡Piotr, friega los platos!» Lo dice exactamente con mi voz.",
  ["Przypominać Piotrowi o zmywaniu.", "Śpiewać polską piosenkę.", "Pytać, kto dzwoni."],
);
b.tf(
  "es-b1-u3b-read-knew",
  "culture",
  "Tekst Diario de una semana con Pepe: Antonio dowiedział się o doniczce dopiero w tym tygodniu.",
  "Antonio ya lo sabía todo: el año pasado el loro se había quedado una semana en su casa.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u3b-write-rules",
  "express",
  "Dwoje przyjaciół spędzi tydzień w twoim mieszkaniu. Napisz im listę zasad (vosotros).",
  "Sprawdź: co najmniej pięć zakazów w subjuntivo, trzy z zaimkiem, dwa polecenia twierdzące, jedno ostrzeżenie i uspokojenie.",
  "¡Hola, chicos! Aquí tenéis las normas de la casa. No os preocupéis, son pocas. No abráis la ventana del baño: no se puede cerrar. La planta del salón es muy delicada: no la reguéis más de una vez. Si llama el vecino del tercero, no le abráis, siempre quiere vender algo. Tened cuidado con la cafetera, quema mucho. No fuméis en el balcón. Dejad las llaves en el buzón y, por favor, no las perdáis. Y lo más importante: ¡comeos todo lo que hay en la nevera! Un abrazo, Asia.",
  ["pięć zakazów", "trzy zakazy z zaimkiem", "dwa polecenia twierdzące", "ostrzeżenie"],
  60,
  140,
  10,
);
b.write(
  "es-b1-u3b-write-parrot",
  "express",
  "Papuga mieszkała tydzień u twojej rodziny. Napisz, czego się nauczyła i jaki sekret zdradziła.",
  "Sprawdź: co mówi papuga (rozkazy i zakazy w cudzysłowie), czasy przeszłe z jednostki 1, niespodziewane zakończenie.",
  "El loro de mi tía estuvo una semana con nosotros y aprendió muchísimo. El primer día ya decía «¡No pongas los pies en la mesa!» con la voz de mi madre. El miércoles gritó «¡No se lo digas a mamá!» durante la cena. Mi padre se puso rojo. Resulta que había comprado una moto y la había escondido en el garaje de mi tío. Mi madre lo miró y dijo: «No te preocupes, lo sabía desde el lunes. Me lo contó el loro».",
  ["słowa papugi", "czasy przeszłe", "sekret", "zakończenie"],
  50,
  130,
  10,
);
console.log("B1 3B", b.save(), "unit 3 total", renumber(3, B1));

planImages([
  {
    asset: "b1-u3-parrot.webp",
    prompt:
      "An elderly woman raising her index finger as she gives strict instructions to a young woman and a young man who is taking notes in a small notebook seen from behind, a colourful parrot perched on the back of a chair next to her with its beak wide open as if talking, an open birdcage, cosy old-fashioned living room with plants, warm daylight, humorous mood, photorealistic colour photograph, no text, no letters, no numbers, no readable writing, no logos",
  },
]);
