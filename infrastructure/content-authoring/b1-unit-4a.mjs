// Spanish for Polish speakers — B1 unit 4A (Me alegro de que estés aquí: emotions, subjunctive, haya + participle) exercises.
//   node infrastructure/content-authoring/b1-unit-4a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u4-airport.webp.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const B1 = { level: "b1", status: "published" };
const b = kit(4, "es-b1-unit-4-emotions", 0, B1);
// PERCIBIR
b.mc(
  "es-b1-u4a-listen-worry",
  "perceive",
  "Dialog: czego na początku boi się Javier?",
  "Me preocupa que haya perdido el avión.",
  ["Że Sofía nie zdążyła na samolot.", "Że pomylił lotnisko.", "Że zapomniał kwiatów."],
);
b.mc(
  "es-b1-u4a-listen-flowers",
  "perceive",
  "Dialog: jak Javier tłumaczy, że ma kwiaty?",
  "Me da vergüenza venir con las manos vacías.",
  ["Głupio mu przyjść bez niczego.", "To prezent od Oli.", "Kupił je dla mamy."],
);
b.tf(
  "es-b1-u4a-listen-coat",
  "perceive",
  "Dialog: w Walencji jest zimno, więc płaszcz Sofíi bardzo się przydaje.",
  "¡Hace veintidós grados!",
  false,
);
b.mc(
  "es-b1-u4a-listen-jealous",
  "perceive",
  "Dialog: dlaczego Javier mówi do Kuby „za dobrze”?",
  "¿Y quién es ese chico que lleva tu maleta?",
  ["Jest zazdrosny.", "Nie rozumie, co Kuba mówi.", "Uczy go hiszpańskiego."],
);
b.mc(
  "es-b1-u4a-listen-cousin",
  "perceive",
  "Dialog: kim naprawdę jest Kuba?",
  "Es mi primo, el hijo de mi tía de Cracovia.",
  ["Kuzynem Oli.", "Chłopakiem Sofíi.", "Szefem Sofíi."],
);
b.mc(
  "es-b1-u4a-listen-mood",
  "perceive",
  "Dialog: jak zmienia się nastrój Javiera?",
  "Od nerwów przez zazdrość do wielkiej ulgi.",
  [
    "Denerwuje się, potem jest zazdrosny, a na końcu szczęśliwy.",
    "Jest znudzony od początku do końca.",
    "Najpierw się cieszy, a na końcu jest zły.",
  ],
);
// CONECTAR
b.match(
  "es-b1-u4a-match-emotions",
  "connect",
  "Połącz emocje z tłumaczeniem.",
  "Zaimek me mówi, kto czuje.",
  [
    ["me preocupa", "martwi mnie"],
    ["me sorprende", "dziwi mnie"],
    ["me da pena", "smutno mi"],
    ["me da vergüenza", "wstyd mi"],
    ["me hace ilusión", "bardzo się cieszę na to"],
  ],
);
b.match(
  "es-b1-u4a-match-ponerse",
  "connect",
  "Połącz sytuację ze zmianą nastroju.",
  "Ponerse opisuje nagłą zmianę.",
  [
    ["Za chwilę ma egzamin.", "Se pone nerviosa."],
    ["Ktoś głośno ją chwali.", "Se pone roja."],
    ["Dostała wymarzoną pracę.", "Se pone contenta."],
    ["Przyjaciel wyjeżdża na rok.", "Se pone triste."],
  ],
);
b.mc(
  "es-b1-u4a-nervioso",
  "connect",
  "Estoy nervioso. Co to znaczy?",
  "O złości mówimy enfadado.",
  ["Jestem zdenerwowany, spięty.", "Jestem wściekły.", "Jestem wzruszony."],
);
b.gap(
  "es-b1-u4a-gap-dar",
  "connect",
  "Uzupełnij: miedo, vergüenza, pena.",
  "Strach, wstyd i żal.",
  "Me da ___ cantar delante de la gente, me pongo rojo. Me dan ___ las arañas, siempre grito. Me da ___ que se vayan los abuelos, los echaré de menos.",
  [["vergüenza"], ["miedo"], ["pena"]],
);
// ESTRUCTURAR
b.gap(
  "es-b1-u4a-gap-subjunctive",
  "structure",
  "Uzupełnij subjuntivo: estar (tú), llegar (él), poder (vosotros), tener (ellos).",
  "Emocja + que → subjuntivo.",
  "Me alegro de que ___ mejor. Me molesta que siempre ___ tarde. Siento que no ___ venir. Me preocupa que no ___ trabajo.",
  [["estés"], ["llegue"], ["podáis"], ["tengan"]],
);
b.mc(
  "es-b1-u4a-glad-here",
  "structure",
  "„Cieszę się, że tu jesteś.” Co wybierasz?",
  "Alegrarse de que + subjuntivo, choć to fakt.",
  ["Me alegro de que estés aquí.", "Me alegro de que estás aquí.", "Me alegro que aquí estar."],
);
b.mc(
  "es-b1-u4a-same-person",
  "structure",
  "„Boję się latać samolotem.” Co wybierasz?",
  "Boisz się własnej czynności, więc bez que.",
  ["Me da miedo volar.", "Me da miedo que vuele.", "Me da miedo que volar."],
);
b.gap(
  "es-b1-u4a-gap-choose",
  "structure",
  "Uzupełnij czasownikiem esperar albo gritar: bezokolicznik czy subjuntivo?",
  "Sprawdź, czy osoba się zmienia.",
  "Me molesta ___ el autobús bajo la lluvia. Me molesta que los vecinos ___ por la noche. Me da vergüenza ___ en la calle. Me preocupa que Sofía nos ___ en otra puerta.",
  [["esperar"], ["griten"], ["gritar"], ["espere"]],
);
b.gap(
  "es-b1-u4a-gap-agreement",
  "structure",
  "Uzupełnij preocupar, molestar, encantar w liczbie pojedynczej albo mnogiej.",
  "Czasownik zgadza się z rzeczą, jak gustar; po que zawsze pojedyncza.",
  "Me ___ los exámenes de mañana. Nos ___ el ruido de la obra. A Sofía le ___ las margaritas. Me ___ que me escribas.",
  [["preocupan"], ["molesta"], ["encantan"], ["encanta"]],
);
b.gap(
  "es-b1-u4a-gap-haya",
  "structure",
  "Uzupełnij haya, hayas, hayáis albo hayan.",
  "Haber w subjuntivo zgadza się z osobą po que.",
  "Me alegro de que (tú) ___ aprobado. Siento que (ustedes) ___ esperado tanto. Me sorprende que Ana no ___ llamado. Me encanta que (vosotros) ___ venido.",
  [["hayas"], ["hayan"], ["haya"], ["hayáis"]],
);
b.mc(
  "es-b1-u4a-already",
  "structure",
  "„Cieszę się, że przyszłaś.” (już tu jesteś) Co wybierasz?",
  "Zdarzenie zakończone: haber + imiesłów.",
  [
    "Me alegro de que hayas venido.",
    "Me alegro de que vengas mañana.",
    "Me alegro de que has venido.",
  ],
);
b.match(
  "es-b1-u4a-match-time",
  "structure",
  "Połącz zdanie z tym, o czym mówi.",
  "Haya + imiesłów patrzy wstecz.",
  [
    ["Siento que te vayas.", "Jeszcze nie wyjechałeś."],
    ["Siento que te hayas ido.", "Już cię tu nie ma."],
    ["Siento irme.", "To ja wyjeżdżam."],
    ["Siento llegar tarde.", "To ja się spóźniam."],
  ],
);
b.gap(
  "es-b1-u4a-gap-de",
  "structure",
  "Wpisz de albo –, jeśli przyimek nie jest potrzebny.",
  "Me alegro i estoy contento potrzebują przyimka, me alegra i siento nie.",
  "Me alegro ___ que estés bien. Me alegra ___ que estés bien. Estoy contenta ___ vivir aquí. Siento ___ que no puedas venir.",
  [["de"], ["–", "-", "—"], ["de"], ["–", "-", "—"]],
);
b.mc(
  "es-b1-u4a-ser-estar-ponerse",
  "structure",
  "„Marta zdenerwowała się, gdy usłyszała swoje nazwisko.” Co wybierasz?",
  "Nagła zmiana, a nie charakter.",
  [
    "Marta se puso nerviosa al oír su nombre.",
    "Marta era nerviosa al oír su nombre.",
    "Marta ponía nerviosa al oír su nombre.",
  ],
);
b.order(
  "es-b1-u4a-order-surprise",
  "structure",
  "Ułóż: Dziwię się, że nie zadzwoniła.",
  "Me sorprende que + no + haya + imiesłów.",
  ["Me sorprende", "que", "no", "haya", "llamado."],
);
b.mc(
  "es-b1-u4a-thing-person",
  "structure",
  "„Denerwują mnie egzaminy.” Co wybierasz?",
  "Egzaminy są sprawcą, więc czasownik jest w liczbie mnogiej i bez się.",
  [
    "Los exámenes me ponen nervioso.",
    "Los exámenes me pongo nervioso.",
    "Los exámenes se ponen nervioso.",
  ],
);
// TRANSFORMAR
b.ta(
  "es-b1-u4a-to-past-event",
  "transform",
  "Powiedz, że to już się stało: Me alegro de que vengáis.",
  "Vengáis → hayáis + imiesłów.",
  ["Me alegro de que hayáis venido."],
);
b.ta(
  "es-b1-u4a-join-glad",
  "transform",
  "Połącz, zacznij od Me alegro de que: Estás contenta en Cracovia.",
  "Estar w subjuntivo.",
  ["Me alegro de que estés contenta en Cracovia."],
);
b.ta(
  "es-b1-u4a-join-sorry",
  "transform",
  "Połącz, zacznij od Siento que: Has perdido el tren.",
  "Has → hayas.",
  ["Siento que hayas perdido el tren."],
);
b.ta(
  "es-b1-u4a-join-annoy",
  "transform",
  "Połącz, zacznij od Me molesta que: Mi hermano no me escucha.",
  "Escuchar ma regularny subjuntivo.",
  ["Me molesta que mi hermano no me escuche."],
);
b.ta(
  "es-b1-u4a-translate-see",
  "transform",
  "Napisz po hiszpańsku (do kolegi): Cieszę się, że cię widzę.",
  "Ta sama osoba w obu częściach: bezokolicznik z zaimkiem.",
  ["Me alegro de verte.", "Me alegra verte."],
);
b.ta(
  "es-b1-u4a-translate-worry",
  "transform",
  "Napisz po hiszpańsku: Martwię się, że Ana jest chora. (użyj me preocupa)",
  "Que + estar w subjuntivo.",
  ["Me preocupa que Ana esté enferma."],
);
// SONAR
b.mc(
  "es-b1-u4a-sound-pair",
  "sound",
  "Które dwa słowa brzmią w większości Hiszpanii tak samo?",
  "H jest nieme, a y i ll zlewają się w jeden dźwięk.",
  ["haya i halla", "haya i allá", "allá i halla"],
);
b.mc("es-b1-u4a-sound-stress", "sound", "Gdzie pada akcent w hayáis?", "Tylda wskazuje sylabę.", [
  "Na ostatnią sylabę.",
  "Na pierwszą sylabę.",
  "Na obie jednakowo.",
]);
b.gap(
  "es-b1-u4a-sound-write",
  "sound",
  "Wpisz haya albo allá.",
  "Pomyśl: forma haber czy miejsce?",
  "Ojalá ___ sitio. Mi abuela vive ___, en la montaña. Me alegro de que ___ venido tu hermano.",
  [["haya"], ["allá"], ["haya"]],
);
// CULTURA
b.mc(
  "es-b1-u4a-culture-ninot",
  "culture",
  "Co dzieje się z ninot indultat?",
  "Zwiedzający głosują, żeby go ocalić.",
  ["Trafia do muzeum zamiast do ognia.", "Płonie jako pierwszy.", "Wygrywa go burmistrz."],
);
b.mc(
  "es-b1-u4a-read-sent",
  "culture",
  "Tekst Un mensaje para Sofía: co stało się z wiadomością?",
  "Mensaje enviado a las 23:47 al grupo «Fallas con Sofía».",
  [
    "Javier wysłał ją przez pomyłkę do całej grupy.",
    "Javier ją skasował.",
    "Sofía nigdy jej nie przeczytała.",
  ],
);
b.tf(
  "es-b1-u4a-read-answer",
  "culture",
  "Tekst Un mensaje para Sofía: Sofía jest zła i nie chce się spotkać.",
  "«Yo también me alegro. ¿Desayunamos juntos?»",
  false,
);
// EXPRESAR
b.write(
  "es-b1-u4a-write-message",
  "express",
  "Przyjaciółka po trzech latach wróciła z zagranicy do twojego miasta. Napisz jej wiadomość o tym, co czujesz.",
  "Sprawdź: trzy emocje z que + subjuntivo, w tym jedna z haya + imiesłów, i jedna emocja z bezokolicznikiem.",
  "¡Hola, Iza! Me alegro muchísimo de que hayas vuelto. Tres años son muchos, y me da un poco de vergüenza escribir tan poco. Me encanta que vivas otra vez cerca de mi casa: ¡por fin alguien con quien ir al cine! Me sorprende que no estés cansada después de la mudanza. Solo me preocupa que eches de menos el mar. Si un día te pones triste, llámame y hacemos una sopa de pescado. Me hace mucha ilusión verte el viernes. Un abrazo, Karol.",
  ["trzy emocje z que", "haya + imiesłów", "emocja z bezokolicznikiem", "propozycja spotkania"],
  60,
  140,
  10,
);
b.write(
  "es-b1-u4a-write-neighbours",
  "express",
  "Napisz do sąsiadów (vosotros) uprzejmą kartkę: coś cię cieszy, a coś ci przeszkadza.",
  "Sprawdź: zacznij od czegoś miłego (me alegra que…), potem me molesta un poco que…, prośba w condicional i miłe zakończenie.",
  "Queridos vecinos: me alegra que viváis en el edificio, porque siempre saludáis y vuestro perro es muy simpático. También me encanta que toquéis música. Solo me molesta un poco que ensayéis después de las once, porque me levanto a las seis. ¿Os importaría terminar antes? Me da vergüenza decirlo en persona, por eso os escribo. Si un día dais un concierto, me hará mucha ilusión ir. Un saludo, Marek (3.º B).",
  ["coś miłego", "coś, co przeszkadza", "grzeczna prośba", "miłe zakończenie"],
  45,
  120,
  9,
);
console.log("B1 4A", b.save(), "unit 4 total", renumber(4, B1));

planImages([
  {
    asset: "b1-u4-airport.webp",
    prompt:
      "Airport arrivals hall, a young man holding a bouquet of white daisies looks surprised and a little disappointed as a smiling young woman in a winter coat walks towards him, next to her another cheerful young man pulls her suitcase, other travellers blurred in the background, bright natural light, humorous romantic mood, photorealistic colour photograph, no text, no letters, no numbers, no signs, no flight boards, no logos",
  },
]);
