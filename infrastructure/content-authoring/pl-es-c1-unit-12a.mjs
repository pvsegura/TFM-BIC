// Polish for Spanish speakers — C1 unit 12A (final task, esej: thesis, paragraph, cohesion with ten / taki / ów /
// powyższy and sentential co, jeśli chodzi o, pod względem, nie ulega wątpliwości, revising a draft) exercises.
//   node infrastructure/content-authoring/pl-es-c1-unit-12a.mjs
// Images are supplied by the owner at the end of C1: no image block until c1-u12-essay-pl.webp arrives.
import { kit, planImages, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "c1", status: "published" };
const b = kit(12, "pl-es-c1-unit-12-essay", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-c1-u12a-listen-cross",
  "perceive",
  "Diálogo: ¿por qué tacha el profesor la primera frase?",
  "Końcówki są piękne…",
  ["Porque no dice nada", "Porque tiene faltas", "Porque es demasiado larga"],
);
b.mc(
  "pl-es-c1-u12a-listen-thesis",
  "perceive",
  "Diálogo: ¿cuál es la tesis de Lucía?",
  "Jej część.",
  [
    "Callar también forma parte de la conversación.",
    "Los polacos no quieren hablar.",
    "Hoy en día la gente habla demasiado.",
  ],
);
b.mc(
  "pl-es-c1-u12a-listen-when",
  "perceive",
  "Diálogo: ¿cuándo se le ocurrió la tesis?",
  "Dopiero, gdy…",
  ["Al escribir la conclusión", "Antes de empezar", "Hablando con la abuela"],
);
b.mc(
  "pl-es-c1-u12a-listen-intro",
  "perceive",
  "Diálogo: según el profesor, ¿cuándo se escribe la introducción?",
  "Jak wszyscy.",
  ["Al final", "Al principio", "El día del examen"],
);
b.mc(
  "pl-es-c1-u12a-listen-pierogi",
  "perceive",
  "Diálogo: ¿qué hizo la abuela el primer día?",
  "Trzy razy.",
  ["Le sirvió más comida sin decir nada.", "Le contó tres historias.", "Le corrigió el acento."],
);
b.tf(
  "pl-es-c1-u12a-listen-last",
  "perceive",
  "Diálogo: al final Lucía sigue el consejo del profesor y se calla.",
  "Tres puntos.",
  true,
);
// CONECTAR
b.match(
  "pl-es-c1-u12a-match-vocab",
  "connect",
  "Une cada palabra con su traducción.",
  "Las partes y las fases de un texto.",
  [
    ["wstęp", "introducción"],
    ["rozwinięcie", "desarrollo"],
    ["akapit", "párrafo"],
    ["brudnopis", "borrador"],
  ],
);
b.mc(
  "pl-es-c1-u12a-cisza",
  "connect",
  "De noche, en el bosque, no se oye nada. ¿Qué hay?",
  "Ausencia de ruido.",
  ["cisza", "milczenie", "przemilczenie"],
);
b.mc(
  "pl-es-c1-u12a-door",
  "connect",
  "En una puerta pone Wstęp wzbroniony. ¿Qué significa?",
  "No es un texto.",
  ["Prohibida la entrada", "Falta la introducción", "Empuje la puerta"],
);
b.tf(
  "pl-es-c1-u12a-paragraf",
  "connect",
  "Paragraf significa «párrafo de una redacción».",
  "Falso amigo.",
  false,
);
// ESTRUCTURAR
b.mc(
  "pl-es-c1-u12a-is-thesis",
  "structure",
  "¿Cuál de estas frases es una tesis?",
  "Alguien podría negarla.",
  [
    "Gotowanie uczy więcej niż niejedna książka.",
    "Istnieje wiele kuchni na świecie.",
    "W tym eseju napiszę o gotowaniu.",
  ],
);
b.mc(
  "pl-es-c1-u12a-co",
  "structure",
  "Zdał egzamin za pierwszym razem, ___ wszystkich zaskoczyło.",
  "Toda la frase anterior.",
  ["co", "który", "które"],
);
b.mc(
  "pl-es-c1-u12a-czego",
  "structure",
  "Odszedł bez słowa, ___ do dziś nie rozumiem.",
  "Rozumieć negado.",
  ["czego", "co", "czym"],
);
b.mc(
  "pl-es-c1-u12a-chodzi",
  "structure",
  "«En cuanto a la gramática, no hay errores.» ¿Qué eliges?",
  "O + acusativo.",
  [
    "Jeśli chodzi o gramatykę, nie ma błędów.",
    "Jeśli chodzi o gramatyce, nie ma błędów.",
    "Jeśli chodzi gramatyka, nie ma błędów.",
  ],
);
b.mc(
  "pl-es-c1-u12a-wzgledem",
  "structure",
  "Pod względem ___ oba hotele są podobne.",
  "Genitivo.",
  ["ceny", "cenę", "ceną"],
);
b.mc("pl-es-c1-u12a-ow", "structure", "¿Qué forma de ów va con zjawisko?", "Neutro.", [
  "owo",
  "owa",
  "ów",
]);
b.mc(
  "pl-es-c1-u12a-cautious",
  "structure",
  "¿Qué frase encaja mejor en un ensayo?",
  "Con medida.",
  [
    "Młodzi ludzie na ogół czytają w telefonie.",
    "Żaden młody człowiek nigdy nie czyta.",
    "Wszyscy młodzi są tacy sami.",
  ],
);
b.match(
  "pl-es-c1-u12a-match-parts",
  "structure",
  "Une cada parte con su tarea.",
  "¿Para qué sirve?",
  [
    ["wstęp", "escena y tesis"],
    ["przykład", "muestra la idea en la práctica"],
    ["owszem, …", "cede ante el contrario"],
    ["zakończenie", "contesta a «¿y qué?»"],
  ],
);
b.gap(
  "pl-es-c1-u12a-gap-cohesion",
  "structure",
  "Completa con powyższy, taka, co (en la forma que ya tienen).",
  "Adjetivo, adjetivo, frase entera.",
  "___ przykład wiele wyjaśnia. ___ postawa zdarza się rzadko. Nikt nie protestował, ___ mnie ucieszyło.",
  [["Powyższy"], ["Taka"], ["co"]],
);
b.gap(
  "pl-es-c1-u12a-gap-map",
  "structure",
  "Completa con uwagę, skoro, ile.",
  "Unidades 10 y 11.",
  "Biorąc pod ___ jego wiek, to sukces. ___ sam tak mówi, uwierzmy mu. To nie tyle wada, ___ styl.",
  [["uwagę"], ["Skoro"], ["ile"]],
);
b.tf(
  "pl-es-c1-u12a-repeat",
  "structure",
  "Un buen zakończenie repite la introducción con las mismas palabras.",
  "Tiene que aportar algo.",
  false,
);
b.order(
  "pl-es-c1-u12a-order-paragraph",
  "structure",
  "Ordena el párrafo: idea, ejemplo, conclusión, matiz.",
  "Jednak anuncia el matiz.",
  [
    "Czytanie na głos poprawia tekst.",
    "Wczoraj znalazłam w ten sposób trzy błędy.",
    "Ucho zatem widzi więcej niż oko.",
    "Lepiej jednak nie robić tego w tramwaju.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-c1-u12a-to-co",
  "transform",
  "Une las dos frases con co: Nie zadzwonił. To mnie zmartwiło.",
  "Coma y co.",
  ["Nie zadzwonił, co mnie zmartwiło."],
);
b.ta(
  "pl-es-c1-u12a-to-chodzi",
  "transform",
  "Empieza por Jeśli chodzi o: Pogoda była świetna. (… pogodę, była świetna)",
  "Acusativo y coma.",
  ["Jeśli chodzi o pogodę, była świetna.", "Jeśli chodzi o pogodę, to była świetna."],
);
b.ta(
  "pl-es-c1-u12a-to-doubt",
  "transform",
  "Empieza por Nie ulega wątpliwości: Ona ma talent.",
  "Coma ante że.",
  ["Nie ulega wątpliwości, że ona ma talent.", "Nie ulega wątpliwości, że ma talent."],
);
b.ta(
  "pl-es-c1-u12a-fix-case",
  "transform",
  "Corrige el error: Pod względem kulturę to miasto jest wyjątkowe.",
  "Genitivo.",
  ["Pod względem kultury to miasto jest wyjątkowe."],
);
b.ta(
  "pl-es-c1-u12a-soften",
  "transform",
  "Suaviza con na ogół en lugar de zawsze: Turyści zawsze przyjeżdżają latem.",
  "Cambia una expresión.",
  ["Turyści na ogół przyjeżdżają latem."],
);
b.ta(
  "pl-es-c1-u12a-translate-silence",
  "transform",
  "Di en polaco: Tal silencio significa algo. (silencio = cisza)",
  "Femenino.",
  ["Taka cisza coś znaczy.", "Taka cisza coś oznacza."],
);
// SONAR
b.mc("pl-es-c1-u12a-sound-ow", "sound", "¿Cómo suena ów?", "Vocal y consonante final.", [
  "[uf]",
  "[ov]",
  "[ou]",
]);
b.mc("pl-es-c1-u12a-sound-wstep", "sound", "¿Cómo empieza wstęp?", "Antes de una sorda.", [
  "[fst]",
  "[vest]",
  "[ust]",
]);
b.tf(
  "pl-es-c1-u12a-sound-comma",
  "sound",
  "En Milczała, co mnie zdziwiło haces una pausa antes de co.",
  "La coma se oye.",
  true,
);
// CULTURA
b.mc(
  "pl-es-c1-u12a-culture-cold",
  "culture",
  "Ensayo de Lucía: ¿cómo se reconoce el silencio frío?",
  "Herbata.",
  ["Nadie ofrece té.", "Nadie apaga la tele.", "Todos miran el reloj."],
);
b.mc(
  "pl-es-c1-u12a-culture-reporter",
  "culture",
  "¿Quién es famoso por sus reportajes literarios?",
  "Reportero polaco.",
  ["Ryszard Kapuściński", "Fryderyk Chopin", "Robert Lewandowski"],
);
b.tf(
  "pl-es-c1-u12a-culture-rozprawka",
  "culture",
  "La rozprawka es un texto argumentativo que se aprende en la escuela polaca.",
  "Wstęp, rozwinięcie, zakończenie.",
  true,
);
// EXPRESAR
b.write(
  "pl-es-c1-u12a-write-intro",
  "express",
  "Escribe en polaco solo la introducción de un ensayo titulado «Czy warto się nudzić?»: una escena concreta, lo que muchos pensarían y tu tesis en la última frase.",
  "Comprueba: sin w dzisiejszych czasach, escena en dos frases, tesis discutible al final.",
  "W poczekalni u dentysty siedziało nas dziewięcioro i ośmioro patrzyło w telefon. Dziewiąty, mały chłopiec, liczył płytki na podłodze. Po kwadransie wymyślił z nich całe państwo, z rzekami i królem. Wielu powiedziałoby, że biedak się nudził i że ktoś powinien dać mu tablet. Ja uważam inaczej: nuda to nie stracony czas, lecz miejsce, w którym zaczynają się pomysły.",
  ["escena", "tesis", "estilo"],
  40,
  110,
  9,
);
b.write(
  "pl-es-c1-u12a-write-essay",
  "express",
  "Tarea final: escribe en polaco un ensayo breve sobre «Czy można przyjaźnić się z kimś, kto myśli inaczej?». Cuatro párrafos: introducción con tesis, argumento con ejemplo, concesión y réplica, conclusión. (Haz la versión de unas 200 palabras en tu cuaderno).",
  "Comprueba: tesis al final del primer párrafo, una idea por párrafo, taki / ten / co para enlazar, al menos tres estructuras de C1, conclusión que no repita.",
  "Mój sąsiad i ja głosujemy na różne partie, a od dziewięciu lat mamy wspólne schody. Mamy też wspólną miotłę. Dlatego bronię mało popularnej tezy: przyjaźń nie potrzebuje zgody, tylko ciekawości. // Kiedy się kłócimy, muszę szukać lepszych argumentów, co dobrze mi robi. Rzadko mnie przekonuje, ale wychodzę z jego kuchni, myśląc. Takiego prezentu nie dostanę od kogoś, kto zawsze przyznaje mi rację. // Owszem, są granice. Co innego widzieć świat inaczej, a co innego gardzić ludźmi. Tej różnicy nie załatwi żadna kawa. // Mimo to w każdą niedzielę słyszę jego kroki i stawiam na stole dwie filiżanki. Może pytanie nie brzmi, czy możemy się przyjaźnić, lecz kto dziś wyniesie śmieci.",
  ["tesis y estructura", "cohesión", "estructuras de C1", "estilo"],
  90,
  220,
  12,
);
planImages([
  {
    asset: "c1-u12-essay-pl.webp",
    prompt:
      "University office in Warsaw in June with tall bookshelves and an open window: a young dark-haired Spanish woman with a printed essay full of red corrections (text not readable) presses her lips together in comic silence, a professor in his forties with glasses and a red pen raises an eyebrow kindly, a young woman friend beside her suppresses a laugh, a plate of pierogi stands absurdly on a pile of books, warm light, photorealistic colour photograph, no readable text, no logos",
  },
]);
console.log("C1 12A", b.save(), "unit 12 total", renumber(12, PL));
