// Spanish for Polish speakers — A2 unit 10A (En la cocina: imperativo con pronombres) exercises.
//   node infrastructure/content-authoring/a2-unit-10a.mjs
// Images are supplied by the owner (no paid API): a2-u10-paella.png.
import { kit, planImages, renumber } from "./ex-kit.mjs";

// Draft until the whole A2 is written and the level is opened (language.json "available").
const A2 = { level: "a2", status: "draft" };
const b = kit(10, "es-a2-unit-10-recipe", 0, A2);
// PERCIBIR
b.mc(
  "es-a2-u10a-listen-who",
  "perceive",
  "Dialog: kto naprawdę gotuje paellę?",
  "¡Hoy la paella la hacéis vosotros!",
  ["Ola i Piotr, a Marta wydaje polecenia.", "Sama Marta.", "Babcia Marty."],
);
b.mc(
  "es-a2-u10a-listen-oil",
  "perceive",
  "Dialog: co Piotr robi na początku?",
  "Echa un buen chorro de aceite en la paella y caliéntalo.",
  ["Wlewa oliwę i ją rozgrzewa.", "Kroi fasolkę.", "Soli mięso."],
);
b.mc(
  "es-a2-u10a-listen-ola",
  "perceive",
  "Dialog: co robi Ola z kurczakiem i królikiem?",
  "Tú sala el pollo y el conejo y dáselos a Piotr.",
  ["Soli je i podaje Piotrowi.", "Kroi je w kawałki.", "Wkłada je do lodówki."],
);
b.tf(
  "es-a2-u10a-listen-minutes",
  "perceive",
  "Dialog: mięso rumieni się około piętnastu minut.",
  "Dóralos bien, unos quince minutos.",
  true,
);
b.mc(
  "es-a2-u10a-listen-garrofo",
  "perceive",
  "Dialog: co to jest garrofó?",
  "Una judía blanca muy grande, típica de Valencia.",
  ["Duża biała fasola z Walencji.", "Rodzaj ryżu.", "Ostra kiełbasa."],
);
b.tf(
  "es-a2-u10a-listen-rice-time",
  "perceive",
  "Dialog: ryż wsypuje się razem z wodą i szafranem.",
  "Nie: najpierw woda z szafranem i solą gotuje się dwadzieścia minut, dopiero potem ryż.",
  false,
);
b.mc(
  "es-a2-u10a-listen-recipe",
  "perceive",
  "Dialog: dlaczego Ola może nie dostać prawdziwego przepisu?",
  "La receta de verdad es de mi abuela… ¡y no se la da a nadie!",
  ["Bo babcia Marty nikomu go nie daje.", "Bo Marta go zgubiła.", "Bo przepis jest w internecie."],
);
// CONECTAR
b.match(
  "es-a2-u10a-match-actions",
  "connect",
  "Połącz czynności z tłumaczeniem.",
  "Cortar = kroić, pelar = obierać.",
  [
    ["cortar", "kroić"],
    ["pelar", "obierać"],
    ["rallar", "trzeć na tarce"],
    ["freír", "smażyć"],
    ["dar la vuelta", "przewrócić na drugą stronę"],
  ],
);
b.match(
  "es-a2-u10a-match-measures",
  "connect",
  "Połącz miary i naczynia z tłumaczeniem.",
  "Una pizca = szczypta.",
  [
    ["una pizca de sal", "szczypta soli"],
    ["un diente de ajo", "ząbek czosnku"],
    ["un chorro de aceite", "trochę oliwy"],
    ["la sartén", "patelnia"],
    ["la olla", "garnek"],
  ],
);
b.mc(
  "es-a2-u10a-mc-paella-word",
  "connect",
  "Co pierwotnie znaczy słowo paella?",
  "Po walencjańsku to naczynie, z łacińskiego patella — jak polska „patelnia”.",
  ["Patelnię.", "Ryż.", "Niedzielę."],
);
b.mc(
  "es-a2-u10a-mc-arabic",
  "connect",
  "Które słowo NIE pochodzi z arabskiego?",
  "Arroz, azafrán i aceite są arabskie; sartén nie.",
  ["sartén", "azafrán", "aceite"],
);
b.ta(
  "es-a2-u10a-ta-pinch",
  "connect",
  "Napisz po hiszpańsku: szczypta soli.",
  "Una pizca de sal.",
  ["una pizca de sal"],
);
// ESTRUCTURAR
b.gap(
  "es-a2-u10a-gap-vosotros",
  "structure",
  "Uzupełnij tryb rozkazujący dla vosotros.",
  "Bezokolicznik: -r → -d.",
  "___ (venir) a la cocina, ___ (cortar) las judías y ___ (poner) la mesa.",
  [["Venid"], ["cortad"], ["poned"]],
);
b.match(
  "es-a2-u10a-match-forms",
  "structure",
  "Połącz formę tú z formą vosotros.",
  "Forma vosotros nie ma wyjątków: -r → -d.",
  [
    ["haz", "haced"],
    ["pon", "poned"],
    ["remueve", "removed"],
    ["fríe", "freíd"],
    ["ven", "venid"],
  ],
);
b.mc(
  "es-a2-u10a-mc-reflexive",
  "structure",
  "„Umyjcie ręce!” (do znajomych). Co wybierasz?",
  "Lavad + os → -d znika.",
  ["¡Lavaos las manos!", "¡Lavados las manos!", "¡Lavar las manos!"],
);
b.gap(
  "es-a2-u10a-gap-one-pronoun",
  "structure",
  "Uzupełnij rozkaz z zaimkiem (lo, la, los, las).",
  "Zaimek zgadza się z rzeczą i dokleja się do czasownika.",
  "¿Las judías? ___ (cortar, tú) en trozos. ¿El aceite? ___ (calentar, tú) a fuego medio. ¿Los tomates? ___ (rallar, tú).",
  [["Córtalas"], ["Caliéntalo"], ["Rállalos"]],
);
b.mc(
  "es-a2-u10a-mc-two-pronouns",
  "structure",
  "„Daj mi to (el cuchillo).” Co wybierasz?",
  "Najpierw komu (me), potem co (lo), w jednym słowie z tildą.",
  ["Dámelo.", "Lo dame.", "Dame me lo."],
);
b.mc(
  "es-a2-u10a-mc-se-lo",
  "structure",
  "„Daj je Piotrowi” (el pollo y el conejo). Co wybierasz?",
  "Le + los → se los: dáselos.",
  ["Dáselos a Piotr.", "Dálelos a Piotr.", "Dalos le a Piotr."],
);
b.gap(
  "es-a2-u10a-gap-two-pronouns",
  "structure",
  "Uzupełnij rozkaz z dwoma zaimkami.",
  "Komu + co; le/les + lo → se lo.",
  "¿La sal? Pása___ (a mí). ¿El libro de recetas? Dá___ (a Ola). ¿Las fotos? Enseñád___ (a nosotros).",
  [["mela"], ["selo"], ["noslas"]],
);
b.mc(
  "es-a2-u10a-mc-se-recipe",
  "structure",
  "Które zdanie z przepisu jest poprawne?",
  "Czasownik zgadza się z rzeczownikiem: las patatas → se pelan.",
  ["Se pelan las patatas.", "Se pela las patatas.", "Se pelamos las patatas."],
);
b.gap(
  "es-a2-u10a-gap-se",
  "structure",
  "Uzupełnij formy z se.",
  "Se + 3. osoba l. poj. albo mn., w zależności od rzeczownika.",
  "Primero se ___ (lavar) los tomates. Después se ___ (echar) el aceite. El arroz no se ___ (tocar).",
  [["lavan"], ["echa"], ["toca"]],
);
b.order(
  "es-a2-u10a-order-give",
  "structure",
  "Ułóż: Podaj mi sól, proszę.",
  "Pásame + la sal + por favor.",
  ["Pásame", "la sal,", "por favor."],
);
b.order(
  "es-a2-u10a-order-spread",
  "structure",
  "Ułóż: Wsypcie ryż i rozprowadźcie go.",
  "Echad + el arroz + y repartidlo.",
  ["Echad", "el arroz", "y", "repartidlo."],
);
// SONAR
b.mc(
  "es-a2-u10a-sound-damelo",
  "sound",
  "Gdzie pada akcent w dámelo?",
  "Na pierwszej sylabie, tak jak w da: DÁ-me-lo.",
  ["Na DÁ.", "Na ME.", "Na LO."],
);
b.tf(
  "es-a2-u10a-sound-cortadlo",
  "sound",
  "Forma cortadlo potrzebuje tildy.",
  "Nie: akcent pada na TAD (cor-TAD-lo), na przedostatniej sylabie słowa zakończonego samogłoską.",
  false,
);
b.mc(
  "es-a2-u10a-sound-tilde",
  "sound",
  "Które słowo jest napisane poprawnie?",
  "Pa-sa + me + lo: akcent na PÁ, czwarta sylaba od końca → tilda.",
  ["pásamelo", "pasamelo", "pasámelo"],
);
// CULTURA
b.tf(
  "es-a2-u10a-culture-chorizo",
  "culture",
  "Kultura: klasyczna paella valenciana ma w składzie chorizo.",
  "Nie: kurczak, królik, fasolka, garrofó… i nigdy chorizo.",
  false,
);
b.mc(
  "es-a2-u10a-culture-albufera",
  "culture",
  "Kultura: gdzie od czasów arabskich uprawia się ryż do paelli?",
  "Wokół laguny na południe od Walencji.",
  ["Wokół Albufery.", "W Pirenejach.", "Na Majorce."],
);
b.mc(
  "es-a2-u10a-culture-socarrat",
  "culture",
  "Kultura: co to jest socarrat?",
  "Przypieczona warstwa ryżu z dna patelni.",
  ["Przypieczony ryż z dna.", "Sos do paelli.", "Drewniana łyżka."],
);
b.mc(
  "es-a2-u10a-reading-blender",
  "culture",
  "Lectura: co się robi, gdy gazpacho jest za gęste?",
  "Si está muy espeso, se añade un poco de agua fría.",
  ["Dodaje się trochę zimnej wody.", "Dodaje się więcej chleba.", "Gotuje się je dłużej."],
);
b.tf(
  "es-a2-u10a-reading-cold",
  "culture",
  "Lectura: gazpacho podaje się bardzo zimne.",
  "Se mete en la nevera dos horas como mínimo. Se sirve muy frío.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-a2-u10a-translate-cut",
  "transform",
  "Napisz po hiszpańsku (tú): Obierz ziemniaki i pokrój je.",
  "Pela las patatas y córtalas.",
  ["Pela las patatas y córtalas.", "Pela las patatas y córtalas en trozos."],
);
b.ta(
  "es-a2-u10a-translate-come",
  "transform",
  "Napisz po hiszpańsku (vosotros): Usiądźcie, kolacja gotowa.",
  "Sentaos, la cena está lista.",
  ["Sentaos, la cena está lista.", "Sentaos, la cena ya está lista."],
);
b.ta(
  "es-a2-u10a-translate-give-it",
  "transform",
  "Napisz po hiszpańsku: Daj mi to (el plato), proszę.",
  "Dámelo, por favor.",
  ["Dámelo, por favor.", "Dámelo por favor."],
);
b.ta(
  "es-a2-u10a-translate-recipe",
  "transform",
  "Napisz po hiszpańsku (z se): Pomidory kroi się w kawałki.",
  "Se cortan los tomates en trozos.",
  ["Se cortan los tomates en trozos.", "Los tomates se cortan en trozos."],
);
// EXPRESAR
b.write(
  "es-a2-u10a-write-recipe",
  "express",
  "Napisz przepis na proste polskie danie dla hiszpańskiego przyjaciela: składniki z miarami i kroki w trybie rozkazującym (tú), z zaimkami.",
  "Sprawdź: un kilo de…, una pizca de…; pela, corta, echa, remueve…; córtalas, échalo, dales la vuelta; jedno zdanie z se.",
  "Para hacer placki necesitas un kilo de patatas, una cebolla, un huevo, dos cucharadas de harina y una pizca de sal. Pela las patatas y la cebolla y rállalas. Añade el huevo, la harina y la sal y mézclalo todo. Calienta aceite en una sartén, echa la masa a cucharadas y fríe los placki. Dales la vuelta después de dos o tres minutos. Se comen con nata o con azúcar.",
  ["składniki z miarami", "tryb rozkazujący z zaimkami", "zdanie z se"],
  40,
  120,
  9,
);
b.write(
  "es-a2-u10a-write-friends",
  "express",
  "Organizujesz kolację z dwojgiem przyjaciół. Napisz im pięć poleceń (vosotros), co mają przynieść i zrobić; użyj co najmniej dwóch zaimków.",
  "Traed…, comprad…, poned…, lavaos…; traedla, ponedlos, dádmelo…",
  "Venid a mi casa a las ocho. Ana, compra el pan y tráelo tú. Pablo y Eva, traed el vino y ponedlo en la nevera. Lavaos las manos y poned la mesa. Y la tarta, dádmela a mí: ¡la pruebo yo primero!",
  ["pięć poleceń dla vosotros", "dwa zaimki", "czasownik zwrotny"],
  25,
  90,
  6,
);
console.log("10A", b.save(), "unit 10 total", renumber(10, A2));

planImages([
  {
    asset: "a2-u10-paella.png",
    prompt:
      "Three young friends, two women and a man, cooking a traditional Valencian paella together in a bright home kitchen: the man stirs chicken and rabbit in a large flat paella pan on the stove, one woman cuts green beans on a wooden board, the other woman points and gives instructions, tomatoes, rice and olive oil on the counter, cheerful mood, photorealistic colour photograph, natural warm light, no text, no letters, no numbers, no labels, no logos",
  },
]);
