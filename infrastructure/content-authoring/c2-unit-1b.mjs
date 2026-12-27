// Spanish for Polish speakers — C2 unit 1B (Un mar de dudas: simile, metaphor, hyperbole, personification,
// "un encanto de mujer", set comparisons) exercises.
//   node infrastructure/content-authoring/c2-unit-1b.mjs
// Images are supplied by the owner at the end of C2: no image block until c2-u1-sea.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const C2 = { level: "c2", status: "published" };
const b = kit(1, "es-c2-unit-1-figures", 400, C2);
// PERCIBIR
b.mc(
  "es-c2-u1b-listen-problem",
  "perceive",
  "Dialog: co profesor Vidal zarzuca tekstowi Oli?",
  "Martwe metafory.",
  ["Obrazy są oklepane.", "Zdania są za długie.", "Jest w nim za dużo dialogu."],
);
b.mc(
  "es-c2-u1b-listen-carlos",
  "perceive",
  "Dialog: co naprawdę mówi Carlos słowami De todo, en realidad?",
  "Pod uprzejmością kryje się krytyka.",
  ["Że wszystko to już słyszał.", "Że niczego nie zrozumiał.", "Że tekst jest o wszystkim."],
);
b.mc(
  "es-c2-u1b-listen-method",
  "perceive",
  "Dialog: jak pani z szóstego pomaga Oli znaleźć obraz?",
  "Najpierw patrzymy.",
  ["Pyta, co Ola naprawdę widziała.", "Dyktuje jej gotowy wiersz.", "Pożycza jej swój zeszyt."],
);
b.mc(
  "es-c2-u1b-listen-moon",
  "perceive",
  "Dialog: do czego zostaje porównany księżyc w nowej wersji?",
  "Obraz z klatki schodowej.",
  ["Do światła, którego nikt nie zgasił", "Do królowej na tronie", "Do srebrnej monety"],
);
b.mc(
  "es-c2-u1b-listen-hyperbole",
  "perceive",
  "Dialog: które słowa Oli profesor nazywa hiperbolą?",
  "Przesada w czasie.",
  ["Llevo siglos mirándola.", "Estaba gris.", "¿Cómo se llama?"],
);
b.tf(
  "es-c2-u1b-listen-name",
  "perceive",
  "Dialog: Ola od dawna zna imię sąsiadki z szóstego piętra.",
  "Me muero de vergüenza.",
  false,
);
// CONECTAR
b.match(
  "es-c2-u1b-match-vocab",
  "connect",
  "Połącz wyrażenia z tłumaczeniem.",
  "Warsztat pisarski.",
  [
    ["la espuma", "piana"],
    ["la seda", "jedwab"],
    ["roncar", "chrapać"],
    ["el rellano", "podest na klatce schodowej"],
  ],
);
b.mc(
  "es-c2-u1b-hecho",
  "connect",
  "Después de la mudanza estoy hecho polvo. Co to znaczy?",
  "Stan, nie sprzątanie.",
  ["Jestem wykończony.", "Jestem cały w kurzu.", "Jestem zachwycony."],
);
b.mc("es-c2-u1b-suena", "connect", "Esa cara me suena de algo. Co mówisz?", "Pamięć, nie dźwięk.", [
  "Skądś znam tę twarz.",
  "Ta twarz coś ukrywa.",
  "Ta osoba głośno mówi.",
]);
b.mc(
  "es-c2-u1b-pozo",
  "connect",
  "Este coche es un pozo sin fondo. Skarga czy pochwała?",
  "Zależy od rzeczy.",
  [
    "Skarga: ciągle trzeba płacić.",
    "Pochwała: dużo się w nim mieści.",
    "Skarga: ma dziurę w podłodze.",
  ],
);
// ESTRUCTURAR
b.match(
  "es-c2-u1b-match-figures",
  "structure",
  "Połącz zdanie z nazwą figury.",
  "Cztery sposoby na obraz.",
  [
    ["Duerme como un tronco.", "símil"],
    ["Tu hermano es un sol.", "metáfora"],
    ["Las farolas bostezaban.", "personificación"],
    ["Te lo he dicho un millón de veces.", "hipérbole"],
  ],
);
b.mc("es-c2-u1b-encanto", "structure", "Przemiłe dziecko: ___.", "Ocena stoi pierwsza.", [
  "un encanto de niña",
  "una niña de encanto",
  "un encanto de una niña de",
]);
b.mc(
  "es-c2-u1b-agreement",
  "structure",
  "___ maravilla de libro me lo regaló Rosa.",
  "Zgoda z pierwszym rzeczownikiem.",
  ["Esta", "Este", "Esto"],
);
b.mc("es-c2-u1b-cual", "structure", "Które zdanie jest poprawne i podniosłe?", "Bez rodzajnika.", [
  "Permanecía inmóvil cual estatua.",
  "Permanecía inmóvil cual la una estatua.",
  "Permanecía inmóvil cuál estatua.",
]);
b.mc("es-c2-u1b-como-si", "structure", "Me miró como si ___ un fantasma.", "Sytuacja wyobrażona.", [
  "hubiera visto",
  "ha visto",
  "vio",
]);
b.mc(
  "es-c2-u1b-como-noun",
  "structure",
  "Se quedó blanco ___ la pared.",
  "Zwykłe porównanie do rzeczy.",
  ["como", "como si", "cual si de"],
);
b.mc("es-c2-u1b-mixed", "structure", "Która metafora jest spójna?", "Jeden obraz do końca.", [
  "La empresa hacía agua y el capitán fue el primero en saltar.",
  "La empresa hacía agua y perdió la última página.",
  "La empresa echó raíces y despegó hacia el puerto.",
]);
b.mc(
  "es-c2-u1b-quantity",
  "structure",
  "Tras el artículo recibió ___ de insultos. Który obraz pasuje do gwałtownej ilości?",
  "Spada z góry.",
  ["una lluvia", "una gota", "una pared"],
);
b.mc(
  "es-c2-u1b-dead",
  "structure",
  "Która metafora jest tak martwa, że nikt już jej nie zauważa?",
  "Zwykła nazwa rzeczy.",
  ["la pata de la mesa", "la luna, bombilla olvidada", "el paraguas, murciélago con sueldo"],
);
b.gap(
  "es-c2-u1b-gap-de",
  "structure",
  "Uzupełnij obrazami: mar, hielo, birria, lobo.",
  "Każdy rzeczownik przed de albo po de.",
  "Tenía un hambre de ___ y las manos de ___. El menú era una ___ de menú y yo, un ___ de dudas.",
  [["lobo"], ["hielo"], ["birria"], ["mar"]],
);
b.gap(
  "es-c2-u1b-gap-set",
  "structure",
  "Uzupełnij utarte porównania.",
  "Hiszpańskie obrazy, nie kalki.",
  "Está más claro que el ___. La reunión fue más larga que un día sin ___. Afuera llueve a ___.",
  [["agua"], ["pan"], ["cántaros"]],
);
b.tf(
  "es-c2-u1b-second-article",
  "structure",
  "W konstrukcji un desastre de viaje drugi rzeczownik stoi bez rodzajnika.",
  "Ocena + de + rzecz.",
  true,
);
// TRANSFORMAR
b.ta(
  "es-c2-u1b-to-metaphor",
  "transform",
  "Zamień porównanie w metaforę: Aquel despacho era como una nevera.",
  "Usuwasz jedno słowo.",
  ["Aquel despacho era una nevera."],
);
b.ta(
  "es-c2-u1b-to-evaluative",
  "transform",
  "Wyraź to wzorem z de, zacznij od Fue: El viaje fue un desastre.",
  "Ocena przed rzeczą.",
  ["Fue un desastre de viaje."],
);
b.ta(
  "es-c2-u1b-to-person",
  "transform",
  "Ożyw rzecz, użyj quejarse w imperfecto: La puerta hacía ruido.",
  "Ludzki czasownik.",
  ["La puerta se quejaba."],
);
b.ta(
  "es-c2-u1b-wolf",
  "transform",
  "Przetłumacz utartym zwrotem, użyj tener: Jestem głodny jak wilk.",
  "Rzeczownik hambre.",
  ["Tengo un hambre de lobo.", "Tengo hambre de lobo."],
);
b.ta(
  "es-c2-u1b-fix-como-si",
  "transform",
  "Popraw: Habla como si es el jefe.",
  "Imperfecto de subjuntivo.",
  ["Habla como si fuera el jefe.", "Habla como si fuese el jefe."],
);
b.ta(
  "es-c2-u1b-clear",
  "transform",
  "Przetłumacz utartym porównaniem, zacznij od Está: To jest jasne jak słońce.",
  "Po hiszpańsku nie słońce.",
  ["Está más claro que el agua."],
);
// SONAR
b.mc(
  "es-c2-u1b-sound-pause",
  "sound",
  "Gdzie zrobisz pauzę, żeby obraz zadziałał: El mar roncaba?",
  "Budujesz ciekawość.",
  ["Przed roncaba", "Po El", "W środku roncaba"],
);
b.mc(
  "es-c2-u1b-sound-cantaros",
  "sound",
  "Na którą sylabę pada akcent w cántaros?",
  "Trzecia od końca.",
  ["cán", "ta", "ros"],
);
b.tf(
  "es-c2-u1b-sound-hyperbole",
  "sound",
  "W mówionej hiperboli często przeciąga się przesadzone słowo: siiiglos.",
  "Przesada słychać także w głosie.",
  true,
);
// CULTURA
b.mc(
  "es-c2-u1b-culture-end",
  "culture",
  "Tekst Oli: na czym polega pointa ostatniego zdania?",
  "Mañana, sol.",
  [
    "Proste słowa wzruszyły ją bardziej niż obrazy.",
    "Mężczyzna z psem okazał się poetą.",
    "Pogoda nazajutrz była brzydka.",
  ],
);
b.mc(
  "es-c2-u1b-culture-quevedo",
  "culture",
  "Co jest hiperbolą w wersie Quevedo o nosie?",
  "Odwrócone proporcje.",
  [
    "To człowiek jest dodatkiem do nosa.",
    "Nos należy do dwóch ludzi.",
    "Człowiek udaje, że nie ma nosa.",
  ],
);
b.tf(
  "es-c2-u1b-culture-gregueria",
  "culture",
  "Greguería to długi poemat epicki o bitwach.",
  "Humor plus metafora.",
  false,
);
// EXPRESAR
b.write(
  "es-c2-u1b-write-place",
  "express",
  "Opisz miejsce, które widziałeś w tym tygodniu. Użyj co najmniej jednego porównania, jednej metafory, jednej personifikacji i jednej hiperboli, wszystkie z codziennego życia.",
  "Sprawdź: cztery figury, żadnych pereł ani zwierciadeł, obrazy nie mieszają się ze sobą, jest zdanie całkiem proste.",
  "La lavandería de mi calle huele a domingo. Las máquinas mastican sábanas con la boca abierta y, de vez en cuando, escupen un calcetín. Al fondo, una señora dobla toallas como quien reparte cartas. Llevo siglos esperando a que termine mi programa: la pantalla dice cuatro minutos, pero miente. El fluorescente tose, se apaga, se lo piensa y vuelve. Este sitio es una sala de espera sin médico. Nadie habla. Entonces la señora me da el calcetín, que era mío.",
  ["figury", "świeżość", "poprawność"],
  55,
  150,
  10,
);
b.write(
  "es-c2-u1b-write-rescue",
  "express",
  "Uratuj ten tekst: «Sus ojos eran dos estrellas, su voz era miel y su risa, música celestial. Yo la miraba como si es un ángel». Popraw błąd i zastąp obrazy własnymi, konkretnymi.",
  "Sprawdź: como si z właściwym trybem, żaden obraz nie zostaje z oryginału, czytelnik widzi konkretną osobę.",
  "Tenía ojos de profesora que ya sabe que no has hecho los deberes. Hablaba bajito, con una voz de biblioteca, y te obligaba a acercarte. Pero cuando se reía, se reía entera: la risa le salía a tropezones, como un perro contento por una escalera, y las vecinas cerraban las ventanas. Yo la miraba como si fuera la última persona con paraguas de toda la ciudad. Y llovía, claro.",
  ["poprawność", "własne obrazy", "konkret"],
  45,
  140,
  9,
);
planImages([
  {
    asset: "c2-u1-sea.webp",
    prompt:
      "Grey winter-like dusk on the seafront promenade in Valencia: a young blonde woman in a coat leans on the railing with a paper cup of coffee and a small notebook, looking at a dull grey sea with foam, street lamps just turning on one by one, a pale moon above, a man walking a small dog passes behind her, quiet melancholic but slightly humorous mood, photorealistic colour photograph, no text, no logos",
  },
]);
console.log("C2 1B", b.save(), "unit 1 total", renumber(1, C2));
