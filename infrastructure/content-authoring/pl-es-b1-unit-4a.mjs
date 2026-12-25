// Polish for Spanish speakers — B1 unit 4A (Cieszę się, że jesteś! emotions, their cases, że + indicative, position of się) exercises.
//   node infrastructure/content-authoring/pl-es-b1-unit-4a.mjs
// Images are supplied by the owner (no paid API); both courses share b1-u4-airport.webp.
import { kit, renumber } from "./ex-kit.mjs";

const PL = { language: "pl", instruction: "es", level: "b1" };
const b = kit(4, "pl-es-b1-unit-4-emotions", 0, PL);
// PERCIBIR
b.mc(
  "pl-es-b1-u4a-listen-worry",
  "perceive",
  "Diálogo: ¿de qué tiene miedo Tomek al principio?",
  "Boję się, że spóźniła się na samolot.",
  [
    "De que Ania haya perdido el avión.",
    "De haberse equivocado de aeropuerto.",
    "De haber olvidado las flores.",
  ],
);
b.mc(
  "pl-es-b1-u4a-listen-flowers",
  "perceive",
  "Diálogo: ¿cómo explica Tomek las flores?",
  "Wstyd mi przychodzić z pustymi rękami.",
  ["Le da vergüenza ir sin nada.", "Son un regalo de Javier.", "Las ha comprado para su madre."],
);
b.tf(
  "pl-es-b1-u4a-listen-hat",
  "perceive",
  "Diálogo: Ania va bien abrigada, con gorro.",
  "A gdzie twoja czapka? Jest minus pięć!",
  false,
);
b.mc(
  "pl-es-b1-u4a-listen-jealous",
  "perceive",
  "Diálogo: ¿por qué le dice Tomek a Pablo «za dobrze»?",
  "A kim jest ten chłopak, który niesie twoją walizkę?",
  [
    "Porque está celoso.",
    "Porque no entiende lo que dice Pablo.",
    "Porque es su profesor de polaco.",
  ],
);
b.mc(
  "pl-es-b1-u4a-listen-cousin",
  "perceive",
  "Diálogo: ¿quién es en realidad Pablo?",
  "To mój kuzyn, syn cioci z Walencji.",
  ["El primo de Javier.", "El novio de Ania.", "El jefe de Ania."],
);
b.mc(
  "pl-es-b1-u4a-listen-mood",
  "perceive",
  "Diálogo: ¿cómo cambia el humor de Tomek?",
  "De los nervios a los celos y, al final, al alivio.",
  [
    "Está nervioso, luego celoso y al final feliz.",
    "Está aburrido todo el rato.",
    "Empieza contento y acaba enfadado.",
  ],
);
// CONECTAR
b.match(
  "pl-es-b1-u4a-match-emotions",
  "connect",
  "Relaciona las emociones con su traducción.",
  "Todas llevan się.",
  [
    ["martwić się", "preocuparse"],
    ["bać się", "tener miedo"],
    ["wstydzić się", "tener vergüenza"],
    ["dziwić się", "extrañarse"],
    ["wzruszyć się", "emocionarse"],
  ],
);
b.match(
  "pl-es-b1-u4a-match-jest-mi",
  "connect",
  "Relaciona la situación con la frase.",
  "Piensa en cómo te sentirías tú.",
  [
    ["Tu mejor amigo se va a vivir lejos.", "Jest mi smutno."],
    ["Has olvidado el cumpleaños de tu madre.", "Wstyd mi."],
    ["Te acaban de presentar a alguien.", "Miło mi."],
    ["¿Té o café? No tienes preferencia.", "Jest mi wszystko jedno."],
  ],
);
b.mc(
  "pl-es-b1-u4a-zdenerwowany",
  "connect",
  "Jestem zdenerwowana, zaraz mam egzamin. ¿Cómo está esta persona?",
  "La palabra lleva dentro nerw.",
  ["Nerviosa.", "Emocionada y feliz.", "Aburrida."],
);
b.gap(
  "pl-es-b1-u4a-gap-vocab",
  "connect",
  "Completa con: cieszę, boję, martwię, nudzę.",
  "Alegría, miedo, preocupación y aburrimiento.",
  "___ się, że zdałeś egzamin! ___ się ciemności, dlatego śpię przy lampce. ___ się o dziadka, jest chory. ___ się na tym filmie, chodźmy do domu.",
  [["Cieszę"], ["Boję"], ["Martwię"], ["Nudzę"]],
);
// ESTRUCTURAR
b.mc(
  "pl-es-b1-u4a-glad-here",
  "structure",
  "«Me alegro de que estés aquí.» ¿Qué eliges?",
  "Emoción: że + indicativo.",
  ["Cieszę się, że tu jesteś.", "Cieszę się, żebyś tu był.", "Cieszę się, że tu byś był."],
);
b.gap(
  "pl-es-b1-u4a-gap-ze-zeby",
  "structure",
  "Completa con że o żebyś.",
  "¿Sientes algo o quieres algo?",
  "Cieszę się, ___ przyszedłeś. Chcę, ___ przyszedł jutro. Przykro mi, ___ jesteś chory. Proszę, ___ do mnie zadzwonił.",
  [["że"], ["żebyś"], ["że"], ["żebyś"]],
);
b.gap(
  "pl-es-b1-u4a-gap-genitive",
  "structure",
  "Completa en genitivo: pies, egzamin, ciemność, prezent.",
  "Bać się va sin preposición; cieszyć się, con z.",
  "Moja siostra boi się ___. Wszyscy boją się ___. Mały Staś boi się ___. Babcia cieszy się z ___.",
  [["psa"], ["egzaminu"], ["ciemności"], ["prezentu"]],
);
b.gap(
  "pl-es-b1-u4a-gap-prepositions",
  "structure",
  "Completa con za, o, z, na.",
  "Cada emoción tiene su preposición.",
  "Tęsknię ___ Hiszpanią. Martwię się ___ ciebie. Cieszę się ___ twojej wizyty. Cieszymy się ___ wakacje. Nie złość się ___ mnie!",
  [["za"], ["o"], ["z"], ["na"], ["na"]],
);
b.mc(
  "pl-es-b1-u4a-miss-you",
  "structure",
  "«Te echo de menos.» ¿Qué eliges?",
  "Za + instrumental.",
  ["Tęsknię za tobą.", "Tęsknię ciebie.", "Tęsknię o ciebie."],
);
b.gap(
  "pl-es-b1-u4a-gap-instrumental",
  "structure",
  "Completa en instrumental: dom, mama, wy, morze.",
  "Tęsknić za + instrumental.",
  "Tęsknię za ___. Dzieci tęsknią za ___. Bardzo za ___ tęsknimy. Ania tęskni za ___.",
  [["domem"], ["mamą"], ["wami"], ["morzem"]],
);
b.match(
  "pl-es-b1-u4a-match-cases",
  "structure",
  "Une cada comienzo con su final.",
  "El caso del final delata al verbo.",
  [
    ["Boję się", "pająków."],
    ["Martwię się o", "babcię."],
    ["Tęsknię za", "bratem."],
    ["Dziwię się", "Tomkowi."],
  ],
);
b.mc(
  "pl-es-b1-u4a-fly",
  "structure",
  "«Me da miedo volar.» ¿Qué eliges?",
  "Misma persona: infinitivo.",
  ["Boję się latać.", "Boję się, żebym latał.", "Boję się o latanie samolotu."],
);
b.gap(
  "pl-es-b1-u4a-gap-dative",
  "structure",
  "Completa con el pronombre en dativo: yo, ella, nosotros, él.",
  "Jest + dativo + adverbio.",
  "Jest ___ bardzo smutno. Było ___ wstyd, bo zapomniała o urodzinach siostry. Było ___ miło państwa poznać. Jest ___ przykro, że nie zdążył.",
  [["mi"], ["jej"], ["nam"], ["mu"]],
);
b.mc(
  "pl-es-b1-u4a-adverb-adjective",
  "structure",
  "¿Qué frase es correcta?",
  "Con dativo va un adverbio; con jestem, un adjetivo que concuerda.",
  ["Jest mi smutno.", "Jest mi smutna.", "Jestem smutno."],
);
b.mc(
  "pl-es-b1-u4a-looking-forward",
  "structure",
  "«Me hacen mucha ilusión las vacaciones» (aún no han llegado). ¿Qué eliges?",
  "Alegría por algo que esperas.",
  [
    "Bardzo się cieszę na wakacje.",
    "Bardzo się cieszę z wakacjami.",
    "Bardzo się cieszę o wakacje.",
  ],
);
b.order(
  "pl-es-b1-u4a-order-surprise",
  "structure",
  "Ordena: Me sorprende que no haya llamado.",
  "Dziwię się, coma, że + pasado normal.",
  ["Dziwię", "się,", "że", "nie", "zadzwoniła."],
);
b.mc(
  "pl-es-b1-u4a-fear-future",
  "structure",
  "«Tengo miedo de que Ania llegue tarde mañana.» ¿Qué eliges?",
  "Que + subjuntivo se convierte aquí en że + futuro.",
  [
    "Boję się, że Ania się jutro spóźni.",
    "Boję się, żeby Ania się jutro spóźniła.",
    "Boję się, że Ania się jutro spóźniła.",
  ],
);
// TRANSFORMAR
b.ta(
  "pl-es-b1-u4a-join-glad",
  "transform",
  "Une y empieza por Cieszę się: Zdałaś egzamin.",
  "Coma, że y el verbo sin cambios.",
  ["Cieszę się, że zdałaś egzamin."],
);
b.ta(
  "pl-es-b1-u4a-join-sorry",
  "transform",
  "Une y empieza por Przykro mi: Nie możesz przyjść.",
  "Coma, że y el verbo sin cambios.",
  ["Przykro mi, że nie możesz przyjść."],
);
b.ta(
  "pl-es-b1-u4a-translate-see",
  "transform",
  "Escribe en polaco (a un amigo): Me alegro de verte.",
  "Cieszę się prefiere że también para la misma persona.",
  ["Cieszę się, że cię widzę."],
);
b.ta(
  "pl-es-b1-u4a-translate-worry",
  "transform",
  "Escribe en polaco: Estoy preocupado por mi hermano.",
  "Martwić się o + acusativo.",
  ["Martwię się o brata.", "Martwię się o mojego brata."],
);
b.ta(
  "pl-es-b1-u4a-translate-miss",
  "transform",
  "Escribe en polaco: Echamos de menos a la abuela.",
  "Tęsknić en plural y babcia en instrumental.",
  ["Tęsknimy za babcią."],
);
// SONAR
b.mc(
  "pl-es-b1-u4a-sound-first",
  "sound",
  "¿Qué frase es imposible en polaco?",
  "Się necesita una palabra en la que apoyarse.",
  ["Się cieszę.", "Cieszę się.", "Bardzo się cieszę."],
);
b.mc(
  "pl-es-b1-u4a-sound-how",
  "sound",
  "¿Cómo suena się en una conversación normal?",
  "La ę final pierde la nasal.",
  ["[śe], corta y sin acento.", "[sien], con acento.", "[sje], con acento."],
);
b.order(
  "pl-es-b1-u4a-sound-order",
  "sound",
  "Ordena la pregunta y léela en voz alta: ¿De qué tienes miedo?",
  "Się se apoya en la palabra interrogativa.",
  ["Czego", "się", "boisz?"],
);
// CULTURA
b.mc(
  "pl-es-b1-u4a-culture-threshold",
  "culture",
  "Un amigo polaco te abre la puerta y no te da la mano. ¿Por qué?",
  "Hay una superstición sobre el umbral.",
  ["Espera a que hayas entrado.", "Está enfadado.", "En Polonia nunca se da la mano."],
);
b.mc(
  "pl-es-b1-u4a-culture-flowers",
  "culture",
  "¿Qué ramo llevas a una cena en Polonia?",
  "El número par y cierta flor recuerdan a los cementerios.",
  ["Siete tulipanes.", "Seis rosas.", "Cinco crisantemos."],
);
b.mc(
  "pl-es-b1-u4a-read-sent",
  "culture",
  "Texto Wiadomość do Ani: ¿qué pasó con el mensaje?",
  "Wiadomość wysłana o 23:47 do grupy „Święta z Anią”.",
  ["Tomek lo mandó por error a todo el grupo.", "Tomek lo borró.", "Ania no lo leyó nunca."],
);
// EXPRESAR
b.write(
  "pl-es-b1-u4a-write-message",
  "express",
  "Una amiga ha vuelto a tu ciudad después de tres años en el extranjero. Escríbele un mensaje sobre lo que sientes.",
  "Comprueba: cieszę się, że…; cieszę się z o na…; tęsknić za; martwić się o; una frase con jest mi… o wstyd mi.",
  "Cześć, Marta! Bardzo się cieszę, że wróciłaś. Trzy lata to długo i często za tobą tęskniłem. Wstyd mi, że tak rzadko pisałem. Cieszę się, że znowu mieszkasz blisko mnie: nareszcie mam z kim chodzić do kina! Dziwię się, że nie jesteś zmęczona po przeprowadzce. Trochę się o ciebie martwię, bo wiem, że będziesz tęsknić za morzem. Jeśli będzie ci smutno, zadzwoń, ugotujemy razem zupę rybną. Cieszę się na piątek! Ściskam, Carlos.",
  ["cieszę się, że…", "tęsknić za", "martwić się o", "jest mi… o wstyd mi"],
  50,
  130,
  10,
);
b.write(
  "pl-es-b1-u4a-write-neighbours",
  "express",
  "Escribe una nota educada a tus vecinos: algo te alegra y algo te molesta.",
  "Comprueba: empieza por algo agradable (cieszę się, że…), di lo que te molesta (przeszkadza mi, kiedy…), pide con condicional y termina bien.",
  "Drodzy Sąsiedzi! Bardzo się cieszę, że mieszkacie w naszym domu: zawsze mówicie „dzień dobry”, a wasz pies jest przemiły. Lubię też, kiedy gracie na gitarze. Przeszkadza mi tylko, kiedy gracie po jedenastej, bo wstaję o szóstej. Czy moglibyście kończyć trochę wcześniej? Przykro mi, że piszę, a nie rozmawiam osobiście, ale trochę się wstydzę. Jeśli będziecie mieli koncert, chętnie przyjdę! Pozdrawiam, Lucas z trzeciego piętra.",
  ["algo agradable", "algo que molesta", "petición educada", "final amable"],
  40,
  110,
  9,
);
console.log("B1 4A", b.save(), "unit 4 total", renumber(4, PL));
