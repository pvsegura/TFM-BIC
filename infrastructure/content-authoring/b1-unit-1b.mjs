// Spanish for Polish speakers — B1 unit 1B (Pasos en la cocina: linking a story, estuve + gerundio, iba a) exercises.
//   node infrastructure/content-authoring/b1-unit-1b.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u1-goat.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(1, "es-b1-unit-1-mystery", 400, B1);
// PERCIBIR
b.mc(
  "es-b1-u1b-listen-place",
  "perceive",
  "Dialog: dlaczego Ola i Javier nie mogli zadzwonić do właściciela?",
  "Seguíamos sin cobertura.",
  ["Nie było zasięgu.", "Zgubili telefony.", "Nie mieli jego numeru."],
);
b.mc(
  "es-b1-u1b-listen-missing",
  "perceive",
  "Dialog: co zniknęło pierwszej nocy?",
  "El pan que habíamos dejado en la mesa había desaparecido.",
  ["Chleb.", "Ser.", "Latarka."],
);
b.tf(
  "es-b1-u1b-listen-asleep",
  "perceive",
  "Dialog: Javier pierwszy usłyszał kroki i obudził Olę.",
  "Yo ya me había dormido. Ola me despertó.",
  false,
);
b.mc(
  "es-b1-u1b-listen-second",
  "perceive",
  "Dialog: co zrobili drugiej nocy?",
  "Nos escondimos detrás de la puerta con una linterna.",
  ["Czekali w ukryciu.", "Wrócili do Walencji.", "Spali w samochodzie."],
);
b.mc(
  "es-b1-u1b-listen-entrance",
  "perceive",
  "Dialog: którędy koza wchodziła do domu?",
  "Por una puertecita que había detrás de la leña.",
  ["Małymi drzwiczkami, których nikt nie zauważył.", "Oknem w salonie.", "Głównymi drzwiami."],
);
b.mc(
  "es-b1-u1b-listen-why",
  "perceive",
  "Dialog: dlaczego koza przychodziła właśnie do kuchni?",
  "Antes, la cocina era el establo, y la cabra había nacido allí.",
  ["Tam się urodziła.", "Właściciel zostawiał jej tam jedzenie.", "Uciekała przed psem."],
);
// CONECTAR
b.match(
  "es-b1-u1b-match-night",
  "connect",
  "Połącz słowa z tłumaczeniem.",
  "To słownictwo strasznej nocy.",
  [
    ["la cobertura", "zasięg"],
    ["los pasos", "kroki"],
    ["la linterna", "latarka"],
    ["desaparecer", "zniknąć"],
    ["esconderse", "schować się"],
  ],
);
b.match(
  "es-b1-u1b-match-linkers",
  "connect",
  "Połącz łączniki z tłumaczeniem.",
  "Każdy z nich ustawia wydarzenia w czasie.",
  [
    ["mientras", "podczas gdy"],
    ["en cuanto", "gdy tylko"],
    ["hasta que", "aż"],
    ["antes de", "zanim"],
    ["al día siguiente", "następnego dnia"],
  ],
);
b.mc(
  "es-b1-u1b-all-ears",
  "connect",
  "Marta mówi: Soy toda oídos. Co to znaczy?",
  "Dosłownie: jestem cała uszami.",
  ["Słucham bardzo uważnie.", "Bolą mnie uszy.", "Nic nie słyszę."],
);
b.gap(
  "es-b1-u1b-gap-vocab",
  "connect",
  "Uzupełnij: cobertura, leña, linterna, ruido.",
  "Zasięg, opał, światło i dźwięk.",
  "Se fue la luz y encendí la ___. Aquí no puedo llamar, no hay ___. Hacía frío y traje ___ para el fuego. De repente oímos un ___ muy fuerte.",
  [["linterna"], ["cobertura"], ["leña"], ["ruido"]],
);
// ESTRUCTURAR
b.mc(
  "es-b1-u1b-estuve-hours",
  "structure",
  "„Czekałem na ciebie dwie godziny.” (już nie czekam) Co wybierasz?",
  "Podany czas trwania zamyka czynność.",
  [
    "Estuve esperándote dos horas.",
    "Estaba esperándote dos horas.",
    "Estoy esperándote dos horas.",
  ],
);
b.gap(
  "es-b1-u1b-gap-estaba-estuve",
  "structure",
  "Uzupełnij estar (yo): estaba albo estuve.",
  "Szukaj granicy w czasie: toda la tarde, hasta las diez. Jeśli jej nie ma, a coś przerywa, czynność jest w toku.",
  "Ayer ___ estudiando toda la tarde. ___ cocinando cuando se fue la luz. El sábado ___ bailando hasta las cuatro.",
  [["estuve"], ["Estaba"], ["estuve"]],
);
b.mc(
  "es-b1-u1b-punto-de",
  "structure",
  "„Już miałam wyjść, kiedy zadzwonił telefon.” Co wybierasz?",
  "Ostatnia chwila przed wydarzeniem, w imperfecto.",
  [
    "Estaba a punto de salir cuando sonó el teléfono.",
    "Estaba a punto de salía cuando sonó el teléfono.",
    "Estuve en el punto de salir cuando sonaba el teléfono.",
  ],
);
b.mc(
  "es-b1-u1b-iba-a",
  "structure",
  "Iba a llamarte, pero me quedé sin batería. Czy ta osoba zadzwoniła?",
  "Iba a opisuje zamiar, a pero mówi, co go zatrzymało.",
  ["Nie, tylko miała taki zamiar.", "Tak, ale krótko.", "Tak, a potem rozładował się telefon."],
);
b.gap(
  "es-b1-u1b-gap-iba",
  "structure",
  "Uzupełnij ir w imperfecto (iba a + bezokolicznik).",
  "Iba, ibas, iba, íbamos, ibais, iban.",
  "Yo ___ a salir, pero empezó a llover. Nosotros ___ a cenar fuera, pero estaba todo cerrado. Mis padres ___ a venir el lunes, pero perdieron el tren.",
  [["iba"], ["íbamos"], ["iban"]],
);
b.mc(
  "es-b1-u1b-after-dinner",
  "structure",
  "„Po kolacji wyszliśmy do ogrodu.” Co wybierasz?",
  "Po przyimku de stoi bezokolicznik.",
  [
    "Después de cenar, salimos al jardín.",
    "Después de cenamos, salimos al jardín.",
    "Después cenar, salimos al jardín.",
  ],
);
b.gap(
  "es-b1-u1b-gap-infinitive",
  "structure",
  "Uzupełnij bezokolicznikiem z zaimkiem: acostarse (yo), ver (a ella), ducharse (nosotros).",
  "Zaimek dokleja się do bezokolicznika i zgadza się z osobą.",
  "Siempre leo un poco antes de ___. Al ___, la reconocí enseguida. Después de ___, bajamos a desayunar.",
  [["acostarme"], ["verla"], ["ducharnos"]],
);
b.gap(
  "es-b1-u1b-gap-linkers",
  "structure",
  "Uzupełnij: mientras, en cuanto, hasta que, al.",
  "Tło w toku, pierwsza chwila, granica końcowa i łącznik z bezokolicznikiem.",
  "___ yo cocinaba, Pablo ponía la mesa. ___ abrí la puerta, el gato salió corriendo. Esperamos en el bar ___ dejó de llover. ___ abrir la nevera, vi que no quedaba leche.",
  [["Mientras"], ["En cuanto", "Cuando"], ["hasta que"], ["Al"]],
);
b.mc(
  "es-b1-u1b-relative",
  "structure",
  "Wybierz zdanie, które łączy oba: Había dejado las llaves en la mesa. Las llaves habían desaparecido.",
  "Que łączy rzecz z informacją o niej, a zaimek las już nie jest potrzebny.",
  [
    "Las llaves que había dejado en la mesa habían desaparecido.",
    "Las llaves que las había dejado en la mesa habían desaparecido.",
    "Las llaves había dejado en la mesa que habían desaparecido.",
  ],
);
b.order(
  "es-b1-u1b-order-until",
  "structure",
  "Ułóż: Zostaliśmy tam, aż zrobiło się jasno.",
  "Główne zdanie, a potem granica z hasta que.",
  ["Nos quedamos", "allí", "hasta que", "se hizo", "de día."],
);
b.gap(
  "es-b1-u1b-gap-story",
  "structure",
  "Uzupełnij: viajar (nosotros, estaba + gerundio), pararse (el tren, indefinido), dormirse (yo, pluscuamperfecto), esperar (nosotros, estuve + gerundio).",
  "W toku, nagłe wydarzenie, coś wcześniejszego i czynność z podanym czasem.",
  "___ a Teruel cuando, de repente, ___ el tren. Yo no oí nada porque ___. Al final ___ dos horas en medio del campo.",
  [["Estábamos viajando"], ["se paró"], ["me había dormido"], ["estuvimos esperando"]],
);
b.mc(
  "es-b1-u1b-mientras",
  "structure",
  "„Kiedy ja spałem, ktoś wszedł do domu.” Co wybierasz?",
  "Tło w toku po mientras, a jedno wydarzenie w drugiej części.",
  [
    "Mientras yo dormía, alguien entró en casa.",
    "Mientras yo dormí, alguien entraba en casa.",
    "Mientras dormir, alguien entró en casa.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u1b-join-before",
  "transform",
  "Połącz zdania, zacznij od Antes de: Cerré las ventanas. Luego salí de casa.",
  "Wcześniejsza czynność zostaje w indefinido, późniejsza idzie w bezokoliczniku.",
  [
    "Antes de salir de casa, cerré las ventanas.",
    "Antes de salir de casa cerré las ventanas.",
    "Antes de salir, cerré las ventanas.",
  ],
);
b.ta(
  "es-b1-u1b-join-after",
  "transform",
  "Połącz zdania, zacznij od Después de: Comimos. Dimos un paseo.",
  "Ta sama osoba: bezokolicznik.",
  ["Después de comer, dimos un paseo.", "Después de comer dimos un paseo."],
);
b.ta(
  "es-b1-u1b-join-al",
  "transform",
  "Połącz zdania, zacznij od Al: Llegué a casa. Vi una luz en la cocina.",
  "Al + bezokolicznik oznacza tę samą chwilę.",
  ["Al llegar a casa, vi una luz en la cocina.", "Al llegar a casa vi una luz en la cocina."],
);
b.ta(
  "es-b1-u1b-translate-rain",
  "transform",
  "Napisz po hiszpańsku: Mieliśmy iść na plażę, ale zaczęło padać.",
  "Niezrealizowany plan: ir a w imperfecto.",
  ["Íbamos a ir a la playa, pero empezó a llover.", "Íbamos a ir a la playa pero empezó a llover."],
);
b.ta(
  "es-b1-u1b-translate-night",
  "transform",
  "Napisz po hiszpańsku: Czytałam całą noc. (estar + gerundio)",
  "Cała noc to zamknięty czas.",
  ["Estuve leyendo toda la noche.", "Estuve toda la noche leyendo."],
);
b.ta(
  "es-b1-u1b-translate-soon",
  "transform",
  "Napisz po hiszpańsku: Gdy tylko go zobaczyłem, zrozumiałem wszystko. (użyj en cuanto i lo … todo)",
  "Dwa razy indefinido: ver i entender.",
  [
    "En cuanto lo vi, lo entendí todo.",
    "En cuanto le vi, lo entendí todo.",
    "Lo entendí todo en cuanto lo vi.",
  ],
);
// SONAR
b.mc(
  "es-b1-u1b-sound-up",
  "sound",
  "Mientras esperábamos, oímos los pasos. Jak brzmi głos na końcu pierwszej części?",
  "Melodia zapowiada, że zdanie jeszcze trwa.",
  ["Idzie w górę.", "Opada jak na końcu zdania.", "Znika, nie ma żadnej pauzy."],
);
b.mc(
  "es-b1-u1b-sound-pause",
  "sound",
  "Gdzie najlepiej zrobić pauzę? (znak |)",
  "Pauza oddziela całe grupy słów.",
  [
    "Al entrar en la cocina | vi una sombra.",
    "Al entrar en la | cocina vi una sombra.",
    "Al | entrar en la cocina vi una | sombra.",
  ],
);
b.tf(
  "es-b1-u1b-sound-link",
  "sound",
  "W a punto de dormirme po każdym słowie robimy krótką pauzę.",
  "Wewnątrz grupy słowa łączą się płynnie.",
  false,
);
// CULTURA
b.mc(
  "es-b1-u1b-read-years",
  "culture",
  "Los amantes de Teruel: dlaczego Diego wyjechał?",
  "Se fue a la guerra para hacer fortuna.",
  [
    "Chciał zdobyć majątek, żeby móc poślubić Isabel.",
    "Isabel go o to poprosiła.",
    "Pokłócił się ze swoim ojcem.",
  ],
);
b.order(
  "es-b1-u1b-read-order",
  "culture",
  "Los amantes de Teruel: ułóż wydarzenia w kolejności.",
  "Zwróć uwagę na cuando terminó el plazo, ese mismo día i al día siguiente.",
  [
    "Diego se va a la guerra.",
    "Isabel se casa con otro.",
    "Diego le pide un beso.",
    "Isabel besa a Diego en el funeral.",
  ],
  " / ",
);
b.mc(
  "es-b1-u1b-culture-tale",
  "culture",
  "Jak kończy się wiele hiszpańskich bajek?",
  "W zakończeniu pojawiają się kuropatwy, głównie dla rymu.",
  ["…y vivieron felices y comieron perdices.", "Érase una vez…", "Soy todo oídos."],
);
// EXPRESAR
b.write(
  "es-b1-u1b-write-mystery",
  "express",
  "Napisz krótką historię z tajemnicą i niespodziewanym rozwiązaniem. Użyj co najmniej pięciu łączników z lekcji.",
  "Sprawdź: tło w imperfecto, iba a… albo estaba a punto de…, estuve + gerundio z czasem trwania, mientras / en cuanto / hasta que / al…, rozwiązanie w pluscuamperfecto.",
  "Era una noche de invierno y yo estaba sola en casa. Después de cenar, estuve viendo una película hasta las doce. Estaba a punto de acostarme cuando oí una voz en el salón. Al principio me quedé quieta. Mientras buscaba el móvil, la voz empezó a cantar. En cuanto abrí la puerta, lo entendí todo: el robot aspirador había encendido la radio al pasar por debajo de la mesa. Me reí tanto que no pude dormir hasta que se hizo de día.",
  [
    "tło w imperfecto",
    "iba a… albo estaba a punto de…",
    "pięć łączników",
    "rozwiązanie w pluscuamperfecto",
  ],
  70,
  160,
  12,
);
b.write(
  "es-b1-u1b-write-legend",
  "express",
  "Opowiedz Hiszpanowi polską legendę albo bajkę, którą dobrze znasz.",
  "Sprawdź: Cuenta la leyenda que… albo Érase una vez…; opis w imperfecto, wydarzenia w indefinido; al día siguiente, al final.",
  "Cuenta la leyenda que, hace muchos siglos, vivía en Cracovia un dragón debajo del castillo. El dragón tenía siempre hambre y la gente le llevaba ovejas. Muchos caballeros habían luchado contra él, pero nadie había ganado. Un día, un joven zapatero llenó una oveja con azufre y la dejó delante de la cueva. En cuanto el dragón se la comió, sintió una sed horrible. Estuvo bebiendo agua del río hasta que explotó. Al final, el zapatero se casó con la princesa y vivieron felices.",
  ["początek legendy", "opis w imperfecto", "wydarzenia w indefinido", "zakończenie"],
  60,
  150,
  11,
);
console.log("B1 1B", b.save(), "unit 1 total", renumber(1, B1));

planImages([
  {
    asset: "b1-u1-goat.webp",
    prompt:
      "A goat standing on a rustic wooden kitchen table at night, caught eating a piece of cheese in the beam of a flashlight, a surprised young woman and a young man holding the flashlight in the doorway, old stone country house kitchen with stacked firewood by the wall, dark background, warm flashlight glow, humorous mood, photorealistic colour photograph, no text, no letters, no numbers, no labels, no logos",
  },
]);
