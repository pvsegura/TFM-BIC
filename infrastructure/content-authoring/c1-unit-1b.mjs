// Spanish for Polish speakers — C1 unit 1B (Estaba a punto de irme cuando… verbal periphrases in a story: llevar +
// gerundio, iba a, estar a punto de, acabar de, ponerse a, echarse a, volver a, acabar + gerundio, seguir sin) exercises.
//   node infrastructure/content-authoring/c1-unit-1b.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u1-fallas.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(1, "es-c1-unit-1-periphrases", 400, C1);
// PERCIBIR
b.mc(
  "es-c1-u1b-listen-why",
  "perceive",
  "Dialog: dlaczego Amparo pyta Carlosa, jak poznał Rosę?",
  "Mañana…",
  [
    "Bo jutro mija im piętnaście lat po ślubie.",
    "Bo Rosa przychodzi jutro do biura.",
    "Bo Ola też chce wyjść za mąż.",
  ],
);
b.mc(
  "es-c1-u1b-listen-waiting",
  "perceive",
  "Dialog: co robił Carlos na placu?",
  "Llevaba tres horas…",
  [
    "Od trzech godzin czekał na kolegów.",
    "Od trzech godzin oglądał falle.",
    "Szukał ulicy de la Paz.",
  ],
);
b.mc(
  "es-c1-u1b-listen-question",
  "perceive",
  "Dialog: o co zapytała go dziewczyna?",
  "La calle de la Paz.",
  ["Czy wie, gdzie jest ulica de la Paz.", "Czy ma ogień.", "Która jest godzina."],
);
b.tf(
  "es-c1-u1b-listen-local",
  "perceive",
  "Dialog: Carlos dobrze znał Walencję, bo mieszkał tam od dziecka.",
  "Acababa de llegar de Albacete.",
  false,
);
b.mc(
  "es-c1-u1b-listen-confession",
  "perceive",
  "Dialog: co dziewczyna wyznała w barze?",
  "Se echó a reír.",
  ["Że mieszka na ulicy, której szukali.", "Że ma chłopaka.", "Że jest z Albacete."],
);
b.mc(
  "es-c1-u1b-listen-lost",
  "perceive",
  "Dialog: dlaczego Rosa się zgubiła?",
  "Tanta gente y tanto humo.",
  [
    "W tłumie i dymie straciła orientację.",
    "Bo dopiero przeprowadziła się do Walencji.",
    "Bo chciała poznać Carlosa.",
  ],
);
// CONECTAR
b.match(
  "es-c1-u1b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["no tener ni idea", "nie mieć pojęcia"],
    ["meterse en un bar", "schować się do baru"],
    ["desorientarse", "stracić orientację"],
    ["engañar", "oszukać"],
  ],
);
b.mc(
  "es-c1-u1b-muy-de",
  "connect",
  "Co znaczy una historia muy de Fallas?",
  "Muy de + rzeczownik.",
  [
    "Historia bardzo w klimacie Falles.",
    "Historia bardzo daleka od Falles.",
    "Bardzo długa historia o Fallas.",
  ],
);
b.mc(
  "es-c1-u1b-hacer-anos",
  "connect",
  "Co znaczy Mañana hacemos quince años de casados?",
  "Hacer años.",
  [
    "Jutro mija nam piętnaście lat po ślubie.",
    "Jutro bierzemy ślub po piętnastu latach.",
    "Jutro robimy przyjęcie dla piętnastu osób.",
  ],
);
b.tf(
  "es-c1-u1b-crema",
  "connect",
  "La cremà to noc, kiedy w Walencji pali się figury Falles.",
  "19 marca.",
  true,
);
// ESTRUCTURAR
b.match(
  "es-c1-u1b-match-periphrases",
  "structure",
  "Połącz peryfrazę ze znaczeniem.",
  "Peryfrazy w opowiadaniu.",
  [
    ["acabar de + bezokolicznik", "dopiero co"],
    ["volver a + bezokolicznik", "znowu"],
    ["estar a punto de", "już miałem…"],
    ["seguir sin + bezokolicznik", "nadal nie"],
  ],
);
b.mc(
  "es-c1-u1b-llevar",
  "structure",
  "„Od godziny czekałam na autobus.” Co wybierasz?",
  "Llevar + czas + gerundio.",
  [
    "Llevaba una hora esperando el autobús.",
    "Llevaba una hora esperar el autobús.",
    "Estaba una hora esperando el autobús.",
  ],
);
b.mc(
  "es-c1-u1b-iba-a",
  "structure",
  "Które zdanie mówi o zamiarze, który się nie spełnił?",
  "Ir a w imperfecto.",
  [
    "Iba a llamarte, pero se me olvidó.",
    "Fui a llamarte y te llamé.",
    "Voy a llamarte ahora mismo.",
  ],
);
b.mc("es-c1-u1b-a-punto", "structure", "Które zdanie jest poprawne?", "Zawsze z de.", [
  "Estaba a punto de salir cuando sonó el teléfono.",
  "Estaba a punto salir cuando sonó el teléfono.",
  "Estuve a punto salir cuando sonaba el teléfono.",
]);
b.mc(
  "es-c1-u1b-acabar",
  "structure",
  "„Skończyło się na tym, że zostaliśmy do świtu.” Co wybierasz?",
  "Acabar + gerundio.",
  [
    "Acabamos quedándonos hasta el amanecer.",
    "Acabamos de quedarnos hasta el amanecer.",
    "Acabamos a quedarnos hasta el amanecer.",
  ],
);
b.tf(
  "es-c1-u1b-acabar-de",
  "structure",
  "Acabo de cenar znaczy „dopiero co zjadłem kolację”.",
  "Acabar de + bezokolicznik.",
  true,
);
b.mc(
  "es-c1-u1b-echarse",
  "structure",
  "Które połączenie z echarse a jest poprawne?",
  "Nagłe reakcje.",
  ["Se echó a llorar.", "Se echó a estudiar.", "Se echó a cocinar."],
);
b.gap(
  "es-c1-u1b-gap-background",
  "structure",
  "Uzupełnij peryfrazy tła w imperfecto: llevar (yo), acabar de (ella), ir a (nosotros).",
  "Llevaba…, acababa de…, íbamos a…",
  "___ dos años viviendo en Valencia. Rosa ___ mudarse. ___ cenar cuando llegó la noticia.",
  [["Llevaba"], ["acababa de"], ["Íbamos a"]],
);
b.gap(
  "es-c1-u1b-gap-events",
  "structure",
  "Uzupełnij peryfrazy wydarzeń w indefinido: ponerse a (nosotros), echarse a (ella), volver a (yo).",
  "Nos pusimos…, se echó…, volví…",
  "___ cantar en el bar, ella ___ reír y al día siguiente ___ llamarla.",
  [["Nos pusimos a"], ["se echó a"], ["volví a"]],
);
b.mc(
  "es-c1-u1b-pronoun",
  "structure",
  "Które zdanie znaczy to samo co Volví a llamarla?",
  "Zaimek przed albo po.",
  ["La volví a llamar.", "Volví la a llamar.", "Volví a la llamar."],
);
b.order(
  "es-c1-u1b-order-a-punto",
  "structure",
  "Ułóż: Już miałam wychodzić, kiedy zadzwonił szef.",
  "Estaba a punto de… cuando…",
  ["Estaba a punto", "de salir", "cuando me llamó", "el jefe."],
);
b.order(
  "es-c1-u1b-order-seguir",
  "structure",
  "Ułóż: Nadal nie rozumiem, dlaczego to zrobiła.",
  "Seguir sin + bezokolicznik.",
  ["Sigo sin", "entender", "por qué", "lo hizo."],
);
b.tf(
  "es-c1-u1b-double",
  "structure",
  "Otra vez volví a llamarla to dobre tłumaczenie „znowu do niej zadzwoniłem”.",
  "Jedna peryfraza wystarczy.",
  false,
);
// TRANSFORMAR
b.ta(
  "es-c1-u1b-to-llevar",
  "transform",
  "Przekształć z llevar: Esperaba a mis amigos desde hacía tres horas.",
  "Llevaba tres horas…",
  ["Llevaba tres horas esperando a mis amigos."],
);
b.ta(
  "es-c1-u1b-to-volver",
  "transform",
  "Przekształć z volver a: La llamé otra vez al día siguiente.",
  "Volví a…",
  [
    "Volví a llamarla al día siguiente.",
    "La volví a llamar al día siguiente.",
    "Al día siguiente volví a llamarla.",
  ],
);
b.ta(
  "es-c1-u1b-translate-just",
  "transform",
  "Powiedz po hiszpańsku: Dopiero co przyjechałam z Polski.",
  "Acabar de.",
  ["Acabo de llegar de Polonia.", "Acababa de llegar de Polonia."],
);
b.ta(
  "es-c1-u1b-translate-burst",
  "transform",
  "Powiedz po hiszpańsku: Kiedy to usłyszała, wybuchnęła płaczem.",
  "Echarse a llorar.",
  [
    "Cuando lo oyó, se echó a llorar.",
    "Cuando lo escuchó, se echó a llorar.",
    "Cuando lo oyó se echó a llorar.",
  ],
);
b.ta(
  "es-c1-u1b-fix-error",
  "transform",
  "Popraw błąd: Al final acabamos de bailar toda la noche (= skończyło się na tym, że tańczyliśmy).",
  "Acabar + gerundio.",
  ["Al final acabamos bailando toda la noche.", "Al final, acabamos bailando toda la noche."],
);
b.ta(
  "es-c1-u1b-translate-still",
  "transform",
  "Powiedz po hiszpańsku: Nadal nie wiem, jak się nazywa.",
  "Seguir sin.",
  ["Sigo sin saber cómo se llama.", "Todavía sigo sin saber cómo se llama."],
);
// SONAR
b.mc("es-c1-u1b-sound-iba-a", "sound", "Jak brzmi iba a hacer w płynnej mowie?", "Sinalefa.", [
  "[I-ba-θER]: dwa „a” w jedno, h nieme",
  "[I-ba A ha-θER]: z pauzą i z h",
  "[i-BA-a-θER]: akcent na ba",
]);
b.mc("es-c1-u1b-sound-reir", "sound", "Ile sylab ma reír?", "Akcent graficzny na i.", [
  "dwie: re-ÍR",
  "jedną: [reir]",
  "trzy: re-i-r",
]);
b.tf(
  "es-c1-u1b-sound-pause",
  "sound",
  "W volví a llamarla robi się pauzę przed a.",
  "A to łącznik.",
  false,
);
// CULTURA
b.mc("es-c1-u1b-culture-when", "culture", "Tekst: kiedy obchodzi się Fallas?", "San José.", [
  "Od 15 do 19 marca.",
  "Od 1 do 19 kwietnia.",
  "W ostatni weekend lutego.",
]);
b.mc(
  "es-c1-u1b-culture-indultat",
  "culture",
  "Tekst: co to jest ninot indultat?",
  "Se salva del fuego.",
  [
    "Figura wybrana w głosowaniu, której się nie pali.",
    "Największa falla w mieście.",
    "Pokaz petard o drugiej po południu.",
  ],
);
b.tf(
  "es-c1-u1b-culture-unesco",
  "culture",
  "Tekst: Fallas są na liście niematerialnego dziedzictwa UNESCO od 2016 roku.",
  "Patrimonio Cultural Inmaterial.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u1b-write-meeting",
  "express",
  "Napisz, jak poznałeś kogoś ważnego dla ciebie (partnera, przyjaciela, szefa). Użyj co najmniej pięciu różnych peryfraz.",
  "Sprawdź: llevaba + gerundio, iba a / estaba a punto de… cuando, acababa de, nos pusimos a / se echó a / volví a, acabamos + gerundio albo sigo sin.",
  "A mi mejor amiga la conocí en un tren. Llevaba cuatro horas viajando y estaba a punto de dormirme cuando una chica se sienta a mi lado con una guitarra. Acababa de volver de un festival y, sin preguntar a nadie, se puso a tocar. Al principio me molestó, pero cuando se equivocó de acorde las dos nos echamos a reír. Acabamos cantando juntas hasta Madrid. Al día siguiente volví a verla en la universidad: estudiábamos lo mismo. Y sigo sin saber tocar la guitarra.",
  [
    "co najmniej pięć peryfraz",
    "tło w imperfecto",
    "wydarzenia w indefinido lub presente",
    "zakończenie",
  ],
  70,
  140,
  9,
);
b.write(
  "es-c1-u1b-write-almost",
  "express",
  "Opisz sytuację, w której coś prawie się stało (prawie spóźniłeś się na samolot, prawie zgubiłeś dokumenty…). Zacznij od tła, punkt zwrotny wprowadź konstrukcją estaba a punto de… cuando…",
  "Sprawdź: llevaba / acababa de / iba a w tle, estaba a punto de… cuando…, zakończenie z acabar + gerundio albo volver a.",
  "Llevaba media hora haciendo cola en el aeropuerto y acababa de darme cuenta de que no tenía el pasaporte. Iba a llamar a mi hermano para que me lo trajera cuando un policía me pregunta si es mío un pasaporte polaco que han encontrado en el baño. Estaba a punto de echarme a llorar de alegría. Acabé subiendo al avión la última, pero subí.",
  ["tło z peryfrazami", "estaba a punto de… cuando…", "zakończenie"],
  50,
  110,
  9,
);
planImages([
  {
    asset: "c1-u1-fallas.webp",
    prompt:
      "Night of the cremà during the Fallas festival in Valencia: a crowded street full of smoke and orange firelight from a huge burning papier-mâché monument in the distance, a young man and a young woman in their twenties laughing together under a bar awning as it starts to rain, people with umbrellas around them, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 1B", b.save(), "unit 1 total", renumber(1, C1));
