// Spanish for Polish speakers — C1 unit 1A (Total, que… telling an anecdote: imperfecto / indefinido / pluscuamperfecto
// in one story, presente histórico at the climax, narrative markers) exercises.
//   node infrastructure/content-authoring/c1-unit-1a.mjs
// Images are supplied by the owner (no paid API) and asked for at the end of C1: no image block until c1-u1-balcony.webp
// arrives (a missing image fails content:validate and every deploy).
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C1 = { level: "c1", status: "published" };
const b = kit(1, "es-c1-unit-1-anecdotes", 0, C1);
// PERCIBIR
b.mc(
  "es-c1-u1a-listen-where",
  "perceive",
  "Dialog: gdzie była Ola, kiedy zaczęła się jej historia?",
  "Regar las plantas.",
  [
    "Na balkonie, w piżamie, podlewała kwiatki.",
    "W barze na dole, przy śniadaniu.",
    "Na klatce schodowej, bez kluczy.",
  ],
);
b.mc(
  "es-c1-u1a-listen-why",
  "perceive",
  "Dialog: dlaczego Ola nie mogła wrócić do mieszkania?",
  "Se levanta aire.",
  ["Wiatr zatrzasnął drzwi balkonowe.", "Zgubiła klucze na ulicy.", "Sąsiadka zamknęła jej drzwi."],
);
b.tf(
  "es-c1-u1a-listen-phone",
  "perceive",
  "Dialog: Ola zadzwoniła po straż pożarną z telefonu komórkowego.",
  "Sin móvil, sin llaves, sin nada.",
  false,
);
b.mc("es-c1-u1a-listen-encarna", "perceive", "Dialog: kim jest doña Encarna?", "Siempre asomada.", [
  "Sąsiadką z naprzeciwka, która o wszystkim wie.",
  "Właścicielką baru na dole.",
  "Koleżanką Nurii z pracy.",
]);
b.mc(
  "es-c1-u1a-listen-misunderstood",
  "perceive",
  "Dialog: co Ola pomyślała, kiedy doña Encarna weszła do domu?",
  "Y yo pensé…",
  [
    "Że sąsiadka poszła na śniadanie.",
    "Że sąsiadka dzwoni do Nurii.",
    "Że sąsiadka jej nie zobaczyła.",
  ],
);
b.mc(
  "es-c1-u1a-listen-nickname",
  "perceive",
  "Dialog: jak teraz mówią na Olę w barze na dole?",
  "Desde entonces…",
  ["„Ta od balkonu”.", "„Ta w piżamie”.", "„Ta od strażaków”."],
);
// CONECTAR
b.match(
  "es-c1-u1a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Słownictwo z rozmowy.",
  [
    ["cerrarse de golpe", "zatrzasnąć się"],
    ["hacer señas", "dawać znaki"],
    ["estar asomado", "wyglądać przez okno"],
    ["llorar de risa", "płakać ze śmiechu"],
  ],
);
b.mc(
  "es-c1-u1a-que-va",
  "connect",
  "Co znaczy ¡Qué va! w odpowiedzi na ¿Y te dejó ahí??",
  "Mocne zaprzeczenie.",
  ["Skąd! Gdzie tam!", "Co tam się dzieje?", "Ale poszła!"],
);
b.tf(
  "es-c1-u1a-no-me-digas",
  "connect",
  "¡No me digas! to prośba, żeby rozmówca przestał opowiadać.",
  "Reakcja słuchacza.",
  false,
);
b.mc(
  "es-c1-u1a-eso-te-pasa",
  "connect",
  "Co znaczy Eso te pasa por regar las plantas?",
  "Żartobliwy komentarz.",
  [
    "Masz za swoje, trzeba było nie podlewać kwiatków.",
    "To się zdarza, kiedy podlewasz kwiatki.",
    "Dobrze ci tak, że podlewasz kwiatki codziennie.",
  ],
);
// ESTRUCTURAR
b.match(
  "es-c1-u1a-match-tenses",
  "structure",
  "Połącz czas z jego rolą w anegdocie.",
  "Cztery narzędzia narratora.",
  [
    ["imperfecto", "tło i opis"],
    ["pluscuamperfecto", "to, co było wcześniej"],
    ["indefinido", "kolejne zakończone wydarzenia"],
    ["presente histórico", "kulminacja „na żywo”"],
  ],
);
b.mc(
  "es-c1-u1a-which-hist",
  "structure",
  "W którym zdaniu jest presente histórico?",
  "Teraźniejszy o przeszłości.",
  [
    "De repente, la puerta se cierra de golpe.",
    "Era sábado y hacía sol.",
    "Doña Encarna los había llamado.",
  ],
);
b.mc(
  "es-c1-u1a-why-pluscuam",
  "structure",
  "Dlaczego Ola mówi doña Encarna los había llamado?",
  "Kolejność zdarzeń.",
  [
    "Telefon do straży był wcześniej niż przyjazd wozu, o którym właśnie opowiada.",
    "Bo to tło sytuacji, jak pogoda.",
    "Bo to najważniejszy moment historii.",
  ],
);
b.gap(
  "es-c1-u1a-gap-background",
  "structure",
  "Uzupełnij tło w imperfecto: ser, hacer, estar (yo).",
  "Opis okoliczności.",
  "___ domingo, ___ mucho calor y yo ___ en la terraza con un libro.",
  [["Era"], ["hacía"], ["estaba"]],
);
b.gap(
  "es-c1-u1a-gap-before",
  "structure",
  "Uzupełnij pluscuamperfecto: dejar (yo), salir (ellos).",
  "Coś stało się wcześniej.",
  "Cuando llegué a casa, vi que ___ las llaves dentro. Mis compañeros de piso ya ___.",
  [["había dejado"], ["habían salido"]],
);
b.gap(
  "es-c1-u1a-gap-climax",
  "structure",
  "Uzupełnij kulminację w presente histórico: abrir (yo), salir (un gato), empezar (yo).",
  "Akcja „na żywo”.",
  "Entonces ___ el armario y, de repente, ___ un gato negro. Yo ___ a gritar.",
  [["abro"], ["sale"], ["empiezo"]],
);
b.mc(
  "es-c1-u1a-de-repente",
  "structure",
  "Które zdanie jest naturalne w mówionej anegdocie?",
  "Po de repente: wydarzenie.",
  [
    "De repente, sonó el teléfono.",
    "De repente, sonaba el teléfono.",
    "De repente, había sonado el teléfono.",
  ],
);
b.mc(
  "es-c1-u1a-a-los",
  "structure",
  "„Po dziesięciu minutach przyjechała policja.” Co wybierasz?",
  "Upływ czasu w opowieści.",
  [
    "A los diez minutos llegó la policía.",
    "En diez minutos llegó la policía.",
    "Después diez minutos llegó la policía.",
  ],
);
b.tf(
  "es-c1-u1a-en-diez",
  "structure",
  "Llego en diez minutos znaczy „będę za dziesięć minut”.",
  "En + czas od teraz.",
  true,
);
b.mc("es-c1-u1a-total", "structure", "Do czego służy total, que…?", "Koniec historii.", [
  "Zapowiada zakończenie: „krótko mówiąc, w rezultacie”.",
  "Wzmacnia przymiotnik: „totalnie”.",
  "Wprowadza nowy wątek: „a poza tym”.",
]);
b.mc("es-c1-u1a-markers", "structure", "Który znacznik otwiera anegdotę?", "Początek opowieści.", [
  "Pues nada…",
  "Total, que…",
  "Al rato…",
]);
b.order(
  "es-c1-u1a-order-start",
  "structure",
  "Ułóż: No więc była sobota i padało.",
  "Znacznik + tło.",
  ["Pues nada,", "era sábado", "y llovía."],
);
b.order(
  "es-c1-u1a-order-climax",
  "structure",
  "Ułóż: Nagle gaśnie światło, a ja zostaję w windzie.",
  "De repente + presente histórico.",
  ["De repente,", "se va la luz", "y me quedo", "en el ascensor."],
);
b.tf(
  "es-c1-u1a-press",
  "structure",
  "Presente histórico pojawia się też w tekstach historycznych i w prasie: Colón llega a América en 1492.",
  "Nie tylko mowa.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c1-u1a-to-hist",
  "transform",
  "Opowiedz kulminację w presente histórico: De repente, el perro saltó y me quitó el bocadillo.",
  "Salta, me quita…",
  [
    "De repente, el perro salta y me quita el bocadillo.",
    "De repente el perro salta y me quita el bocadillo.",
  ],
);
b.ta(
  "es-c1-u1a-to-past",
  "transform",
  "Opowiedz to samo w indefinido: Total, que bajo por la escalera entre aplausos.",
  "Bajar → bajé.",
  [
    "Total, que bajé por la escalera entre aplausos.",
    "Total que bajé por la escalera entre aplausos.",
  ],
);
b.ta(
  "es-c1-u1a-translate-before",
  "transform",
  "Powiedz po hiszpańsku: Kiedy przyjechali strażacy, sąsiadka już otworzyła drzwi.",
  "Ya había abierto.",
  [
    "Cuando llegaron los bomberos, la vecina ya había abierto la puerta.",
    "Cuando llegaron los bomberos la vecina ya había abierto la puerta.",
  ],
);
b.ta(
  "es-c1-u1a-translate-after",
  "transform",
  "Powiedz po hiszpańsku: Po chwili pojawia się sąsiadka.",
  "Al rato…",
  ["Al rato aparece la vecina.", "Al rato, aparece la vecina.", "Al poco rato aparece la vecina."],
);
b.ta(
  "es-c1-u1a-fix-error",
  "transform",
  "Popraw błąd: Después diez minutos, llegaron los bomberos.",
  "Po dziesięciu minutach.",
  [
    "A los diez minutos, llegaron los bomberos.",
    "A los diez minutos llegaron los bomberos.",
    "Diez minutos después, llegaron los bomberos.",
    "Diez minutos después llegaron los bomberos.",
  ],
);
b.ta(
  "es-c1-u1a-react",
  "transform",
  "Zareaguj po hiszpańsku na historię kolegi: „Nie mów! I co zrobiłeś?”",
  "Reakcja słuchacza.",
  ["¡No me digas! ¿Y qué hiciste?", "No me digas. ¿Y qué hiciste?"],
);
// SONAR
b.mc("es-c1-u1a-sound-que-va", "sound", "Jak przeczytać ¡Qué va!?", "V jak b.", [
  "[KE ba]",
  "[KE wa]",
  "[KWE ba]",
]);
b.mc("es-c1-u1a-sound-pause", "sound", "Gdzie w anegdocie robi się krótką pauzę?", "Napięcie.", [
  "Przed kulminacją: se cierra de golpe… (pauza) y yo, fuera.",
  "Po każdym słowie.",
  "Nigdzie: dobra anegdota idzie jednym tchem.",
]);
b.tf(
  "es-c1-u1a-sound-interrupt",
  "sound",
  "W hiszpańskiej rozmowie wtrącenie ¡No me digas! w trakcie cudzej historii jest niegrzeczne.",
  "To znak, że słuchasz.",
  false,
);
// CULTURA
b.mc(
  "es-c1-u1a-culture-when",
  "culture",
  "Tekst: kiedy była wielka powódź w Walencji?",
  "La riada.",
  ["W październiku 1957 roku.", "W październiku 1975 roku.", "W maju 1957 roku."],
);
b.mc(
  "es-c1-u1a-culture-plan",
  "culture",
  "Tekst: co zrobiono z rzeką Turia po powodzi?",
  "El Plan Sur.",
  [
    "Przeniesiono ją nowym korytem na południe od miasta.",
    "Zbudowano na niej wysokie wały w centrum.",
    "Zasypano ją i zbudowano autostradę.",
  ],
);
b.tf(
  "es-c1-u1a-culture-garden",
  "culture",
  "Tekst: dzisiejszy Jardín del Turia leży w dawnym korycie rzeki.",
  "El antiguo lecho del río.",
  true,
);
// EXPRESAR
b.write(
  "es-c1-u1a-write-anecdote",
  "express",
  "Napisz anegdotę, która ci się przydarzyła (albo wymyśl ją): tło w imperfecto, coś, co stało się wcześniej (pluscuamperfecto), kulminacja w presente histórico i puenta z total, que…",
  "Sprawdź: era / hacía / estaba, había + imiesłów, de repente + presente, a los… minutos, total, que…",
  "Pues nada, era lunes, llovía a mares y yo llegaba tarde a una entrevista de trabajo. Había salido de casa sin paraguas, claro. En el metro, de repente, se para el tren y se apagan las luces. Al principio nadie dice nada; luego un señor empieza a contar chistes. A los veinte minutos el tren arranca y yo llego a la entrevista empapada. Abro la puerta y ¿quién está sentado detrás de la mesa? El señor de los chistes. Total, que me dieron el trabajo.",
  [
    "imperfecto (tło)",
    "pluscuamperfecto",
    "presente histórico w kulminacji",
    "znaczniki czasu",
    "total, que…",
  ],
  70,
  140,
  9,
);
b.write(
  "es-c1-u1a-write-reactions",
  "express",
  "Kolega pisze ci na czacie: „No sabes lo que me pasó ayer: me quedé encerrado en el ascensor dos horas”. Odpowiedz trzema albo czterema wiadomościami tak, jak zrobiłby to Hiszpan: zareaguj, dopytaj, skomentuj.",
  "Sprawdź: ¡no me digas! / ¡qué fuerte!, pytania ¿y qué hiciste? / ¿y cómo saliste?, komentarz na koniec.",
  "¡No me digas! ¿Dos horas? ¡Qué fuerte! ¿Y qué hiciste todo ese tiempo? ¿Estabas solo? ¿Y cómo saliste al final, llamaste a alguien? Yo me habría puesto a gritar. Eso te pasa por no subir andando, hombre.",
  ["reakcja", "co najmniej dwa pytania", "komentarz"],
  30,
  80,
  9,
);
planImages([
  {
    asset: "c1-u1-balcony.webp",
    prompt:
      "A sunny Saturday morning in a Valencia street of old four-storey buildings: a young blonde woman in teddy-bear pyjamas climbs down a red fire-brigade ladder from a small balcony full of potted plants, a fire engine below, neighbours in the street clapping and laughing, an elderly woman watching from a window across the street, photorealistic colour photograph, no text, no letters, no logos",
  },
]);
console.log("C1 1A", b.save(), "unit 1 total", renumber(1, C1));
