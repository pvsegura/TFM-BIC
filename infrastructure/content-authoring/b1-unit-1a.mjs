// Spanish for Polish speakers — B1 unit 1A (¡No os lo vais a creer! anecdotes, pluscuamperfecto) exercises.
//   node infrastructure/content-authoring/b1-unit-1a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u1-wedding.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(1, "es-b1-unit-1-anecdotes", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u1a-listen-what",
  "perceive",
  "Dialog: co przydarzyło się Piotrowi?",
  "Resulta que comí en la boda de otra pareja.",
  [
    "Zjadł obiad na weselu obcych ludzi.",
    "Pomylił dzień ślubu.",
    "Zgubił się w drodze i wrócił do domu.",
  ],
);
b.mc(
  "es-b1-u1a-listen-late",
  "perceive",
  "Dialog: dlaczego Piotr się spóźnił?",
  "Había muchísimo tráfico.",
  ["Był duży ruch na drodze.", "Zaspał.", "Zepsuł mu się samochód."],
);
b.mc(
  "es-b1-u1a-listen-arrival",
  "perceive",
  "Dialog: co się działo, kiedy Piotr przyjechał do hotelu?",
  "La ceremonia ya había terminado y los invitados estaban entrando en el salón.",
  ["Goście właśnie wchodzili na salę.", "Trwała ceremonia.", "Goście już wychodzili."],
);
b.tf(
  "es-b1-u1a-listen-parents",
  "perceive",
  "Dialog: Piotr dobrze znał rodziców Daniego.",
  "Solo había visto a sus padres una vez.",
  false,
);
b.mc(
  "es-b1-u1a-listen-notice",
  "perceive",
  "Dialog: kiedy Piotr zrozumiał, że jest na złym weselu?",
  "Entraron los novios. ¡Y el novio no era Dani!",
  ["Kiedy zobaczył pana młodego.", "Kiedy zadzwonił Dani.", "Kiedy kelner zapytał go o nazwisko."],
);
b.tf(
  "es-b1-u1a-listen-twice",
  "perceive",
  "Dialog: na weselu Daniego Piotr zjadł obiad drugi raz.",
  "Todavía no habían servido la comida. ¡Así que comí dos veces!",
  true,
);
b.order(
  "es-b1-u1a-listen-order",
  "perceive",
  "Ułóż wydarzenia w kolejności, w jakiej naprawdę nastąpiły.",
  "Opowieść cofa się w czasie, ale fakty mają jedną kolejność.",
  [
    "Termina la ceremonia.",
    "Piotr llega al hotel.",
    "Piotr come el primer plato.",
    "Entran los novios.",
    "Piotr encuentra a Dani.",
  ],
  " / ",
);
// CONECTAR
b.match(
  "es-b1-u1a-match-story",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "To drogowskazy opowieści: zapowiadają, co będzie dalej.",
  [
    ["resulta que", "okazało się, że"],
    ["de repente", "nagle"],
    ["al principio", "na początku"],
    ["al final", "w końcu"],
    ["así que", "więc"],
  ],
);
b.match(
  "es-b1-u1a-match-reactions",
  "connect",
  "Połącz fragment historii z najlepszą reakcją.",
  "Reakcja zależy od tego, czy słyszysz pech, ulgę, wstyd czy przerwaną opowieść.",
  [
    ["Perdí el móvil, pero me lo devolvieron.", "¡Menos mal!"],
    ["Llovió los siete días de mis vacaciones.", "¡Qué mala suerte!"],
    ["Llamé «mamá» a mi profesora.", "¡Qué vergüenza!"],
    ["Abrí la puerta y vi una sombra…", "¿Y entonces?"],
  ],
);
b.mc(
  "es-b1-u1a-equivocarse",
  "connect",
  "„Wsiadłam do złego pociągu.” Co wybierasz?",
  "Equivocarse de + rzeczownik bez rodzajnika.",
  ["Me equivoqué de tren.", "Equivoqué el tren malo.", "Me equivoqué al tren."],
);
b.mc(
  "es-b1-u1a-novios",
  "connect",
  "Na weselu ktoś mówi: Ahí están los novios. O kim mówi?",
  "W dniu ślubu to słowo oznacza parę, która bierze ślub.",
  ["O młodej parze.", "O nowych sąsiadach.", "O wszystkich gościach."],
);
b.gap(
  "es-b1-u1a-gap-connectors",
  "connect",
  "Uzupełnij: al principio, así que, de repente, resulta que.",
  "Przeczytaj całość: jedno wyrażenie zapowiada niespodziankę, inne skutek, inne nagły zwrot.",
  "¿Sabes qué me pasó ayer? ___ iba en el autobús y ___ oí mi nombre. ___ no reconocí a la chica, pero luego vi que era mi prima. No tenía prisa, ___ nos fuimos a tomar un café.",
  [["Resulta que"], ["de repente"], ["Al principio"], ["así que"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u1a-gap-haber",
  "structure",
  "Uzupełnij haber w imperfecto.",
  "Haber zgadza się z osobą, imiesłów się nie zmienia.",
  "Yo ya ___ comido. Tú ya ___ salido. Nosotros no ___ visto nada. Los invitados ___ llegado tarde.",
  [["había"], ["habías"], ["habíamos"], ["habían"]],
);
b.gap(
  "es-b1-u1a-gap-participles",
  "structure",
  "Uzupełnij imiesłowem: hacer, romper, decir, volver.",
  "Te cztery imiesłowy są nieregularne.",
  "Todavía no había ___ la maleta. El niño había ___ un vaso. Nadie me había ___ nada. Mis padres ya habían ___ a casa.",
  [["hecho"], ["roto"], ["dicho"], ["vuelto"]],
);
b.mc(
  "es-b1-u1a-already-left",
  "structure",
  "„Kiedy dotarliśmy na dworzec, pociąg już odjechał.” Co wybierasz?",
  "Odjazd był wcześniejszy niż przyjście na dworzec.",
  [
    "Cuando llegamos a la estación, el tren ya había salido.",
    "Cuando llegamos a la estación, el tren ya salió.",
    "Cuando habíamos llegado a la estación, el tren ya salía.",
  ],
);
b.mc(
  "es-b1-u1a-two-meanings",
  "structure",
  "Cuando entró la novia, los invitados se levantaron. Co było najpierw?",
  "Dwa razy indefinido: wydarzenia idą po kolei.",
  [
    "Weszła panna młoda, potem goście wstali.",
    "Goście wstali, potem weszła panna młoda.",
    "Nie da się tego ustalić.",
  ],
);
b.mc(
  "es-b1-u1a-two-meanings-b",
  "structure",
  "Cuando entró la novia, los invitados ya se habían levantado. Co było najpierw?",
  "Pluscuamperfecto cofa nas do wcześniejszego zdarzenia.",
  [
    "Goście wstali, potem weszła panna młoda.",
    "Weszła panna młoda, potem goście wstali.",
    "Wszystko stało się w tej samej chwili.",
  ],
);
b.mc(
  "es-b1-u1a-pronoun",
  "structure",
  "„Zostawiłam go w taksówce” (parasol, zanim przyszłam). Co wybierasz?",
  "Zaimek stoi przed haber, a haber i imiesłów trzymają się razem.",
  ["Lo había dejado en el taxi.", "Había lo dejado en el taxi.", "Había dejadolo en el taxi."],
);
b.mc(
  "es-b1-u1a-habia-hay",
  "structure",
  "W którym zdaniu había znaczy „były”?",
  "Bezosobowe había łączy się z rzeczownikiem, a nie z imiesłowem.",
  ["Había dos bodas en el hotel.", "Había comido en el hotel.", "Ya había salido del hotel."],
);
b.gap(
  "es-b1-u1a-gap-cause",
  "structure",
  "Uzupełnij w pluscuamperfecto: olvidar (yo), dormir (ella), estudiar (nosotros).",
  "Po porque cofasz się do wcześniejszej przyczyny.",
  "No pude entrar porque ___ las llaves. Estaba cansada porque no ___ nada. Aprobamos el examen porque ___ mucho.",
  [["había olvidado"], ["había dormido"], ["habíamos estudiado"]],
);
b.gap(
  "es-b1-u1a-gap-story",
  "structure",
  "Uzupełnij: caminar (yo, estaba + gerundio), empezar (indefinido), tener (yo, imperfecto), dejar (yo, pluscuamperfecto).",
  "Czynność w trakcie, nagłe wydarzenie, tło i cofnięcie się do przyczyny.",
  "___ por el centro cuando, de repente, ___ a llover. No ___ paraguas porque lo ___ en la oficina.",
  [["Estaba caminando"], ["empezó"], ["tenía"], ["había dejado"]],
);
b.mc(
  "es-b1-u1a-interrupt",
  "structure",
  "Wybierz poprawne zdanie.",
  "Trwającą czynność przerywa jedno krótkie wydarzenie.",
  [
    "Me estaba duchando cuando sonó el teléfono.",
    "Me duché cuando sonaba el teléfono de repente.",
    "Me había duchado cuando estaba sonando de repente.",
  ],
);
b.order(
  "es-b1-u1a-order-not-yet",
  "structure",
  "Ułóż: Jeszcze nie podali obiadu.",
  "Todavía no stoi przed haber.",
  ["Todavía", "no", "habían", "servido", "la comida."],
);
// TRANSFORMAR
b.ta(
  "es-b1-u1a-join-film",
  "transform",
  "Połącz zdania, zacznij od Cuando llegué: La película empezó a las ocho. Yo llegué a las ocho y diez. (użyj ya)",
  "Film zaczął się wcześniej: empezar w pluscuamperfecto.",
  [
    "Cuando llegué, la película ya había empezado.",
    "Cuando llegué, ya había empezado la película.",
  ],
);
b.ta(
  "es-b1-u1a-join-cause",
  "transform",
  "Połącz zdania za pomocą porque: Perdí el avión. Me equivoqué de puerta antes.",
  "Przyczyna jest wcześniejsza niż skutek.",
  ["Perdí el avión porque me había equivocado de puerta."],
);
b.ta(
  "es-b1-u1a-translate-never",
  "transform",
  "Napisz po hiszpańsku: Nigdy wcześniej nie widziałem morza. (zacznij od Nunca)",
  "Nunca na początku zdania zastępuje no.",
  [
    "Nunca había visto el mar.",
    "Nunca antes había visto el mar.",
    "Nunca había visto el mar antes.",
  ],
);
b.ta(
  "es-b1-u1a-translate-floor",
  "transform",
  "Napisz po hiszpańsku: Pomyliłam piętro. (indefinido)",
  "Piso albo planta, bez rodzajnika.",
  ["Me equivoqué de piso.", "Me equivoqué de planta."],
);
b.ta(
  "es-b1-u1a-translate-sleeping",
  "transform",
  "Napisz po hiszpańsku: Spałem, kiedy zadzwoniłaś.",
  "Czynność w trakcie + jedno wydarzenie.",
  [
    "Estaba durmiendo cuando llamaste.",
    "Estaba durmiendo cuando me llamaste.",
    "Dormía cuando llamaste.",
    "Dormía cuando me llamaste.",
    "Cuando llamaste, estaba durmiendo.",
    "Cuando me llamaste, estaba durmiendo.",
  ],
);
// SONAR
b.mc(
  "es-b1-u1a-sound-syllables",
  "sound",
  "Ile sylab ma había?",
  "Tylda na í rozdziela samogłoski.",
  ["Trzy.", "Dwie.", "Cztery."],
);
b.mc(
  "es-b1-u1a-sound-hacia",
  "sound",
  "Które słowo ma dwie sylaby?",
  "Bez tyldy ia tworzy jedną sylabę.",
  ["hacia", "hacía", "María"],
);
b.gap(
  "es-b1-u1a-sound-tilde",
  "sound",
  "Wybierz i wpisz: hacia czy hacía? sabia czy sabía?",
  "Sprawdź, czy potrzebujesz czasownika, czy innego słowa.",
  "___ mucho calor. Caminamos ___ la playa. Yo no lo ___. Mi abuela es una mujer muy ___.",
  [["Hacía"], ["hacia"], ["sabía"], ["sabia"]],
);
// CULTURA
b.mc(
  "es-b1-u1a-culture-listen",
  "culture",
  "Opowiadasz coś Hiszpanom, a oni co chwilę wtrącają ¡no me digas! i ¿y entonces? Co to znaczy?",
  "Wtrącenia pokazują zaangażowanie słuchacza.",
  ["Historia ich wciągnęła.", "Chcą zmienić temat.", "Nie wierzą w ani jedno słowo i są źli."],
);
b.mc(
  "es-b1-u1a-read-suitcase",
  "culture",
  "Tekst La maleta equivocada: skąd mężczyzna miał numer Sofíi?",
  "Había encontrado dentro una tarjeta con el nombre y el móvil de Sofía.",
  ["Z wizytówki w jej walizce.", "Od linii lotniczych.", "Od recepcjonistki w hotelu."],
);
b.tf(
  "es-b1-u1a-read-nougat",
  "culture",
  "Tekst La maleta equivocada: mężczyzna kupił turrón specjalnie dla Sofíi.",
  "Lo había comprado para sus nietos italianos.",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u1a-write-anecdote",
  "express",
  "Napisz anegdotę o pomyłce albo pechowym dniu (prawdziwą lub zmyśloną). Użyj wszystkich czterech czasów z lekcji.",
  "Sprawdź: początek (Resulta que…), tło w imperfecto, estaba + gerundio, zwrot z de repente, co najmniej dwa razy pluscuamperfecto, puenta.",
  "¡No os lo vais a creer! Resulta que el lunes tenía una reunión muy importante. Llovía y yo iba tarde, porque no había oído el despertador. Cuando llegué a la oficina, no había nadie. Me senté y esperé. Estaba leyendo mis notas cuando, de repente, entró la señora de la limpieza y me preguntó: «¿Qué hace usted aquí? ¡Hoy es fiesta!». Lo había olvidado completamente. Al principio me enfadé, pero al final volví a casa y dormí hasta las doce.",
  ["wstęp i tło w imperfecto", "zwrot akcji w indefinido", "dwa razy pluscuamperfecto", "puenta"],
  70,
  150,
  11,
);
b.write(
  "es-b1-u1a-write-dialogue",
  "express",
  "Napisz dialog: kolega opowiada, jak zgubił i odzyskał portfel, a ty reagujesz co najmniej cztery razy.",
  "Sprawdź: reakcje pasują do treści, a opowiadający cofa się w czasie za pomocą había + imiesłów.",
  "— ¿Sabes qué me pasó ayer? Perdí la cartera. — ¡No me digas! ¿Dónde? — No lo sabía. Fui a pagar el café y no la tenía. — ¡Qué vergüenza! ¿Y qué hiciste? — Volví a la panadería, porque había estado allí antes. — ¿Y entonces? — La había dejado encima del mostrador y la dependienta me la había guardado. — ¡Menos mal!",
  ["cztery reakcje", "pluscuamperfecto", "szczęśliwe zakończenie"],
  45,
  120,
  9,
);
console.log("B1 1A", b.save(), "unit 1 total", renumber(1, B1));

planImages([
  {
    asset: "b1-u1-wedding.webp",
    prompt:
      "A young man in a dark suit sitting at a wedding banquet table with an embarrassed, confused smile, surrounded by laughing guests of different ages, a bride and groom standing in the background looking at him in surprise, elegant hotel dining room with flowers and white tablecloths, warm light, photorealistic colour photograph, no text, no letters, no numbers, no menus, no name cards, no logos",
  },
]);
