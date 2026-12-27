// Spanish for Polish speakers — C2 unit 1A (¿Quién lo cuenta?: kinds of narrator, estilo indirecto libre) exercises.
//   node infrastructure/content-authoring/c2-unit-1a.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u1-club.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(1, "es-c2-unit-1-narrators", 0, C2);
// PERCIBIR
b.mc(
  "es-c2-u1a-listen-story",
  "perceive",
  "Dialog: co jest niezwykłego w opowiadaniu, które czyta klub?",
  "Sin firma.",
  ["Nie wiadomo, kto je napisał.", "Jest napisane po walencku.", "Brakuje w nim zakończenia."],
);
b.mc("es-c2-u1a-listen-slip", "perceive", "Dialog: czym zdradza się Amparo?", "Jedno słowo.", [
  "Mówi „jestem” zamiast „jest”.",
  "Przynosi pelargonie na spotkanie.",
  "Zna zakończenie na pamięć.",
]);
b.mc(
  "es-c2-u1a-listen-voice",
  "perceive",
  "Dialog: do kogo według profesor Vidal należy pues mañana?",
  "Głos się wślizgnął.",
  ["Do Amelii", "Do narratora", "Do czytelnika"],
);
b.mc(
  "es-c2-u1a-listen-spy",
  "perceive",
  "Dialog: jak bohaterka nazywa swoje podsłuchiwanie?",
  "Usprawiedliwienie.",
  ["Zdobywaniem informacji", "Pomaganiem sąsiadom", "Zwykłą nudą"],
);
b.mc(
  "es-c2-u1a-listen-author",
  "perceive",
  "Dialog: kto okazuje się autorką?",
  "Bajó sin hacer ruido.",
  ["Cicha sąsiadka z szóstego piętra", "Profesor Vidal", "Rosa, żona Carlosa"],
);
b.tf(
  "es-c2-u1a-listen-compliment",
  "perceive",
  "Dialog: ostatnie zdanie profesor Vidal ma pocieszyć i rozbawić Amparo.",
  "Enhorabuena.",
  true,
);
// CONECTAR
b.match(
  "es-c2-u1a-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Klub czytelniczy.",
  [
    ["las comillas", "cudzysłów"],
    ["una pista", "wskazówka"],
    ["pegar la oreja", "podsłuchiwać"],
    ["tomar apuntes", "robić notatki"],
  ],
);
b.mc(
  "es-c2-u1a-personaje",
  "connect",
  "O bohaterce powieści: Anna es ___.",
  "Stały rodzaj gramatyczny.",
  ["un personaje inolvidable", "una personaje inolvidable", "una personaja inolvidable"],
);
b.mc(
  "es-c2-u1a-cuentos",
  "connect",
  "No me vengas con cuentos. Kiedy to mówisz?",
  "Nie o literaturze.",
  [
    "Gdy nie wierzysz w czyjąś wymówkę",
    "Gdy dziecko prosi o bajkę",
    "Gdy oddajesz książkę do biblioteki",
  ],
);
b.mc(
  "es-c2-u1a-faltaria",
  "connect",
  "—¿Puedo sentarme aquí? —¡Faltaría más! Co słyszysz?",
  "Drugi odcień, serdeczny.",
  ["Ależ oczywiście, proszę!", "Wykluczone!", "Jeszcze czego brakuje?"],
);
// ESTRUCTURAR
b.mc(
  "es-c2-u1a-omniscient",
  "structure",
  "Który narrator pisze: Nadie sospechaba que Marta mentía, ni siquiera ella misma?",
  "Wie, co kryje się w głowach.",
  ["omnisciente", "testigo", "protagonista"],
);
b.mc(
  "es-c2-u1a-witness",
  "structure",
  "Które zdanie napisał narrador testigo?",
  "Zna tylko to, co widać.",
  [
    "La vi salir llorando; nunca supe por qué.",
    "Salió llorando porque recordaba a su padre.",
    "Salí llorando y no me volví.",
  ],
);
b.mc(
  "es-c2-u1a-unreliable",
  "structure",
  "Dlaczego nie ufamy narratorowi: Soy muy ordenado. Tardé tres días en encontrar la cama?",
  "Fakty przeczą słowom.",
  ["Bo sam sobie zaprzecza.", "Bo mówi w trzeciej osobie.", "Bo wie za dużo."],
);
b.mc(
  "es-c2-u1a-find-fid",
  "structure",
  "W którym fragmencie jest estilo indirecto libre?",
  "Bez que i bez cudzysłowu.",
  [
    "Abrió la nevera. ¿Quién se había comido el flan?",
    "Abrió la nevera y preguntó quién se había comido el flan.",
    "Abrió la nevera y gritó: «¿Quién se ha comido el flan?».",
  ],
);
b.mc(
  "es-c2-u1a-future",
  "structure",
  "Myśl: „Mañana lo llamaré”. W indirecto libre: ___",
  "Czas się cofa, przysłówek nie.",
  ["Mañana lo llamaría.", "Mañana lo llamaré.", "Al día siguiente dijo que lo llamaría."],
);
b.mc(
  "es-c2-u1a-order",
  "structure",
  "Myśl: „¡Que venga él!”. W indirecto libre: ___",
  "Rozkaz też się cofa.",
  ["¡Que viniera él!", "¡Que venía él!", "¡Que vendrá él!"],
);
b.mc(
  "es-c2-u1a-monologue",
  "structure",
  "Cerró la puerta. ¿Qué he hecho? ¿Por qué no me callo nunca? Co to za technika?",
  "Pierwsza osoba.",
  ["monolog wewnętrzny", "estilo indirecto", "estilo indirecto libre"],
);
b.match(
  "es-c2-u1a-match-traces",
  "structure",
  "Połącz ślad w tekście z tym, do kogo należy.",
  "Dwa głosy w jednym zdaniu.",
  [
    ["trzecia osoba", "narrator"],
    ["potoczne pues", "postać"],
    ["que i cudzysłów", "żaden z nich, znikają"],
    ["wiedza o przyszłości", "narrator wszechwiedzący"],
  ],
);
b.gap(
  "es-c2-u1a-gap-shift",
  "structure",
  "Przekształć myśli w indirecto libre. Myśl: „¿Dónde está mi paraguas? Lo dejé aquí. Mañana compraré otro”.",
  "Imperfecto, pluscuamperfecto, condicional.",
  "Miró a su alrededor. ¿Dónde ___ su paraguas? Lo ___ ___ aquí. Mañana ___ otro.",
  [["estaba"], ["había"], ["dejado"], ["compraría"]],
);
b.gap(
  "es-c2-u1a-gap-styles",
  "structure",
  "Uzupełnij nazwy stylów: directo, indirecto, libre.",
  "Cudzysłów, spójnik albo nic.",
  "«Estoy harta», dijo: estilo ___. Dijo que estaba harta: estilo ___. Colgó. Estaba harta, sí, harta: estilo indirecto ___.",
  [["directo"], ["indirecto"], ["libre"]],
);
b.tf(
  "es-c2-u1a-author",
  "structure",
  "Jeśli narrator w pierwszej osobie chwali kradzież, to znaczy, że autor popiera kradzież.",
  "Trzy różne instancje.",
  false,
);
b.order(
  "es-c2-u1a-order-scene",
  "structure",
  "Ułóż scenę: gest, pytanie, wymówka, zdanie narratora, który wie więcej.",
  "Narrator ma ostatnie słowo.",
  [
    "Raúl miró el teléfono.",
    "¿Por qué no llamaba ella?",
    "Estaría ocupada, claro.",
    "No sabía que el teléfono llevaba dos días sin línea.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-c2-u1a-to-free-1",
  "transform",
  "Zamień na indirecto libre (samo pytanie): Se preguntó: «¿Quién me ha escrito?».",
  "Trzecia osoba, pluscuamperfecto.",
  ["¿Quién le había escrito?", "¿Quién le habría escrito?"],
);
b.ta(
  "es-c2-u1a-to-free-2",
  "transform",
  "Zamień na indirecto libre (samą myśl): Pensó: «Mañana me quedo en casa».",
  "Mañana zostaje.",
  ["Mañana se quedaba en casa.", "Mañana se quedaría en casa."],
);
b.ta(
  "es-c2-u1a-to-direct",
  "transform",
  "Odtwórz myśl postaci w pierwszej osobie, bez cudzysłowu: ¡Qué cansada estaba!",
  "Czas teraźniejszy.",
  ["¡Qué cansada estoy!"],
);
b.ta(
  "es-c2-u1a-to-indirect",
  "transform",
  "Zamień na zwykłą mowę zależną, zacznij od Pensó que: Mañana todo sería distinto.",
  "Zmienia się okolicznik czasu.",
  ["Pensó que al día siguiente todo sería distinto."],
);
b.ta(
  "es-c2-u1a-to-omniscient",
  "transform",
  "Zmień narratora z protagonista na trzecią osobę: Abrí la carta y me temblaron las manos.",
  "Czasownik i zaimek.",
  ["Abrió la carta y le temblaron las manos."],
);
b.ta(
  "es-c2-u1a-fix-that",
  "transform",
  "Popraw na indirecto libre, usuń Pensó que: Pensó que ¿cuándo acabaría aquello?",
  "Zostaje samo pytanie.",
  ["¿Cuándo acabaría aquello?"],
);
// SONAR
b.mc(
  "es-c2-u1a-sound-voices",
  "sound",
  "Jak zaznaczysz na głos przejście od narratora do myśli postaci?",
  "Bez dodawania słów.",
  [
    "Zmienisz tempo i barwę głosu.",
    "Powiesz „otworzyć cudzysłów”.",
    "Zrobisz długą pauzę na oddech.",
  ],
);
b.mc(
  "es-c2-u1a-sound-faltaria",
  "sound",
  "Na którą sylabę pada akcent w faltaría?",
  "Znak graficzny.",
  ["rí", "fal", "a"],
);
b.tf(
  "es-c2-u1a-sound-neutral",
  "sound",
  "Zdanie wszechwiedzącego narratora czytamy zwykle bardziej równo niż myśli zdenerwowanej postaci.",
  "Dwie melodie.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u1a-culture-irony",
  "culture",
  "Opowiadanie „El sexto”: na czym polega ironia zakończenia?",
  "Qué señora tan sosa.",
  [
    "Amelia lekceważy kobietę, która od lat ją opisuje.",
    "Amelia sama jest autorką opowiadania.",
    "Sąsiadka nie potrafi pisać.",
  ],
);
b.mc("es-c2-u1a-culture-regenta", "culture", "Kto napisał powieść «La Regenta»?", "Pseudonim.", [
  "Leopoldo Alas „Clarín”",
  "Benito Pérez Galdós",
  "Miguel de Cervantes",
]);
b.tf(
  "es-c2-u1a-culture-quixote",
  "culture",
  "W „Don Kichocie” historia ma pochodzić z rękopisu arabskiego historyka.",
  "Cide Hamete Benengeli.",
  true,
);
// EXPRESAR
b.write(
  "es-c2-u1a-write-scene",
  "express",
  "Napisz scenę w trzeciej osobie: ktoś czeka na rozmowę o pracę. Co najmniej trzy myśli oddaj w estilo indirecto libre, bez pensó, a ostatnie zdanie niech należy do narratora, który wie więcej.",
  "Sprawdź: gest przed myślą, czasy cofnięte, mañana albo aquí na swoim miejscu, pointa narratora.",
  "Tomás se ajustó la corbata por quinta vez. ¿Quién le mandaba a él ponerse corbata? La chica de enfrente leía tranquila. Seguro que hablaba cuatro idiomas. Pues él también hablaba cuatro, si contaba el valenciano y los insultos en alemán. Miró la puerta. ¡Que saliera alguien de una vez! Mañana, pasara lo que pasara, dormiría hasta las once. La chica cerró el libro, se levantó y le tendió la mano. Llevaba veinte minutos observándolo, y el puesto ya era suyo.",
  ["indirecto libre", "czasy i okoliczniki", "pointa"],
  55,
  150,
  10,
);
b.write(
  "es-c2-u1a-write-unreliable",
  "express",
  "Daj głos niewiarygodnemu narratorowi: w pierwszej osobie zapewnia, że jest kimś (cierpliwym, skromnym, odważnym), a fakty mówią co innego.",
  "Sprawdź: narrator nie wie, że się zdradza; co najmniej trzy fakty przeczą słowom; żadnego komentarza od autora.",
  "Si algo me define, es la paciencia. Ayer, sin ir más lejos, esperé en la cola del banco casi cuatro minutos. Solo suspiré once veces, y muy bajito. A la anciana de delante le expliqué con cariño que las monedas ya se inventaron contadas. No me lo agradeció, pero yo no guardo rencor: apunté su nombre y ya está. Luego el cajero me pidió que bajara la voz. ¡A mí, que nunca la levanto! Por suerte, el guardia fue muy amable y me acompañó hasta la calle.",
  ["głos narratora", "ironia", "poprawność"],
  55,
  150,
  10,
);
planImages([
  {
    asset: "c2-u1-club.webp",
    prompt:
      "Reading club in a neighbourhood library in Valencia on an October evening: an energetic woman in her late sixties stands up indignantly holding some stapled pages (text not readable), a man in his late forties laughs, a young blonde woman covers her mouth, a woman professor in her sixties with grey hair and glasses smiles calmly, and in the back corner a tiny quiet elderly lady with a blue notebook looks down with a secret smile, bookshelves, warm lamps, comic mood, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C2 1A", b.save(), "unit 1 total", renumber(1, C2));
