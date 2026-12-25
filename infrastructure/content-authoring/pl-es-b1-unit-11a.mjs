// Polish for Spanish speakers — B1 unit 11A (Widziałeś wiadomości?: passive with zostać / być + participle in -ny / -ty,
// agreement incl. masculine-personal plural, przez + accusative, impersonal -no / -to with accusative) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-11a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u11-news.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(11, "pl-es-b1-unit-11-news", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u11a-listen-painting",
  "perceive",
  "Diálogo: ¿dónde encontraron el cuadro robado?",
  "Obraz został znaleziony…",
  ["En un taxi.", "En una parada de tranvía.", "En el museo."],
);
b.mc(
  "pl-es-b1-u11a-listen-thief",
  "perceive",
  "Diálogo: ¿dónde detuvieron al sospechoso?",
  "Podejrzanego zatrzymano…",
  ["En una parada de tranvía.", "En un taxi.", "En su casa."],
);
b.tf(
  "pl-es-b1-u11a-listen-tram",
  "perceive",
  "Diálogo: Lucía cree que la nueva línea de tranvía estará lista en mayo.",
  "To samo pisali w zeszłym roku.",
  false,
);
b.mc(
  "pl-es-b1-u11a-listen-carmen",
  "perceive",
  "Diálogo: ¿quién es la cocinera de la foto?",
  "Przecież to Carmen!",
  ["Una amiga de Lucía de Valencia.", "La hermana de Tomek.", "Una vecina de Cracovia."],
);
b.mc(
  "pl-es-b1-u11a-listen-jury",
  "perceive",
  "Diálogo: ¿quién eligió la paella de Carmen?",
  "Przez jury…",
  ["Un jurado de cinco chefs.", "Los lectores del periódico.", "El alcalde."],
);
b.mc(
  "pl-es-b1-u11a-listen-joke",
  "perceive",
  "Diálogo: ¿por qué se ríe Lucía de la última frase de Tomek?",
  "Nikt tak nie mówi w domu.",
  [
    "Porque en casa nadie usa la pasiva con zostać.",
    "Porque Tomek no sabe cocinar.",
    "Porque se ha equivocado de participio.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u11a-match-news",
  "connect",
  "Une cada palabra con su traducción.",
  "Las noticias.",
  [
    ["nagłówek", "titular"],
    ["dziennik telewizyjny", "telediario"],
    ["podejrzany", "sospechoso"],
    ["kradzież", "robo"],
  ],
);
b.mc(
  "pl-es-b1-u11a-wiadomosc",
  "connect",
  "¿Qué significa Wyślij mi wiadomość?",
  "Wiadomość: también un mensaje.",
  ["Mándame un mensaje.", "Ponme las noticias.", "Léeme el periódico."],
);
b.mc(
  "pl-es-b1-u11a-zatrzymac",
  "connect",
  "¿Qué significa Policja zatrzymała złodzieja?",
  "Zatrzymać.",
  [
    "La policía detuvo al ladrón.",
    "La policía dejó de buscar al ladrón.",
    "La policía perdió al ladrón.",
  ],
);
b.mc("pl-es-b1-u11a-krasc", "connect", "¿Cuál es el verbo de kradzież?", "Robar.", [
  "kraść / ukraść",
  "kradzić / skradzić",
  "krzyczeć / krzyknąć",
]);
// ESTRUCTURAR
b.gap(
  "pl-es-b1-u11a-gap-zostac",
  "structure",
  "Completa con la forma de zostać en pasado.",
  "Concuerda con el sujeto.",
  "Obraz ___ skradziony. Linia ___ otwarta. Złodzieje ___ zatrzymani.",
  [["został"], ["została"], ["zostali"]],
);
b.gap(
  "pl-es-b1-u11a-gap-participle",
  "structure",
  "Completa con el participio: wybrać, otworzyć, nagrodzić.",
  "-any / -ty / -ony.",
  "Danie zostało ___. Biblioteka została ___. Kucharka została ___.",
  [["wybrane"], ["otwarta"], ["nagrodzona"]],
);
b.mc(
  "pl-es-b1-u11a-future",
  "structure",
  "«La biblioteca será inaugurada en mayo.» ¿Qué eliges?",
  "Zostanie + participio.",
  [
    "Biblioteka zostanie otwarta w maju.",
    "Biblioteka zostanie otwarty w maju.",
    "Biblioteka będzie zostać otwarta w maju.",
  ],
);
b.mc(
  "pl-es-b1-u11a-personal",
  "structure",
  "«Los ladrones fueron detenidos.» ¿Qué eliges?",
  "Personas masculinas en plural.",
  [
    "Złodzieje zostali zatrzymani.",
    "Złodzieje zostały zatrzymane.",
    "Złodzieje został zatrzymany.",
  ],
);
b.mc(
  "pl-es-b1-u11a-przez",
  "structure",
  "«Fue detenido por la policía.» ¿Qué eliges?",
  "Przez + acusativo.",
  [
    "Został zatrzymany przez policję.",
    "Został zatrzymany przez policji.",
    "Został zatrzymany od policji.",
  ],
);
b.mc(
  "pl-es-b1-u11a-state",
  "structure",
  "«La tienda está cerrada los domingos» (estado). ¿Qué eliges?",
  "Estado: być.",
  [
    "Sklep jest zamknięty w niedziele.",
    "Sklep został zamknięty w niedziele.",
    "Sklep zamknięto w niedziele zawsze.",
  ],
);
b.match(
  "pl-es-b1-u11a-match-participles",
  "structure",
  "Une cada infinitivo con su participio.",
  "-any, -ony, -ty.",
  [
    ["zbudować", "zbudowany"],
    ["znaleźć", "znaleziony"],
    ["zamknąć", "zamknięty"],
    ["umyć", "umyty"],
  ],
);
b.mc(
  "pl-es-b1-u11a-no-to",
  "structure",
  "«Detuvieron al sospechoso» en estilo de noticia. ¿Qué eliges?",
  "-no / -to + acusativo.",
  ["Zatrzymano podejrzanego.", "Zatrzymano podejrzany.", "Zatrzymana podejrzanego."],
);
b.gap(
  "pl-es-b1-u11a-gap-accusative",
  "structure",
  "Completa con el acusativo: nowa biblioteka, ten most.",
  "Tras -no / -to, acusativo.",
  "Wczoraj otwarto ___ bibliotekę. W zeszłym roku zbudowano ___ most.",
  [["nową"], ["ten"]],
);
b.tf(
  "pl-es-b1-u11a-zostac-present",
  "structure",
  "Zostać tiene presente: «obraz zostaje skradziony» es la forma normal para «el cuadro es robado ahora».",
  "Zostać es perfectivo.",
  false,
);
b.tf(
  "pl-es-b1-u11a-no-agreement",
  "structure",
  "Las formas en -no / -to no cambian con el género ni con el número: skradziono obraz, skradziono obrazy.",
  "Sin sujeto.",
  true,
);
b.order(
  "pl-es-b1-u11a-order-zostala",
  "structure",
  "Ordena: La paella fue elegida por el jurado.",
  "Została + participio + przez.",
  ["Paella", "została wybrana", "przez", "jury."],
);
b.order(
  "pl-es-b1-u11a-order-otwarto",
  "structure",
  "Ordena: Ayer inauguraron la nueva biblioteca.",
  "-no / -to + acusativo.",
  ["Wczoraj", "otwarto", "nową", "bibliotekę."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u11a-to-passive",
  "transform",
  "Pásalo a pasiva con zostać: Policja zatrzymała podejrzanego.",
  "Podejrzany został… przez…",
  ["Podejrzany został zatrzymany przez policję."],
);
b.ta(
  "pl-es-b1-u11a-to-passive-fem",
  "transform",
  "Pásalo a pasiva con zostać: Prezydentka miasta otworzyła bibliotekę.",
  "Biblioteka została… przez…",
  ["Biblioteka została otwarta przez prezydentkę miasta."],
);
b.ta(
  "pl-es-b1-u11a-to-no",
  "transform",
  "Dilo con la forma impersonal en -no / -to: Obraz został znaleziony w taksówce.",
  "Znaleziony → znaleziono + acusativo.",
  ["Obraz znaleziono w taksówce.", "W taksówce znaleziono obraz.", "Znaleziono obraz w taksówce."],
);
b.ta(
  "pl-es-b1-u11a-to-future",
  "transform",
  "Ponlo en futuro: Przepis został opublikowany.",
  "Zostanie…",
  ["Przepis zostanie opublikowany."],
);
b.ta(
  "pl-es-b1-u11a-translate-state",
  "transform",
  "Dilo en polaco (estado): La ventana está rota.",
  "Być + zbity / rozbity.",
  ["Okno jest rozbite.", "Okno jest zbite."],
);
b.ta(
  "pl-es-b1-u11a-translate-personal",
  "transform",
  "Dilo en polaco con zostać: Los cocineros fueron premiados.",
  "Personas masculinas: nagrodzeni.",
  ["Kucharze zostali nagrodzeni."],
);
// SONAR
b.mc(
  "pl-es-b1-u11a-sound-dzi",
  "sound",
  "¿Cómo suena skradziony?",
  "Dzi delante de vocal: una sola sílaba.",
  ["[skra-DZHO-ni]", "[skra-dzi-O-ni]", "[SKRAD-zjo-ni]"],
);
b.mc(
  "pl-es-b1-u11a-sound-stress",
  "sound",
  "¿Dónde va el acento en zatrzymano?",
  "Penúltima sílaba.",
  ["za-trzy-MA-no", "ZA-trzy-ma-no", "za-TRZY-ma-no"],
);
b.tf(
  "pl-es-b1-u11a-sound-otwarta",
  "sound",
  "En otwarta, w delante de a suena v normal y no se ensordece.",
  "W tras t sorda: f.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u11a-culture-time",
  "culture",
  "¿A qué hora suelen empezar los informativos principales en Polonia?",
  "Hora de la cena polaca.",
  ["Hacia las siete de la tarde.", "A las nueve de la noche.", "A las tres de la tarde."],
);
b.mc(
  "pl-es-b1-u11a-culture-headline",
  "culture",
  "Un titular dice: Otwarto most. ¿Qué ha pasado?",
  "-no / -to.",
  ["Han inaugurado un puente.", "Van a cerrar un puente.", "Un puente se ha caído."],
);
b.tf(
  "pl-es-b1-u11a-read-chocolate",
  "culture",
  "Texto Wiadomości z tygodnia: la nueva biblioteca está en una antigua fábrica de chocolate.",
  "Dawna fabryka…",
  true,
);
// EXPRESAR
b.write(
  "pl-es-b1-u11a-write-news",
  "express",
  "Escribe una noticia breve para el periódico local sobre algo de tu barrio (real o inventado).",
  "Comprueba: titular, zostać + participio con concordancia en pasado y futuro, una forma -no / -to con acusativo, przez.",
  "OTWARTO NOWY TARG W DZIELNICY. Wczoraj po sześciu miesiącach remontu znowu otwarto targ na placu Nowym. Budynek został wyremontowany przez miasto i teraz ma windę i kawiarnię. Otwarcie zostało zorganizowane z muzyką i degustacjami. Według sprzedawców targ jest odwiedzany przez setki mieszkańców każdego dnia. W przyszłym miesiącu przed budynkiem zostanie zbudowany parking dla rowerów.",
  ["titular", "został / zostanie + participio", "-no / -to", "przez"],
  50,
  120,
  9,
);
b.write(
  "pl-es-b1-u11a-write-comment",
  "express",
  "Cuéntale a un amigo, en una conversación informal, una noticia que has leído. Evita la pasiva con zostać donde suena artificial.",
  "Comprueba: Widziałeś…?, verbos activos en 3.ª del plural, una forma -no / -to, być + participio para un estado.",
  "Widziałeś wiadomość o muzeum? W czwartek w nocy ukradli obraz. I najlepsze: następnego dnia znaleźli go w taksówce, bo złodziej go zapomniał. Dwie godziny później zatrzymali go na przystanku tramwajowym. Piszą, że obraz nie jest uszkodzony i że za tydzień znowu go pokażą. W gazecie był nagłówek „Skradziony obraz odnaleziony w taksówce”. Super, prawda?",
  ["Widziałeś…?", "ukradli, znaleźli", "nie jest uszkodzony", "nagłówek"],
  50,
  120,
  9,
);
console.log("B1 11A", b.save(), "unit 11 total", renumber(11, PL));
