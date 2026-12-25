// Polish for Spanish speakers — B1 unit 1A (Nie uwierzycie! anecdotes, aspect in a story) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-1a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u1-wedding.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(1, "pl-es-b1-unit-1-anecdotes", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u1a-listen-what",
  "perceive",
  "Diálogo: ¿qué le pasó a Tomek?",
  "Okazało się, że zjadłem obiad na cudzym weselu.",
  ["Comió en la boda de unos desconocidos.", "Se equivocó de día.", "Se perdió y volvió a casa."],
);
b.mc(
  "pl-es-b1-u1a-listen-late",
  "perceive",
  "Diálogo: ¿por qué llegó tarde Tomek?",
  "Jechałem samochodem i był straszny korek.",
  ["Había un atasco.", "Se quedó dormido.", "Se le estropeó el coche."],
);
b.mc(
  "pl-es-b1-u1a-listen-arrival",
  "perceive",
  "Diálogo: ¿qué estaba pasando cuando Tomek llegó al hotel?",
  "Ślub już się skończył i goście właśnie wchodzili na salę.",
  [
    "Los invitados estaban entrando en el salón.",
    "La ceremonia estaba a la mitad.",
    "Los invitados ya se iban.",
  ],
);
b.tf(
  "pl-es-b1-u1a-listen-parents",
  "perceive",
  "Diálogo: Tomek conocía bien a los padres de Michał.",
  "Jego rodziców widziałem wcześniej tylko raz.",
  false,
);
b.mc(
  "pl-es-b1-u1a-listen-notice",
  "perceive",
  "Diálogo: ¿cuándo entendió Tomek que estaba en otra boda?",
  "Weszła młoda para. I pan młody to nie był Michał!",
  [
    "Cuando vio al novio.",
    "Cuando lo llamó Michał.",
    "Cuando un camarero le preguntó el apellido.",
  ],
);
b.tf(
  "pl-es-b1-u1a-listen-twice",
  "perceive",
  "Diálogo: en la boda de Michał, Tomek comió por segunda vez.",
  "Jeszcze nie podali obiadu. Więc zjadłem dwa razy!",
  true,
);
b.order(
  "pl-es-b1-u1a-listen-order",
  "perceive",
  "Ordena los hechos tal como ocurrieron de verdad.",
  "El relato va hacia atrás, pero los hechos tienen un solo orden.",
  [
    "Ślub się kończy.",
    "Tomek dojeżdża do hotelu.",
    "Tomek je rosół.",
    "Wchodzi młoda para.",
    "Tomek znajduje Michała.",
  ],
  " / ",
);
// CONECTAR
b.match(
  "pl-es-b1-u1a-match-story",
  "connect",
  "Relaciona las expresiones con su traducción.",
  "Son las señales del relato: anuncian qué viene después.",
  [
    ["okazało się, że", "resulta que"],
    ["nagle", "de repente"],
    ["najpierw", "al principio"],
    ["w końcu", "al final"],
    ["więc", "así que"],
  ],
);
b.match(
  "pl-es-b1-u1a-match-reactions",
  "connect",
  "Relaciona cada frase con la mejor reacción.",
  "Fíjate en si la frase habla de mala suerte, de alivio, de vergüenza o deja la historia a medias.",
  [
    ["Zgubiłem telefon, ale ktoś mi go oddał.", "Całe szczęście!"],
    ["Cały urlop padał deszcz.", "Ale pech!"],
    ["Powiedziałam do szefa „tato”.", "Ale wstyd!"],
    ["Otworzyłem drzwi i zobaczyłem cień…", "I co było dalej?"],
  ],
);
b.mc(
  "pl-es-b1-u1a-pomylic",
  "connect",
  "«Me equivoqué de número» (habla una mujer). ¿Qué eliges?",
  "Pomylić va directamente con acusativo.",
  ["Pomyliłam numer.", "Pomyliłam z numeru.", "Pomyliłam się od numeru."],
);
b.mc(
  "pl-es-b1-u1a-cudzy",
  "connect",
  "To jest cudzy parasol. ¿De quién es el paraguas?",
  "Cudzy se opone a mój y własny.",
  ["De otra persona.", "Mío.", "De nadie: es nuevo."],
);
b.gap(
  "pl-es-b1-u1a-gap-connectors",
  "connect",
  "Completa con: najpierw, nagle, okazało się, więc.",
  "Lee todo el texto: una expresión anuncia la sorpresa, otra la consecuencia, otra el giro.",
  "Jechałam autobusem i ___ usłyszałam swoje imię. ___ nie poznałam tej dziewczyny, ale potem ___, że to moja kuzynka. Nie spieszyłam się, ___ poszłyśmy na kawę.",
  [["nagle"], ["Najpierw"], ["okazało się"], ["więc"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u1a-already-left",
  "structure",
  "«Cuando llegamos a la estación, el tren ya había salido.» ¿Qué eliges?",
  "Acción anterior y completa: już + perfectivo.",
  [
    "Kiedy dotarliśmy na dworzec, pociąg już odjechał.",
    "Kiedy dotarliśmy na dworzec, pociąg już odjeżdżał.",
    "Kiedy docieraliśmy na dworzec, pociąg już odjedzie.",
  ],
);
b.mc(
  "pl-es-b1-u1a-was-leaving",
  "structure",
  "Kiedy wszedłem na peron, pociąg właśnie odjeżdżał. ¿Qué vio esta persona?",
  "Właśnie + imperfectivo: la acción está en curso.",
  [
    "El tren en el momento de salir.",
    "El andén vacío: el tren se había ido.",
    "El tren parado con las puertas abiertas.",
  ],
);
b.gap(
  "pl-es-b1-u1a-gap-already",
  "structure",
  "Completa con już, jeszcze nie o wcześniej.",
  "Acción completa antes, acción pendiente, y «antes» como adverbio.",
  "Kiedy zadzwoniłaś, ___ zjadłem kolację i zmywałem naczynia. Goście przyszli za wcześnie: my ___ byliśmy gotowi. Poznałem ją w pracy w maju, ale miesiąc ___ widziałem ją na weselu.",
  [["już"], ["jeszcze nie"], ["wcześniej"]],
);
b.mc(
  "pl-es-b1-u1a-order-facts",
  "structure",
  "Zanim weszła młoda para, goście usiedli. ¿Qué pasó primero?",
  "Zanim introduce el hecho que ocurre después.",
  ["Los invitados se sentaron.", "Entraron los novios.", "Todo pasó a la vez."],
);
b.gap(
  "pl-es-b1-u1a-gap-aspect",
  "structure",
  "Elige la forma correcta de cada par (habla un hombre): czytałem / przeczytałem, dzwonił / zadzwonił, wstawałem / wstałem.",
  "Acción en curso, hecho que la corta y paso siguiente.",
  "Właśnie ___ gazetę, kiedy nagle ___ telefon. ___ i odebrałem.",
  [["czytałem"], ["zadzwonił"], ["Wstałem"]],
);
b.gap(
  "pl-es-b1-u1a-gap-enter",
  "structure",
  "Completa en pasado con wejść: Kasia, Tomek, goście (grupo mixto).",
  "Masculino con -szedł, femenino con -szła, plural con -szli.",
  "Najpierw ___ Kasia, potem ___ Tomek, a na końcu ___ goście.",
  [["weszła"], ["wszedł"], ["weszli"]],
);
b.match(
  "pl-es-b1-u1a-match-prefixes",
  "structure",
  "Relaciona cada verbo con su movimiento.",
  "El prefijo marca la dirección.",
  [
    ["wszedł", "entró"],
    ["wyszedł", "salió"],
    ["podszedł", "se acercó"],
    ["odszedł", "se alejó"],
  ],
);
b.gap(
  "pl-es-b1-u1a-gap-prepositions",
  "structure",
  "Completa con do, z, od o na.",
  "Cada prefijo tiene su compañera: dentro, fuera, cerca o lejos.",
  "Wszedłem ___ salę. Wyszła ___ hotelu. Podeszliśmy ___ młodej pary. Odszedł ___ stołu bez słowa.",
  [["na"], ["z"], ["do"], ["od"]],
);
b.mc(
  "pl-es-b1-u1a-woman",
  "structure",
  "Kasia cuenta que entró y se acercó a la ventana. ¿Qué dice?",
  "Habla una mujer: la raíz masculina no sirve.",
  [
    "Weszłam i podeszłam do okna.",
    "Wszedłam i podszedłam do okna.",
    "Wszedłem i podszedłem do okna.",
  ],
);
b.gap(
  "pl-es-b1-u1a-gap-sit",
  "structure",
  "Completa en pasado con usiąść: Tomek, Kasia, goście (grupo mixto).",
  "La raíz cambia en femenino y en plural.",
  "Tomek ___ przy oknie, Kasia ___ obok niego, a goście ___ przy dużym stole.",
  [["usiadł"], ["usiadła"], ["usiedli"]],
);
b.order(
  "pl-es-b1-u1a-order-not-yet",
  "structure",
  "Ordena: Todavía no habían servido la comida.",
  "Jeszcze nie va delante del verbo.",
  ["Jeszcze", "nie", "podali", "obiadu."],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u1a-join-film",
  "transform",
  "Une las frases y empieza por Kiedy przyszedłem: Film zaczął się o ósmej. Przyszedłem dziesięć minut później. (usa już)",
  "La película empezó antes: już + perfectivo.",
  ["Kiedy przyszedłem, film już się zaczął.", "Kiedy przyszedłem, już zaczął się film."],
);
b.ta(
  "pl-es-b1-u1a-to-feminine",
  "transform",
  "Ponlo en boca de una mujer: Wstałem i wyszedłem z sali.",
  "Cambian las dos terminaciones y la raíz de wyjść.",
  ["Wstałam i wyszłam z sali."],
);
b.ta(
  "pl-es-b1-u1a-translate-never",
  "transform",
  "Escribe en polaco (habla un hombre): Nunca antes había visto el mar.",
  "Doble negación: nigdy + nie; el objeto va en genitivo.",
  [
    "Nigdy wcześniej nie widziałem morza.",
    "Wcześniej nigdy nie widziałem morza.",
    "Nigdy przedtem nie widziałem morza.",
  ],
);
b.ta(
  "pl-es-b1-u1a-translate-floor",
  "transform",
  "Escribe en polaco (habla una mujer): Me equivoqué de piso (de planta).",
  "Planta = piętro, en acusativo.",
  ["Pomyliłam piętro.", "Pomyliłam piętra."],
);
b.ta(
  "pl-es-b1-u1a-translate-sleeping",
  "transform",
  "Escribe en polaco (habla un hombre a una mujer): Estaba durmiendo cuando llamaste.",
  "Acción en curso en imperfectivo, llamada en perfectivo.",
  [
    "Spałem, kiedy zadzwoniłaś.",
    "Spałem, gdy zadzwoniłaś.",
    "Kiedy zadzwoniłaś, spałem.",
    "Gdy zadzwoniłaś, spałem.",
  ],
);
// SONAR
b.mc(
  "pl-es-b1-u1a-sound-which",
  "sound",
  "¿En qué palabra suena f la w inicial?",
  "Mira la letra siguiente: ante consonante sorda pierde la voz.",
  ["wstał", "weszła", "wesele"],
);
b.mc(
  "pl-es-b1-u1a-sound-koncu",
  "sound",
  "¿Cómo suena w końcu?",
  "La preposición se pega a la palabra y la k es sorda.",
  ["[fkońcu]", "[vekońcu]", "[ukońcu]"],
);
b.tf(
  "pl-es-b1-u1a-sound-domu",
  "sound",
  "En w domu la w suena f.",
  "La d es sonora, así que la w conserva su vibración.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u1a-culture-gorzko",
  "culture",
  "En una boda polaca todos gritan Gorzko! ¿Qué tienen que hacer los novios?",
  "La broma es que el vodka está amargo y hay que endulzarlo.",
  ["Besarse.", "Servir más azúcar.", "Cambiar la música."],
);
b.mc(
  "pl-es-b1-u1a-read-suitcase",
  "culture",
  "Texto Nie ta walizka: ¿cómo consiguió el señor el número de Kasia?",
  "Znalazł w środku wizytówkę z nazwiskiem i numerem Kasi.",
  [
    "Por una tarjeta que había en la maleta.",
    "Se lo dio la compañía aérea.",
    "Se lo dio el hotel.",
  ],
);
b.tf(
  "pl-es-b1-u1a-read-gingerbread",
  "culture",
  "Texto Nie ta walizka: el señor había comprado el pan de especias (pierniki) para Kasia.",
  "Wcześniej kupił je dla swoich włoskich wnuków.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u1a-write-anecdote",
  "express",
  "Escribe una anécdota sobre una confusión o un día de mala suerte (real o inventada). Combina los dos aspectos.",
  "Comprueba: inicio (Okazało się, że…), fondo en imperfectivo, giro con nagle + perfectivo, algo anterior con już o wcześniej, y un remate.",
  "Nie uwierzycie! W poniedziałek miałem bardzo ważne spotkanie. Padał deszcz, a ja byłem spóźniony, bo nie usłyszałem budzika. Kiedy dotarłem do biura, nikogo nie było. Usiadłem i czekałem. Właśnie czytałem swoje notatki, kiedy nagle weszła pani sprzątaczka i zapytała: „Co pan tu robi? Dzisiaj jest święto!”. Okazało się, że wszyscy już wcześniej o tym wiedzieli, tylko ja zapomniałem. Najpierw byłem zły, ale w końcu wróciłem do domu i spałem do dwunastej.",
  [
    "inicio y fondo en imperfectivo",
    "giro en perfectivo",
    "algo anterior con już o wcześniej",
    "remate",
  ],
  60,
  140,
  11,
);
b.write(
  "pl-es-b1-u1a-write-dialogue",
  "express",
  "Escribe un diálogo: un amigo cuenta cómo perdió y recuperó la cartera, y tú reaccionas al menos cuatro veces.",
  "Comprueba: las reacciones encajan con lo que cuenta y los pasos de la historia van en perfectivo.",
  "— Wiesz, co mi się wczoraj przydarzyło? Zgubiłem portfel. — No co ty! Gdzie? — Nie wiedziałem. Chciałem zapłacić za kawę i nie miałem portfela. — Ale wstyd! I co zrobiłeś? — Wróciłem do piekarni, bo wcześniej kupiłem tam chleb. — I co było dalej? — Zostawiłem portfel na ladzie, a sprzedawczyni go dla mnie schowała. — Całe szczęście!",
  ["cuatro reacciones", "pasos en perfectivo", "final feliz"],
  40,
  110,
  9,
);
console.log("B1 1A", b.save(), "unit 1 total", renumber(1, PL));
