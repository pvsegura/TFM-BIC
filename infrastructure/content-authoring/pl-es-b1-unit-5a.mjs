// Polish for Spanish speakers — B1 unit 5A (Nie sądzę, żeby… opinions, agreement, masculine personal plural) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-5a.mjs
// Images are supplied by the owner (no paid API). The lesson has no image block until
// b1-u5-debate.webp arrives (a missing image fails content:validate and every deploy).
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(5, "pl-es-b1-unit-5-opinions", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u5a-listen-topic",
  "perceive",
  "Diálogo: ¿de qué discuten los amigos?",
  "Znowu mówią o tym, żeby zlikwidować zmianę czasu.",
  ["De si hay que quitar el cambio de hora.", "Del precio del tranvía.", "De una serie nueva."],
);
b.mc(
  "pl-es-b1-u5a-listen-magda",
  "perceive",
  "Diálogo: ¿qué opina Magda?",
  "Uważam, że przestawianie zegarków dwa razy w roku to absurd.",
  [
    "Que cambiar la hora dos veces al año es absurdo.",
    "Que todo está bien como está.",
    "Que hay que acostarse antes.",
  ],
);
b.mc(
  "pl-es-b1-u5a-listen-dark",
  "perceive",
  "Diálogo: ¿qué dice Kasia del invierno en Polonia?",
  "W grudniu o wpół do czwartej jest już ciemno.",
  [
    "Que en diciembre se hace de noche a las tres y media.",
    "Que en diciembre hay luz hasta las diez.",
    "Que en diciembre nunca hace frío.",
  ],
);
b.tf(
  "pl-es-b1-u5a-listen-tired",
  "perceive",
  "Diálogo: Magda cree que el reloj tiene la culpa de que estén cansados.",
  "Nie sądzę, żeby to była wina zegarka. Jesteśmy zmęczeni, bo oglądamy seriale.",
  false,
);
b.mc(
  "pl-es-b1-u5a-listen-tomek",
  "perceive",
  "Diálogo: ¿de qué depende la opinión de Tomek?",
  "Jeśli zmiana czasu oznacza, że bar wcześniej zamykają, to się nie zgadzam.",
  ["De si el bar cerrará antes.", "Del tiempo en invierno.", "De lo que piense Kasia."],
);
b.mc(
  "pl-es-b1-u5a-listen-end",
  "perceive",
  "Diálogo: ¿cómo acaba la discusión?",
  "Uciekł nam ostatni tramwaj!",
  [
    "Se les escapa el último tranvía.",
    "Javier le da la razón a Magda.",
    "El bar cierra antes de tiempo.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u5a-match-agree",
  "connect",
  "Relaciona las expresiones con su traducción.",
  "Acuerdo y desacuerdo.",
  [
    ["Masz rację.", "Tienes razón."],
    ["Nie zgadzam się.", "No estoy de acuerdo."],
    ["Ależ skąd!", "¡Qué va!"],
    ["Możliwe.", "Puede ser."],
    ["To zależy.", "Depende."],
  ],
);
b.match(
  "pl-es-b1-u5a-match-react",
  "connect",
  "Relaciona cada frase con la mejor reacción.",
  "¿Acuerdo, acuerdo a medias o desacuerdo?",
  [
    ["Poniedziałek to najgorszy dzień tygodnia.", "No właśnie, dokładnie."],
    ["Najlepiej w ogóle nie jeść kolacji.", "Ależ skąd!"],
    ["Pociąg jest wygodniejszy niż samolot.", "No tak, ale jest wolniejszy."],
    ["Lepiej mieszkać w centrum czy na obrzeżach?", "To zależy od pracy."],
  ],
);
b.mc(
  "pl-es-b1-u5a-racja",
  "connect",
  "«No tienes razón.» ¿Qué eliges?",
  "La negación pide genitivo.",
  ["Nie masz racji.", "Nie masz rację.", "Nie jesteś racja."],
);
b.gap(
  "pl-es-b1-u5a-gap-vocab",
  "connect",
  "Completa con: zdaniem, sądzisz, zgadzam, zależy.",
  "Opinión, pregunta, acuerdo y dependencia.",
  "Moim ___ to za drogie. A ty co o tym ___? Całkowicie się z tobą ___. Wszystko ___ od pogody.",
  [["zdaniem"], ["sądzisz"], ["zgadzam"], ["zależy"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u5a-think",
  "structure",
  "«Creo que tienes razón.» ¿Qué eliges?",
  "Afirmación: że + indicativo.",
  ["Myślę, że masz rację.", "Myślę, żebyś miał rację.", "Myślę mieć rację."],
);
b.mc(
  "pl-es-b1-u5a-doubt",
  "structure",
  "«No creo que sea verdad» (con duda marcada). ¿Qué eliges?",
  "La duda marcada usa żeby + pasado.",
  [
    "Nie sądzę, żeby to była prawda.",
    "Nie sądzę, żeby to jest prawda.",
    "Nie sądzę, że to byłaby prawda.",
  ],
);
b.gap(
  "pl-es-b1-u5a-gap-zeby",
  "structure",
  "Completa con la forma en -ł / -ła / -li tras żeby: przyjść (on), mieć (ty, hombre), być (to).",
  "Tras żeby va la forma de pasado.",
  "Wątpię, żeby ___ na czas. Nie sądzę, żebyś ___ rację. Nie wydaje mi się, żeby to ___ dobry pomysł.",
  [["przyszedł"], ["miał"], ["był"]],
);
b.mc(
  "pl-es-b1-u5a-strange",
  "structure",
  "«Es raro que no diga nada.» ¿Qué eliges?",
  "Para valorar, że + indicativo.",
  ["Dziwne, że nic nie mówi.", "Dziwne, żeby nic nie mówił.", "Dziwne, że nic nie mówiłby."],
);
b.gap(
  "pl-es-b1-u5a-gap-ze",
  "structure",
  "Completa con że o żeby.",
  "Valoración y afirmación con że; duda marcada con żeby.",
  "Szkoda, ___ nie przyszedłeś. Wątpię, ___ to się udało. To prawda, ___ mało śpimy. Dziwne, ___ tramwaj się spóźnia.",
  [["że"], ["żeby"], ["że"], ["że"]],
);
b.mc(
  "pl-es-b1-u5a-not-true",
  "structure",
  "«No es verdad que durmamos poco.» ¿Qué eliges?",
  "To nieprawda, że + indicativo.",
  ["To nieprawda, że mało śpimy.", "To nieprawda, żebyśmy mało spali.", "To nieprawda mało spać."],
);
b.gap(
  "pl-es-b1-u5a-gap-prepositions",
  "structure",
  "Completa con z, co do, od.",
  "Con quién, en qué y de qué depende.",
  "Zgadzam się ___ Magdą. Zgadzam się ___ ceny, ale nie ___ terminu. To zależy ___ pogody.",
  [["z"], ["co do"], ["co do"], ["od"]],
);
b.gap(
  "pl-es-b1-u5a-gap-virile",
  "structure",
  "Completa en plural: zmęczony, miły, dobry, wysoki (hombres o grupo mixto).",
  "Cambia la consonante final.",
  "Po pracy wszyscy są ___. Twoi koledzy są bardzo ___. To ___ lekarze. Koszykarze są ___.",
  [["zmęczeni"], ["mili"], ["dobrzy"], ["wysocy"]],
);
b.mc(
  "pl-es-b1-u5a-virile-women",
  "structure",
  "«Mis hermanas están cansadas.» ¿Qué eliges?",
  "Sin hombres en el grupo no hay forma personal.",
  ["Moje siostry są zmęczone.", "Moje siostry są zmęczeni.", "Moje siostry są zmęczona."],
);
b.match(
  "pl-es-b1-u5a-match-plural",
  "structure",
  "Une cada sujeto con su final.",
  "¿Hay hombres en el grupo?",
  [
    ["Hiszpanie są", "zmęczeni."],
    ["Hiszpanki są", "zmęczone."],
    ["Okna są", "otwarte."],
    ["Moi rodzice są", "przyzwyczajeni."],
  ],
);
b.order(
  "pl-es-b1-u5a-order-concede",
  "structure",
  "Ordena: Es verdad que es caro, pero merece la pena.",
  "Primero se concede, luego ale.",
  ["To prawda,", "że jest drogo,", "ale", "warto."],
);
b.mc(
  "pl-es-b1-u5a-wydaje",
  "structure",
  "«Me parece que va a llover.» ¿Qué eliges?",
  "Wydaje mi się, że + futuro.",
  [
    "Wydaje mi się, że będzie padać.",
    "Wydaje mi się, żeby padało.",
    "Wydaję się, że będzie padać.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u5a-to-negative-racja",
  "transform",
  "Dilo en negativo: Masz rację.",
  "Tras la negación, genitivo.",
  ["Nie masz racji."],
);
b.ta(
  "pl-es-b1-u5a-to-doubt",
  "transform",
  "Niégalo con duda marcada: Myślę, że będzie padać.",
  "Nie sądzę, żeby + pasado de padać (ono).",
  ["Nie sądzę, żeby padało.", "Nie sądzę, żeby miało padać."],
);
b.ta(
  "pl-es-b1-u5a-to-plural",
  "transform",
  "Pásalo a plural (hablando de los polacos): Polak jest zmęczony.",
  "Plural masculino personal en el sustantivo y en el adjetivo.",
  ["Polacy są zmęczeni."],
);
b.ta(
  "pl-es-b1-u5a-translate-agree",
  "transform",
  "Escribe en polaco: Estoy de acuerdo contigo.",
  "Zgadzać się z + instrumental.",
  ["Zgadzam się z tobą."],
);
b.ta(
  "pl-es-b1-u5a-translate-pity",
  "transform",
  "Escribe en polaco: Es una pena que no puedas venir.",
  "Szkoda, że + indicativo.",
  ["Szkoda, że nie możesz przyjść.", "Szkoda, że nie możesz przyjechać."],
);
b.ta(
  "pl-es-b1-u5a-translate-depends",
  "transform",
  "Escribe en polaco: Depende del precio.",
  "Zależeć od + genitivo.",
  ["To zależy od ceny.", "Zależy od ceny."],
);
// SONAR
b.mc("pl-es-b1-u5a-sound-polacy", "sound", "¿Cómo suena Polacy?", "La k se convierte en c.", [
  "[polatsy]",
  "[polaky]",
  "[polaki]",
]);
b.mc(
  "pl-es-b1-u5a-sound-dobrzy",
  "sound",
  "¿Cómo suena la rz de dobrzy?",
  "Tras b, sonora, conserva la voz.",
  ["Como ż.", "Como una r española.", "Como sz."],
);
b.tf(
  "pl-es-b1-u5a-sound-zmeczeni",
  "sound",
  "En zmęczeni la n final suena dura, como en español.",
  "Delante de i se ablanda: ń.",
  false,
);
// CULTURA
b.mc(
  "pl-es-b1-u5a-culture-interrupt",
  "culture",
  "En una discusión polaca, ¿qué suele considerarse de mala educación?",
  "Se espera a que el otro termine la frase.",
  ["Interrumpir mucho.", "Dar tu opinión.", "Decir que no estás de acuerdo."],
);
b.mc(
  "pl-es-b1-u5a-read-2019",
  "culture",
  "Texto Czy czas zmienić czas?: ¿qué pasó en 2019?",
  "W 2019 roku Parlament Europejski zagłosował za tym, żeby skończyć ze zmianą czasu.",
  [
    "El Parlamento Europeo votó a favor de acabar con el cambio de hora.",
    "Polonia dejó de cambiar la hora.",
    "La UE eligió el horario de invierno.",
  ],
);
b.tf(
  "pl-es-b1-u5a-read-still",
  "culture",
  "Texto Czy czas zmienić czas?: los polacos ya no cambian la hora.",
  "Dlatego zegarki dalej zmieniamy.",
  false,
);
// EXPRESAR
b.write(
  "pl-es-b1-u5a-write-opinion",
  "express",
  "Escribe un comentario corto en un foro: ¿es mejor trabajar desde casa o en la oficina?",
  "Comprueba: dos opiniones con że, una duda con nie sądzę, żeby…, una valoración con że, y una concesión con ale.",
  "Moim zdaniem praca z domu jest wygodniejsza, ale nie sądzę, żeby była lepsza dla wszystkich. Uważam, że oszczędzamy czas i pieniądze, bo nie trzeba jechać tramwajem. To prawda, że w domu jest ciszej, ale prawdą jest też, że człowiek czuje się samotny. Szkoda, że niektóre firmy nie pozwalają wybierać. Według mnie najlepiej pracować dwa albo trzy dni w domu, a resztę w biurze.",
  ["dos opiniones con że", "duda con żeby", "valoración con że", "concesión"],
  45,
  120,
  9,
);
b.write(
  "pl-es-b1-u5a-write-debate",
  "express",
  "Escribe un diálogo entre dos personas que no opinan igual sobre los móviles en el colegio.",
  "Comprueba: co o tym myślisz?, opiniones y dudas, un acuerdo parcial y un final con humor.",
  "— Co myślisz o telefonach w szkole? — Uważam, że trzeba ich zakazać. Dzieci w ogóle nie słuchają. — No tak, ale nie sądzę, żeby telefon był problemem. Nic dziwnego, że się nudzą, jeśli lekcja jest nudna. — W tym masz rację, ale to absurd, że oglądają filmiki na matematyce. — Dobra, zostańmy przy swoich zdaniach. — Zgoda. Pożyczysz mi telefon? Mój się rozładował.",
  ["pregunta por la opinión", "opiniones y dudas", "acuerdo parcial", "final"],
  40,
  110,
  9,
);
console.log("B1 5A", b.save(), "unit 5 total", renumber(5, PL));
